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
 * `importChatText` (or an entry in TEXT_EXPORTS for a one-chat text export), its file name in `pickChatFile`, and a fixture folder in
 * tests/fixtures/importers/<app>/ (see the README there).
 */
import { markSystemMessages } from "../systemMessages";
import {
  isSignalExport,
  parseSignalExport,
  resolveSignalLongText,
} from "./signal";
import { readTelegramExport, parseTelegramExport } from "./telegram";
import { parseWhatsAppExport } from "./whatsapp";
import { isLineExport, parseLineExport } from "./line";
import { isKakaoTalkExport, parseKakaoTalkExport } from "./kakaotalk";
import {
  META_HTML,
  META_JSON_REQUIRED,
  metaMessenger,
  metaTitle,
  readMetaExport,
  parseMetaShards,
} from "./meta";
import {
  metaExportFiles,
  importMetaFiles,
  isMetaJsonCandidate,
} from "./metaArchive";
import { messageAttachments } from "../messageAttachments";

import {
  NO_CHAT_CHOSEN,
  SIGNAL_FILE,
  TELEGRAM_FILE,
  TELEGRAM_JSON_REQUIRED,
  TELEGRAM_HTML,
} from "./names";
export {
  NO_CHAT_CHOSEN,
  SIGNAL_FILE,
  TELEGRAM_FILE,
  TELEGRAM_JSON_REQUIRED,
  TELEGRAM_HTML,
  META_HTML,
  META_JSON_REQUIRED,
};
/** Names a file the way WhatsApp names its chat export. */
export const WHATSAPP_CHAT_FILE = /.*(?:chat|whatsapp).*\.txt$/i;
/** Signal's notes on the export, beside its main.jsonl: not media. */
const EXPORT_NOTES = /(?:^|\/)metadata\.json$/i;

const baseName = (name) => String(name).split("/").pop() ?? name;

/** The text exports read line by line, each holding one chat. */
const TEXT_EXPORTS = [
  { messenger: "line", is: isLineExport, parse: parseLineExport },
  {
    messenger: "kakaotalk",
    is: isKakaoTalkExport,
    parse: parseKakaoTalkExport,
  },
];

function recognizeExport(text, sourcePath) {
  if (isSignalExport(text)) return { messenger: "signal" };
  const textExport = TEXT_EXPORTS.find(({ is }) => is(text));
  if (textExport) return { messenger: textExport.messenger, textExport };
  const meta = readMetaExport(text);
  if (meta) return { messenger: metaMessenger(meta, sourcePath), meta };
  const telegram = readTelegramExport(text);
  return telegram
    ? { messenger: "telegram", telegram }
    : { messenger: "whatsapp" };
}

/** Which supported app wrote this export. */
export function detectMessenger(text, sourcePath) {
  return recognizeExport(text, sourcePath).messenger;
}

function pickNamedChatFile(files) {
  const shortest = (match) =>
    files.filter(match).sort((a, b) => a.length - b.length)[0];
  const whatsapp =
    shortest((name) => baseName(name) === "_chat.txt") ??
    shortest((name) => WHATSAPP_CHAT_FILE.test(baseName(name)));
  const telegram = shortest((name) => TELEGRAM_FILE.test(name));
  const depth = (name) => name.split("/").length;
  const primary =
    telegram && (!whatsapp || depth(telegram) < depth(whatsapp))
      ? telegram
      : whatsapp;
  return files.find((name) => SIGNAL_FILE.test(name)) ?? primary;
}

/** Pick the export log ahead of nested media files with similar names. */
export function pickChatFile(names) {
  const files = names.filter(
    (name) => !name.endsWith("/") && !name.includes("__MACOSX/"),
  );
  return (
    pickNamedChatFile(files) ??
    files.find((name) => TELEGRAM_HTML.test(name)) ??
    files.find((name) => name.toLowerCase().endsWith(".txt")) ??
    // KakaoTalk for Mac exports a CSV.
    files.find((name) => name.toLowerCase().endsWith(".csv"))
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
 * - `hasSeconds` says whether the export has the message's time to the second
 *   (Signal, Telegram and Meta always do). A date alone can't: ":00" is also
 *   what a missing second is filled in with;
 * - `absolute_id` records the original order, which transformChatData sorts
 *   back to after grouping.
 *
 * @param {string} text
 * @param {{ sourcePath?: string, fileIndex?: Map<string, string>,
 *   readMediaText?: (name: string) => Promise<string> | undefined,
 *   chooseChat?: (chats: Array<{id: string, title: string, isGroup: boolean,
 *   messages: object[]}>) => Promise<object | null> }} [options]
 *   chooseChat picks one chat from an export holding several. The
 *   default opens only a single-chat export.
 */
export async function importChatText(text, options = {}) {
  const {
    fileIndex,
    chooseChat = onlyChat,
    readMediaText,
    sourcePath,
  } = options;
  const { messenger, telegram, meta, textExport } = recognizeExport(
    text,
    sourcePath,
  );
  let title;
  let isGroup;
  let messages;

  if (textExport) {
    const [chat] = textExport.parse(text);
    if (!chat) throw new Error("no_messages");
    ({ title, isGroup, messages } = chat);
  } else if (meta) {
    title = metaTitle(meta, messenger);
    isGroup = meta.participants.length > 2;
    messages = parseMetaShards([meta]);
  } else if (messenger !== "whatsapp") {
    const chats = telegram
      ? parseTelegramExport(telegram)
      : parseSignalExport(text, { fileIndex });
    if (!chats.length) throw new Error("no_messages");
    const chat =
      telegram && chats.length === 1 ? chats[0] : await chooseChat(chats);
    if (!chat) throw new Error(NO_CHAT_CHOSEN);
    title = chat.title;
    isGroup = chat.isGroup;
    messages = telegram
      ? chat.messages
      : await resolveSignalLongText(chat.messages, readMediaText);
  } else {
    if (/^\s*(?:<!doctype html|<html\b)/i.test(text))
      throw new Error(TELEGRAM_JSON_REQUIRED);
    messages = await parseWhatsAppExport(text);
  }

  if (!telegram && !meta) markSystemMessages(messages);

  return {
    messenger,
    ...(title ? { title } : {}),
    ...(isGroup !== undefined ? { isGroup } : {}),
    messages: messages.map((message, index) => ({
      ...(textExport || messenger === "whatsapp" ? {} : { hasSeconds: true }),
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

export async function importMetaArchive(files, options = {}) {
  const chat = await importMetaFiles(
    files,
    options.chooseChat ?? onlyChat,
    NO_CHAT_CHOSEN,
  );
  if (!chat) {
    const names = files.map((file) => file.webkitRelativePath || file.name);
    if (names.some((name) => META_HTML.test(name)) && !pickNamedChatFile(names))
      throw new Error(META_JSON_REQUIRED);
    return null;
  }
  const { messages, ...details } = chat;
  return {
    ...details,
    messages: messages.map((message, absolute_id) => ({
      ...message,
      hasSeconds: true,
      absolute_id,
    })),
  };
}

/** Meta uses numbered shards for Accounts Center and may use named JSON files for secure storage. */
export function mightBeMetaArchive(names) {
  return (
    metaExportFiles(names).length > 0 ||
    names.some((name) => META_HTML.test(name)) ||
    (!pickNamedChatFile(names) && names.some(isMetaJsonCandidate))
  );
}

/** Pass through only attachments referenced by the selected conversation. */
function selectedMedia(chat, media, chatFile) {
  // A one-chat export keeps all of its media, as WhatsApp's does.
  if (
    chat.messenger === "whatsapp" ||
    TEXT_EXPORTS.some(({ messenger }) => messenger === chat.messenger)
  )
    return media;
  const names = new Set(
    chat.messages
      .flatMap(messageAttachments)
      .map((attachment) => attachment.fileName),
  );
  if (chat.messenger === "signal") {
    return media.filter((file) => names.has(baseName(file.name)));
  }
  const directory = chatFile.slice(0, chatFile.lastIndexOf("/") + 1);
  return media.filter((file) => {
    const path = file.webkitRelativePath || file.name;
    return (
      path.startsWith(directory) && names.has(path.slice(directory.length))
    );
  });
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
  if (mightBeMetaArchive(names)) {
    const meta = await importMetaArchive(
      names.map((name) => ({
        name,
        entry: zip.file(name),
        text: () => zip.file(name).async("string"),
      })),
      options,
    );
    if (meta) {
      return {
        ...meta,
        chatFile: meta.chatFile.name,
        media: meta.selectedMedia.map(({ file }) => file.entry),
      };
    }
  }
  const chatFile = pickChatFile(names);
  if (!chatFile) {
    throw new Error("No chat export found inside this ZIP archive.");
  }
  if (TELEGRAM_HTML.test(chatFile)) throw new Error(TELEGRAM_JSON_REQUIRED);
  const media = Object.values(zip.files).filter(
    (f) => !f.dir && isMediaFile(f.name, chatFile),
  );
  const chat = await importChatText(await zip.file(chatFile).async("string"), {
    ...options,
    sourcePath: chatFile,
    fileIndex: mediaFileIndex(media.map((f) => f.name)),
    readMediaText: (name) =>
      media.find((file) => baseName(file.name) === name)?.async("string"),
  });
  return { ...chat, chatFile, media: selectedMedia(chat, media, chatFile) };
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
  const names = files.map((file) => file.webkitRelativePath || file.name);
  if (mightBeMetaArchive(names)) {
    const meta = await importMetaArchive(files, options);
    if (meta)
      return {
        ...meta,
        media: meta.selectedMedia.map(({ file }) => file),
      };
  }
  const chatName = pickChatFile(names);
  const chatFile = files.find(
    (file) => (file.webkitRelativePath || file.name) === chatName,
  );
  if (!chatFile) throw new Error("no_chat_file");
  if (TELEGRAM_HTML.test(chatName)) throw new Error(TELEGRAM_JSON_REQUIRED);
  const media = files.filter(
    (file) => file !== chatFile && isMediaFile(file.name, chatFile.name),
  );
  const chat = await importChatText(await chatFile.text(), {
    ...options,
    sourcePath: chatName,
    fileIndex: mediaFileIndex(media.map((file) => file.name)),
    readMediaText: (name) =>
      media.find((file) => baseName(file.name) === name)?.text(),
  });
  return { ...chat, chatFile, media: selectedMedia(chat, media, chatName) };
}

/**
 * Does a message's attachment name find a file among the export's media?
 * The same lookup the chat view and the PDF make (utils/attachments.ts
 * getAttachmentBytes), so a test can say which media the site will show.
 */
export function findsAttachment(fileName, mediaNames) {
  return mediaNames.some(
    (name) => name === fileName || name.endsWith(`/${fileName}`),
  );
}
