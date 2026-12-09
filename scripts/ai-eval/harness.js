/**
 * The eval page: takes a job from the server (server.mjs), runs the site's
 * own on-device reading on that chat, exactly as the AI page does, and posts
 * back what came out, how long each step took and what failed. Then it
 * reloads for the next job, so each job starts from a fresh page.
 */
import { parseChatFile } from "~/composables/useChatTool";
import { buildDigest, countLines, readerText } from "~/utils/ai/digest";
import {
  LOCAL_MODELS,
  analyzeLocally,
  coachLocally,
  localCoachChars,
  localTranscriptChars,
} from "~/utils/ai/localModel";
import {
  MAX_COACH_CHARS,
  MAX_COACH_REPLY_CHARS,
  MAX_QUESTION_CHARS,
} from "~/functions/src/ai/insights";
import { messages as translations } from "~/utils/translations";
import { AI_QUESTIONS } from "~/utils/ai/questions";
import { detectLanguage } from "~/utils/ai/onDevice/language";

const params = new URLSearchParams(location.search);
const queue = params.get("queue");
const statusEl = document.getElementById("status");
const logEl = document.getElementById("log");
const log = (...parts) => {
  const line = parts
    .map((p) => (typeof p === "string" ? p : JSON.stringify(p)))
    .join(" ");
  logEl.textContent += `${line}\n`;
  fetch("/api/log", { method: "POST", body: line }).catch(() => {});
};
const status = (text) => {
  statusEl.textContent = text;
};

/**
 * Every request the page sends the model worker, and its answer: prompt
 * sizes, output, finish reason, token counts and time. Wrapping Worker
 * leaves utils/ai/localModel.ts exactly as the site runs it.
 */
const calls = [];
const RealWorker = window.Worker;
window.Worker = class extends RealWorker {
  constructor(url, options) {
    super(url, options);
    const post = this.postMessage.bind(this);
    this.postMessage = (message) => {
      const { request } = message;
      calls.push({
        start: performance.now(),
        messages: request?.messages?.map((m) => ({
          role: m.role,
          content: m.content,
        })),
        max_tokens: request?.max_tokens,
        json: !!request?.response_format,
      });
      post(message);
    };
    this.addEventListener("message", ({ data }) => {
      const call = calls[calls.length - 1];
      if (!call || call.ms !== undefined) return;
      if (data.type === "done" || data.type === "error") {
        call.ms = performance.now() - call.start;
        call.output = data.content ?? null;
        call.error = data.message ?? null;
        call.finish = data.finish ?? null;
        call.usage = data.usage ?? null;
      }
    });
  }
};

async function gpu() {
  try {
    const adapter = await navigator.gpu?.requestAdapter({
      powerPreference: "high-performance",
    });
    if (!adapter) return { adapter: null };
    return {
      vendor: adapter.info?.vendor,
      architecture: adapter.info?.architecture,
      f16: adapter.features.has("shader-f16"),
    };
  } catch (error) {
    return { adapter: String(error?.message ?? error) };
  }
}

/** A person's placeholder, from their name. */
const aliasOf = (names, person) =>
  Object.keys(names).find((alias) => names[alias] === person);

/** The preset question in the reading's language, as the AI page asks it. */
function askFor(job, digest, anonymize, names) {
  if (!job.preset) return undefined;
  const preset = AI_QUESTIONS.find((q) => q.id === job.preset);
  const question =
    job.preset === "custom"
      ? job.question
      : translations[job.lang]?.toolsAi?.[`ask_${job.preset}`];
  const twoPeople = digest.participants.length === 2;
  return {
    question: readerText(anonymize, question, MAX_QUESTION_CHARS),
    // The page knows who the reader is once they say so; the harness takes
    // the most active person, unless the question is about both of them. A
    // job can name the reader (`me`, a name) or say there is none (`null`),
    // as the sample chat's readings do (scripts/sample-chat/local-readings.mjs).
    me:
      job.me !== undefined
        ? (job.me && aliasOf(names, job.me)) || undefined
        : preset?.needsMe || !twoPeople || !preset?.sendable
          ? digest.participants[0]?.alias
          : undefined,
  };
}

/**
 * A coach job (`job.coach`): one question or draft, answered on the device
 * exactly as the AI page's coach does after an on-device reading
 * (components/ai/AiCoach.vue). The reply comes back in placeholders.
 */
async function coach(job, parsed, model, t0) {
  const { digest, names, anonymize } = buildDigest(
    parsed.messages,
    localCoachChars(model),
  );
  const { kind, prompt, me, context } = job.coach;
  status(`job ${job.id}: coach ${kind} · ${model.id} · ${job.lang}`);
  const result = { queue, jobId: job.id, model: model.id, lang: job.lang };
  try {
    const reply = await coachLocally(
      model,
      digest,
      job.lang,
      kind,
      [
        {
          role: "user",
          content: readerText(anonymize, prompt, MAX_COACH_CHARS),
        },
      ],
      {
        me: me ? aliasOf(names, me) : undefined,
        context: readerText(anonymize, context, MAX_COACH_REPLY_CHARS),
      },
      () => {},
    );
    Object.assign(result, { ok: true, reply });
  } catch (error) {
    Object.assign(result, {
      ok: false,
      error: String(error?.message ?? error),
    });
  }
  return { ...result, seconds: (performance.now() - t0) / 1000 };
}

async function run(job) {
  const t0 = performance.now();
  const device = await gpu();
  const blob = await (
    await fetch(`/api/chat?id=${encodeURIComponent(job.chat)}`)
  ).blob();
  const parsed = await parseChatFile(
    new File([blob], job.file ?? `${job.chat}.txt`),
  );
  const model = LOCAL_MODELS[job.model](device.f16 !== false);
  if (job.coach) return coach(job, parsed, model, t0);
  const { digest, anonymize, names, messages, counts } = buildDigest(
    parsed.messages,
    localTranscriptChars(model),
  );
  // Everything the model could have quoted, anonymized as it saw it.
  const { digest: whole } = buildDigest(
    parsed.messages,
    Number.MAX_SAFE_INTEGER,
  );
  const lines = whole.transcript.split("\n");
  const chatLanguage = detectLanguage(
    lines
      .slice(-3000)
      .map((l) => l.replace(/^\S+ \S+ Person [A-Z]+: /, ""))
      .join(" "),
  );
  const lang = job.lang === "auto" ? (chatLanguage ?? "en") : job.lang;
  const ask = askFor({ ...job, lang }, digest, anonymize, names);
  status(
    `job ${job.id}: ${job.chat} · ${model.id} · ${lang} · ${job.preset ?? "no question"}`,
  );

  let loadedAt = null;
  let phase = "download";
  const progress = [];
  const result = {
    queue,
    jobId: job.id,
    model: model.id,
    lang,
    chatLanguage,
    device: { ...device, userAgent: navigator.userAgent },
    chatInfo: {
      messages: digest.totalMessages,
      participants: digest.participants.length,
      firstDate: digest.firstDate,
      lastDate: digest.lastDate,
      transcriptChars: digest.transcript.length,
    },
    ask: ask ?? null,
    corpus: {
      participants: whole.participants,
      lines,
    },
  };
  try {
    const out = await analyzeLocally(
      model,
      digest,
      lang,
      (p) => {
        phase = p.phase;
        const loading = p.phase === "download" || p.phase === "prepare";
        // Reading starts once the model is loaded (downloaded and prepared).
        if (!loading && loadedAt === null) loadedAt = performance.now();
        if (!loading) progress.push({ ...p, at: performance.now() - t0 });
      },
      // Older pipelines take (…, ask) and ignore the rest.
      ask && { ...ask, preset: job.preset },
      messages,
      counts,
    );
    Object.assign(result, {
      ok: true,
      insights: out.insights,
      log: out.log ?? null,
      parts: out.parts.length,
      read: out.parts.reduce((sum, part) => sum + countLines(part), 0),
    });
  } catch (error) {
    Object.assign(result, {
      ok: false,
      error: String(error?.message ?? error),
      phase,
      finish: error?.finish ?? null,
    });
  }
  const end = performance.now();
  Object.assign(result, {
    seconds: (end - t0) / 1000,
    loadSeconds: loadedAt === null ? null : (loadedAt - t0) / 1000,
    runSeconds: loadedAt === null ? null : (end - loadedAt) / 1000,
    calls: calls.map(({ start, ...call }) => ({
      ...call,
      at: (start - t0) / 1000,
    })),
    progress,
  });
  return result;
}

async function main() {
  if (!queue) {
    status(
      "Open with ?queue=<name> once jobs are queued (see scripts/ai-eval/README.md).",
    );
    return;
  }
  const next = await (
    await fetch(`/api/next?queue=${encodeURIComponent(queue)}`)
  ).json();
  if (next.done || !next.job) {
    status("done");
    document.title = "AI eval: done";
    return;
  }
  const result = await run(next.job);
  log(
    `job ${next.job.id} ${next.job.chat}: ${result.ok ? "ok" : `failed (${result.error})`} in ${result.seconds.toFixed(1)}s`,
  );
  await fetch("/api/result", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(result),
  });
  location.reload();
}

main().catch((error) => {
  log("harness error", String(error?.stack ?? error));
  status(`harness error: ${error?.message ?? error}`);
});
