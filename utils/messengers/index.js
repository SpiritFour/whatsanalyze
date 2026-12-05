/**
 * The importer: an export from any supported app, in any of the shapes it
 * reaches the site (its text, a zip, a set of loose files), turned into one
 * chat's messages.
 *
 * composables/useChatTool.ts wraps this for the browser (File objects, the
 * court PDF's fingerprint, the "which chat?" dialog); everything that decides
 * what a chat *is* lives here, in plain JS, so the conformance suite in
 * tests/importers runs the very code the site runs.
 *
 * Adding an app: a parser in utils/messengers/<app>.js, a branch in
 * `importChatText`, its file name in `pickChatFile`, and a fixture folder in
 * tests/fixtures/importers/<app>/ (see the README there).
 */
import { parseString } from "whatsapp-chat-parser";
import { markSystemMessages } from "../systemMessages";
import {
  isSignalExport,
  parseSignalExport,
  resolveSignalLongText,
} from "./signal";
import { messageAttachments } from "../messageAttachments";

/** Thrown when someone closes the "which chat?" dialog without picking. */
export const NO_CHAT_CHOSEN = "no_chat_chosen";

/** Signal's export names its chat file this, in a folder of its own. */
export const SIGNAL_FILE = /(?:^|\/)main\.jsonl$/i;
/** Names a file the way WhatsApp names its chat export. */
export const WHATSAPP_CHAT_FILE = /.*(?:chat|whatsapp).*\.txt$/i;
/** Signal's notes on the export, beside its main.jsonl: not media. */
const EXPORT_NOTES = /(?:^|\/)metadata\.json$/i;

const baseName = (name) => String(name).split("/").pop() ?? name;

/**
 * Which app wrote this text.
 * @returns {"signal" | "whatsapp"}
 */
export function detectMessenger(text) {
  return isSignalExport(text) ? "signal" : "whatsapp";
}

/**
 * The chat file among an export's files: Signal's main.jsonl, iOS's
 * `_chat.txt`, else the shortest chat-shaped name (a longer one is usually a
 * copy like "WhatsApp Chat with Bob (2).txt"), else any .txt.
 *
 * @param {string[]} names
 * @returns {string | undefined}
 */
export function pickChatFile(names) {
  const files = names.filter(
    (name) => !name.endsWith("/") && !name.includes("__MACOSX/"),
  );
  return (
    files.find((name) => SIGNAL_FILE.test(name)) ??
    files.find((name) => baseName(name) === "_chat.txt") ??
    files
      .filter((name) => WHATSAPP_CHAT_FILE.test(baseName(name)))
      .sort((a, b) => a.length - b.length)[0] ??
    files.find((name) => name.toLowerCase().endsWith(".txt"))
  );
}

/** Everything in an export but its chat file and notes: the media. */
export function isMediaFile(name, chatFile) {
  return (
    name !== chatFile &&
    !name.endsWith("/") &&
    !name.includes("__MACOSX/") &&
    !EXPORT_NOTES.test(name)
  );
}

/**
 * Signal names each media file after its SHA-256 (`files/ab/<hash>.jpg`)
 * and the chat refers to it by that hash. Hash to the file's own name.
 *
 * @param {string[]} names
 * @returns {Map<string, string>}
 */
export function mediaFileIndex(names) {
  const index = new Map();
  for (const name of names) {
    const base = baseName(name);
    const match = /^([0-9a-f]{64})(?:\.[a-z0-9]+)?$/i.exec(base);
    if (match) index.set(match[1].toLowerCase(), base);
  }
  return index;
}

const onlyChat = async (chats) => (chats.length === 1 ? chats[0] : null);

/**
 * Turn the text of an export into one chat's messages.
 *
 * Everything the rest of the site assumes about a message is applied here, so
 * there is one answer to what a parsed chat looks like whatever the app and
 * whichever upload surface produced it:
 *
 * - a message's trailing line breaks go: whatsapp-chat-parser gives the
 *   export's final newline to its last message;
 * - authors are trimmed. WhatsApp exports a contact's name exactly as it is
 *   stored, so one saved as "John Doe " keeps that trailing space into every
 *   quote, label and file name built from it;
 * - system messages are marked, so the encryption notice is not read as the
 *   first thing a participant said;
 * - `absolute_id` records the original order, which transformChatData sorts
 *   back to after grouping.
 *
 * @param {string} text
 * @param {{ fileIndex?: Map<string, string>,
 *   readMediaText?: (name: string) => Promise<string> | undefined,
 *   chooseChat?: (chats: Array<{id: string, title: string, isGroup: boolean,
 *   messages: object[]}>) => Promise<object | null> }} [options]
 *   chooseChat picks one chat from an export holding several (Signal's); the
 *   default opens only a single-chat export.
 */
export async function importChatText(text, options = {}) {
  const { fileIndex, chooseChat = onlyChat, readMediaText } = options;
  const messenger = detectMessenger(text);
  let title;
  let isGroup;
  let messages;

  if (messenger === "signal") {
    const chats = parseSignalExport(text, { fileIndex });
    if (!chats.length) throw new Error("no_messages");
    const chat = await chooseChat(chats);
    if (!chat) throw new Error(NO_CHAT_CHOSEN);
    title = chat.title;
    isGroup = chat.isGroup;
    messages = await resolveSignalLongText(chat.messages, readMediaText);
  } else {
    messages = await parseString(text, { parseAttachments: true });
  }

  markSystemMessages(messages);

  return {
    messenger,
    ...(title ? { title } : {}),
    ...(isGroup !== undefined ? { isGroup } : {}),
    messages: messages.map((message, index) => ({
      ...message,
      // The export's last line break is no part of its last message.
      message:
        typeof message.message === "string"
          ? message.message.replace(/[\r\n]+$/, "")
          : message.message,
      author:
        typeof message.author === "string"
          ? message.author.trim()
          : message.author,
      absolute_id: index,
    })),
  };
}

/** Signal media is named by its hash. Only pass through exact references
 * from the selected chat, never the other chats' archive entries. */
function selectedMedia(chat, media) {
  if (chat.messenger !== "signal") return media;
  const names = new Set(
    chat.messages
      .flatMap(messageAttachments)
      .map((attachment) => attachment.fileName),
  );
  return media.filter((file) => names.has(baseName(file.name)));
}

/**
 * An export packed in a zip: WhatsApp's with media, or Signal's folder
 * zipped up.
 *
 * @param {import("jszip")} zip a loaded JSZip
 * @param {Parameters<typeof importChatText>[1]} [options]
 * @returns the chat, plus `media`: the zip's other entries
 */
export async function importZip(zip, options = {}) {
  const names = Object.values(zip.files)
    .filter((f) => !f.dir)
    .map((f) => f.name);
  const chatFile = pickChatFile(names);
  if (!chatFile) {
    throw new Error("No chat export found inside this ZIP archive.");
  }
  const media = Object.values(zip.files).filter(
    (f) => !f.dir && isMediaFile(f.name, chatFile),
  );
  const chat = await importChatText(await zip.file(chatFile).async("string"), {
    ...options,
    fileIndex: mediaFileIndex(media.map((f) => f.name)),
    readMediaText: (name) =>
      media.find((file) => baseName(file.name) === name)?.async("string"),
  });
  return { ...chat, chatFile, media: selectedMedia(chat, media) };
}

/**
 * Loose files, the way the share target and a multi-file drop hand them
 * over: one export plus its media, already unpacked.
 *
 * @param {Array<{ name: string, text: () => Promise<string> }>} files
 * @param {Parameters<typeof importChatText>[1]} [options]
 * @returns the chat, plus `chatFile` and `media`: the other files
 */
export async function importFiles(files, options = {}) {
  const chatName = pickChatFile(files.map((file) => file.name));
  const chatFile = files.find((file) => file.name === chatName);
  if (!chatFile) throw new Error("no_chat_file");
  const media = files.filter(
    (file) => file !== chatFile && isMediaFile(file.name, chatFile.name),
  );
  const chat = await importChatText(await chatFile.text(), {
    ...options,
    fileIndex: mediaFileIndex(media.map((file) => file.name)),
    readMediaText: (name) =>
      media.find((file) => baseName(file.name) === name)?.text(),
  });
  return { ...chat, chatFile, media: selectedMedia(chat, media) };
}

/**
 * Does a message's attachment name find a file among the export's media?
 * The same lookup the chat view and the PDF make (utils/attachments.ts
 * getAttachmentBytes), so a test can say which media the site will show.
 */
export function findsAttachment(fileName, mediaNames) {
  return mediaNames.some(
    (name) => baseName(name) === fileName || name === fileName,
  );
}
