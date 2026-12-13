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
 * still ends the download. Our own download (utils/ai/modelDownload.js)
 * comes first and reports bytes; WebLLM then has nothing left to fetch,
 * unless ours gave up, when its own "Fetching" pass is a download again.
 */

/** WebLLM's words for the passes after the download. */
const PREPARING = /^(Loading|Finish)/i;
/** WebLLM's words for its own download. */
const FETCHING = /^Fetching/i;

/**
 * @typedef {{ phase: "download", progress: number, elapsed: number,
 *     loaded?: number, total?: number }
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
     * @param {{ loaded: number, total: number }} [bytes] our download's
     * @returns {LoadProgress | null} null for a report that says nothing
     *   yet: the download's opening 0, which a cached model sends too
     */
    update(progress, elapsed, text = "", bytes) {
      if (stage === "prepare" && FETCHING.test(text)) {
        stage = "download";
        top = 0;
      }
      if (stage === "download") {
        if (PREPARING.test(text) || progress < top) {
          startPreparing();
        } else if (progress >= 1) {
          // Every shard is in the cache: what follows is reading it back.
          startPreparing();
          return { phase: "prepare", progress: 0, elapsed: 0 };
        } else {
          top = progress;
          return progress > 0 || bytes
            ? { phase: "download", progress, elapsed, ...bytes }
            : null;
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

/**
 * Time left for a download, from its speed over the last `windowSec`
 * seconds. The average since the start went wrong both ways: a slow start
 * (the small files, the first pieces) said 68 minutes for what took 19, and
 * a resumed download, whose first report already counts the bytes from last
 * time, looked many times faster than the line.
 *
 * @param {number} [windowSec]
 */
export function rateWindow(windowSec = 20) {
  /** @type {{ t: number, loaded: number }[]} */
  let samples = [];
  return {
    /** @param {number} t seconds @param {number} loaded bytes so far */
    add(t, loaded) {
      samples.push({ t, loaded });
      while (samples.length > 2 && samples[1].t <= t - windowSec) {
        samples.shift();
      }
    },
    /**
     * Seconds left until `total`, or null until there are 3 seconds of
     * bytes to go by.
     * @param {number} total
     */
    eta(total) {
      if (samples.length < 2) return null;
      const first = samples[0];
      const last = samples[samples.length - 1];
      const seconds = last.t - first.t;
      const bytes = last.loaded - first.loaded;
      if (seconds < 3 || bytes <= 0) return null;
      return Math.max(0, total - last.loaded) / (bytes / seconds);
    },
    reset() {
      samples = [];
    },
  };
}
