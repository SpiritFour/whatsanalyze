#!/usr/bin/env node
// The `ai-review` gate: sets the required `ai-review` commit status from the
// newest AI review comment on a PR (format.mjs). The review itself runs on a
// partner's machine (.claude/skills/pr-review/SKILL.md); this only checks
// what it states:
//
// - it is for the PR's current head commit (any push makes it stale),
// - its author has write access to the repo,
// - its verdict is OK and every check is ticked,
// - a PR touching what iOS Safari does differently names an iOS check on one
//   of its commits, with no iOS-area change after it.
//
// Run by .github/workflows/ai-review.yml from the default branch's copy, never
// the PR's, so a PR can't change what it is held to.
//
//   GH_TOKEN=… GITHUB_REPOSITORY=owner/repo PR=123 node scripts/ai-review/gate.mjs
//   (DRY_RUN=1 prints the status instead of setting it)

import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { iosAreasOf } from "../release-check/pr-facts.mjs";
import { CHECKS, MARKER, parseComment } from "./format.mjs";

export const CONTEXT = "ai-review";
export const OVERRIDE_LABEL = "release-override";
const TRUSTED = new Set(["OWNER", "MEMBER", "COLLABORATOR"]);

/** Changes no product and no check: a review would have nothing to judge. */
export const isDocsOnly = (files) =>
  files.length > 0 &&
  files.every((f) => /^docs\/.*\.md$/.test(f) || f === "README.md");

/** The newest AI review comment by someone with write access, or null. */
export function pickComment(comments) {
  return (
    comments
      .filter((c) => c.body?.includes(MARKER))
      .filter((c) => TRUSTED.has(c.author_association))
      .sort((a, b) => String(a.updated_at).localeCompare(b.updated_at))
      .at(-1) ?? null
  );
}

/**
 * Pure: the status for a PR.
 * pr: { head, labels }; files: paths the PR changes; comment: a picked
 * comment or null; commits: the PR's commit SHAs; filesSince(sha): paths
 * changed between sha and head.
 */
export function decide({ pr, files, comment, commits, filesSince }) {
  const short = (sha) => sha.slice(0, 7);
  if (isDocsOnly(files)) {
    return { state: "success", description: "Docs only: no review needed" };
  }
  const run = `Run the local AI review on ${short(pr.head)}: pnpm ai-review`;
  if (!comment) return { state: "pending", description: run };

  const review = parseComment(comment.body);
  const by = comment.user?.login ? ` by @${comment.user.login}` : "";
  if (review.problems.length) {
    return {
      state: "failure",
      description: `Review comment${by} unreadable: ${review.problems.join(", ")}`,
    };
  }
  if (review.commit !== pr.head) {
    return {
      state: "pending",
      description: `Review is for ${short(review.commit)}, head is ${short(pr.head)}. ${run}`,
    };
  }

  const overridden = pr.labels.includes(OVERRIDE_LABEL);
  const problems = [];
  if (review.verdict === "HOLD") problems.push("the review says HOLD");
  const unticked = CHECKS.map(([id]) => id).filter((id) => !review.checks[id]);
  if (unticked.length) problems.push(`not ticked: ${unticked.join(", ")}`);

  const iosAreas = iosAreasOf(files);
  if (iosAreas.length) {
    const ios = review.ios;
    const where = iosAreas.join(", ");
    if (ios.state === "not needed") {
      problems.push(`touches ${where}: the iOS check is needed`);
    } else if (ios.state === "hold") {
      problems.push("the iOS check says hold");
    } else {
      const checked = commits.find((c) => c.startsWith(ios.sha));
      if (!checked) {
        problems.push(
          `iOS check @ ${short(ios.sha)} isn't a commit of this PR`,
        );
      } else if (checked !== pr.head) {
        const again = iosAreasOf(filesSince(checked));
        if (again.length)
          problems.push(
            `${again.join(", ")} changed after the iOS check @ ${short(checked)}`,
          );
      }
    }
  }

  if (problems.length && !overridden) {
    return { state: "failure", description: problems.join("; ") };
  }
  return {
    state: "success",
    description:
      overridden && problems.length
        ? `Overridden with ${OVERRIDE_LABEL}: ${problems.join("; ")}`
        : `OK${by} @ ${short(pr.head)}`,
  };
}

async function api(path, { method = "GET", body } = {}) {
  const res = await fetch(`https://api.github.com/${path}`, {
    method,
    headers: {
      authorization: `Bearer ${process.env.GH_TOKEN}`,
      accept: "application/vnd.github+json",
      "x-github-api-version": "2022-11-28",
      ...(body ? { "content-type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok)
    throw new Error(`${method} ${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

async function all(path) {
  const items = [];
  for (let page = 1; ; page++) {
    const sep = path.includes("?") ? "&" : "?";
    const batch = await api(`${path}${sep}per_page=100&page=${page}`);
    items.push(...batch);
    if (batch.length < 100) return items;
  }
}

async function main() {
  const repo = process.env.GITHUB_REPOSITORY;
  const number = process.env.PR;
  const pr = await api(`repos/${repo}/pulls/${number}`);
  const head = pr.head.sha;
  if (pr.state !== "open") {
    console.log(`PR #${number} is ${pr.state}; nothing to do.`);
    return;
  }
  const [files, comments, commits] = await Promise.all([
    all(`repos/${repo}/pulls/${number}/files`),
    all(`repos/${repo}/issues/${number}/comments`),
    all(`repos/${repo}/pulls/${number}/commits`),
  ]);
  const paths = files.flatMap((f) =>
    f.previous_filename ? [f.filename, f.previous_filename] : [f.filename],
  );
  // Only asked for when an iOS check names an earlier commit.
  const since = new Map();
  const sinceFetched = async (sha) => {
    const cmp = await api(`repos/${repo}/compare/${sha}...${head}`);
    since.set(
      sha,
      (cmp.files ?? []).map((f) => f.filename),
    );
  };
  const comment = pickComment(comments);
  const review = comment && parseComment(comment.body);
  const iosSha = review?.ios?.sha;
  const fullIosSha =
    iosSha && commits.map((c) => c.sha).find((s) => s.startsWith(iosSha));
  if (fullIosSha && fullIosSha !== head) await sinceFetched(fullIosSha);

  const result = decide({
    pr: { head, labels: pr.labels.map((l) => l.name) },
    files: paths,
    comment,
    commits: commits.map((c) => c.sha),
    filesSince: (sha) => since.get(sha) ?? [],
  });
  const description =
    result.description.length > 140
      ? result.description.slice(0, 139) + "…"
      : result.description;
  if (!process.env.DRY_RUN)
    await api(`repos/${repo}/statuses/${head}`, {
      method: "POST",
      body: {
        state: result.state,
        context: CONTEXT,
        description,
        target_url: comment?.html_url ?? pr.html_url,
      },
    });
  const line = `${CONTEXT} on ${head.slice(0, 7)}: ${result.state}, ${result.description}`;
  console.log(line);
  if (process.env.GITHUB_STEP_SUMMARY)
    appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      `## AI review gate\n\n${line}\n`,
    );
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
