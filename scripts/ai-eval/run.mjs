/**
 * Runs the on-device reading on every test chat in Chrome with WebGPU and
 * collects the results for score.mjs.
 *
 * The browser profile lives in ~/.cache/whatsanalyze-ai-eval, so the model
 * is downloaded once (1.1 GB for Qwen, 0.7 GB for Llama) and then loads from
 * the cache like a returning visitor's.
 *
 * usage: node scripts/ai-eval/run.mjs --name before \
 *          [--models desktop,mobile] [--presets none,into] [--lang auto]
 *          [--only chatId,chatId] [--chats dir,dir] [--out dir]
 *          [--timeout 900] [--headed]
 */
import { createRequire } from "node:module";
import { execSync } from "node:child_process";
import { existsSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { DEFAULTS, listChats, startServer } from "./server.mjs";

const require = createRequire(import.meta.url);
const { chromium } = require("@playwright/test");

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : fallback;
};
const flag = (name) => process.argv.includes(`--${name}`);

const name = arg(
  "name",
  `run-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}`,
);
const models = arg("models", "desktop").split(",");
const presets = arg("presets", "none").split(",");
const lang = arg("lang", "auto");
const only = arg("only")?.split(",");
const chatDirs = arg("chats")?.split(",") ?? DEFAULTS.chats;
const out = arg("out", DEFAULTS.out);
const timeoutS = Number(arg("timeout", 900));
const port = Number(arg("port", DEFAULTS.port));

const commit = (() => {
  try {
    const sha = execSync("git rev-parse --short HEAD").toString().trim();
    const dirty = execSync(
      "git status --porcelain -- utils functions/src scripts/ai-eval",
    )
      .toString()
      .trim();
    return dirty ? `${sha}+dirty` : sha;
  } catch {
    return "unknown";
  }
})();

const chats = listChats(chatDirs).filter((c) => !only || only.includes(c.id));
if (!chats.length) {
  console.error(`No chats in ${chatDirs.join(", ")}`);
  process.exit(1);
}
const jobs = [];
for (const model of models) {
  for (const chat of chats) {
    for (const preset of presets) {
      jobs.push({
        chat: chat.id,
        file: chat.file,
        model,
        lang,
        preset: preset === "none" ? null : preset,
        label: name,
        commit,
      });
    }
  }
}

const { server } = await startServer({ port, chats: chatDirs, out });
const base = `http://localhost:${port}`;
await fetch(`${base}/api/queue`, {
  method: "POST",
  body: JSON.stringify({ name, jobs }),
});
console.log(
  `${jobs.length} jobs (${chats.length} chats × ${models.join("/")} × ${presets.join("/")}), commit ${commit}`,
);

const profile = join(homedir(), ".cache/whatsanalyze-ai-eval/chrome");
if (!existsSync(profile)) mkdirSync(profile, { recursive: true });
const context = await chromium.launchPersistentContext(profile, {
  channel: "chrome",
  headless: !flag("headed"),
  viewport: { width: 900, height: 900 },
  args: [
    "--disable-renderer-backgrounding",
    "--disable-background-timer-throttling",
  ],
});

let page;
const open = async () => {
  page = await context.newPage();
  page.on("crash", () => {
    console.log("  page crashed; reopening");
    page.close().catch(() => {});
    open();
  });
  page.on("console", (msg) => {
    if (msg.type() === "error")
      console.log(`  [console] ${msg.text().slice(0, 300)}`);
  });
  await page.goto(`${base}/?queue=${encodeURIComponent(name)}`);
};
await open();

let lastDone = -1;
for (;;) {
  await new Promise((r) => setTimeout(r, 3000));
  const status = await (await fetch(`${base}/api/status?queue=${name}`)).json();
  if (status.done !== lastDone) {
    lastDone = status.done;
    const running = status.running;
    console.log(
      `${status.done}/${status.total} done${running ? `; now ${running.chat} on ${running.model}${running.preset ? ` (${running.preset})` : ""}` : ""}`,
    );
  }
  if (status.done >= status.total) break;
  const running = status.running;
  if (running && Date.now() - Date.parse(running.startedAt) > timeoutS * 1000) {
    console.log(`  job ${running.id} timed out after ${timeoutS}s`);
    await fetch(`${base}/api/timeout`, {
      method: "POST",
      body: JSON.stringify({ queue: name, error: "timeout" }),
    });
    await page.close().catch(() => {});
    await open();
  }
}

await context.close();
server.close();
console.log(`Results: ${join(out, `results-${name}.jsonl`)}`);
console.log(`Score them: node scripts/ai-eval/score.mjs ${name}`);
