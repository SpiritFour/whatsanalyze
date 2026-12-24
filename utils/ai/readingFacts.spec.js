import {
  factsText,
  namedFacts,
  notableBadges,
  readingFacts,
} from "./readingFacts";

const DAY = 864e5;
const H = 36e5;

/**
 * A chat of a year: in the first nine months A and B take turns starting
 * and B replies within minutes; in the last three A starts every day and B
 * takes hours (under the 3-hour pause that starts a new conversation).
 */
function chat() {
  const messages = [];
  const start = Date.UTC(2025, 0, 1);
  for (let d = 0; d < 365; d++) {
    const t = start + d * DAY;
    const late = d >= 365 - 85;
    const first = late || d % 2 ? "Person A" : "Person B";
    const other = first === "Person A" ? "Person B" : "Person A";
    messages.push({ t, a: first, x: "hi" });
    messages.push({ t: t + (late ? 2.5 * H : 5 * 60e3), a: other, x: "hey" });
  }
  return messages;
}

describe("readingFacts", () => {
  const facts = readingFacts(chat(), ["Person A", "Person B"]);

  it("splits who starts into earlier and the last three months", () => {
    expect(facts.starts.earlier["Person A"]).toBeGreaterThan(45);
    expect(facts.starts.earlier["Person A"]).toBeLessThan(55);
    expect(facts.starts.recent["Person A"]).toBeGreaterThan(95);
  });

  it("counts each person's typical reply, then and now", () => {
    expect(facts.reply["Person B"].earlier).toBeLessThan(10 * 60e3);
    expect(facts.reply["Person B"].recent).toBe(2.5 * H);
  });

  it("draws messages a week as a line, and averages it then and now", () => {
    expect(facts.weekly.series.length).toBe(52);
    expect(facts.weekly.earlier).toBe(14);
    expect(facts.weekly.recent).toBe(14);
  });

  it("counts a long, quiet chat by the month or quarter, not flat by the week", () => {
    const every = (days, n) =>
      Array.from({ length: n }, (_, i) => ({
        t: Date.UTC(2022, 0, 1) + i * days * DAY,
        a: i % 2 ? "Person B" : "Person A",
        x: "hi",
      }));
    const paced = (messages) =>
      readingFacts(messages, ["Person A", "Person B"]).weekly;
    expect(facts.weekly.step).toBe("week");
    // One message every ten days for two years.
    expect(paced(every(10, 73))).toMatchObject({ step: "month", recent: 3 });
    // One every fifty days for over four years.
    const quiet = paced(every(50, 32));
    expect(quiet).toMatchObject({ step: "quarter", recent: 2 });
    expect(quiet.series).toHaveLength(17);
    expect(Math.min(...quiet.series)).toBeGreaterThan(0);
    // Busy, but too long to draw by the week.
    expect(paced(every(1, 1500)).step).toBe("month");
    // The prompt says which it is.
    expect(
      factsText(readingFacts(every(50, 32), ["Person A", "Person B"])),
    ).toMatch(/Messages a quarter: 2 overall/);
  });

  it("says it all in one short block for the prompt, in placeholders", () => {
    const text = factsText(facts);
    expect(text).toMatch(/earlier Person A \d+%.*last 3 months Person A 9\d%/);
    expect(text).toMatch(/Person B \d+ min earlier, 3 h in the last 3 months/);
    // And who does how much of what, for the balance board's line.
    expect(text).toMatch(
      /Person A's share .* starts 9\d% lately, 5\d% before; messages 50%, about the same as before/,
    );
    expect(text.split("\n")).toHaveLength(4);
  });

  it("puts the real names in for the report", () => {
    const named = namedFacts(facts, { "Person A": "Anna", "Person B": "Ben" });
    expect(named.people).toEqual(["Anna", "Ben"]);
    expect(named.starts.recent.Anna).toBeGreaterThan(95);
    expect(named.reply.Ben.recent).toBe(2.5 * H);
  });

  it("has no then-and-now for a chat only weeks old", () => {
    const short = chat().slice(-40);
    const f = readingFacts(short, ["Person A", "Person B"]);
    expect(f.starts.earlier).toBeNull();
    expect(f.weekly.earlier).toBeNull();
    expect(factsText(f)).not.toMatch(/earlier/);
    expect(readingFacts(short.slice(0, 1), ["Person A"])).toBeNull();
  });
});

describe("too few messages lately to compare with before", () => {
  const people = ["Person A", "Person B"];
  // Ten months of a chat, then `lately` messages, all of them A's openings.
  const facts = (lately) =>
    readingFacts(
      [
        ...chat().slice(0, 500),
        ...Array.from({ length: lately }, (_, i) => ({
          t: Date.UTC(2025, 11, 1) + i * DAY,
          a: "Person A",
          x: "hi",
        })),
      ],
      people,
    );
  const text = (lately) => factsText(facts(lately));

  it("keeps the comparison from twenty messages on", () => {
    expect(text(20)).toMatch(/last 3 months Person A 100%, Person B 0%/);
    expect(text(20)).toMatch(/Messages a week: \d+ earlier, \d+ in the last/);
    expect(text(20)).not.toMatch(/whole chat/);
    expect(notableBadges(facts(20))).toContain("starts");
  });

  it("gives the whole chat's numbers below that, but for the fall in messages", () => {
    const lines = text(19).split("\n");
    expect(lines.pop()).toMatch(/^The fall in messages a week is the one/);
    expect(lines[0]).toMatch(/Person A 5\d%, Person B 4\d%\.$/);
    expect(lines[1]).not.toMatch(/earlier|last 3 months/);
    // 500 messages in 37 weeks before, 19 in 13 weeks lately.
    expect(lines[2]).toBe(
      "Messages a week: 13 earlier, 1 in the last 3 months.",
    );
    // The page draws what the AI was given, and "watch" may point at it.
    const { starts, reply, weekly, charts } = facts(19);
    expect(weekly).toMatchObject({ earlier: 13, recent: 1 });
    expect([starts.earlier, reply["Person B"].earlier]).toEqual([null, null]);
    expect(notableBadges(facts(19))).toEqual(["weekly"]);
    expect(charts.changed).toBe(false);
  });

  it("never says none where a few came", () => {
    expect(facts(1).weekly.recent).toBe(1);
  });

  it("tells no fall or rise of a chat that was always quiet", () => {
    // One message every `days`, a gap of 100 days, and one more.
    const every = (days, n) => {
      const messages = Array.from({ length: n }, (_, i) => ({
        t: Date.UTC(2022, 0, 1) + i * days * DAY,
        a: people[i % 2],
        x: "hi",
      }));
      const last = messages.at(-1).t;
      return readingFacts(
        [...messages, { t: last + 100 * DAY, a: people[0], x: "hi" }],
        people,
      );
    };
    // 29 or so in three months before isn't enough for a fall; 31 is.
    expect(every(3.1, 200).weekly.earlier).toBeNull();
    expect(every(2.9, 200).weekly.earlier).not.toBeNull();
    const text = factsText(every(9, 100));
    expect(text).toMatch(/It rarely has many messages in any 3 months/);
    expect(text.split("\n").slice(0, -1).join()).not.toMatch(
      /earlier|last 3 months/,
    );
    expect(notableBadges(every(9, 100))).toEqual([]);
  });
});

describe("notableBadges", () => {
  const people = ["Person A", "Person B"];
  const facts = (over) => ({
    people,
    starts: {
      earlier: { "Person A": 59, "Person B": 41 },
      recent: { "Person A": 59, "Person B": 41 },
    },
    reply: {
      "Person A": { earlier: 4 * 60e3, recent: 5 * 60e3 },
      "Person B": { earlier: 17 * 60e3, recent: 20 * 60e3 },
    },
    weekly: { earlier: 46, recent: 40, series: [] },
    ...over,
  });

  it("leaves out numbers that barely changed", () => {
    expect(notableBadges(facts())).toEqual([]);
    expect(notableBadges(null)).toEqual([]);
  });

  it("orders what changed by how much", () => {
    const changed = facts({
      starts: {
        earlier: { "Person A": 50, "Person B": 50 },
        recent: { "Person A": 65, "Person B": 35 },
      },
      weekly: { earlier: 46, recent: 19, series: [] },
    });
    // weekly 2.4x / 1.5 = 1.6 beats starts 15 points / 10 = 1.5
    expect(notableBadges(changed)).toEqual(["weekly", "starts"]);
  });

  it("counts a reply time that grew 1.5x or more, either way", () => {
    const slower = facts({
      reply: {
        "Person A": { earlier: 4 * 60e3, recent: 4 * 60e3 },
        "Person B": { earlier: 17 * 60e3, recent: 3 * 36e5 },
      },
    });
    expect(notableBadges(slower)).toEqual(["reply"]);
  });

  it("has nothing to compare without an earlier stretch", () => {
    const short = facts({
      starts: { earlier: null, recent: { "Person A": 80, "Person B": 20 } },
      reply: { "Person A": { earlier: null, recent: 60e3 } },
      weekly: { earlier: null, recent: 19, series: [] },
    });
    expect(notableBadges(short)).toEqual([]);
  });
});
