import { collectSocialStats } from "~/utils/social/cardData";
import { Chat } from "~/utils/transformChatData";
import { emojisIn, rankEmojis } from "./emoji";

describe("emojisIn", () => {
  it.each(["❤️", "☺️", "♥️", "✌️", "☹️", "☀️", "✈️", "☎️", "❣️", "🕊️"])(
    "counts %s, with and without its variation selector",
    (emoji) => {
      expect(emojisIn(emoji)).toEqual([emoji]);
      expect(emojisIn(emoji.replace("\uFE0F", ""))).toEqual([emoji]);
      expect(emojisIn(emoji.replace("\uFE0F", "\uFE0E"))).toEqual([emoji]);
    },
  );

  it.each(["😂", "🩷", "⭐", "❤️‍🔥", "👩‍❤️‍👨", "🏳️‍🌈", "👨‍👩‍👧‍👦", "🤦‍♀️", "👁️‍🗨️", "🇩🇪", "🏴󠁧󠁢󠁥󠁮󠁧󠁿"])(
    "keeps %s in one piece",
    (emoji) => {
      expect(emojisIn(emoji)).toEqual([emoji]);
      expect(emojisIn(emoji + emoji)).toEqual([emoji, emoji]);
    },
  );

  it("takes every skin tone for the same emoji", () => {
    expect(emojisIn("👍🏽👍👍🏿")).toEqual(["👍", "👍", "👍"]);
    expect(emojisIn("✌🏽")).toEqual(["✌️"]);
    expect(emojisIn("🤦🏽‍♀️")).toEqual(["🤦‍♀️"]);
    expect(emojisIn("🧑🏽‍❤️‍🧑🏻")).toEqual(["🧑‍❤️‍🧑"]);
  });

  it("spells a joined heart like the joined one with a selector", () => {
    expect(emojisIn("❤\u200D🔥")).toEqual(["❤️‍🔥"]);
  });

  it.each([
    ..."©®™ℹ#*7→←↔➡⬅▶◀■▪‼⁉♀♂★♪€",
    ..."©®™ℹ➡⬇↔▶‼♀".split("").map((sign) => `${sign}\uFE0F`),
    "123",
    "1️⃣",
    "#️⃣",
    "24,95€",
    "hello",
    "",
    "\ud83d",
  ])("leaves the text sign %s out", (sign) => {
    expect(emojisIn(sign)).toEqual([]);
  });

  it("finds emojis next to letters", () => {
    expect(emojisIn("love❤️you😂😂")).toEqual(["❤️", "😂", "😂"]);
  });
});

describe("rankEmojis", () => {
  it("adds up every spelling of the heart", () => {
    expect(
      rankEmojis([
        ["😂", 4],
        ["❤", 2],
        ["❤️", 2],
        ["you❤❤️", 1],
      ]),
    ).toEqual([
      { emoji: "❤️", count: 6 },
      { emoji: "😂", count: 4 },
    ]);
  });
});

describe("a couple whose favourite emoji is the red heart", () => {
  const said = [
    ["Mia", "good night ❤️"],
    ["Mia", "love you ❤"],
    ["Mia", "❤️❤️ sleep well"],
    ["Mia", "haha 😂"],
    ["Mia", "™ 1️⃣ → fine"],
    ["Ben", "me too ❤️ 🇧🇷"],
    ["Ben", "👩‍❤️‍👨 ☺️ ☺️"],
  ];
  const chat = new Chat(
    said.map(([author, text], i) => ({
      author,
      date: new Date(1735725600000 + i * 3600000),
      message: text,
    })),
  );

  it("puts it first on the emoji card", () => {
    const [mia, ben] = collectSocialStats(chat).people;
    expect(mia.emojis).toEqual([
      { emoji: "❤️", count: 4 },
      { emoji: "😂", count: 1 },
    ]);
    expect(ben.emojis[0]).toEqual({ emoji: "☺️", count: 2 });
    expect(ben.emojis.map(({ emoji }) => emoji).sort()).toEqual(
      ["☺️", "❤️", "👩‍❤️‍👨", "🇧🇷"].sort(),
    );
  });

  it("agrees with the fun facts and the emoji cloud", async () => {
    const [mia] = await chat.getFunFacts();
    expect([...mia.sortedEmojis]).toEqual(["❤️", "😂"]);
    const [first] = await chat.getEmojiCloudData();
    expect(first.word).toBe("❤️");
  });

  it("doesn't take a flag for a word only one person uses", () => {
    const flags = new Chat(
      Array.from({ length: 5 }, (_, i) => ({
        author: i % 2 ? "Mia" : "Ben",
        date: new Date(2025, 0, 1 + i),
        message: "caipirinha 🇧🇷 🇧🇷🇧🇷 🇧🇷 🏴󠁧󠁢󠁥󠁮󠁧󠁿",
      })),
    );
    const [ben] = collectSocialStats(flags).people;
    expect(ben.signatureWords.map(({ word }) => word)).toEqual(["caipirinha"]);
    expect(ben.emojis[0]).toEqual({ emoji: "🇧🇷", count: 12 });
  });
});
