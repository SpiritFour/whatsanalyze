import "fake-indexeddb/auto";
import { IDBFactory } from "fake-indexeddb";
import { buildDigest } from "~/utils/ai/digest";
import { messageId, messageIndex } from "~/utils/ai/ask/citations";
import { SYSTEM_AUTHOR } from "~/utils/systemMessages";
import {
  addArtifact,
  closeLibrary,
  findUpdate,
  keepArtifact,
  listArtifacts,
  listChats,
  mergeMessages,
  readChat,
  saveChat,
  toStored,
  updateChat,
  updateSavedChat,
} from "./index";

/**
 * A newer export of a saved chat (docs/saved-chats.md, "Updating a saved
 * chat"). Made-up chats only.
 */

const MINUTE = 60_000;
const START = new Date(2024, 0, 1, 12, 0).getTime();

/** Messages `from`..`to` of one long made-up chat, as an export has them. */
const chat = (from, to, { authors = ["Alice Example", "Bob Example"] } = {}) =>
  Array.from({ length: to - from }, (_, k) => {
    const i = from + k;
    return {
      date: new Date(START + i * 7 * MINUTE),
      author: authors[i % authors.length],
      message: `message ${i}`,
      absolute_id: k,
    };
  });

const stored = (messages) => messages.map(toStored);
const texts = (messages) => messages.map((m) => m.message);

describe("mergeMessages", () => {
  test("the usual one: the export is the saved chat plus newer messages", () => {
    const saved = stored(chat(0, 50));
    const result = mergeMessages(saved, stored(chat(0, 80)));
    expect(result.added).toBe(30);
    expect(result.since).toBe(saved[49].date);
    expect(result.renamed).toEqual({});
    expect(texts(result.merged)).toEqual(texts(chat(0, 80)));
    // What was saved is untouched, and the order of the whole is kept.
    expect(result.merged.slice(0, 50)).toEqual(saved);
    expect(result.merged.map((m) => m.absolute_id)).toEqual(
      Array.from({ length: 80 }, (_, i) => i),
    );
  });

  test("an export whose oldest messages were cut off keeps them", () => {
    const saved = stored(chat(0, 60));
    const result = mergeMessages(saved, stored(chat(35, 90)));
    expect(result.added).toBe(30);
    expect(texts(result.merged)).toEqual(texts(chat(0, 90)));
    expect(result.merged.slice(0, 60)).toEqual(saved);
  });

  test("edited and deleted messages stay as they were saved", () => {
    const saved = stored(chat(0, 60));
    const incoming = chat(0, 75);
    incoming[10] = { ...incoming[10], message: "edited afterwards" };
    incoming[58] = { ...incoming[58], message: "This message was deleted" };
    incoming.splice(20, 2);
    const result = mergeMessages(saved, stored(incoming));
    expect(result.added).toBe(15);
    expect(texts(result.merged)).toEqual(texts(chat(0, 75)));
    expect(result.merged.slice(0, 60)).toEqual(saved);
  });

  test("no overlap is not this chat", () => {
    const saved = stored(chat(0, 60));
    // The same people, later, with nothing in common.
    expect(mergeMessages(saved, stored(chat(100, 160)))).toBeNull();
    // Too little in common: a handful of look-alike messages.
    expect(mergeMessages(saved, stored(chat(55, 160)))).toBeNull();
    expect(mergeMessages(saved, [])).toBeNull();
    expect(mergeMessages([], saved)).toBeNull();
  });

  test("a short saved chat needs all of its messages in the export", () => {
    const saved = stored(chat(0, 6));
    expect(mergeMessages(saved, stored(chat(0, 30))).added).toBe(24);
    expect(mergeMessages(saved, stored(chat(3, 30)))).toBeNull();
  });

  test("nothing new adds nothing", () => {
    const saved = stored(chat(0, 60));
    expect(mergeMessages(saved, stored(chat(0, 60))).added).toBe(0);
    expect(mergeMessages(saved, stored(chat(10, 40))).added).toBe(0);
    // An export that reaches further back adds nothing either: messages are
    // never put in front of the saved ones.
    const earlier = mergeMessages(stored(chat(20, 60)), stored(chat(0, 60)));
    expect(earlier.added).toBe(0);
    expect(texts(earlier.merged)).toEqual(texts(chat(20, 60)));
  });

  test("an export whose clock reads a minute off adds no message twice", () => {
    const saved = stored(chat(0, 60));
    const incoming = stored(chat(0, 70));
    incoming[59].date += MINUTE;
    const result = mergeMessages(saved, incoming);
    expect(result.added).toBe(10);
    expect(texts(result.merged)).toEqual(texts(chat(0, 70)));
  });

  test("a renamed contact is the same person, under the saved name", () => {
    const saved = stored(chat(0, 60));
    const result = mergeMessages(
      saved,
      stored(chat(0, 80, { authors: ["Alice Example", "Bob ❤️"] })),
    );
    expect(result.renamed).toEqual({ "Bob ❤️": "Bob Example" });
    expect(result.added).toBe(20);
    expect(new Set(result.merged.map((m) => m.author))).toEqual(
      new Set(["Alice Example", "Bob Example"]),
    );
  });

  test("WhatsApp's notices come along with the new messages only", () => {
    const notice = (i, message) => ({
      date: START + i * 7 * MINUTE + 1,
      author: SYSTEM_AUTHOR,
      message,
      absolute_id: 0,
    });
    const saved = stored(chat(0, 60));
    const incoming = stored(chat(0, 70));
    incoming.splice(65, 0, notice(64, "Alice changed the group name"));
    incoming.splice(5, 0, notice(4, "Messages are end-to-end encrypted"));
    const result = mergeMessages(saved, incoming);
    expect(result.added).toBe(10);
    expect(result.merged).toHaveLength(71);
    expect(texts(result.merged)).toContain("Alice changed the group name");
    expect(texts(result.merged)).not.toContain(
      "Messages are end-to-end encrypted",
    );
  });

  test("a citation still names the same message after the update", () => {
    const before = buildDigest(chat(0, 60), 10_000, { ids: true });
    const { merged } = mergeMessages(
      stored(chat(0, 60)),
      stored(chat(30, 120)),
    );
    const after = buildDigest(
      merged.map((m) => ({ ...m, date: new Date(m.date) })),
      10_000,
      { ids: true },
    );
    before.sources.forEach((source, index) => {
      const cited = after.sources[messageIndex(messageId(index))];
      expect(cited.message).toBe(source.message);
      expect(cited.author).toBe(source.author);
      expect(cited.date.getTime()).toBe(source.date.getTime());
    });
  });
});

describe("updating a saved chat", () => {
  const NOW = new Date(2026, 10, 3, 10, 0).getTime();
  const file = (name) => ({ name, size: 1234, sha256: `sha-${name}` });

  beforeEach(async () => {
    await closeLibrary();
    globalThis.indexedDB = new IDBFactory();
  });
  afterAll(() => closeLibrary());

  /** A saved chat with a "me", a reading, a coach conversation and a picture. */
  async function savedChat(messages = chat(0, 60)) {
    const { chat: record } = await saveChat(
      { messages, source: file("first.zip"), title: "WhatsApp Chat with Bob" },
      { now: NOW - 1000 },
    );
    await updateChat(record.id, { me: "Alice Example" });
    const reading = await addArtifact(
      record.id,
      "ai-reading",
      { report: { summary: "first" } },
      { now: NOW - 900 },
    );
    await keepArtifact(record.id, "coach", "r1", {
      turns: [{ reply: "[m3]" }],
    });
    await keepArtifact(record.id, "share-picture", "r1", { image: "data:x" });
    return { record, reading };
  }

  test("finds the saved chat a newer export continues, and what it adds", async () => {
    const { record } = await savedChat();
    await saveChat({
      messages: chat(0, 60, { authors: ["Alice Example", "Cara Example"] }).map(
        (m) => ({ ...m, message: `other ${m.message}` }),
      ),
    });
    const found = await findUpdate(await listChats(), chat(30, 100));
    expect(found.chat.id).toBe(record.id);
    expect(found.added).toBe(40);
    expect(found.since).toBe(chat(59, 60)[0].date.getTime());

    // The same chat again, an older part of it, or another chat: no update.
    expect(await findUpdate(await listChats(), chat(0, 60))).toBeNull();
    expect(await findUpdate(await listChats(), chat(0, 40))).toBeNull();
    expect(await findUpdate(await listChats(), chat(200, 300))).toBeNull();
  });

  test("adds only the new messages and keeps everything else", async () => {
    const { record, reading } = await savedChat();
    const before = await listArtifacts(record.id);

    const done = await updateSavedChat(
      record.id,
      { messages: chat(30, 100), source: file("second.zip") },
      { now: NOW },
    );

    expect(done.added).toBe(40);
    expect(texts(done.messages)).toEqual(texts(chat(0, 100)));
    const chats = await listChats();
    expect(chats).toHaveLength(1);
    const [after] = chats;
    expect(after.id).toBe(record.id);
    expect(after.title).toBe("Bob");
    expect(after.me).toBe("Alice Example");
    expect(after.createdAt).toBe(record.createdAt);
    expect(after.updatedAt).toBe(NOW);
    expect(after.counts.messages).toBe(100);
    expect(after.lastDate).toBe(chat(99, 100)[0].date.getTime());
    expect(after.firstDate).toBe(record.firstDate);
    expect(after.sources.map((s) => s.name)).toEqual([
      "first.zip",
      "second.zip",
    ]);
    // Readings (with their date), the coach conversation and the picture.
    const kept = await listArtifacts(record.id);
    expect(kept).toEqual(before);
    expect(kept.find((a) => a.id === reading.id).createdAt).toBe(NOW - 900);
    // And it reads back whole, in order.
    const { messages } = await readChat(record.id);
    expect(texts(messages)).toEqual(texts(chat(0, 100)));
  });

  test("the export it was updated from is recognized afterwards", async () => {
    const { record } = await savedChat();
    await updateSavedChat(
      record.id,
      { messages: chat(30, 100), source: file("second.zip") },
      { now: NOW },
    );
    const again = await findUpdate(
      await listChats(),
      chat(30, 100),
      file("second.zip"),
    );
    expect(again).toEqual({ chat: (await listChats())[0], merged: true });
  });

  test("remembers a renamed contact", async () => {
    const { record } = await savedChat();
    const done = await updateSavedChat(record.id, {
      messages: chat(0, 80, { authors: ["Alice Example", "Bob ❤️"] }),
    });
    expect(done.chat.aliases).toEqual({ "Bob ❤️": "Bob Example" });
    expect(done.chat.participants).toEqual(["Alice Example", "Bob Example"]);
  });

  test("an export that is not this chat changes nothing", async () => {
    const { record } = await savedChat();
    const before = await readChat(record.id);
    expect(
      await updateSavedChat(record.id, { messages: chat(200, 300) }),
    ).toBeNull();
    expect(
      await updateSavedChat(record.id, { messages: chat(0, 60) }),
    ).toBeNull();
    expect(await updateSavedChat("gone", { messages: chat(0, 80) })).toBeNull();
    expect(await readChat(record.id)).toEqual(before);
  });

  test("a failed write leaves the saved chat as it was", async () => {
    const { record } = await savedChat();
    const before = await readChat(record.id);
    const put = IDBObjectStore.prototype.put;
    // The disk fills up while the months are being written.
    let puts = 0;
    IDBObjectStore.prototype.put = function (...args) {
      if (++puts === 2) throw new DOMException("full", "QuotaExceededError");
      return put.apply(this, args);
    };
    try {
      await expect(
        updateSavedChat(record.id, { messages: chat(0, 4000) }),
      ).rejects.toThrow("full");
    } finally {
      IDBObjectStore.prototype.put = put;
    }
    expect(await readChat(record.id)).toEqual(before);
    expect(await listArtifacts(record.id)).toHaveLength(3);
  });
});
