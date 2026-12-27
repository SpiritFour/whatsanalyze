import { Chat } from "~/utils/transformChatData";
import { buildSocialCards, collectSocialStats } from "./cardData";

// The card builder only ever asks for keys, so echoing them back keeps the
// assertions readable.
const t = (key) => key;

function message(author, date, text) {
  return { author, date: new Date(date), message: text };
}

function buildChat(messages) {
  // Chat keeps every line whose author is a real participant, so the leading
  // system notice is the only one the fixture needs to mirror a real export.
  return new Chat([
    message("System", "2023-12-31T00:00:00", "group created"),
    ...messages,
  ]);
}

const FIXTURE = [
  message("Alex Morgan", "2024-01-01T23:30:00", "hey there moin moin 😂 😂"),
  message("Alex Morgan", "2024-01-02T23:15:00", "moin moin again 😂"),
  message("Alex Morgan", "2024-01-03T23:45:00", "moin and some more words"),
  message("Jordan Blake", "2024-01-02T07:10:00", "servus 👍 PTT-20240102.opus"),
  message("Jordan Blake", "2024-01-03T07:20:00", "servus servus 👍"),
];

describe("collectSocialStats", () => {
  it("returns null for a chat without messages", () => {
    expect(collectSocialStats(buildChat([]))).toBeNull();
  });

  it("summarises the chat and every participant", () => {
    const stats = collectSocialStats(buildChat(FIXTURE));

    expect(stats.totalMessages).toBe(5);
    expect(stats.totalDays).toBe(3);
    expect(stats.activeDays).toBe(3);
    expect(stats.people).toHaveLength(2);

    const [alex, jordan] = stats.people;
    expect(alex.name).toBe("Alex Morgan");
    expect(alex.messages).toBe(3);
    expect(alex.peakHour).toBe(23);
    // Every one of Alex's messages lands late in the evening.
    expect(alex.lateShare).toBe(1);
    expect(alex.earlyShare).toBe(0);
    expect(alex.emojis[0]).toEqual({ emoji: "😂", count: 3 });

    expect(jordan.peakHour).toBe(7);
    expect(jordan.earlyShare).toBe(1);
    // The `.opus` attachment is the only voice note in the fixture.
    expect(jordan.voiceNotes).toBe(1);
    expect(jordan.emojis[0]).toEqual({ emoji: "👍", count: 2 });
  });

  it("picks words that belong to one person as their signature", () => {
    const stats = collectSocialStats(buildChat(FIXTURE));
    const [alex, jordan] = stats.people;

    expect(alex.signatureWords.map((entry) => entry.word)).toContain("moin");
    expect(jordan.signatureWords.map((entry) => entry.word)).toContain(
      "servus",
    );
  });
});

describe("buildSocialCards", () => {
  const stats = collectSocialStats(buildChat(FIXTURE));

  it("returns nothing without stats", () => {
    expect(buildSocialCards(null, { t })).toEqual([]);
  });

  it("builds the full set of highlight cards", () => {
    const cards = buildSocialCards(stats, {
      t,
      locale: "en",
    });

    expect(cards.map((card) => card.id)).toEqual([
      "overview",
      "duel",
      "clock",
      "emoji",
      "words",
    ]);
  });

  it("splits the duel into percentages and includes voice notes", () => {
    const [, duel] = buildSocialCards(stats, {
      t,
      locale: "en",
    });

    expect(duel.contenders.map((person) => person.name)).toEqual([
      "Alex Morgan",
      "Jordan Blake",
    ]);
    const messagesRow = duel.rows[0];
    expect(messagesRow.percents).toEqual([60, 40]);
    expect(messagesRow.values).toEqual(["3", "2"]);
    expect(duel.rows.map((row) => row.label)).toContain("socialCardVoiceNotes");
  });

  it("labels the late and the early person", () => {
    const clock = buildSocialCards(stats, {
      t,
      locale: "en",
    }).find((card) => card.id === "clock");

    expect(clock.people[0].peakLabel).toBe("23:00");
    expect(clock.people[1].peakLabel).toBe("07:00");
    // The badges are relative, so the card always shows the promised contrast
    // and one person can never hold both titles.
    expect(clock.people[0].badge).toBe("socialCardNightOwl");
    expect(clock.people[1].badge).toBe("socialCardEarlyBird");
  });

  it("puts the whole overview on the first card", () => {
    const [overview] = buildSocialCards(stats, { t, locale: "en" });

    expect(overview.stats.map((stat) => stat.label)).toEqual([
      "socialCardMessages",
      "socialCardDays",
      "socialCardPeople",
      "socialCardPerDay",
    ]);
  });
});

describe("who talks the most in a group", () => {
  /** `counts[name]` messages from each person, in the order given. */
  const groupCard = (counts, extra = []) => {
    const messages = Object.entries(counts).flatMap(([name, count], i) =>
      Array.from({ length: count }, (_, n) =>
        message(name, 1735725600000 + n * 86400000 + i * 60000, "two words"),
      ),
    );
    const stats = collectSocialStats(buildChat([...messages, ...extra]));
    return buildSocialCards(stats, { t, locale: "en" }).find(
      (card) => card.id === "duel",
    );
  };
  const crowd = (size) =>
    Object.fromEntries(
      Array.from({ length: size }, (_, i) => [`P${i + 1}`, 2 * size - i]),
    );
  const column = (card, key) => card.ranking.people.map((row) => row[key]);

  it("leaves a chat of two as a duel", () => {
    const card = groupCard({ Mia: 3, Tariq: 1 });
    expect(card.ranking).toBeUndefined();
    expect(card.title).toBe("socialCardDuelTitle");
    expect(card.contenders).toHaveLength(2);
  });

  it("lists all three, most messages first", () => {
    const card = groupCard({ Jonas: 1, Mia: 2, Tariq: 5 });
    // The image's file name and the share event are made from these.
    expect([card.id, card.type]).toEqual(["duel", "duel"]);
    expect(card.title).toBe("socialCardRankingTitle");
    expect(card.kicker).toBe("socialCardRankingKicker");
    expect(column(card, "name")).toEqual(["Tariq", "Mia", "Jonas"]);
    expect(column(card, "rank")).toEqual(["1", "2", "3"]);
    expect(column(card, "percent")).toEqual(["63%", "25%", "13%"]);
    expect(column(card, "width")).toEqual([100, 40, 20]);
    expect(card.ranking.people[0].details).toEqual([
      { label: "totalWords", value: "10" },
    ]);
  });

  it("gives equal counts the same rank", () => {
    const card = groupCard({ Ana: 4, Ben: 4, Cem: 1 });
    expect(column(card, "rank")).toEqual(["1", "1", "3"]);
  });

  it("lists eight and nine people without Others", () => {
    for (const size of [8, 9]) {
      expect(column(groupCard(crowd(size)), "name")).toEqual(
        Object.keys(crowd(size)),
      );
    }
  });

  it("sums up everyone past the eighth of 50 people, last and unranked", () => {
    const card = groupCard(crowd(50));
    const { people } = card.ranking;
    expect(people).toHaveLength(9);
    expect(people[8]).toMatchObject({
      name: "pdfTool.analysis.others (42)",
      rank: "",
      // 51 + 52 + ... + 92 messages, more than anyone above it.
      value: "3,003",
      // A sum of 42 people is no bar next to one person's.
      width: null,
    });
    expect(people[0].width).toBe(100);
    expect(people[7].width).toBeCloseTo(93);
    expect(column(card, "rank").slice(0, 8)).toEqual([..."12345678"]);
  });

  it("ranks who Others are for Show all, on the same scale", () => {
    const card = groupCard({ ...crowd(50), P51: 51 });
    expect(card.showAll).toBe("socialCardShowAll");
    expect(card.rest).toHaveLength(43);
    expect(card.rest[0]).toMatchObject({ name: "P9", rank: "9", value: "92" });
    // P50 and P51 wrote 51 messages each.
    expect(card.rest.slice(-2).map(({ rank }) => rank)).toEqual(["50", "50"]);
    expect(card.rest[0].width).toBeCloseTo(92);
    expect(card.rest.at(-1).width).toBeCloseTo(51);
    expect(groupCard(crowd(9))).toMatchObject({ rest: [], showAll: "" });
  });

  it("names Others without a number on a link from before there was one", () => {
    const messages = Object.entries(crowd(12)).flatMap(([name, count]) =>
      Array.from({ length: count }, () => message(name, "2025-01-01", "hi")),
    );
    const stats = collectSocialStats(buildChat(messages));
    delete stats.totalPeople;
    delete stats.rest;
    const card = buildSocialCards(stats, { t, locale: "en" })[1];
    expect(card).toMatchObject({ rest: [], showAll: "" });
    expect(column(card, "name").at(-1)).toBe("pdfTool.analysis.others");
    expect(column(card, "width")[0]).toBe(100);
    expect(column(card, "width").at(-1)).toBeNull();
  });

  it("ranks a contact saved as Others like anyone else", () => {
    const card = groupCard({ Others: 5, Mia: 2, Tariq: 1 });
    expect(column(card, "name")).toEqual(["Others", "Mia", "Tariq"]);
    expect(column(card, "rank")).toEqual(["1", "2", "3"]);
  });

  it("never says 0% of someone who wrote", () => {
    const card = groupCard({ Mia: 400, Tariq: 300, Jonas: 1 });
    expect(column(card, "percent")).toEqual(["57%", "43%", "<1%"]);
  });

  it("shows voice notes for everyone once anyone sent one", () => {
    const card = groupCard({ Mia: 3, Tariq: 2, Jonas: 1 }, [
      message("Jonas", "2025-02-01T10:00:00", "PTT-20250201.opus"),
    ]);
    expect(card.ranking.people.map((row) => row.details[1]?.value)).toEqual([
      "0",
      "0",
      "1",
    ]);
  });

  it("leaves WhatsApp's own notices out", () => {
    const notices = Array.from({ length: 9 }, () =>
      message("System", "2025-01-01T09:00:00", "Lena joined"),
    );
    const card = groupCard({ Mia: 3, Tariq: 2, Jonas: 1 }, notices);
    expect(column(card, "name")).toEqual(["Mia", "Tariq", "Jonas"]);
  });
});

describe("the emoji, word and clock cards of a group", () => {
  /** `size` people, P1 writing most, day by day; `text(i)` is what they say. */
  const groupStats = (size, text = (i) => `😂 own${i}word`) =>
    collectSocialStats(
      buildChat(
        Array.from({ length: size }, (_, i) =>
          Array.from({ length: size - i + 3 }, (_, n) =>
            message(`P${i + 1}`, 1735725600000 + n * 86400000 + i, text(i)),
          ),
        ).flat(),
      ),
    );
  const translate = (key, params) => (params ? `${key} ${params.count}` : key);
  const cardsOf = (stats) =>
    Object.fromEntries(
      buildSocialCards(stats, { t: translate, locale: "en" }).map((card) => [
        card.id,
        card,
      ]),
    );
  const names = (people) => people.map((person) => person.name);
  const range = (from, to) =>
    Array.from({ length: to - from + 1 }, (_, i) => `P${from + i}`);
  /** As a share link hands the stats over. */
  const onLink = ({ rest: _rest, ...stats }) =>
    JSON.parse(JSON.stringify(stats));

  it("lists everyone in a group of up to nine", () => {
    for (const size of [2, 3, 8, 9]) {
      const { clock, emoji, words } = cardsOf(groupStats(size));
      for (const card of [clock, emoji, words]) {
        expect(names(card.people)).toEqual(range(1, size));
        expect(card.rest).toEqual([]);
        expect(card.more).toBe("");
        expect(card.showAll).toBe("");
      }
    }
  });

  it("lists eight of 50, the rest behind a button that says how many", () => {
    const { clock, emoji, words } = cardsOf(groupStats(50));
    for (const card of [clock, emoji, words]) {
      expect(names(card.people)).toEqual(range(1, 8));
      expect(names(card.rest)).toEqual(range(9, 50));
      expect(card.more).toBe("socialCardMore 42");
      expect(card.showAll).toBe("socialCardShowAll 50");
    }
    expect(clock.rest[0]).toMatchObject({ badge: "", color: "#64748b" });
  });

  it("leaves people without emojis or words out, and doesn't count them", () => {
    // Every other person writes nothing but a filler word.
    const { clock, emoji, words } = cardsOf(
      groupStats(50, (i) => (i % 2 ? "ok" : `😂 own${i}word`)),
    );
    expect(emoji.showAll).toBe("socialCardShowAll 25");
    expect(names(emoji.people)[1]).toBe("P3");
    expect(words.people.every((person) => person.words.length)).toBe(true);
    expect(clock.showAll).toBe("socialCardShowAll 50");
  });

  it("drops the emoji card when nobody uses one", () => {
    expect(cardsOf(groupStats(12, () => "hello there")).emoji).toBeUndefined();
  });

  it("counts the rest on a share link, which doesn't name them", () => {
    const { clock, emoji, words } = cardsOf(onLink(groupStats(50)));
    for (const card of [clock, emoji, words]) {
      expect(names(card.people)).toEqual(range(1, 8));
      expect(card.rest).toEqual([]);
      expect(card.showAll).toBe("");
      expect(card.more).toBe("socialCardMore 42");
    }
  });

  it("says there are others on a link from before they were counted", () => {
    const old = onLink(groupStats(50));
    delete old.totalPeople;
    delete old.peopleWithEmojis;
    delete old.peopleWithWords;
    const { clock, emoji, words } = cardsOf(old);
    for (const card of [clock, emoji, words]) {
      expect(names(card.people)).toEqual(range(1, 8));
      expect(card.more).toBe("+ pdfTool.analysis.others");
    }
  });

  it("gives no title for a single late message in a bigger group", () => {
    const stats = collectSocialStats(
      buildChat([
        ...range(1, 5).flatMap((name, i) =>
          Array.from({ length: 12 }, (_, n) =>
            message(
              name,
              new Date(2025, 0, 1 + n, i === 1 ? 20 : 8 + i),
              "hello",
            ),
          ),
        ),
        message("P6", new Date(2025, 0, 1, 3), "hello"),
      ]),
    );
    const badges = Object.fromEntries(
      cardsOf(stats).clock.people.map(({ name, badge }) => [name, badge]),
    );
    expect(badges.P2).toBe("socialCardNightOwl");
    expect(badges.P6).toBe("");
  });
});
