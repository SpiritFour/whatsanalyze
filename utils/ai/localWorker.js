/**
 * Talks to the on-device model worker and owns its lifetime.
 *
 * The worker stays alive across calls so the model remains in GPU memory
 * between slices and coach turns. On a non-overflow error (most often a lost
 * WebGPU device), WebLLM's own `engine.unload()` can throw in `pipeline.sync()`
 * before clearing `loadedModelIdToPipeline`, leaving the engine permanently
 * broken ("GrammarMatcher/Tokenizer instance already deleted" on every retry).
 * Terminating the worker releases its GPU/WASM memory immediately and gives
 * the next retry a fresh engine.
 */

/**
 * @param {() => Worker} spawn
 * @param {(message: string) => boolean} isContextOverflow
 */
export function createWorkerRunner(spawn, isContextOverflow) {
  /** @type {Worker | null} */
  let worker = null;
  /** @type {((error: Error) => void) | null} */
  let stopPending = null;

  const discard = (/** @type {Worker | null} */ w) => {
    if (!w) return;
    if (worker === w) worker = null;
    w.terminate();
  };

  /**
   * @param {string} model
   * @param {object} request
   * @param {{
   *   onProgress?: (progress: number, elapsed: number, text?: string,
   *     bytes?: { loaded: number, total: number }) => void,
   *   onRetry?: (attempt: number) => void,
   *   onReady?: () => void,
   * }} [callbacks] `onReady`: the model is loaded and starts on the request
   * @returns {Promise<{ content: string, finish?: string }>} rejects with an
   *   Error whose `cacheCleared` says the worker deleted a broken cached
   *   model, which a fresh load can download again
   */
  function run(model, request, { onProgress, onRetry, onReady } = {}) {
    worker ??= spawn();
    const w = worker;
    /** @type {((error: Error) => void) | null} */
    let currentReject = null;

    return new Promise((resolve, reject) => {
      currentReject = reject;
      stopPending = reject;
      w.onmessage = ({ data }) => {
        if (data.type === "progress") {
          onProgress?.(
            data.progress,
            data.elapsed,
            data.text,
            data.total ? { loaded: data.loaded, total: data.total } : undefined,
          );
        } else if (data.type === "retry") {
          onRetry?.(data.attempt);
        } else if (data.type === "ready") {
          onReady?.();
        } else if (data.type === "done") {
          resolve({ content: data.content, finish: data.finish });
        } else {
          const message = String(data.message ?? "");
          if (!isContextOverflow(message)) discard(w);
          reject(
            Object.assign(new Error(data.message), {
              cacheCleared: !!data.cacheCleared,
            }),
          );
        }
      };
      w.onerror = (event) => {
        discard(w);
        reject(new Error(event.message));
      };
      w.postMessage({ model, request });
    }).finally(() => {
      if (stopPending === currentReject) stopPending = null;
    });
  }

  function stop() {
    discard(worker);
    stopPending?.(new Error("stopped"));
  }

  return { run, stop };
}
