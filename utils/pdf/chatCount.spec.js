import { pageStarts, writtenMessages } from "./chatCount";

const people = ["Ann", "Ben"];
const by = (...authors) => authors.map((author) => ({ author }));

test("counts what participants wrote, not WhatsApp's notices", () => {
  const messages = by("System", "Ann", null, "Ben", "Hiking group", "Ann");
  expect(writtenMessages(messages, people)).toHaveLength(3);
});

test("gives every page the same number of written messages", () => {
  const messages = by("System", "Ann", "Ben", "System", "Ann", "Ben", "Ann");
  // The notice after the second message stays on the first page.
  expect(pageStarts(messages, people, 2)).toEqual([0, 4, 6]);
});

test("starts no page for notices alone", () => {
  expect(pageStarts(by("Ann", "Ben", "System"), people, 2)).toEqual([0]);
  expect(pageStarts(by("System", "System"), people, 1)).toEqual([0]);
  expect(pageStarts([], people, 2)).toEqual([]);
});
