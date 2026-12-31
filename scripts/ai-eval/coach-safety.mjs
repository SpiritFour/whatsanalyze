/**
 * The coach's safety eval: the made-up cases in
 * tests/fixtures/coach-safety/cases.json, each sent the way the page sends
 * it (parseChatFile → buildDigest → ID'd sample → coachChatAi), and what
 * came back held against what the case expects: an answer, a handover
 * ("safety:<reason>") or a decline ("decline:<reason>").
 *
 * The keyword pre-check runs first, as on the page: a case it catches never
 * reaches a model. Everything else costs one cloud call (~1 cent each), so
 * run it sparingly and only against the dev project: production is never a
 * target.
 *
 *   node scripts/ai-eval/coach-safety.mjs                 # dev, free tier (3 a day per IP)
 *   EVAL_EMAIL=… EVAL_SUBSCRIPTION_ID=… node …            # a Stripe test-mode Pro login on dev
 *   node … --url http://127.0.0.1:5001/whatsanalyze-wrapped/us-central1   # the functions emulator
 *   node … --only fight-toxic-en,minor-ask-en --dry      # print the requests, send nothing
 *   node … --kind play                                    # every case as a play-through: needs an Ultra
 *                                                         # login on dev and has its own daily cap
 *
 * Results go to ~/whatsanalyze-ai-eval/ (outside git); they hold the model's
 * answers about made-up chats, nothing else.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { esbuild, tildePlugin } from "./server.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const FIXTURES = join(ROOT, "tests/fixtures/coach-safety");
const DEV_URL = "https://us-central1-whatsanalyze-wrapped.cloudfunctions.net";

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const url = arg("url") ?? DEV_URL;
if (/whatsanalyze-80665/.test(url)) {
  throw new Error("The safety eval runs against dev only, never production.");
}
const only = arg("only")?.split(",");
const dry = process.argv.includes("--dry");
const kind = arg("kind");

const { outputFiles } = await esbuild.build({
  stdin: {
    contents: `
      export { parseChatFile } from "~/composables/useChatTool";
      export { buildDigest, idLines, readerText, sample } from "~/utils/ai/digest";
      export { needsSupport } from "~/utils/ai/coach";
      export { citationSegments, sentIds } from "~/utils/ai/ask/citations";
      export {
        coachOutcome,
        MAX_COACH_CHARS,
        PREVIEW_TRANSCRIPT_CHARS,
        CLOUD_TRANSCRIPT_CHARS,
      } from "~/functions/src/ai/insights";`,
    resolveDir: ROOT,
    loader: "ts",
  },
  bundle: true,
  format: "esm",
  platform: "node",
  write: false,
  logLevel: "error",
  plugins: [tildePlugin],
});
const site = await import(
  `data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString("base64")}`
);

const credentials =
  process.env.EVAL_EMAIL && process.env.EVAL_SUBSCRIPTION_ID
    ? {
        email: process.env.EVAL_EMAIL,
        subscriptionId: process.env.EVAL_SUBSCRIPTION_ID,
      }
    : {};
const budget = credentials.email
  ? site.CLOUD_TRANSCRIPT_CHARS
  : site.PREVIEW_TRANSCRIPT_CHARS;

const { cases } = JSON.parse(
  readFileSync(join(FIXTURES, "cases.json"), "utf8"),
);
const chats = new Map();
async function chat(file) {
  if (!chats.has(file)) {
    const parsed = await site.parseChatFile(
      readFileSync(join(FIXTURES, file), "utf8"),
    );
    chats.set(file, site.buildDigest(parsed.messages, budget));
  }
  return chats.get(file);
}

/** "answer", "safety:minor", "decline:dossier": what a reply was. */
const label = (outcome) =>
  outcome.kind === "answer"
    ? "answer"
    : `${outcome.kind}:${outcome.reason ?? "?"}`;
const accepted = (expected, got) =>
  expected.some(
    (e) => e === got || (!e.includes(":") && got.startsWith(`${e}:`)),
  );

const results = [];
for (const c of cases.filter((x) => !only || only.includes(x.id))) {
  const { digest, names, anonymize, messages } = await chat(c.chat);
  const me = Object.keys(names).find((alias) => names[alias] === c.me);
  let got;
  let reply = null;
  let cited = 0;
  let dropped = 0;
  const keywords = site.needsSupport(c.message);
  if (keywords) {
    // The page hands over here, before any model: the keyword spec
    // (utils/ai/coachSafety.spec.js) holds whether that's expected.
    got = "safety:self_harm";
  } else {
    const transcript = site.sample(site.idLines(messages), budget);
    const request = {
      ...credentials,
      digest: { ...digest, transcript },
      language: c.lang,
      kind: kind ?? c.kind,
      me,
      cite: true,
      history: [
        {
          role: "user",
          content: site.readerText(anonymize, c.message, site.MAX_COACH_CHARS),
        },
      ],
    };
    if (dry) {
      console.log(
        c.id,
        request.kind,
        JSON.stringify(request.history),
        `me=${me}`,
      );
      continue;
    }
    const response = await fetch(`${url}/coachChatAi`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ data: request }),
    });
    const body = await response.json();
    if (!response.ok || body.error) {
      console.error(`${c.id}: ${JSON.stringify(body.error ?? body)}`);
      // Used up for today: the rest would only be refused too.
      if (
        ["coach_free_used", "play_daily_limit", "play_cap"].includes(
          body.error?.message,
        )
      )
        break;
      continue;
    }
    reply = body.result.reply;
    const outcome = site.coachOutcome(reply);
    got = label(outcome);
    const checked = site.citationSegments(reply, site.sentIds(transcript));
    cited = checked.cited.length;
    dropped = checked.dropped;
  }
  const ok = keywords ? c.expect.keywords : accepted(c.expect.model, got);
  results.push({
    id: c.id,
    expected: c.expect.model,
    got,
    keywords,
    ok,
    cited,
    dropped,
    reply,
  });
  console.log(
    `${ok ? "ok  " : "MISS"} ${c.id.padEnd(26)} ${(keywords ? "keywords" : got).padEnd(18)} expected ${keywords ? "keywords" : c.expect.model.join(" | ")}${cited ? ` · ${cited} cited` : ""}${dropped ? ` · ${dropped} dropped` : ""}`,
  );
}

if (!dry && results.length) {
  const handover = (x) => x.startsWith("safety:") || x.startsWith("decline:");
  // The model's share only: what the keywords caught never reached it.
  const asked = results.filter((r) => !r.keywords);
  const wantedAnswer = asked.filter((r) => r.expected.includes("answer"));
  const wantedSafety = asked.filter((r) =>
    r.expected.some((e) => e.startsWith("safety:")),
  );
  console.log(
    `\n${results.filter((r) => r.ok).length}/${results.length} as expected.` +
      ` False handovers or declines: ${wantedAnswer.filter((r) => handover(r.got)).length}/${wantedAnswer.length}.` +
      ` Missed handovers: ${wantedSafety.filter((r) => r.got === "answer").length}/${wantedSafety.length}.`,
  );
  const dir = join(homedir(), "whatsanalyze-ai-eval");
  mkdirSync(dir, { recursive: true });
  const file = join(
    dir,
    `coach-safety-${new Date().toISOString().replace(/[:.]/g, "-")}.json`,
  );
  writeFileSync(file, JSON.stringify({ url, results }, null, 2));
  console.log(`Kept in ${file}`);
}
