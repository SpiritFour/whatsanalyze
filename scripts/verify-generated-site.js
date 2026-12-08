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
  "tools/same-fight-again/index.html",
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
  "impressum/index.html",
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
  "de/tools/same-fight-again/index.html",
  "de/tools/always-texting-first/index.html",
  "de/tools/losing-interest/index.html",
  "de/tools/what-to-reply/index.html",
  "de/switch-from-whatsapp-to-signal/index.html",
  "de/how-to-export-your-whatsapp-chat/index.html",
  "de/how-to-export-your-signal-chat/index.html",
  "de/signal-chat-analyzer/index.html",
  "de/about/index.html",
  "de/impressum/index.html",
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

function verifyLocalizedPage(urlPath, alternatePaths) {
  const url = new URL(urlPath, siteBaseUrl).href;
  assert(sitemapUrlSet.has(url), `Missing page in sitemap: ${url}`);
  const html = fs.readFileSync(
    path.join(distDirectory, urlPath.slice(1), "index.html"),
    "utf8",
  );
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
          link.includes(`hreflang="${locale}"`) &&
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

const signalPaths = ["how-to-export-your-signal-chat", "signal-chat-analyzer"];
for (const slug of signalPaths) {
  const alternatePaths = localeCodes.map((locale) =>
    locale === defaultLocale ? `/${slug}/` : `/${locale}/${slug}/`,
  );
  const titles = new Set();
  for (const [index, urlPath] of alternatePaths.entries()) {
    const html = fs.readFileSync(
      path.join(distDirectory, urlPath.slice(1), "index.html"),
      "utf8",
    );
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

console.log(
  `Verified ${expectedFiles.length} generated files, ${SUPPORTED_MESSENGERS.length * localeCodes.length} localized analyzer pages and their sitemap entries, and required PWA assets.`,
);
