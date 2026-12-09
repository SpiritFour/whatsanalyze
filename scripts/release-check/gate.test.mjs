// node --test 'scripts/**/*.test.mjs'
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { test } from "node:test";
import { decide } from "./gate.mjs";
import { iosAreasOf, prFacts } from "./pr-facts.mjs";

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

test("iOS areas: product code counts, its tests don't", () => {
  assert.deepEqual(iosAreasOf(["utils/pdf/printPdf.ts"]), ["pdf"]);
  assert.deepEqual(iosAreasOf(["utils/pdf/scriptGap.spec.js"]), []);
  assert.deepEqual(iosAreasOf(["pages/subscribe.vue"]), []);
});

test("facts of real PRs", (t) => {
  try {
    execFileSync("git", ["cat-file", "-e", "e8b0d72b9^{commit}"]);
    execFileSync("git", ["cat-file", "-e", "55bd92576^{commit}"]);
  } catch {
    t.skip("shallow clone");
    return;
  }
  // #621: the PDF guard. Needs the iOS check, adds one event.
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
