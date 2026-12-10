#!/usr/bin/env node
// Posts the local AI review on a PR (.claude/skills/pr-review/SKILL.md):
//
//   pnpm ai-review <PR> OK|HOLD <notes.md> [--dry-run]
//
// notes.md is a few lines in words: what changes for a visitor, what you
// checked, anything worth a look. No figures: this repo is public.
// Refuses to post unless your checkout is the PR's head with no uncommitted
// changes. Updates your earlier review comment instead of adding one.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { MARKER, formatComment, validateReview } from "./format.mjs";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const [number, verdict, file] = args.filter((a) => a !== "--dry-run");
if (!/^\d+$/.test(number ?? "") || !verdict || !file) {
  console.error("Usage: pnpm ai-review <PR> OK|HOLD <notes.md> [--dry-run]");
  process.exit(2);
}

const sh = (cmd, a, input) =>
  execFileSync(cmd, a, { encoding: "utf8", input }).trim();
const gh = (a, input) => sh("gh", ["api", ...a], input);
const fail = (msg) => {
  console.error(`ai-review: ${msg}`);
  process.exit(1);
};

const url = sh("git", ["remote", "get-url", "origin"]);
const repo =
  process.env.AI_REVIEW_REPO ??
  url.match(/github\.com[:/]([^/]+\/[^/.]+?)(\.git)?$/)?.[1] ??
  "SpiritFour/whatsanalyze";
const pr = JSON.parse(gh([`repos/${repo}/pulls/${number}`]));
if (pr.state !== "open") fail(`PR #${number} is ${pr.state}.`);

const head = sh("git", ["rev-parse", "HEAD"]);
if (head !== pr.head.sha)
  fail(
    `checkout is at ${head.slice(0, 7)}, PR #${number} at ${pr.head.sha.slice(0, 7)}: gh pr checkout ${number}`,
  );
if (sh("git", ["status", "--porcelain", "--untracked-files=no"]))
  fail(
    "uncommitted changes: the review would cover code that isn't on the PR.",
  );

const review = {
  verdict: verdict.toUpperCase(),
  commit: head,
  by: JSON.parse(gh(["user"])).login,
  notes: readFileSync(file, "utf8"),
};
const problems = validateReview(review);
if (problems.length) fail(`not posted:\n- ${problems.join("\n- ")}`);

const body = formatComment(review);
if (dryRun) {
  process.stdout.write(body);
  process.exit(0);
}

const mine = gh([
  `repos/${repo}/issues/${number}/comments?per_page=100`,
  "--paginate",
  "--jq",
  `.[] | select(.body | contains(${JSON.stringify(MARKER)})) | select(.user.login == ${JSON.stringify(review.by)}) | .id`,
])
  .split("\n")
  .filter(Boolean)
  .at(-1);
const path = mine
  ? ["-X", "PATCH", `repos/${repo}/issues/comments/${mine}`]
  : ["-X", "POST", `repos/${repo}/issues/${number}/comments`];
const posted = JSON.parse(
  gh([...path, "--input", "-"], JSON.stringify({ body })),
);
console.log(
  `AI review ${review.verdict} @ ${head.slice(0, 7)}: ${posted.html_url}`,
);
