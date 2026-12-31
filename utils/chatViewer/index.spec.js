import fs from "node:fs";
import path from "node:path";
import { importChatText } from "../messengers";
import {
  KINDS,
  NO_FILTERS,
  activeFilters,
  buildIndex,
  dayOfInput,
  fileKind,
  filterMessages,
  inSlices,
  lowerBound,
  messageBody,
  omittedKind,
  peopleIn,
  positionOfDay,
  searchMessages,
  yearsIn,
} from "./index";
import { RowHeights } from "./heights";

const FIXTURES = path.resolve(__dirname, "../../tests/fixtures");
const open = async (file) =>
  (await importChatText(fs.readFileSync(path.join(FIXTURES, file), "utf8")))
    .messages;
const GROUP =
  "importers/whatsapp/android-en-group-with-media/export/WhatsApp Chat with Hiking crew.txt";

const search = async (messages, index, query, shown = null) =>
  (await searchMessages(index, shown, query)).hits.map(
    (at) => messages[at].message,
  );
const filtered = (messages, index, filters) =>
  filterMessages(messages, index, { ...NO_FILTERS, ...filters });

describe("the chat viewer's index", () => {
  it("sorts a chat's media into kinds, stickers and contacts into none", async () => {
    const messages = await open(GROUP);
    const index = await buildIndex(messages);
    expect(index.counts).toEqual({
      media: 3,
      links: 1,
      voice: 1,
      documents: 1,
    });
    const names = (kinds) =>
      filtered(messages, index, { kinds }).map(
        (at) => messages[at].attachment?.fileName,
      );
    expect(names(["voice", "documents"])).toEqual([
      "PTT-20260307-WA0003.opus",
      "Trail-map.pdf",
    ]);
    expect(fileKind("00000008-STICKER-2026-03-01-09-05-30.webp")).toBe(0);
    expect(fileKind("photos/1.jpg")).toBe(KINDS.media);
  });

  it("knows what an export without media left out, where it says so", () => {
    expect(omittedKind("\u200eimage omitted")).toBe(KINDS.media);
    expect(omittedKind("\u200eAudio weggelassen")).toBe(KINDS.voice);
    expect(omittedKind("<document omitted>")).toBe(KINDS.documents);
    expect(omittedKind("<Media omitted>")).toBe(0);
    expect(omittedKind("the image omitted a lot")).toBe(0);
  });

  it("shows a caption without the line that names the file", async () => {
    const messages = await open(GROUP);
    const photo = messages.find(({ attachment }) => attachment);
    expect(messageBody(photo)).toBe("View from the top");
    expect(
      messageBody({
        message: "\u200e<attached: 1-PHOTO.jpg>",
        attachment: { fileName: "1-PHOTO.jpg" },
      }),
    ).toBe("");
  });

  it("filters by person and by days, both ends included", async () => {
    const messages = await open(GROUP);
    const index = await buildIndex(messages);
    expect(peopleIn(messages)).toEqual([
      "Mia Roth",
      "Noah Weber",
      "Leo Brandt",
    ]);
    const late = filtered(messages, index, {
      person: "Mia Roth",
      from: "2026-03-08",
      to: "2026-03-08",
    });
    expect(late.map((at) => messages[at].message)).toEqual([
      "Great hike everyone!\nSee you next month",
    ]);
    expect(filtered(messages, index, {})).toBeNull();
    expect(
      activeFilters({ person: "a", from: "", to: "b", kinds: ["voice"] }),
    ).toBe(3);
  });

  it("searches text, file names and written-out voice messages", async () => {
    const messages = await open(GROUP);
    const index = await buildIndex(messages, {
      transcripts: { "PTT-20260307-WA0003.opus": "Bin am Bahnhof" },
    });
    expect(await search(messages, index, "hike")).toHaveLength(1);
    expect(await search(messages, index, "trail-map")).toHaveLength(1);
    expect(await search(messages, index, "bahnhof")).toHaveLength(1);
    // Only what the filters left
    const none = filtered(messages, index, { person: "Leo Brandt" });
    expect(await search(messages, index, "hike", none)).toEqual([]);
  });

  it("counts the voice messages a search had to pass over", async () => {
    const messages = await open(GROUP);
    const unheard = async (transcripts) =>
      (
        await searchMessages(
          await buildIndex(messages, { transcripts }),
          null,
          "nowhere",
        )
      ).unheard;
    expect(await unheard({})).toBe(1);
    expect(await unheard({ "PTT-20260307-WA0003.opus": "Hallo" })).toBe(0);
  });

  it("opens every other messenger's messages", async () => {
    for (const file of [
      "importers/signal/android-all-chats/export/main.jsonl",
      "importers/line/ios-ja-couple/export/[LINE] 春香とのトーク.txt",
      "importers/kakaotalk/windows-en-couple/export/KakaoTalk_20260316_2210_00_000_Emma.txt",
    ]) {
      const { messages } = await importChatText(
        fs.readFileSync(path.join(FIXTURES, file), "utf8"),
        { chooseChat: async (chats) => chats[0] },
      );
      const index = await buildIndex(messages);
      expect(index.texts.filter(Boolean).length).toBeGreaterThan(1);
      expect(peopleIn(messages).length).toBeGreaterThan(0);
    }
  });

  it("finds a day, the next one after it, or the end", async () => {
    const messages = await open(GROUP);
    const index = await buildIndex(messages);
    const last = messages.length - 1;
    const at = (day) => positionOfDay(index, null, dayOfInput(day));
    expect(at("2020-01-01")).toBe(0);
    expect(at("2026-03-08")).toBe(last);
    expect(at("2030-01-01")).toBe(last);
    expect(yearsIn(index, null)).toEqual([{ year: 2026, position: 0 }]);
    expect(lowerBound([2, 5, 9], 6)).toBe(2);
  });

  it("gives the page back while it works, and stops when cancelled", async () => {
    const seen = [];
    const slow = (index) => {
      seen.push(index);
      const until = performance.now() + 0.5;
      while (performance.now() < until);
    };
    let other = false;
    setTimeout(() => (other = true), 0);
    expect(await inSlices(200, slow, () => other)).toBe(false);
    expect(seen.length).toBeLessThan(200);
  });
});

describe("the message list's row heights", () => {
  it("finds rows by height and follows measurements", () => {
    const rows = new RowHeights(1000, () => 50);
    expect(rows.total).toBe(50_000);
    expect(rows.offset(10)).toBe(500);
    expect(rows.rowAt(499)).toBe(9);
    expect(rows.rowAt(500)).toBe(10);
    rows.set(3, 80);
    expect(rows.offset(3)).toBe(150);
    expect(rows.offset(4)).toBe(230);
    expect(rows.total).toBe(50_030);
    expect(rows.rowAt(229)).toBe(3);
    expect(rows.rowAt(1e9)).toBe(999);
    expect(rows.rowAt(-5)).toBe(0);
  });
});
