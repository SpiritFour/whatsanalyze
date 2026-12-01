/**
 * Scores eval runs and writes a scorecard: completion, quality (rubric.js),
 * seconds and device, per run label and model, then per chat.
 *
 * Chats are described by what they are (language, people, size, years),
 * never by file name, so the scorecard can go in a PR. The per-reading
 * issues file quotes model output about the chats: it stays in --out.
 *
 * usage: node scripts/ai-eval/score.mjs <run> [<run> ...] [--out dir]
 *   A run is a queue name (results-<run>.jsonl in --out). Judged usefulness
 *   (1-5) per reading can be added in <out>/judged.json as
 *   { "<run>/<jobId>": 4, ... } and is averaged in.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { DEFAULTS } from "./server.mjs";
import { indexCorpus, scoreReading } from "./rubric.js";

const args = process.argv.slice(2);
const outIdx = args.indexOf("--out");
const out = outIdx >= 0 ? args[outIdx + 1] : DEFAULTS.out;
const runs = args.filter(
  (a, i) => !a.startsWith("--") && args[i - 1] !== "--out",
);
if (!runs.length) {
  console.error("usage: node scripts/ai-eval/score.mjs <run> [<run> ...]");
  process.exit(1);
}

const judgedFile = join(out, "judged.json");
const judged = existsSync(judgedFile)
  ? JSON.parse(readFileSync(judgedFile, "utf8"))
  : {};

const corpora = new Map();
const corpusOf = (chat) => {
  if (!corpora.has(chat)) {
    const file = join(out, "corpus", `${chat}.json`);
    corpora.set(
      chat,
      existsSync(file)
        ? indexCorpus(JSON.parse(readFileSync(file, "utf8")))
        : null,
    );
  }
  return corpora.get(chat);
};

const results = runs.flatMap((run) =>
  readFileSync(join(out, `results-${run}.jsonl`), "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line)),
);

/** A chat as the scorecard may name it. */
const describe = (r) => {
  const c = r.chatInfo ?? {};
  const years =
    c.firstDate && c.lastDate
      ? (Date.parse(c.lastDate) - Date.parse(c.firstDate)) / (365.25 * 864e5)
      : null;
  return [
    r.chatLanguage ?? "?",
    c.participants ? `${c.participants} people` : null,
    c.messages ? `${c.messages.toLocaleString("en")} msgs` : null,
    years !== null ? `${years.toFixed(1)} y` : null,
  ]
    .filter(Boolean)
    .join(" · ");
};

const scored = results.map((r) => {
  const index = r.ok ? corpusOf(r.chat) : null;
  const score =
    r.ok && index && r.insights
      ? scoreReading(r.insights, index, {
          lang: r.lang,
          asked: !!r.ask?.question,
          participants: r.chatInfo?.participants ?? 2,
        })
      : null;
  return { ...r, score, judge: judged[`${r.queue}/${r.id}`] };
});

const sorted = (xs) =>
  xs.filter((x) => typeof x === "number").sort((a, b) => a - b);
const median = (xs) => {
  const s = sorted(xs);
  if (!s.length) return null;
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const p90 = (xs) => {
  const s = sorted(xs);
  return s.length
    ? s[Math.min(s.length - 1, Math.ceil(s.length * 0.9) - 1)]
    : null;
};
const avg = (xs) => {
  const s = xs.filter((x) => typeof x === "number");
  return s.length ? s.reduce((a, b) => a + b, 0) / s.length : null;
};
const pct = (x) => (x === null ? "–" : `${Math.round(x * 100)}`);
const sec = (x) => (x === null ? "–" : `${Math.round(x)}`);
const deviceLabel = (d) =>
  d
    ? `${d.vendor ?? "?"} ${d.architecture ?? ""}${/iPhone|iPad/.test(d.userAgent) ? " iOS" : /Mac/.test(d.userAgent) ? " macOS" : ""}`
    : "–";

const groups = new Map();
for (const r of scored) {
  const key = `${r.queue} | ${r.model}`;
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(r);
}

const lines = [
  "# On-device AI scorecard",
  "",
  "Completion: runs that ended in a reading. Quality: mean of format, grounding, language and usefulness (0-100) over finished runs. Seconds: the whole run with the model already downloaded (load from cache, reading, writing).",
  "",
  "| Run | Model | Runs | Completion % | Quality | Format | Grounding | Language | Usefulness | Judged (1-5) | Median s | p90 s | Device |",
  "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
];
for (const [key, rs] of groups) {
  const [run, model] = key.split(" | ");
  const done = rs.filter((r) => r.score);
  const ok = rs.filter((r) => r.ok);
  const s = (k) => pct(avg(done.map((r) => r.score[k])));
  lines.push(
    `| ${run} | ${String(model).replace(/-MLC$/, "")} | ${rs.length} | ${pct(ok.length / rs.length)} | ${s("quality")} | ${s("format")} | ${s("grounding")} | ${s("language")} | ${s("usefulness")} | ${avg(rs.map((r) => r.judge))?.toFixed(1) ?? "–"} | ${sec(median(ok.map((r) => r.seconds)))} | ${sec(p90(ok.map((r) => r.seconds)))} | ${deviceLabel(rs.find((r) => r.device)?.device)} |`,
  );
}
lines.push(
  "",
  "## Per chat",
  "",
  "| Run | Model | Chat | Question | Result | Quality | F | G | L | U | s | Calls |",
  "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
);
for (const r of scored) {
  const s = (k) => (r.score ? pct(r.score[k]) : "–");
  lines.push(
    `| ${r.queue} | ${String(r.model).replace(/-MLC$/, "")} | ${describe(r)} | ${r.preset ?? "–"} | ${r.ok ? "ok" : String(r.error).slice(0, 40)} | ${s("quality")} | ${s("format")} | ${s("grounding")} | ${s("language")} | ${s("usefulness")} | ${r.seconds ? sec(r.seconds) : "–"} | ${r.calls?.length ?? "–"} |`,
  );
}

const name = runs.join("+");
const card = join(out, `scorecard-${name}.md`);
writeFileSync(card, `${lines.join("\n")}\n`);
// Issues quote what the model wrote about a chat: kept out of the scorecard.
writeFileSync(
  join(out, `issues-${name}.json`),
  JSON.stringify(
    scored.map((r) => ({
      run: r.queue,
      id: r.id,
      chat: r.chat,
      preset: r.preset,
      ok: r.ok,
      error: r.error,
      issues: r.score?.issues,
    })),
    null,
    1,
  ),
);
console.log(lines.join("\n"));
console.log(`\n${card}`);
