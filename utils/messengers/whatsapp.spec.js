import { parseString } from "whatsapp-chat-parser";
import { parseWhatsAppExport } from "./whatsapp";

const authors = async (text) =>
  (await parseWhatsAppExport(text)).map(({ author }) => author);

/** Read as whatsapp-chat-parser alone reads it: nothing was pasted. */
async function expectUntouched(text) {
  const messages = await parseWhatsAppExport(text);
  // What this parser adds; whatsapp-chat-parser doesn't say.
  for (const message of messages) delete message.hasSeconds;
  expect(messages).toEqual(await parseString(text, { parseAttachments: true }));
}

describe("parseWhatsAppExport", () => {
  it("keeps messages that arrived late as messages", async () => {
    await expectUntouched(
      [
        "[14/03/2026, 09:10:00] Ana: one",
        "[14/03/2026, 09:08:00] Rui: sent while offline",
        "[14/03/2026, 09:11:00] Ana: two",
        "[12/03/2026, 09:11:00] Rui: two days late",
        "[14/03/2026, 09:12:00] Rui: three",
      ].join("\n"),
    );
  });

  it("keeps both halves of an Android and an iPhone export joined into one", async () => {
    await expectUntouched(
      [
        "13/03/2026 09:10 - Ana: old phone",
        "13/03/2026 09:11 - Rui: ok",
        "[14/03/2026, 09:08:00] Ana: new phone",
        "[14/03/2026, 09:08:30] Rui: nice",
        "[14/03/2026, 09:09:00] Ana: yes",
      ].join("\n"),
    );
  });

  it("does not take an older export joined at the end for one pasted message", async () => {
    const old = Array.from(
      { length: 900 },
      (_, i) =>
        `[01/02/2026, ${String(8 + Math.floor(i / 60)).padStart(2, "0")}:${String(i % 60).padStart(2, "0")}:00] Zoe: ${"x".repeat(100)}`,
    );
    const text = ["[14/03/2026, 09:08:00] Ana: hi", ...old].join("\n");
    const result = await authors(text);
    expect(result.filter((author) => author === "Zoe")).toHaveLength(900);
  });

  it("ends a paste where the chat goes on, in the same minute", async () => {
    expect(
      await authors(
        [
          "14/03/2026 09:10 - Ana: [14/03/2026, 09:09:10] Bruno: a",
          "[14/03/2026, 09:10:05] Carla: b",
          "14/03/2026 09:10 - Rui: c",
        ].join("\n"),
      ),
    ).toEqual(["Ana", "Rui"]);
  });

  it("reads month-first dates right despite older pasted ones", async () => {
    const messages = await parseWhatsAppExport(
      [
        "3/9/26, 8:15 AM - Ana: hi",
        "3/10/26, 8:15 AM - Ana: look",
        "[3/1/26, 8:15:00 AM] Bruno: pasted",
        "3/11/26, 8:16 AM - Rui: ok",
      ].join("\r\n"),
    );
    expect(messages.map(({ author }) => author)).toEqual(["Ana", "Ana", "Rui"]);
    expect(messages[2].date.getMonth()).toBe(2);
    expect(messages[1].message).toBe(
      "look\n[3/1/26, 8:15:00 AM] Bruno: pasted",
    );
  });

  it.each([
    ["Android", "14/03/2026, 09:10 - Ana: hi", false],
    ["Android, 12-hour", "3/14/26, 9:10\u202fPM - Ana: hi", false],
    ["iPhone", "[14/03/2026, 09:10:00] Ana: hi", true],
    ["iPhone, 12-hour", "[3/14/26, 9:10:00\u202fPM] Ana: hi", true],
    ["iPhone, dots", "\u200e[14.03.26, 09.10.00] Ana: hi", true],
    ["times in the text", "14/03/2026, 09:10 - Ana: at 09:10:30", false],
  ])("tells whether the times have seconds: %s", async (_, line, expected) => {
    const [message] = await parseWhatsAppExport(line);
    expect(message.hasSeconds).toBe(expected);
  });

  it("goes by the export's own lines, not the pasted ones", async () => {
    const messages = await parseWhatsAppExport(
      [
        "14/03/2026 21:10 - Ana: look",
        "[14/03/2026, 18:00:05] Bruno: pasted",
        "14/03/2026 21:12 - Rui: ok",
      ].join("\n"),
    );
    expect(messages.map(({ hasSeconds }) => hasSeconds)).toEqual([
      false,
      false,
    ]);
  });

  it("reads an empty text as no messages", async () => {
    expect(await parseWhatsAppExport("")).toEqual([]);
  });
});
