/**
 * Re-runs a finished eval run's readings with today's code but the model
 * answers recorded in that run, so a change to the checks or the
 * composition is scored in seconds, without a GPU. The model's part stays
 * exactly what it was; only what the code makes of it changes. A change
 * to the prompts or the slices needs a real run (run.mjs).
 *
 * usage: node scripts/ai-eval/replay.mjs <run> --chats dir,file,… [--out dir]
 *   writes results-<run>-replay.jsonl next to the run's results.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { DEFAULTS, esbuild, listChats, tildePlugin } from "./server.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : fallback;
};
const run = args[0];
const out = arg("out", DEFAULTS.out);
const chats = listChats(arg("chats", DEFAULTS.chats.join(",")).split(","));

const { outputFiles } = await esbuild.build({
  stdin: {
    contents: `
      export { parseChatFile } from "~/composables/useChatTool";
      export { buildDigest } from "~/utils/ai/digest";
      export { readChat } from "~/utils/ai/onDevice/pipeline";`,
    resolveDir: ROOT,
  },
  bundle: true,
  format: "esm",
  platform: "node",
  write: false,
  logLevel: "error",
  plugins: [tildePlugin],
});
const mod = await import(
  `data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString("base64")}`
);

const replayed = [];
for (const line of readFileSync(
  join(out, `results-${run}.jsonl`),
  "utf8",
).split("\n")) {
  if (!line) continue;
  const r = JSON.parse(line);
  const chat = chats.find((c) => c.id === r.chat);
  if (!r.ok || !r.log || !chat) {
    replayed.push({ ...r, queue: `${run}-replay` });
    continue;
  }
  const raw = readFileSync(chat.path);
  const parsed = await mod.parseChatFile(
    chat.file.endsWith(".zip")
      ? new File([raw], chat.file)
      : raw.toString("utf8"),
  );
  const { digest, messages, counts } = mod.buildDigest(parsed.messages, 48_000);
  const answers = r.log.map((e) => e.raw ?? "");
  let i = 0;
  const result = await mod.readChat({
    messages,
    aliases: digest.participants.map((p) => p.alias),
    lang: r.lang,
    ask: r.ask?.question ? { ...r.ask, preset: r.preset } : undefined,
    device: /Llama/.test(r.model) ? "mobile" : "desktop",
    counts,
    complete: async () => answers[i++] ?? "",
  });
  replayed.push({
    ...r,
    queue: `${run}-replay`,
    insights: result.insights,
    log: result.log,
  });
}
writeFileSync(
  join(out, `results-${run}-replay.jsonl`),
  replayed.map((r) => JSON.stringify(r)).join("\n") + "\n",
);
console.log(
  `${replayed.length} readings replayed: results-${run}-replay.jsonl`,
);
