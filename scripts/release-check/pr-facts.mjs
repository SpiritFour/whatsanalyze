#!/usr/bin/env node
// The facts about a PR that a script can establish for certain, so neither
// the release gate nor the Claude review has to guess them: which risky areas
// it touches (and so whether it needs the full release check), which GA4
// events or tracking helpers it removes, and whether it changes the backend.
//
//   node scripts/release-check/pr-facts.mjs [--base origin/main] [--head HEAD]
//        [--json facts.json] [--md facts.md]
//
// Compares head with its merge base with base, like a PR diff. Exits 0; the
// gate (gate.mjs) decides what fails.

import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// Paths whose changes need `Release check: full`: they earn the money or
// behave differently in iOS Safari. Keep in step with docs/release-process.md.
export const FULL_AREAS = {
  "money pages": [
    /^pages\/index\.vue$/,
    /^pages\/subscribe\.vue$/,
    /^pages\/tools\/(ai-chat-analyzer|whatsapp-to-pdf)\.vue$/,
    /^utils\/(pricing|subscription)\.ts$/,
    /^composables\/useSubscribeLink\.ts$/,
    /^components\/(SubscribeBtn|Cta)\.vue$/,
    /Paywall[^/]*\.vue$/,
    /^components\/library\/LibraryOffer\.vue$/,
    /^functions\/src\/stripe\//,
  ],
  pdf: [
    /^utils\/pdf\//,
    /^components\/pdf\//,
    /^components\/(DownloadPopup|PdfExample)\.vue$/,
    /^components\/ChatVisualization\/PdfDownloadPopup\.vue$/,
    /^assets\/pdf-fonts\//,
  ],
  "file import": [
    /^utils\/messengers\/(?!landing)/,
    /^utils\/(attachments|zipChatText|uploadStore|chatFingerprint)\.ts$/,
    /^utils\/(transformChatData|systemMessages|messageAttachments)\.js$/,
    /^components\/(FileHandler|ChatChooser)\.vue$/,
    /^components\/tools\/ToolDropzone\.vue$/,
  ],
  sharing: [
    /^components\/Share[^/]*\.vue$/,
    /^utils\/social\//,
    /^utils\/wrapped\/shareCard\.ts$/,
    /^utils\/image\//,
    /^pages\/s\.vue$/,
  ],
  ai: [
    /^utils\/ai\//,
    /^components\/ai\//,
    /^utils\/transcribe\//,
    /^functions\/src\/ai\//,
  ],
  backend: [/^functions\//, /^firestore\.rules$/, /^firebase\.json$/],
};

// Not a reason for the full check, but worth a reviewer's eye.
export const REVIEW_AREAS = {
  tracking: [/^composables\/useAnalytics\.ts$/],
  "checks and release process": [
    /^\.github\//,
    /^\.claude\/skills\//,
    /^scripts\/release-check\//,
    /^docs\/release-process\.md$/,
    /^CLAUDE\.md$/,
    /^AGENTS\.md$/,
  ],
};

const CODE = ["*.vue", "*.ts", "*.js", "*.mjs"];
const NOT_TESTS = [":!tests/**", ":!**/*.spec.*", ":!scripts/**"];

function git(args) {
  return execFileSync("git", args, {
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
  });
}

function gitLines(args) {
  try {
    return git(args).split("\n").filter(Boolean);
  } catch (err) {
    // git grep exits 1 when nothing matches.
    if (err.status === 1) return [];
    throw err;
  }
}

/** GA4 event names passed to trackEvent("…") anywhere in the app at ref. */
export function eventNames(ref) {
  const files = gitLines([
    "grep",
    "-l",
    "trackEvent(",
    ref,
    "--",
    ...CODE,
    ...NOT_TESTS,
  ]);
  const names = new Set();
  for (const entry of files) {
    const path = entry.slice(ref.length + 1);
    const text = git(["show", `${ref}:${path}`]);
    for (const m of text.matchAll(
      /trackEvent\(\s*["'`]([a-z][a-z0-9_]*)["'`]/g,
    )) {
      names.add(m[1]);
    }
  }
  return names;
}

/** How often each tracking helper (analyticsX.method) is called at ref. */
export function helperCalls(ref) {
  const counts = new Map();
  const hits = gitLines([
    "grep",
    "-hoE",
    "analytics[A-Z][A-Za-z]*\\.[a-zA-Z]+\\(",
    ref,
    "--",
    ...CODE,
    ...NOT_TESTS,
  ]);
  for (const hit of hits) {
    const call = hit.replace(/^[^:]*:/, "").slice(0, -1);
    counts.set(call, (counts.get(call) ?? 0) + 1);
  }
  return counts;
}

function areasOf(files, table) {
  const found = {};
  for (const [area, patterns] of Object.entries(table)) {
    const hits = files.filter((f) => patterns.some((p) => p.test(f)));
    if (hits.length) found[area] = hits;
  }
  return found;
}

export function prFacts({ base = "origin/main", head = "HEAD" } = {}) {
  const mergeBase = git(["merge-base", base, head]).trim();
  const headSha = git(["rev-parse", head]).trim();
  const status = gitLines(["diff", "--name-status", "-M", mergeBase, headSha]);
  const files = [];
  const removedFiles = [];
  for (const line of status) {
    const [kind, ...paths] = line.split("\t");
    files.push(...paths);
    if (kind === "D") removedFiles.push(paths[0]);
  }
  const unique = [...new Set(files)];
  const shortstat = git(["diff", "--shortstat", mergeBase, headSha]).trim();

  const fullAreas = areasOf(unique, FULL_AREAS);
  const reviewAreas = areasOf(unique, REVIEW_AREAS);

  const beforeEvents = eventNames(mergeBase);
  const afterEvents = eventNames(headSha);
  const beforeCalls = helperCalls(mergeBase);
  const afterCalls = helperCalls(headSha);

  return {
    base: mergeBase,
    head: headSha,
    shortstat,
    files: unique,
    removedFiles,
    needsFull: Object.keys(fullAreas).length > 0,
    fullAreas,
    reviewAreas,
    backendChanged: "backend" in fullAreas,
    ga4: {
      removedEvents: [...beforeEvents]
        .filter((e) => !afterEvents.has(e))
        .sort(),
      addedEvents: [...afterEvents].filter((e) => !beforeEvents.has(e)).sort(),
      helpersNoLongerCalled: [...beforeCalls.keys()]
        .filter((c) => !afterCalls.has(c))
        .sort(),
      newHelpers: [...afterCalls.keys()]
        .filter((c) => !beforeCalls.has(c))
        .sort(),
    },
  };
}

const list = (items) =>
  items.length ? items.map((i) => `\`${i}\``).join(", ") : "none";

export function factsMarkdown(f) {
  const lines = [
    `Facts for ${f.base.slice(0, 7)}...${f.head.slice(0, 7)} (${f.shortstat || "no changes"}), established by scripts/release-check/pr-facts.mjs:`,
    "",
    `- **Release check needed:** ${f.needsFull ? "full" : "e2e is enough"}`,
  ];
  for (const [area, files] of Object.entries(f.fullAreas)) {
    lines.push(
      `  - ${area}: ${list(files.slice(0, 8))}${files.length > 8 ? ` and ${files.length - 8} more` : ""}`,
    );
  }
  for (const [area, files] of Object.entries(f.reviewAreas)) {
    lines.push(`- **Also touches ${area}:** ${list(files.slice(0, 8))}`);
  }
  lines.push(
    `- **GA4 events removed:** ${list(f.ga4.removedEvents)}`,
    `- **Tracking helpers no longer called anywhere:** ${list(f.ga4.helpersNoLongerCalled)}`,
    `- **GA4 events added:** ${list(f.ga4.addedEvents)}`,
    `- **Backend (functions, rules) changed:** ${f.backendChanged ? "yes" : "no"}`,
    `- **Files deleted:** ${list(f.removedFiles)}`,
  );
  return lines.join("\n") + "\n";
}

function main(argv) {
  const opt = { base: "origin/main", head: "HEAD" };
  for (let i = 0; i < argv.length; i += 2)
    opt[argv[i].replace(/^--/, "")] = argv[i + 1];
  const facts = prFacts(opt);
  if (opt.json) writeFileSync(opt.json, JSON.stringify(facts, null, 2));
  const md = factsMarkdown(facts);
  if (opt.md) writeFileSync(opt.md, md);
  if (!opt.json && !opt.md) process.stdout.write(md);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  main(process.argv.slice(2));
}
