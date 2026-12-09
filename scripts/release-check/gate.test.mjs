// node --test scripts/release-check/
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { decide, parseStatement } from "./gate.mjs";
import { prFacts } from "./pr-facts.mjs";

const HEAD = "a".repeat(40);
const CHECKED = "b".repeat(40);

function facts(overrides = {}) {
  return {
    head: HEAD,
    needsFull: false,
    fullAreas: {},
    ga4: { removedEvents: [], helpersNoLongerCalled: [] },
    ...overrides,
  };
}
const pdfFacts = () =>
  facts({ needsFull: true, fullAreas: { pdf: ["utils/pdf/printPdf.ts"] } });
const run = (f, body, { commits = [HEAD], since = [] } = {}) =>
  decide({
    facts: f,
    statement: parseStatement(body),
    prCommits: commits,
    changedSince: () => since,
  });

test("reads the line in the forms people and agents write it", () => {
  assert.deepEqual(parseStatement("Release check: e2e"), {
    tier: "e2e",
    sha: null,
    verdict: null,
  });
  assert.deepEqual(
    parseStatement("x\r\n**Release check:** full @ `bbbbbbb` — ship\r\n"),
    {
      tier: "full",
      sha: "bbbbbbb",
      verdict: "ship",
    },
  );
  assert.deepEqual(parseStatement("- release check: FULL @ ABCDEF1, hold"), {
    tier: "full",
    sha: "abcdef1",
    verdict: "hold",
  });
  assert.equal(parseStatement("We ran the release check: full"), null);
  assert.equal(parseStatement("Release check: skipped"), null);
  assert.equal(parseStatement(""), null);
});

test("a PR without the line fails", () => {
  assert.equal(run(facts(), "Fixes a typo").problems.length, 1);
});

test("a small fix may say e2e", () => {
  assert.deepEqual(run(facts(), "Release check: e2e").problems, []);
});

test("a PR touching a risky area can't say e2e", () => {
  const { problems } = run(pdfFacts(), "Release check: e2e");
  assert.match(problems[0], /touches pdf/);
});

test("a full check names a commit of the PR and says ship", () => {
  assert.deepEqual(
    run(pdfFacts(), "Release check: full @ aaaaaaa — ship").problems,
    [],
  );
  assert.match(
    run(pdfFacts(), "Release check: full — ship").problems[0],
    /Name the commit/,
  );
  assert.match(
    run(pdfFacts(), "Release check: full @ ccccccc — ship").problems[0],
    /isn't one of/,
  );
  assert.match(
    run(pdfFacts(), "Release check: full @ aaaaaaa — hold").problems[0],
    /"hold"/,
  );
  assert.match(
    run(pdfFacts(), "Release check: full @ aaaaaaa").problems[0],
    /missing/,
  );
});

test("later commits only matter when they touch a risky area again", () => {
  const body = "Release check: full @ bbbbbbb — ship";
  const commits = [HEAD, CHECKED];
  const docsOnly = run(pdfFacts(), body, {
    commits,
    since: ["docs/pdf-export.md"],
  });
  assert.deepEqual(docsOnly.problems, []);
  assert.equal(docsOnly.warnings.length, 1);
  const pdfAgain = run(pdfFacts(), body, {
    commits,
    since: ["utils/pdf/printPdf.ts"],
  });
  assert.match(pdfAgain.problems[0], /again/);
});

test("a disappearing GA4 event fails, a helper that stops being called warns", () => {
  const f = facts({
    ga4: {
      removedEvents: ["share_click"],
      helpersNoLongerCalled: ["analyticsSite.x"],
    },
  });
  const { problems, warnings } = run(f, "Release check: e2e");
  assert.match(problems[0], /share_click/);
  assert.match(warnings[0], /analyticsSite\.x/);
});

test("facts of a real PR: #621 touched the PDF and added an event", () => {
  try {
    execFileSync("git", ["cat-file", "-e", "e8b0d72b9^{commit}"]);
  } catch {
    return; // shallow clone
  }
  const f = prFacts({ base: "17f5ea0ab", head: "e8b0d72b9" });
  assert.equal(f.needsFull, true);
  assert.ok(f.fullAreas.pdf.includes("utils/pdf/scriptGap.js"));
  assert.deepEqual(f.ga4.addedEvents, ["pdf_script_unsupported"]);
  assert.deepEqual(f.ga4.removedEvents, []);
});
