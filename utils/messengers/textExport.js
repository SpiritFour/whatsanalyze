/**
 * What LINE's and KakaoTalk's text exports have in common: lines of local
 * wall-clock time, written in the phone's language, with media left out and
 * named by a word ("[Photo]", "사진"). These helpers turn both into the
 * messages whatsapp-chat-parser gives the rest of the site, written the way a
 * WhatsApp export writes the same thing (see the top of ./signal.js), so
 * utils/wrapped/patterns.js counts photos, stickers and deletions unchanged.
 */

/** The export's lines, without a byte-order mark or Windows line endings. */
export function linesOf(text) {
  return String(text ?? "")
    .replace(/^\uFEFF/, "")
    .split(/\r\n|\r|\n/);
}

/** The first line with something on it. */
export function firstLine(text) {
  return linesOf(String(text ?? "").slice(0, 4096)).find((line) => line.trim());
}

// Phones put a narrow no-break space before AM/PM, and some a right-to-left
// or left-to-right mark around numbers.
const normalize = (value) =>
  String(value)
    .replace(/[\u200e\u200f\u202a-\u202e]/g, "")
    .replace(/[\u00a0\u202f]/g, " ");

const AFTERNOON = /^(?:pm|p\.m\.|午後|下午|오후|หลังเที่ยง)$/i;
const MORNING = /^(?:am|a\.m\.|午前|上午|오전|ก่อนเที่ยง)$/i;

/**
 * A clock time in any of the forms these exports write: "21:05", "9:05 PM",
 * "PM 9:05", "午後9:05", "오후 9:05", "21:05 น.".
 *
 * @returns {{ hours: number, minutes: number, seconds?: number } | null}
 *   `seconds` only where the export writes them
 */
export function parseClock(value) {
  const match =
    /^(?:([^\d\s]+)\s*)?(\d{1,2})[:：](\d{2})(?::(\d{2}))?(?:\s*([ap]\.?m\.?|น\.))?$/i.exec(
      normalize(value).trim(),
    );
  if (!match) return null;
  const [, before, h, m, s, after] = match;
  let hours = Number(h);
  const minutes = Number(m);
  const marker = after && !/^น/.test(after) ? after : before;
  if (marker && AFTERNOON.test(marker)) {
    if (hours < 12) hours += 12;
  } else if (marker && MORNING.test(marker)) {
    if (hours === 12) hours = 0;
  } else if (marker) {
    return null;
  }
  if (hours > 23 || minutes > 59) return null;
  return s === undefined
    ? { hours, minutes }
    : { hours, minutes, seconds: Number(s) };
}

/** A local date, or null for one that doesn't exist (a 31st of April). */
export function localDate(
  year,
  month,
  day,
  hours = 0,
  minutes = 0,
  seconds = 0,
) {
  // Thai phones count years in the Buddhist era.
  const y = year > 2400 ? year - 543 : year;
  const date = new Date(y, month - 1, day, hours, minutes, seconds);
  return date.getFullYear() === y &&
    date.getMonth() === month - 1 &&
    date.getDate() === day
    ? date
    : null;
}

const MONTHS = [
  "jan",
  "feb",
  "mar",
  "apr",
  "may",
  "jun",
  "jul",
  "aug",
  "sep",
  "oct",
  "nov",
  "dec",
];

/** "October", "Oct", "Sept" to 1–12, or 0. */
export function monthNumber(name) {
  return MONTHS.indexOf(String(name).slice(0, 3).toLowerCase()) + 1;
}

export const MONTH_NAME =
  "(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sept?(?:ember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)";

/** The kinds of media a text export names, as WhatsApp's export writes them. */
export const MEDIA_MARKERS = {
  photo: "<image omitted>",
  video: "<video omitted>",
  voice: "<audio omitted>",
  sticker: "<sticker omitted>",
  gif: "<GIF omitted>",
  file: "<document omitted>",
  contact: "<Contact card omitted>",
};

/** What WhatsApp writes for a message its sender took back. */
export const DELETED = "This message was deleted";

/** A file name an export "with media" writes in place of the message. */
export const ATTACHMENT_NAME =
  /^[^\s/\\<>]+\.(?:jpe?g|png|gif|webp|heic|bmp|mp4|mov|3gp|avi|m4a|aac|opus|ogg|mp3|wav|pdf|docx?|xlsx?|pptx?|zip|txt|vcf)$/i;
