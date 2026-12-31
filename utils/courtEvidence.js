import { messageAttachments } from "./messageAttachments";
import moment from "moment";

/**
 * Building blocks for the court evidence PDF export.
 *
 * Everything in here is pure data shaping, deliberately free of jsPDF, so the
 * numbers that end up in front of a judge (line numbers, exhibit labels,
 * message counts, hashes) can be unit tested on their own.
 */

// Deletion notices are written in the language of the exporting phone, so
// counting them means matching the wording of every language we ship.
const DELETED_MESSAGE_PATTERNS = [
  /this message was deleted/i,
  /you deleted this message/i,
  /diese nachricht wurde gelöscht/i,
  /du hast diese nachricht gelöscht/i,
  /se eliminó este mensaje/i,
  /eliminaste este mensaje/i,
  /ce message a été supprimé/i,
  /vous avez supprimé ce message/i,
  /questo messaggio è stato eliminato/i,
  /hai eliminato questo messaggio/i,
  /esta mensagem foi apagada/i,
  /você apagou esta mensagem/i,
];

export const SYSTEM_SPEAKER = "[SYSTEM]";

const toDate = (value) => (value instanceof Date ? value : new Date(value));

/** No locale guesswork — courts compare timestamps. Seconds unless told not to. */
export function formatExactTimestamp(date, hasSeconds = true) {
  const parsed = toDate(date);
  if (!parsed || Number.isNaN(parsed.getTime())) return "";
  return moment(parsed).format(
    hasSeconds ? "YYYY-MM-DD HH:mm:ss" : "YYYY-MM-DD HH:mm",
  );
}

/**
 * How to print these messages' times: exactly as precise as the export has
 * them. The importer notes that on every message (`hasSeconds`), as one chat
 * can come from two exports. A chat saved on the device before it did only has
 * its dates to go by: seconds if any of those has some.
 */
function timestampsOf(messages, format = formatExactTimestamp) {
  const unnoted = messages.some(
    ({ hasSeconds, date }) =>
      hasSeconds === undefined && toDate(date).getSeconds() > 0,
  );
  const hasSeconds = (message) => message.hasSeconds ?? unnoted;
  return {
    hasSeconds,
    format: (message) => format(message.date, hasSeconds(message)),
  };
}

/** What the times in a chat are precise to: "seconds", "minutes" or "mixed". */
export function timePrecision(messages) {
  const { hasSeconds } = timestampsOf(messages);
  if (messages.every(hasSeconds)) return "seconds";
  return messages.some(hasSeconds) ? "mixed" : "minutes";
}

/**
 * When and where the PDF was produced, including the offset and the IANA zone
 * the timestamps above are printed in.
 */
export function formatExtractionTimestamp(date = new Date()) {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const stamp = moment(toDate(date));
  return `${stamp.format("YYYY-MM-DD HH:mm:ss")} (UTC${stamp.format("Z")}${
    zone ? ", " + zone : ""
  })`;
}

export function isDeletedMessage(message) {
  const text = message?.message || "";
  return DELETED_MESSAGE_PATTERNS.some((pattern) => pattern.test(text));
}

/**
 * Anything not written by a participant is a system notice: joins, leaves,
 * encryption notices, call entries. They stay in the transcript in full.
 */
export function isSystemMessage(message, participants) {
  const author = message?.author;
  if (!author || author.toLowerCase() === "system") return true;
  const known =
    participants instanceof Set ? participants : new Set(participants || []);
  return known.size > 0 && !known.has(author);
}

/** A-01 … A-99, B-01 …, and on to AA-01 for absurdly large chats. */
export function exhibitLabel(index) {
  const perLetter = 99;
  const number = String((index % perLetter) + 1).padStart(2, "0");
  let block = Math.floor(index / perLetter) + 1;
  let letters = "";
  while (block > 0) {
    letters = String.fromCharCode(65 + ((block - 1) % 26)) + letters;
    block = Math.floor((block - 1) / 26);
  }
  return `${letters}-${number}`;
}

export function fileExtension(fileName) {
  const parts = String(fileName || "").split(".");
  return parts.length > 1 ? parts.pop().toUpperCase() : "";
}

export function formatFileSize(bytes) {
  if (!Number.isFinite(bytes)) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/**
 * WhatsApp sprinkles left-to-right marks into exported lines and uses CRLF on
 * some platforms. Both would show up as boxes or double spacing in the PDF,
 * and neither carries meaning — but nothing else is touched: a court copy must
 * reproduce the message as exported.
 */
export function normalizeMessageText(text) {
  return (
    String(text ?? "")
      .replace(/‎|‏/g, "")
      .replace(/\r\n?/g, "\n")
      // the export file's final line break ends up on its last message
      .replace(/\n+$/, "")
  );
}

/**
 * Turns the parsed chat into numbered transcript rows plus the exhibit list
 * for the annex. Both are built in one pass so the exhibit label printed next
 * to a message is guaranteed to be the one listed in the annex.
 *
 * For an excerpt, `messages` start at `offset` in the complete `chat`: numbers
 * and exhibit labels stay those of the complete chat, and the precision of
 * the times is that of the whole source file. `language` (utils/courtDocument)
 * writes the times and the placeholders our importers left.
 */
export function buildTranscript(
  messages,
  participants = [],
  { chat = messages, offset = 0, language } = {},
) {
  const known = new Set(participants);
  const timestamps = timestampsOf(chat, language?.time);
  // Labels run through the complete chat, like the message numbers.
  let exhibitNumber = chat
    .slice(0, offset)
    .reduce((sum, message) => sum + messageAttachments(message).length, 0);
  const rows = [];
  const exhibits = [];
  let deleted = 0;
  let system = 0;

  messages.forEach((message, index) => {
    const isSystem = isSystemMessage(message, known);
    const row = {
      lineNumber: offset + index + 1,
      timestamp: timestamps.format(message),
      speaker: isSystem ? SYSTEM_SPEAKER : message.author,
      text: normalizeMessageText(
        [
          message.message,
          ...messageAttachments(message)
            .slice(1)
            .map(({ label, fileName }) => label || `<attached: ${fileName}>`),
        ]
          .filter(Boolean)
          .map((part) => language?.placeholders?.(part) ?? part)
          .join("\n"),
      ),
      isSystem,
      exhibit: null,
    };

    const labels = [];
    for (const { fileName } of messageAttachments(message)) {
      const exhibit = {
        label: exhibitLabel(exhibitNumber++),
        lineNumber: row.lineNumber,
        timestamp: row.timestamp,
        sender: row.speaker,
        fileName,
        fileType: fileExtension(fileName),
        // filled in by the renderer, which is the only place with the bytes
        sha256: null,
        size: null,
      };
      exhibits.push(exhibit);
      labels.push(exhibit.label);
    }
    if (labels.length) row.exhibit = labels.join(", ");

    if (isSystem) system += 1;
    if (isDeletedMessage(message)) deleted += 1;
    rows.push(row);
  });

  return {
    rows,
    exhibits,
    stats: {
      total: messages.length,
      media: exhibits.length,
      deleted,
      system,
      participants: known.size,
      timePrecision: timePrecision(chat),
      start: rows.length ? rows[0].timestamp : "",
      end: rows.length ? rows[rows.length - 1].timestamp : "",
    },
  };
}

/**
 * Who is in the chat, under the name or number WhatsApp exported them as.
 * `chat` and `language` as for buildTranscript.
 */
export function buildRoster(
  messages,
  participants = [],
  { chat = messages, language } = {},
) {
  const known = new Set(participants);
  const timestamps = timestampsOf(chat, language?.time);
  const roster = new Map();

  messages.forEach((message) => {
    if (isSystemMessage(message, known)) return;
    const entry = roster.get(message.author) || {
      name: message.author,
      messages: 0,
      first: "",
      last: "",
    };
    entry.messages += 1;
    const timestamp = timestamps.format(message);
    if (!entry.first) entry.first = timestamp;
    entry.last = timestamp;
    roster.set(message.author, entry);
  });

  return [...roster.values()].sort((a, b) => b.messages - a.messages);
}

/**
 * Messages per calendar month and person, from the first month of the chat to
 * the last. Months without a message are kept as zero rows: a gap in contact
 * is part of the record, and dropping it would hide it. For an excerpt the
 * months are those of its `period` ({ from, to } as YYYY-MM-DD).
 */
export function buildMonthlyCounts(messages, participants = [], period) {
  const known = new Set(participants);
  const counts = new Map();
  const people = [];

  messages.forEach((message) => {
    if (isSystemMessage(message, known)) return;
    const date = toDate(message.date);
    if (Number.isNaN(date.getTime())) return;
    const month = moment(date).format("YYYY-MM");
    if (!people.includes(message.author)) people.push(message.author);
    // No prototype: a contact saved as "constructor" is a name like any other.
    const row = counts.get(month) || Object.create(null);
    row[message.author] = (row[message.author] || 0) + 1;
    counts.set(month, row);
  });

  const keys = [
    ...counts.keys(),
    ...(counts.size && period
      ? [period.from.slice(0, 7), period.to.slice(0, 7)]
      : []),
  ].sort();
  if (!keys.length) return { people, months: [] };

  const months = [];
  for (
    let cursor = moment(keys[0], "YYYY-MM");
    cursor.format("YYYY-MM") <= keys[keys.length - 1];
    cursor.add(1, "month")
  ) {
    const month = cursor.format("YYYY-MM");
    const row = counts.get(month) || Object.create(null);
    const perPerson = people.map((person) => row[person] || 0);
    months.push({
      month,
      perPerson,
      total: perPerson.reduce((sum, count) => sum + count, 0),
    });
  }
  return { people, months };
}

/**
 * The exact text the fallback hash is computed over, so a recipient can
 * reproduce it from the printed transcript when the source file is gone.
 */
export function buildCanonicalTranscript(rows) {
  return rows
    .map(
      (row) =>
        `${row.lineNumber}\t${row.timestamp}\t${row.speaker}\t${row.text}`,
    )
    .join("\n");
}

export async function sha256Hex(data) {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) return null;
  const bytes =
    typeof data === "string" ? new TextEncoder().encode(data) : data;
  const digest = await subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

/** Hashes are unreadable in one run — print them in blocks of eight. */
export function formatHash(hash, groupsPerLine = 4) {
  if (!hash) return ["—"];
  const groups = hash.match(/.{1,8}/g) || [];
  const lines = [];
  for (let i = 0; i < groups.length; i += groupsPerLine) {
    lines.push(groups.slice(i, i + groupsPerLine).join(" "));
  }
  return lines;
}
