import { chatFingerprint } from "~/utils/chatFingerprint";
import { revive, toStored } from "~/utils/library/months";
import { importChatText } from "~/utils/messengers";

const kakaoTalk = (...rows) => ["Date,User,Message", ...rows].join("\n");
const CHAT = kakaoTalk(
  '2026-03-14 06:49:07,"Alice","hi"',
  '2026-03-14 06:50:41,"Bob","hey"',
);

/** The chat as the pages hold it: its messages, and the app they came from. */
const open = async (text) => {
  const { messages, messenger } = await importChatText(text);
  return { chatObject: messages, messenger };
};

describe("a one-time purchase of a KakaoTalk chat", () => {
  it("made while the importer dropped the seconds still unlocks it", async () => {
    // What the importer without seconds and its fingerprint gave this export.
    expect(chatFingerprint(await open(CHAT))).toBe("tf4k0g");
  });

  it("unlocks it again, also as a copy saved without seconds", async () => {
    const chat = await open(CHAT);
    const purchase = chatFingerprint(chat);
    expect(chatFingerprint(await open(CHAT))).toBe(purchase);

    const saved = chat.chatObject.map(toStored).map((message) => ({
      ...message,
      date: Math.floor(message.date / 60_000) * 60_000,
    }));
    const reopened = { ...chat, chatObject: revive(saved) };
    expect(chatFingerprint(reopened)).toBe(purchase);
  });

  it.each([
    ["another minute", CHAT.replace("06:50:41", "06:51:41")],
    ["another text", CHAT.replace("hey", "hello")],
    ["another person", CHAT.replace("Bob", "Carol")],
    ["one more message", `${CHAT}\n2026-03-14 06:50:59,"Bob","hey"`],
  ])("unlocks no other chat: %s", async (_, other) => {
    expect(chatFingerprint(await open(other))).not.toBe(
      chatFingerprint(await open(CHAT)),
    );
  });
});

it("still tells other apps' chats apart by the second", async () => {
  const chat = (time) =>
    open(`[14/03/2026, ${time}] Alice: hi\n[14/03/2026, 09:12:00] Bob: hey`);
  expect(chatFingerprint(await chat("09:10:07"))).not.toBe(
    chatFingerprint(await chat("09:10:08")),
  );
});
