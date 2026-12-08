/**
 * The on-device models' WebGPU libraries (one ~6-7 MB .wasm per model),
 * served from our own site instead of raw.githubusercontent.com, which
 * rate-limits and isn't a CDN. The model weights still come from Hugging
 * Face; only these four files moved.
 *
 * They live in static/webllm/<WebLLM's modelVersion>/, mirroring WebLLM's
 * own folder layout, so upgrading @mlc-ai/web-llm points at a new folder
 * by itself: `node scripts/webllm-libs.mjs` fetches it, and
 * modelLibs.spec.js fails until it has. Each build of WebLLM only runs the
 * libraries it was released with.
 */

/** Every model utils/ai/localModel.ts can pick: desktop and phone, f16 and f32. */
export const LOCAL_MODEL_IDS = [
  "Qwen3.5-2B-q4f16_1-MLC",
  "Qwen3.5-2B-q4f32_1-MLC",
  "Llama-3.2-1B-Instruct-q4f16_1-MLC",
  "Llama-3.2-1B-Instruct-q4f32_1-MLC",
];

/** Where static/webllm/ is served. */
export const MODEL_LIB_PATH = "/webllm/";

/**
 * Where WebLLM gets one of our models, without loading WebLLM to ask: the
 * page checks and clears its cache (utils/ai/modelDownload.js), and
 * `node scripts/webllm-libs.mjs --check` fails if WebLLM's records differ.
 * `model_lib` only names the file; its folder depends on the WebLLM version.
 *
 * @param {string} id one of LOCAL_MODEL_IDS
 */
export const localModelRecord = (id) => ({
  model: `https://huggingface.co/mlc-ai/${id}`,
  model_lib: `${MODEL_LIB_PATH}${id.replace(/-MLC$/, "")}_cs1k-webgpu.wasm`,
});

/**
 * WebLLM's prebuilt config with our models' libraries on `origin`. An
 * absolute URL, so WebLLM keeps the file in Cache Storage next to the
 * weights (a relative one is fetched anew on every load, and on localhost it
 * never caches, which suits development). Other models are left as they are.
 *
 * @param {{ model_list: Array<{ model_id: string, model_lib: string }> }} prebuilt
 *   WebLLM's `prebuiltAppConfig`
 * @param {string} prefix WebLLM's `modelLibURLPrefix`
 * @param {string} origin this site's, e.g. `self.location.origin`
 */
export function selfHostedAppConfig(prebuilt, prefix, origin) {
  return {
    ...prebuilt,
    model_list: prebuilt.model_list.map((record) =>
      LOCAL_MODEL_IDS.includes(record.model_id) &&
      record.model_lib.startsWith(prefix)
        ? {
            ...record,
            model_lib: new URL(
              MODEL_LIB_PATH + record.model_lib.slice(prefix.length),
              origin,
            ).href,
          }
        : record,
    ),
  };
}
