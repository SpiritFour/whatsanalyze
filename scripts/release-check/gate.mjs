#!/usr/bin/env node
// The release gate: the part of "may this PR go live?" that a script can
// decide for certain from the diff. Runs in CI on every PR
// (.github/workflows/release-gate.yml). The iOS check does the rest; see docs/release-process.md.
//
//   PR_LABELS='["…"]' node scripts/release-check/gate.mjs --base <sha> --head <sha>
//
// Fails when a GA4 event disappears: reports depend on them (CLAUDE.md). A
// loot goblin can merge anyway with the `release-override` label; the gate then
// passes and lists what it overrode.

import { appendFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { prFacts } from "./pr-facts.mjs";

export const OVERRIDE_LABEL = "release-override";

/** Pure decision, so it can be tested without git. */
export function decide({ facts }) {
  const problems = [];
  const warnings = [];
  if (facts.ga4.removedEvents.length) {
    problems.push(
      `GA4 events disappear: ${facts.ga4.removedEvents.join(", ")}. Reports depend on them (CLAUDE.md): keep them, or agree the removal and use the ${OVERRIDE_LABEL} label.`,
    );
  }
  if (facts.ga4.unreadableEvents?.length) {
    problems.push(
      `GA4 events this gate can't see: ${facts.ga4.unreadableEvents.join("; ")}. Name each event with a literal, trackEvent("name", …), so a PR that drops one fails here.`,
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
  const labels = JSON.parse(process.env.PR_LABELS || "[]");
  const { problems, warnings } = decide({ facts });
  const overridden = problems.length > 0 && labels.includes(OVERRIDE_LABEL);

  for (const w of warnings) console.log(`::warning::${w}`);
  for (const p of problems) {
    console.log(`${overridden ? "::warning::Overridden: " : "::error::"}${p}`);
  }

  const areas = Object.keys(facts.productAreas);
  const summary = [
    "## Release gate",
    "",
    `Product areas: ${areas.length ? areas.join(", ") : "none"}`,
    `iOS check: ${facts.needsIosCheck ? `needed (${facts.iosAreas.join(", ")}), state it in the PR` : "not needed"}`,
    `GA4 events added: ${facts.ga4.addedEvents.join(", ") || "none"}`,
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
