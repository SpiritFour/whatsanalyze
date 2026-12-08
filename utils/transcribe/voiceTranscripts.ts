import { ref, toRaw, type Ref } from "vue";
import { getAttachmentBytes } from "~/utils/attachments";
import type { AttachmentSource } from "~/utils/attachments";
import { messageAttachments } from "~/utils/messageAttachments";
import { findsAttachment } from "~/utils/messengers";
import { isVoiceAttachment, voiceDuration } from "~/utils/pdf/voiceNote";
import {
  SAMPLE_RATE,
  downmix,
  remainingSeconds,
  resample,
} from "~/utils/transcribe/language";
import {
  DEFAULT_VOICE_MODEL,
  detectVoiceDevice,
  voiceModelOrDefault,
  voicePlan,
  type VoiceDevice,
  type VoiceModel,
  type VoicePlan,
} from "~/utils/transcribe/models";

/**
 * Voice messages written out, for the chat PDF (Pro).
 *
 * The model is Whisper base (OpenAI's, MIT) through transformers.js in a
 * worker (voice.worker.ts): 77 MB once (73 MB where a GPU runs part of it),
 * then cached by the browser.
 * It speaks English, Spanish, German and ~95 other languages, and is the
 * smallest Whisper that writes Spanish and German well enough to read; tiny
 * was noticeably worse. Whisper small, three times the download and slower,
 * makes about half the mistakes: it is the opt-in "more accurate" choice,
 * suggested for French, where base is weakest. models.js has both, and how
 * each runs: the encoder on the GPU through WebGPU where there is one (about
 * three times as fast), else everything on the CPU, so it runs wherever the
 * PDF does. A chat with hundreds of voice messages still takes minutes,
 * which is why it says how far it is and about how long is left.
 *
 * Nothing is uploaded: the audio is decoded on the page and transcribed in
 * the worker. The transcripts are kept for the tab (sessionStorage, by
 * model, then chat), so the preview, a second download and the trip through
 * checkout reuse them.
 */

/** Whisper base on the CPU: what the landing pages promise. */
export const TRANSCRIPTION_DOWNLOAD_MB = voicePlan("base", "wasm").megabytes;

// ----- which model, on which device -----------------------------------------

const CHOICE_KEY = "whatsanalyze_voice_model_choice";

// Made on first use, not at import: the page is prerendered without storage.
// Making it is no change a computed reading it would have to react to.
let chosen: Ref<VoiceModel> | null = null;

function chosenModel(): Ref<VoiceModel> {
  if (!chosen) {
    let kept: string | null = null;
    try {
      if (typeof window !== "undefined")
        kept = localStorage.getItem(CHOICE_KEY);
    } catch {
      // without storage, the default
    }
    chosen = ref(voiceModelOrDefault(kept ?? DEFAULT_VOICE_MODEL));
  }
  return chosen;
}

/** The model chosen in this browser (kept): base until "more accurate". */
export function voiceModel(): VoiceModel {
  return chosenModel().value;
}

export function chooseVoiceModel(model: string) {
  const choice = voiceModelOrDefault(model);
  chosenModel().value = choice;
  try {
    localStorage.setItem(CHOICE_KEY, choice);
  } catch {
    // chosen for this page only
  }
}

let device: Promise<VoiceDevice> | null = null;
/** WebGPU failed on this page once: the CPU from then on. */
let gpuFailed = false;

/**
 * How a model will run here: on the GPU where WebGPU has an adapter, else
 * on the CPU. Asked once a page. If the GPU fails after all, the run goes
 * on on the CPU (transcribeVoiceNotes), and so does every run after it.
 */
export async function voicePlanHere(
  model: VoiceModel = voiceModel(),
): Promise<VoicePlan> {
  device ??= detectVoiceDevice();
  const here = await device;
  return voicePlan(model, gpuFailed ? "wasm" : here);
}

export type TranscriptionProgress =
  | { phase: "download"; percent: number }
  | {
      phase: "transcribe";
      done: number;
      total: number;
      percent: number;
      /** About how many seconds are left; null until there is a pace. */
      secondsLeft: number | null;
    };

export interface TranscriptionResult {
  transcribed: number;
  failed: number;
}

/** A voice message the export has the file of. */
export interface VoiceNote {
  fileName: string;
}

// ----- which voice messages there are ---------------------------------------

const hasFile = (fileName: string, attachments: AttachmentSource[]) =>
  attachments.some(
    (file) =>
      findsAttachment(fileName, [file.name]) &&
      (file.zipEntry || file.decompressedData),
  );

function voiceFileNames(messages: any[]): Set<string> {
  const names = new Set<string>();
  for (const message of messages) {
    for (const file of messageAttachments(message)) {
      if (isVoiceAttachment(file.fileName, file.label ?? message.message))
        names.add(file.fileName);
    }
  }
  return names;
}

/** How many voice messages the chat has, with their audio or without. */
export function countVoiceMessages(messages: any[]): number {
  return voiceFileNames(messages).size;
}

/** The chat's voice messages whose audio is in the upload, once each. */
export function voiceNotesIn(
  messages: any[],
  attachments: AttachmentSource[],
): VoiceNote[] {
  return Array.from(voiceFileNames(messages))
    .filter((fileName) => hasFile(fileName, attachments))
    .map((fileName) => ({ fileName }));
}

// ----- the transcripts, kept for the tab ------------------------------------

/**
 * One store per model, so a transcript by one is never taken for the
 * other's. Base keeps the key it had before there was a choice.
 */
const SESSION_KEYS: Record<VoiceModel, string> = {
  base: "whatsanalyze_voice_transcripts",
  small: "whatsanalyze_voice_transcripts_whisper-small-q8",
};

type Store = Record<string, Record<string, string>>;

function readStore(model: VoiceModel): Store {
  try {
    const value = JSON.parse(
      sessionStorage.getItem(SESSION_KEYS[model]) || "{}",
    );
    return value && typeof value === "object" && !Array.isArray(value)
      ? value
      : {};
  } catch {
    return {};
  }
}

/** By model, made on first use: transcripts by chat, then voice file name. */
const stores = new Map<VoiceModel, Ref<Store>>();

function storeOf(model: VoiceModel): Ref<Store> {
  let store = stores.get(model);
  if (!store) {
    store = ref(typeof window === "undefined" ? {} : readStore(model));
    stores.set(model, store);
  }
  return store;
}

/**
 * The transcripts of this chat, by voice file name: those of the chosen
 * model, unless another is named.
 */
export function transcriptsFor(
  fingerprint: string,
  model: VoiceModel = voiceModel(),
): Record<string, string> {
  const transcripts = storeOf(model).value;
  return Object.hasOwn(transcripts, fingerprint)
    ? (transcripts[fingerprint] ?? {})
    : {};
}

/** Ignore empty results cached by earlier versions and inherited properties. */
export function getVoiceTranscript(
  transcripts: Record<string, string>,
  fileName: string,
): string | undefined {
  const text = Object.hasOwn(transcripts, fileName)
    ? transcripts[fileName]
    : undefined;
  return typeof text === "string" ? text.trim() || undefined : undefined;
}

function saveTranscript(
  model: VoiceModel,
  fingerprint: string,
  fileName: string,
  text: string,
) {
  const store = storeOf(model);
  const all = store.value;
  const next = {
    ...all,
    [fingerprint]: { ...(all[fingerprint] ?? {}), [fileName]: text },
  };
  store.value = next;
  try {
    sessionStorage.setItem(SESSION_KEYS[model], JSON.stringify(next));
  } catch {
    // Full or private mode: they last as long as the page.
  }
}

// ----- asked for before checkout ---------------------------------------------

const INTENT_KEY = "whatsanalyze_voice_after_checkout";
/** As long as the PDF paywall's own note (useOneTimePurchase). */
const INTENT_MAX_AGE_MS = 2 * 60 * 60 * 1000;

/**
 * "Unlock with Pro" on the voice card: the visitor wants the voice messages
 * written out in the PDF they are about to pay for. Checkout is a full page
 * load, so it is written down for the tab, and read when the paid PDF is
 * made (PdfDownloadPopup.deliverPurchase).
 */
export function rememberVoiceIntent(fingerprint: string) {
  try {
    sessionStorage.setItem(
      INTENT_KEY,
      JSON.stringify({ fingerprint, at: Date.now() }),
    );
  } catch {
    // Without storage they are asked again once back.
  }
}

export function hasVoiceIntent(fingerprint: string): boolean {
  try {
    const note = JSON.parse(sessionStorage.getItem(INTENT_KEY) || "null");
    return (
      note?.fingerprint === fingerprint &&
      Date.now() - note.at < INTENT_MAX_AGE_MS
    );
  } catch {
    return false;
  }
}

export function clearVoiceIntent() {
  try {
    sessionStorage.removeItem(INTENT_KEY);
  } catch {
    // nothing kept, nothing to clear
  }
}

// ----- the model's download -------------------------------------------------

/**
 * The files downloaded into this browser, by their version (a plan's
 * `files`), separated by spaces. Before there was a choice it held only
 * "whisper-base-q8", which still means base on the CPU.
 */
const DOWNLOADED_KEY = "whatsanalyze_voice_model";

function downloadedFiles(): string[] {
  try {
    return (localStorage.getItem(DOWNLOADED_KEY) || "").split(" ");
  } catch {
    return [];
  }
}

/** Have these files (a plan's `files`) been downloaded here before? */
export function isTranscriptionModelDownloaded(
  files: string = voicePlan(DEFAULT_VOICE_MODEL, "wasm").files,
): boolean {
  return downloadedFiles().includes(files);
}

function markDownloaded(files: string) {
  if (isTranscriptionModelDownloaded(files)) return;
  try {
    const kept = downloadedFiles().filter(Boolean);
    localStorage.setItem(DOWNLOADED_KEY, [...kept, files].join(" "));
  } catch {
    // only means the next visit mentions the download again
  }
}

// ----- decoding --------------------------------------------------------------

/** The audio as 16 kHz mono samples, decoded by the browser. */
export async function decodeVoice(bytes: Uint8Array): Promise<Float32Array> {
  const Context =
    globalThis.OfflineAudioContext ??
    (globalThis as any).webkitOfflineAudioContext;
  if (!Context) throw new Error("no_audio_decoder");
  let context: OfflineAudioContext;
  try {
    // decodeAudioData resamples to the context's rate.
    context = new Context(1, 1, SAMPLE_RATE);
  } catch {
    context = new Context(1, 1, 44100);
  }
  const buffer = bytes.slice().buffer;
  const audio: AudioBuffer = await new Promise((resolve, reject) => {
    const promise = context.decodeAudioData(buffer, resolve, reject);
    promise?.then?.(resolve, reject);
  });
  const channels = Array.from({ length: audio.numberOfChannels }, (_, index) =>
    audio.getChannelData(index),
  );
  return resample(downmix(channels), audio.sampleRate);
}

// ----- the worker ------------------------------------------------------------

let worker: Worker | null = null;
let nextId = 0;
let stopRun: ((_error: Error) => void) | null = null;

interface Pending {
  resolve: (_value: any) => void;
  reject: (_error: Error) => void;
}
const pending = new Map<number | "load", Pending>();
let onDownload: ((_percent: number) => void) | null = null;

class VoiceWorkerFailure extends Error {}

function closeWorker(error: Error) {
  worker?.terminate();
  worker = null;
  for (const waiting of pending.values()) waiting.reject(error);
  pending.clear();
}

function startWorker(): Worker {
  if (worker) return worker;
  const active = new Worker(new URL("./voice.worker.ts", import.meta.url), {
    type: "module",
  });
  worker = active;
  active.onmessage = ({ data }) => {
    if (worker !== active) return;
    if (data.type === "download") {
      onDownload?.(data.total ? (data.loaded / data.total) * 100 : 0);
      return;
    }
    const key =
      data.type === "ready" || data.id === undefined ? "load" : data.id;
    const waiting = pending.get(key);
    if (!waiting) return;
    pending.delete(key);
    if (data.type === "error") waiting.reject(new Error(data.message));
    else waiting.resolve(data);
  };
  active.onerror = (event) => {
    event.preventDefault();
    if (worker === active) {
      closeWorker(new VoiceWorkerFailure(event.message || "worker_failed"));
    }
  };
  active.onmessageerror = () => {
    if (worker === active) {
      closeWorker(new VoiceWorkerFailure("worker_message_failed"));
    }
  };
  return active;
}

function ask<T>(key: number | "load", message: any, transfer: any[] = []) {
  const w = startWorker();
  return new Promise<T>((resolve, reject) => {
    pending.set(key, { resolve, reject });
    try {
      w.postMessage(message, transfer);
    } catch {
      closeWorker(new VoiceWorkerFailure("worker_message_failed"));
    }
  });
}

/** Stop a run: the worker goes, with the model's memory. */
export function stopTranscribing() {
  const error = new Error("stopped");
  closeWorker(error);
  stopRun?.(error);
}

export const isStopped = (error: unknown) =>
  (error as Error)?.message === "stopped";

/**
 * Transcribes the voice messages that have no transcript yet by the plan's
 * model, one at a time, saving each as it comes. `language` is a Whisper
 * code ("de") or null to let the model tell per message. If the GPU fails,
 * to start or on a message, the rest (that message included) is done on
 * the CPU, and `onPlan` hears of it. Rejects with "stopped" when
 * stopTranscribing() is called; a message that cannot be decoded or
 * transcribed is counted as failed and skipped.
 */
export async function transcribeVoiceNotes({
  notes,
  attachments,
  fingerprint,
  language = null,
  plan,
  onProgress,
  onPlan,
}: {
  notes: VoiceNote[];
  attachments: AttachmentSource[];
  fingerprint: string;
  language?: string | null;
  plan?: VoicePlan;
  onProgress?: (_progress: TranscriptionProgress) => void;
  onPlan?: (_plan: VoicePlan) => void;
}): Promise<TranscriptionResult> {
  plan ??= await voicePlanHere();
  const model = plan.model;
  const done = transcriptsFor(fingerprint, model);
  const todo = notes.filter((note) => !getVoiceTranscript(done, note.fileName));
  const result: TranscriptionResult = { transcribed: 0, failed: 0 };
  if (!todo.length) return result;
  if (stopRun) throw new Error("transcription_already_running");

  const stopped = new Promise<never>((_, reject) => (stopRun = reject));
  stopped.catch(() => {});
  const race = <T>(promise: Promise<T>) => Promise.race([promise, stopped]);

  try {
    let running = plan;
    let loaded = false;
    /** The model into the worker: its files are here then. */
    const load = async () => {
      onDownload = (percent) => onProgress?.({ phase: "download", percent });
      // toRaw: a plan out of a component's data is a proxy, which a worker
      // cannot be sent.
      await race(ask("load", { type: "load", plan: toRaw(running) }));
      onDownload = null;
      markDownloaded(running.files);
      loaded = true;
    };
    /**
     * After a failure, a new worker: transformers.js makes every session
     * and run in a worker wait on the one before, so once one has failed,
     * each after it fails too. On the CPU if it was the GPU that failed;
     * true then, as worth trying the same again.
     */
    const restart = (error: unknown) => {
      closeWorker(new VoiceWorkerFailure("restarted"));
      loaded = false;
      if (running.device === "wasm") return false;
      console.warn("WebGPU failed, going on on the CPU", error);
      gpuFailed = true;
      running = voicePlan(running.model, "wasm");
      onPlan?.(running);
      return true;
    };

    onProgress?.({ phase: "download", percent: 0 });
    try {
      await load();
    } catch (error) {
      if (isStopped(error) || !restart(error)) throw error;
      await load();
    }
    onProgress?.({ phase: "download", percent: 100 });

    // How long each is, for a percentage and a time left that go by the
    // audio rather than by the count: one long message is many short ones.
    const lengths: number[] = [];
    const bytesOf = async (note: VoiceNote) =>
      await getAttachmentBytes(note.fileName, attachments).catch(
        () => undefined,
      );
    for (const note of todo) {
      const bytes = await race(bytesOf(note));
      lengths.push((await race(voiceDuration(bytes, note.fileName))) || 10);
    }
    const totalAudio = lengths.reduce((sum, length) => sum + length, 0);

    let audioDone = 0;
    let workSeconds = 0;
    const report = (index: number) =>
      onProgress?.({
        phase: "transcribe",
        done: index,
        total: todo.length,
        percent: totalAudio ? (audioDone / totalAudio) * 100 : 0,
        secondsLeft: remainingSeconds(
          workSeconds,
          audioDone,
          totalAudio - audioDone,
        ),
      });
    report(0);

    for (const [index, note] of todo.entries()) {
      const started = performance.now();
      try {
        const bytes = await race(bytesOf(note));
        if (!bytes?.length) throw new Error("missing");
        const audio = await race(decodeVoice(bytes));
        let text: string | undefined;
        for (let attempt = 0; text === undefined; attempt++) {
          if (!loaded) {
            await load();
            report(index);
          }
          const id = nextId++;
          // A copy goes, so the audio is still here for a second try.
          const samples = audio.slice();
          try {
            ({ text } = await race(
              ask<{ text: string }>(
                id,
                { type: "transcribe", id, audio: samples, language },
                [samples.buffer],
              ),
            ));
          } catch (error) {
            if (isStopped(error)) throw error;
            if (!restart(error) || attempt > 0) throw error;
          }
        }
        const transcript = text.trim();
        if (transcript) {
          saveTranscript(model, fingerprint, note.fileName, transcript);
          result.transcribed++;
        } else {
          result.failed++;
        }
      } catch (error) {
        if (isStopped(error) || error instanceof VoiceWorkerFailure)
          throw error;
        console.error("Could not transcribe", note.fileName, error);
        result.failed++;
      }
      workSeconds += (performance.now() - started) / 1000;
      audioDone += lengths[index];
      report(index + 1);
    }
    return result;
  } finally {
    onDownload = null;
    stopRun = null;
  }
}
