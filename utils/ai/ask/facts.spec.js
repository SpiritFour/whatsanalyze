import { duration, factLines } from "./facts";

const t0 = new Date(2026, 0, 1, 10, 0).getTime();
const MIN = 60_000;

describe("factLines", () => {
  it("states what code counted, in placeholders, one line per person", () => {
    const messages = [
      { t: t0, a: "Person A", x: "hey, dinner friday?" },
      { t: t0 + 4 * MIN, a: "Person B", x: "yes!! ❤️" },
      { t: t0 + 5 * MIN, a: "Person A", x: "haha great" },
      // Ten days of quiet, then Person B.
      { t: t0 + 10 * 1440 * MIN, a: "Person B", x: "sorry, long week" },
      { t: t0 + 10 * 1440 * MIN + 2 * MIN, a: "Person A", x: "all good" },
    ];
    const text = factLines(messages, ["Person A", "Person B"]);
    const lines = text.split("\n");
    expect(lines[0]).toBe(
      "5 text messages from 2026-01-01 to 2026-01-11, in 2 conversations.",
    );
    expect(lines.find((l) => l.startsWith("- Person A:"))).toMatch(
      /^- Person A: 3 messages \(60%\), starts 50% of conversations/,
    );
    expect(text).toMatch(/Longest silence: 10 days, .* broken by Person B\./);
    expect(text).not.toMatch(/undefined|NaN/);
  });

  it("uses the results page's own counts when given", () => {
    const messages = [
      { t: t0, a: "Person A", x: "hi" },
      { t: t0 + MIN, a: "Person B", x: "hi" },
    ];
    const text = factLines(messages, ["Person A", "Person B"], {
      conversations: 7,
      people: {
        "Person A": { starts: 5, startPct: 71, avgReplyMs: 3 * MIN },
        "Person B": { starts: 2, startPct: 29, avgReplyMs: null },
      },
    });
    expect(text).toMatch(/in 7 conversations\./);
    expect(text).toMatch(
      /Person A: .*starts 71% of conversations.*replies in 3 min on average/,
    );
  });

  describe("too few messages in the last 90 days", () => {
    const DAY = 1440 * MIN;
    // `n` days of a message and a reply after `minutes(day)`, then `recent`
    // messages after a gap of 100 days.
    const chat = (n, recent, gap = 1) => {
      const messages = Array.from({ length: n }, (_, d) => [
        { t: t0 + d * gap * DAY, a: "Person A", x: "hi" },
        {
          t: t0 + d * gap * DAY + (d < n / 2 ? 2 : 50) * MIN,
          a: "Person B",
          x: "ok",
        },
      ]).flat();
      const from = messages.at(-1).t + 100 * DAY;
      for (let i = 0; i < recent; i++)
        messages.push({ t: from + i * DAY, a: "Person A", x: "hi" });
      return factLines(messages, ["Person A", "Person B"]);
    };

    it("compares from twenty messages on", () => {
      const text = chat(200, 20);
      expect(text).toMatch(/on average, 1\.6 in the last 90 days\./);
      expect(text).toMatch(/2 min early in the chat and 50 min lately/);
      expect(text).not.toMatch(/too few/);
    });

    it("tells only the fall in messages below that", () => {
      const text = chat(200, 19);
      expect(text).toMatch(/on average, 1\.5 in the last 90 days\./);
      expect(text).toMatch(/but for the fall in messages itself/);
      expect(text).toMatch(/say plainly that there is too little recent chat/);
      expect(text).not.toMatch(/early in the chat/);
    });

    it("tells no change at all of a chat that was always quiet", () => {
      const text = chat(40, 3, 20);
      expect(text).toMatch(/Messages a week: \d\.\d on average\./);
      expect(text).toMatch(/too few to compare with before\. All numbers/);
      expect(text).not.toMatch(/early in the chat/);
    });

    it("holds the chat's first and last third to the same minimum", () => {
      // 60 messages make thirds of twenty, 58 don't. All of them recent.
      expect(chat(30, 0)).toMatch(/early in the chat/);
      expect(chat(29, 0)).not.toMatch(/early in the chat|too few/);
    });
  });

  it("says nothing for an empty chat", () => {
    expect(factLines([], [])).toBe("");
  });
});

describe("duration", () => {
  it("reads like a person would say it", () => {
    expect(duration(30_000)).toBe("under 1 min");
    expect(duration(4 * MIN)).toBe("4 min");
    expect(duration(150 * MIN)).toBe("2.5 h");
    expect(duration(3 * 1440 * MIN)).toBe("3 days");
    expect(duration(null)).toBeNull();
  });
});
