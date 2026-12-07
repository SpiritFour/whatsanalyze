import JSZip from "jszip";
import { importChatText, importFacebookArchive, importZip } from "./index";
import { FACEBOOK_JSON_REQUIRED, facebookText } from "./facebook";

const row = (sender_name, timestamp_ms, extra) => ({
  sender_name,
  timestamp_ms,
  ...extra,
});
const thread = (title, messages) => ({
  title,
  participants: [{ name: "Renée" }, { name: "Jo" }],
  messages,
});
const root = "your_facebook_activity/messages/inbox";
const room = `${root}/weekend_1`;
const voice = `${room}/audio/voice.mp4`;

test("repairs byte-escaped Unicode and keeps intact Unicode", () => {
  expect(facebookText("Renée RadosÅ\u0082aw ð\u009f\u0098\u0080 世界")).toBe(
    "Renée Radosław 😀 世界",
  );
});

test("reads secure-storage camelCase JSON and its audio attachment metadata", async () => {
  const parsed = await importChatText(
    JSON.stringify({
      threadName: "Weekends",
      participants: ["Renée", "Jo"],
      messages: [
        { senderName: "Jo", timestamp: 1764590401, isUnsent: true },
        {
          senderName: "Renée",
          timestamp: 1764590400000,
          text: "Hello",
          media: [{ uri: "media/clip.mp4", mimeType: "audio/mp4" }],
        },
      ],
    }),
  );
  expect(parsed).toMatchObject({
    messenger: "facebook-messenger",
    title: "Weekends",
  });
  expect(parsed.messages).toEqual([
    expect.objectContaining({
      author: "Renée",
      message: "<attached: voice media/clip.mp4>\nHello",
      attachment: { fileName: "media/clip.mp4" },
    }),
    expect.objectContaining({
      author: "Jo",
      message: "This message was deleted",
    }),
  ]);
});

test("joins numbered shards, sorts chronologically, and maps only the selected chat's media", async () => {
  const zip = new JSZip();
  zip.file(
    `export/${room}/message_1.json`,
    JSON.stringify(
      thread("Weekend plans", [
        row("Jo", 1764590403000, { audio_files: [{ uri: voice }] }),
        row("RenÃ©e", 1764590402000, { content: "See you soon" }),
      ]),
    ),
  );
  zip.file(
    `export/${room}/message_2.json`,
    JSON.stringify(
      thread("Weekend plans", [
        row("Jo", 1764590401000, { content: "First message" }),
      ]),
    ),
  );
  zip.file(`export/${voice}`, "audio bytes");
  zip.file(
    `export/${root}/other_2/message_1.json`,
    JSON.stringify(
      thread("Other chat", [
        row("Jo", 1764590400000, { content: "Other private chat" }),
      ]),
    ),
  );
  zip.file(`export/${root}/other_2/audio/voice.mp4`, "other audio");

  const parsed = await importZip(zip, {
    chooseChat: async (chats) => {
      expect(
        chats.map(({ title, messageCount }) => [title, messageCount]),
      ).toEqual([
        ["Weekend plans", 3],
        ["Other chat", 1],
      ]);
      return chats[0];
    },
  });
  expect(parsed.messages.map(({ message }) => message)).toEqual([
    "First message",
    "See you soon",
    `<attached: voice ${voice}>`,
  ]);
  expect(parsed.messages[1].author).toBe("Renée");
  expect(parsed.media.map(({ name }) => name)).toEqual([`export/${voice}`]);
  expect(parsed.selectedMedia.map(({ name }) => name)).toEqual([voice]);
});

test("points numbered HTML exports to Messenger's JSON option", async () => {
  const files = [
    {
      name: "messages/inbox/jo/message_1.html",
      text: async () => "<html></html>",
    },
  ];
  await expect(importFacebookArchive(files)).rejects.toThrow(
    FACEBOOK_JSON_REQUIRED,
  );
});

test("recognizes a named secure-storage JSON log alongside text and JSON attachments", async () => {
  const zip = new JSZip();
  zip.file(
    "Weekend chat.json",
    JSON.stringify({
      threadName: "Weekends",
      participants: ["Renée", "Jo"],
      messages: [
        {
          senderName: "Renée",
          timestamp: 1764590400000,
          media: [{ uri: "media/notes.txt" }, { uri: "media/message_1.json" }],
        },
      ],
    }),
  );
  zip.file("media/notes.txt", "Meeting notes");
  zip.file("media/message_1.json", "{}");

  const parsed = await importZip(zip);
  expect(parsed.messenger).toBe("facebook-messenger");
  expect(parsed.media.map(({ name }) => name)).toEqual([
    "media/notes.txt",
    "media/message_1.json",
  ]);
});

test("keeps a WhatsApp import when a document has a Messenger HTML filename", async () => {
  const zip = new JSZip();
  zip.file("_chat.txt", "12/1/25, 12:00 - Jo: Hello");
  zip.file("message_1.html", "<html></html>");

  const parsed = await importZip(zip);
  expect(parsed.messenger).toBe("whatsapp");
  expect(parsed.messages).toHaveLength(1);
});
