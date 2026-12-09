#!/usr/bin/env node
// The release gate: the part of "may this PR go live?" that a script can
// decide for certain. Runs in CI on every PR into main (release-gate.yml).
// The product check (an agent on the PR preview) and the iOS check (local,
// in the iOS Simulator) do the rest; see docs/release-process.md.
//
//   PR_BODY=… PR_LABELS='["…"]' node scripts/release-check/gate.mjs --base <sha> --head <sha>
//
// Fails when
// - the PR touches an area that behaves differently in iOS Safari (pdf, file
//   import, sharing, AI) and the description has no
//   `iOS check: @ <commit> — ship` line naming a commit of this PR, or later
//   commits touch such an area again,
// - a GA4 event disappears.
// A partner can merge anyway with the `release-override` label; the gate then
// passes and lists what it overrode.

import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { iosAreasOf, prFacts } from "./pr-facts.mjs";

export const OVERRIDE_LABEL = "release-override";

const LINE = /^[#>*_ -]*ios check[*_]*:(.*)$/im;

/** The `iOS check: @ <commit> — ship` line, or null. */
export function parseIosCheck(body) {
  const m = (body || "").match(LINE);
  if (!m) return null;
  const rest = m[1];
  return {
    sha: rest.match(/@\s*`?([0-9a-f]{7,40})\b/i)?.[1]?.toLowerCase() ?? null,
    verdict: rest.match(/\b(ship|hold)\b/i)?.[1]?.toLowerCase() ?? null,
  };
}

function git(args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

/** Pure decision, so it can be tested without git. */
export function decide({ facts, iosCheck, prCommits, changedSince }) {
  const problems = [];
  const warnings = [];
  const line = "`iOS check: @ <commit> — ship`";

  if (facts.needsIosCheck) {
    const areas = facts.iosAreas.join(", ");
    if (!iosCheck) {
      problems.push(
        `This PR touches ${areas}, which behave differently in iOS Safari. Run the iOS check (docs/ios-validation.md) and add ${line} to the description.`,
      );
    } else if (!iosCheck.sha) {
      problems.push(`Name the commit the iOS check ran on: ${line}.`);
    } else {
      const checked = prCommits.find((c) => c.startsWith(iosCheck.sha));
      if (!checked) {
        problems.push(
          `Commit ${iosCheck.sha} isn't one of this PR's commits. Run the iOS check on the PR and name a commit from it.`,
        );
      } else if (checked !== facts.head) {
        const later = changedSince(checked);
        const again = iosAreasOf(later);
        if (again.length) {
          problems.push(
            `Commits after the iOS-checked one (${iosCheck.sha}) change ${again.join(", ")} again. Run the iOS check on the newest commit.`,
          );
        } else if (later.length) {
          warnings.push(
            `Commits after the iOS-checked one (${iosCheck.sha}) change ${later.length} file(s) outside the iOS areas: ${later.slice(0, 5).join(", ")}.`,
          );
        }
      }
      if (iosCheck.verdict !== "ship") {
        problems.push(
          `The iOS check's verdict is ${iosCheck.verdict ? `"${iosCheck.verdict}"` : "missing"}. Only "ship" may go live.`,
        );
      }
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
  const iosCheck = parseIosCheck(process.env.PR_BODY);
  const labels = JSON.parse(process.env.PR_LABELS || "[]");
  const prCommits = git(["rev-list", `${facts.base}..${facts.head}`])
    .split("\n")
    .filter(Boolean);
  const changedSince = (sha) =>
    git(["diff", "--name-only", sha, facts.head]).split("\n").filter(Boolean);

  const { problems, warnings } = decide({
    facts,
    iosCheck,
    prCommits,
    changedSince,
  });
  const overridden = problems.length > 0 && labels.includes(OVERRIDE_LABEL);

  for (const w of warnings) console.log(`::warning::${w}`);
  for (const p of problems) {
    console.log(`${overridden ? "::warning::Overridden: " : "::error::"}${p}`);
  }

  const product = facts.needsProductCheck
    ? `needed (${Object.keys(facts.productAreas).join(", ")}); it reports as the \`product-check\` status`
    : "not needed";
  const ios = facts.needsIosCheck
    ? `needed (${facts.iosAreas.join(", ")})`
    : "not needed";
  const stated = iosCheck
    ? `; stated${iosCheck.sha ? ` @ ${iosCheck.sha}` : ""}${iosCheck.verdict ? `, ${iosCheck.verdict}` : ""}`
    : "";
  const summary = [
    "## Release gate",
    "",
    `Product check: ${product}`,
    `iOS check: ${ios}${stated}`,
    "",
    ...problems.map((p) => `- ${overridden ? "Overridden: " : "❌ "}${p}`),
    ...warnings.map((w) => `- ⚠️ ${w}`),
    problems.length === 0 ? "- ✅ Passes." : "",
    overridden ? `\nPassed because of the \`${OVERRIDE_LABEL}\` label.` : "",
  ].join("\n");
  if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + "\n");
  } else console.log(summary);

  process.exit(problems.length && !overridden ? 1 : 0);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main(process.argv.slice(2));
}
