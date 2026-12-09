#!/usr/bin/env node
// Posts the local AI review on a PR: the heartbeat comment that the
// `ai-review` gate reads (format.mjs, docs/release-process.md). The review
// runs on your machine with your own agent (.claude/skills/pr-review/SKILL.md),
// so it costs no API money in CI; this script only checks and posts its result.
//
//   pnpm ai-review <PR> <review.json> [--dry-run]
//
// review.json, written by the reviewing agent:
//   {
//     "verdict": "OK",                     // or "HOLD"
//     "agent": "Claude Code",              // which agent reviewed
//     "ios": "not needed",                 // or "ship @ <commit>" / "hold @ <commit>"
//     "checks": { "diff": true, … },       // every id in format.mjs CHECKS
//     "notes": ["…"],                      // words, no figures (public repo)
//     "ran": ["pnpm lint", "pnpm test"]    // what was run
//   }
//
// Refuses to post when the checkout isn't the PR's head commit, or has
// uncommitted changes: the comment would vouch for code nobody reviewed.
// Updates your earlier review comment on the PR instead of adding another.

import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { parseArgs } from "node:util";
import { MARKER, formatComment, validateReview } from "./format.mjs";

const { values: opts, positionals } = parseArgs({
  allowPositionals: true,
  options: { "dry-run": { type: "boolean", default: false } },
});
const [number, file] = positionals;
if (!/^\d+$/.test(number ?? "") || !file) {
  console.error("Usage: pnpm ai-review <PR number> <review.json> [--dry-run]");
  process.exit(2);
}

const sh = (cmd, args, input) =>
  execFileSync(cmd, args, { encoding: "utf8", input }).trim();
const gh = (args, input) => sh("gh", ["api", ...args], input);
const fail = (msg) => {
  console.error(`ai-review: ${msg}`);
  process.exit(1);
};

function repoSlug() {
  if (process.env.AI_REVIEW_REPO) return process.env.AI_REVIEW_REPO;
  const url = sh("git", ["remote", "get-url", "origin"]);
  const m = url.match(/github\.com[:/]([^/]+\/[^/.]+?)(\.git)?$/);
  return m ? m[1] : "SpiritFour/whatsanalyze";
}

const repo = repoSlug();
const pr = JSON.parse(gh([`repos/${repo}/pulls/${number}`]));
if (pr.state !== "open") fail(`PR #${number} is ${pr.state}.`);

const head = sh("git", ["rev-parse", "HEAD"]);
if (head !== pr.head.sha) {
  fail(
    `your checkout is at ${head.slice(0, 7)}, PR #${number} at ${pr.head.sha.slice(0, 7)}. ` +
      `Review the PR's head (git fetch && gh pr checkout ${number}), then post.`,
  );
}
if (sh("git", ["status", "--porcelain", "--untracked-files=no"])) {
  fail(
    "uncommitted changes: the review would cover code that isn't on the PR.",
  );
}

const review = {
  ...JSON.parse(readFileSync(file, "utf8")),
  commit: head,
  by: JSON.parse(gh(["user"])).login,
};
const problems = validateReview(review);
if (problems.length) fail(`not posted:\n- ${problems.join("\n- ")}`);

const body = formatComment(review);
if (opts["dry-run"]) {
  process.stdout.write(body);
  process.exit(0);
}

// One JSON object per line: --paginate would otherwise glue arrays together.
const mine = gh([
  `repos/${repo}/issues/${number}/comments?per_page=100`,
  "--paginate",
  "--jq",
  `.[] | select(.body | contains(${JSON.stringify(MARKER)})) | {id, login: .user.login}`,
])
  .split("\n")
  .filter(Boolean)
  .map((line) => JSON.parse(line))
  .filter((c) => c.login === review.by)
  .at(-1);
const payload = JSON.stringify({ body });
const posted = JSON.parse(
  mine
    ? gh(
        [
          "-X",
          "PATCH",
          `repos/${repo}/issues/comments/${mine.id}`,
          "--input",
          "-",
        ],
        payload,
      )
    : gh(
        [
          "-X",
          "POST",
          `repos/${repo}/issues/${number}/comments`,
          "--input",
          "-",
        ],
        payload,
      ),
);
console.log(
  `AI review ${review.verdict} @ ${head.slice(0, 7)} ${mine ? "updated" : "posted"}: ${posted.html_url}`,
);
console.log("The ai-review status follows within a minute.");
