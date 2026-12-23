import { isSystemMessage } from "~/utils/courtEvidence";

/**
 * How the chat PDF counts messages: like the site, only what a participant
 * wrote. WhatsApp's own notices ("Messages are end-to-end encrypted", "Anna
 * added Ben") are printed, but are nobody's message.
 */

/** The messages somebody in the chat wrote. */
export function writtenMessages(messages, participants) {
  const known = new Set(participants);
  return messages.filter((message) => !isSystemMessage(message, known));
}

/**
 * Where each page of `size` written messages starts. Notices belong to the
 * page they follow and take none of its places, so the free preview's "first
 * 100 messages" are 100 messages.
 */
export function pageStarts(messages, participants, size) {
  if (!messages.length) return [];
  const known = new Set(participants);
  const starts = [0];
  let written = 0;
  messages.forEach((message, index) => {
    if (isSystemMessage(message, known)) return;
    if (written > 0 && written % size === 0) starts.push(index);
    written += 1;
  });
  return starts;
}
