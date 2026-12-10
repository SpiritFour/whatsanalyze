// The AI review comment: what `pnpm ai-review` posts on a PR and what the
// `ai-review` gate reads back. One module for both sides.

export const MARKER = "<!-- ai-review:v1 -->";
export const VERDICTS = ["OK", "HOLD"];
export const ALERT = "🚨";

// Money, percentages and counts of people or sales. This repo is public, so
// the post script refuses notes that carry them.
export const FIGURE =
  /([€$£]\s?\d)|(\d[\d.,]*\s?(€|\$|£|%|eur\b|usd\b|chf\b|gbp\b|percent))|(\b\d[\d.,]*\s?k?\s+(visitors?|users?|subscribers?|customers?|buyers?|sales|purchases|orders|checkouts?|clicks|sessions|sign-?ups|downloads|people)\b)/i;

const SHA = /^[0-9a-f]{40}$/;

/** Problems with a review before it is posted; empty when it may go out. */
export function validateReview({ verdict, commit, notes = "" }) {
  const problems = [];
  if (!VERDICTS.includes(verdict))
    problems.push(`verdict must be ${VERDICTS.join(" or ")}`);
  if (!SHA.test(commit ?? "")) problems.push("commit must be a full SHA");
  if (!notes.trim()) problems.push("notes are empty");
  for (const line of notes.split("\n"))
    if (FIGURE.test(line))
      problems.push(`no figures in a public comment: "${line.trim()}"`);
  return problems;
}

/** The comment's markdown. */
export function formatComment({ verdict, commit, by, notes }) {
  return [
    MARKER,
    `### AI review: ${verdict} @ ${commit.slice(0, 7)}${notes.includes(ALERT) ? ` ${ALERT} check the alerts below` : ""}`,
    "",
    "```text",
    `verdict: ${verdict}`,
    `commit: ${commit}`,
    `by: @${by}`,
    "```",
    "",
    notes.trim(),
    "",
    "<sub>Local review (docs/release-process.md). Later commits that change product code in this PR make it stale.</sub>",
    "",
  ].join("\n");
}

/** Reads a comment back: null if it isn't a review, else { verdict, commit, alerts, problems }. */
export function parseComment(body) {
  const text = String(body ?? "").replace(/\r\n/g, "\n");
  if (!text.includes(MARKER)) return null;
  const field = (name) =>
    text.match(new RegExp(`^${name}:\\s*(\\S+)`, "m"))?.[1];
  const verdict = field("verdict");
  const commit = field("commit")?.toLowerCase();
  const problems = [];
  if (!VERDICTS.includes(verdict)) problems.push("no verdict");
  if (!SHA.test(commit ?? "")) problems.push("no full commit");
  const alerts = text
    .split("\n")
    .filter((l) => l.trim().startsWith(ALERT)).length;
  return { verdict, commit, alerts, problems };
}
