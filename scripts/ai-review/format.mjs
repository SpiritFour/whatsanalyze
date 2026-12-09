// The AI review comment: what the local review posts on a PR, and what the
// `ai-review` gate (.github/workflows/ai-review.yml) reads back. One module
// for both sides, so the format can't drift. See docs/release-process.md.
//
// The comment is a heartbeat: it names the full commit it reviewed, so any
// push makes it stale and the gate asks for a new review.

export const MARKER = "<!-- ai-review:v1 -->";

/** What every review confirms. The gate needs all of them ticked for OK. */
export const CHECKS = [
  ["diff", "Read the whole diff; it does what the PR description says"],
  [
    "removed",
    'Nothing a user could see or use is gone, or the PR lists it under "Removed or replaced"',
  ],
  [
    "tests",
    "Lint, unit tests, the build and the e2e specs of the touched areas pass locally",
  ],
  [
    "flows",
    "Walked the flows of the touched product areas in a browser (pr-facts.mjs), or none are touched",
  ],
  ["ga4", "No GA4 event or parameter removed or renamed"],
  [
    "privacy",
    "Chat content goes nowhere new; no tracking before consent where the page asks",
  ],
  [
    "public",
    "No figures, personal data or secrets in the diff, the PR text or this comment",
  ],
  [
    "decisions",
    "Fits the team's decisions in whatsanalyze-internal, or the PR raises the change",
  ],
];

export const VERDICTS = ["OK", "HOLD"];

// From the internal product check: an amount of money, a percentage or a
// count of people or sales. This repo is public, so such text is refused.
export const FIGURE =
  /([€$£]\s?\d)|(\d[\d.,]*\s?(€|\$|£|%|eur\b|usd\b|chf\b|gbp\b|percent))|(\b\d[\d.,]*\s?k?\s+(visitors?|users?|subscribers?|customers?|buyers?|sales|purchases|orders|checkouts?|clicks|sessions|sign-?ups|downloads|people)\b)/i;

const SHA = /^[0-9a-f]{40}$/;

/**
 * "not needed", "ship @ <sha>" or "hold @ <sha>" → { state, sha }, or null
 * when it is none of those.
 */
export function parseIos(value) {
  const v = String(value ?? "")
    .trim()
    .toLowerCase();
  if (v === "not needed") return { state: "not needed", sha: null };
  const m = v.match(/^(ship|hold)\s*@\s*([0-9a-f]{7,40})$/);
  return m ? { state: m[1], sha: m[2] } : null;
}

/** Problems with a review before it is posted; empty when it may go out. */
export function validateReview(review) {
  const problems = [];
  if (!VERDICTS.includes(review.verdict))
    problems.push(`verdict must be one of ${VERDICTS.join(", ")}`);
  if (!SHA.test(review.commit ?? ""))
    problems.push("commit must be the full 40-character head commit");
  if (!parseIos(review.ios))
    problems.push(
      'ios must be "not needed", "ship @ <commit>" or "hold @ <commit>"',
    );
  for (const [id] of CHECKS) {
    if (typeof review.checks?.[id] !== "boolean")
      problems.push(`checks.${id} must be true or false`);
  }
  const unticked = CHECKS.filter(([id]) => review.checks?.[id] === false);
  if (review.verdict === "OK" && unticked.length)
    problems.push(
      `an OK needs every check: ${unticked.map(([id]) => id).join(", ")} not ticked`,
    );
  if (review.verdict === "OK" && parseIos(review.ios)?.state === "hold")
    problems.push("an OK can't carry an iOS hold");
  const text = [...(review.notes ?? []), ...(review.ran ?? [])];
  for (const line of text) {
    if (FIGURE.test(line))
      problems.push(
        `this repo is public, so no figures in the comment: "${line}"`,
      );
  }
  return problems;
}

/** The comment's markdown. */
export function formatComment(review) {
  const short = review.commit.slice(0, 7);
  const block = [
    `verdict: ${review.verdict}`,
    `commit: ${review.commit}`,
    `agent: ${review.agent || "unnamed agent"}, run locally`,
    `by: @${review.by}`,
    `ios: ${String(review.ios).trim().toLowerCase()}`,
    "checks:",
    ...CHECKS.map(
      ([id, label]) =>
        `[${review.checks[id] ? "x" : " "}] ${id.padEnd(9)} ${label}`,
    ),
  ];
  const lines = [
    MARKER,
    `### AI review: ${review.verdict} @ ${short}`,
    "",
    "```text",
    ...block,
    "```",
  ];
  if (review.notes?.length) {
    lines.push("", "**Notes**", "", ...review.notes.map((n) => `- ${n}`));
  }
  if (review.ran?.length) {
    lines.push("", `**Ran:** ${review.ran.map((r) => `\`${r}\``).join(", ")}`);
  }
  lines.push(
    "",
    "<sub>A local review (docs/release-process.md). It counts for this commit only: after a push, review again.</sub>",
  );
  return lines.join("\n") + "\n";
}

/**
 * Reads a comment back. Null when it isn't an AI review; otherwise the fields
 * found, with `problems` listing what is malformed.
 */
export function parseComment(body) {
  const text = String(body ?? "").replace(/\r\n/g, "\n");
  if (!text.includes(MARKER)) return null;
  const block = text.match(/```text\n([\s\S]*?)\n```/);
  const out = { checks: {}, problems: [] };
  if (!block) {
    out.problems.push("no ```text block");
    return out;
  }
  for (const line of block[1].split("\n")) {
    const field = line.match(/^(verdict|commit|agent|by|ios):\s*(.*)$/);
    if (field) {
      out[field[1]] = field[2].trim();
      continue;
    }
    const check = line.match(/^\[([ xX])\]\s+([a-z0-9-]+)\b/);
    if (check) out.checks[check[2]] = check[1] !== " ";
  }
  if (!VERDICTS.includes(out.verdict)) out.problems.push("no verdict");
  out.commit = out.commit?.toLowerCase();
  if (!SHA.test(out.commit ?? "")) out.problems.push("no full commit");
  out.ios = parseIos(out.ios);
  if (!out.ios) out.problems.push("no ios line");
  return out;
}
