#!/usr/bin/env node
// The release gate: the part of "may this PR go live?" that a script can
// decide for certain. Runs in CI on every PR into main (release-gate.yml).
//
//   PR_BODY=… PR_LABELS='["…"]' node scripts/release-check/gate.mjs --base <sha> --head <sha>
//
// Fails when
// - the description has no "Release check: full" or "Release check: e2e" line,
// - the PR touches a risky area (pr-facts.mjs) but says e2e,
// - a full check doesn't name the commit it ran on, that commit isn't in the
//   PR, its verdict isn't "ship", or later commits touch a risky area again,
// - a GA4 event disappears.
// A partner can merge anyway with the `release-override` label; the gate then
// passes and lists what it overrode.

import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { FULL_AREAS, prFacts } from "./pr-facts.mjs";

export const OVERRIDE_LABEL = "release-override";

const LINE = /^[#>*_ -]*release check[*_]*:[*_ ]*(full|e2e)\b(.*)$/im;

export function parseStatement(body) {
  const m = (body || "").match(LINE);
  if (!m) return null;
  const rest = m[2];
  return {
    tier: m[1].toLowerCase(),
    sha: rest.match(/@\s*`?([0-9a-f]{7,40})\b/i)?.[1]?.toLowerCase() ?? null,
    verdict: rest.match(/\b(ship|hold)\b/i)?.[1]?.toLowerCase() ?? null,
  };
}

function git(args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

function areasTouched(files) {
  return Object.entries(FULL_AREAS)
    .filter(([, patterns]) =>
      files.some((f) => patterns.some((p) => p.test(f))),
    )
    .map(([area]) => area);
}

/** Pure decision, so it can be tested without git. */
export function decide({ facts, statement, prCommits, changedSince }) {
  const problems = [];
  const warnings = [];
  const areas = Object.keys(facts.fullAreas);

  if (!statement) {
    problems.push(
      "The description has no release check line. Add `Release check: e2e` for a small fix, or `Release check: full @ <commit> — ship` after the full check (docs/release-process.md).",
    );
  } else if (statement.tier === "e2e" && facts.needsFull) {
    problems.push(
      `This PR touches ${areas.join(", ")}, so it needs the full release check, not e2e. Run .claude/skills/release-check/SKILL.md and write \`Release check: full @ <commit> — ship\`.`,
    );
  } else if (statement.tier === "full") {
    if (!statement.sha) {
      problems.push(
        "Name the commit the full check ran on: `Release check: full @ <commit> — ship`.",
      );
    } else {
      const checked = prCommits.find((c) => c.startsWith(statement.sha));
      if (!checked) {
        problems.push(
          `Commit ${statement.sha} isn't one of this PR's commits. Run the full check on the PR and name a commit from it.`,
        );
      } else if (checked !== facts.head) {
        const later = changedSince(checked);
        const risky = areasTouched(later);
        if (risky.length) {
          problems.push(
            `Commits after the checked one (${statement.sha}) change ${risky.join(", ")} again. Run the full check on the newest commit.`,
          );
        } else if (later.length) {
          warnings.push(
            `Commits after the checked one (${statement.sha}) change only ${later.length} file(s) outside the risky areas: ${later.slice(0, 5).join(", ")}.`,
          );
        }
      }
    }
    if (statement.verdict !== "ship") {
      problems.push(
        `The full check's verdict is ${statement.verdict ? `"${statement.verdict}"` : "missing"}. Only "ship" may go live.`,
      );
    }
  }

  if (facts.ga4.removedEvents.length) {
    problems.push(
      `GA4 events disappear: ${facts.ga4.removedEvents.join(", ")}. Reports depend on them (CLAUDE.md): keep them, or agree the removal and use the ${OVERRIDE_LABEL} label.`,
    );
  }
  if (facts.ga4.helpersNoLongerCalled.length) {
    warnings.push(
      `Tracking helpers no longer called anywhere: ${facts.ga4.helpersNoLongerCalled.join(", ")}. Fine if they moved; otherwise their events stop.`,
    );
  }
  return { problems, warnings };
}

function main(argv) {
  const opt = {};
  for (let i = 0; i < argv.length; i += 2)
    opt[argv[i].replace(/^--/, "")] = argv[i + 1];
  const facts = prFacts({ base: opt.base, head: opt.head });
  const statement = parseStatement(process.env.PR_BODY);
  const labels = JSON.parse(process.env.PR_LABELS || "[]");
  const prCommits = git(["rev-list", `${facts.base}..${facts.head}`])
    .split("\n")
    .filter(Boolean);
  const changedSince = (sha) =>
    git(["diff", "--name-only", sha, facts.head]).split("\n").filter(Boolean);

  const { problems, warnings } = decide({
    facts,
    statement,
    prCommits,
    changedSince,
  });
  const overridden = problems.length > 0 && labels.includes(OVERRIDE_LABEL);

  for (const w of warnings) console.log(`::warning::${w}`);
  for (const p of problems)
    console.log(`${overridden ? "::warning::Overridden: " : "::error::"}${p}`);

  const summary = [
    "## Release gate",
    "",
    statement
      ? `Stated: \`Release check: ${statement.tier}\`${statement.sha ? ` @ ${statement.sha}` : ""}${statement.verdict ? `, ${statement.verdict}` : ""}`
      : "Stated: nothing",
    `Needed: ${facts.needsFull ? `full (${Object.keys(facts.fullAreas).join(", ")})` : "e2e"}`,
    "",
    ...problems.map((p) => `- ${overridden ? "Overridden: " : "❌ "}${p}`),
    ...warnings.map((w) => `- ⚠️ ${w}`),
    problems.length === 0 ? "- ✅ Passes." : "",
    overridden ? `\nPassed because of the \`${OVERRIDE_LABEL}\` label.` : "",
  ].join("\n");
  if (process.env.GITHUB_STEP_SUMMARY)
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + "\n");
  else console.log(summary);

  process.exit(problems.length && !overridden ? 1 : 0);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main(process.argv.slice(2));
}
