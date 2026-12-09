// node --test 'scripts/**/*.test.mjs'
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  CHECKS,
  formatComment,
  parseComment,
  parseIos,
  validateReview,
} from "./format.mjs";
import { decide, isDocsOnly, pickComment } from "./gate.mjs";

const HEAD = "a".repeat(40);
const EARLIER = "b".repeat(40);
const allTicked = Object.fromEntries(CHECKS.map(([id]) => [id, true]));

const review = (overrides = {}) => ({
  verdict: "OK",
  commit: HEAD,
  agent: "Claude Code",
  by: "partner",
  ios: "not needed",
  checks: { ...allTicked },
  notes: ["Adds a share button to the results card."],
  ran: ["pnpm lint", "pnpm test"],
  ...overrides,
});

const comment = (r = review(), extra = {}) => ({
  body: formatComment(r),
  author_association: "MEMBER",
  updated_at: "2026-12-09T10:00:00Z",
  user: { login: r.by },
  ...extra,
});

const gate = ({
  r = review(),
  files = ["components/Foo.vue"],
  labels = [],
  commits = [HEAD],
  since = [],
  c = comment(r),
} = {}) =>
  decide({
    pr: { head: HEAD, labels },
    files,
    comment: c,
    commits,
    filesSince: () => since,
  });

test("a comment reads back as it was written", () => {
  const parsed = parseComment(formatComment(review()));
  assert.deepEqual(parsed.problems, []);
  assert.equal(parsed.verdict, "OK");
  assert.equal(parsed.commit, HEAD);
  assert.deepEqual(parsed.ios, { state: "not needed", sha: null });
  assert.deepEqual(parsed.checks, allTicked);
});

test("survives CRLF and ignores comments without the marker", () => {
  const body = formatComment(review()).replace(/\n/g, "\r\n");
  assert.equal(parseComment(body).verdict, "OK");
  assert.equal(parseComment("AI-REVIEW: OK"), null);
});

test("the iOS line", () => {
  assert.deepEqual(parseIos("Ship @ ABCDEF1"), {
    state: "ship",
    sha: "abcdef1",
  });
  assert.deepEqual(parseIos("hold@abcdef1"), { state: "hold", sha: "abcdef1" });
  assert.equal(parseIos("ship"), null);
  assert.equal(parseIos("yes"), null);
});

test("validation refuses an OK with unticked checks, figures or a bad commit", () => {
  assert.deepEqual(validateReview(review()), []);
  assert.match(
    validateReview(review({ checks: { ...allTicked, tests: false } }))[0],
    /tests not ticked/,
  );
  assert.deepEqual(
    validateReview(
      review({ verdict: "HOLD", checks: { ...allTicked, tests: false } }),
    ),
    [],
  );
  assert.match(
    validateReview(review({ notes: ["Checkout rate should rise by 3%"] }))[0],
    /no figures/,
  );
  assert.match(
    validateReview(review({ notes: ["Costs €4.99 now"] }))[0],
    /no figures/,
  );
  assert.match(validateReview(review({ commit: "abc" }))[0], /full 40/);
  const missing = { ...allTicked };
  delete missing.ga4;
  assert.match(validateReview(review({ checks: missing }))[0], /checks\.ga4/);
});

test("the gate passes a fresh, complete OK", () => {
  const r = gate();
  assert.equal(r.state, "success");
  assert.match(r.description, /OK by @partner @ aaaaaaa/);
});

test("no review, or a review of an older commit, keeps the gate pending", () => {
  assert.equal(gate({ c: null }).state, "pending");
  const stale = gate({ r: review({ commit: EARLIER }) });
  assert.equal(stale.state, "pending");
  assert.match(stale.description, /for bbbbbbb, head is aaaaaaa/);
});

test("HOLD and unticked checks fail; the override label lets them through", () => {
  const hold = review({
    verdict: "HOLD",
    checks: { ...allTicked, flows: false },
  });
  const failed = gate({ r: hold });
  assert.equal(failed.state, "failure");
  assert.match(failed.description, /HOLD; not ticked: flows/);
  const overridden = gate({ r: hold, labels: ["release-override"] });
  assert.equal(overridden.state, "success");
  assert.match(overridden.description, /Overridden/);
});

test("a malformed comment fails with the reason", () => {
  const c = comment(review(), { body: "<!-- ai-review:v1 -->\nverdict: OK" });
  assert.match(gate({ c }).description, /unreadable: no ```text block/);
});

test("a PR in an iOS area needs an iOS ship on one of its commits", () => {
  const pdf = ["utils/pdf/printPdf.ts"];
  assert.match(gate({ files: pdf }).description, /touches pdf/);
  assert.equal(
    gate({ files: pdf, r: review({ ios: `ship @ ${HEAD.slice(0, 7)}` }) })
      .state,
    "success",
  );
  assert.match(
    gate({ files: pdf, r: review({ ios: "hold @ aaaaaaa" }) }).description,
    /says hold/,
  );
  assert.match(
    gate({ files: pdf, r: review({ ios: "ship @ ccccccc" }) }).description,
    /isn't a commit/,
  );
});

test("after the iOS check, only changes to iOS areas matter", () => {
  const files = ["utils/pdf/printPdf.ts", "docs/pdf-export.md"];
  const r = review({ ios: "ship @ bbbbbbb" });
  const commits = [EARLIER, HEAD];
  assert.equal(
    gate({ files, r, commits, since: ["docs/pdf-export.md"] }).state,
    "success",
  );
  assert.match(
    gate({ files, r, commits, since: ["utils/pdf/printPdf.ts"] }).description,
    /pdf changed after the iOS check @ bbbbbbb/,
  );
});

test("docs-only PRs need no review", () => {
  assert.equal(isDocsOnly(["docs/a.md", "README.md"]), true);
  assert.equal(isDocsOnly(["docs/a.md", "CLAUDE.md"]), false);
  assert.equal(isDocsOnly([]), false);
  assert.equal(gate({ files: ["docs/a.md"], c: null }).state, "success");
});

test("only comments by people with write access count, newest first", () => {
  const older = comment(review(), {
    updated_at: "2026-12-09T09:00:00Z",
    id: 1,
  });
  const newer = comment(review(), {
    updated_at: "2026-12-09T11:00:00Z",
    id: 2,
  });
  const outsider = comment(review(), {
    author_association: "CONTRIBUTOR",
    updated_at: "2026-12-09T12:00:00Z",
    id: 3,
  });
  assert.equal(pickComment([newer, outsider, older]).id, 2);
  assert.equal(pickComment([outsider]), null);
  assert.equal(
    pickComment([{ body: "LGTM", author_association: "OWNER" }]),
    null,
  );
});
