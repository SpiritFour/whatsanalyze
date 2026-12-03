import fs from "fs";
import path from "path";
import { base64ToHex, isSignalExport, parseSignalExport } from "./signal";
import { isDeleted, isMedia, mediaKind, wasEdited } from "../wrapped/patterns";
import { markSystemMessages } from "../systemMessages";

// Made up from start to finish: Leo exported, Emma and Noah are contacts.
const fixture = fs.readFileSync(
  path.join(__dirname, "../../tests/fixtures/signal/main.jsonl"),
  "utf8",
);
const PHOTO_HASH =
  "55c64d0fcd6f9d5f7c828093857e3fdfda68478bb4e9bd24d481ef391c7804e8";

describe("isSignalExport", () => {
  it("knows Signal's main.jsonl by its first line", () => {
    expect(isSignalExport(fixture)).toBe(true);
    expect(isSignalExport("\uFEFF" + fixture)).toBe(true);
  });

  it("leaves WhatsApp exports and other JSON alone", () => {
    expect(
      isSignalExport(
        "[14.03.26, 18:00:00] Emma: Hey Leo!\n[14.03.26, 18:01:00] Leo: Hi",
      ),
    ).toBe(false);
    expect(isSignalExport("14/03/2026, 18:00 - Emma: Hey")).toBe(false);
    expect(isSignalExport('{"messages": []}')).toBe(false);
    expect(isSignalExport("{not json")).toBe(false);
    expect(isSignalExport("")).toBe(false);
  });
});

describe("parseSignalExport", () => {
  const chats = parseSignalExport(fixture);

  it("returns every chat but Signal's own announcements, biggest first", () => {
    expect(chats.map((c) => c.title)).toEqual(["Emma Kessler", "Hiking crew"]);
    expect(chats[0].isGroup).toBe(false);
    expect(chats[1].isGroup).toBe(true);
  });

  it("names people the way Signal does, and the exporter from the account", () => {
    const authors = new Set(
      chats.flatMap((c) => c.messages.map((m) => m.author)),
    );
    // Emma's name from the phone's contacts wins over her profile's "Emma K.";
    // Noah has only a profile name.
    expect([...authors].sort()).toEqual(["Emma Kessler", "Leo Brandt", "Noah"]);
  });

  it("orders messages by when they were sent", () => {
    const dates = chats[0].messages.map((m) => m.date.getTime());
    expect(dates).toEqual([...dates].sort((a, b) => a - b));
    expect(chats[0].messages[0].message).toBe(
      "Hey Leo! Are we still on for tonight? 😊",
    );
    expect(chats[0].messages[2].message).toBe(
      "(sent before the photo, stored later)",
    );
  });

  it("drops chat updates, which a WhatsApp export has no line for either", () => {
    expect(chats[0].messages).toHaveLength(8);
    expect(chats[0].messages.some((m) => /IDENTITY/.test(m.message))).toBe(
      false,
    );
  });

  it("writes media the way the site's patterns already read", () => {
    const [emma] = chats;
    const photo = emma.messages.find((m) =>
      m.attachment?.fileName.startsWith(PHOTO_HASH),
    );
    expect(photo.attachment.fileName).toBe(`${PHOTO_HASH}.jpg`);
    expect(photo.message).toBe(
      `<attached: ${PHOTO_HASH}.jpg>\nLook what I found`,
    );
    expect(isMedia(photo)).toBe(true);
    expect(mediaKind(photo)).toBe("photo");

    const kinds = emma.messages.filter(isMedia).map(mediaKind);
    expect(kinds).toEqual(["photo", "voice", "sticker"]);
  });

  it("marks deleted and edited messages like WhatsApp does", () => {
    const texts = chats[0].messages.map((m) => m.message);
    expect(texts.filter(isDeleted)).toHaveLength(1);
    const edited = texts.filter(wasEdited);
    expect(edited).toEqual(["haha see you there <This message was edited>"]);
  });

  it("keeps polls in a group as a line of their own", () => {
    expect(chats[1].messages.map((m) => m.message)).toEqual([
      "Who is in for Saturday?",
      "POLL: Which trail?",
    ]);
  });

  it("names media after the files that came with the export", () => {
    const index = new Map([[PHOTO_HASH, `${PHOTO_HASH}.jpeg`]]);
    const [emma] = parseSignalExport(fixture, { fileIndex: index });
    expect(
      emma.messages.some(
        (m) => m.attachment?.fileName === `${PHOTO_HASH}.jpeg`,
      ),
    ).toBe(true);
  });

  it("needs no author fixing afterwards", () => {
    const messages = markSystemMessages(chats.flatMap((c) => c.messages));
    expect(messages.every((m) => m.author !== "System")).toBe(true);
  });

  it("skips lines it cannot read instead of failing the chat", () => {
    const broken = fixture.replace(
      '{"chat":{"id":"2"',
      '{"chat":{"id":"2"BROKEN',
    );
    const result = parseSignalExport(broken);
    // The group's chat frame is gone, so its title falls back.
    expect(result.map((c) => c.title)).toEqual(["Emma Kessler", "Signal chat"]);
  });
});

describe("base64ToHex", () => {
  it("reads standard and url-safe base64", () => {
    expect(base64ToHex("3q2+7w==")).toBe("deadbeef");
    expect(base64ToHex("3q2-7w==")).toBe("deadbeef");
    expect(base64ToHex("")).toBe("");
  });
});
