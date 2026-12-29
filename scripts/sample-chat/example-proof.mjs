/**
 * What the landing pages' AI examples (components/ai/AiExamples.vue) show
 * next to the sample chat's readings: the messages they quote, the messages
 * around the story's moments, and the numbers the charts draw. The AI page
 * works these out from the chat itself; a landing page that only shows an
 * example shouldn't download and read a whole chat for it.
 *
 * Writes static/sample/ai/proof.json, one file for every language: the chat
 * is the same, and so are the messages cited. Run it again whenever the
 * sample chat or its readings change (utils/ai/sampleReadings.spec.js fails
 * until then). No AI is asked.
 *
 * usage: node scripts/sample-chat/example-proof.mjs
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// An export has clock times without a time zone. Read as UTC here; the page
// puts them back on the reader's clock (utils/ai/sample.ts onLocalClock).
process.env.TZ = "UTC";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = join(ROOT, "static/sample/ai");

// The site's own code, TypeScript and "~/" imports included (as readings.mjs).
const nuxtRequire = createRequire(
  createRequire(import.meta.url).resolve("nuxt/package.json"),
);
const jiti = nuxtRequire("jiti").createJiti(import.meta.url, {
  alias: { "~": ROOT, "@": ROOT },
});
const site = (path) => jiti.import(join(ROOT, path));
const { parseChatFile } = await site("composables/useChatTool.ts");
const { buildDigest, countLines } = await site("utils/ai/digest.js");
const { momentMessages, readingQuotes, sentIds } = await site(
  "utils/ai/ask/citations.js",
);
const { namedFacts, readingFacts } = await site("utils/ai/readingFacts.js");
const { CLOUD_TRANSCRIPT_CHARS } = await site("functions/src/ai/insights.ts");

const { messages } = await parseChatFile(
  readFileSync(join(ROOT, "static/sample/chat.txt"), "utf8"),
);
const {
  digest,
  names,
  messages: anonymized,
  sources,
} = buildDigest(messages, CLOUD_TRANSCRIPT_CHARS, { ids: true });
const sent = sentIds(digest.transcript);

const quotes = {};
const moments = {};
for (const file of readdirSync(OUT).filter(
  (name) => name.endsWith(".json") && name !== "proof.json",
)) {
  const { readings } = JSON.parse(readFileSync(join(OUT, file), "utf8"));
  for (const reading of Object.values(readings)) {
    Object.assign(quotes, readingQuotes(reading, sent, sources));
    Object.assign(moments, momentMessages(reading, sent, sources));
  }
}

writeFileSync(
  join(OUT, "proof.json"),
  `${JSON.stringify(
    {
      coverage: {
        total: digest.totalMessages,
        from: digest.firstDate,
        to: digest.lastDate,
        read: countLines(digest.transcript),
        parts: 1,
      },
      quotes,
      moments,
      facts: namedFacts(
        readingFacts(
          anonymized,
          digest.participants.map((p) => p.alias),
        ),
        names,
      ),
    },
    null,
    2,
  )}\n`,
);
console.log(
  `proof.json: ${Object.keys(quotes).length} quotes, ${Object.keys(moments).length} moments`,
);
