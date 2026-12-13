import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { LOCAL_MODEL_IDS, selfHostedAppConfig } from "./modelLibs";

const PREFIX =
  "https://raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/main/web-llm-models/";

describe("selfHostedAppConfig", () => {
  const prebuilt = {
    cacheBackend: "cache",
    model_list: [
      {
        model_id: "Qwen3.5-2B-q4f16_1-MLC",
        model: "https://huggingface.co/mlc-ai/Qwen3.5-2B-q4f16_1-MLC",
        model_lib: `${PREFIX}v0_2_87/base/Qwen3.5-2B-q4f16_1_cs1k-webgpu.wasm`,
        overrides: { context_window_size: 4096 },
      },
      {
        model_id: "gemma-2-2b-it-q4f16_1-MLC",
        model_lib: `${PREFIX}v0_2_87/base/gemma-2-2b-it-q4f16_1-ctx4k_cs1k-webgpu.wasm`,
      },
    ],
  };

  it("serves our models' libraries from this site, and nothing else changes", () => {
    const config = selfHostedAppConfig(
      prebuilt,
      PREFIX,
      "https://whatsanalyze.com",
    );
    expect(config.cacheBackend).toBe("cache");
    expect(config.model_list[0]).toEqual({
      ...prebuilt.model_list[0],
      model_lib:
        "https://whatsanalyze.com/webllm/v0_2_87/base/Qwen3.5-2B-q4f16_1_cs1k-webgpu.wasm",
    });
    // Only the files we host: any other model still loads from GitHub.
    expect(config.model_list[1]).toBe(prebuilt.model_list[1]);
    expect(prebuilt.model_list[0].model_lib.startsWith(PREFIX)).toBe(true);
  });

  it("names every model the site can pick", () => {
    const source = readFileSync(join(__dirname, "localModel.ts"), "utf8");
    const ids = [...source.matchAll(/"((?:Qwen|Llama)[^"]+-MLC)"/g)].map(
      (m) => m[1],
    );
    expect(ids.length).toBeGreaterThan(0);
    expect([...new Set(ids)].sort()).toEqual([...LOCAL_MODEL_IDS].sort());
  });

  // Upgrading @mlc-ai/web-llm moves its libraries to a new folder: this
  // fails until `node scripts/webllm-libs.mjs` has fetched them.
  it("has the installed WebLLM's libraries in static/webllm", () => {
    expect(() =>
      execFileSync(process.execPath, ["scripts/webllm-libs.mjs", "--check"], {
        cwd: join(__dirname, "../.."),
        stdio: "pipe",
      }),
    ).not.toThrow();
  });
});
