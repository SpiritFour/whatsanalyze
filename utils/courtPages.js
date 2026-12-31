import { chatDays } from "~/utils/chatDays";
import { messageAttachments } from "~/utils/messageAttachments";

/**
 * About how many pages a court transcript takes, for choosing a period
 * without making the document. From the length of the messages and the
 * sizes in utils/pdf/court.ts: the type is proportional, so it is an
 * estimate, close for messages in words. Photos take as much room as their
 * shape needs, so a chat with its photos gets none.
 */
const LINE_MM = 4.2;
const ROW_MM = 1.7;
/** Letters that fit a line of the message column on A4 (94 mm). */
const LINE_LETTERS = 58;
/** Letters that fit a line of the sender column, three lines at most. */
const SENDER_LETTERS = 18;
const COLUMN_MM = { a4: 94, letter: 100 };
/** A page's height between its margins and below the table's header. */
const PAGE_MM = { a4: 243, letter: 225 };
const EXHIBIT_MM = 14;
const MONTH_MM = 4.2;

/** Chinese, Japanese and Korean letters are twice as wide, emoji too. */
const WIDE =
  /[\u1100-\u11ff\u2e80-\ua4cf\uac00-\ud7ff\uf900-\ufaff\uff00-\uff60]|\p{Extended_Pictographic}/gu;

const lettersOf = (text) => text.length + (text.match(WIDE)?.length ?? 0);

/**
 * What every message takes, summed from the start of the chat, so any period
 * is one subtraction. Null where the chat has photos to print.
 */
export function measureChat(messages, paper = "a4", files = []) {
  // With and without the folder a zip keeps them in.
  const photos = new Set(
    files
      .map(({ name }) => name)
      .filter((name) => /\.(jpe?g|png)$/i.test(name))
      .flatMap((name) => [name, name.split("/").pop()]),
  );
  const perLine = (LINE_LETTERS * COLUMN_MM[paper]) / COLUMN_MM.a4;
  const rows = [0];
  const exhibits = [0];
  const photosUpTo = [0];
  for (const message of messages) {
    const attached = messageAttachments(message);
    let lines = attached.length ? 1 : 0;
    for (const line of String(message.message ?? "")
      .trimEnd()
      .split("\n")) {
      lines += Math.max(1, Math.ceil(lettersOf(line) / perLine));
    }
    const sender = Math.min(
      3,
      Math.ceil(lettersOf(message.author || "") / SENDER_LETTERS),
    );
    rows.push(rows.at(-1) + Math.max(lines, sender) * LINE_MM + ROW_MM);
    exhibits.push(exhibits.at(-1) + attached.length);
    photosUpTo.push(
      photosUpTo.at(-1) +
        attached.filter(({ fileName }) => photos.has(fileName)).length,
    );
  }
  return { rows, exhibits, photos: photosUpTo, pageHeight: PAGE_MM[paper] };
}

/** Pages for the messages from `first` to `last` (positions), or null. */
export function estimatePages(measured, messages, { first, last }) {
  const between = (sums) => sums[last + 1] - sums[first];
  if (first < 0 || between(measured.photos)) return null;
  const sheets = (height) => Math.ceil(height / measured.pageHeight);
  const { first: from, last: to } = chatDays(messages.slice(first, last + 1));
  const month = (day) => Number(day.slice(0, 4)) * 12 + Number(day.slice(5, 7));
  const months = from ? month(to) - month(from) + 1 : 0;
  return (
    1 + // cover
    sheets(between(measured.rows)) +
    sheets(between(measured.exhibits) * EXHIBIT_MM) +
    sheets(months * MONTH_MM) +
    1 // declaration
  );
}
