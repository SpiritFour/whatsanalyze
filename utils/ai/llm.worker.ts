// Runs the on-device model off the main thread, so the page keeps scrolling
// while it downloads and thinks. All of WebLLM lives here: the page talks to
// it only through the messages below (see utils/ai/localModel.ts), so its
// 6 MB never lands in a chunk the page itself loads.
import {
  MLCEngine,
  deleteModelInCache,
  modelLibURLPrefix,
  prebuiltAppConfig,
} from "@mlc-ai/web-llm";
import {
  isContextOverflow,
  isCorruptCache,
  retryDownload,
} from "~/utils/ai/localErrors";
import { selfHostedAppConfig } from "~/utils/ai/modelLibs";

// The models' WebGPU libraries from this site rather than GitHub's raw
// files, which rate-limit (utils/ai/modelLibs.js).
const appConfig = selfHostedAppConfig(
  prebuiltAppConfig,
  modelLibURLPrefix,
  self.location.origin,
);

const engine = new MLCEngine({
  appConfig,
  // The text tells a download from the read-back that follows it
  // (utils/ai/loadProgress.js).
  initProgressCallback: (report) =>
    self.postMessage({
      type: "progress",
      progress: report.progress,
      elapsed: report.timeElapsed,
      text: report.text,
    }),
});

/** The model loaded (or loading), and for which id. */
let loaded: { model: string; ready: Promise<void> } | null = null;

/** Resolves once the browser thinks it is online again. */
const online = () =>
  new Promise<void>((resolve) => {
    if (navigator.onLine) return resolve();
    self.addEventListener("online", () => resolve(), { once: true });
  });

// One engine for the worker's life: reload() unloads the previous model
// before it loads. A fresh engine per attempt left the old one's GPU memory
// to garbage collection, which a retry on a small GPU can't wait for.
const load = (model: string) =>
  retryDownload(() => engine.reload(model), {
    wait: (ms) =>
      online().then(() => new Promise((resolve) => setTimeout(resolve, ms))),
    onRetry: (attempt) => self.postMessage({ type: "retry", attempt }),
  });

self.onmessage = async ({ data }: MessageEvent) => {
  const { model, request } = data;
  try {
    if (!loaded || loaded.model !== model) {
      loaded = { model, ready: load(model) };
    }
    await loaded.ready;
    // Loaded: the page's reading starts its clock here, not at the download.
    self.postMessage({ type: "ready" });
    const reply = await engine.chat.completions.create(request);
    self.postMessage({
      type: "done",
      content: reply.choices[0]?.message?.content ?? "",
      finish: reply.choices[0]?.finish_reason,
      // Token counts and speeds: what the eval harness (scripts/ai-eval)
      // times each step by.
      usage: reply.usage,
    });
  } catch (error: any) {
    const message = String(error?.message ?? error);
    // A shard cut short in the cache fails every load until it's gone:
    // delete the model, and the page loads it once more (localModel.ts).
    let cacheCleared = false;
    if (isCorruptCache(message)) {
      cacheCleared = await deleteModelInCache(model, appConfig).then(
        () => true,
        () => false,
      );
    }
    // A failed load or a lost device must not be kept, or every retry fails
    // the same way. A prompt that was too long left the model as it was.
    if (!isContextOverflow(message)) loaded = null;
    self.postMessage({ type: "error", message, cacheCleared });
  }
};
