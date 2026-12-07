import { ref } from "vue";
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

/**
 * Voice messages written out, for the chat PDF (Pro).
 *
 * The model is Whisper base (OpenAI's, MIT), quantised to 8 bit and run on
 * the CPU through transformers.js in a worker (voice.worker.ts): a 77 MB
 * download once, then cached by the browser. It speaks English, Spanish,
 * German and ~95 other languages, and is the smallest Whisper that writes
 * Spanish and German well enough to read; Whisper small was about twice as
 * slow for a modest gain, tiny noticeably worse. No GPU needed, so it runs
 * wherever the PDF does. A voice message of a minute takes a few seconds on
 * a laptop, more on a phone; a chat with hundreds of them takes minutes,
 * which is why it says how far it is and about how long is left.
 *
 * Nothing is uploaded: the audio is decoded on the page and transcribed in
 * the worker. The transcripts are kept for the tab (sessionStorage, by chat),
 * so the preview, a second download and the trip through checkout reuse them.
 */

export const TRANSCRIPTION_DOWNLOAD_MB = 77;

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

const SESSION_KEY = "whatsanalyze_voice_transcripts";

type Store = Record<string, Record<string, string>>;

function readStore(): Store {
  try {
    const value = JSON.parse(sessionStorage.getItem(SESSION_KEY) || "{}");
    return value && typeof value === "object" && !Array.isArray(value)
      ? value
      : {};
  } catch {
    return {};
  }
}

/** Transcripts by chat fingerprint, then by voice file name. Reactive. */
const store = ref<Store | null>(null);

function loaded(): Store {
  if (store.value === null) {
    store.value = typeof window === "undefined" ? {} : readStore();
  }
  return store.value;
}

/** The transcripts of this chat, by voice file name. */
export function transcriptsFor(fingerprint: string): Record<string, string> {
  const transcripts = loaded();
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

function saveTranscript(fingerprint: string, fileName: string, text: string) {
  const all = loaded();
  store.value = {
    ...all,
    [fingerprint]: { ...(all[fingerprint] ?? {}), [fileName]: text },
  };
  try {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(store.value));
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

const DOWNLOADED_KEY = "whatsanalyze_voice_model";
const MODEL_VERSION = "whisper-base-q8";

/** Has the model been downloaded into this browser before? */
export function isTranscriptionModelDownloaded(): boolean {
  try {
    return localStorage.getItem(DOWNLOADED_KEY) === MODEL_VERSION;
  } catch {
    return false;
  }
}

function markDownloaded() {
  try {
    localStorage.setItem(DOWNLOADED_KEY, MODEL_VERSION);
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
 * Transcribes the voice messages that have no transcript yet, one at a
 * time, saving each as it comes. `language` is a Whisper code ("de") or
 * null to let the model tell per message. Rejects with "stopped" when
 * stopTranscribing() is called; a message that cannot be decoded or
 * transcribed is counted as failed and skipped.
 */
export async function transcribeVoiceNotes({
  notes,
  attachments,
  fingerprint,
  language = null,
  onProgress,
}: {
  notes: VoiceNote[];
  attachments: AttachmentSource[];
  fingerprint: string;
  language?: string | null;
  onProgress?: (_progress: TranscriptionProgress) => void;
}): Promise<TranscriptionResult> {
  const done = transcriptsFor(fingerprint);
  const todo = notes.filter((note) => !getVoiceTranscript(done, note.fileName));
  const result: TranscriptionResult = { transcribed: 0, failed: 0 };
  if (!todo.length) return result;
  if (stopRun) throw new Error("transcription_already_running");

  const stopped = new Promise<never>((_, reject) => (stopRun = reject));
  stopped.catch(() => {});
  const race = <T>(promise: Promise<T>) => Promise.race([promise, stopped]);

  try {
    onProgress?.({ phase: "download", percent: 0 });
    onDownload = (percent) => onProgress?.({ phase: "download", percent });
    await race(ask("load", { type: "load" }));
    onDownload = null;
    markDownloaded();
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
        const id = nextId++;
        const { text } = await race(
          ask<{ text: string }>(
            id,
            { type: "transcribe", id, audio, language },
            [audio.buffer],
          ),
        );
        const transcript = text.trim();
        if (transcript) {
          saveTranscript(fingerprint, note.fileName, transcript);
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
