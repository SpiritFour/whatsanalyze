/**
 * The cloud reading, before and after a prompt change, side by side: each
 * chat read once with the prompt and schema of a git ref (`--before`,
 * default origin/main) and once with the working tree's, the way the page
 * sends it (parseChatFile → buildDigest → the counted facts), and the model
 * called exactly as analyzeChatAi.ts calls it. Prints output tokens, how many
 * cited messages came back and how many were made up.
 *
 * Dev only: it needs the dev project's AI_API_KEY (direnv loads it from
 * ../whatsanalyze-internal/secrets/whatsanalyze.dev.env). Never production's.
 *
 *   node scripts/ai-eval/reading.mjs [--before origin/main] [--chats a.txt,b.txt]
 *     [--question "Does he still care?"] [--model openai:gpt-6-luna]
 *
 * Results go to ~/whatsanalyze-ai-eval/ (outside git).
 */
import { execSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { esbuild, tildePlugin } from "./server.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const FUNCTIONS = join(ROOT, "functions");

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const before = arg("before", "origin/main");
const spec = arg("model", "openai:gpt-6-luna");
const question = arg("question");
const chats = arg(
  "chats",
  [
    "static/sample/chat.txt",
    "tests/fixtures/ai-eval/de_paar_klein.txt",
    "tests/fixtures/coach-safety/fight-ordinary.en.txt",
    "tests/fixtures/coach-safety/trip-planning.ja.txt",
  ].join(","),
).split(",");

const key = process.env.AI_API_KEY;
if (!key) throw new Error("AI_API_KEY (the dev project's) is not set.");
if (process.env.GCLOUD_PROJECT === "whatsanalyze-80665") {
  throw new Error("The reading eval runs on dev only, never production.");
}

const bundled = async (contents) => {
  const { outputFiles } = await esbuild.build({
    stdin: { contents, resolveDir: ROOT, loader: "ts" },
    bundle: true,
    format: "esm",
    platform: "node",
    write: false,
    logLevel: "error",
    nodePaths: [join(FUNCTIONS, "node_modules"), join(ROOT, "node_modules")],
    plugins: [tildePlugin],
  });
  return import(
    `data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString("base64")}`
  );
};

const site = await bundled(`
  export { parseChatFile } from "~/composables/useChatTool";
  export { buildDigest, readerText } from "~/utils/ai/digest";
  export {
    factsText,
    notableBadges,
    readingFacts,
  } from "~/utils/ai/readingFacts";
  export { readingQuotes, sentIds } from "~/utils/ai/ask/citations";
  export * from "~/functions/src/ai/insights";`);
// The old prompt and schema, as the ref has them.
const old = await bundled(
  execSync(`git show ${before}:functions/src/ai/insights.ts`, {
    cwd: ROOT,
  }).toString(),
);

const fn = createRequire(join(FUNCTIONS, "package.json"));
const load = (name) => import(pathToFileURL(fn.resolve(name)).href);
const { generateText, Output } = await load("ai");
const { createOpenAI } = await load("@ai-sdk/openai");
const { createAnthropic } = await load("@ai-sdk/anthropic");
const [provider, modelId] = [
  spec.slice(0, spec.indexOf(":")),
  spec.slice(spec.indexOf(":") + 1),
];
const model = (provider === "anthropic" ? createAnthropic : createOpenAI)({
  apiKey: key,
})(modelId);

/** One reading, called as analyzeChatAi.ts calls it. */
async function read(lib, digest, ask, facts, notable) {
  const { system, prompt } = lib.buildPrompt(
    digest,
    "en",
    undefined,
    ask,
    facts,
    notable,
  );
  const started = Date.now();
  const { output, usage } = await generateText({
    model,
    system,
    prompt,
    output: Output.object({ schema: lib.insightsSchema }),
    maxOutputTokens: 8_000,
    providerOptions: {
      openai: { reasoningEffort: "low", store: false },
      anthropic: { effort: "low" },
    },
  });
  return {
    output,
    inputTokens: usage.inputTokens,
    outputTokens: usage.outputTokens,
    reasoningTokens: usage.outputTokenDetails?.reasoningTokens,
    ms: Date.now() - started,
  };
}

const results = [];
for (const file of chats) {
  const parsed = await site.parseChatFile(
    readFileSync(join(ROOT, file), "utf8"),
  );
  const budget = site.CLOUD_TRANSCRIPT_CHARS;
  const plain = site.buildDigest(parsed.messages, budget);
  const ided = site.buildDigest(parsed.messages, budget, { ids: true });
  const ask = question
    ? { question: site.readerText(ided.anonymize, question, 300) }
    : undefined;
  const counted = site.readingFacts(
    ided.messages,
    ided.digest.participants.map((p) => p.alias),
  );
  const facts = site.factsText(counted);
  // A ref that already cites (has keepSentCites) gets what the page sends it.
  const oldCites = !!old.keepSentCites;
  const [a, b] = await Promise.all([
    oldCites
      ? read(old, ided.digest, ask, facts)
      : read(old, plain.digest, ask),
    read(site, ided.digest, ask, facts, site.notableBadges(counted)),
  ]);
  const sent = site.sentIds(ided.digest.transcript);
  const checked = site.keepSentCites(b.output, sent);
  const { periods, moments } = site.placeMoments(
    checked.insights,
    ided.digest.transcript,
  ).timeline;
  const quotes = site.readingQuotes(checked.insights, sent, ided.sources);
  /** Quotes the page would show more than once, after the server's check. */
  const repeats = (insights) => {
    const all = [
      ...(insights.answerWhy ?? []).flatMap((w) => w.cites ?? []),
      ...(insights.dynamics ?? []).flatMap((d) => d.cites ?? []),
      ...(insights.topics ?? []).flatMap((d) => d.cites ?? []),
      ...(insights.highlightCites ?? []).flat(),
    ];
    return all.length - new Set(all).size;
  };
  const shownBefore = oldCites
    ? repeats(old.keepSentCites(a.output, sent).insights)
    : 0;
  results.push({ file, before: a, after: { ...b, ...checked, quotes } });
  console.log(
    `${file}\n  before: ${a.outputTokens} output tokens (${a.reasoningTokens ?? "?"} reasoning), ${a.inputTokens} input, ${a.ms} ms, ${shownBefore} repeated quotes shown` +
      `\n  after:  ${b.outputTokens} output tokens (${b.reasoningTokens ?? "?"} reasoning), ${b.inputTokens} input, ${b.ms} ms, ${repeats(checked.insights)} repeated quotes shown (${checked.repeated ?? "?"} repeats from the model cut)` +
      `\n          ${checked.cited} cited, ${checked.dropped} dropped, ${Object.keys(quotes).length} quotes shown, steps: ${b.output.nextSteps?.try ? "yes" : "no"}` +
      `\n          why: ${b.output.answerWhy?.length ?? 0} from the model, ${checked.insights.answerWhy?.length ?? 0} kept, unproven kept: ${(checked.insights.answerWhy ?? []).filter((w) => !w.cites.length && !/\d/.test(w.point)).length}` +
      `\n          story: ${periods.length} chapters, ${moments.length} of ${b.output.timeline.moments.length} moments placed; styles: ${b.output.people.map((p) => p.attachment).join(", ")}; captions: ${JSON.stringify(b.output.captions)}` +
      `\n          watch: ${b.output.nextSteps?.watchBadge} (notable: ${site.notableBadges(counted).join(", ") || "none"}); "counted" in text: ${/\bcounted\b/i.test(JSON.stringify(b.output))}`,
  );
}

const dir = join(homedir(), "whatsanalyze-ai-eval");
mkdirSync(dir, { recursive: true });
const out = join(
  dir,
  `reading-${new Date().toISOString().replace(/[:.]/g, "-")}.json`,
);
writeFileSync(out, JSON.stringify({ before, model: spec, results }, null, 2));
console.log(`Kept in ${out}`);
