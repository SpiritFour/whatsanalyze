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
