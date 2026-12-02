// Transcribes voice messages off the main thread, on the CPU, with Whisper
// base through transformers.js (utils/transcribe/voiceTranscripts.ts has
// why this model). The page decodes the audio (it needs an AudioContext,
// which workers lack) and sends 16 kHz mono samples; nothing leaves the
// device but the request for the model's files.
import {
  Tensor,
  env,
  pipeline,
  type AutomaticSpeechRecognitionPipeline,
} from "@huggingface/transformers";
import { pickLanguage, SAMPLE_RATE } from "~/utils/transcribe/language";

const MODEL = "onnx-community/whisper-base";
/** One window of Whisper's: shorter audio needs no chunking. */
const WINDOW = 30 * SAMPLE_RATE;

// Weights only from Hugging Face (and the browser's cache after that).
env.allowLocalModels = false;
// ONNX Runtime's wasm from this site, as bundled next to this worker,
// rather than from transformers.js' default CDN. Older Safari is pointed at
// a different build by transformers.js; that one stays as it chose.
const onnxWasm = (env.backends.onnx as any)?.wasm;
if (String(onnxWasm?.wasmPaths?.wasm ?? "").includes(".asyncify.")) {
  onnxWasm.wasmPaths = undefined;
}

let loading: Promise<AutomaticSpeechRecognitionPipeline> | null = null;

function load() {
  loading ??= pipeline("automatic-speech-recognition", MODEL, {
    // q8 both halves: 77 MB, and about twice as fast on a CPU as fp32,
    // for a transcript that read nearly the same in our tests.
    dtype: { encoder_model: "q8", decoder_model_merged: "q8" },
    device: "wasm",
    progress_callback: (info: any) => {
      if (info.status === "progress_total") {
        self.postMessage({
          type: "download",
          loaded: info.loaded,
          total: info.total,
        });
      }
    },
  }) as Promise<AutomaticSpeechRecognitionPipeline>;
  loading.catch(() => (loading = null));
  return loading;
}

/**
 * Whisper in transformers.js does not detect the language on its own; it
 * assumes English. So the first window is encoded once and the decoder asked
 * for one token, the language; the same encoding then serves the transcript
 * of a message that fits one window.
 */
async function transcribe(
  audio: Float32Array,
  language: string | null,
): Promise<{ text: string; language: string }> {
  const pipe = await load();
  const { model, processor, tokenizer } = pipe as any;
  const config = model.generation_config;

  const inputs = await processor(audio.subarray(0, WINDOW));
  const first = await model({
    ...inputs,
    decoder_input_ids: new Tensor(
      "int64",
      [BigInt(config.decoder_start_token_id)],
      [1, 1],
    ),
  });
  const spoken =
    language || pickLanguage(first.logits.data, config.lang_to_id) || "en";

  let text: string;
  if (audio.length <= WINDOW) {
    const ids = await model.generate({
      ...inputs,
      encoder_outputs: first.encoder_outputs,
      language: spoken,
      task: "transcribe",
      max_new_tokens: 440,
    });
    text = tokenizer.batch_decode(ids, { skip_special_tokens: true })[0];
  } else {
    const output: any = await pipe(audio, {
      language: spoken,
      task: "transcribe",
      chunk_length_s: 30,
      stride_length_s: 5,
    });
    text = Array.isArray(output) ? output[0]?.text : output.text;
  }
  return { text: String(text || "").trim(), language: spoken };
}

self.onmessage = async ({ data }: MessageEvent) => {
  if (data.type === "load") {
    try {
      await load();
      self.postMessage({ type: "ready" });
    } catch (error: any) {
      self.postMessage({
        type: "error",
        message: String(error?.message ?? error),
      });
    }
    return;
  }
  if (data.type === "transcribe") {
    try {
      const result = await transcribe(data.audio, data.language ?? null);
      self.postMessage({ type: "result", id: data.id, ...result });
    } catch (error: any) {
      self.postMessage({
        type: "error",
        id: data.id,
        message: String(error?.message ?? error),
      });
    }
  }
};
