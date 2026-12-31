import { messageAttachments } from "../messageAttachments";
import { SYSTEM_AUTHOR } from "../systemMessages";
import { findLinks, fold } from "./text";

/**
 * The chat viewer's index of a chat, its search and its filters. All of it
 * runs in short slices with a pause for the page in between, so typing and
 * scrolling stay smooth in a chat of tens of thousands of messages.
 */

/** What can be filtered for, one bit each. */
export const KINDS = { media: 1, links: 2, voice: 4, documents: 8 };

const PICTURE = /\.(?:jpe?g|png|gif|webp|heic|heif|bmp|avif)$/i;
const VIDEO = /\.(?:mp4|mov|3gp|webm|mkv|avi|m4v)$/i;
const AUDIO = /\.(?:opus|ogg|oga|m4a|mp3|aac|wav|amr)$/i;
/** WhatsApp names stickers "STK-…" (Android) or "…-STICKER-…" (iPhone). */
const STICKER = /(?:^|[-/])(?:STK|STICKER)-/i;

const LRM = "\u200e";

/** The kind of an attached file, or 0 for a sticker or a contact card. */
export function fileKind(fileName, label = "") {
  if (
    AUDIO.test(fileName) ||
    label.startsWith(`<attached: voice ${fileName}>`)
  ) {
    return KINDS.voice;
  }
  if (PICTURE.test(fileName)) return STICKER.test(fileName) ? 0 : KINDS.media;
  if (VIDEO.test(fileName)) return KINDS.media;
  return /\.vcf$/i.test(fileName) ? 0 : KINDS.documents;
}

/**
 * The kind of media an export "without media" left out, where its line says
 * so: "image omitted" (iPhone, in the phone's language, behind an invisible
 * mark) or "<audio omitted>". "<Media omitted>" doesn't say, so it is none.
 */
export function omittedKind(message) {
  if (message.length > 60) return 0;
  const marked = message.startsWith(LRM) || /^<[^<>]+>$/.test(message);
  if (!marked) return 0;
  if (
    !/omitted|weggelassen|omitid|ocultad|omis\b|absente|manquant|omess/i.test(
      message,
    )
  ) {
    return 0;
  }
  if (/audio|áudio/i.test(message)) return KINDS.voice;
  if (/image|bild|imagen|imagem|immagin|v[ií]d[eé]o/i.test(message)) {
    return KINDS.media;
  }
  return /do[ck]ument/i.test(message) ? KINDS.documents : 0;
}

/** What the person wrote: the message without the line naming its file. */
export function messageBody(message) {
  let body = message.message ?? "";
  for (const { fileName } of messageAttachments(message)) {
    const lines = body.split("\n");
    const at = lines.findIndex((line) => {
      const text = line.replace(/[\u200e\u200f]/g, "").trim();
      return (
        text === fileName ||
        (text.startsWith("<") && text.endsWith(`${fileName}>`)) ||
        (text.startsWith(`${fileName} (`) && text.endsWith(")"))
      );
    });
    if (at !== -1) {
      lines.splice(at, 1);
      body = lines.join("\n");
    }
  }
  return body.trim();
}

/** Files shown by their name, so a search for the name should find them. */
const namedFiles = (message) =>
  messageAttachments(message)
    .map(({ fileName }) => fileName)
    .filter((name) => fileKind(name) === KINDS.documents);

/** What a search looks through: the text, the voice transcript, file names. */
export function searchableText(message, transcripts = {}) {
  const spoken = messageAttachments(message).map(({ fileName }) =>
    Object.hasOwn(transcripts, fileName) ? transcripts[fileName] : "",
  );
  return [messageBody(message), ...spoken, ...namedFiles(message)]
    .filter(Boolean)
    .join("\n");
}

export const isSystem = (message) => message.author === SYSTEM_AUTHOR;

/** Everyone who wrote, in the order they first did. */
export function peopleIn(messages) {
  const people = new Set();
  for (const message of messages) {
    if (!isSystem(message)) people.add(message.author);
  }
  return [...people];
}

/** Local calendar day as a number that sorts: 20260307. */
export function dayOf(date) {
  return (
    date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate()
  );
}

/** "2026-03-07" (a date field) as that number, or 0 when it is empty. */
export const dayOfInput = (value) => Number(value.replaceAll("-", "")) || 0;

/** The day of a message as a date field's value. */
export function inputOfDay(day) {
  const digits = String(day).padStart(8, "0");
  return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6)}`;
}

const SLICE_MS = 8;
const pause = () =>
  new Promise((resolve) => {
    setTimeout(resolve, 0);
  });

/**
 * `each(index)` for 0…count, giving the page back after every few
 * milliseconds. Resolves to false if `cancelled` stopped it.
 */
export async function inSlices(count, each, cancelled = () => false) {
  let sliceStart = performance.now();
  for (let index = 0; index < count; index++) {
    each(index);
    if ((index & 31) === 31 && performance.now() - sliceStart > SLICE_MS) {
      await pause();
      if (cancelled()) return false;
      sliceStart = performance.now();
    }
  }
  return !cancelled();
}

/**
 * What search and filters need to know about every message, or null when
 * cancelled.
 */
export async function buildIndex(messages, { transcripts, cancelled } = {}) {
  const texts = new Array(messages.length);
  const kinds = new Uint8Array(messages.length);
  const days = new Uint32Array(messages.length);
  /** Voice messages whose words nobody wrote down: a search can't see them. */
  const unheard = new Uint8Array(messages.length);
  const counts = { media: 0, links: 0, voice: 0, documents: 0 };

  const done = await inSlices(
    messages.length,
    (index) => {
      const message = messages[index];
      texts[index] = fold(searchableText(message, transcripts));
      days[index] = dayOf(message.date);
      if (isSystem(message)) return;
      const files = messageAttachments(message);
      let kind = files.length ? 0 : omittedKind(message.message ?? "");
      let heard = files.length > 0;
      for (const { fileName, label } of files) {
        const own = fileKind(fileName, label ?? message.message);
        kind |= own;
        if (own === KINDS.voice && !transcripts?.[fileName]) heard = false;
      }
      if (findLinks(messageBody(message)).length) kind |= KINDS.links;
      kinds[index] = kind;
      if (kind & KINDS.voice && !heard) unheard[index] = 1;
      for (const name in counts) if (kind & KINDS[name]) counts[name]++;
    },
    cancelled,
  );
  return done ? { texts, kinds, days, unheard, counts } : null;
}

export const NO_FILTERS = Object.freeze({
  person: "",
  from: "",
  to: "",
  kinds: Object.freeze([]),
});

/** How many filters are on, for the number on the filter button. */
export function activeFilters({ person, from, to, kinds }) {
  return (person ? 1 : 0) + (from ? 1 : 0) + (to ? 1 : 0) + kinds.length;
}

/**
 * The messages the filters leave, as positions in the chat; null for all of
 * them. Several kinds mean any of them; everything else must hold together.
 */
export function filterMessages(messages, index, filters) {
  if (!activeFilters(filters)) return null;
  const wanted = filters.kinds.reduce((bits, name) => bits | KINDS[name], 0);
  const from = dayOfInput(filters.from);
  const to = dayOfInput(filters.to) || Infinity;
  const kept = [];
  for (let i = 0; i < messages.length; i++) {
    if (index.days[i] < from || index.days[i] > to) continue;
    if (wanted && !(index.kinds[i] & wanted)) continue;
    if (filters.person && messages[i].author !== filters.person) continue;
    kept.push(i);
  }
  return kept;
}

/**
 * Search the shown messages (all, or those `filterMessages` left). Resolves
 * to the hits in the order of the chat and how many voice messages were
 * passed over, or to null when cancelled.
 */
export async function searchMessages(index, shown, foldedQuery, cancelled) {
  const hits = [];
  let unheard = 0;
  const done = await inSlices(
    shown ? shown.length : index.texts.length,
    (position) => {
      const at = shown ? shown[position] : position;
      if (index.texts[at].includes(foldedQuery)) hits.push(at);
      unheard += index.unheard[at];
    },
    cancelled,
  );
  return done ? { hits, unheard } : null;
}

/** The first position in a sorted list whose value is at least `target`. */
export function lowerBound(list, target) {
  let low = 0;
  let high = list.length;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (list[middle] < target) low = middle + 1;
    else high = middle;
  }
  return low;
}

/**
 * The first shown message on or after a day, as a position in the list; the
 * last one when the chat ends before. An export can be slightly out of
 * order, so this looks from the start rather than halving.
 */
export function positionOfDay(index, shown, day) {
  const count = shown ? shown.length : index.days.length;
  for (let position = 0; position < count; position++) {
    if (index.days[shown ? shown[position] : position] >= day) return position;
  }
  return count - 1;
}

/** Each year of the shown messages with the position it starts at. */
export function yearsIn(index, shown) {
  const years = [];
  const count = shown ? shown.length : index.days.length;
  for (let position = 0; position < count; position++) {
    const year = Math.floor(
      index.days[shown ? shown[position] : position] / 10000,
    );
    if (!years.length || year > years.at(-1).year) {
      years.push({ year, position });
    }
  }
  return years;
}
