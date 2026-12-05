/**
 * The Signal parser's own rules. What whole exports come out as (every
 * message type, groups, media, each upload shape) is checked by the
 * importer suite in tests/importers against tests/fixtures/importers/signal.
 */
import fs from "fs";
import path from "path";
import { base64ToHex, isSignalExport, parseSignalExport } from "./signal";

const fixture = fs.readFileSync(
  path.join(
    __dirname,
    "../../tests/fixtures/importers/signal/android-all-chats/export/main.jsonl",
  ),
  "utf8",
);

/** A minimal export: BackupInfo, the account, and the given frames. */
const exportOf = (...frames) =>
  [
    { version: "1", backupTimeMs: "1772000000000" },
    { account: { givenName: "Leo" } },
    { recipient: { id: "1", self: {} } },
    ...frames,
  ]
    .map((frame) => JSON.stringify(frame))
    .join("\n");

const chatWith = (contact) =>
  exportOf(
    { recipient: { id: "2", contact } },
    { chat: { id: "1", recipientId: "2" } },
    {
      chatItem: {
        chatId: "1",
        authorId: "2",
        dateSent: "1772000000000",
        incoming: {},
        standardMessage: { text: { body: "hi" } },
      },
    },
  );

describe("isSignalExport", () => {
  it("knows Signal's main.jsonl by its first line", () => {
    expect(isSignalExport(fixture)).toBe(true);
    expect(isSignalExport("﻿" + fixture)).toBe(true);
  });

  it("leaves WhatsApp exports and other JSON alone", () => {
    expect(isSignalExport("[14.03.26, 18:00:00] Emma: Hey Leo!")).toBe(false);
    expect(isSignalExport("14/03/2026, 18:00 - Emma: Hey")).toBe(false);
    expect(isSignalExport('{"messages": []}')).toBe(false);
    expect(isSignalExport('{"version": 2}')).toBe(false);
    expect(isSignalExport("{not json")).toBe(false);
    expect(isSignalExport("")).toBe(false);
  });
});

describe("parseSignalExport", () => {
  it.each([
    ["a nickname", { nickname: { given: "Mia" }, systemGivenName: "Maria" }],
    ["the phone's nickname", { systemNickname: "Mia", systemGivenName: "M" }],
    [
      "the phone's contact name",
      { systemGivenName: "Mia", profileGivenName: "Maria" },
    ],
    ["their profile name", { profileGivenName: "Mia", username: "mia.01" }],
    ["a shared name", { sharedName: { given: "Mia" }, username: "mia.01" }],
    ["their username", { username: "Mia", e164: "4915550100" }],
  ])("names a person by %s first", (_, contact) => {
    const [chat] = parseSignalExport(chatWith(contact));
    expect(chat.messages[0].author).toBe("Mia");
    expect(chat.title).toBe("Mia");
  });

  it("names someone known only by their number by it", () => {
    const [chat] = parseSignalExport(chatWith({ e164: "4915550100" }));
    expect(chat.title).toBe("+4915550100");
  });

  it("names the exporter from the account, or as told", () => {
    const text = exportOf(
      { chat: { id: "1", recipientId: "1" } },
      {
        chatItem: {
          chatId: "1",
          authorId: "1",
          dateSent: "1772000000000",
          outgoing: {},
          standardMessage: { text: { body: "note" } },
        },
      },
    );
    expect(parseSignalExport(text)[0].messages[0].author).toBe("Leo");
    const anonymous = text.replace('{"account":{"givenName":"Leo"}}', "{}");
    expect(
      parseSignalExport(anonymous, { selfName: "Me" })[0].messages[0].author,
    ).toBe("Me");
  });

  it("names media after the files that came with the export", () => {
    const chats = parseSignalExport(fixture);
    const photo = chats[0].messages.find((m) =>
      m.attachment?.fileName.endsWith(".jpg"),
    );
    const hash = photo.attachment.fileName.replace(/\.jpg$/, "");
    const [renamed] = parseSignalExport(fixture, {
      fileIndex: new Map([[hash, `${hash}.jpeg`]]),
    });
    expect(
      renamed.messages.some((m) => m.attachment?.fileName === `${hash}.jpeg`),
    ).toBe(true);
  });

  it("preserves every attachment in message order with the shared caption once", () => {
    const dateSent = "1772000000000";
    const text = exportOf(
      { chat: { id: "1", recipientId: "1" } },
      {
        chatItem: {
          chatId: "1",
          authorId: "1",
          dateSent,
          outgoing: {},
          revisions: [{}],
          standardMessage: {
            text: { body: "Shared caption" },
            attachments: [
              { pointer: { fileName: "photo.jpg" } },
              {},
              { flag: "VOICE_MESSAGE", pointer: { fileName: "audio.aac" } },
              { pointer: { fileName: "map.png", caption: "Map caption" } },
            ],
          },
        },
      },
    );
    const [chat] = parseSignalExport(text);
    const date = new Date(Number(dateSent));
    expect(chat.messages).toEqual([
      {
        date,
        author: "Leo",
        message:
          "<attached: photo.jpg>\nShared caption <This message was edited>",
        attachment: { fileName: "photo.jpg" },
      },
      {
        date,
        author: "Leo",
        message: "<attached: voice audio.aac>",
        attachment: { fileName: "audio.aac" },
      },
      {
        date,
        author: "Leo",
        message: "<attached: map.png>\nMap caption",
        attachment: { fileName: "map.png" },
      },
    ]);
  });

  it("skips lines it cannot read instead of failing the chat", () => {
    const broken = fixture.replace(
      '{"chat":{"id":"2"',
      '{"chat":{"id":"2"BROKEN',
    );
    const titles = parseSignalExport(broken).map((c) => c.title);
    // The group's chat frame is gone, so its title falls back.
    expect(titles).toContain("Signal chat");
    expect(titles).toContain("Emma Kessler");
  });
});

describe("base64ToHex", () => {
  it("reads standard and url-safe base64", () => {
    expect(base64ToHex("3q2+7w==")).toBe("deadbeef");
    expect(base64ToHex("3q2-7w==")).toBe("deadbeef");
    expect(base64ToHex("")).toBe("");
  });
});
