import {
  META_HTML,
  META_JSON_REQUIRED,
  NO_CHAT_CHOSEN,
  SIGNAL_FILE,
  TELEGRAM_FILE,
  TELEGRAM_HTML,
  TELEGRAM_JSON_REQUIRED,
  UNSUPPORTED_FILE_TYPE,
} from "~/utils/messengers/names";
import {
  hasChatEnding,
  sniffFileKind,
  withRecognizedName,
  renamedAsZip,
} from "~/utils/fileKind";
import { chooseChat } from "~/composables/useChatChooser";

// The importers, JSZip and moment load once a chat is dropped, not with the
// page. A failed download rejects the parse, which the caller reports.
const importer = () => import("~/utils/messengers");
const zipReader = () => import("~/utils/zipChatText");

export interface ChatMessage {
  date: Date;
  author: string;
  message: string;
  attachment?: {
    fileName: string;
  };
  additionalAttachments?: { fileName: string; label?: string }[];
  /**
   * Whether the export has this time to the second. Unknown (undefined) for
   * a chat saved before the importers said so.
   */
  hasSeconds?: boolean;
  /** Position in the export, so grouping can be undone. */
  absolute_id?: number;
}

export interface ParticipantInactivity {
  name: string;
  messageCount: number;
  lastMessage: {
    date: Date;
    message: string;
  };
  timeSinceLastMs: number;
  timeSinceLastFormatted: string;
  avgResponseTimeMs: number;
  avgResponseTimeFormatted: string;
  conversationStartersCount: number;
  conversationStartersPct: number;
}

export interface InactivityGap {
  durationMs: number;
  durationFormatted: string;
  startDate: Date;
  endDate: Date;
  brokenBy: string;
  messageBefore: string;
  messageAfter: string;
}

export interface ChatInactivityAnalysis {
  lastMessage: {
    author: string;
    date: Date;
    message: string;
  };
  timeSinceLastMs: number;
  timeSinceLastFormatted: string;
  inactivityStatus: "active" | "dormant" | "inactive" | "ghosted";
  inactivityStatusLabel: string;
  inactivityStatusBadge: string;
  inactivityColor: string;
  participants: ParticipantInactivity[];
  longestGaps: InactivityGap[];
  conversationInitiations: {
    total: number;
    breakdown: Array<{ author: string; count: number; percentage: number }>;
  };
  totalMessages: number;
  dateRange: {
    start: Date;
    end: Date;
    totalDays: number;
  };
  parseDurationMs: number;
}

export interface ChatAttachment {
  name: string;
  // The JSZip entry itself, so media is only decompressed once it is rendered.
  zipEntry?: { async: (_format: "uint8array") => Promise<Uint8Array> };
  // Set instead of `zipEntry` when a plain list of files was uploaded.
  decompressedData?: Uint8Array;
}

export interface SharedChatState {
  messages: ChatMessage[];
  attachments: ChatAttachment[];
  sourceName?: string;
  source?: ChatSource;
  messenger?: Messenger;
  /** The sample chat, which is never saved on the device. */
  sample?: boolean;
}

export const useSharedChat = () => {
  return useState<SharedChatState | null>("shared_chat_data", () => null);
};

export {
  analyzeInactivity,
  formatDuration,
  formatTimeAgo,
} from "~/utils/inactivity";
export { analyzeMessages } from "~/utils/messageCounter";
export { analyzeWords } from "~/utils/wordCounter";
export { analyzeHeatmap } from "~/utils/chatHeatmap";

export interface ParsedChat {
  messages: ChatMessage[];
  attachments: ChatAttachment[];
  durationMs: number;
  /** Identifies the uploaded file for the court evidence PDF. */
  source?: ChatSource;
  /** The app the export came from. */
  messenger?: Messenger;
  /**
   * The chat's name, where the export says it (Signal does; a WhatsApp
   * export is named by its file).
   */
  sourceName?: string;
}

export type Messenger =
  | "whatsapp"
  | "signal"
  | "telegram"
  | "facebook-messenger"
  | "instagram"
  | "line"
  | "kakaotalk";
export { TELEGRAM_JSON_REQUIRED, META_JSON_REQUIRED };

export { NO_CHAT_CHOSEN };

export interface ChatSource {
  name: string;
  size: number;
  sha256: string | null;
}

/** Hashed in one go up to here; anything bigger piece by piece. */
const WHOLE_HASH_LIMIT = 64 * 1024 * 1024;

async function sha256Of(file: File): Promise<string> {
  if (file.size <= WHOLE_HASH_LIMIT) {
    const { sha256Hex } = await import("~/utils/courtEvidence");
    return sha256Hex(new Uint8Array(await file.arrayBuffer()));
  }
  const { sha256 } = await import("@noble/hashes/sha2.js");
  const hash = sha256.create();
  const chunks = file.stream().getReader();
  for (;;) {
    const { value, done } = await chunks.read();
    if (done) break;
    hash.update(value);
  }
  return Array.from(hash.digest(), (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

/**
 * SHA-256 over the bytes the user handed us, so the court evidence PDF can
 * state a fingerprint the recipient reproduces with `shasum -a 256`.
 */
async function fingerprint(file: File): Promise<ChatSource> {
  const source = { name: file.name, size: file.size };
  try {
    return { ...source, sha256: await sha256Of(file) };
  } catch (err) {
    // Losing the fingerprint only costs the court PDF its strongest hash;
    // it must never stop someone from analysing their chat.
    console.warn("Could not fingerprint the uploaded file:", err);
    return { ...source, sha256: null };
  }
}

/** The part of JSZip's entry the importer and the attachments use. */
interface ZipEntry {
  name: string;
  dir: boolean;
  async: (_format: string) => Promise<any>;
}

/**
 * A zip as the importer reads it (JSZip's `files` and `file`), each entry read
 * from the file only when asked for: an export with its media runs to
 * gigabytes, more than a phone can hold. JSZip, which needs the whole archive
 * in memory, only opens what our own reader can't.
 */
async function openZip(file: File) {
  const { openZipEntries } = await zipReader();
  const entries = await openZipEntries(file).catch(() => null);
  if (entries) {
    const files: Record<string, ZipEntry> = Object.fromEntries(
      entries.map(({ name, read, text }) => [
        name,
        {
          name,
          dir: name.endsWith("/"),
          async: (format: string) => (format === "string" ? text() : read()),
        },
      ]),
    );
    return { files, file: (name: string) => files[name] };
  }
  // An empty or unreadable file blows up deep inside JSZip with "Can't read
  // the data of 'the loaded zip file'" — fail with something sayable instead.
  if (!file.size) throw new Error("empty_zip");
  const { default: JSZip } = await import("jszip");
  return JSZip.loadAsync(await file.arrayBuffer());
}

/**
 * The shape the importer (utils/messengers) returns. Everything about what a
 * chat is lives there, in plain JS, so tests/importers runs the same code.
 */
interface Imported {
  messages: ChatMessage[];
  messenger: Messenger;
  title?: string;
}

/** The importer's chat as a ParsedChat's fields. */
const fromImport = (imported: Imported) => ({
  messages: imported.messages,
  messenger: imported.messenger,
  ...(imported.title ? { sourceName: imported.title } : {}),
});

/** Asks which chat to open when an export holds several (Signal's). */
const importOptions = { chooseChat };

/**
 * Is this upload Signal's export: its main.jsonl, or the folder zipped up?
 * Read from the zip's directory alone, so a gigabyte of media costs nothing.
 */
export async function isSignalUpload(file: File): Promise<boolean> {
  if (SIGNAL_FILE.test(file.name) || /\.jsonl$/i.test(file.name)) return true;
  if (!isZipFile(file)) return false;
  try {
    const names = await (await zipReader()).listZipEntryNames(file);
    return Boolean(names?.some((name) => SIGNAL_FILE.test(name)));
  } catch {
    return false;
  }
}

/** Wrapped selects conversations on the page before sending them to its worker. */
export async function isStructuredChatUpload(file: File): Promise<boolean> {
  if (
    /\.jsonl?$/i.test(file.name) ||
    META_HTML.test(file.name) ||
    TELEGRAM_HTML.test(file.name)
  )
    return true;
  if (!isZipFile(file)) return false;
  try {
    const names = await (await zipReader()).listZipEntryNames(file);
    const { mightBeMetaArchive } = await importer();
    return Boolean(
      names &&
      (mightBeMetaArchive(names) ||
        names.some(
          (name) =>
            SIGNAL_FILE.test(name) ||
            TELEGRAM_FILE.test(name) ||
            TELEGRAM_HTML.test(name),
        )),
    );
  } catch {
    return false;
  }
}

/** Is this a zip, by either of the two things a browser will tell us? */
export const isZipFile = (file: File): boolean =>
  /^application\/(?:x-)?zip(?:-compressed)?$/.test(file.type) ||
  file.name.toLowerCase().endsWith(".zip");

/**
 * Parse a chat export: the raw text, a .txt file, or the .zip WhatsApp
 * produces when the export includes media.
 *
 * This is the only chat parser on the site. The homepage dropzone, the PWA
 * share target and every /tools page go through it, so a zip that opens on one
 * of them opens on all of them.
 */
export async function parseChatFile(
  fileOrText: File | string,
): Promise<ParsedChat> {
  const startTime = performance.now();
  const done = (
    messages: ChatMessage[],
    attachments: ChatAttachment[] = [],
    source?: ChatSource,
  ) => ({
    messages,
    attachments,
    source,
    durationMs: Math.round(performance.now() - startTime),
  });

  const { importChatText, importZip } = await importer();
  if (typeof fileOrText === "string") {
    const imported = await importChatText(fileOrText, importOptions);
    return { ...done(imported.messages), ...fromImport(imported) };
  }

  // Android often hands over an export without its name's ending or a type.
  fileOrText = await withRecognizedName(fileOrText);
  if (!isZipFile(fileOrText)) {
    if (META_HTML.test(fileOrText.name)) throw new Error(META_JSON_REQUIRED);
    // A picture, voice note or PDF read as text finds no messages; say what
    // it is. Only a file without a chat's name ending is looked into.
    if (
      !hasChatEnding(fileOrText.name) &&
      (await sniffFileKind(fileOrText)) === "binary"
    ) {
      throw new Error(UNSUPPORTED_FILE_TYPE);
    }
    const text = await fileOrText.text();
    // A zip saved under a text name (".txt"): its first bytes say so, read
    // from the text already in hand. Opened as the zip it is.
    if (
      text.startsWith("PK\u0003\u0004") ||
      text.startsWith("PK\u0005\u0006")
    ) {
      return parseChatFile(renamedAsZip(fileOrText));
    }
    const imported = await importChatText(text, {
      ...importOptions,
      sourcePath: fileOrText.webkitRelativePath || fileOrText.name,
    });
    return {
      ...done(imported.messages, [], await fingerprint(fileOrText)),
      ...fromImport(imported),
    };
  }

  const imported = await importZip(await openZip(fileOrText), importOptions);
  const prefix =
    imported.messenger === "telegram"
      ? imported.chatFile.lastIndexOf("/") + 1
      : 0;
  const attachments: ChatAttachment[] = imported.media.map(
    (file: ZipEntry) => ({
      name:
        imported.selectedMedia?.find(({ file: media }) => media.entry === file)
          ?.name ?? file.name.slice(prefix),
      zipEntry: file,
    }),
  );

  return {
    ...done(imported.messages, attachments, await fingerprint(fileOrText)),
    ...fromImport(imported),
  };
}

/**
 * Parse a set of loose files, which is how the PWA share target and a
 * multi-file drop arrive: one chat export plus its media, already inflated by
 * the browser rather than packed in an archive.
 */
export async function parseSharedFiles(
  fileList: FileList | File[],
): Promise<ParsedChat> {
  const startTime = performance.now();
  // Android can share the chat file without its ".txt": named by its content,
  // importFiles finds it among the media. Pictures and named files stay as they are.
  const files = await Promise.all(
    Array.from(fileList).map((file) => withRecognizedName(file)),
  );

  if (files.length === 1) return parseChatFile(files[0]);
  const { importFiles } = await importer();
  const imported = await importFiles(files, importOptions);
  const chatFile = imported.chatFile as File;
  const archivePath = chatFile.webkitRelativePath || chatFile.name;
  const prefix =
    imported.messenger === "telegram" ? archivePath.lastIndexOf("/") + 1 : 0;

  // Loose attachments are already decompressed by the browser.
  const attachments: ChatAttachment[] = await Promise.all(
    (imported.media as File[]).map(async (file) => ({
      name:
        imported.selectedMedia?.find(({ file: media }) => media === file)
          ?.name ?? (file.webkitRelativePath || file.name).slice(prefix),
      decompressedData: new Uint8Array(await file.arrayBuffer()),
    })),
  );

  return {
    ...fromImport(imported),
    attachments,
    // A single part's hash cannot verify a conversation assembled from shards.
    source:
      "shardCount" in imported && imported.shardCount > 1
        ? undefined
        : await fingerprint(chatFile),
    durationMs: Math.round(performance.now() - startTime),
  };
}
