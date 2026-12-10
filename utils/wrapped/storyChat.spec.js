import { isStoryChat } from "./storyChat";

/**
 * After a reload, the Wrapped picture reads the chat saved on this device.
 * Only the story's own chat may be read: the same people, writing in the
 * story's year. Made-up names, as in tests/fixtures.
 */

const msg = (author, date, message = "hi") => ({
  author,
  date: new Date(date),
  message,
});

const pair = [
  msg(null, "2021-01-01T10:00:00", "Messages are end-to-end encrypted."),
  msg("Jane Doe", "2021-01-02T20:39:00"),
  msg("John Doe ", "2021-01-02T20:48:00"),
  msg("Jane Doe", "2021-03-02T20:48:00"),
];

const story = {
  year: 2021,
  peopleCount: 2,
  people: [{ name: "Jane Doe" }, { name: "John Doe" }],
};

test("the story's own chat is read", () => {
  expect(isStoryChat(pair, story)).toBe(true);
});

test("dates that came back from storage as text still count", () => {
  const stored = pair.map((m) => ({ ...m, date: m.date.toISOString() }));
  expect(isStoryChat(stored, story)).toBe(true);
});

test("a group with the same two people and one more is another chat", () => {
  const group = [...pair, msg("Mia", "2021-04-01T12:00:00")];
  expect(isStoryChat(group, story)).toBe(false);
});

test("a chat with someone else is another chat", () => {
  const other = [
    msg("Jane Doe", "2021-01-02T20:39:00"),
    msg("Tariq", "2021-01-02T20:48:00"),
  ];
  expect(isStoryChat(other, story)).toBe(false);
});

test("the same people in another year don't count for this one", () => {
  const later = pair.map((m) => ({
    ...m,
    date: new Date(m.date.getTime() + 366 * 24 * 3600 * 1000),
  }));
  expect(isStoryChat(later, story)).toBe(false);
});

test("nothing saved, nothing read", () => {
  expect(isStoryChat([], story)).toBe(false);
  expect(isStoryChat(null, story)).toBe(false);
});

test("a story naming only the busiest of a big group still matches", () => {
  const big = ["A", "B", "C", "D"].map((name, i) =>
    msg(name, `2021-05-0${i + 1}T12:00:00`),
  );
  expect(
    isStoryChat(big, {
      year: 2021,
      peopleCount: 4,
      people: [{ name: "A" }, { name: "B" }],
    }),
  ).toBe(true);
});
