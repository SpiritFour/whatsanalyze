import { createHash } from "node:crypto";
import fs from "node:fs";
import { join, relative } from "node:path";

/**
 * Everything the translation messages are built from. @nuxtjs/i18n names
 * the URL it serves them at (/_i18n/<hash>/<locale>/messages.json) after the
 * bytes of i18n/locales/*.js only. Those files just import the texts, so a
 * deploy that adds a text kept the URL, browsers (GitHub Pages: 10 min,
 * Firebase previews: 1 h) kept the old messages, and the new page showed
 * keys such as "toolDropzone.exportHelp.introOther" instead of the text.
 */
export const MESSAGE_SOURCES = [
  "i18n",
  "utils/translations",
  "utils/messengers/landing",
];

const listFiles = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return listFiles(path);
    return /\.(js|json)$/.test(entry.name) ? [path] : [];
  });

/**
 * A short hash of every message source under `root`, plus `extra` (such as
 * Vuetify's version, whose built-in texts are part of the messages).
 */
export function i18nMessagesHash(root, extra = "") {
  const hasher = createHash("sha256");
  const files = MESSAGE_SOURCES.flatMap((dir) => listFiles(join(root, dir)))
    .map((path) => relative(root, path))
    .sort();
  for (const file of files) {
    hasher.update(file);
    hasher.update(fs.readFileSync(join(root, file)));
  }
  hasher.update(extra);
  return hasher.digest("hex").slice(0, 10);
}
