/**
 * WhatsApp's text export, read with whatsapp-chat-parser, plus one thing that
 * parser can't tell: messages copied from another chat and pasted into this
 * one. WhatsApp copies several messages as
 *
 *   [24/12/2025, 17:06:12] Bruno Lima: oi
 *   [24/12/2025, 17:07:40] Carla Dias: oi!
 *
 * and in an export every pasted line but the first starts a line of its own,
 * looking just like a message. Bruno and Carla became members of a chat
 * between two. Those lines belong to the message they were pasted into.
 */
import { parseString } from "whatsapp-chat-parser";

// The parser's own idea of a line that starts a message, with the parts that
// tell one way of writing it from another: the brackets, the seconds and what
// follows the time.
const HEADER =
  /^[\u200e\u200f]*(\[?)\d{1,4}[-/.]\s?\d{1,4}[-/.]\s?\d{1,4}[,.]?\s\D*?\d{1,2}[.:]\d{1,2}([.:]\d{1,2})?(?:\s[ap]\.?\s?m\.?)?\]?(\s-|:)?\s[^]+/i;

/**
 * How a line starts a message, or null. `style`: "[" (iPhone, copied
 * messages), "-" (Android), ":", or "" (just a date in a text).
 */
function readHeader(line) {
  const match = HEADER.exec(line);
  return (
    match && {
      style: match[1] || (match[3] ?? "").trim(),
      hasSeconds: match[2] !== undefined,
    }
  );
}

/** Marks a pasted line for the second parse. No text contains it: a Unicode noncharacter. */
const PASTED = "\ufdd0";
/** The longest message WhatsApp sends. Anything longer is no single message. */
const MAX_MESSAGE_LENGTH = 65536;
const DAY_MS = 24 * 60 * 60 * 1000;
const minuteOf = (time) => Math.floor(time / 60000);

/** The authors with at least one message that isn't a day or more out of order. */
function authorsInOrder(entries) {
  const authors = new Set();
  let latest = -Infinity;
  for (const { author, time } of entries) {
    if (time > latest - DAY_MS) authors.add(author);
    if (time > latest) latest = time;
  }
  return authors;
}

/**
 * The entries that were pasted into the message before them. A pasted message
 * is older than the one it was pasted into, and the chat goes on after that,
 * so only a run of lines that steps back in time is looked at. It is a paste when
 * - its lines are written unlike the export's own (Android's have no brackets), or
 * - the message before it itself starts with a copied message, or
 * - it steps back a day or more and names someone who never writes otherwise.
 */
function findPasted(entries) {
  const pasted = new Set();
  const ownStyle = entries[0]?.style;
  let known;

  for (let host = 0; host < entries.length - 1; host++) {
    const { time, author, message } = entries[host];
    const first = entries[host + 1];
    const quoted =
      author === null ? null : (readHeader(message)?.style ?? null);
    const foreign = first.style !== ownStyle;

    const belongs = (entry) => {
      if (entry.style !== first.style) return false;
      // No app writes a message like this: a date someone typed.
      if (foreign && entry.style === "") return true;
      if (!foreign) return entry.time < time;
      // Android's times have no seconds, a copied message's may.
      const minutes = minuteOf(time) - minuteOf(entry.time);
      return quoted === entry.style ? minutes >= 0 : minutes > 0;
    };

    let end = host + 1;
    let length = message.length;
    while (end < entries.length && belongs(entries[end])) {
      length += entries[end].message.length;
      // Two exports joined into one file, the older one last.
      if (length > MAX_MESSAGE_LENGTH) break;
      end++;
    }
    if (end === host + 1 || length > MAX_MESSAGE_LENGTH) continue;

    const run = entries.slice(host + 1, end);
    const isPaste =
      foreign ||
      quoted === first.style ||
      (first.time <= time - DAY_MS &&
        run.some(
          (entry) =>
            entry.author !== null &&
            !(known ??= authorsInOrder(entries)).has(entry.author),
        ));
    if (!isPaste) continue;
    for (let i = host + 1; i < end; i++) pasted.add(i);
    host = end - 1;
  }
  return pasted;
}

/**
 * The messages of a WhatsApp export, as whatsapp-chat-parser returns them,
 * plus `hasSeconds`: whether the line says when to the second. The parser
 * fills in ":00", which can't be told from a message sent on the minute.
 */
export async function parseWhatsAppExport(text) {
  const options = { parseAttachments: true };
  const messages = await parseString(text, options);

  const lines = text.split(/\r\n|\r|\n/);
  const starts = [];
  const headers = [];
  lines.forEach((line, index) => {
    const header = readHeader(line);
    if (!header) return;
    starts.push(index);
    headers.push(header);
  });
  // One message for each such line, or the parser reads lines differently now.
  if (starts.length !== messages.length) return messages;

  const pasted = findPasted(
    messages.map(({ date, author, message }, index) => ({
      time: date.getTime(),
      author,
      message,
      style: headers[index].style,
    })),
  );
  const withSeconds = (list, listHeaders) =>
    list.map((message, index) => ({
      ...message,
      hasSeconds: listHeaders[index].hasSeconds,
    }));
  if (!pasted.size) return withSeconds(messages, headers);

  // Parsed again rather than joined here: the pasted dates also took part in
  // working out whether the export writes the day or the month first.
  for (const index of pasted) {
    lines[starts[index]] = PASTED + lines[starts[index]];
  }
  const own = await parseString(lines.join("\n"), options);
  for (const message of own) {
    message.message = message.message.replaceAll(PASTED, "");
  }
  const ownHeaders = headers.filter((_, index) => !pasted.has(index));
  return own.length === ownHeaders.length ? withSeconds(own, ownHeaders) : own;
}
