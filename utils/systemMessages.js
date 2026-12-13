// Every WhatsApp export opens with the end-to-end-encryption notice. Android exports it
// without an author, like every other system line ("X added Y", "You changed the group
// name"), and whatsapp-chat-parser gives those `author: null`. iOS attributes the notice
// to the chat partner instead, which made it render as the first person's first message
// (#406). Everything downstream already skips the "System" author, so we relabel these
// messages once, right after parsing, instead of filtering them in every analysis.
export const SYSTEM_AUTHOR = "System";

// The notice is exported in the language of the phone that created it, so match the
// languages the site itself supports.
const systemMessagePatterns = [
  /end-to-end encrypted/i, // en
  /ende-zu-ende-verschlüsselt/i, // de
  /cifrados de extremo a extremo/i, // es
  /chiffrés de bout en bout/i, // fr
  /(?:criptografad|encriptad)[ao]s (?:de )?ponta a ponta/i, // pt-BR / pt-PT
  /crittografati end-to-end/i, // it
];

export function isSystemMessage(message) {
  // iOS prefixes generated messages with a left-to-right mark
  const normalized = String(message ?? "")
    .replace(/\u200e/g, "")
    .trim();
  return systemMessagePatterns.some((pattern) => pattern.test(normalized));
}

/**
 * Authors that are bots, not people: WhatsApp's built-in assistant writes into
 * a chat under this name when someone asks it something. Counting it gave
 * groups an extra "participant" in every analysis and AI reading.
 */
const BOT_AUTHORS = new Set(["meta ai"]);

const LRM = "\u200e";
const startsWithLrm = (message) => String(message ?? "").startsWith(LRM);

export function markSystemMessages(messages) {
  // iOS writes a group's own events ("X created group", "X added Y", "You
  // changed this group's icon") under the group's name, as if the group were
  // a member, each with a left-to-right mark in front. Only the encryption
  // notice was caught, so the group showed up as a person. The notice's
  // author is that stand-in when everything they "wrote" carries the mark:
  // in a chat between two, iOS puts the notice under the partner, who also
  // writes real messages.
  const noticeAuthors = new Set(
    messages
      .filter((m) => m.author != null && isSystemMessage(m.message))
      .map((m) => m.author),
  );
  const groupStandIns = new Set(
    [...noticeAuthors].filter((author) =>
      messages
        .filter((m) => m.author === author)
        .every((m) => startsWithLrm(m.message)),
    ),
  );

  messages.forEach((message) => {
    // A null author crashed the PDF export (jsPDF measures the author's name).
    if (
      message.author == null ||
      isSystemMessage(message.message) ||
      groupStandIns.has(message.author) ||
      BOT_AUTHORS.has(String(message.author).trim().toLowerCase())
    ) {
      message.author = SYSTEM_AUTHOR;
    }
  });
  return messages;
}
