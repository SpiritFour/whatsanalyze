import { slideNames, slidesSample, storyKey } from "./aiSlidesSample";

const at = (day, author, message) => ({
  date: new Date(`${day}T12:00:00`),
  author,
  message,
});

const LIMITS = { maxChars: 60_000, maxPeople: 8 };

describe("slidesSample", () => {
  const chat = [
    at("2025-12-30", "Emma", "last year's secret"),
    at("2026-02-01", "Emma", "Leo, call me on +49 151 23456789"),
    at("2026-02-02", "Leo", "see https://example.com Emma"),
    at("2026-02-03", "Emma", "ok"),
  ];

  it("takes the story's year and sends no names, numbers or links", () => {
    const { chat: sample, names } = slidesSample(chat, 2026, LIMITS);
    expect(sample.people).toEqual(["Person A", "Person B"]);
    expect(sample.year).toBe(2026, LIMITS);
    expect(sample.transcript).not.toMatch(/Emma|Leo|secret|23456789|example/);
    expect(Object.values(names).sort()).toEqual(["Emma", "Leo"]);
  });

  it("leaves out what an export writes for media and calls", () => {
    const notSaid = [
      "\u200eBild weggelassen",
      "GIF omitted",
      "<Multimedia omitido>",
      "Itinerary.xlsx Dokument weggelassen",
      "Missed voice call",
      "Videoanruf, 12 Min.",
      "Stummgeschalteter Sprachanruf. Fokusstatus",
      "\u200eLlamada de voz. \u200e5 min",
    ].map((message) => at("2026-02-04", "Emma", message));
    const { transcript } = slidesSample(
      [...chat, ...notSaid],
      2026,
      LIMITS,
    ).chat;
    expect(transcript.split("\n")).toHaveLength(3);
  });

  it("has nothing to send for a year without messages", () => {
    expect(slidesSample(chat, 2024, LIMITS)).toBeNull();
  });
});

describe("storyKey", () => {
  it("tells stories apart without naming anyone", () => {
    const story = {
      year: 2026,
      peopleCount: 2,
      totals: { messages: 1496, daysActive: 200 },
      people: [{ name: "Emma" }, { name: "Leo" }],
    };
    expect(storyKey(story)).toBe("2026-2-1496-200");
  });
});

describe("slideNames", () => {
  const first = (name) => name.split(" ")[0];

  it("prints first names, in full where two people share one", () => {
    expect(
      slideNames(
        {
          "Person A": "Anna Berg",
          "Person B": "Anna Roth",
          "Person C": "Leo M",
        },
        first,
      ),
    ).toEqual({
      "Person A": "Anna Berg",
      "Person B": "Anna Roth",
      "Person C": "Leo",
    });
  });
});
