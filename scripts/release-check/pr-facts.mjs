#!/usr/bin/env node
// The facts about a PR that a script can establish for certain, so neither
// the release gate nor a reviewer has to guess
// them: which product areas it touches, the user flows to walk for them,
// whether it needs the iOS check, which GA4 events or tracking helpers it
// removes, and whether it changes the backend.
//
//   node scripts/release-check/pr-facts.mjs [--base origin/main] [--head HEAD]
//        [--json facts.json] [--md facts.md]
//
// Compares head with its merge base with base, like a PR diff. Exits 0; the
// release gate (gate.mjs) decides what fails.

import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// Product areas: the paid outputs and money pages, or what breaks in ways
// only a browser shows. Walk `flows` for each area a PR touches. `ios: true` areas behave
// differently in iOS Safari and also need the iOS check in the simulator.
// Keep in step with docs/release-process.md.
export const PRODUCT_AREAS = {
  "money pages": {
    ios: false,
    paths: [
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
    flows: [
      "Home at phone size (393x852) and desktop: the first screen with the upload box, the sample button and the messengers row; then load the sample chat.",
      "/subscribe: the plans, prices and texts; the checkout button reaches Stripe's checkout page. Stop there and never type payment details.",
      "AI analyzer (/tools/ai-chat-analyzer/): sample chat, the free AI preview, then what the paywall offers and at what price.",
      "PDF tool (/tools/whatsapp-to-pdf/): sample chat, then the PDF offers and their prices.",
    ],
  },
  pdf: {
    ios: true,
    paths: [
      /^utils\/pdf\//,
      /^components\/pdf\//,
      /^components\/(DownloadPopup|PdfExample)\.vue$/,
      /^components\/ChatVisualization\/PdfDownloadPopup\.vue$/,
      /^assets\/pdf-fonts\//,
    ],
    flows: [
      "PDF tool with the sample chat, and with a fixture from tests/fixtures/importers in each language or script the PR touches: the free preview, then the download. Open the downloaded file with pdftotext: names and messages are there in their script, and no page is empty.",
    ],
  },
  "file import": {
    ios: true,
    paths: [
      /^utils\/messengers\/(?!landing)/,
      /^utils\/(attachments|zipChatText|uploadStore|chatFingerprint)\.ts$/,
      /^utils\/(transformChatData|systemMessages|messageAttachments)\.js$/,
      /^components\/(FileHandler|ChatChooser)\.vue$/,
      /^components\/tools\/ToolDropzone\.vue$/,
    ],
    flows: [
      "Upload a fixture from tests/fixtures/importers through the page's file input, one for each messenger the PR touches (one per messenger if it touches shared import code): the results show the right names, message counts and charts, in production and on the preview.",
    ],
  },
  sharing: {
    ios: true,
    paths: [
      /^components\/Share[^/]*\.vue$/,
      /^utils\/social\//,
      /^utils\/wrapped\/shareCard\.ts$/,
      /^utils\/image\//,
      /^pages\/s\.vue$/,
    ],
    flows: [
      "Results of the sample chat: create the share link and the share image. The link opens in a new tab and shows the shared result; the image is not blank.",
    ],
  },
  ai: {
    ios: true,
    paths: [
      /^utils\/ai\//,
      /^components\/ai\//,
      /^utils\/transcribe\//,
      /^functions\/src\/ai\//,
    ],
    flows: [
      "AI analyzer with the sample chat: the cloud reading starts and finishes, answers in the page's language, and the free preview's limits read right. If the PR touches languages, repeat on one of those language pages.",
    ],
  },
  wrapped: {
    ios: false,
    paths: [/^pages\/wrapped\//, /^components\/wrapped\//, /^utils\/wrapped\//],
    flows: [
      "Wrapped with tests/fixtures/wrapped_group_ios.txt: the story plays to the end and the share card renders.",
    ],
  },
  backend: {
    ios: false,
    paths: [/^functions\//, /^firestore\.rules$/, /^firebase\.json$/],
    flows: [
      "The preview uses the dev project's functions, which run main's code unless someone deployed this PR's functions there. Name the flows above that depend on the backend, and whether what you saw fits the PR's backend change.",
    ],
  },
};

// Every review that walks flows checks these too.
export const ALWAYS_FLOWS = [
  "On every page you open: console errors.",
  "Network: which hosts each flow talks to. Flag any request that carries chat text, names or a file to a host that production doesn't send them to, and any tracking before consent where the page asks for consent.",
];

// Not product areas, but worth an eye.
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

const LITERAL_EVENT = /^\s*(["'`])([a-z][a-z0-9_]*)\1/;

/**
 * The trackEvent calls in one file's text: the event names given as a
 * literal, and the calls whose name is not one (a variable, or a template
 * literal like `voice_${outcome}`), which no diff can see disappear.
 * trackEvent's own definition is no call, and neither is a comment line.
 */
export function eventCallsIn(text) {
  const names = [];
  const unreadable = [];
  for (const m of text.matchAll(/(\bfunction\s+)?\btrackEvent\(/g)) {
    if (m[1]) continue;
    const lineStart = text.lastIndexOf("\n", m.index) + 1;
    if (/^\s*(\/\/|\/?\*)/.test(text.slice(lineStart, m.index))) continue;
    const rest = text.slice(m.index + m[0].length);
    const literal = rest.match(LITERAL_EVENT);
    if (literal) names.push(literal[2]);
    else unreadable.push(`trackEvent(${rest.split(/[,)]/)[0].trim()}`);
  }
  return { names, unreadable };
}

/**
 * Every trackEvent call in the app at ref: `names`, the GA4 event names
 * given as a literal; `unreadable`, "file: call" for calls whose name isn't.
 */
export function eventCalls(ref) {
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
  const unreadable = [];
  for (const entry of files) {
    const path = entry.slice(ref.length + 1);
    const found = eventCallsIn(git(["show", `${ref}:${path}`]));
    found.names.forEach((name) => names.add(name));
    unreadable.push(...found.unreadable.map((call) => `${path}: ${call}`));
  }
  return { names, unreadable };
}

/** GA4 event names passed to trackEvent("…") anywhere in the app at ref. */
export function eventNames(ref) {
  return eventCalls(ref).names;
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

// Tests change no product: a PR that only edits them touches no product area.
const isTest = (f) => /(^tests\/|\.(spec|test)\.[cm]?[jt]sx?$)/.test(f);

function areasOf(files, table) {
  const found = {};
  for (const [area, entry] of Object.entries(table)) {
    if (table === PRODUCT_AREAS) files = files.filter((f) => !isTest(f));
    const patterns = Array.isArray(entry) ? entry : entry.paths;
    const hits = files.filter((f) => patterns.some((p) => p.test(f)));
    if (hits.length) found[area] = hits;
  }
  return found;
}

/** The product areas among these files that need the iOS check. */
export function iosAreasOf(files) {
  return Object.keys(areasOf(files, PRODUCT_AREAS)).filter(
    (area) => PRODUCT_AREAS[area].ios,
  );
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

  const productAreas = areasOf(unique, PRODUCT_AREAS);
  const reviewAreas = areasOf(unique, REVIEW_AREAS);
  const iosAreas = iosAreasOf(unique);

  const beforeEvents = eventNames(mergeBase);
  const { names: afterEvents, unreadable: unreadableEvents } =
    eventCalls(headSha);
  const beforeCalls = helperCalls(mergeBase);
  const afterCalls = helperCalls(headSha);

  return {
    base: mergeBase,
    head: headSha,
    shortstat,
    files: unique,
    removedFiles,
    needsProductCheck: Object.keys(productAreas).length > 0,
    productAreas,
    flows: Object.keys(productAreas).length
      ? [
          ...Object.keys(productAreas).flatMap((a) => PRODUCT_AREAS[a].flows),
          ...ALWAYS_FLOWS,
        ]
      : [],
    needsIosCheck: iosAreas.length > 0,
    iosAreas,
    reviewAreas,
    backendChanged: "backend" in productAreas,
    ga4: {
      removedEvents: [...beforeEvents]
        .filter((e) => !afterEvents.has(e))
        .sort(),
      addedEvents: [...afterEvents].filter((e) => !beforeEvents.has(e)).sort(),
      unreadableEvents,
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
  const files = (items) =>
    list(items.slice(0, 8)) +
    (items.length > 8 ? ` and ${items.length - 8} more` : "");
  const lines = [
    `Facts for ${f.base.slice(0, 7)}...${f.head.slice(0, 7)} (${f.shortstat || "no changes"}), established by scripts/release-check/pr-facts.mjs:`,
    "",
    `- **Product areas:** ${f.needsProductCheck ? "touched, walk the flows below" : "none touched"}`,
  ];
  for (const [area, hits] of Object.entries(f.productAreas)) {
    lines.push(`  - ${area}: ${files(hits)}`);
  }
  lines.push(
    `- **iOS check:** ${f.needsIosCheck ? `needed (${f.iosAreas.join(", ")})` : "not needed"}`,
  );
  for (const [area, hits] of Object.entries(f.reviewAreas)) {
    lines.push(`- **Also touches ${area}:** ${files(hits)}`);
  }
  lines.push(
    `- **GA4 events removed:** ${list(f.ga4.removedEvents)}`,
    `- **Tracking helpers no longer called anywhere:** ${list(f.ga4.helpersNoLongerCalled)}`,
    `- **GA4 events added:** ${list(f.ga4.addedEvents)}`,
    `- **GA4 events whose name isn't a literal:** ${list(f.ga4.unreadableEvents)}`,
    `- **Backend (functions, rules) changed:** ${f.backendChanged ? "yes" : "no"}`,
    `- **Files deleted:** ${list(f.removedFiles)}`,
  );
  if (f.flows.length) {
    lines.push("", "Flows to walk on the preview and in production:", "");
    f.flows.forEach((flow, i) => lines.push(`${i + 1}. ${flow}`));
  }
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
