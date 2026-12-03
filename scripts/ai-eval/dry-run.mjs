/**
 * The on-device pipeline on one chat without a model: facts, the slices it
 * would read and the reading its templates make when every model step
 * fails. Shows what the code alone gets right, in seconds and without a GPU.
 * Prints model-free output about the chat: keep it on your machine.
 *
 * usage: node scripts/ai-eval/dry-run.mjs <chat.txt|.zip> [lang] [preset]
 */
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { esbuild, tildePlugin } from "./server.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const [file, lang = "en", preset] = process.argv.slice(2);
const { outputFiles } = await esbuild.build({
  stdin: {
    contents: `
      export { parseChatFile } from "~/composables/useChatTool";
      export { buildDigest } from "~/utils/ai/digest";
      export { readChat } from "~/utils/ai/onDevice/pipeline";
      export { sliceText } from "~/utils/ai/onDevice/slices";`,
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
const raw = readFileSync(file);
const parsed = await mod.parseChatFile(
  file.endsWith(".zip") ? new File([raw], "chat.zip") : raw.toString("utf8"),
);
const { digest, messages, counts } = mod.buildDigest(parsed.messages, 48_000);
const t0 = Date.now();
const out = await mod.readChat({
  messages,
  aliases: digest.participants.map((p) => p.alias),
  lang,
  ask: preset ? { preset, question: `(${preset})` } : undefined,
  counts,
  complete: async () => "{}",
});
console.log(
  `${messages.length} messages, ${out.slices.length} slices, ${Date.now() - t0} ms`,
);
for (const s of out.slices) {
  console.log(
    `\n[${s.kind}] ${new Date(s.day).toISOString().slice(0, 10)} · ${s.lines.length} msgs · keywords ${s.keywords.join(", ")} · conversation ${s.conversation.messages} msgs`,
  );
  console.log(mod.sliceText(s).slice(0, 400));
}
console.log(`\n${JSON.stringify(out.insights, null, 1)}`);
