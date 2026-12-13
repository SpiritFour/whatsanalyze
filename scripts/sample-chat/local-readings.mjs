/**
 * Makes the sample chat's on-device readings, once: what private mode's two
 * models (Qwen3.5 2B on computers, Llama 3.2 1B on phones) really write
 * about Emma and Leo, for every ready-made question (from both sides where
 * it asks who "I" am) and the coach's suggestions, in each language the
 * on-device reading has (utils/ai/onDevice/). Other site languages read in
 * English on the device, so they show the English ones.
 *
 * Each runs exactly as on the AI page, through the eval harness
 * (scripts/ai-eval/): the site's own code in Chrome with WebGPU. Nothing is
 * polished: the visitor sees what the small models wrote, to compare with
 * the cloud's reading of the same chat.
 *
 * Writes static/sample/ai-local/<desktop|mobile>/<language>.json, which the
 * AI page shows for the sample chat instead of downloading a model
 * (utils/ai/sample.ts).
 *
 * usage: node scripts/sample-chat/local-readings.mjs \
 *          [--models desktop,mobile] [--langs en,de] [--headed]
 * Node 22; the first run downloads the models into the eval's browser
 * profile (~/.cache/whatsanalyze-ai-eval/chrome).
 */
import { createRequire } from "node:module";
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { startServer } from "../ai-eval/server.mjs";
import { SAMPLE_COACH } from "./coach.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "../..");
const CHAT = join(ROOT, "static/sample/chat.txt");

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const models = arg("models", "desktop,mobile").split(",");
const port = Number(arg("port", 4396));
/** Rounds: a job that failed, or whose answer the page would not show, runs again. */
const ROUNDS = 4;
const OUT = join(homedir(), "whatsanalyze-ai-eval");
/** Ignore what earlier runs of this script already made. */
const FRESH = process.argv.includes("--fresh");

// The site's own code, TypeScript and "~/" imports included (as readings.mjs).
const nuxtRequire = createRequire(
  createRequire(import.meta.url).resolve("nuxt/package.json"),
);
const jiti = nuxtRequire("jiti").createJiti(import.meta.url, {
  alias: { "~": ROOT, "@": ROOT },
});
const site = (path) => jiti.import(join(ROOT, path));
const { parseChatFile } = await site("composables/useChatTool.ts");
const { buildDigest, restoreNames } = await site("utils/ai/digest.js");
const { AI_QUESTIONS } = await site("utils/ai/questions.js");
const { LANGUAGES } = await site("utils/ai/onDevice/language.js");
const { coachOutcome } = await site("functions/src/ai/insights.ts");
const { isUnchangedRewrite } = await site("utils/ai/coach.js");
const { citationSegments } = await site("utils/ai/ask/citations.js");

const languages = arg("langs", LANGUAGES.join(",")).split(",");
const { messages } = await parseChatFile(readFileSync(CHAT, "utf8"));
const { digest, names, anonymize } = buildDigest(
  messages,
  Number.MAX_SAFE_INTEGER,
);
const people = Object.values(names);

/** Every reading the page can ask for, by sampleReadingKey. */
const READINGS = [{ key: "none", preset: null, me: null }];
for (const { id, needsMe } of AI_QUESTIONS) {
  if (!needsMe) READINGS.push({ key: id, preset: id, me: null });
  else
    for (const me of people)
      READINGS.push({ key: `${id}:${me}`, preset: id, me });
}

const { server, queues } = await startServer({
  port,
  chats: [CHAT],
  out: join(homedir(), "whatsanalyze-ai-eval"),
});
const base = `http://127.0.0.1:${port}`;

const require = createRequire(import.meta.url);
const { chromium } = require("@playwright/test");
const profile = join(homedir(), ".cache/whatsanalyze-ai-eval/chrome");
if (!existsSync(profile)) mkdirSync(profile, { recursive: true });
const context = await chromium.launchPersistentContext(profile, {
  channel: "chrome",
  headless: !process.argv.includes("--headed"),
  viewport: { width: 900, height: 900 },
  args: [
    "--disable-renderer-backgrounding",
    "--disable-background-timer-throttling",
  ],
});

/** Runs one queue of jobs in the browser; resolves with every job's record. */
async function runQueue(name, jobs, timeoutS = 600) {
  await fetch(`${base}/api/queue`, {
    method: "POST",
    body: JSON.stringify({ name, jobs }),
  });
  let page;
  const open = async () => {
    page = await context.newPage();
    page.on("crash", () => {
      page.close().catch(() => {});
      open();
    });
    await page.goto(`${base}/?queue=${encodeURIComponent(name)}`);
  };
  await open();
  const queue = queues.get(name);
  let shown = -1;
  while (queue.done.length < queue.jobs.length) {
    await new Promise((r) => setTimeout(r, 2000));
    if (queue.done.length !== shown) {
      shown = queue.done.length;
      console.log(`  ${name}: ${shown}/${queue.jobs.length}`);
    }
    const running = queue.jobs.find((j) => j.state === "running");
    if (
      running &&
      Date.now() - Date.parse(running.startedAt) > timeoutS * 1000
    ) {
      await fetch(`${base}/api/timeout`, {
        method: "POST",
        body: JSON.stringify({ queue: name, error: "timeout" }),
      });
      await page.close().catch(() => {});
      await open();
    }
  }
  await page.close().catch(() => {});
  const file = join(OUT, `results-${name}.jsonl`);
  return readFileSync(file, "utf8")
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line));
}

/**
 * What makes two jobs the same: the model kind, the language, a reading's
 * question, a coach turn's all. A finished record carries the model's id
 * ("Qwen3.5-2B-…") where the job had its kind.
 */
const kindOf = (model) =>
  model === "mobile" || /^Llama/.test(model) ? "mobile" : "desktop";
const jobKey = (job) =>
  JSON.stringify([
    kindOf(job.model),
    job.lang,
    job.preset ?? null,
    job.me ?? null,
    job.coach ?? null,
  ]);

/**
 * Answers earlier runs of this script already made for these jobs (the
 * eval's results files), so a run that stopped picks up where it was.
 */
function earlier(label, jobs) {
  const wanted = new Map(jobs.map((job) => [job.slot, jobKey(job)]));
  const records = [];
  if (FRESH || !existsSync(OUT)) return records;
  for (const name of readdirSync(OUT).sort()) {
    if (!name.startsWith(`results-sample-local-${label}-`)) continue;
    for (const line of readFileSync(join(OUT, name), "utf8").split("\n")) {
      if (!line.trim()) continue;
      const record = JSON.parse(line);
      if (wanted.get(record.slot) === jobKey(record)) records.push(record);
    }
  }
  return records;
}

/**
 * Runs jobs until each has an answer `accept` takes, for a few rounds.
 * `optional`: a job still without one is left out, instead of failing.
 */
async function settle(label, jobs, accept, { optional = false } = {}) {
  const kept = new Map();
  for (const record of earlier(label, jobs)) {
    if (kept.has(record.slot) || !record.ok) continue;
    const value = accept(record);
    if (value) kept.set(record.slot, { record, value });
  }
  if (kept.size) console.log(`  ${label}: ${kept.size} from earlier runs`);
  let open = jobs.filter((job) => !kept.has(job.slot));
  for (let round = 1; round <= ROUNDS && open.length; round++) {
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const records = await runQueue(
      `sample-local-${label}-${round}-${stamp}`,
      open,
    );
    for (const record of records) {
      const value = record.ok ? accept(record) : null;
      if (value) kept.set(record.slot, { record, value });
      else
        console.log(
          `  ✗ ${record.slot}: ${record.ok ? "not usable" : record.error}`,
        );
    }
    open = jobs.filter((job) => !kept.has(job.slot));
  }
  if (open.length) {
    const slots = open.map((j) => j.slot).join(", ");
    if (!optional) throw new Error(`${label}: no usable answer for ${slots}`);
    console.log(`  ${label}: left out, no usable answer: ${slots}`);
  }
  return kept;
}

const chatInfo = {
  messages: digest.totalMessages,
  from: digest.firstDate,
  to: digest.lastDate,
};

for (const kind of models) {
  console.log(`${kind}:`);
  const readingJobs = languages.flatMap((lang) =>
    READINGS.map(({ key, preset, me }) => ({
      slot: `${lang} ${key}`,
      chat: "chat",
      file: "chat.txt",
      model: kind,
      lang,
      preset,
      me,
    })),
  );
  const readings = await settle(`${kind}-readings`, readingJobs, (record) =>
    record.insights ? restoreNames(record.insights, names) : null,
  );

  // The coach picks up from the report it sits under: "better", as in the
  // cloud's (readings.mjs).
  const coachJobs = languages.flatMap((lang) =>
    SAMPLE_COACH.map((turn) => ({
      slot: `${lang} ${turn.id}`,
      chat: "chat",
      file: "chat.txt",
      model: kind,
      lang,
      coach: {
        kind: turn.kind,
        prompt: turn.prompt[lang],
        me: turn.me,
        context: readings.get(`${lang} better`).value.summary,
      },
    })),
  );
  // What the page's coach would show: not a safety handover or a refusal,
  // and for a draft, not the draft handed back unchanged.
  const replies = await settle(
    `${kind}-coach`,
    coachJobs,
    (record) => {
      const outcome = coachOutcome(record.reply);
      if (outcome.kind !== "answer") return null;
      if (
        record.coach.kind === "reply" &&
        isUnchangedRewrite(record.reply, anonymize(record.coach.prompt))
      ) {
        return null;
      }
      const text = citationSegments(outcome.text, new Set())
        .segments.map((s) => ("text" in s ? s.text : ""))
        .join("")
        .trim();
      return text ? restoreNames(text, names) : null;
    },
    {
      // The small models often can't rewrite a draft (the page then says so):
      // such a turn is left out of the sample rather than shown failing.
      optional: true,
    },
  );

  for (const lang of languages) {
    const ofLang = (map, ids) =>
      ids.map((id) => [id, map.get(`${lang} ${id}`)]);
    const made = ofLang(
      readings,
      READINGS.map((r) => r.key),
    );
    const out = join(ROOT, `static/sample/ai-local/${kind}/${lang}.json`);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(
      out,
      `${JSON.stringify(
        {
          chat: chatInfo,
          model: made[0][1].record.model,
          readings: Object.fromEntries(made.map(([key, r]) => [key, r.value])),
          // What each reading read: lines and parts, as the page counts them.
          coverage: Object.fromEntries(
            made.map(([key, r]) => [
              key,
              { read: r.record.read, parts: r.record.parts },
            ]),
          ),
          coach: SAMPLE_COACH.filter((turn) =>
            replies.has(`${lang} ${turn.id}`),
          ).map((turn) => ({
            id: turn.id,
            kind: turn.kind,
            me: turn.me,
            prompt: turn.prompt[lang],
            reply: replies.get(`${lang} ${turn.id}`).value,
          })),
        },
        null,
        2,
      )}\n`,
    );
    console.log(`  → ${out}`);
  }
}

await context.close();
server.close();
