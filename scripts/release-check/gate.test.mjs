// node --test 'scripts/release-check/*.test.mjs'
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { decide, parseIosCheck } from "./gate.mjs";
import { prFacts } from "./pr-facts.mjs";

const HEAD = "a".repeat(40);
const CHECKED = "b".repeat(40);

function facts(overrides = {}) {
  return {
    head: HEAD,
    needsIosCheck: false,
    iosAreas: [],
    ga4: { removedEvents: [], helpersNoLongerCalled: [] },
    ...overrides,
  };
}
const pdfFacts = () => facts({ needsIosCheck: true, iosAreas: ["pdf"] });
const run = (f, body, { commits = [HEAD], since = [] } = {}) =>
  decide({
    facts: f,
    iosCheck: parseIosCheck(body),
    prCommits: commits,
    changedSince: () => since,
  });

test("reads the iOS line in the forms people and agents write it", () => {
  assert.deepEqual(parseIosCheck("iOS check: @ aaaaaaa — ship"), {
    sha: "aaaaaaa",
    verdict: "ship",
  });
  assert.deepEqual(parseIosCheck("x\r\n**iOS check:** @ `BBBBBBB`, hold\r\n"), {
    sha: "bbbbbbb",
    verdict: "hold",
  });
  assert.deepEqual(parseIosCheck("- ios check: ship"), {
    sha: null,
    verdict: "ship",
  });
  assert.equal(parseIosCheck("We ran the iOS check"), null);
  assert.equal(parseIosCheck(""), null);
});

test("a PR outside the iOS areas needs no line", () => {
  assert.deepEqual(run(facts(), "Fixes a typo").problems, []);
});

test("a PR touching an iOS area needs the line", () => {
  assert.match(run(pdfFacts(), "Fixes the PDF").problems[0], /touches pdf/);
});

test("the line names a commit of the PR and says ship", () => {
  assert.deepEqual(run(pdfFacts(), "iOS check: @ aaaaaaa — ship").problems, []);
  assert.match(
    run(pdfFacts(), "iOS check: ship").problems[0],
    /Name the commit/,
  );
  assert.match(
    run(pdfFacts(), "iOS check: @ ccccccc — ship").problems[0],
    /isn't one of/,
  );
  assert.match(
    run(pdfFacts(), "iOS check: @ aaaaaaa — hold").problems[0],
    /"hold"/,
  );
  assert.match(run(pdfFacts(), "iOS check: @ aaaaaaa").problems[0], /missing/);
});

test("later commits only matter when they touch an iOS area again", () => {
  const body = "iOS check: @ bbbbbbb — ship";
  const commits = [HEAD, CHECKED];
  const docsOnly = run(pdfFacts(), body, {
    commits,
    since: ["docs/pdf-export.md", "utils/pdf/scriptGap.spec.js"],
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
  const { problems, warnings } = run(f, "");
  assert.match(problems[0], /share_click/);
  assert.match(warnings[0], /analyticsSite\.x/);
});

test("facts of real PRs", (t) => {
  try {
    execFileSync("git", ["cat-file", "-e", "e8b0d72b9^{commit}"]);
  } catch {
    t.skip("shallow clone");
    return;
  }
  // #621: the PDF guard. Product check and iOS check, one new event.
  const pdf = prFacts({ base: "17f5ea0ab", head: "e8b0d72b9" });
  assert.equal(pdf.needsProductCheck, true);
  assert.deepEqual(pdf.iosAreas, ["pdf"]);
  assert.ok(pdf.productAreas.pdf.includes("utils/pdf/scriptGap.js"));
  assert.ok(!pdf.productAreas.pdf.includes("utils/pdf/scriptGap.spec.js"));
  assert.ok(pdf.flows.some((f) => f.startsWith("PDF tool")));
  assert.deepEqual(pdf.ga4.addedEvents, ["pdf_script_unsupported"]);
  assert.deepEqual(pdf.ga4.removedEvents, []);
  // #609: tracking calls moved into shared code; nothing counts as removed.
  const tracking = prFacts({ base: "55bd92576", head: "c45dc79db" });
  assert.deepEqual(tracking.ga4.removedEvents, []);
  assert.deepEqual(tracking.ga4.helpersNoLongerCalled, []);
});
