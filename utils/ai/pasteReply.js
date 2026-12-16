import { buildDigest, readerText } from "~/utils/ai/digest";

/**
 * The pasted message as its sender in the transcript. Already the
 * placeholder, so no word in the message gets renamed for matching it.
 */
const SENDER = "Person A";

/**
 * Reply help without an export (pages/tools/what-to-reply.vue): one pasted
 * message, and the reader's draft if they have one, as a coach "reply" turn
 * for coachChatAi. Both go through buildDigest's anonymizer like any chat,
 * so numbers, emails, links and IBANs are removed the same way. Names inside
 * them can't be: nothing says which words are names.
 *
 * @param {string} message what they got
 * @param {string} [draft] what they'd like to answer
 * @param {number} maxChars MAX_COACH_CHARS, for the message and the draft each
 * @returns {{ digest: object, names: Record<string, string>,
 *   history: { role: "user", content: string }[] } | null}
 *   null when nothing is left to send.
 */
export function pasteReplyRequest(message, draft, maxChars) {
  const text = String(message ?? "").trim();
  if (!text) return null;
  const { digest, names, anonymize } = buildDigest(
    [{ author: SENDER, message: text, date: new Date() }],
    maxChars,
  );
  const incoming = readerText(anonymize, text, maxChars);
  if (!incoming) return null;
  // buildDigest cuts a message at 280 characters; a pasted one is sent whole.
  digest.transcript = `${digest.firstDate} ${SENDER}: ${incoming}`;
  // The coach rewrites a draft; with none, it is asked for one.
  const content =
    readerText(anonymize, draft, maxChars) ??
    `(No draft yet. Write the reply to ${SENDER}'s message for me.)`;
  return { digest, names, history: [{ role: "user", content }] };
}
