import JSZip from "jszip";
import { wrongFileOf } from "./wrongFile";

const bytes = (...parts) =>
  new Uint8Array(
    parts.flatMap((part) =>
      typeof part === "string"
        ? Array.from(part, (char) => char.charCodeAt(0))
        : part,
    ),
  );
const zeros = new Array(40).fill(0);
const JPEG = bytes([0xff, 0xd8, 0xff, 0xe0, 0, 0x10], "JFIF", zeros);
const ftyp = (brand) => bytes([0, 0, 0, 0x18], `ftyp${brand}`, zeros);
const file = (content, name, type = "") => new File([content], name, { type });
const zipOf = async (files) => {
  const zip = new JSZip();
  for (const [name, text] of Object.entries(files)) zip.file(name, text);
  return zip.generateAsync({ type: "uint8array" });
};
const kindOf = async (picked, message = "unsupported_file_type") =>
  (await wrongFileOf(new Error(message), [picked].flat()))?.kind ?? null;

describe("wrongFileOf", () => {
  it.each([
    ["photo", JPEG, "IMG_1234.jpg", "image/jpeg"],
    ["photo", JPEG, "1000004711", "application/octet-stream"],
    ["photo", bytes([0x89], "PNG", zeros), "Screenshot", ""],
    ["photo", ftyp("heic"), "IMG_1.HEIC", ""],
    ["photo", bytes("BM", zeros), "scan.bmp", ""],
    ["video", ftyp("isom"), "VID.mp4", "video/mp4"],
    ["video", ftyp("qt  "), "clip", ""],
    ["audio", ftyp("M4A "), "voice", ""],
    ["audio", ftyp("mp42"), "voice.m4a", "audio/mp4"],
    ["audio", bytes("OggS", zeros), "PTT-1.opus", ""],
    ["audio", bytes("OggS", zeros), "PTT-1", "application/octet-stream"],
    ["pdf", bytes("%PDF-1.4\n", zeros), "Chat.pdf", "application/pdf"],
    // No zero byte in it, so it was read as text and named so.
    ["pdf", bytes("%PDF-1.4\nobj"), "Chat.txt", "text/plain"],
  ])("knows a %s by its content or name (%#)", async (kind, ...picked) => {
    expect(await kindOf(file(...picked))).toBe(kind);
  });

  it("names several screenshots, but not a mix with something else", async () => {
    const shot = file(JPEG, "a.jpg", "image/jpeg");
    expect(await kindOf([shot, shot], "no_chat_file")).toBe("photo");
    const notes = file("Buy milk", "notes.txt", "text/plain");
    expect(await kindOf([shot, notes], "no_messages")).toBeNull();
  });

  it("leaves text, unknown files and other failures to the general message", async () => {
    const notes = file("Buy milk", "notes.txt", "text/plain");
    expect(await kindOf(notes, "no_messages")).toBeNull();
    expect(await kindOf(file("Buy milk", "x.jpg", "image/jpeg"))).toBeNull();
    expect(await kindOf(file(bytes(zeros), "data.bin"))).toBeNull();
    expect(await kindOf([], "_undefined_shared_file")).toBeNull();
    const zip = file(await zipOf({ "chat.txt": "hi" }), "chat.zip");
    expect(await kindOf(zip, "no_messages")).toBeNull();
    expect(await kindOf(zip, "Array buffer allocation failed")).toBeNull();
    expect(await kindOf(zip, "Encrypted zip are not supported")).toBeNull();
  });

  it("tells a zip that was cut off from one without a chat", async () => {
    const whole = await zipOf({ "a.txt": "hi ".repeat(200) });
    const cut = file(whole.slice(0, -30), "WhatsApp Chat.zip");
    const error = await JSZip.loadAsync(await cut.arrayBuffer()).catch(
      (e) => e,
    );
    expect((await wrongFileOf(error, [cut])).kind).toBe("brokenZip");
    expect(await kindOf(file("", "Chat.zip"), "empty_zip")).toBe("brokenZip");
    expect(
      await kindOf(
        file(await zipOf({ "a.jpg": "x" }), "Photos.zip"),
        "No chat export found inside this ZIP archive.",
      ),
    ).toBe("noChatZip");
  });

  it("says which of Meta's apps an HTML export is from", async () => {
    const appOf = async (picked) =>
      wrongFileOf(new Error("meta_json_required"), [picked]);
    const inbox = "messages/inbox/riley_1/message_1.html";
    for (const [folder, app] of [
      ["your_instagram_activity", "instagram"],
      ["your_facebook_activity", "facebook-messenger"],
      ["export", null],
    ]) {
      const zip = await zipOf({ [`${folder}/${inbox}`]: "<html>" });
      expect(await appOf(file(zip, "download.zip"))).toEqual({
        kind: "metaHtml",
        app,
      });
    }
    expect(
      await wrongFileOf(new Error("telegram_json_required"), [
        file("<html>", "messages.html"),
      ]),
    ).toEqual({ kind: "telegramHtml", app: "telegram" });
  });
});
