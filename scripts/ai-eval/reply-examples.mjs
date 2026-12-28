/**
 * The examples beside the card on /tools/what-to-reply, made by the real
 * model, not written by hand: each locale's made-up messages (and drafts)
 * in reply-examples.inputs.json go through the same request the page
 * sends, and what comes back is stored with them in
 * components/situations/what-to-reply/examples.json.
 *
 *   partner, work, friend: the paste box (kind "paste", utils/ai/pasteReply)
 *   chat: reply help on the whole made-up chat, in the locale's language
 *         (tests/fixtures/reply-examples/tom-and-mia[.<locale>].txt), as
 *         Mia, answering Tom's last message (kind "reply"), so its "Why"
 *         only says what that chat shows
 *
 * Redo them when the prompts change. Dev only, never production:
 *
 *   EVAL_EMAIL=… EVAL_SUBSCRIPTION_ID=… node scripts/ai-eval/reply-examples.mjs
 *   node … --only de,fr      # some locales, the rest kept as they are
 *
 * A Stripe test-mode Pro login on dev: 44 replies are more than the free
 * tier gives one IP in a day.
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { esbuild, tildePlugin } from "./server.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const OUT = join(ROOT, "components/situations/what-to-reply/examples.json");
/** The made-up chat in the locale's language (English: no suffix). */
const chatFile = (language) =>
  join(
    ROOT,
    `tests/fixtures/reply-examples/tom-and-mia${language === "en" ? "" : `.${language}`}.txt`,
  );
const DEV_URL = "https://us-central1-whatsanalyze-wrapped.cloudfunctions.net";

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const url = arg("url") ?? DEV_URL;
if (/whatsanalyze-80665/.test(url)) {
  throw new Error("The examples are made on dev only, never production.");
}
if (!process.env.EVAL_EMAIL || !process.env.EVAL_SUBSCRIPTION_ID) {
  throw new Error(
    "Set EVAL_EMAIL and EVAL_SUBSCRIPTION_ID (a dev test login).",
  );
}
const credentials = {
  email: process.env.EVAL_EMAIL,
  subscriptionId: process.env.EVAL_SUBSCRIPTION_ID,
};

const { outputFiles } = await esbuild.build({
  stdin: {
    contents: `
      export { parseChatFile } from "~/composables/useChatTool";
      export { buildDigest, idLines, readerText, restoreNames, sample } from "~/utils/ai/digest";
      export { splitWhy } from "~/utils/ai/coach";
      export { pasteReplyRequest } from "~/utils/ai/pasteReply";
      export { citationSegments, sentIds } from "~/utils/ai/ask/citations";
      export { coachOutcome, MAX_COACH_CHARS, CLOUD_TRANSCRIPT_CHARS } from "~/functions/src/ai/insights";`,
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

/** Names stay as they are in every language; the reader is always "me". */
const PEOPLE = {
  partner: { from: "Noah", me: "Lea" },
  work: { from: "Daniel", me: "Lea" },
  friend: { from: "Jonas", me: "Lea" },
  chat: { from: "Tom", me: "Mia" },
};

async function call(data) {
  const response = await fetch(`${url}/coachChatAi`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ data: { ...credentials, ...data } }),
  });
  const body = await response.json();
  if (!response.ok || body.error) {
    // Dev blocked (spend limit, quota, no deploy): stop, a human fixes it.
    throw new Error(`coachChatAi: ${JSON.stringify(body.error ?? body)}`);
  }
  const outcome = site.coachOutcome(body.result.reply);
  if (outcome.kind !== "answer") {
    throw new Error(`Not an answer (${outcome.kind}): ${body.result.reply}`);
  }
  return outcome.text;
}

/** The text the paste box gets: the reader's own line first, as WhatsApp copies it. */
function pasted(key, input) {
  if (!input.before) return input.incoming;
  const { from, me } = PEOPLE[key];
  return `[14.03.26, 18:02] ${me}: ${input.before}\n[14.03.26, 18:40] ${from}: ${input.incoming}`;
}

async function pasteExample(key, input, language) {
  const paste = pasted(key, input);
  const request = site.pasteReplyRequest(
    paste,
    input.draft ?? "",
    site.MAX_COACH_CHARS,
  );
  const text = await call({
    digest: request.digest,
    language,
    kind: "paste",
    history: request.history,
  });
  return { paste, ...site.splitWhy(site.restoreNames(text, request.names)) };
}

async function chatExample(input, language) {
  const parsedChat = await site.parseChatFile(
    readFileSync(chatFile(language), "utf8"),
  );
  const { digest, names, anonymize, messages } = site.buildDigest(
    parsedChat.messages,
    site.CLOUD_TRANSCRIPT_CHARS,
  );
  const lines = site.idLines(messages);
  const transcript = site.sample(lines, site.CLOUD_TRANSCRIPT_CHARS);
  const me = Object.keys(names).find((alias) => names[alias] === "Mia");
  const text = await call({
    digest: { ...digest, transcript },
    language,
    kind: "reply",
    me,
    cite: true,
    // Tom's last message, as the page sends a picked one.
    replyTo: lines.at(-1),
    history: [
      {
        role: "user",
        content: site.readerText(anonymize, input.draft, site.MAX_COACH_CHARS),
      },
    ],
  });
  // Citation markers out, names back, as the page shows it.
  const plain = site
    .citationSegments(text, site.sentIds(transcript))
    .segments.map((s) => ("text" in s ? s.text : ""))
    .join("");
  return site.splitWhy(site.restoreNames(plain, names));
}

const inputs = JSON.parse(
  readFileSync(
    join(ROOT, "scripts/ai-eval/reply-examples.inputs.json"),
    "utf8",
  ),
);
const only = arg("only")?.split(",");
const out = existsSync(OUT) ? JSON.parse(readFileSync(OUT, "utf8")) : {};
for (const [language, examples] of Object.entries(inputs)) {
  if (only && !only.includes(language)) continue;
  const made = [];
  for (const [key, input] of Object.entries(examples)) {
    const result =
      key === "chat"
        ? await chatExample(input, language)
        : await pasteExample(key, input, language);
    made.push({ key, ...PEOPLE[key], ...input, ...result });
    console.log(`${language} ${key}: ${result.reply}`);
  }
  out[language] = made;
  // After each locale, so a stop keeps what was made.
  writeFileSync(OUT, `${JSON.stringify(out, null, 2)}\n`);
}
