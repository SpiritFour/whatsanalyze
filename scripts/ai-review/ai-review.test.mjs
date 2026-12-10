// node --test 'scripts/**/*.test.mjs'
import assert from "node:assert/strict";
import { test } from "node:test";
import { formatComment, parseComment, validateReview } from "./format.mjs";
import { decide, isProduct, pickComment } from "./gate.mjs";

const HEAD = "a".repeat(40);
const EARLIER = "b".repeat(40);
const review = (o = {}) => ({
  verdict: "OK",
  commit: HEAD,
  by: "partner",
  notes: "Adds a share button to the results card.",
  ...o,
});
const comment = (r = review()) => ({
  body: formatComment(r),
  author_association: "MEMBER",
  updated_at: "2026-12-09T10:00:00Z",
  user: { login: r.by },
});
const gate = ({
  r = review(),
  files = ["components/Foo.vue"],
  labels = [],
  changedSince = [],
  c,
} = {}) =>
  decide({
    pr: { head: HEAD, labels },
    files,
    comment: c === undefined ? comment(r) : c,
    changedSince,
  });

test("a comment reads back as it was written", () => {
  assert.deepEqual(parseComment(formatComment(review())), {
    verdict: "OK",
    commit: HEAD,
    alerts: 0,
    problems: [],
  });
  assert.equal(parseComment("no marker"), null);
});

test("validation: verdict, full commit, notes, no figures", () => {
  assert.deepEqual(validateReview(review()), []);
  assert.equal(validateReview(review({ verdict: "MAYBE" })).length, 1);
  assert.equal(validateReview(review({ commit: "abc" })).length, 1);
  assert.equal(validateReview(review({ notes: " " })).length, 1);
  assert.equal(
    validateReview(review({ notes: "Lifts sales by 5%." })).length,
    1,
  );
  assert.deepEqual(
    validateReview(review({ notes: "40000 messages load." })),
    [],
  );
});

test("docs-only PRs pass without a review", () => {
  assert.equal(gate({ files: ["docs/a.md"], c: null }).state, "success");
});

test("no review: pending; OK on the head: success; HOLD: failure", () => {
  assert.equal(gate({ c: null }).state, "pending");
  assert.equal(gate().state, "success");
  assert.equal(gate({ r: review({ verdict: "HOLD" }) }).state, "failure");
  assert.equal(
    gate({ r: review({ verdict: "HOLD" }), labels: ["release-override"] })
      .state,
    "success",
  );
});

test("an older review stays valid until product code in the PR changes", () => {
  const old = review({ commit: EARLIER });
  // Docs and test changes after the review keep it.
  assert.equal(
    gate({ r: old, changedSince: ["docs/x.md", "tests/e2e/a.spec.js"] }).state,
    "success",
  );
  // A merge from main brings files the PR doesn't touch: still valid.
  assert.equal(
    gate({ r: old, changedSince: ["pages/other.vue"] }).state,
    "success",
  );
  // Product code of this PR changed: stale.
  assert.equal(
    gate({ r: old, changedSince: ["components/Foo.vue"] }).state,
    "pending",
  );
  // Unknown (force push): stale.
  assert.equal(gate({ r: old, changedSince: null }).state, "pending");
});

test("product files", () => {
  assert.ok(isProduct("components/Foo.vue"));
  assert.ok(isProduct("functions/src/index.ts"));
  assert.ok(isProduct("package.json"));
  assert.ok(isProduct(".github/workflows/deployment.yml"));
  assert.ok(isProduct("scripts/ai-review/gate.mjs"));
  assert.ok(!isProduct("tests/e2e/a.spec.js"));
  assert.ok(!isProduct("docs/a.md"));
  assert.ok(!isProduct(".claude/skills/pr-review/SKILL.md"));
});

test("only reviews by people with write access count; the newest wins", () => {
  const outsider = {
    ...comment(),
    author_association: "NONE",
    updated_at: "2026-12-10",
  };
  const older = {
    ...comment(review({ verdict: "HOLD" })),
    updated_at: "2026-12-08",
  };
  assert.equal(pickComment([outsider]), null);
  assert.equal(
    parseComment(pickComment([comment(), older, outsider]).body).verdict,
    "OK",
  );
});

test("alerts keep the review green but show in the heading and the status", () => {
  const notes =
    "🚨 Ensure this was changed on purpose: the PDF price text\nAdds a share button.";
  const body = formatComment(review({ notes }));
  assert.match(body, /### AI review: OK @ a{7} 🚨/);
  const result = gate({ r: review({ notes }) });
  assert.equal(result.state, "success");
  // The status shows ⚠, not 🚨: GitHub refuses emoji outside the BMP there.
  assert.match(result.description, /⚠ 1 alert/);
  assert.doesNotMatch(result.description, /[\u{10000}-\u{10FFFF}]/u);
});
