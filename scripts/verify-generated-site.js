const assert = require("assert");
const fs = require("fs");
const path = require("path");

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

console.log(`Verified ${expectedFiles.length} pages and required PWA assets.`);
