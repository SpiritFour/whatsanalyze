import fs from "node:fs";
import path from "node:path";
import JSZip from "jszip";
import {
  asZipIfNamedAsText,
  describeFileForAnalytics,
  firstLineShape,
  sniffFileKind,
  withRecognizedName,
} from "./fileKind";

const fixture = path.join(
  __dirname,
  "../tests/fixtures/importers/whatsapp/android-us-couple-without-media/export",
);
const chatText = () => {
  const [name] = fs.readdirSync(fixture).filter((f) => f.endsWith(".txt"));
  return fs.readFileSync(path.join(fixture, name), "utf8");
};
const zipped = async () => {
  const zip = new JSZip();
  zip.file("WhatsApp Chat with Jane.txt", chatText());
  return zip.generateAsync({ type: "uint8array" });
};
// A JPEG's first bytes, zero bytes included.
const jpeg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46]);

describe("sniffFileKind", () => {
  it("knows a zip by its first bytes, whatever it is called", async () => {
    const file = new File([await zipped()], "1000004711", { type: "" });
    expect(await sniffFileKind(file)).toBe("zip");
  });

  it("tells text from pictures and empty files", async () => {
    expect(await sniffFileKind(new File([chatText()], "chat"))).toBe("text");
    expect(await sniffFileKind(new File([jpeg], "IMG-0001"))).toBe("binary");
    expect(await sniffFileKind(new File([], "nothing"))).toBe("empty");
  });
});

describe("withRecognizedName", () => {
  it("names a zip Android handed over without ending or type", async () => {
    const bytes = await zipped();
    const file = await withRecognizedName(
      new File([bytes], "WhatsApp Chat with Jane", {
        type: "application/octet-stream",
      }),
    );
    expect(file.name).toBe("WhatsApp Chat with Jane.zip");
    expect(file.type).toBe("application/zip");
    // The content is the same zip, still readable.
    const zip = await JSZip.loadAsync(await file.arrayBuffer());
    expect(Object.keys(zip.files)).toEqual(["WhatsApp Chat with Jane.txt"]);
  });

  it("names a text export that came without ending or type", async () => {
    const file = await withRecognizedName(new File([chatText()], "export"));
    expect(file.name).toBe("export.txt");
    expect(file.type).toBe("text/plain");
    expect(await file.text()).toBe(chatText());
  });

  it("leaves files alone whose name says what they are, and pictures", async () => {
    const txt = new File(["hi"], "WhatsApp Chat with Jane.txt");
    expect(await withRecognizedName(txt)).toBe(txt);
    const zip = new File([await zipped()], "export.ZIP");
    expect(await withRecognizedName(zip)).toBe(zip);
    const picture = new File([jpeg], "IMG-0001", { type: "image/jpeg" });
    expect(await withRecognizedName(picture)).toBe(picture);
  });
});

describe("describeFileForAnalytics", () => {
  it("says ending, type and kind, never the name", async () => {
    const file = new File([await zipped()], "WhatsApp Chat with Jane", {
      type: "application/octet-stream",
    });
    const described = await describeFileForAnalytics(file);
    expect(described).toBe("none|octet-stream|zip");
    expect(described).not.toContain("Jane");
    expect(
      await describeFileForAnalytics(
        new File([jpeg], "IMG-0001.jpg", { type: "image/jpeg" }),
      ),
    ).toBe("jpg|image/jpeg|binary");
    expect(await describeFileForAnalytics(null)).toBeUndefined();
  });
});

describe("asZipIfNamedAsText", () => {
  it("opens a zip saved under the chat file's .txt name as a zip", async () => {
    const file = new File([await zipped()], "WhatsApp Chat with Jane.txt", {
      type: "text/plain",
    });
    const zip = await asZipIfNamedAsText(file);
    expect(zip.name).toBe("WhatsApp Chat with Jane.zip");
    expect(zip.type).toBe("application/zip");
    expect(zip.size).toBe(file.size);
  });

  it("leaves a real text file and a real zip as they are", async () => {
    const text = new File([chatText()], "chat.txt", { type: "text/plain" });
    expect(await asZipIfNamedAsText(text)).toBe(text);
    const zip = new File([await zipped()], "chat.zip");
    expect(await asZipIfNamedAsText(zip)).toBe(zip);
  });
});

describe("firstLineShape", () => {
  it("keeps the line's format and none of its words or numbers", async () => {
    const file = new File(
      ["\uFEFF\n[26.08.19, 17:47:03] Jane Doe: Привет 😀\nsecond line"],
      "chat.txt",
    );
    expect(await firstLineShape(file)).toBe("[99.99.99, 99:99:99] a a: a *");
  });

  it("marks the invisible direction mark iOS puts in front", async () => {
    const file = new File(["\u200e8/26/19, 17:47 - Jäne: hi"], "chat.txt");
    expect(await firstLineShape(file)).toBe("^9/99/99, 99:99 - a: a");
  });

  it("says nothing for an empty file", async () => {
    expect(await firstLineShape(new File([""], "chat.txt"))).toBeUndefined();
  });
});
