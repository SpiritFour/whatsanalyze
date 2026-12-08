/**
 * The speech models the voice messages can be written out with, and how each
 * is run: which files, on which device, and how big the download is. Shared
 * by the page (which shows the size before anything is fetched) and the
 * worker (which loads it). voiceTranscripts.ts has why Whisper.
 */

/**
 * Whisper base is the default: small enough for a phone. Whisper small is the
 * opt-in "more accurate" choice, with about half the word errors (FLEURS: fr
 * 28.5 → 15.0, de 17.9 → 10.2, it 17.9 → 9.8) for three times the download.
 * Each has its own version, which the transcripts are kept by, so the two
 * models' results never mix.
 *
 * Sizes are the ONNX files on Hugging Face, in MB: the encoder in the dtype
 * each device runs it in, and the decoder (8 bit everywhere).
 */
export const VOICE_MODELS = {
  base: {
    repo: "onnx-community/whisper-base",
    version: "whisper-base-q8",
    encoder: { q8: 23.2, q4: 18.8 },
    decoder: 53.7,
  },
  small: {
    repo: "onnx-community/whisper-small",
    version: "whisper-small-q8",
    encoder: { q8: 92.3, q4: 66.2 },
    decoder: 156.8,
  },
};

/** @typedef {keyof typeof VOICE_MODELS} VoiceModel */
/** @typedef {"webgpu" | "wasm"} VoiceDevice */

/** @type {VoiceModel} */
export const DEFAULT_VOICE_MODEL = "base";

/** @param {unknown} model @returns {VoiceModel} */
export function voiceModelOrDefault(model) {
  return Object.hasOwn(VOICE_MODELS, String(model))
    ? /** @type {VoiceModel} */ (model)
    : DEFAULT_VOICE_MODEL;
}

/**
 * How a model is loaded on a device: transformers.js' per-module device and
 * dtype, the version its transcripts are kept by, the files' version (for
 * the "downloaded" note) and the size of the download.
 *
 * The encoder is the heavy, fixed part: Whisper pads every clip to 30 s.
 * On a GPU it runs with 4-bit weights (MatMulNBits, which WebGPU computes
 * directly; 8-bit weights have no WebGPU kernel and were barely faster than
 * the CPU). That was as fast as half or full floats, a smaller download than
 * the CPU's 8 bit, and as accurate on FLEURS (see the PR that added it).
 * The decoder stays 8 bit on the CPU: on a GPU it saved a little time for
 * twice the download.
 *
 * @param {VoiceModel} model
 * @param {VoiceDevice} device
 */
export function voicePlan(model, device) {
  const name = voiceModelOrDefault(model);
  const spec = VOICE_MODELS[name];
  const gpu = device === "webgpu";
  const encoder = gpu ? "q4" : "q8";
  return {
    model: name,
    device: gpu ? "webgpu" : "wasm",
    repo: spec.repo,
    version: spec.version,
    files: gpu ? `${spec.version}+webgpu-q4` : spec.version,
    options: {
      device: {
        encoder_model: gpu ? "webgpu" : "wasm",
        decoder_model_merged: "wasm",
      },
      dtype: { encoder_model: encoder, decoder_model_merged: "q8" },
    },
    megabytes: Math.round(spec.encoder[encoder] + spec.decoder),
  };
}

/** @typedef {ReturnType<typeof voicePlan>} VoicePlan */

/**
 * The device the encoder can run on here: a GPU through WebGPU, else the
 * CPU. A software adapter (no real GPU, as in a VM) would be slower than the
 * CPU path, so it counts as none.
 *
 * @returns {Promise<VoiceDevice>}
 */
export async function detectVoiceDevice(gpu = globalThis.navigator?.gpu) {
  try {
    const adapter = await gpu?.requestAdapter?.({
      powerPreference: "high-performance",
    });
    if (!adapter) return "wasm";
    if (adapter.isFallbackAdapter || adapter.info?.isFallbackAdapter)
      return "wasm";
    return "webgpu";
  } catch {
    return "wasm";
  }
}

/**
 * About how many seconds of work a second of audio takes, by model and
 * device, as measured on a laptop (M1 Pro, Chrome, one CPU thread) for the
 * PR that added WebGPU: base 0.45 on the CPU and 0.13–0.17 with WebGPU,
 * small 1.7 and 0.43–0.46. Phones are slower; the progress says so.
 *
 * @param {VoiceModel} model
 * @param {VoiceDevice} device
 */
export function workPerAudioSecond(model, device) {
  const gpu = device === "webgpu";
  if (voiceModelOrDefault(model) === "small") return gpu ? 0.45 : 1.7;
  return gpu ? 0.15 : 0.5;
}
