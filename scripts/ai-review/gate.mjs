#!/usr/bin/env node
// The `ai-review` gate: sets the required `ai-review` status from the newest
// AI review comment on a PR (format.mjs). The review itself runs on a
// partner's machine (.claude/skills/pr-review/SKILL.md). The gate passes when
// that comment says OK, comes from someone with write access, and nothing
// after the reviewed commit changes product code in the PR's own diff.
//
// Run by .github/workflows/ai-review.yml from the default branch's copy, so a
// PR can't change what it is held to.
//
//   GH_TOKEN=… GITHUB_REPOSITORY=owner/repo PR=123 node scripts/ai-review/gate.mjs
//   (DRY_RUN=1 prints the status instead of setting it)

import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { MARKER, parseComment } from "./format.mjs";

export const CONTEXT = "ai-review";
export const OVERRIDE_LABEL = "release-override";
const TRUSTED = new Set(["OWNER", "MEMBER", "COLLABORATOR"]);

/** Docs only: nothing to review. */
export const isDocsOnly = (files) =>
  files.length > 0 &&
  files.every((f) => /^docs\/.*\.md$/.test(f) || f === "README.md");

/**
 * Anything but docs and tests. Workflows and scripts count: they build and
 * deploy what goes live.
 */
export const isProduct = (f) => !/^(docs|tests)\//.test(f) && !/\.md$/.test(f);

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
 * pr: { head, labels }; files: paths the PR changes; comment: a picked comment
 * or null; changedSince: paths changed from the reviewed commit to the head,
 * or null when unknown.
 */
export function decide({ pr, files, comment, changedSince }) {
  const short = (sha) => sha.slice(0, 7);
  if (isDocsOnly(files))
    return { state: "success", description: "Docs only: no review needed" };
  const run = `Run the local AI review on ${short(pr.head)} (pr-review skill)`;
  if (!comment) return { state: "pending", description: run };

  const review = parseComment(comment.body);
  const by = comment.user?.login ? ` by @${comment.user.login}` : "";
  if (review.problems.length)
    return {
      state: "failure",
      description: `Review comment${by} unreadable: ${review.problems.join(", ")}`,
    };

  if (review.commit !== pr.head) {
    const prFiles = new Set(files);
    const changed = (changedSince ?? [])
      .filter((f) => prFiles.has(f))
      .filter(isProduct);
    if (changedSince === null || changed.length)
      return {
        state: "pending",
        description: `Product code changed since the review @ ${short(review.commit)}. ${run}`,
      };
  }

  const at = short(review.commit);
  if (review.verdict === "HOLD") {
    return pr.labels.includes(OVERRIDE_LABEL)
      ? {
          state: "success",
          description: `HOLD${by} overridden with ${OVERRIDE_LABEL}`,
        }
      : { state: "failure", description: `HOLD${by} @ ${at}` };
  }
  const alerts = review.alerts
    ? `, ⚠ ${review.alerts} alert${review.alerts > 1 ? "s" : ""}: read the comment`
    : "";
  return { state: "success", description: `OK${by} @ ${at}${alerts}` };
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
  if (!res.ok) {
    const error = new Error(`${method} ${path}: ${res.status}`);
    error.status = res.status;
    throw error;
  }
  return res.json();
}

async function all(path) {
  const items = [];
  for (let page = 1; ; page++) {
    const batch = await api(`${path}?per_page=100&page=${page}`);
    items.push(...batch);
    if (batch.length < 100) return items;
  }
}

async function main() {
  const repo = process.env.GITHUB_REPOSITORY;
  const number = process.env.PR;
  const pr = await api(`repos/${repo}/pulls/${number}`);
  if (pr.state !== "open") return console.log(`PR #${number} is ${pr.state}.`);
  const head = pr.head.sha;
  const [files, comments] = await Promise.all([
    all(`repos/${repo}/pulls/${number}/files`),
    all(`repos/${repo}/issues/${number}/comments`),
  ]);
  const comment = pickComment(comments);
  const reviewed = comment && parseComment(comment.body)?.commit;
  let changedSince = [];
  if (reviewed && reviewed !== head) {
    // Compare only works when the reviewed commit is an ancestor of the head;
    // after a force push it isn't, and the review is stale.
    const cmp = await api(`repos/${repo}/compare/${reviewed}...${head}`).catch(
      () => null,
    );
    changedSince =
      cmp?.merge_base_commit?.sha === reviewed
        ? (cmp.files ?? []).map((f) => f.filename)
        : null;
  }
  const result = decide({
    pr: { head, labels: pr.labels.map((l) => l.name) },
    files: files.flatMap((f) =>
      f.previous_filename ? [f.filename, f.previous_filename] : [f.filename],
    ),
    comment,
    changedSince,
  });
  // GitHub answers 422 to a status description with characters outside the
  // Basic Multilingual Plane (emoji such as 🚨), so those never go in.
  const description = result.description
    .replace(/[\u{10000}-\u{10FFFF}]/gu, "")
    .slice(0, 140);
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
  const line = `${CONTEXT} on ${head.slice(0, 7)}: ${result.state}, ${description}`;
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
