// node --test 'scripts/**/*.test.mjs'
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { decide } from "./gate.mjs";
import { eventCallsIn, iosAreasOf } from "./pr-facts.mjs";

const facts = (ga4 = {}) => ({
  ga4: { removedEvents: [], helpersNoLongerCalled: [], ...ga4 },
});

test("no GA4 change passes", () => {
  assert.deepEqual(decide({ facts: facts() }), { problems: [], warnings: [] });
});

test("a disappearing GA4 event fails, a helper that stops being called warns", () => {
  const { problems, warnings } = decide({
    facts: facts({
      removedEvents: ["share_click"],
      helpersNoLongerCalled: ["analyticsSite.x"],
    }),
  });
  assert.match(problems[0], /share_click/);
  assert.match(warnings[0], /analyticsSite\.x/);
});

test("an event name that isn't a literal fails: no diff could see it go", () => {
  const { problems } = decide({
    facts: facts({
      unreadableEvents: ["composables/x.ts: trackEvent(`voice_${outcome}`"],
    }),
  });
  assert.match(problems[0], /voice_\$\{outcome\}/);
});

test("trackEvent calls: literal names are read, other names are flagged", () => {
  const text = [
    "export function trackEvent(name, params) {}",
    "// trackEvent(name) in a comment is no call",
    'trackEvent("share_click");',
    "trackEvent(",
    "  'view_item',",
    "  {},",
    ");",
    "trackEvent(`pdf_print`, { full });",
    "trackEvent(`voice_transcribe_${outcome}`, params);",
    "trackEvent(eventName, params);",
  ].join("\n");
  assert.deepEqual(eventCallsIn(text), {
    names: ["share_click", "view_item", "pdf_print"],
    unreadable: [
      "trackEvent(`voice_transcribe_${outcome}`",
      "trackEvent(eventName",
    ],
  });
});

test("iOS areas: product code counts, its tests don't", () => {
  assert.deepEqual(iosAreasOf(["utils/pdf/printPdf.ts"]), ["pdf"]);
  assert.deepEqual(iosAreasOf(["utils/pdf/scriptGap.spec.js"]), []);
  assert.deepEqual(iosAreasOf(["pages/subscribe.vue"]), []);
});

test("PR facts detect an iOS change and distinguish deleted tracking from moved calls", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "wa-release-check-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));

  const git = (...args) =>
    execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
  const write = (file, content) => writeFileSync(join(cwd, file), content);
  const commit = (name) => {
    git("add", ".");
    git(
      "-c",
      "user.name=Release Test",
      "-c",
      "user.email=release-test@example.invalid",
      "-c",
      "core.hooksPath=.git/hooks",
      "commit",
      "-qm",
      name,
      "--no-gpg-sign",
    );
    return git("rev-parse", "HEAD");
  };

  git("init", "-q", "--template=");
  mkdirSync(join(cwd, "utils/pdf"), { recursive: true });
  write(
    "utils/tracking.js",
    'trackEvent("share_click");\ntrackEvent("pdf_open");\nanalyticsSite.open();\nanalyticsSite.close();\n',
  );
  const base = commit("Previous tracking");

  write("utils/tracking.js", "export {};\n");
  write(
    "utils/pdf/scriptGap.js",
    'trackEvent("pdf_script_unsupported");\ntrackEvent("pdf_open");\nanalyticsSite.open();\n',
  );
  write("utils/pdf/scriptGap.spec.js", 'trackEvent("test_only");\n');
  write("utils/voice.js", "trackEvent(`voice_${outcome}`, {});\n");
  const head = commit("PDF change and tracking move");

  const script = fileURLToPath(new URL("./pr-facts.mjs", import.meta.url));
  const reportPath = join(cwd, "facts.json");
  execFileSync(
    process.execPath,
    [script, "--base", base, "--head", head, "--json", reportPath],
    { cwd },
  );
  const report = JSON.parse(readFileSync(reportPath, "utf8"));
  assert.equal(report.needsProductCheck, true);
  assert.deepEqual(report.iosAreas, ["pdf"]);
  assert.deepEqual(report.productAreas.pdf, ["utils/pdf/scriptGap.js"]);
  assert.ok(report.flows.some((flow) => flow.startsWith("PDF tool")));
  assert.deepEqual(report.ga4.addedEvents, ["pdf_script_unsupported"]);
  assert.deepEqual(report.ga4.removedEvents, ["share_click"]);
  assert.deepEqual(report.ga4.helpersNoLongerCalled, ["analyticsSite.close"]);
  assert.deepEqual(report.ga4.unreadableEvents, [
    "utils/voice.js: trackEvent(`voice_${outcome}`",
  ]);
});
