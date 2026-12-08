/**
 * The eval harness's server: bundles the page (harness.js) with the site's
 * own AI code, serves test chats, hands out jobs and keeps what comes back.
 *
 * A browser opens /?queue=<name>, takes the next job, runs it, posts the
 * result and reloads for the next one, so every job runs on a fresh page the
 * way a visitor's does. run.mjs drives Chrome through a queue; any other
 * browser (the iOS Simulator's Safari, a phone on the same Wi-Fi) can open
 * the same URL once jobs are queued (POST /api/queue).
 *
 * Results hold model output about real chats: they go to --out, outside the
 * repository, never into git.
 *
 * usage: node scripts/ai-eval/server.mjs [--port 4390] [--chats dir,dir] [--out dir]
 */
import { createServer } from "node:http";
import { createRequire } from "node:module";
import {
  appendFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, extname, join, resolve } from "node:path";
import { homedir } from "node:os";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const HERE = join(ROOT, "scripts/ai-eval");

export const DEFAULTS = {
  port: 4390,
  chats: [join(homedir(), "whatsanalyze-test-chats")],
  out: join(homedir(), "whatsanalyze-ai-eval"),
};

/** esbuild comes with nuxt; borrowed rather than added as a dependency. */
export const esbuild = createRequire(
  createRequire(import.meta.url).resolve("nuxt/package.json"),
)("esbuild");

/** `~/x` is the repository root, as in Nuxt. */
export const tildePlugin = {
  name: "tilde",
  setup(build) {
    build.onResolve({ filter: /^~\// }, (args) =>
      build.resolve(`./${args.path.slice(2)}`, {
        resolveDir: ROOT,
        kind: args.kind,
      }),
    );
  },
};

export async function bundle() {
  const result = await esbuild.build({
    entryPoints: {
      harness: join(HERE, "harness.js"),
      worker: join(ROOT, "utils/ai/llm.worker.ts"),
    },
    bundle: true,
    format: "esm",
    platform: "browser",
    target: "es2022",
    write: false,
    outdir: "/out",
    logLevel: "warning",
    plugins: [tildePlugin],
    alias: { "@sentry/nuxt": join(HERE, "sentry-stub.js") },
    define: { "process.env.NODE_ENV": '"production"' },
  });
  const files = {};
  for (const file of result.outputFiles) files[basename(file.path)] = file.text;
  return files;
}

/** Every .txt or .zip in the chat folders (or named directly), by a stable id. */
export function listChats(dirs) {
  const chats = [];
  for (const dir of dirs) {
    if (!existsSync(dir)) continue;
    const single = !statSync(dir).isDirectory();
    for (const name of single ? [basename(dir)] : readdirSync(dir).sort()) {
      if (![".txt", ".zip"].includes(extname(name).toLowerCase())) continue;
      const path = single ? dir : join(dir, name);
      chats.push({
        id: name.replace(/\.(txt|zip)$/i, "").replace(/[^\w.-]+/g, "_"),
        file: name,
        path,
        bytes: statSync(path).size,
      });
    }
  }
  return chats;
}

const PAGE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AI eval</title>
<style>body{font:14px/1.4 -apple-system,system-ui,sans-serif;margin:16px;background:#fff;color:#111}
pre{white-space:pre-wrap;word-break:break-word;font-size:12px}</style></head>
<body><h1>AI eval</h1><div id="status">starting…</div><pre id="log"></pre>
<script type="module" src="/harness.js"></script></body></html>`;

export async function startServer(options = {}) {
  const { port, chats: chatDirs, out } = { ...DEFAULTS, ...options };
  mkdirSync(join(out, "corpus"), { recursive: true });
  let files = await bundle();
  const queues = new Map();

  const json = (res, status, body) => {
    res.writeHead(status, { "content-type": "application/json" });
    res.end(JSON.stringify(body));
  };
  const readBody = (req) =>
    new Promise((ok, fail) => {
      const parts = [];
      req.on("data", (c) => parts.push(c));
      req.on("end", () => ok(Buffer.concat(parts).toString("utf8")));
      req.on("error", fail);
    });

  const settle = (queue, job, outcome) => {
    job.state = "done";
    queue.done.push(job.id);
    const record = {
      ...job,
      ...outcome,
      queue: queue.name,
      finishedAt: new Date().toISOString(),
    };
    appendFileSync(
      join(out, `results-${queue.name}.jsonl`),
      `${JSON.stringify(record)}\n`,
    );
  };

  const server = createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    try {
      if (url.pathname === "/" || url.pathname === "/index.html") {
        res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
        return res.end(PAGE);
      }
      if (url.pathname === "/harness.js" || url.pathname === "/llm.worker.ts") {
        const name =
          url.pathname === "/harness.js" ? "harness.js" : "worker.js";
        res.writeHead(200, {
          "content-type": "text/javascript; charset=utf-8",
          "cache-control": "no-store",
        });
        return res.end(files[name]);
      }
      // The models' WebGPU libraries, as the site serves them
      // (utils/ai/modelLibs.js).
      if (url.pathname.startsWith("/webllm/")) {
        const file = join(ROOT, "static", url.pathname);
        if (
          !file.startsWith(join(ROOT, "static/webllm/")) ||
          !existsSync(file)
        ) {
          return json(res, 404, { error: "not found" });
        }
        res.writeHead(200, { "content-type": "application/wasm" });
        return res.end(readFileSync(file));
      }
      if (url.pathname === "/api/rebuild" && req.method === "POST") {
        files = await bundle();
        return json(res, 200, { ok: true });
      }
      if (url.pathname === "/api/chats") {
        return json(
          res,
          200,
          listChats(chatDirs).map(({ id, file, bytes }) => ({
            id,
            file,
            bytes,
          })),
        );
      }
      if (url.pathname === "/api/chat") {
        const chat = listChats(chatDirs).find(
          (c) => c.id === url.searchParams.get("id"),
        );
        if (!chat) return json(res, 404, { error: "no such chat" });
        res.writeHead(200, { "content-type": "application/octet-stream" });
        return res.end(readFileSync(chat.path));
      }
      if (url.pathname === "/api/queue" && req.method === "POST") {
        const { name, jobs } = JSON.parse(await readBody(req));
        queues.set(name, {
          name,
          jobs: jobs.map((job, i) => ({ id: `${i}`, ...job, state: "queued" })),
          done: [],
        });
        return json(res, 200, { ok: true, jobs: jobs.length });
      }
      if (url.pathname === "/api/next") {
        const queue = queues.get(url.searchParams.get("queue"));
        if (!queue) return json(res, 404, { error: "no such queue" });
        // A job still running when its page asks again never finished.
        for (const job of queue.jobs.filter((j) => j.state === "running")) {
          settle(queue, job, {
            ok: false,
            error: "page_lost",
            detail:
              "The page came back without a result: crashed, reloaded or killed.",
          });
        }
        const job = queue.jobs.find((j) => j.state === "queued");
        if (!job) return json(res, 200, { done: true });
        job.state = "running";
        job.startedAt = new Date().toISOString();
        return json(res, 200, { job });
      }
      if (url.pathname === "/api/result" && req.method === "POST") {
        const result = JSON.parse(await readBody(req));
        const queue = queues.get(result.queue);
        const job = queue?.jobs.find((j) => j.id === result.jobId);
        if (!job || job.state !== "running") {
          return json(res, 409, { error: "not running" });
        }
        const { corpus, ...rest } = result;
        // The anonymized messages, once per chat: what grounding is checked against.
        const corpusFile = join(out, "corpus", `${job.chat}.json`);
        if (corpus && !existsSync(corpusFile)) {
          writeFileSync(corpusFile, JSON.stringify(corpus));
        }
        settle(queue, job, rest);
        return json(res, 200, { ok: true });
      }
      if (url.pathname === "/api/timeout" && req.method === "POST") {
        const { queue: name, error } = JSON.parse(await readBody(req));
        const queue = queues.get(name);
        for (const job of queue?.jobs.filter((j) => j.state === "running") ??
          []) {
          settle(queue, job, { ok: false, error: error ?? "timeout" });
        }
        return json(res, 200, { ok: true });
      }
      if (url.pathname === "/api/status") {
        const queue = queues.get(url.searchParams.get("queue"));
        if (!queue) return json(res, 404, { error: "no such queue" });
        return json(res, 200, {
          total: queue.jobs.length,
          done: queue.done.length,
          running: queue.jobs.find((j) => j.state === "running") ?? null,
        });
      }
      if (url.pathname === "/api/log" && req.method === "POST") {
        process.stdout.write(`[page] ${await readBody(req)}\n`);
        return json(res, 200, { ok: true });
      }
      json(res, 404, { error: "not found" });
    } catch (error) {
      json(res, 500, { error: String(error?.stack ?? error) });
    }
  });
  await new Promise((ok) => server.listen(port, "0.0.0.0", ok));
  return { server, queues, port, out };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const arg = (name) => {
    const i = process.argv.indexOf(`--${name}`);
    return i > 0 ? process.argv[i + 1] : undefined;
  };
  const { port, out } = await startServer({
    port: Number(arg("port") ?? DEFAULTS.port),
    chats: arg("chats")?.split(",") ?? DEFAULTS.chats,
    out: arg("out") ?? DEFAULTS.out,
  });
  console.log(`AI eval server on http://localhost:${port}, results in ${out}`);
}
