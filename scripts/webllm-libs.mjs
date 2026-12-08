/**
 * Fetches the on-device models' WebGPU libraries for the installed
 * @mlc-ai/web-llm into static/webllm/, which the site serves them from
 * (utils/ai/modelLibs.js says why). Run it after upgrading WebLLM, and
 * commit what it writes; folders for other WebLLM versions are removed.
 *
 *   node scripts/webllm-libs.mjs           fetch what's missing
 *   node scripts/webllm-libs.mjs --check   exit 1 if anything is missing
 *
 * SHA256SUMS records each file's hash, so a review can compare it with
 * WebLLM's copy (`shasum -a 256 -c SHA256SUMS` in the folder).
 */
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  modelLibURLPrefix,
  modelVersion,
  prebuiltAppConfig,
} from "@mlc-ai/web-llm";
import { LOCAL_MODEL_IDS, localModelRecord } from "../utils/ai/modelLibs.js";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const STATIC = join(ROOT, "static/webllm");
const check = process.argv.includes("--check");

const libs = LOCAL_MODEL_IDS.map((id) => {
  const record = prebuiltAppConfig.model_list.find((r) => r.model_id === id);
  if (!record) throw new Error(`WebLLM ${modelVersion} has no model ${id}`);
  if (!record.model_lib.startsWith(modelLibURLPrefix)) {
    throw new Error(`${id}'s library is not under ${modelLibURLPrefix}`);
  }
  const path = record.model_lib.slice(modelLibURLPrefix.length);
  // What the page assumes without loading WebLLM (localModelRecord).
  const assumed = localModelRecord(id);
  if (
    record.model !== assumed.model ||
    basename(record.model_lib) !== basename(assumed.model_lib)
  ) {
    throw new Error(
      `${id}: WebLLM has ${record.model} and ${basename(record.model_lib)}; update localModelRecord in utils/ai/modelLibs.js`,
    );
  }
  return { id, url: record.model_lib, file: join(STATIC, path) };
});

const missing = libs.filter(
  ({ file }) => !existsSync(file) || statSync(file).size === 0,
);
if (check) {
  for (const { id, file } of missing) {
    console.error(`missing for ${id}: ${file.slice(ROOT.length + 1)}`);
  }
  if (missing.length) {
    console.error("Run `node scripts/webllm-libs.mjs` and commit the files.");
  }
  process.exit(missing.length ? 1 : 0);
}

for (const { id, url, file } of missing) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${id}: ${response.status} from ${url}`);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, Buffer.from(await response.arrayBuffer()));
  console.log(`fetched ${basename(file)}`);
}

// One folder per WebLLM version: the current one stays.
const current = modelVersion.split("/")[0];
for (const entry of readdirSync(STATIC, { withFileTypes: true })) {
  if (entry.isDirectory() && entry.name !== current) {
    rmSync(join(STATIC, entry.name), { recursive: true });
    console.log(`removed ${entry.name}/`);
  }
}

const sums = libs
  .map(({ file }) => {
    const hash = createHash("sha256").update(readFileSync(file)).digest("hex");
    return `${hash}  ${basename(file)}\n`;
  })
  .join("");
writeFileSync(join(STATIC, modelVersion, "SHA256SUMS"), sums);
console.log(sums.trimEnd());
