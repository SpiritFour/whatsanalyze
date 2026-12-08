/**
 * Where a model load is, from WebLLM's progress reports.
 *
 * WebLLM loads in passes that each count from 0 to 1: it downloads the
 * weights into Cache Storage ("Fetching param cache[3/22]: …"), then reads
 * every shard back from there onto the GPU ("Loading model from
 * cache[3/22]: …"), then builds the GPU shaders ("Loading GPU shader
 * modules[…]") and says "Finish loading on WebGPU". Only the first pass is a
 * download, and a model already in the cache skips it. Shown as one, the
 * second pass read "Downloading 132 of 705 MB" again right after the
 * download, the bar fell back to a fifth, and the time left, worked out from
 * the download's clock, said about 13 minutes.
 *
 * So: "download" until the download pass is done, then "prepare" for
 * everything after, on its own clock and never moving backwards. The text
 * tells the passes apart; should WebLLM reword it, progress that falls back
 * still ends the download.
 */

/** WebLLM's words for the passes after the download. */
const PREPARING = /^(Loading|Finish)/i;

/**
 * @typedef {{ phase: "download", progress: number, elapsed: number }
 *   | { phase: "prepare", progress: number, elapsed: number }} LoadProgress
 */

/**
 * @param {() => number} [now] milliseconds, `performance.now` by default
 */
export function loadTracker(now = () => performance.now()) {
  /** @type {"download" | "prepare"} */
  let stage = "download";
  /** The furthest the current stage has got, 0..1. */
  let top = 0;
  let prepareStart = 0;

  const startPreparing = () => {
    stage = "prepare";
    top = 0;
    prepareStart = now();
  };

  return {
    /**
     * @param {number} progress 0..1 within WebLLM's current pass
     * @param {number} elapsed WebLLM's seconds since it started fetching
     * @param {string} [text] WebLLM's description of the pass
     * @returns {LoadProgress | null} null for a report that says nothing
     *   yet: the download's opening 0, which a cached model sends too
     */
    update(progress, elapsed, text = "") {
      if (stage === "download") {
        if (PREPARING.test(text) || progress < top) {
          startPreparing();
        } else if (progress >= 1) {
          // Every shard is in the cache: what follows is reading it back.
          startPreparing();
          return { phase: "prepare", progress: 0, elapsed: 0 };
        } else {
          top = progress;
          return progress > 0 ? { phase: "download", progress, elapsed } : null;
        }
      }
      top = Math.max(top, Math.min(progress, 1));
      return {
        phase: "prepare",
        progress: top,
        elapsed: (now() - prepareStart) / 1000,
      };
    },

    /** The download broke off and starts again (retryDownload). */
    restart() {
      stage = "download";
      top = 0;
    },

    get stage() {
      return stage;
    },
  };
}
