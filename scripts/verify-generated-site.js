const assert = require("assert");
const fs = require("fs");
const path = require("path");
const {
  defaultLocale,
  localeCodes,
  siteBaseUrl,
} = require("../config/routes.js");
const { SUPPORTED_MESSENGERS } = require("../utils/messengers/supported.js");

const distDirectory = path.resolve(__dirname, "..", "dist");
const expectedFiles = [
  "index.html",
  "200.html",
  "sw.js",
  "about/index.html",
  "de/index.html",
  "pwa-results/index.html",
  "subscribe/index.html",
  "tools/index.html",
  "tools/court-evidence/index.html",
  "tools/inactivity/index.html",
  "tools/proof-of-relationship/index.html",
  "tools/message-counter/index.html",
  "tools/word-counter/index.html",
  "tools/chat-heatmap/index.html",
  "tools/chat-viewer/index.html",
  "tools/same-fight-again/index.html",
  "tools/new-year-resolutions/index.html",
  "tools/always-texting-first/index.html",
  "tools/losing-interest/index.html",
  "tools/what-to-reply/index.html",
  "switch-from-whatsapp-to-signal/index.html",
  "how-to-export-your-whatsapp-chat/index.html",
  "how-to-export-your-signal-chat/index.html",
  "signal-chat-analyzer/index.html",
  "telegram-chat-analyzer/index.html",
  "facebook-messenger-chat-analyzer/index.html",
  "instagram-chat-analyzer/index.html",
  "line-chat-analyzer/index.html",
  "kakaotalk-chat-analyzer/index.html",
  "impressum/index.html",
  "withdrawal/index.html",
  "cancel/index.html",
  "cancel-confirm/index.html",
  "tools/whatsapp-to-pdf/index.html",
  "tools/voice-message-transcription/index.html",
  // the old address, kept as a redirect stub
  "whatsapp-to-pdf/index.html",
  "de/tools/index.html",
  "de/tools/court-evidence/index.html",
  "de/tools/proof-of-relationship/index.html",
  "de/tools/inactivity/index.html",
  "de/tools/message-counter/index.html",
  "de/tools/word-counter/index.html",
  "de/tools/chat-heatmap/index.html",
  "de/tools/chat-viewer/index.html",
  "de/tools/same-fight-again/index.html",
  "de/tools/new-year-resolutions/index.html",
  "de/tools/always-texting-first/index.html",
  "de/tools/losing-interest/index.html",
  "de/tools/what-to-reply/index.html",
  "de/switch-from-whatsapp-to-signal/index.html",
  "de/how-to-export-your-whatsapp-chat/index.html",
  "de/how-to-export-your-signal-chat/index.html",
  "de/signal-chat-analyzer/index.html",
  "de/about/index.html",
  "de/impressum/index.html",
  "de/withdrawal/index.html",
  "de/cancel/index.html",
  "de/cancel-confirm/index.html",
  "de/subscribe/index.html",
  "wrapped/index.html",
  "wrapped/results/index.html",
];

for (const relativePath of expectedFiles) {
  const filePath = path.join(distDirectory, relativePath);
  assert(fs.existsSync(filePath), `Missing generated file: ${relativePath}`);
  assert(
    fs.statSync(filePath).size > 0,
    `Generated file is empty: ${relativePath}`,
  );
}

const sitemap = fs.readFileSync(
  path.join(distDirectory, "sitemap.xml"),
  "utf8",
);
const sitemapUrls = Array.from(
  sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),
  ([, url]) => url,
);
const sitemapUrlSet = new Set(sitemapUrls);
assert.equal(sitemapUrlSet.size, sitemapUrls.length, "Duplicate sitemap URLs");

function localizedPaths(page) {
  const pagePath = page === "/" ? page : page + "/";
  return localeCodes.map((locale) =>
    locale === defaultLocale ? pagePath : "/" + locale + pagePath,
  );
}

function readPage(urlPath) {
  return fs.readFileSync(
    path.join(distDirectory, urlPath, "index.html"),
    "utf8",
  );
}

function verifyLocalizedPage(urlPath, alternatePaths) {
  const url = new URL(urlPath, siteBaseUrl).href;
  assert(sitemapUrlSet.has(url), `Missing page in sitemap: ${url}`);
  const html = readPage(urlPath);
  const links = html.match(/<link\b[^>]*>/g) ?? [];
  const canonicals = links.filter((link) => link.includes('rel="canonical"'));
  assert.equal(canonicals.length, 1, `Expected one canonical for ${urlPath}`);
  assert.equal(
    new URL(canonicals[0].match(/\bhref="([^"]+)"/)[1]).href,
    url,
    `Wrong canonical for ${urlPath}`,
  );
  for (const [index, locale] of localeCodes.entries()) {
    const alternateUrl = new URL(alternatePaths[index], siteBaseUrl).href;
    assert(
      links.some(
        (link) =>
          link.includes('rel="alternate"') &&
          // hreflang is case-insensitive: the page says zh-Hant.
          link.toLowerCase().includes(`hreflang="${locale}"`) &&
          new URL(link.match(/\bhref="([^"]+)"/)[1]).href === alternateUrl,
      ),
      `Missing ${locale} alternate for ${urlPath}`,
    );
  }
  assert.match(
    html,
    /<meta\b[^>]*name="description"[^>]*content="[^"]+"/,
    `Missing description on ${urlPath}`,
  );
  return html;
}

for (const app of SUPPORTED_MESSENGERS) {
  const analyzerPaths = localizedPaths(app.analyzer);
  const guidePaths = localizedPaths(app.guide);
  for (const [index, urlPath] of analyzerPaths.entries()) {
    const html = verifyLocalizedPage(urlPath, analyzerPaths);
    const selectedBadges =
      html.match(
        /<button\b[^>]*messenger-logos__badge[^>]*aria-pressed="true"[^>]*>.*?<\/button>/gs,
      ) ?? [];
    assert.equal(
      selectedBadges.length,
      1,
      `Expected one selected messenger on ${urlPath}`,
    );
    assert(
      selectedBadges[0].includes(`>${app.name}</span>`),
      `Wrong selected messenger on ${urlPath}`,
    );
    assert(
      html.includes('id="uploadmytextfile"'),
      `Missing uploader on ${urlPath}`,
    );

    if (app.guide === app.analyzer) {
      assert(
        html.includes('id="detailed-guide"') && html.includes("<article"),
        "Missing embedded export guide on " + urlPath,
      );
      continue;
    }

    const guidePath = guidePaths[index];
    const guide = verifyLocalizedPage(guidePath, guidePaths);
    assert(
      html.includes('href="' + guidePath + '"'),
      "Missing guide link on " + urlPath,
    );
    assert(
      guide.includes('href="' + urlPath + '"'),
      "Missing analyzer link on " + guidePath,
    );
    assert(
      guide.includes('id="dropzone-slot"') && guide.includes("<article"),
      "Missing guide instructions or upload on " + guidePath,
    );
    if (app.id !== "signal" && app.id !== "whatsapp") {
      assert(
        !html.includes("<article"),
        "Export article still embedded on " + urlPath,
      );
      assert(
        guide.includes('id="open"'),
        "Missing file selection instructions on " + guidePath,
      );
      assert.notEqual(
        titleOf(guide),
        titleOf(html),
        "Guide and analyzer must have distinct titles for " + urlPath,
      );
    }
  }
}

function titleOf(html) {
  return html.match(/<title>([^<]+)<\/title>/)?.[1];
}

function htmlText(markup) {
  const entities = { "&amp;": "&", "&quot;": '"', "&#39;": "'", "&apos;": "'" };
  return markup
    .replace(/<[^>]*>/g, "")
    .replace(/&(?:amp|quot|#39|apos);/g, (entity) => entities[entity])
    .replace(/\s+/g, " ")
    .trim();
}

function verifyHeadings(html, urlPath, expected) {
  const headings = [...html.matchAll(/<h([1-6])\b[^>]*>(.*?)<\/h\1>/gs)].map(
    ([, level, markup]) => ({
      level: Number(level),
      text: htmlText(markup),
    }),
  );
  for (const [text, level] of expected) {
    assert(
      headings.some(
        (heading) =>
          (!level || heading.level === level) &&
          (text instanceof RegExp
            ? text.test(heading.text)
            : text === heading.text),
      ),
      `Missing heading on ${urlPath}: ${text}`,
    );
  }
}

const whatsAppGuidePath = "/how-to-export-your-whatsapp-chat/";
const whatsAppGuide = readPage(whatsAppGuidePath);
assert.equal(
  htmlText(titleOf(whatsAppGuide) ?? ""),
  "How to Export a WhatsApp Chat: iPhone, Android, Web & PDF",
);
verifyHeadings(whatsAppGuide, whatsAppGuidePath, [
  ["How to export a WhatsApp chat", 1],
  ["On a computer: WhatsApp Web, Windows and Mac"],
  ['What does "Export chat" do?'],
  ["Does the other person know if I export a chat?"],
  ["Export chat not available on WhatsApp Web?"],
]);
const restrictedChatHelp = whatsAppGuide.match(
  /<a\b[^>]*href="https:\/\/faq\.whatsapp\.com\/715385484388016"[^>]*>(.*?)<\/a>/s,
);
assert.equal(
  htmlText(restrictedChatHelp?.[1] ?? ""),
  "WhatsApp's help page on Restricted chat",
  "Missing link to WhatsApp's Restricted chat help",
);
assert(
  !sitemapUrlSet.has(new URL(whatsAppGuidePath.slice(0, -1), siteBaseUrl).href),
);

const germanGuidePath = `/de${whatsAppGuidePath}`;
const germanGuide = readPage(germanGuidePath);
assert.match(titleOf(germanGuide), /WhatsApp-Chat exportieren/);
verifyHeadings(germanGuide, germanGuidePath, [
  ["WhatsApp-Chat exportieren", 1],
  ["Am Computer: WhatsApp Web, Windows und Mac"],
]);
const trail = [
  ...germanGuide.matchAll(
    /<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs,
  ),
]
  .map(([, json]) => JSON.parse(json))
  .find((node) => node["@type"] === "BreadcrumbList");
assert(trail, `Missing breadcrumb trail on ${germanGuidePath}`);
assert.deepEqual(
  trail.itemListElement.map(({ item }) => new URL(item, siteBaseUrl).pathname),
  ["/de/", germanGuidePath],
);

const spanishGuidePath = `/es${whatsAppGuidePath}`;
verifyHeadings(readPage(spanishGuidePath), spanishGuidePath, [
  ["¿La otra persona se entera si exporto un chat?"],
  ["¿No aparece «Exportar chat» en WhatsApp Web?"],
]);

const aiPath = "/tools/ai-chat-analyzer/";
const aiHtml = readPage(aiPath);
for (const question of [
  "Can I analyze a WhatsApp chat with ChatGPT?",
  "How does AI chat analysis work?",
]) {
  assert(
    aiHtml.includes(question),
    `Missing AI analyzer FAQ question: ${question}`,
  );
}
const germanAi = readPage(`/de${aiPath}`);
assert.match(titleOf(germanAi), /KI WhatsApp Chat Analyse/);
for (const [tag, attribute, marker] of [
  ["link", "href", 'rel="canonical"'],
  ["meta", "content", 'property="og:url"'],
]) {
  const element = (
    germanAi.match(new RegExp(`<${tag}\\b[^>]*>`, "g")) ?? []
  ).find((candidate) => candidate.includes(marker));
  assert(
    element?.includes(
      `${attribute}="${new URL(`/de${aiPath}`, siteBaseUrl).href}"`,
    ),
    `Wrong ${marker} on /de${aiPath}`,
  );
}
assert.equal(
  (
    germanAi.match(
      /<summary\b[^>]*class="landing-faq__question"[^>]*>[^<]*ChatGPT[^<]*/g,
    ) ?? []
  ).length,
  1,
  "Expected one ChatGPT question in the German AI analyzer FAQ",
);
for (const page of [readPage("/wrapped/"), whatsAppGuide]) {
  assert(
    page.includes(`href="${aiPath}"`),
    `Missing AI analyzer link on ${titleOf(page)}`,
  );
}

const wrappedPt = readPage("/pt/wrapped/");
assert.match(titleOf(wrappedPt), /^Retrospectiva do WhatsApp 20\d\d/);
verifyHeadings(wrappedPt, "/pt/wrapped/", [
  [/^Retrospectiva do WhatsApp 20\d\d$/, 1],
]);
const home = readPage("/");
if (process.env.GITHUB_SHA) {
  assert(
    home.includes(`sentryRelease:"${process.env.GITHUB_SHA}"`),
    "Missing Sentry release: crash reports would not find their source maps",
  );
}
assert.match(
  home,
  /<a\b(?=[^>]*data-testid="home-wrapped")(?=[^>]*href="\/wrapped\/")[^>]*>/,
);
const footer = home.match(/<footer\b[^>]*>(.*?)<\/footer>/s)?.[1];
assert(footer, "Missing the homepage footer");
const footerLinks = (footer.match(/<a\b[^>]*>/g) ?? []).map(
  (link) => link.match(/\shref="([^"]*)"/)?.[1],
);
assert(footerLinks.length >= 10, "Missing links in the homepage footer");
assert(footerLinks.every(Boolean), "A homepage footer link has no destination");
assert.equal(footerLinks.filter((href) => href === "/wrapped/").length, 1);
assert(
  !footerLinks.some((href) => href.includes("whatsapp-wrapped-year-review")),
  "Homepage footer links to the retired year review page",
);

for (const slug of [
  "court-evidence",
  "proof-of-relationship",
  "inactivity",
  "message-counter",
  "word-counter",
  "chat-heatmap",
  "chat-viewer",
  "whatsapp-to-pdf",
]) {
  const urlPath = `/tools/${slug}/`;
  assert.match(
    readPage(urlPath),
    /<h1\b[^>]*class="landing-hero__title"[^>]*>/,
    `Missing tool heading on ${urlPath}`,
  );
}

const comparisonPath = "/what-brandon-thinks-alternative/";
const comparison = readPage(comparisonPath);
assert.match(titleOf(comparison), /^Is What Brandon Thinks Safe\?/);
verifyHeadings(comparison, comparisonPath, [
  ["Is What Brandon Thinks safe?", 2],
  ["Price, free version and promo codes", 2],
  ["Ask Brandon vs. the WhatsAnalyze AI coach", 2],
  ["Promo and discount codes", 3],
]);
const comparisonRows = comparison.match(/<tbody\b[^>]*>(.*?)<\/tbody>/s)?.[1];
assert.equal(
  (comparisonRows?.match(/<tr\b/g) ?? []).length,
  6,
  "Wrong comparison row count",
);
const sourceParagraphs = [
  ...comparison.matchAll(
    /<p\b[^>]*class="competitor-sources"[^>]*>(.*?)<\/p>/gs,
  ),
];
assert.equal(sourceParagraphs.length, 4, "Missing comparison sources");
assert.match(sourceParagraphs[0][1], /December 8, 2026/);
for (const [, paragraph] of sourceParagraphs) {
  const sourceLinks = paragraph.match(/<a\b[^>]*>/g) ?? [];
  assert(sourceLinks.length > 0, "A comparison source paragraph has no links");
  for (const link of sourceLinks) {
    assert.match(link, /href="https:\/\/whatbrandonthinks\.com\/[a-z]+"/);
    assert.match(link, /rel="[^"]*\bnofollow\b/);
  }
}
const germanComparisonPath = `/de${comparisonPath}`;
const germanComparison = readPage(germanComparisonPath);
assert.match(titleOf(germanComparison), /^Ist What Brandon Thinks sicher\?/);
verifyHeadings(germanComparison, germanComparisonPath, [
  ["Ist What Brandon Thinks sicher?", 2],
]);
assert.match(
  germanComparison,
  /<p\b[^>]*class="competitor-sources"[^>]*>[^<]*8\. Dezember 2026/,
);

const signalPaths = ["how-to-export-your-signal-chat", "signal-chat-analyzer"];
for (const slug of signalPaths) {
  const alternatePaths = localeCodes.map((locale) =>
    locale === defaultLocale ? `/${slug}/` : `/${locale}/${slug}/`,
  );
  const titles = new Set();
  for (const [index, urlPath] of alternatePaths.entries()) {
    const html = readPage(urlPath);
    const title = titleOf(html);
    const heading = html.match(/<h1(?:\s[^>]*)?>(.*?)<\/h1>/s)?.[1];
    assert(
      title && heading,
      `Missing Signal page title or heading on ${urlPath}`,
    );
    assert(!titles.has(title), `Duplicate Signal title on ${urlPath}`);
    titles.add(title);
    assert(
      sitemapUrlSet.has(new URL(urlPath, siteBaseUrl).href),
      `Missing Signal page in sitemap: ${urlPath}`,
    );
    const localTool =
      localeCodes[index] === defaultLocale
        ? "/tools/"
        : `/${localeCodes[index]}/tools/`;
    assert(
      html.includes(`href="${localTool}voice-message-transcription/"`),
      `Wrong transcription guide link on ${urlPath}`,
    );
  }
}

console.log(
  "Verified localized export guides and links for all supported messengers.",
);

const generatedAssets = fs.readdirSync(path.join(distDirectory, "_nuxt"));
assert(
  fs.existsSync(path.join(distDirectory, "manifest.webmanifest")) ||
    generatedAssets.some((fileName) => fileName.endsWith(".webmanifest")),
  "Missing generated web app manifest",
);
assert(
  generatedAssets.some(
    (fileName) =>
      fileName.endsWith(".worker.js") ||
      (fileName.includes(".worker-") && fileName.endsWith(".js")),
  ),
  "Missing generated web worker",
);

// The model workers load only once someone asks for them: no page may
// preload them for every visitor (WebLLM's alone is 2.2 MB gzipped).
for (const locale of ["", ...localeCodes.filter((c) => c !== defaultLocale)]) {
  const page = path.join(
    distDirectory,
    locale,
    "tools/ai-chat-analyzer/index.html",
  );
  if (!fs.existsSync(page)) continue;
  const html = fs.readFileSync(page, "utf8");
  assert(
    !/<link[^>]+modulepreload[^>]+(llm|voice)\.worker-/.test(html),
    `${path.relative(distDirectory, page)} preloads a model worker`,
  );
}
assert(
  fs.existsSync(path.join(distDirectory, "tools/ai-chat-analyzer/index.html")),
  "Missing tools/ai-chat-analyzer/index.html",
);

// What the service worker downloads up front: the installed app's start page,
// the page a shared chat opens, and the app's code. Not every page in six
// languages, nor the runtimes of features a visitor opts into.
const serviceWorker = fs.readFileSync(
  path.join(distDirectory, "sw.js"),
  "utf8",
);
const precached = Array.from(
  serviceWorker.matchAll(/\burl:"([^"]+)"/g),
  ([, url]) => url,
);
const offlinePages = [
  "index.html",
  "_payload.json",
  "pwa-results/index.html",
  "pwa-results/_payload.json",
];
for (const url of offlinePages) {
  assert(precached.includes(url), `Service worker does not precache ${url}`);
}
for (const pattern of [
  /\.html$|_payload\.json$/,
  /(llm|voice|writer)\.worker-/,
  /\.(wasm|map)$/,
]) {
  const found = precached.find(
    (url) => pattern.test(url) && !offlinePages.includes(url),
  );
  assert(!found, `Service worker precaches ${found}`);
}
assert(
  precached.length < 400,
  `Service worker precaches ${precached.length} files`,
);
// Every page carries the recovery for scripts a deploy took away
// (config/stale-asset-reload.js), ahead of the scripts it recovers.
for (const page of ["index.html", "200.html", "404.html", "de/index.html"]) {
  const html = fs.readFileSync(path.join(distDirectory, page), "utf8");
  const recovery = html.indexOf("__waReloadStale");
  assert(recovery !== -1, `Missing stale-asset recovery in ${page}`);
  assert(
    recovery < html.indexOf('<script type="module"'),
    `Stale-asset recovery comes after the entry script in ${page}`,
  );
}

// Safari before 16.4 has no import maps: a chunk importing "#entry" fails to load there (#709).
const entryImporter = generatedAssets.find(
  (file) =>
    file.endsWith(".js") &&
    fs
      .readFileSync(path.join(distDirectory, "_nuxt", file), "utf8")
      .includes('"#entry"'),
);
assert(!entryImporter, `${entryImporter} imports "#entry" (import map)`);

console.log(
  `Verified ${expectedFiles.length} generated files, ${SUPPORTED_MESSENGERS.length * localeCodes.length} localized analyzer pages and their sitemap entries, required PWA assets, and a ${precached.length}-file precache.`,
);
