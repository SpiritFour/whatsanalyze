import { activityCounts, chatActivity, groupByDay } from "./activity";
import { hashText } from "./identity";

const at = (day, hour = 12) => new Date(2026, 9, day, hour).getTime();

const chat = {
  sources: [
    { importedAt: at(1), messages: 40, firstDate: 1, lastDate: 2 },
    { importedAt: at(20), messages: 55, firstDate: 1, lastDate: 3 },
  ],
  wrappedYears: [2026],
};
const report = { question: "Who texts first?", insights: { summary: "S" } };
const artifacts = [
  { id: "r1", kind: "ai-reading", createdAt: at(2), data: { report } },
  {
    id: "c1",
    kind: "coach",
    ref: hashText("S"),
    createdAt: at(2, 13),
    updatedAt: at(5),
    data: { turns: [{ shown: "Why?" }, { shown: "And then?" }] },
  },
  { id: "c0", kind: "coach", ref: "x", createdAt: at(3), data: { turns: [] } },
  {
    id: "p1",
    kind: "share-picture",
    ref: hashText("S"),
    createdAt: at(2, 14),
    data: { image: "data:", caption: "Two of a kind" },
  },
  { id: "n1", kind: "something-new", createdAt: at(4), data: {} },
];

describe("chatActivity", () => {
  const items = chatActivity(chat, artifacts);

  test("lists uploads, readings, conversations, pictures and Wrapped, newest first", () => {
    expect(items.map((item) => item.id)).toEqual([
      "upload-1",
      "c1",
      "p1",
      "r1",
      "upload-0",
      "wrapped-2026",
    ]);
    expect(items.at(-2)).toMatchObject({ kind: "upload", first: true });
    expect(items[0]).toMatchObject({ first: false, messages: 55 });
  });

  test("a conversation and a picture point at the reading they go with", () => {
    const byId = Object.fromEntries(items.map((item) => [item.id, item]));
    expect(byId.c1).toMatchObject({
      readingId: "r1",
      question: "Why?",
      questions: 2,
      at: at(5),
    });
    expect(byId.p1).toMatchObject({
      readingId: "r1",
      caption: "Two of a kind",
    });
    expect(byId.r1).toMatchObject({ question: "Who texts first?" });
  });

  test("counts what the chips show", () => {
    expect(activityCounts(items)).toEqual({
      readings: 1,
      questions: 2,
      pictures: 1,
      pdfs: 0,
    });
  });

  test("groups by day, with what has no date last", () => {
    const groups = groupByDay(items);
    expect(groups.map((group) => group.items.length)).toEqual([1, 1, 2, 1, 1]);
    expect(groups.at(-1).day).toBeNull();
    expect(groups[2].day).toBe(new Date(2026, 9, 2).getTime());
  });

  test("a chat with nothing kept yet", () => {
    expect(chatActivity({}, [])).toEqual([]);
  });
});

describe("what the tools record", () => {
  const made = (id, updatedAt, data) => ({
    id,
    kind: "activity",
    createdAt: at(1),
    updatedAt,
    data,
  });
  const items = chatActivity({ wrappedYears: [2025, 2026] }, [
    made("a1", at(6), {
      tool: "pdf",
      version: "preview",
      firstDate: 10,
      lastDate: 20,
    }),
    made("a2", at(7), { tool: "court", version: "full" }),
    made("a3", at(8), { tool: "wrapped", year: 2026 }),
    made("a4", at(9), { tool: "texting-first" }),
    made("a5", at(10), { tool: "a tool from a newer version" }),
  ]);

  test("each is a line at the last time it was made", () => {
    expect(items.map((item) => [item.id, item.kind])).toEqual([
      ["a4", "texting-first"],
      ["a3", "wrapped"],
      ["a2", "court"],
      ["a1", "pdf"],
      ["wrapped-2025", "wrapped"],
    ]);
    expect(items[3]).toMatchObject({
      at: at(6),
      full: false,
      firstDate: 10,
      lastDate: 20,
    });
    expect(items[2]).toMatchObject({ full: true, firstDate: null });
  });

  test("a Wrapped year with a date is not listed a second time without", () => {
    const wrapped = items.filter((item) => item.kind === "wrapped");
    expect(wrapped.map((item) => [item.year, item.at])).toEqual([
      [2026, at(8)],
      [2025, null],
    ]);
  });

  test("documents count as PDFs on the chips", () => {
    expect(activityCounts(items).pdfs).toBe(2);
  });
});
