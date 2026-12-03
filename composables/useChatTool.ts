import { parseString } from "whatsapp-chat-parser";
import JSZip from "jszip";
import { markSystemMessages } from "~/utils/systemMessages";
import { sha256Hex } from "~/utils/courtEvidence";
import { isSignalExport, parseSignalExport } from "~/utils/messengers/signal";
import { listZipEntryNames } from "~/utils/zipChatText";
import { chooseChat } from "~/composables/useChatChooser";
export interface ChatMessage {
  date: Date;
  author: string;
  message: string;
  attachment?: {
    fileName: string;
  };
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
  zipEntry?: JSZip.JSZipObject;
  // Set instead of `zipEntry` when a plain list of files was uploaded.
  decompressedData?: Uint8Array;
}

export interface SharedChatState {
  messages: ChatMessage[];
  attachments: ChatAttachment[];
  sourceName?: string;
  source?: ChatSource;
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

export type Messenger = "whatsapp" | "signal";

/** Thrown when someone closes the "which chat?" dialog without picking. */
export const NO_CHAT_CHOSEN = "no_chat_chosen";

export interface ChatSource {
  name: string;
  size: number;
  sha256: string | null;
}

/**
 * SHA-256 over the bytes the user handed us, so the court evidence PDF can
 * state a fingerprint the recipient reproduces with `shasum -a 256`.
 */
async function fingerprint(
  file: File,
  bytes?: ArrayBuffer,
): Promise<ChatSource> {
  try {
    return {
      name: file.name,
      size: file.size,
      sha256: await sha256Hex(
        new Uint8Array(bytes || (await file.arrayBuffer())),
      ),
    };
  } catch (err) {
    // Losing the fingerprint only costs the court PDF its strongest hash;
    // it must never stop someone from analysing their chat.
    console.warn("Could not fingerprint the uploaded file:", err);
    return { name: file.name, size: file.size, sha256: null };
  }
}

/** Names a file the way WhatsApp names its chat export. */
const CHAT_FILE = /.*(?:chat|whatsapp).*\.txt$/i;

/**
 * Turn the text of an export into messages.
 *
 * Everything the rest of the site assumes about a message is applied here, so
 * there is one answer to what a parsed chat looks like no matter which upload
 * surface produced it:
 *
 * - authors are trimmed. WhatsApp exports a contact's name exactly as it is
 *   stored, so one saved as "John Doe " keeps that trailing space into every
 *   quote, label and file name built from it;
 * - system messages are marked, so the encryption notice is not read as the
 *   first thing a participant said;
 * - `absolute_id` records the original order, which transformChatData sorts
 *   back to after grouping.
 */
interface ParsedText {
  messages: ChatMessage[];
  messenger: Messenger;
  title?: string;
}

async function parseChatText(
  text: string,
  fileIndex?: Map<string, string>,
): Promise<ParsedText> {
  let messenger: Messenger = "whatsapp";
  let title: string | undefined;
  let messages: ChatMessage[];

  if (isSignalExport(text)) {
    // Every chat on the phone: the person picks one.
    const chats = parseSignalExport(text, { fileIndex });
    if (!chats.length) throw new Error("no_messages");
    const chat = await chooseChat(chats);
    if (!chat) throw new Error(NO_CHAT_CHOSEN);
    messenger = "signal";
    title = chat.title;
    messages = chat.messages as ChatMessage[];
  } else {
    messages = (await parseString(text, {
      parseAttachments: true,
    })) as ChatMessage[];
  }

  markSystemMessages(messages);

  return {
    messenger,
    title,
    messages: messages.map((message, index) => ({
      ...message,
      author:
        typeof message.author === "string"
          ? message.author.trim()
          : message.author,
      absolute_id: index,
    })),
  };
}

/** Signal's export names its chat file this, in a folder of its own. */
const SIGNAL_FILE = /(?:^|\/)main\.jsonl$/i;
const isChatFileName = (name: string) =>
  name.toLowerCase().endsWith(".txt") || SIGNAL_FILE.test(name);

/**
 * Signal names each media file after its SHA-256 (`files/ab/<hash>.jpg`);
 * the chat refers to it by that hash. Maps hash to the name the chat view
 * looks the file up by.
 */
function signalFileIndex(names: string[]): Map<string, string> {
  const index = new Map<string, string>();
  for (const name of names) {
    const base = name.split("/").pop() ?? name;
    const match = /^([0-9a-f]{64})(?:\.[a-z0-9]+)?$/i.exec(base);
    if (match) index.set(match[1].toLowerCase(), base);
  }
  return index;
}

/**
 * Is this upload Signal's export: its main.jsonl, or the folder zipped up?
 * Read from the zip's directory alone, so a gigabyte of media costs nothing.
 */
export async function isSignalUpload(file: File): Promise<boolean> {
  if (SIGNAL_FILE.test(file.name) || /\.jsonl$/i.test(file.name)) return true;
  if (!isZipFile(file)) return false;
  try {
    const names = await listZipEntryNames(file);
    return Boolean(names?.some((name) => SIGNAL_FILE.test(name)));
  } catch {
    return false;
  }
}

/** Is this a zip, by either of the two things a browser will tell us? */
export const isZipFile = (file: File): boolean =>
  /^application\/(?:x-)?zip(?:-compressed)?$/.test(file.type) ||
  file.name.toLowerCase().endsWith(".zip");

/**
 * The chat export inside an archive. `_chat.txt` is what iOS writes; other
 * exports vary, so fall back to the shortest chat-shaped name — a longer one
 * is usually a copy like "WhatsApp Chat with Bob (2).txt".
 */
async function findChatFileInZip(zip: JSZip): Promise<string> {
  // Signal's export, zipped up as the folder it is.
  const signal = zip.file(SIGNAL_FILE);
  if (signal.length) return signal[0].async("string");

  const direct = zip.file("_chat.txt");
  if (direct) return direct.async("string");

  const candidates = zip
    .file(CHAT_FILE)
    .sort((a, b) => a.name.length - b.name.length);
  if (candidates.length) return candidates[0].async("string");

  // Some exports name the file after the contact alone. Any .txt beats
  // failing outright.
  const anyText = Object.values(zip.files).find(
    (f) => !f.dir && f.name.toLowerCase().endsWith(".txt"),
  );
  if (anyText) return anyText.async("string");

  throw new Error("No chat export found inside this ZIP archive.");
}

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
  const withText = (parsed: ParsedText, chat: ParsedChat): ParsedChat => ({
    ...chat,
    messenger: parsed.messenger,
    ...(parsed.title ? { sourceName: parsed.title } : {}),
  });

  if (typeof fileOrText === "string") {
    const parsed = await parseChatText(fileOrText);
    return withText(parsed, done(parsed.messages));
  }

  if (!isZipFile(fileOrText)) {
    const parsed = await parseChatText(await fileOrText.text());
    return withText(
      parsed,
      done(parsed.messages, [], await fingerprint(fileOrText)),
    );
  }

  const arrayBuffer = await fileOrText.arrayBuffer();
  // An empty or unreadable file blows up deep inside JSZip with "Can't read
  // the data of 'the loaded zip file'" — fail with something sayable instead.
  if (!arrayBuffer.byteLength) {
    throw new Error("empty_zip");
  }

  const zip = await JSZip.loadAsync(arrayBuffer);
  const media = Object.values(zip.files).filter(
    (f) =>
      !f.dir &&
      !isChatFileName(f.name) &&
      // Signal's export notes, beside its main.jsonl.
      !/(?:^|\/)metadata\.json$/.test(f.name),
  );
  const parsed = await parseChatText(
    await findChatFileInZip(zip),
    signalFileIndex(media.map((f) => f.name)),
  );
  const attachments: ChatAttachment[] = media.map((f) => ({
    name: f.name,
    zipEntry: f,
  }));

  return withText(
    parsed,
    done(
      parsed.messages,
      attachments,
      await fingerprint(fileOrText, arrayBuffer),
    ),
  );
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
  const files = Array.from(fileList);

  const chatFile =
    files.find((file) => SIGNAL_FILE.test(file.name)) ||
    files.find((file) => CHAT_FILE.test(file.name)) ||
    files.find((file) => file.name.toLowerCase().endsWith(".txt"));
  if (!chatFile) {
    throw new Error("no_chat_file");
  }

  const others = files.filter(
    (file) => file !== chatFile && file.name !== "metadata.json",
  );
  const parsed = await parseChatText(
    await chatFile.text(),
    signalFileIndex(others.map((file) => file.name)),
  );

  // Every non-chat file becomes an attachment. These are already decompressed,
  // which is the only way they differ from the ones inside a zip.
  const attachments: ChatAttachment[] = await Promise.all(
    others.map(async (file) => ({
      name: file.name,
      decompressedData: new Uint8Array(await file.arrayBuffer()),
    })),
  );

  return {
    messages: parsed.messages,
    attachments,
    source: await fingerprint(chatFile),
    messenger: parsed.messenger,
    ...(parsed.title ? { sourceName: parsed.title } : {}),
    durationMs: Math.round(performance.now() - startTime),
  };
}
