import { pairScore } from "./chartFacts";
import { factsText, namedFacts, readingFacts } from "./readingFacts";

const DAY = 864e5;
const START = new Date(2025, 0, 1, 12).getTime();
const people = ["Person A", "Person B"];
const msg = (day, a, x, minutes = 0) => ({
  t: START + day * DAY + minutes * 60e3,
  a,
  x,
});

/** A year of a message and an answer a day, `text(day)` in the first. */
const year = (text = () => "hi", who = people) =>
  Array.from({ length: 365 }, (_, d) => [
    msg(d, who[0], text(d)),
    msg(d, who[1], "ok", 5),
  ]).flat();

const charts = (messages, aliases = people) =>
  readingFacts(messages, aliases).charts;

describe("the mood by month", () => {
  it("counts laughs, warm words and sorrys in their month", () => {
    const { mood } = charts(
      year((d) => (d < 31 ? "haha" : d < 59 ? "love you" : "sorry")),
    );
    expect(mood).toHaveLength(12);
    expect(mood[0]).toEqual({ from: "2025-01", laugh: 31, warm: 0, sorry: 0 });
    expect(mood[1]).toEqual({ from: "2025-02", laugh: 0, warm: 28, sorry: 0 });
    expect(mood[2].sorry).toBe(31);
  });

  it("knows the words of every language a reading is written in", () => {
    for (const [laugh, warm, sorry] of [
      ["haha", "love you", "sorry"],
      ["hahaha", "hab dich lieb", "tut mir leid"],
      ["jajaja", "te quiero", "lo siento"],
      ["mdr", "je t'aime", "désolé"],
      ["kkkk", "amo você", "desculpa"],
      ["ahahah", "ti amo", "scusa"],
      ["それは笑", "大好きだよ", "ごめんね"],
      ["ㅋㅋㅋ", "사랑해", "미안해"],
      ["哈哈哈", "我愛你", "對不起"],
      ["हाहा", "मैं तुमसे प्यार करता हूँ", "माफ़ करना"],
      ["חחחח", "אני אוהבת אותך", "סליחה"],
    ]) {
      const words = [laugh, warm, sorry];
      const { mood } = charts(year((d) => words[d % 3]));
      const sum = (key) => mood.reduce((n, bar) => n + bar[key], 0);
      expect([laugh, sum("laugh") > 100]).toEqual([laugh, true]);
      expect([warm, sum("warm") > 100]).toEqual([warm, true]);
      expect([sorry, sum("sorry") > 100]).toEqual([sorry, true]);
    }
  });

  it("leaves the chart out where the words aren't known, or the chat is short", () => {
    expect(charts(year(() => "nog een berichtje")).mood).toBeNull();
    expect(charts(year(() => "haha").slice(0, 60)).mood).toBeNull();
  });

  it("keeps a chat of many years to a chart that fits", () => {
    const long = Array.from({ length: 72 }, (_, m) =>
      msg(m * 30.5, "Person A", "haha"),
    );
    expect(charts(long).mood.length).toBeLessThanOrEqual(24);
  });
});

describe("who carries what", () => {
  it("compares the last three months with before, and says when it can't", () => {
    const rows = charts(
      year((d) => (d % 2 ? "really?" : d === 10 ? "sorry" : "hi")),
    ).balance;
    const row = (key) => rows.find((r) => r.key === key);
    expect(row("messages")).toEqual({
      key: "messages",
      now: 50,
      before: 50,
      whole: false,
    });
    expect(row("questions").now).toBe(100);
    // One sorry in a year: no row at all.
    expect(row("sorry")).toBeUndefined();
    // Fifteen, but long ago: the whole chat's, without a "before".
    const early = charts(year((d) => (d < 15 ? "sorry" : "hi"))).balance;
    expect(early.find((r) => r.key === "sorry")).toEqual({
      key: "sorry",
      now: 100,
      before: null,
      whole: true,
    });
  });

  it("is drawn for two people only, like the score and the scales", () => {
    const group = [...people, "Person C"];
    const c = charts(year(), group);
    expect([c.balance, c.score, c.scales]).toEqual([null, null, null]);
    // The line over time works for any group.
    expect(c.timeline).toBe(true);
  });

  it("leaves everything out of a chat of a few days", () => {
    const c = charts(year().slice(0, 40));
    expect(c).toMatchObject({
      timeline: false,
      mood: null,
      balance: null,
      score: null,
      laughs: null,
    });
  });
});

describe("what changed lately", () => {
  // Forty messages in January, then `lately` in the last three months.
  const quiet = (lately) =>
    charts([
      ...year().slice(0, 40),
      ...Array.from({ length: lately }, (_, i) =>
        msg(300 + i, "Person A", "hi"),
      ),
    ]);

  it("needs twenty messages in the last three months", () => {
    expect(quiet(19).changed).toBe(false);
    expect(quiet(20).changed).toBe(true);
  });

  it("needs an earlier time to compare with", () => {
    expect(charts(year().slice(0, 100)).changed).toBe(false);
  });
});

describe("the score", () => {
  const rows = (now) => [
    { key: "starts", now, before: null, whole: false },
    { key: "messages", now: 50, before: null, whole: false },
    { key: "laughs", now: 0, before: null, whole: false },
  ];

  it("is the mean of its parts, each with the count behind it", () => {
    const messages = [
      ...Array.from({ length: 90 }, (_, i) => msg(i, "Person A", "hi")),
      // Two sorrys made up for within a day, two not.
      msg(100, "Person B", "sorry"),
      msg(100, "Person A", "love you", 60),
      msg(110, "Person B", "sorry"),
      msg(110, "Person B", "haha", 60),
      msg(120, "Person B", "sorry"),
      msg(122, "Person A", "haha"),
      msg(130, "Person B", "sorry"),
      msg(131, "Person A", "ok"),
      msg(132, "Person A", "ok"),
      msg(133, "Person A", "ok"),
    ];
    // 3 warm of 100 messages is 15 of the 20% that make full marks; starts
    // 80/20 and messages 50/50 are on average 15 points off even.
    expect(pairScore(messages, rows(80))).toEqual({
      warmth: { score: 15, pct: 3 },
      repair: { score: 50, n: 2, total: 4 },
      balance: { score: 70, row: "starts" },
      total: 45,
    });
  });

  it("leaves repair out where hardly anyone said sorry", () => {
    const messages = [msg(0, "Person A", "haha"), msg(1, "Person B", "sorry")];
    const score = pairScore(messages, rows(50));
    expect(score.repair).toBeNull();
    expect(score.total).toBe(100);
  });
});

it("carries the names into the report, and the numbers into the prompt", () => {
  const facts = readingFacts(
    year((d) => (d % 5 ? "hi" : "haha 😂")),
    people,
  );
  const named = namedFacts(facts, { "Person A": "Anna", "Person B": "Ben" });
  expect(named.charts.scales.emoji).toEqual({ Anna: 60, Ben: 100 });
  expect(named.charts.scales.reply.Ben).toBeGreaterThan(20);
  expect(factsText(facts)).toMatch(/Mood by month.*2025-01 7\/0\/0/);
});
