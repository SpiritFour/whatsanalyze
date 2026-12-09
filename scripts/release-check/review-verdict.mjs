#!/usr/bin/env node
// Turns the Claude review's JSON (claude-review.yml) into one sticky PR
// comment and the `claude-review` commit status that can block the merge.
//
// A hold stands only for findings the second look confirmed. A partner's
// `release-override` label turns a hold into a pass, visibly.
//
// Env: REVIEW and VERIFY (the two passes' structured output, may be empty),
// FACTS_MD (path), GITHUB_TOKEN, GITHUB_REPOSITORY, PR, HEAD_SHA, RUN_URL.

import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export const MARKER = "<!-- claude-review -->";
export const OVERRIDE_LABEL = "release-override";

function parse(json) {
  try {
    return json ? JSON.parse(json) : null;
  } catch {
    return null;
  }
}

/** Pure: what the verdict is, given both passes and the labels. */
export function finalVerdict(review, verify, labels) {
  if (!review || !Array.isArray(review.blocking)) {
    return { state: "error", verdict: "error", confirmed: [], rejected: [] };
  }
  const blocking = review.verdict === "hold" ? review.blocking : [];
  const results = Array.isArray(verify?.results) ? verify.results : null;
  const confirmed = [];
  const rejected = [];
  blocking.forEach((finding, index) => {
    // Without a second look (it failed), a hold stays a hold.
    const r = results
      ? results.find((x) => x.index === index)
      : { confirmed: true };
    if (r?.confirmed) confirmed.push(finding);
    else rejected.push({ ...finding, reason: r?.reason ?? "not confirmed" });
  });
  const verdict = confirmed.length ? "hold" : "ship";
  const overridden = verdict === "hold" && labels.includes(OVERRIDE_LABEL);
  return {
    verdict,
    overridden,
    state: verdict === "ship" || overridden ? "success" : "failure",
    confirmed,
    rejected,
    unconfirmedHold: verdict === "hold" && !results,
  };
}

const bullet = (items) => items.map((i) => `- ${i}`).join("\n");
const quote = (text) =>
  String(text ?? "")
    .split("\n")
    .map((l) => `  > ${l}`)
    .join("\n");
const where = (f) => `\`${f.file}${f.line ? `:${f.line}` : ""}\``;

export function commentBody({ review, result, factsMd, sha, runUrl }) {
  const short = sha.slice(0, 7);
  if (result.verdict === "error") {
    return `${MARKER}\n### Claude review: didn't finish @ ${short}\n\nThe review produced no verdict. Re-run the job: [run](${runUrl}).\n`;
  }
  const title =
    result.verdict === "hold"
      ? result.overridden
        ? `hold, overridden with \`${OVERRIDE_LABEL}\``
        : "hold"
      : "ship";
  const parts = [
    MARKER,
    `### Claude review: ${title} @ ${short}`,
    "",
    review.summary || "",
  ];
  if (result.confirmed.length) {
    parts.push(
      "",
      result.unconfirmedHold
        ? "**Blocking** (the second look didn't run, so these are unconfirmed)"
        : "**Blocking**, confirmed on a second look",
      ...result.confirmed.map(
        (f) => `- **${f.rule}** ${where(f)}: ${f.why}\n${quote(f.evidence)}`,
      ),
    );
  }
  const notes = [
    ...result.rejected.map(
      (f) => `${where(f)}: ${f.why} (not blocking: ${f.reason})`,
    ),
    ...(review.notes || []),
  ];
  if (notes.length) parts.push("", "**Notes**", bullet(notes));
  if (review.needs_device?.length) {
    parts.push(
      "",
      "**Only a device can confirm** (for the full release check)",
      bullet(review.needs_device),
    );
  }
  if (review.not_checked?.length)
    parts.push("", "**Not checked**", bullet(review.not_checked));
  if (factsMd) {
    parts.push(
      "",
      "<details><summary>Facts from the script</summary>",
      "",
      factsMd.trim(),
      "",
      "</details>",
    );
  }
  parts.push(
    "",
    `<sub>Claude's judgement, and it can be wrong. A hold blocks the merge until it's fixed or a partner adds the \`${OVERRIDE_LABEL}\` label. Rules: \`.claude/skills/release-check/ci-review.md\` · [run](${runUrl})</sub>`,
  );
  return parts.join("\n") + "\n";
}

export function statusDescription(result) {
  if (result.state === "error") return "The review didn't finish; re-run it";
  if (result.overridden) return `Hold overridden with ${OVERRIDE_LABEL}`;
  if (result.verdict === "hold") {
    const rules = [...new Set(result.confirmed.map((f) => f.rule))].join(", ");
    return `Hold: ${result.confirmed.length} blocking (${rules})`;
  }
  return result.rejected.length ? "Ship (holds not confirmed)" : "Ship";
}

async function api(path, { method = "GET", body } = {}) {
  const res = await fetch(`https://api.github.com/${path}`, {
    method,
    headers: {
      authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      accept: "application/vnd.github+json",
      "content-type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok)
    throw new Error(`${method} ${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

async function main() {
  const {
    GITHUB_REPOSITORY: repo,
    PR: pr,
    HEAD_SHA: sha,
    RUN_URL: runUrl,
  } = process.env;
  const review = parse(process.env.REVIEW);
  const verify = parse(process.env.VERIFY);
  const labels = (await api(`repos/${repo}/issues/${pr}/labels`)).map(
    (l) => l.name,
  );
  const result = finalVerdict(review, verify, labels);
  let factsMd = "";
  try {
    factsMd = readFileSync(process.env.FACTS_MD, "utf8");
  } catch {
    // The facts step failed; the comment goes without them.
  }
  const body = commentBody({ review, result, factsMd, sha, runUrl });

  const comments = await api(
    `repos/${repo}/issues/${pr}/comments?per_page=100`,
  );
  const mine = comments.find(
    (c) =>
      c.user?.login === "github-actions[bot]" && c.body?.startsWith(MARKER),
  );
  if (mine)
    await api(`repos/${repo}/issues/comments/${mine.id}`, {
      method: "PATCH",
      body: { body },
    });
  else
    await api(`repos/${repo}/issues/${pr}/comments`, {
      method: "POST",
      body: { body },
    });

  await api(`repos/${repo}/statuses/${sha}`, {
    method: "POST",
    body: {
      state: result.state,
      context: "claude-review",
      description: statusDescription(result).slice(0, 140),
      target_url: runUrl,
    },
  });
  console.log(`claude-review: ${result.state} (${statusDescription(result)})`);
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
