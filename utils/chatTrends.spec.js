import { chatTrend, median } from "./chatTrends";
import { analyzeInactivity } from "./inactivity";

const HOUR = 60 * 60 * 1000;
const say = (author, ...when) => ({
  author,
  date: new Date(2026, ...when),
  message: "hi",
});
const person = (trend, name) => trend.people.find((p) => p.name === name);

// January: Ana starts twice, Ben replies after 10 and 30 minutes.
// March: Ben starts twice, Ana replies after 2 hours, once.
// June: Ana starts; Ben answers the next day but one, which is a new start.
const CHAT = [
  say("System", 0, 1, 8),
  say("Ana", 0, 1, 10),
  say("Ben", 0, 1, 10, 10),
  say("Ana", 0, 5, 10),
  say("Ben", 0, 5, 10, 30),
  say("Ben", 2, 1, 10),
  say("Ana", 2, 1, 12),
  say("Ben", 2, 9, 10),
  say("Ana", 5, 1, 10),
  say("Ben", 5, 3, 10),
];

describe("chatTrend", () => {
  it("counts who starts, per month, empty months included", () => {
    const trend = chatTrend(CHAT, "starts");
    expect(trend.unit).toBe("month");
    expect(trend.periods.map((d) => d.getMonth())).toEqual([0, 1, 2, 3, 4, 5]);
    expect(person(trend, "Ana").values).toEqual([2, 0, 0, 0, 0, 1]);
    expect(person(trend, "Ben").values).toEqual([0, 0, 2, 0, 0, 1]);
  });

  it("agrees with the inactivity tool's totals", () => {
    const trend = chatTrend(CHAT, "starts");
    for (const p of analyzeInactivity(CHAT).participants)
      expect(person(trend, p.name).total).toBe(p.conversationStartersCount);
  });

  it("takes the median reply per month, none where nobody replied", () => {
    const later = [...CHAT, say("Ana", 5, 3, 11)];
    const trend = chatTrend(later, "replies");
    expect(person(trend, "Ben").values).toEqual([
      HOUR / 3,
      null,
      null,
      null,
      null,
      null,
    ]);
    expect(person(trend, "Ana").values).toEqual([
      null,
      null,
      2 * HOUR,
      null,
      null,
      HOUR,
    ]);
    expect(person(trend, "Ana").total).toBe(1.5 * HOUR);
  });

  it("goes by weeks or days in a shorter chat", () => {
    const weeks = [0, 7, 14, 28].map((day) => say("Ana", 0, 5 + day, 10));
    const trend = chatTrend(weeks, "starts");
    expect(trend.unit).toBe("week");
    // Mondays, the first being 5 January 2026.
    expect(trend.periods.map((d) => d.getDay())).toEqual([1, 1, 1, 1, 1]);
    expect(trend.people[0].values).toEqual([1, 1, 1, 0, 1]);
    expect(chatTrend(weeks.slice(0, 2), "starts").unit).toBe("day");
  });

  it("is null without a trend to draw", () => {
    expect(chatTrend([], "starts")).toBeNull();
    expect(
      chatTrend([say("Ana", 0, 1), say("Ben", 0, 1)], "starts"),
    ).toBeNull();
    // Two people, and one reply each at most.
    expect(chatTrend(CHAT.slice(0, 3), "replies")).toBeNull();
  });

  it("leaves the chat's own order alone", () => {
    const chat = [CHAT[3], CHAT[1]];
    chatTrend(chat, "starts");
    expect(chat).toEqual([CHAT[3], CHAT[1]]);
  });
});

test("median", () => {
  expect(median([])).toBeNull();
  expect(median([5, 1, 3])).toBe(3);
  expect(median([4, 1, 3, 2])).toBe(2.5);
});
