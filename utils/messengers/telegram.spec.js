import JSZip from "jszip";
import {
  detectMessenger,
  findsAttachment,
  importChatText,
  importZip,
  NO_CHAT_CHOSEN,
  pickChatFile,
  TELEGRAM_JSON_REQUIRED,
} from "./index";

const chat = {
  id: 1,
  type: "private_supergroup",
  name: "Trail plans",
  messages: [
    {
      type: "message",
      from: " Mia ",
      date: "2025-12-01T12:00:00",
      date_unixtime: "1764590400",
      text: ["Meet at ", { type: "bold", text: "noon" }, " 🥾"],
      edited: "2025-12-01T12:02:00",
    },
    {
      type: "message",
      from: "Noah",
      date_unixtime: "1764590460",
      text_entities: [{ type: "plain", text: "Here's the route" }],
      photo: "chats/chat_01/photos/route.jpg",
    },
    {
      type: "message",
      from: "Mia",
      date_unixtime: "1764590520",
      file: "chats/chat_01/voice_messages/voice.ogg",
      media_type: "voice_message",
    },
    {
      type: "service",
      date_unixtime: "1764590580",
      action: "edit_group_title",
    },
    {
      type: "message",
      from: "Noah",
      date_unixtime: "1764590640",
      file: "(File not included. Change data exporting settings to download.)",
      media_type: "voice_message",
    },
  ],
};

test("reads rich text, Unix dates, service messages and media references from Telegram JSON", async () => {
  const text = JSON.stringify(chat);
  expect(detectMessenger(text)).toBe("telegram");
  const result = await importChatText(text);
  expect(result).toMatchObject({
    messenger: "telegram",
    title: "Trail plans",
    isGroup: true,
  });
  expect(result.messages).toEqual([
    {
      date: new Date("2025-12-01T12:00:00Z"),
      hasSeconds: true,
      absolute_id: 0,
      author: "Mia",
      message: "Meet at noon 🥾 <This message was edited>",
    },
    expect.objectContaining({
      message:
        "<attached: photo chats/chat_01/photos/route.jpg>\nHere's the route",
      attachment: { fileName: "chats/chat_01/photos/route.jpg" },
    }),
    expect.objectContaining({
      message: "<attached: voice chats/chat_01/voice_messages/voice.ogg>",
      attachment: { fileName: "chats/chat_01/voice_messages/voice.ogg" },
    }),
    expect.objectContaining({ author: "System", message: "edit group title" }),
    expect.objectContaining({ message: "<voice omitted>" }),
  ]);
});

test("selects one conversation and only its exact media paths in an account ZIP", async () => {
  const other = {
    ...chat,
    id: 2,
    name: "Other chat",
    messages: [
      { ...chat.messages[1], photo: "chats/chat_02/photos/route.jpg" },
    ],
  };
  const zip = new JSZip();
  zip.file(
    "Telegram/result.json",
    JSON.stringify({ chats: { list: [chat, other] } }),
  );
  zip.file("Telegram/chats/chat_01/photos/route.jpg", "chosen photo");
  zip.file("Telegram/chats/chat_01/voice_messages/voice.ogg", "chosen audio");
  zip.file("Telegram/chats/chat_02/photos/route.jpg", "other photo");
  zip.file("Other/chats/chat_01/photos/route.jpg", "outside the export");
  await expect(importZip(zip)).rejects.toThrow(NO_CHAT_CHOSEN);

  const result = await importZip(zip, {
    chooseChat: async ([chosen]) => chosen,
  });
  expect(result.title).toBe("Trail plans");
  expect(result.media.map((file) => file.name)).toEqual([
    "Telegram/chats/chat_01/photos/route.jpg",
    "Telegram/chats/chat_01/voice_messages/voice.ogg",
  ]);
  expect(
    findsAttachment(
      result.messages[1].attachment.fileName,
      result.media.map((file) => file.name),
    ),
  ).toBe(true);
});

test("points Telegram HTML exports to JSON", async () => {
  const zip = new JSZip();
  zip.file("Telegram/messages.html", "<html></html>");
  await expect(importZip(zip)).rejects.toThrow(TELEGRAM_JSON_REQUIRED);
});

test("prefers a conversation log over another messenger's log attached to it", () => {
  expect(pickChatFile(["_chat.txt", "result.json"])).toBe("_chat.txt");
  expect(pickChatFile(["result.json", "files/WhatsApp Chat.txt"])).toBe(
    "result.json",
  );
});
