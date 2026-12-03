#!/usr/bin/env node
/**
 * Writes signal/android-all-chats/export/: a Signal "Export chat history"
 * folder, made up from start to finish, in the format Signal-Android 8.7
 * writes (LocalArchiver.exportPlaintext; frames from libsignal's
 * Backup.proto as protobuf JSON: uint64 as strings, bytes as base64, enums
 * by name, defaults left out).
 *
 * Run after changing it, and update expected.json beside it:
 *   node tests/fixtures/importers/signal/generate.mjs
 *
 * Times are wall-clock Berlin (UTC+1 in early March), which is the time
 * zone tests/importers runs in.
 */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "android-all-chats", "export");

/** Berlin wall-clock time in early March 2026 as Signal's epoch ms string. */
const at = (day, hh, mm, ss = 0) =>
  String(Date.UTC(2026, 2, day, hh - 1, mm, ss));

// Media: tiny stand-ins, named by Signal after their SHA-256.
const media = {
  photo: Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x01]),
  video: Buffer.concat([Buffer.from([0, 0, 0, 0x18]), Buffer.from("ftypmp42")]),
  voice: Buffer.from("made-up voice note"),
  gif: Buffer.from("made-up gif as mp4"),
  sticker: Buffer.from("RIFF\0\0\0\0WEBPVP8 "),
  pdf: Buffer.from("%PDF-1.4\n%made-up ticket\n"),
  groupPhoto: Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x02]),
};
const hash = (bytes) => crypto.createHash("sha256").update(bytes).digest();
// Android's MimeTypeMap extensions; the GIF is left out of files/ on purpose
// (an attachment that was never downloaded).
const written = {
  photo: "jpg",
  video: "mp4",
  voice: "aac",
  sticker: "webp",
  pdf: "pdf",
  groupPhoto: "jpg",
};

const pointer = (key, contentType, extra = {}) => ({
  contentType,
  locatorInfo: {
    plaintextHash: hash(media[key]).toString("base64"),
    size: media[key].length,
  },
  ...extra,
});

const frames = [];
const push = (frame) => frames.push(frame);
const item = (fields) => push({ chatItem: fields });
const incoming = { incoming: { dateReceived: "0", read: true } };
const outgoing = {
  outgoing: { sendStatus: [{ recipientId: "2", timestamp: "0", read: {} }] },
};

// BackupInfo first, then the account.
push({
  version: "1",
  backupTimeMs: at(10, 12, 0),
  currentAppVersion: "Signal Android 8.7.0",
  firstAppVersion: "Signal Android 6.40.0",
});
push({
  account: {
    profileKey: "AAAA",
    givenName: "Leo",
    familyName: "Brandt",
    accountSettings: { readReceipts: true, typingIndicators: true },
  },
});

// Recipients. Names are picked the way Signal shows them: a nickname, then
// the phone's contact name, then the person's own profile name, then the
// phone number.
push({ recipient: { id: "1", self: {} } });
push({
  recipient: {
    id: "2",
    contact: {
      aci: "AAAAAAAAAAAAAAAAAAAAAA==",
      profileGivenName: "Emma",
      profileFamilyName: "K.",
      systemGivenName: "Emma",
      systemFamilyName: "Kessler",
      profileSharing: true,
    },
  },
});
push({
  recipient: {
    id: "3",
    contact: { profileGivenName: "Noah", profileFamilyName: "Weber" },
  },
});
push({
  recipient: {
    id: "4",
    contact: {
      profileGivenName: "Maria",
      systemGivenName: "Maria",
      systemFamilyName: "Roth",
      nickname: { given: "Mia", family: "Roth" },
    },
  },
});
push({ recipient: { id: "5", contact: { e164: "4915550199" } } });
push({
  recipient: {
    id: "6",
    group: {
      masterKey: "AAAA",
      whitelisted: true,
      snapshot: { title: { title: "Hiking crew" }, version: 7 },
    },
  },
});
push({ recipient: { id: "7", releaseNotes: {} } });
push({
  recipient: {
    id: "8",
    distributionList: {
      distributionId: "AAAA",
      distributionList: { name: "My story", privacyMode: "ALL" },
    },
  },
});
push({ recipient: { id: "9", contact: { profileGivenName: "Ben" } } });

// Chats.
push({ chat: { id: "1", recipientId: "2", pinnedOrder: 1 } });
push({ chat: { id: "2", recipientId: "6" } });
push({ chat: { id: "3", recipientId: "1" } });
push({ chat: { id: "4", recipientId: "5", archived: true } });
push({ chat: { id: "5", recipientId: "7" } });
// A chat with nothing in it: nobody's chat to open.
push({ chat: { id: "6", recipientId: "9" } });

// Chat 1, Emma and Leo, 1:1.
const emma = (when, fields) =>
  item({ chatId: "1", authorId: "2", dateSent: when, ...incoming, ...fields });
const leo1 = (when, fields) =>
  item({ chatId: "1", authorId: "1", dateSent: when, ...outgoing, ...fields });
const text = (body, extra = {}) => ({
  standardMessage: { text: { body }, ...extra },
});

emma(at(1, 9, 0, 5), text("Good morning ☀️"));
leo1(at(1, 9, 1, 10), text("Morning! Coffee later?"));
emma(
  at(1, 9, 2),
  text("Yes!\nUsual place, 10:30?\nAnd bring the book 📚", {
    reactions: [{ emoji: "👍", authorId: "1", sentTimestamp: at(1, 9, 2, 30) }],
  }),
);
leo1(at(1, 9, 3, 30), {
  standardMessage: {
    text: { body: "Look what I found" },
    attachments: [
      {
        pointer: pointer("photo", "image/jpeg", {
          fileName: "IMG_0042.jpg",
          width: 800,
          height: 600,
        }),
        wasDownloaded: true,
      },
    ],
  },
});
emma(at(1, 9, 4), {
  standardMessage: {
    attachments: [
      { pointer: pointer("video", "video/mp4"), wasDownloaded: true },
    ],
  },
});
leo1(at(1, 9, 5), {
  standardMessage: {
    attachments: [
      {
        pointer: pointer("voice", "audio/aac", { audioDurationSeconds: 4.5 }),
        flag: "VOICE_MESSAGE",
        wasDownloaded: true,
      },
    ],
  },
});
emma(at(1, 9, 5, 30), {
  stickerMessage: {
    sticker: {
      packId: "AAAA",
      packKey: "AAAA",
      stickerId: 3,
      emoji: "😂",
      data: pointer("sticker", "image/webp"),
    },
  },
});
leo1(at(1, 9, 6), {
  standardMessage: {
    attachments: [{ pointer: pointer("gif", "video/mp4"), flag: "GIF" }],
  },
});
emma(at(1, 9, 7), {
  standardMessage: {
    attachments: [
      {
        pointer: pointer("pdf", "application/pdf", { fileName: "Ticket.pdf" }),
        wasDownloaded: true,
      },
    ],
  },
});
leo1(at(1, 9, 8), {
  contactMessage: {
    contact: {
      name: { givenName: "Noah", familyName: "Weber" },
      number: [{ value: "+49 30 5550100", type: "MOBILE" }],
    },
  },
});
emma(at(1, 9, 9), { remoteDeletedMessage: {} });
// Sent at 9:09:30 but stored after the message below: the importer orders
// by when a message was sent.
leo1(at(1, 9, 11), {
  ...text("See you at 10:30"),
  revisions: [
    {
      chatId: "1",
      authorId: "1",
      dateSent: at(1, 9, 10, 30),
      ...outgoing,
      ...text("See you at 10:00"),
    },
  ],
});
emma(at(1, 9, 9, 30), text("Can't wait"));
emma(at(1, 9, 12), { viewOnceMessage: {} });
leo1(at(1, 9, 13), {
  standardMessage: {
    text: { body: "Next week? https://example.com/trails" },
    linkPreview: [{ url: "https://example.com/trails", title: "Trails" }],
    quote: {
      targetSentTimestamp: at(1, 9, 2),
      authorId: "2",
      text: { body: "Yes!" },
      type: "NORMAL",
    },
  },
});
emma(at(1, 9, 14), {
  directStoryReplyMessage: { textReply: { text: { body: "Nice view!" } } },
});
// Things a WhatsApp export has no line for either: dropped.
emma(at(1, 9, 15), {
  directionless: {},
  updateMessage: { simpleUpdate: { type: "IDENTITY_UPDATE" } },
});
leo1(at(1, 9, 16), {
  updateMessage: {
    individualCall: {
      type: "VIDEO_CALL",
      direction: "OUTGOING",
      state: "ACCEPTED",
      startedCallTimestamp: at(1, 9, 16),
    },
  },
});
emma(at(2, 21, 45), text("haha that was fun 😂"));

// Chat 2, the Hiking crew group.
const group = (author, when, fields) =>
  item({
    chatId: "2",
    authorId: author,
    dateSent: when,
    ...(author === "1" ? outgoing : incoming),
    ...fields,
  });
group("6", at(5, 18, 0), {
  directionless: {},
  updateMessage: {
    groupChange: {
      updates: [{ groupCreationUpdate: { updaterAci: "AAAA" } }],
    },
  },
});
group("4", at(5, 18, 1), text("Who is in for Saturday? 🥾"));
group("3", at(5, 18, 2), text("Me!"));
group("1", at(5, 18, 2, 30), text("Count me in"));
group("2", at(5, 18, 3), text("Same 🙋‍♀️"));
group("4", at(5, 18, 4), {
  standardMessage: {
    attachments: [
      { pointer: pointer("groupPhoto", "image/jpeg"), wasDownloaded: true },
    ],
  },
});
group("1", at(5, 18, 5), {
  poll: {
    question: "Which trail?",
    options: [
      { option: "North ridge", votes: [{ voterId: "3", voteCount: 1 }] },
      { option: "Lake loop" },
    ],
  },
});
group("3", at(5, 18, 6), { adminDeletedMessage: { adminId: "4" } });
group("2", at(6, 7, 55), text("running late, sorry!"));

// Chat 3, Note to Self.
item({
  chatId: "3",
  authorId: "1",
  dateSent: at(3, 8, 0),
  ...outgoing,
  ...text("Buy rope"),
});

// Chat 4, someone known only by their number.
item({
  chatId: "4",
  authorId: "5",
  dateSent: at(4, 12, 0),
  ...incoming,
  ...text("Hi, is this Leo? Got your number from Mia"),
});
item({
  chatId: "4",
  authorId: "1",
  dateSent: at(4, 12, 5),
  ...outgoing,
  ...text("Yes, hi!"),
});

// Chat 5, Signal's release notes: nobody's chat.
item({
  chatId: "5",
  authorId: "7",
  dateSent: at(1, 8, 0),
  ...incoming,
  ...text("Welcome to Signal"),
});

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(
  path.join(out, "metadata.json"),
  JSON.stringify({
    version: 1,
    backupId: { iv: "AAAAAAAAAAAAAAAA", encryptedId: "AAAAAAAA" },
  }),
);
fs.writeFileSync(
  path.join(out, "main.jsonl"),
  frames.map((frame) => JSON.stringify(frame)).join("\n") + "\n",
);
for (const [key, ext] of Object.entries(written)) {
  const hex = hash(media[key]).toString("hex");
  const dir = path.join(out, "files", hex.slice(0, 2));
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${hex}.${ext}`), media[key]);
}
console.log(
  `Wrote ${frames.length} lines to ${path.relative(process.cwd(), out)}`,
);
