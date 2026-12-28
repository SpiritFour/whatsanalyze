import { Chat } from "./transformChatData";

describe("Chat.removeSystemMessages", () => {
  it("drops system messages without swallowing the first real one", () => {
    const messages = [
      { author: "System", message: "Messages and calls are end-to-end..." },
      { author: "Jane Doe", message: "first real message" },
      { author: "John Doe", message: "second real message" },
    ];

    expect(Chat.removeSystemMessages(messages)).toEqual([
      { author: "Jane Doe", message: "first real message" },
      { author: "John Doe", message: "second real message" },
    ]);
  });
});

describe("Chat.getEmojiCloudData", () => {
  it("extracts and aggregates emojis before applying the display limit", async () => {
    const chat = Object.create(Chat.prototype);
    chat._maxWordsEmojiCloud = 2;
    chat._allWords = Promise.resolve([
      { word: "common", freq: 10 },
      { word: "hello😂", freq: 3 },
      { word: "goodbye😂", freq: 2 },
      { word: "wave👋", freq: 2 },
      { word: "rare👍", freq: 1 },
    ]);

    await expect(chat.getEmojiCloudData()).resolves.toEqual([
      { word: "😂", freq: 5 },
      { word: "👋", freq: 2 },
    ]);
  });

  it("ignores words where onlyEmoji returns false due to invalid unicode", async () => {
    const chat = Object.create(Chat.prototype);
    chat._maxWordsEmojiCloud = 2;
    chat._allWords = Promise.resolve([
      { word: "\ud83d", freq: 10 },
      { word: "wave👋", freq: 2 },
    ]);

    await expect(chat.getEmojiCloudData()).resolves.toEqual([
      { word: "👋", freq: 2 },
    ]);
  });
});

describe("Chat.match_emojys", () => {
  it("extracts most used emojis up to the termination limit", () => {
    const distribution = [
      ["hello", 10],
      ["😂", 5],
      ["world", 4],
      ["🎉", 3],
      ["🔥", 2],
      ["👍", 1],
    ];
    const emojis = Chat.match_emojys(distribution, 2);
    expect([...emojis]).toEqual(["😂", "🎉"]);
  });

  it("handles malformed Unicode and unpaired surrogates where onlyEmoji returns false", () => {
    const distribution = [
      ["\ud83d", 10],
      ["\ud7a0", 8],
      ["😂", 5],
      ["test", 3],
    ];
    const emojis = Chat.match_emojys(distribution, 3);
    expect([...emojis]).toEqual(["😂"]);
  });
});

describe("Chat message counting", () => {
  // Chat.removeSystemMessages is covered above; this is about every number on
  // the results page being drawn from that same set of messages.
  it("counts the same messages everywhere on the results page", async () => {
    const chat = new Chat([
      {
        date: new Date("2026-01-01T09:00:00Z"),
        author: "System",
        message: "Messages and calls are end-to-end encrypted.",
      },
      {
        date: new Date("2026-01-01T10:00:00Z"),
        author: "Alice",
        message: "first thing she said",
      },
      {
        date: new Date("2026-01-02T10:00:00Z"),
        author: "Bob",
        message: "hi",
      },
    ]);

    expect(chat.filterdChatObject.length).toBe(2);
    expect(chat.numPersonsInChat).toBe(2);

    const shareOfSpeech = await chat.getShareOfSpeech();
    const total = shareOfSpeech.datasets[0].data.reduce((a, b) => a + b, 0);
    expect(total).toBe(chat.filterdChatObject.length);
  });
});

describe("Chat.getAllWords", () => {
  it("leaves links and WhatsApp's own markers out of the word cloud", async () => {
    const message = "https://example.com/page <media omitted> pizza pizza";
    const chat = new Chat([
      { date: new Date(), author: "Alice", message },
      { date: new Date(), author: "Bob", message },
    ]);

    const words = (await chat.getAllWords()).map((entry) => entry.word);
    expect(words).toContain("pizza");
    expect(words).not.toContain("https://example.com/page");
    expect(words.some((word) => word.startsWith("<"))).toBe(false);
  });

  it("counts a word once however it was punctuated or capitalised", async () => {
    const message = "Pizza, pizza? pizza! PIZZA";
    const chat = new Chat([
      { date: new Date(), author: "Alice", message },
      { date: new Date(), author: "Bob", message },
    ]);

    const words = await chat.getAllWords();
    expect(words).toEqual([{ word: "pizza", freq: 8 }]);
  });

  it("drops stopwords and emoticons the word counter also drops", async () => {
    const message =
      "yes there is nice weather tomorrow ;) and pizza :P pour dans pizza";
    const chat = new Chat([
      { date: new Date(), author: "Alice", message },
      { date: new Date(), author: "Bob", message },
    ]);

    const words = (await chat.getAllWords()).map((entry) => entry.word);
    expect(words).toContain("pizza");
    expect(words).toContain("weather");
    // English and German come from the stopword packages, the other languages
    // from the shared hand-written list.
    expect(words).not.toContain("yes");
    expect(words).not.toContain("there");
    expect(words).not.toContain("pour");
    expect(words).not.toContain(";)");
    expect(words).not.toContain(":p");
  });

  it("keeps emoji intact for the emoji cloud", async () => {
    const message = "❤️ ❤️ 😂, 😂 pizza pizza";
    const chat = new Chat([
      { date: new Date(), author: "Alice", message },
      { date: new Date(), author: "Bob", message },
    ]);

    await expect(chat.getEmojiCloudData()).resolves.toEqual(
      expect.arrayContaining([
        { word: "❤️", freq: 4 },
        { word: "😂", freq: 4 },
      ]),
    );
  });
});

const said = (date, author, message = "hi") => ({ date, author, message });

describe("the timeline", () => {
  it("counts the last day when its messages came earlier in the day", async () => {
    const chat = new Chat([
      said(new Date(2026, 0, 1, 23), "Jane"),
      said(new Date(2026, 0, 3, 8), "John"),
      said(new Date(2026, 0, 3, 9), "John"),
    ]);
    const { labels, datasets } = await chat.getLineGraphData();
    expect(labels).toEqual(["2026-01-01", "2026-01-02", "2026-01-03"]);
    expect(datasets[0].data).toEqual([1, 0, 2]);
  });

  it("counts a chat of one message", async () => {
    const chat = new Chat([said(new Date(2026, 0, 1, 23), "Jane")]);
    const { datasets } = await chat.getLineGraphData();
    expect(datasets[0].data).toEqual([1]);
  });
});

describe("words and names that are also object properties", () => {
  it("counts the word constructor like any other", () => {
    const freq = Chat.createSortedFreqDict([
      { message: "constructor points constructor" },
      { message: "constructor points title" },
    ]);
    expect(freq.filter(([word]) => word)).toEqual([
      ["constructor", 3],
      ["points", 2],
      ["title", 1],
    ]);
  });

  it("reads a chat with someone called constructor", () => {
    const chat = new Chat([
      said(new Date(2026, 0, 1), "constructor"),
      said(new Date(2026, 0, 1), "__proto__"),
    ]);
    expect(chat.messagesPerPerson.map((person) => person.name)).toEqual([
      "constructor",
      "__proto__",
    ]);
  });
});

describe("colours", () => {
  /** `counts[i]` messages from person i, in the order they first wrote. */
  const group = (counts) =>
    new Chat(
      counts.flatMap((count, i) =>
        Array.from({ length: count }, () =>
          said(new Date(2026, 0, 1, 10, i), `P${i}`),
        ),
      ),
    );

  it("gives nobody the charts name the same colour", () => {
    for (const counts of [
      [20, 1, 2, 3, 4, 5, 6, 7, 30, 8, 9, 10],
      [9, 8, 7, 6, 5, 4, 3, 2, 1],
    ]) {
      const colors = group(counts).messagesPerPerson.map((p) => p.color);
      expect(new Set(colors).size).toBe(9);
    }
  });

  it("keeps the colour of Others for Others when more people are named", () => {
    const chat = group([12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
    chat.groupAfter = 10;
    const grey = chat.messagesPerPerson.filter((p) => p.color === "#64748b");
    expect(grey.map((p) => p.name)).toEqual(["Others"]);
  });

  it("keeps the order people first wrote in where the colours suffice", () => {
    const chat = group([1, 5]);
    expect(Object.keys(chat.personColorMap)).toEqual(["P0", "P1"]);
    expect(chat.personColorMap.P0).toBe("#21a68d");
  });
});
