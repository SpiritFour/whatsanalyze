// Transcribes voice messages off the main thread with Whisper through
// transformers.js (utils/transcribe/voiceTranscripts.ts has why this model,
// models.js which files run where). The page decodes the audio (it needs an
// AudioContext, which workers lack) and sends 16 kHz mono samples; nothing
// leaves the device but the request for the model's files.
import {
  Tensor,
  env,
  pipeline,
  type AutomaticSpeechRecognitionPipeline,
} from "@huggingface/transformers";
import { pickLanguage, SAMPLE_RATE } from "~/utils/transcribe/language";
import { voicePlan, type VoicePlan } from "~/utils/transcribe/models";

/** One window of Whisper's: shorter audio needs no chunking. */
const WINDOW = 30 * SAMPLE_RATE;

// Weights only from Hugging Face (and the browser's cache after that).
env.allowLocalModels = false;
// ONNX Runtime's wasm from this site, as bundled next to this worker,
// rather than from transformers.js' default CDN. That build also runs the
// encoder on WebGPU. Older Safari is pointed at a different build by
// transformers.js; that one stays as it chose.
const onnxWasm = (env.backends.onnx as any)?.wasm;
if (String(onnxWasm?.wasmPaths?.wasm ?? "").includes(".asyncify.")) {
  onnxWasm.wasmPaths = undefined;
}

/** The model in memory, or on its way, by its files. */
let current: {
  files: string;
  ready: Promise<AutomaticSpeechRecognitionPipeline>;
} | null = null;

const onProgress = (info: any) => {
  if (info.status === "progress_total") {
    self.postMessage({
      type: "download",
      loaded: info.loaded,
      total: info.total,
    });
  }
};

/**
 * The model as planned by the page (models.js). A plan that fails here is
 * not retried in this worker: transformers.js queues every session it makes
 * after the one before, so after a failed one each next one fails too. The
 * page starts a new worker instead (on the CPU, if the GPU failed).
 */
function load(plan: VoicePlan): Promise<AutomaticSpeechRecognitionPipeline> {
  if (current?.files === plan.files) return current.ready;
  const previous = current;
  const ready = (async () => {
    // Another model than the one in memory: let that go first.
    await previous?.ready.then((pipe) => pipe.dispose()).catch(() => {});
    return (await pipeline("automatic-speech-recognition", plan.repo, {
      ...(plan.options as any),
      progress_callback: onProgress,
    })) as AutomaticSpeechRecognitionPipeline;
  })();
  const loading = { files: plan.files, ready };
  current = loading;
  ready.catch(() => {
    if (current === loading) current = null;
  });
  return ready;
}

/**
 * Whisper in transformers.js does not detect the language on its own; it
 * assumes English. So the first window is encoded once and the decoder asked
 * for one token, the language; the same encoding then serves the transcript
 * of a message that fits one window.
 */
async function transcribe(
  pipe: AutomaticSpeechRecognitionPipeline,
  audio: Float32Array,
  language: string | null,
): Promise<{ text: string; language: string }> {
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
      const plan = data.plan ?? voicePlan("base", "wasm");
      await load(plan);
      self.postMessage({ type: "ready", plan });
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
      if (!current) throw new Error("model_not_loaded");
      const result = await transcribe(
        await current.ready,
        data.audio,
        data.language ?? null,
      );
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
