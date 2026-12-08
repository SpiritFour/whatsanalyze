/**
 * Downloads an on-device model into WebLLM's own caches, before WebLLM loads
 * it. WebLLM then finds every file cached and goes straight to loading it.
 *
 * WebLLM's own download was slow to show and slow to finish on a slow line
 * (about 9 Mbit/s): it reports progress per finished shard, and starts four
 * lanes on fixed slices of the shard list, so the lane with the 254 MB shard
 * 0 ran long after the others. The page sat at "0 of 1,083 MB" for nearly
 * two minutes, then guessed 68 minutes for what took 19. Its config, wasm,
 * tokenizer and tensor-cache.json came one after another first, and a shard
 * cut off mid-download started again from zero.
 *
 * Here: the small files first and at once, then one queue of shard pieces
 * of at most PIECE bytes, the largest shards first, on LANES lanes. Progress
 * is counted in shard bytes as they arrive, against a total known up front
 * from tensor-cache.json (the tokenizer and the library, a few MB beside
 * a gigabyte, aren't counted: their sizes come compressed). Each piece is an HTTP Range request (Hugging Face
 * answers 206) kept in PARTS_CACHE until its shard is whole, so a download
 * cut off, or left and picked up on another visit, loses at most the pieces
 * in flight. A finished shard is written to WebLLM's cache under the URL
 * WebLLM asks for.
 */

/** Bytes per Range request: small enough to lose little, large enough to keep requests few. */
export const PIECE = 16 * 2 ** 20;
/** Downloads at once, as WebLLM runs. */
export const LANES = 4;
/** Finished pieces of shards that aren't whole yet. */
export const PARTS_CACHE = "whatsanalyze/model-parts";

/** WebLLM's caches (its "cache" backend), by what they hold. */
export const CACHES = {
  config: "webllm/config",
  wasm: "webllm/wasm",
  model: "webllm/model",
};

/** As WebLLM's cleanModelUrl: `…/mlc-ai/X` → `…/mlc-ai/X/resolve/main/`. */
export function modelBaseUrl(model) {
  let url = model.endsWith("/") ? model : `${model}/`;
  if (!/.+\/resolve\/.+\//.test(url)) url += "resolve/main/";
  return new URL(url).href;
}

/** Where WebLLM looks for a model's files, given its prebuilt record. */
export function modelFiles(record) {
  const base = modelBaseUrl(record.model);
  return {
    base,
    config: new URL("mlc-chat-config.json", base).href,
    manifest: new URL("tensor-cache.json", base).href,
    tokenizer: (name) => new URL(name, base).href,
    shard: (dataPath) => new URL(dataPath, base).href,
    // WebLLM doesn't cache a library on localhost or a relative URL.
    wasm:
      /^https?:/.test(record.model_lib) &&
      !record.model_lib.includes("localhost")
        ? record.model_lib
        : null,
  };
}

const partKey = (url, start, end) => `${url}?bytes=${start}-${end - 1}`;

/**
 * The pieces of each shard, largest shard first: whole shards up to PIECE
 * bytes, Range pieces above that.
 *
 * @param {{ dataPath: string, nbytes: number }[]} records tensor-cache.json's
 * @param {(dataPath: string) => string} shardUrl
 */
export function planShards(records, shardUrl, piece = PIECE) {
  return records
    .map((record) => {
      const url = shardUrl(record.dataPath);
      const pieces = [];
      if (record.nbytes > piece) {
        for (let start = 0; start < record.nbytes; start += piece) {
          pieces.push({ start, end: Math.min(start + piece, record.nbytes) });
        }
      }
      return { url, nbytes: record.nbytes, pieces };
    })
    .sort((a, b) => b.nbytes - a.nbytes);
}

/** A copy of `body` that calls `onBytes` with each chunk's size as it passes. */
function counted(body, onBytes) {
  return body.pipeThrough(
    new TransformStream({
      transform(chunk, controller) {
        onBytes(chunk.byteLength);
        controller.enqueue(chunk);
      },
    }),
  );
}

/** The responses' bodies one after another, each read and let go in turn. */
function concatenated(parts, onDone) {
  let index = 0;
  let reader = null;
  return new ReadableStream({
    async pull(controller) {
      for (;;) {
        if (!reader) {
          if (index >= parts.length) return controller.close();
          reader = parts[index].body.getReader();
        }
        const { done, value } = await reader.read();
        if (!done) return controller.enqueue(value);
        reader = null;
        await onDone(index++);
      }
    },
  });
}

class HttpError extends Error {}

/**
 * Downloads `record`'s model into WebLLM's caches. Resolves once every file
 * WebLLM reads is cached. A dropped connection rejects with the browser's
 * own network error ("Failed to fetch", "Load failed"), which
 * retryDownload knows; whatever is finished stays. An answer a retry won't
 * change (a 404, a server ignoring Range) rejects with one isHttpError
 * knows, and WebLLM can still download the rest its own way.
 *
 * @param {{ model: string, model_lib: string }} record WebLLM's model record
 * @param {{
 *   caches?: CacheStorage, fetch?: typeof fetch,
 *   onProgress?: (p: { loaded: number, total: number }) => void,
 *   piece?: number, lanes?: number, now?: () => number, every?: number,
 * }} [options] `every`: milliseconds between progress reports
 */
export async function downloadModel(
  record,
  {
    caches = globalThis.caches,
    fetch: fetchFn = globalThis.fetch.bind(globalThis),
    onProgress = () => {},
    piece = PIECE,
    lanes = LANES,
    now = () => Date.now(),
    every = 250,
  } = {},
) {
  const files = modelFiles(record);
  const [configCache, wasmCache, modelCache, partsCache] = await Promise.all([
    caches.open(CACHES.config),
    caches.open(CACHES.wasm),
    caches.open(CACHES.model),
    caches.open(PARTS_CACHE),
  ]);
  // One lane failing stops the others: a retry starts them all afresh.
  // Not into the HTTP cache too: the model would be stored twice.
  const abort = new AbortController();
  const fetch = (url, init = {}) =>
    fetchFn(url, { ...init, cache: "no-store", signal: abort.signal });

  let loaded = 0;
  let total = 0;
  let reportedAt = -Infinity;
  // Never "all of it" before the end: 1 is when preparing starts.
  const report = (force = false) => {
    if (!force && now() - reportedAt < every) return;
    reportedAt = now();
    onProgress({ loaded: Math.min(loaded, Math.max(total - 1, 0)), total });
  };
  const binary = (size) => ({
    "content-type": "application/octet-stream",
    ...(size === undefined ? {} : { "content-length": String(size) }),
  });

  /** `url` into `cache` whole, unless it's there already. */
  const fetchWhole = async (cache, url) => {
    const hit = await cache.match(url);
    if (hit) return hit;
    const response = await fetch(url);
    if (!response.ok) throw new HttpError(`${response.status} for ${url}`);
    await cache.put(url, new Response(response.body, { headers: binary() }));
    return cache.match(url);
  };

  // The small files at once: the config names the tokenizer, and
  // tensor-cache.json lists the shards and their sizes.
  const [config, manifest] = await Promise.all([
    fetchWhole(configCache, files.config).then((r) => r.json()),
    fetchWhole(modelCache, files.manifest).then((r) => r.json()),
  ]);
  const tokenizer = (config.tokenizer_files ?? []).includes("tokenizer.json")
    ? "tokenizer.json"
    : "tokenizer.model";

  const shards = planShards(manifest.records, files.shard, piece);
  total = shards.reduce((sum, shard) => sum + shard.nbytes, 0);

  // What a visit before this one finished counts as downloaded already.
  const urls = async (cache) =>
    new Set((await cache.keys()).map((request) => request.url));
  const [cachedShards, cachedParts] = await Promise.all([
    urls(modelCache),
    urls(partsCache),
  ]);
  const jobs = [];
  for (const shard of shards) {
    if (cachedShards.has(shard.url)) {
      loaded += shard.nbytes;
      continue;
    }
    if (!shard.pieces.length) {
      jobs.push({ shard });
      continue;
    }
    shard.left = 0;
    for (const p of shard.pieces) {
      if (cachedParts.has(partKey(shard.url, p.start, p.end))) {
        loaded += p.end - p.start;
      } else {
        shard.left += 1;
        jobs.push({ shard, piece: p });
      }
    }
    // Every piece is there from last time: only the shard is left to write.
    if (!shard.left) jobs.push({ shard, assemble: true });
  }
  // A model that is all here already goes straight to its final report.
  if (jobs.length) report(true);

  /** A whole shard into WebLLM's cache, from its pieces. */
  const assemble = async (shard) => {
    const keys = shard.pieces.map((p) => partKey(shard.url, p.start, p.end));
    const parts = await Promise.all(keys.map((key) => partsCache.match(key)));
    if (parts.some((part) => !part))
      throw new Error(`missing piece of ${shard.url}`);
    let written = 0;
    const body = counted(
      concatenated(parts, (i) => partsCache.delete(keys[i])),
      (n) => (written += n),
    );
    await modelCache.put(
      shard.url,
      new Response(body, { headers: binary(shard.nbytes) }),
    );
    if (written !== shard.nbytes) {
      await modelCache.delete(shard.url);
      throw new Error(`${shard.url}: ${written} of ${shard.nbytes} bytes`);
    }
  };

  const runJob = async ({ shard, piece: p, assemble: only }) => {
    if (only) return assemble(shard);
    if (!p) {
      // A small shard: whole, straight into WebLLM's cache.
      const response = await fetch(shard.url);
      if (!response.ok)
        throw new HttpError(`${response.status} for ${shard.url}`);
      await modelCache.put(
        shard.url,
        new Response(
          counted(response.body, (n) => {
            loaded += n;
            report();
          }),
          { headers: binary(shard.nbytes) },
        ),
      );
      return;
    }
    const response = await fetch(shard.url, {
      headers: { range: `bytes=${p.start}-${p.end - 1}` },
    });
    if (response.status !== 206) {
      throw new HttpError(
        `${response.status}, not 206, for a range of ${shard.url}`,
      );
    }
    let got = 0;
    await partsCache.put(
      partKey(shard.url, p.start, p.end),
      new Response(
        counted(response.body, (n) => {
          got += n;
          loaded += n;
          report();
        }),
        { headers: binary(p.end - p.start) },
      ),
    );
    if (got !== p.end - p.start) {
      await partsCache.delete(partKey(shard.url, p.start, p.end));
      throw new Error(`short piece of ${shard.url}: ${got} bytes`);
    }
    shard.left -= 1;
    if (!shard.left) await assemble(shard);
  };

  // The tokenizer and the library (6-11 MB each) go first, each on a lane
  // that then takes shard pieces like the rest.
  const small = [
    () => fetchWhole(modelCache, files.tokenizer(tokenizer)),
    ...(files.wasm ? [() => fetchWhole(wasmCache, files.wasm)] : []),
  ];
  let next = 0;
  const lane = async (first) => {
    if (first) await first();
    while (next < jobs.length && !abort.signal.aborted) {
      await runJob(jobs[next++]);
    }
  };
  try {
    await Promise.all(
      Array.from({ length: Math.max(lanes, small.length) }, (_, i) =>
        lane(small[i]),
      ),
    );
  } catch (error) {
    abort.abort();
    throw error;
  }
  onProgress({ loaded: total, total });
}

/** Thrown for an answer a retry won't change (404, a server ignoring Range). */
export const isHttpError = (error) => error instanceof HttpError;

/**
 * Whether `record`'s model is all in WebLLM's cache: tensor-cache.json and
 * every shard it lists. The browser may have evicted part of it since.
 */
export async function isModelCached(record, caches = globalThis.caches) {
  try {
    const files = modelFiles(record);
    if (!(await caches.has(CACHES.model))) return false;
    const cache = await caches.open(CACHES.model);
    const manifest = await cache.match(files.manifest);
    if (!manifest) return false;
    const { records } = await manifest.json();
    const keys = new Set((await cache.keys()).map((request) => request.url));
    return records.every((r) => keys.has(files.shard(r.dataPath)));
  } catch {
    return false;
  }
}

/**
 * Deletes a model's files from every cache: when a computer moves to the
 * small model for good, the big one's 1.1 GB would otherwise stay.
 */
export async function forgetModel(record, caches = globalThis.caches) {
  try {
    const files = modelFiles(record);
    const lib = record.model_lib.split("/").pop();
    for (const name of [
      CACHES.model,
      CACHES.config,
      PARTS_CACHE,
      CACHES.wasm,
    ]) {
      if (!(await caches.has(name))) continue;
      const cache = await caches.open(name);
      for (const request of await cache.keys()) {
        if (
          request.url.startsWith(files.base) ||
          (name === CACHES.wasm && request.url.endsWith(`/${lib}`))
        ) {
          await cache.delete(request);
        }
      }
    }
  } catch {
    // Nothing to free, or no Cache Storage: the browser evicts it in time.
  }
}
