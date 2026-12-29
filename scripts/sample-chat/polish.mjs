/**
 * Builds static/sample/ai/<language>.json from the hand-polished readings in
 * scripts/sample-chat/polished/: Claude Opus 5.5 rewrote the production
 * model's readings of the sample chat (readings.mjs) into the ones the site
 * shows. One reading per point of view (nobody's, Emma's, Leo's) carries the
 * answer to each question; the coach's answers go with its suggestions
 * (coach.mjs). The reasons behind each answer and the next steps are polished
 * the same way; which messages they quote is in proof.mjs, for all languages.
 *
 * Running readings.mjs again replaces these with the model's own; run this
 * afterwards to keep the polished ones.
 *
 * usage: node scripts/sample-chat/polish.mjs [language…] &&
 *   pnpm prettier --write static/sample/ai
 */
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SAMPLE_COACH } from "./coach.mjs";
import { ASK, DYNAMICS, HIGHLIGHTS, REASONS, TOPICS } from "./proof.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
const LANGUAGES = [
  "en",
  "de",
  "es",
  "fr",
  "pt",
  "it",
  "ja",
  "ko",
  "zh-hant",
  "hi",
  "he",
];

// Which chat they are about, measured the way the page measures it
// (utils/ai/sample.ts), with the site's own parser and digest.
const nuxtRequire = createRequire(
  createRequire(import.meta.url).resolve("nuxt/package.json"),
);
const jiti = nuxtRequire("jiti").createJiti(import.meta.url, {
  alias: { "~": ROOT, "@": ROOT },
});
const { parseChatFile } = await jiti.import(
  join(ROOT, "composables/useChatTool.ts"),
);
const { buildDigest } = await jiti.import(join(ROOT, "utils/ai/digest.js"));
const { digest, messages } = buildDigest(
  (
    await parseChatFile(
      readFileSync(join(ROOT, "static/sample/chat.txt"), "utf8"),
    )
  ).messages,
  400_000,
);
const chat = {
  messages: digest.totalMessages,
  from: digest.firstDate,
  to: digest.lastDate,
};

/** The story's five moments: the message each happens in, and if it hurt. */
const MOMENTS = [
  ["would you want to get ramen", false],
  ["I made you a key", false],
  ["you could have texted", true],
  ["I love you here. like this", false],
  ["can we talk tomorrow? in person", true],
].map(([text, tense]) => {
  const i = messages.findIndex((m) => m.x.includes(text));
  if (i < 0) throw new Error(`Not in the sample chat: ${text}`);
  return {
    cite: `m${i}`,
    date: new Date(messages[i].t).toLocaleDateString("sv"),
    tense,
  };
});
const PERIODS = [
  ["2025-09-12", "2025-11-14"],
  ["2025-12-05", "2026-01-25"],
  ["2026-04-05", "2026-07-25"],
  ["2026-08-01", "2026-10-24"],
];
/** Attachment style, straight/hints and planned/spontaneous. */
const PEOPLE = {
  Emma: { attachment: "anxious", direct: 18, planner: 30 },
  Leo: { attachment: "avoidant", direct: 62, planner: 60 },
};
/** An answer's opening: its first sentence, or two after a bare "Yes." */
const opening = (answer) => {
  const [first, second = ""] = answer.match(/[^.:。：।]+[.:。：।]/gu);
  const text = first.length < 5 ? first + second : first;
  const stop = answer.match(/[.。।]/u)[0];
  return text.replace(/\s?[:：]$/u, stop);
};

for (const language of process.argv.slice(2).length
  ? process.argv.slice(2)
  : LANGUAGES) {
  const { default: polished } = await import(`./polished/${language}.mjs`);
  const out = join(ROOT, `static/sample/ai/${language}.json`);

  const { short, periods, moments, captions, attachmentLines } =
    polished.charts;
  const timeline = {
    periods: PERIODS.map(([from, to], i) => ({ title: periods[i], from, to })),
    moments: MOMENTS.map((moment, i) => ({ title: moments[i], ...moment })),
  };

  const reading = (key, answer) => {
    const me = key.includes(":") ? key.split(":")[1] : "none";
    const { summary, vibe, topics, people, dynamics, highlights } =
      polished.bases[me];
    return {
      answer,
      answerWhy: (polished.reasons[key] ?? []).map((point, i) => ({
        point,
        cites: REASONS[key][i],
      })),
      answerShort: answer && (short[key] ?? opening(answer)),
      summary,
      vibe,
      timeline,
      captions,
      topics: topics.map((topic, i) => ({ ...topic, cites: [TOPICS[i]] })),
      people: people.map((p) => ({
        ...p,
        ...PEOPLE[p.name],
        attachmentLine: attachmentLines[p.name],
      })),
      dynamics: dynamics.map((dynamic, i) => ({ ...dynamic, ...DYNAMICS[i] })),
      highlights,
      highlightCites: HIGHLIGHTS.map((id) => [id]),
      nextSteps: {
        ...polished.steps[me],
        ask: SAMPLE_COACH.find((turn) => turn.id === ASK[me]).prompt[language],
        watchBadge: "reply",
      },
    };
  };
  const readings = {
    none: reading("none", ""),
    ...Object.fromEntries(
      Object.entries(polished.answers).map(([key, answer]) => [
        key,
        reading(key, answer),
      ]),
    ),
  };
  const coach = SAMPLE_COACH.map((turn) => ({
    id: turn.id,
    kind: turn.kind,
    me: turn.me,
    prompt: turn.prompt[language],
    reply: polished.coach[turn.id].replace("{why}", polished.why),
  }));

  writeFileSync(
    out,
    `${JSON.stringify(
      { chat, model: "claude-opus-5-5 (polished)", readings, coach },
      null,
      2,
    )}\n`,
  );
  console.log(`${language}: ${Object.keys(readings).length} readings → ${out}`);
}
