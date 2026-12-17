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
