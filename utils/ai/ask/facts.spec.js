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
