/**
 * What somebody picked instead of a chat export, so the upload box can name it
 * and say what to do. Looked into only after a file failed to open: it
 * explains a failure and never turns a file down itself.
 */
import {
  META_JSON_REQUIRED,
  TELEGRAM_JSON_REQUIRED,
} from "~/utils/messengers/names";
import { sniffFileKind } from "~/utils/fileKind";

/**
 * What was picked. `app`: the messenger the file is from, where it shows.
 *
 * @typedef {{ kind: "photo" | "video" | "audio" | "pdf" | "metaHtml"
 *   | "telegramHtml" | "brokenZip" | "noChatZip", app: string | null }} WrongFile
 */

/** The first bytes, one character per byte. */
async function signature(file) {
  const bytes = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  return String.fromCharCode(...bytes);
}

const SIGNATURES = [
  ["photo", /^(?:\xff\xd8\xff|\x89PNG|GIF8|RIFF[^]{4}WEBP)/],
  // HEIC, which iPhones take photos in, shares its container with MP4.
  ["photo", /^[^]{4}ftyp(?:hei[cxms]|hev[cx]|mif1|msf1|avif)/],
  ["pdf", /^%PDF/],
  ["audio", /^(?:ID3|#!AMR|RIFF[^]{4}WAVE|[^]{4}ftypM4[AB])/],
  ["video", /^RIFF[^]{4}AVI /],
];

const TYPES = [
  ["photo", /^image\//, /\.(?:jpe?g|png|gif|webp|hei[cf]|avif|bmp|tiff?)$/i],
  ["audio", /^audio\//, /\.(?:opus|ogg|oga|m4a|mp3|aac|amr|wav|flac)$/i],
  ["video", /^video\//, /\.(?:mp4|mov|m4v|3gp|webm|mkv|avi)$/i],
  ["pdf", /^application\/pdf$/, /\.pdf$/i],
];

/** "photo", "video", "audio", "pdf", or null for anything else. */
async function mediaKind(file) {
  const start = await signature(file);
  const known = SIGNATURES.find(([, pattern]) => pattern.test(start));
  if (known) return known[0];
  // Text and zips aren't media, whatever their name says.
  if ((await sniffFileKind(file)) !== "binary") return null;
  return (
    TYPES.find(([, type]) => type.test(file.type))?.[0] ??
    TYPES.find(([, , ending]) => ending.test(file.name))?.[0] ??
    // Without a type or an ending: MP4 and MOV, then a voice note's Ogg.
    (/^[^]{4}ftyp/.test(start)
      ? "video"
      : start.startsWith("OggS")
        ? "audio"
        : null)
  );
}

const isZip = async (file) =>
  /\.zip$/i.test(file.name) ||
  /zip/.test(file.type) ||
  (await sniffFileKind(file)) === "zip";

/**
 * Which of Meta's apps an export is from, by its file and folder names
 * ("your_instagram_activity/…"). A zip lists those as plain text at its end.
 */
async function metaApp(files) {
  const names = files.map((file) => file.webkitRelativePath || file.name);
  if (files.length === 1) names.push(await files[0].slice(-0x10000).text());
  const from = names.join("\n");
  if (/instagram/i.test(from)) return "instagram";
  return /facebook/i.test(from) ? "facebook-messenger" : null;
}

const NO_CHAT_IN_ZIP = /^No chat export found/i;
// What JSZip, pako and utils/zipChatText.ts say about a zip that was cut off.
const BROKEN_ZIP =
  /central directory|corrupted|end of data|empty_zip|unreadable_zip_entry|loaded zip file|unexpected end of file|invalid (?:stored|distance|block|code|literal)/i;

/**
 * @param {unknown} error what opening the files threw
 * @param {File[]} files what was picked
 * @returns {Promise<WrongFile | null>} null: not known, the page's general
 *   message stands
 */
export async function wrongFileOf(error, files) {
  const message = String(error?.message ?? "");
  try {
    if (!files.length) return null;
    if (message === META_JSON_REQUIRED) {
      return { kind: "metaHtml", app: await metaApp(files) };
    }
    if (message === TELEGRAM_JSON_REQUIRED) {
      return { kind: "telegramHtml", app: "telegram" };
    }
    // Several at once (screenshots of a chat): named after the first, if
    // none of them could have been a chat.
    const kinds = [];
    for (const file of files) kinds.push(await mediaKind(file));
    if (kinds.every(Boolean)) return { kind: kinds[0], app: null };

    if (files.length > 1 || !(await isZip(files[0]))) return null;
    if (NO_CHAT_IN_ZIP.test(message)) return { kind: "noChatZip", app: null };
    return BROKEN_ZIP.test(message) ? { kind: "brokenZip", app: null } : null;
  } catch {
    return null;
  }
}
