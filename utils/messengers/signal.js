/**
 * Signal's chat history export on Android, iOS, and Desktop writes a
 * folder, not a chat:
 *
 *   metadata.json
 *   main.jsonl         one JSON object per line
 *   files/ab/abcd….jpg the media, named after its SHA-256 (optional)
 *
 * main.jsonl is Signal's backup format (Backup.proto in signalapp/libsignal)
 * written as protobuf JSON: the first line is the BackupInfo ({"version":…}),
 * every line after it one Frame — `account`, `recipient`, `chat`, `chatItem`
 * and a few we ignore. uint64 fields are strings, bytes are base64, enums are
 * their names, and fields at their default value are left out.
 *
 * It holds every chat on the phone, so this returns all of them and the
 * caller picks one (utils/messengers/index.js). Each chat's messages come out
 * in the shape whatsapp-chat-parser gives the rest of the site, written the
 * way a WhatsApp export writes the same thing, so every chart, counter and
 * pattern in utils/wrapped/patterns.js reads them unchanged:
 *
 * - media: one row per message, with "<attached: name>" and a reference
 *   to each file, even when the message is an album;
 * - a deleted message: "This message was deleted";
 * - an edited one: the last version, ending in "<This message was edited>".
 */

/** Is this text Signal's main.jsonl? Only the first line is looked at. */
export function isSignalExport(text) {
  const firstLine = firstLineOf(text);
  if (!firstLine.startsWith("{")) return false;
  try {
    const info = JSON.parse(firstLine);
    if (info === null || typeof info !== "object") return false;
    // BackupInfo has a version and a backupTimeMs; a frame never does. An
    // export cut to its frames still starts with the account.
    return (
      ("version" in info && "backupTimeMs" in info) ||
      "account" in info ||
      "recipient" in info
    );
  } catch {
    return false;
  }
}

function firstLineOf(text) {
  const head = String(text ?? "")
    .slice(0, 4096)
    .replace(/^\uFEFF/, "");
  const end = head.indexOf("\n");
  return (end < 0 ? head : head.slice(0, end)).trim();
}

/** The name a person goes by, the way Signal itself picks it. */
function contactName(contact) {
  const join = (...parts) => parts.filter(Boolean).join(" ").trim();
  return (
    join(contact.nickname?.given, contact.nickname?.family) ||
    contact.systemNickname ||
    join(contact.systemGivenName, contact.systemFamilyName) ||
    join(contact.profileGivenName, contact.profileFamilyName) ||
    join(contact.sharedName?.given, contact.sharedName?.family) ||
    contact.username ||
    (contact.e164 ? `+${contact.e164}` : "")
  );
}

/** base64 (standard or url-safe) to lowercase hex, as Signal names media. */
export function base64ToHex(value) {
  if (!value) return "";
  const normalized = String(value).replace(/-/g, "+").replace(/_/g, "/");
  let binary;
  try {
    binary = atob(normalized);
  } catch {
    return "";
  }
  let hex = "";
  for (let i = 0; i < binary.length; i++) {
    hex += binary.charCodeAt(i).toString(16).padStart(2, "0");
  }
  return hex;
}

// What Android's MimeTypeMap answers for the types Signal sends, which is
// the extension the export gives each file.
const EXTENSIONS = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/gif": "gif",
  "image/webp": "webp",
  "image/heic": "heic",
  "image/heif": "heif",
  "video/mp4": "mp4",
  "video/3gpp": "3gp",
  "video/quicktime": "mov",
  "video/webm": "webm",
  "audio/aac": "aac",
  "audio/mp4": "m4a",
  "audio/x-m4a": "m4a",
  "audio/mpeg": "mp3",
  "audio/ogg": "ogg",
  "audio/opus": "opus",
  "application/pdf": "pdf",
  "text/x-signal-plain": "txt",
  "text/plain": "txt",
  "text/vcard": "vcf",
  "text/x-vcard": "vcf",
};

function extensionFor(pointer) {
  const type = String(pointer?.contentType || "").toLowerCase();
  if (EXTENSIONS[type]) return EXTENSIONS[type];
  const fromName = /\.([a-z0-9]{1,5})$/i.exec(pointer?.fileName || "");
  return fromName ? fromName[1].toLowerCase() : "";
}

/**
 * The name a message gives its file: the export's own name for it when we
 * know the files (`files/ab/<hash>.jpg` → "<hash>.jpg"), so the chat view and
 * the PDF find the bytes, and otherwise the best name there is.
 */
function attachmentName(pointer, fileIndex) {
  const hash = base64ToHex(pointer?.locatorInfo?.plaintextHash);
  if (hash && fileIndex?.has(hash)) return fileIndex.get(hash);
  const ext = extensionFor(pointer);
  if (hash) return ext ? `${hash}.${ext}` : hash;
  if (pointer?.fileName) return pointer.fileName;
  return ext ? `signal-attachment.${ext}` : "signal-attachment";
}

// The word that tells utils/wrapped/patterns.js mediaKind what the file was
// where its extension alone can't: a voice note and a song are both .m4a, a
// sticker and a photo both .webp, a GIF is an .mp4.
const FLAG_WORD = { VOICE_MESSAGE: "voice", GIF: "GIF" };

function attachedLine(name, kindWord) {
  return `<attached: ${kindWord ? `${kindWord} ` : ""}${name}>`;
}

const EDITED = "<This message was edited>";
const DELETED = "This message was deleted";

/**
 * One chat item as the site's message rows, or none for things a WhatsApp
 * export has no line for either (group changes, safety number changes,
 * payments, badges).
 */
function toMessages(item, author, fileIndex) {
  const date = new Date(Number(item.dateSent));
  if (Number.isNaN(date.getTime())) return [];

  // An edited message keeps its earlier versions in `revisions`; the item
  // itself is the latest one.
  const edited = Array.isArray(item.revisions) && item.revisions.length > 0;
  const withEdit = (text) => (edited ? `${text} ${EDITED}` : text);

  let message = null;
  let attachment;

  if (item.standardMessage) {
    const standard = item.standardMessage;
    const body = standard.text?.body || "";
    const attachments = (standard.attachments || []).filter((a) => a?.pointer);
    const files = attachments.map(({ pointer, flag }, index) => {
      const fileName = attachmentName(pointer, fileIndex);
      const label = attachedLine(fileName, FLAG_WORD[flag]);
      return {
        fileName,
        label:
          index && pointer.caption ? `${label}\n${pointer.caption}` : label,
      };
    });
    const caption = body || attachments[0]?.pointer.caption || "";
    const prefix = files[0]?.label || "";
    const text = [prefix, caption].filter(Boolean).join("\n");
    if (standard.longText || files.length) {
      return [
        {
          date,
          author,
          message: withEdit(text),
          ...(files.length
            ? { attachment: { fileName: files[0].fileName } }
            : {}),
          ...(files.length > 1
            ? { additionalAttachments: files.slice(1) }
            : {}),
          ...(standard.longText
            ? {
                signalLongText: {
                  fileName: attachmentName(standard.longText, fileIndex),
                  prefix,
                  edited,
                },
              }
            : {}),
        },
      ];
    }
    if (body) {
      message = withEdit(body);
    } else if (standard.linkPreview?.length) {
      message = standard.linkPreview[0].url || null;
    }
  } else if (item.stickerMessage) {
    const sticker = item.stickerMessage.sticker || {};
    const name = attachmentName(
      { contentType: "image/webp", ...sticker.data },
      fileIndex,
    );
    attachment = { fileName: name };
    message = attachedLine(name, "sticker");
  } else if (item.contactMessage) {
    const contact = item.contactMessage.contact || {};
    const name =
      [contact.name?.givenName, contact.name?.familyName]
        .filter(Boolean)
        .join(" ") || "contact";
    message = `<attached: ${name}.vcf>`;
  } else if (item.remoteDeletedMessage || item.adminDeletedMessage) {
    message = DELETED;
  } else if (item.viewOnceMessage) {
    message = "view once omitted";
  } else if (item.poll) {
    message = `POLL: ${item.poll.question || ""}`.trim();
  } else if (item.directStoryReplyMessage) {
    const reply = item.directStoryReplyMessage;
    message = reply.textReply?.text?.body || reply.emoji || null;
  }

  if (message === null) return [];

  return attachment
    ? [{ date, author, message, attachment }]
    : [{ date, author, message }];
}

/**
 * Every chat in a Signal export.
 *
 * @param {string} text main.jsonl
 * @param {{ fileIndex?: Map<string, string>, selfName?: string }} [options]
 *   fileIndex maps a file's SHA-256 (hex) to its name in the export, when
 *   the media came along; selfName names the person who exported when the
 *   export doesn't (it always should).
 * @returns {{ id: string, title: string, isGroup: boolean,
 *   messages: Array<{date: Date, author: string, message: string,
 *   attachment?: {fileName: string}}> }[]} most messages first
 */
export function parseSignalExport(text, options = {}) {
  const { fileIndex, selfName = "You" } = options;
  const recipients = new Map();
  const chats = new Map();
  const items = [];
  let accountName = "";

  const lines = String(text ?? "")
    .replace(/^\uFEFF/, "")
    .split("\n");
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    let frame;
    try {
      frame = JSON.parse(line);
    } catch {
      // A line Signal wrote that we can't read costs that line, not the chat.
      continue;
    }
    if (!frame || typeof frame !== "object") continue;
    if (frame.account) {
      accountName = [frame.account.givenName, frame.account.familyName]
        .filter(Boolean)
        .join(" ")
        .trim();
    } else if (frame.recipient) {
      recipients.set(String(frame.recipient.id), frame.recipient);
    } else if (frame.chat) {
      chats.set(String(frame.chat.id), frame.chat);
    } else if (frame.chatItem) {
      items.push(frame.chatItem);
    }
  }

  const me = accountName || selfName;
  const nameOf = (recipientId) => {
    const recipient = recipients.get(String(recipientId));
    if (!recipient) return "Unknown";
    if (recipient.self) return me;
    if (recipient.contact) return contactName(recipient.contact) || "Unknown";
    if (recipient.releaseNotes) return "Signal";
    return "Unknown";
  };

  const byChat = new Map();
  for (const item of items) {
    const chatId = String(item.chatId);
    const messages = toMessages(item, nameOf(item.authorId), fileIndex);
    if (!messages.length) continue;
    if (!byChat.has(chatId)) byChat.set(chatId, []);
    byChat.get(chatId).push(...messages);
  }

  const result = [];
  for (const [chatId, messages] of byChat) {
    const chat = chats.get(chatId);
    const recipient = chat ? recipients.get(String(chat.recipientId)) : null;
    // Signal's own announcements and the stories lists are nobody's chat.
    if (recipient?.releaseNotes || recipient?.distributionList) continue;

    const isGroup = Boolean(recipient?.group);
    const title = isGroup
      ? recipient.group.snapshot?.title?.title || "Signal group"
      : recipient?.self
        ? `${me} (Note to Self)`
        : chat
          ? nameOf(chat.recipientId)
          : "Signal chat";

    // The export is ordered by chat, and within one by when Signal stored
    // each message; the site reads a chat in the order it was sent.
    messages.sort((a, b) => a.date - b.date);
    result.push({ id: chatId, title, isGroup, messages });
  }

  return result.sort((a, b) => b.messages.length - a.messages.length);
}

/** The long-text file contains the full body, not just the missing suffix. */
export async function resolveSignalLongText(messages, readText) {
  const resolved = [];
  for (const message of messages) {
    const { signalLongText, ...row } = message;
    if (signalLongText) {
      const { fileName, prefix, edited } = signalLongText;
      let fullText;
      try {
        fullText = await readText?.(fileName);
      } catch {
        // Keep the inline prefix, but never present it as complete.
      }
      const editMark = edited ? ` ${EDITED}` : "";
      const body = editMark
        ? row.message.slice(0, -editMark.length)
        : row.message;
      row.message = (fullText || "").trim()
        ? [prefix, fullText].filter(Boolean).join("\n") + editMark
        : [body, "[Signal: full message text unavailable]"]
            .filter(Boolean)
            .join("\n") + editMark;
    }
    resolved.push(row);
  }
  return resolved;
}
