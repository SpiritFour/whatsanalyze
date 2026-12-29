import * as Sentry from "~/utils/sentry";
import { isContextOverflow, localErrorCause } from "~/utils/ai/localErrors";
import { createWorkerRunner } from "~/utils/ai/localWorker";
import { loadTracker } from "~/utils/ai/loadProgress";
import { checkLocalDevice } from "~/utils/ai/localCheck";
import { localModelRecord } from "~/utils/ai/modelLibs";
import { forgetModel, isModelCached } from "~/utils/ai/modelDownload";
import { namePeopleByAlias, withoutThinking } from "~/utils/ai/localReport";
import { readChat } from "~/utils/ai/onDevice/pipeline";
import { sliceText } from "~/utils/ai/onDevice/slices";
import {
  buildCoachPrompt,
  type AiAsk,
  type AiLanguage,
  type ChatDigest,
  type ChatInsights,
  type CoachKind,
  type CoachTurn,
} from "~/functions/src/ai/insights";

/** One message as the on-device pipeline reads it (buildDigest's `messages`). */
type ChatLine = { t: number; a: string; x: string };
/** One short model call of the pipeline (utils/ai/onDevice/tasks.js). */
interface ModelTask {
  name: string;
  system: string;
  prompt: string;
  schema: object;
  maxTokens: number;
  temperature: number;
}

/**
 * The private half of the AI chat analysis: a small open model downloaded
 * once into the browser cache and run on the device's GPU through WebLLM.
 * Nothing leaves the device; the price is a one-time download and a model far
 * less perceptive than the cloud one.
 *
 * The reading is not the cloud's prompt made smaller: a 1-2B model asked
 * for a whole report linked moments years apart, invented people and cut
 * its JSON off. Here it only describes a few short excerpts the code picked
 * (utils/ai/onDevice), and everything with a number is counted in code. The
 * coach still uses the cloud's prompt on a short excerpt (coachLocally).
 */

export interface LocalModel {
  id: string;
  /** Download size, measured from the files on Hugging Face. */
  downloadMb: number;
  /** One part: what fits the 4k context next to the notes prompt and notes. */
  partChars: number;
  /**
   * Parts read at most. Each is a model call (tens of seconds on a phone),
   * and all their notes plus the schema must fit the final call's context.
   */
  maxParts: number;
  /** Qwen thinks out loud unless told not to; other models have no switch. */
  qwen: boolean;
  /** The 1B model: what phones run, and computers the 2B one ran out of memory on. */
  small: boolean;
}

/**
 * Computers get Qwen3.5 2B, the best of what fits. Phones get Llama 3.2 1B:
 * Qwen needs ~2.2 GB of GPU memory, and iOS Safari killed the tab outright on
 * the first real iPhone test. Llama needs ~0.9 GB and officially speaks all
 * six of the site's languages; Gemma 3 1B is smaller still but English-only.
 */
const DESKTOP = (f16: boolean): LocalModel => ({
  id: f16 ? "Qwen3.5-2B-q4f16_1-MLC" : "Qwen3.5-2B-q4f32_1-MLC",
  downloadMb: 1_083,
  partChars: 6_000,
  maxParts: 8,
  qwen: true,
  small: false,
});
const MOBILE = (f16: boolean): LocalModel => ({
  id: f16
    ? "Llama-3.2-1B-Instruct-q4f16_1-MLC"
    : "Llama-3.2-1B-Instruct-q4f32_1-MLC",
  downloadMb: 705,
  partChars: 5_000,
  maxParts: 6,
  qwen: false,
  small: true,
});

/** Both models by the devices they're for: the eval harness picks one. */
export const LOCAL_MODELS = { desktop: DESKTOP, mobile: MOBILE };

/**
 * Where an on-device analysis is: downloading the model (once), preparing
 * it on the device (reading it back from the cache onto the GPU, every
 * time), then reading the chat and writing the report. `elapsed` is seconds
 * into that phase; `retry` is set while an interrupted download waits to
 * pick up again.
 */
export type AiProgress =
  | {
      phase: "download";
      progress: number;
      elapsed: number;
      retry?: number;
      /** Bytes, from our own download (utils/ai/modelDownload.js). */
      loaded?: number;
      total?: number;
    }
  | { phase: "prepare"; progress: number; elapsed: number }
  | { phase: "read"; done: number; total: number; elapsed: number }
  | { phase: "write"; total: number };

/** How much transcript to sample for this model: every part it will read. */
export const localTranscriptChars = (model: LocalModel) =>
  model.partChars * model.maxParts;

/**
 * Set while the model runs, to the model and phase. A tab the OS kills for
 * memory gets no chance to clear it, so finding it on the next visit means
 * the last attempt crashed there.
 */
const RUNNING_KEY = "whatsanalyze_ai_running";
/**
 * Set once the 2B model ran this computer out of GPU memory (or crashed the
 * tab), so from then on it gets the 1B model phones run: less perceptive,
 * but it needs ~0.9 GB instead of ~2.2 GB.
 */
const SMALL_KEY = "whatsanalyze_ai_small";

const storage = {
  get: (key: string) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set: (key: string, value: string | null) => {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch {
      // Private mode: the worst case is one warning too many.
    }
  },
};

const runner = createWorkerRunner(
  () =>
    new Worker(new URL("./llm.worker.ts", import.meta.url), {
      type: "module",
    }),
  isContextOverflow,
);

const isMobile = () =>
  (navigator as any).userAgentData?.mobile ??
  /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);

/** Why the on-device AI isn't offered on this device. */
export type LocalUnavailable =
  "no_webgpu" | "no_adapter" | "gpu_limits" | "gpu_device" | "storage";

/** The model this device runs: see SMALL_KEY. */
const modelFor = (f16: boolean): LocalModel =>
  isMobile() || storage.get(SMALL_KEY) ? MOBILE(f16) : DESKTOP(f16);

/**
 * Can this device run the on-device model, and which one? Asked when a chat
 * is loaded, so a device that can't is pointed at the cloud before anyone
 * clicks; utils/ai/localCheck.js has what is checked and why. `model` is
 * the one this device would get, even without a GPU to check it on.
 */
export async function checkLocalModel(): Promise<{
  model: LocalModel | null;
  unavailable: LocalUnavailable | null;
  detail?: string;
}> {
  const result = await checkLocalDevice(
    { gpu: (navigator as any).gpu, storage: navigator.storage },
    modelFor,
    isModelDownloaded,
  );
  return result.ok
    ? { model: result.model, unavailable: null }
    : {
        // Without a GPU there's no model to check, but the page still
        // describes the one this device would get: its download read
        // "about 0 GB" on an iPhone without WebGPU.
        model: result.model ?? modelFor(false),
        unavailable: result.reason,
        detail: result.detail,
      };
}

/**
 * After the 2B model ran out of memory here: the 1B one, from now on. Null
 * when this already was the small model, which has nothing smaller to try.
 * The 2B model's 1.1 GB is deleted: it won't be loaded here again.
 */
export function smallerModel(model: LocalModel): LocalModel | null {
  if (model.small) return null;
  storage.set(SMALL_KEY, "1");
  void forgetModel(localModelRecord(model.id));
  return MOBILE(model.id.includes("q4f16"));
}

/**
 * On-device failures to Sentry, with what tells GPUs apart. A message, not
 * an exception: beforeSend opens the user report dialog for exceptions.
 * `extra` is anything else that tells causes apart, such as why the model
 * stopped writing.
 */
export async function reportLocalFailure(
  message: string,
  model?: string,
  phase?: string,
  extra?: Record<string, unknown>,
) {
  const gpu = await gpuInfo();
  Sentry.captureMessage(`On-device AI failed: ${message}`, {
    level: "warning",
    fingerprint: ["local-ai", localErrorCause(message)],
    tags: {
      ai_model: model,
      ai_phase: phase,
      gpu_vendor: gpu.vendor as string | undefined,
    },
    contexts: { webgpu: gpu, ...(extra ? { ai: extra } : {}) },
  });
}

/** The adapter WebLLM runs on: what Sentry needs to tell GPUs apart. */
export async function gpuInfo(): Promise<Record<string, unknown>> {
  try {
    const adapter = await (navigator as any).gpu?.requestAdapter({
      powerPreference: "high-performance",
    });
    if (!adapter) return { adapter: "none" };
    const { vendor, architecture, device, description } = adapter.info ?? {};
    const { limits } = adapter;
    return {
      vendor,
      architecture,
      device,
      description,
      shaderF16: adapter.features.has("shader-f16"),
      maxBufferSize: limits.maxBufferSize,
      maxStorageBufferBindingSize: limits.maxStorageBufferBindingSize,
      maxComputeWorkgroupStorageSize: limits.maxComputeWorkgroupStorageSize,
    };
  } catch (error: any) {
    return { adapter: String(error?.message ?? error) };
  }
}

/**
 * Is all of this model in this browser's cache: tensor-cache.json and every
 * shard it lists? Asked of Cache Storage itself, since the browser may have
 * evicted some of it since it was downloaded.
 */
export function isModelDownloaded(model: LocalModel): Promise<boolean> {
  if (typeof caches === "undefined") return Promise.resolve(false);
  return isModelCached(localModelRecord(model.id));
}

/**
 * Did the last on-device run die with the tab, and where? Reading the answer
 * clears it, so one crash is reported once. Not a run that ended while
 * downloading: that is a closed browser or a lost connection, not a device
 * out of memory, and the download picks up where it stopped.
 */
export function takeCrashedRun(): { model?: string; phase?: string } | null {
  const running = storage.get(RUNNING_KEY);
  storage.set(RUNNING_KEY, null);
  if (running === null) return null;
  try {
    const run = JSON.parse(running);
    return run?.phase === "download" ? null : run;
  } catch {
    return {};
  }
}

/**
 * Why a phone should think twice before the download: "cellular" when the
 * browser says so (or Data Saver is on), "unknown" on a phone that won't
 * say — Safari never does — and null on Wi-Fi, cable or a computer.
 */
export function meteredConnection(): "cellular" | "unknown" | null {
  const connection = (navigator as any).connection;
  if (connection?.type === "wifi" || connection?.type === "ethernet") {
    return null;
  }
  if (connection?.type === "cellular" || connection?.saveData) {
    return "cellular";
  }
  return isMobile() ? "unknown" : null;
}

/** What the model wrote, and why it stopped ("length" means cut off). */
interface Completion {
  content: string;
  finish?: string;
}

let persistAsked = false;
/**
 * Ask the browser to keep the model when it runs short of space: without
 * this, Cache Storage is "best effort" and the 0.7-1.1 GB of weights are
 * the first thing evicted, so a returning visitor downloads them again.
 * Chrome and Safari answer by themselves; Firefox asks the visitor, which is
 * why the page calls this from the click that starts the download. Once per
 * page; nothing waits for the answer.
 */
export function keepModelCached() {
  if (persistAsked) return;
  persistAsked = true;
  try {
    void navigator.storage?.persist?.().catch(() => {});
  } catch {
    // No StorageManager here: the cache stays best effort.
  }
}

/**
 * One request to the worker; the model stays loaded there between calls.
 * `onReady` is called once the model is loaded and the request starts.
 */
function complete(
  model: LocalModel,
  phase: "read" | "write" | "coach",
  request: object,
  onProgress: (_progress: AiProgress) => void,
  onReady: () => void = () => {},
  afterCacheCleared = false,
): Promise<Completion> {
  keepModelCached();
  // Leaving the page normally is not a crash.
  const clearRunning = () => storage.set(RUNNING_KEY, null);
  const markRunning = (at: AiProgress["phase"] | "coach") =>
    storage.set(RUNNING_KEY, JSON.stringify({ model: model.id, phase: at }));
  markRunning(phase);
  window.addEventListener("pagehide", clearRunning);
  const load = loadTracker();
  let download: AiProgress = { phase: "download", progress: 0, elapsed: 0 };

  return runner
    .run(model.id, request, {
      onProgress: (progress, elapsed, text, bytes) => {
        const p = load.update(progress, elapsed, text, bytes);
        if (!p) return;
        if (p.phase === "download") download = p;
        markRunning(p.phase);
        onProgress(p);
      },
      onRetry: (attempt) => {
        load.restart();
        markRunning("download");
        onProgress({ ...download, phase: "download", retry: attempt });
      },
      onReady: () => {
        markRunning(phase);
        onReady();
      },
    })
    .then(({ content, finish }) => ({
      content: withoutThinking(content),
      finish,
    }))
    .catch((error) => {
      // The worker found a broken shard in the cache and deleted the model:
      // one fresh download, rather than the same error on every try.
      if (!error?.cacheCleared || afterCacheCleared) throw error;
      Sentry.addBreadcrumb({
        category: "local-ai",
        message: `cleared a broken cache of ${model.id}: ${error.message}`,
      });
      onProgress({ phase: "download", progress: 0, elapsed: 0 });
      return complete(model, phase, request, onProgress, onReady, true);
    })
    .finally(() => {
      clearRunning();
      window.removeEventListener("pagehide", clearRunning);
    });
}

/**
 * Leaving the page mid-run: end the model rather than leave it busy on the
 * GPU behind whatever page comes next. What was in flight rejects with
 * "stopped", which is not a failure.
 */
export function stopLocalModel() {
  runner.stop();
}

const thinkingOff = (model: LocalModel) =>
  // On a 4k context, thinking out loud spends the answer's budget before it
  // starts. Only Qwen may be sent this; it still opens each answer with an
  // empty think block, which complete() strips (withoutThinking).
  model.qwen ? { extra_body: { enable_thinking: false } } : {};

/**
 * A prompt the model's 4k context can't hold after all, which happens with
 * scripts and emoji that cost a token or more per character: run it again on
 * the latest 60% of the text. Over the limit was never by more than 15%.
 */
async function fitted<T>(run: (_cut: (_text: string) => string) => Promise<T>) {
  try {
    return await run((text) => text);
  } catch (error: any) {
    if (!isContextOverflow(String(error?.message))) throw error;
    return run((text) => text.slice(-Math.floor(text.length * 0.6)));
  }
}

/** Resolves once the page is in the foreground. */
const whenVisible = () =>
  new Promise<void>((resolve) => {
    if (!document.hidden) return resolve();
    const onChange = () => {
      if (document.hidden) return;
      document.removeEventListener("visibilitychange", onChange);
      resolve();
    };
    document.addEventListener("visibilitychange", onChange);
  });

/**
 * One step, retried once if it failed while the page was in the background:
 * iOS stops the GPU when the visitor switches apps, and the step comes back
 * broken. `retryInvalid` also retries an answer that wasn't valid, which a
 * small model produces now and then in the foreground too.
 */
async function step<T>(
  run: () => Promise<T>,
  retryInvalid = false,
): Promise<T> {
  let wasHidden = document.hidden;
  const note = () => {
    if (document.hidden) wasHidden = true;
  };
  document.addEventListener("visibilitychange", note);
  try {
    return await run();
  } catch (error: any) {
    const invalid = error?.message === "local_invalid";
    if (!wasHidden && !(retryInvalid && invalid)) throw error;
    await whenVisible();
    return await run();
  } finally {
    document.removeEventListener("visibilitychange", note);
  }
}

/** A run's finished steps, kept until the reading is done (see readChat). */
const STEPS_KEY = "whatsanalyze_ai_steps";

const readSteps = () => {
  try {
    return JSON.parse(storage.get(STEPS_KEY) ?? "null");
  } catch {
    return null;
  }
};

/** The digest's transcript as messages, for a caller that has no others. */
const fromTranscript = (transcript: string): ChatLine[] =>
  transcript.split("\n").flatMap((line) => {
    const m = /^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}) (Person [A-Z]+): (.*)$/.exec(
      line,
    );
    return m
      ? [{ t: new Date(`${m[1]}T${m[2]}`).getTime(), a: m[3], x: m[4] }]
      : [];
  });

/**
 * The on-device reading (utils/ai/onDevice/README.md): the numbers are
 * counted in code over every message, and the model only describes a few
 * short excerpts and, if asked, answers the question, each in one short
 * call held to a JSON schema. Every slot it fills is checked and has a
 * template to fall back on, so a weak answer costs a sentence, not the
 * reading. Finished steps are kept, so a run the phone cut short resumes.
 */
export async function analyzeLocally(
  model: LocalModel,
  digest: ChatDigest,
  language: AiLanguage,
  onProgress: (_progress: AiProgress) => void,
  ask?: AiAsk & { preset?: string | null },
  messages?: ChatLine[],
  /** Starts and average replies as the results page counts them (buildDigest). */
  counts?: object | null,
): Promise<{ insights: ChatInsights; parts: string[]; log: unknown[] }> {
  // The first call also loads the model (a download the first time, then
  // preparing it). The reading's progress waits until that is done, and its
  // clock, which the time left is worked out from, starts there.
  let readStart = performance.now();
  let current: AiProgress = { phase: "read", done: 0, total: 1, elapsed: 0 };
  let loaded = false;
  const onReady = () => {
    if (loaded) return;
    loaded = true;
    readStart = performance.now();
    onProgress(current);
  };
  const aliases = digest.participants.map((p) => p.alias);

  const result = await readChat({
    messages: messages?.length ? messages : fromTranscript(digest.transcript),
    aliases,
    lang: language,
    ask,
    device: model.small ? "mobile" : "desktop",
    complete: (task: ModelTask) =>
      step(async () => {
        const reply = await complete(
          model,
          "read",
          {
            messages: [
              { role: "system", content: task.system },
              { role: "user", content: task.prompt },
            ],
            response_format: {
              type: "json_object",
              schema: JSON.stringify(task.schema),
            },
            max_tokens: task.maxTokens,
            temperature: task.temperature,
            ...thinkingOff(model),
          },
          onProgress,
          onReady,
        ).catch((error) => {
          // A prompt over the context costs that step its slots, not the
          // reading; anything else (download, GPU) fails the run.
          if (isContextOverflow(String(error?.message))) {
            error.recoverable = true;
          }
          throw error;
        });
        return reply.content;
      }),
    onProgress: ({ done, total, step: at }) => {
      current =
        at === "write"
          ? { phase: "write", total }
          : {
              phase: "read",
              done,
              total,
              elapsed: (performance.now() - readStart) / 1000,
            };
      // Writing is code alone when every part was read before (resumed).
      if (loaded || current.phase === "write") onProgress(current);
    },
    counts,
    saved: readSteps(),
    onSave: (state) => storage.set(STEPS_KEY, JSON.stringify(state)),
  });
  storage.set(STEPS_KEY, null);

  return {
    insights: namePeopleByAlias(result.insights, aliases),
    parts: result.slices.map(sliceText),
    // What each step answered and why a slot fell back: for the eval.
    log: result.log,
  };
}

/**
 * Excerpt budget for a coach turn: half a part, leaving the rest of the 4k
 * context to the instructions, the report summary and the conversation.
 */
export const localCoachChars = (model: LocalModel) =>
  Math.floor(model.partChars / 2);

/** One coach turn on the device: short context, so only the latest turns. */
export async function coachLocally(
  model: LocalModel,
  digest: ChatDigest,
  language: AiLanguage,
  kind: CoachKind,
  history: CoachTurn[],
  options: {
    me?: string;
    context?: string;
    background?: string;
    replyTo?: string;
  },
  onProgress: (_progress: AiProgress) => void,
): Promise<string> {
  // shortcut: the last 5 turns at 600 chars each is what fits next to the
  // excerpt; earlier turns are forgotten. Upgrade if models get more context.
  const recent = history
    .slice(-5)
    .map((turn) => ({ ...turn, content: turn.content.slice(0, 600) }));
  const reply = await step(() =>
    fitted((cut) => {
      const { system, messages } = buildCoachPrompt(
        { ...digest, transcript: cut(digest.transcript) },
        language,
        kind,
        recent,
        options,
      );
      return complete(
        model,
        "coach",
        {
          messages: [{ role: "system", content: system }, ...messages],
          max_tokens: 350,
          temperature: 0.5,
          frequency_penalty: 0.5,
          ...thinkingOff(model),
        },
        onProgress,
      );
    }),
  );
  return reply.content.trim();
}
