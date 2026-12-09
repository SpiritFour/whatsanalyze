// node --test 'scripts/release-check/*.test.mjs'
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  MARKER,
  commentBody,
  finalVerdict,
  statusDescription,
} from "./review-verdict.mjs";

const finding = (rule, file) => ({
  rule,
  file,
  line: 12,
  evidence: "- <SampleButton />",
  why: "The sample chat button is gone from the home page.",
});
const review = (verdict, blocking = []) => ({
  verdict,
  summary: "Adds LINE imports.",
  blocking,
  notes: ["`pages/index.vue`: the new row wraps on phones."],
  needs_device: ["The file picker accepts .txt from LINE on iOS."],
  not_checked: [],
});

test("ship passes", () => {
  const r = finalVerdict(review("ship"), null, []);
  assert.equal(r.state, "success");
  assert.equal(statusDescription(r), "Ship");
});

test("a hold stands only for findings the second look confirms", () => {
  const holds = [finding("H1", "pages/index.vue"), finding("H6", "utils/x.js")];
  const verify = {
    results: [
      { index: 0, confirmed: true, reason: "The button is removed." },
      { index: 1, confirmed: false, reason: "The case is handled above." },
    ],
  };
  const r = finalVerdict(review("hold", holds), verify, []);
  assert.equal(r.state, "failure");
  assert.deepEqual(
    r.confirmed.map((f) => f.rule),
    ["H1"],
  );
  assert.equal(r.rejected[0].reason, "The case is handled above.");
  assert.equal(statusDescription(r), "Hold: 1 blocking (H1)");
});

test("a hold nobody confirms becomes a ship with notes", () => {
  const verify = { results: [{ index: 0, confirmed: false, reason: "No." }] };
  const r = finalVerdict(review("hold", [finding("H6", "a.js")]), verify, []);
  assert.equal(r.state, "success");
  assert.equal(statusDescription(r), "Ship (holds not confirmed)");
  const body = commentBody({
    review: review("hold"),
    result: r,
    factsMd: "",
    sha: "abcdef1234",
    runUrl: "u",
  });
  assert.match(body, /not blocking: No\./);
});

test("without a second look a hold stays, marked unconfirmed", () => {
  const r = finalVerdict(review("hold", [finding("H4", "a.js")]), null, []);
  assert.equal(r.state, "failure");
  assert.equal(r.unconfirmedHold, true);
});

test("the release-override label lets a confirmed hold pass", () => {
  const verify = { results: [{ index: 0, confirmed: true, reason: "Yes." }] };
  const r = finalVerdict(review("hold", [finding("H1", "a.vue")]), verify, [
    "release-override",
  ]);
  assert.equal(r.state, "success");
  assert.equal(statusDescription(r), "Hold overridden with release-override");
});

test("no answer from Claude is an error, not a pass", () => {
  const r = finalVerdict(null, null, []);
  assert.equal(r.state, "error");
  const body = commentBody({
    review: null,
    result: r,
    factsMd: "",
    sha: "abcdef1234",
    runUrl: "u",
  });
  assert.ok(body.startsWith(MARKER));
});

test("the comment starts with the marker and names the commit", () => {
  const verify = { results: [{ index: 0, confirmed: true, reason: "Yes." }] };
  const r = finalVerdict(
    review("hold", [finding("H1", "pages/index.vue")]),
    verify,
    [],
  );
  const body = commentBody({
    review: review("hold"),
    result: r,
    factsMd: "- facts",
    sha: "abcdef1234",
    runUrl: "u",
  });
  assert.ok(body.startsWith(`${MARKER}\n### Claude review: hold @ abcdef1`));
  assert.match(body, /\*\*H1\*\* `pages\/index\.vue:12`/);
  assert.match(body, /Only a device can confirm/);
});
