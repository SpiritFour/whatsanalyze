import { buildDigest, readerText } from "~/utils/ai/digest";

/**
 * The sender of a message pasted without WhatsApp's header. Already a
 * placeholder, so no word in the message gets renamed for matching it.
 */
const SENDER = "Person A";

/** What the paste box takes: a few messages copied together. */
export const PASTE_CHARS = 4_000;

/**
 * A line as WhatsApp copies or exports it: "[17.12.26, 09:14:05] Anna: hi"
 * (iOS), "17/12/2026, 9:14 am - Anna: hi" (Android), "[17/12, 9:14 am]
 * Anna: hi" (copied, no year). The sender and the text.
 */
const HEADER =
  /^‎?\[?\d{1,4}[./-]\d{1,2}(?:[./-]\d{1,4})?,?\s+\d{1,2}[:.]\d{2}(?:[:.]\d{2})?(?:\s?[ap]\.?\s?m\.?)?\]?\s*(?:[-–]\s*)?([^:\n]{1,50}?):\s(.*)$/i;

/** The pasted text as messages: by sender when it has WhatsApp's headers. */
function pastedMessages(text) {
  const messages = [];
  for (const line of text.split(/\r?\n/)) {
    const header = HEADER.exec(line);
    if (header) {
      messages.push({ author: header[1].trim(), message: header[2] });
    } else if (messages.length) {
      messages[messages.length - 1].message += `\n${line}`;
    } else {
      messages.push({ author: SENDER, message: line });
    }
  }
  const date = new Date();
  return messages.map((m) => ({ ...m, date }));
}

/**
 * Reply help without an export (pages/tools/what-to-reply.vue): the pasted
 * message(s), and the reader's draft if they have one, as a coach "paste"
 * turn for coachChatAi. Everything goes through buildDigest's anonymizer
 * like a chat: senders named in WhatsApp's headers become "Person A", "B", …
 * everywhere, and numbers, emails, links and IBANs are removed. Names
 * written only inside a message can't be: nothing says they are names.
 *
 * @param {string} message what they got
 * @param {string} [draft] what they'd like to answer; empty asks for a reply
 * @param {number} maxChars MAX_COACH_CHARS, for the draft
 * @returns {{ digest: object, names: Record<string, string>,
 *   history: { role: "user", content: string }[] } | null}
 *   null when nothing is left to send.
 */
export function pasteReplyRequest(message, draft, maxChars) {
  const text = String(message ?? "").trim();
  if (!text) return null;
  const pasted = pastedMessages(text);
  const { digest, names, anonymize } = buildDigest(pasted, PASTE_CHARS);
  const aliasOf = Object.fromEntries(
    Object.entries(names).map(([alias, name]) => [name, alias]),
  );
  // buildDigest cuts a message at 280 characters; pasted ones go whole,
  // the newest kept when they don't all fit.
  const lines = pasted
    .map((m) => {
      const said = readerText(anonymize, m.message, PASTE_CHARS);
      return said && `${aliasOf[m.author]}: ${said}`;
    })
    .filter(Boolean);
  while (lines.length > 1 && lines.join("\n").length > PASTE_CHARS) {
    lines.shift();
  }
  if (!lines.length) return null;
  digest.transcript = lines.join("\n").slice(-PASTE_CHARS);
  const content = readerText(anonymize, draft, maxChars) ?? "";
  return { digest, names, history: [{ role: "user", content }] };
}

/** Lowercase letters and digits, single-spaced: case, punctuation, spacing don't count. */
const plain = (text) =>
  String(text ?? "")
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/** Edits between two strings, or Infinity once past `max`. */
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return Infinity;
  // Only cells within `max` of the diagonal can stay under `max`, so only
  // those are counted, in two rows reused: O(length · max), no garbage.
  const far = max + 1;
  let row = new Uint16Array(b.length + 1).map((_, j) => Math.min(j, far));
  let next = new Uint16Array(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    const lo = Math.max(1, i - max);
    const hi = Math.min(b.length, i + max);
    next[lo - 1] = lo === 1 ? Math.min(i, far) : far;
    let best = next[lo - 1];
    for (let j = lo; j <= hi; j++) {
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      if (next[j] < best) best = next[j];
    }
    if (hi < b.length) next[hi + 1] = far;
    if (best > max) return Infinity;
    [row, next] = [next, row];
  }
  return row[b.length];
}

/** A chat message and a pasted one are the same, give or take a typo or a cut. */
function same(chat, pasted) {
  if (!chat || !pasted) return false;
  if (chat === pasted) return true;
  // Part of it pasted, or it pasted with others: long enough to mean it.
  if (pasted.length >= 8 && chat.includes(pasted)) return true;
  if (chat.length >= 8 && pasted.includes(chat)) return true;
  const longer = Math.max(chat.length, pasted.length);
  if (longer > 300 || Math.abs(chat.length - pasted.length) > longer * 0.2) {
    return false;
  }
  const max = Math.max(1, Math.round(longer * 0.1));
  return distance(chat, pasted, max) <= max;
}

/** How far back a pasted message is looked for: it's nearly always recent. */
const LOOK_BACK = 2_000;

/**
 * Which chat message a reply is for, to pick it in the whole chat: the
 * newest one the pasted text matches, else (with `fallback`) the newest one
 * not `mine`. -1 when there's none.
 */
export function guessReplyTo(messages, pasted, mine, fallback = true) {
  const pieces = pastedMessages(String(pasted ?? ""))
    .map((piece) => plain(piece.message))
    .filter(Boolean);
  let newest = -1;
  const oldest = Math.max(0, messages.length - LOOK_BACK);
  for (let i = messages.length - 1; i >= 0; i--) {
    if (mine(i)) continue;
    if (newest < 0) newest = i;
    if (!pieces.length || i < oldest) break;
    const text = plain(messages[i].message);
    if (pieces.some((piece) => same(text, piece))) return i;
  }
  return fallback ? newest : -1;
}
