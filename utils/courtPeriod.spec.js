import { chatDays, isoDay, rangeStart } from "~/utils/chatDays";
import { selectPeriod } from "~/utils/courtPeriod";

const at = (...local) => ({ author: "Alex", date: new Date(...local) });

// 1 March, 31 March at the last second, 1 April at midnight, 30 June, 1 July
const chat = [
  at(2025, 2, 1, 0, 0, 0),
  at(2025, 2, 31, 23, 59, 59),
  at(2025, 3, 1, 0, 0, 0),
  at(2025, 5, 30, 23, 59, 59),
  at(2025, 6, 1, 0, 0, 0),
];
const numbers = ({ status, first, last }) => [status, first + 1, last + 1];

describe("the days of a chat", () => {
  it("are local ones, first and last by date rather than by position", () => {
    expect(isoDay(new Date(2025, 0, 5, 0, 30))).toBe("2025-01-05");
    expect(isoDay("not a date")).toBe("");
    expect(chatDays([chat[2], chat[0], chat[4]])).toEqual({
      first: "2025-03-01",
      last: "2025-07-01",
    });
    expect(chatDays([])).toEqual({ first: "", last: "" });
  });

  it("give the shortcuts their first day", () => {
    const days = chatDays(chat);
    expect(rangeStart(1, days)).toBe("2025-06-02");
    expect(rangeStart(12, days)).toBe("2025-03-01");
    expect(rangeStart(0, days)).toBe("");
  });
});

describe("a period of a chat", () => {
  it("includes both of its days, from midnight to midnight", () => {
    expect(
      numbers(selectPeriod(chat, { from: "2025-03-31", to: "2025-04-01" })),
    ).toEqual(["excerpt", 2, 3]);
    expect(
      numbers(selectPeriod(chat, { from: "2025-04-01", to: "2025-06-30" })),
    ).toEqual(["excerpt", 3, 4]);
    expect(
      numbers(selectPeriod(chat, { from: "2025-06-30", to: "2025-06-30" })),
    ).toEqual(["excerpt", 4, 4]);
  });

  it("is open where a day is left out, and says which days it covers", () => {
    expect(selectPeriod(chat, { from: "2025-04-01" })).toEqual({
      status: "excerpt",
      from: "2025-04-01",
      to: "2025-07-01",
      first: 2,
      last: 4,
      count: 3,
      total: 5,
    });
    expect(numbers(selectPeriod(chat, { to: "2025-03-31" }))).toEqual([
      "excerpt",
      1,
      2,
    ]);
  });

  it("claims no days the chat doesn't cover", () => {
    expect(
      selectPeriod(chat, { from: "2001-01-01", to: "2025-04-02" }),
    ).toMatchObject({ status: "excerpt", from: "2025-03-01", count: 3 });
  });

  it("is the whole chat when nothing is left out", () => {
    for (const all of [
      {},
      { from: "2025-03-01", to: "2025-07-01" },
      { from: "2000-01-01", to: "2030-01-01" },
    ]) {
      expect(selectPeriod(chat, all)).toMatchObject({
        status: "whole",
        count: 5,
      });
    }
  });

  it("has nothing to print when reversed, outside the chat or silent", () => {
    const status = (period) => {
      const selected = selectPeriod(chat, period);
      expect(selected.count).toBe(0);
      return selected.status;
    };
    expect(status({ from: "2025-06-01", to: "2025-05-01" })).toBe("reversed");
    expect(status({ from: "2026-01-01", to: "2026-02-01" })).toBe("empty");
    expect(status({ to: "2024-01-01" })).toBe("empty");
    expect(status({ from: "2025-05-01", to: "2025-05-31" })).toBe("empty");
    expect(selectPeriod([], {}).status).toBe("empty");
  });

  it("leaves no gap where the dates jump back", () => {
    const jumped = [chat[0], chat[2], chat[1], chat[2], chat[4]];
    expect(
      numbers(selectPeriod(jumped, { from: "2025-04-01", to: "2025-04-30" })),
    ).toEqual(["excerpt", 2, 4]);
  });

  it("keeps messages without a readable date in the whole chat", () => {
    expect(
      selectPeriod([{ date: "?" }, ...chat, { date: "?" }], {
        from: "2025-03-01",
      }).status,
    ).toBe("whole");
  });
});
