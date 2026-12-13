/**
 * @jest-environment node
 */
import {
  CACHES,
  PARTS_CACHE,
  downloadModel,
  forgetModel,
  isHttpError,
  isModelCached,
  modelBaseUrl,
  planShards,
} from "./modelDownload";

const MODEL = "https://huggingface.co/mlc-ai/Test-1B-q4f16_1-MLC";
const BASE = `${MODEL}/resolve/main/`;
const LIB =
  "https://whatsanalyze.com/webllm/v0_2_87/base/Test-1B-q4f16_1_cs1k-webgpu.wasm";
const RECORD = { model: MODEL, model_lib: LIB };

/** Cache Storage in memory: what WebLLM's caches hold, by URL. */
function memoryCaches() {
  const stores = new Map();
  const open = async (name) => {
    if (!stores.has(name)) stores.set(name, new Map());
    const store = stores.get(name);
    return {
      match: async (url) => {
        const bytes = store.get(String(url));
        return bytes ? new Response(bytes.slice()) : undefined;
      },
      put: async (url, response) => {
        store.set(String(url), new Uint8Array(await response.arrayBuffer()));
      },
      delete: async (url) => store.delete(String(url?.url ?? url)),
      keys: async () => [...store.keys()].map((url) => ({ url })),
    };
  };
  return { open, has: async (name) => stores.has(name), stores };
}

const bytes = (n, seed) =>
  Uint8Array.from({ length: n }, (_, i) => (i + seed) % 251);

/** Hugging Face as far as the download sees it: files, and Range answers. */
function fakeHub(files, { failAfter = Infinity, ignoreRange = false } = {}) {
  const calls = [];
  const fetch = async (url, init = {}) => {
    calls.push({ url, range: init.headers?.range ?? null });
    if (calls.length > failAfter) throw new TypeError("Failed to fetch");
    const body = files[url];
    if (!body) return new Response("not found", { status: 404 });
    const range = init.headers?.range;
    if (range && !ignoreRange) {
      const [, start, end] = /bytes=(\d+)-(\d+)/.exec(range).map(Number);
      return new Response(body.slice(start, end + 1), { status: 206 });
    }
    return new Response(body.slice());
  };
  return { fetch, calls };
}

const SHARDS = [
  { dataPath: "params_shard_0.bin", nbytes: 100 },
  { dataPath: "params_shard_1.bin", nbytes: 30 },
  { dataPath: "params_shard_2.bin", nbytes: 45 },
];
const hubFiles = () => ({
  [`${BASE}mlc-chat-config.json`]: new TextEncoder().encode(
    JSON.stringify({ tokenizer_files: ["tokenizer.json"] }),
  ),
  [`${BASE}tensor-cache.json`]: new TextEncoder().encode(
    JSON.stringify({ records: SHARDS }),
  ),
  [`${BASE}tokenizer.json`]: new TextEncoder().encode("{}"),
  [LIB]: bytes(20, 7),
  ...Object.fromEntries(
    SHARDS.map((s, i) => [`${BASE}${s.dataPath}`, bytes(s.nbytes, i)]),
  ),
});

const shardBytes = async (caches, i) =>
  new Uint8Array(
    await (
      await (
        await caches.open(CACHES.model)
      ).match(`${BASE}${SHARDS[i].dataPath}`)
    ).arrayBuffer(),
  );

describe("modelBaseUrl", () => {
  it("adds resolve/main/ as WebLLM does", () => {
    expect(modelBaseUrl(MODEL)).toBe(BASE);
    expect(modelBaseUrl(BASE)).toBe(BASE);
  });
});

describe("planShards", () => {
  it("puts the largest shard first and cuts big shards into pieces", () => {
    const plan = planShards(SHARDS, (p) => `${BASE}${p}`, 40);
    expect(plan.map((s) => s.nbytes)).toEqual([100, 45, 30]);
    expect(plan[0].pieces).toEqual([
      { start: 0, end: 40 },
      { start: 40, end: 80 },
      { start: 80, end: 100 },
    ]);
    expect(plan[2].pieces).toEqual([]);
  });
});

describe("downloadModel", () => {
  it("fills WebLLM's caches with every file, byte for byte, counting bytes", async () => {
    const caches = memoryCaches();
    const files = hubFiles();
    const hub = fakeHub(files);
    const progress = [];
    await downloadModel(RECORD, {
      caches,
      fetch: hub.fetch,
      piece: 40,
      every: 0,
      onProgress: (p) => progress.push(p),
    });

    for (const i of [0, 1, 2]) {
      expect(await shardBytes(caches, i)).toEqual(
        files[`${BASE}${SHARDS[i].dataPath}`],
      );
    }
    const model = caches.stores.get(CACHES.model);
    expect(model.has(`${BASE}tensor-cache.json`)).toBe(true);
    expect(model.has(`${BASE}tokenizer.json`)).toBe(true);
    expect(
      caches.stores.get(CACHES.config).has(`${BASE}mlc-chat-config.json`),
    ).toBe(true);
    expect(caches.stores.get(CACHES.wasm).has(LIB)).toBe(true);
    // The pieces are gone once their shard is whole.
    expect(caches.stores.get(PARTS_CACHE).size).toBe(0);

    // Bytes against the whole from the start; all of it only at the end.
    expect(progress.every((p) => p.total === 175)).toBe(true);
    expect(progress.slice(0, -1).every((p) => p.loaded < 175)).toBe(true);
    expect(progress.at(-1)).toEqual({ loaded: 175, total: 175 });
    // The big shard came in Range pieces, the small ones whole.
    const ranges = hub.calls.filter((c) => c.range).map((c) => c.range);
    expect(ranges).toEqual(
      expect.arrayContaining([
        "bytes=0-39",
        "bytes=40-79",
        "bytes=80-99",
        "bytes=0-39",
        "bytes=40-44",
      ]),
    );
    await expect(isModelCached(RECORD, caches)).resolves.toBe(true);
  });

  it("picks up where a dropped connection left it, without fetching finished pieces again", async () => {
    const caches = memoryCaches();
    const files = hubFiles();
    const dropped = fakeHub(files, { failAfter: 7 });
    await expect(
      downloadModel(RECORD, {
        caches,
        fetch: dropped.fetch,
        piece: 40,
        lanes: 1,
        every: 0,
      }),
    ).rejects.toThrow("Failed to fetch");
    const kept = [...caches.stores.get(PARTS_CACHE).keys()];
    expect(kept.length).toBeGreaterThan(0);

    const resumed = fakeHub(files);
    const progress = [];
    await downloadModel(RECORD, {
      caches,
      fetch: resumed.fetch,
      piece: 40,
      lanes: 1,
      every: 0,
      onProgress: (p) => progress.push(p),
    });
    // The pieces kept from the first try count from the start, and aren't asked for again.
    expect(progress[0].loaded).toBeGreaterThan(0);
    for (const key of kept) {
      const [url, range] = key.split("?bytes=");
      expect(resumed.calls).not.toContainEqual({
        url,
        range: `bytes=${range}`,
      });
    }
    for (const i of [0, 1, 2]) {
      expect(await shardBytes(caches, i)).toEqual(
        files[`${BASE}${SHARDS[i].dataPath}`],
      );
    }
  });

  it("does nothing for a model that is already cached", async () => {
    const caches = memoryCaches();
    await downloadModel(RECORD, {
      caches,
      fetch: fakeHub(hubFiles()).fetch,
      piece: 40,
    });
    const again = fakeHub(hubFiles());
    const progress = [];
    await downloadModel(RECORD, {
      caches,
      fetch: again.fetch,
      piece: 40,
      every: 0,
      onProgress: (p) => progress.push(p),
    });
    expect(again.calls).toEqual([]);
    expect(progress.at(-1)).toEqual({ loaded: 175, total: 175 });
  });

  it("says so when a server ignores Range, rather than storing a wrong piece", async () => {
    const caches = memoryCaches();
    const error = await downloadModel(RECORD, {
      caches,
      fetch: fakeHub(hubFiles(), { ignoreRange: true }).fetch,
      piece: 40,
    }).catch((e) => e);
    expect(isHttpError(error)).toBe(true);
    expect(
      caches.stores.get(CACHES.model).has(`${BASE}params_shard_0.bin`),
    ).toBe(false);
  });
});

describe("isModelCached and forgetModel", () => {
  it("knows a cache missing a shard, and forgets a model entirely", async () => {
    const caches = memoryCaches();
    expect(await isModelCached(RECORD, caches)).toBe(false);
    await downloadModel(RECORD, {
      caches,
      fetch: fakeHub(hubFiles()).fetch,
      piece: 40,
    });
    expect(await isModelCached(RECORD, caches)).toBe(true);

    // The browser evicted one shard.
    caches.stores.get(CACHES.model).delete(`${BASE}params_shard_1.bin`);
    expect(await isModelCached(RECORD, caches)).toBe(false);

    const other = "https://huggingface.co/mlc-ai/Other-MLC/resolve/main/x.bin";
    caches.stores.get(CACHES.model).set(other, new Uint8Array(1));
    await forgetModel(RECORD, caches);
    expect([...caches.stores.get(CACHES.model).keys()]).toEqual([other]);
    expect(caches.stores.get(CACHES.config).size).toBe(0);
    expect(caches.stores.get(CACHES.wasm).size).toBe(0);
  });
});
