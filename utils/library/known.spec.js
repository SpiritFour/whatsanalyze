import { knownFacts } from "../ai/digest";
import {
  findingsOf,
  mergeKnown,
  tidyFact,
  withFactText,
  withoutFact,
} from "./known";

// A made-up reading: only the fields facts are taken from.
const reading = (id, createdAt, insights, question = "") => ({
  id,
  createdAt,
  report: { kind: "ai", version: 1, question, insights },
});
const first = reading(
  "r1",
  1000,
  {
    answerShort: "Mia puts in a little more effort.",
    dynamics: [
      { title: "Plans", description: "Mia suggests most of the plans." },
      {
        title: "Jokes",
        description: "Tom answers  serious\nthings with jokes.",
      },
    ],
    highlights: ["The trip to Lisbon in May."],
  },
  "Who puts in more effort?",
);
const second = reading("r2", 2000, {
  answerShort: "Not asked, so not kept.",
  dynamics: [
    { title: "Plans", description: "Mia suggests most of the plans." },
    { title: "Mornings", description: "Tom now writes first most mornings." },
  ],
  highlights: [],
});

const texts = (data) => data.facts.map((fact) => fact.text);

describe("what a reading found", () => {
  it("is its answer, its dynamics and its highlights, one line each", () => {
    expect(findingsOf(first.report)).toEqual([
      "Mia puts in a little more effort.",
      "Mia suggests most of the plans.",
      "Tom answers serious things with jokes.",
      "The trip to Lisbon in May.",
    ]);
  });

  it("leaves the answer out when nothing was asked", () => {
    expect(findingsOf(second.report)).not.toContain("Not asked, so not kept.");
  });

  it("survives a reading with nothing in it", () => {
    expect(findingsOf(null)).toEqual([]);
    expect(
      findingsOf({ insights: { dynamics: "x", highlights: [3] } }),
    ).toEqual([]);
  });

  it("cuts a fact to one line of at most 200 characters", () => {
    expect(tidyFact(` a\tb\u2028c ${"x".repeat(300)}`)).toHaveLength(200);
    expect(tidyFact("a\r\nb")).toBe("a b");
  });
});

describe("what is known about a chat", () => {
  it("keeps each fact with the reading and date it comes from", () => {
    const data = mergeKnown(undefined, [first]);
    expect(data.seen).toEqual(["r1"]);
    expect(data.facts).toHaveLength(4);
    for (const fact of data.facts) {
      expect(fact).toMatchObject({ by: "reading", readingId: "r1", at: 1000 });
    }
  });

  it("adds a later reading's facts on top, without repeating one", () => {
    const data = mergeKnown(mergeKnown(undefined, [first]), [second, first]);
    expect(texts(data)).toEqual([
      "Tom now writes first most mornings.",
      "Mia puts in a little more effort.",
      "Mia suggests most of the plans.",
      "Tom answers serious things with jokes.",
      "The trip to Lisbon in May.",
    ]);
    expect(data.seen).toEqual(["r1", "r2"]);
  });

  it("lets a reading of the same question replace the earlier one's facts", () => {
    const again = reading("r3", 3000, {
      dynamics: [
        { title: "Plans", description: "Mia plans nearly everything." },
      ],
      highlights: [],
    });
    let data = mergeKnown(null, [second]);
    const reworded = data.facts.find((fact) => fact.text.includes("mornings"));
    data = withFactText(data, reworded.id, "Tom writes first on weekdays.");
    data = mergeKnown(data, [second, again]);
    expect(data.facts.map((fact) => fact.text).sort()).toEqual([
      "Mia plans nearly everything.",
      "Tom writes first on weekdays.",
    ]);
  });

  it("is the same data when no reading is new", () => {
    const data = mergeKnown(undefined, [first]);
    expect(mergeKnown(data, [first])).toBe(data);
  });

  it("gives a fact the same id whoever harvests it", () => {
    expect(mergeKnown(undefined, [first]).facts).toEqual(
      mergeKnown(undefined, [first]).facts,
    );
  });

  it("never brings a removed fact back from the same reading", () => {
    const data = mergeKnown(undefined, [first]);
    const gone = data.facts.find((fact) => fact.text.includes("Lisbon"));
    const after = withoutFact(data, gone.id);
    expect(texts(after)).not.toContain(gone.text);
    expect(texts(mergeKnown(after, [first, second]))).not.toContain(gone.text);
  });

  it("rewords a fact, and removes one that is emptied", () => {
    const data = mergeKnown(undefined, [first]);
    const [fact] = data.facts;
    expect(withFactText(data, fact.id, " Mia plans\nmore. ").facts[0]).toEqual({
      ...fact,
      text: "Mia plans more.",
      edited: true,
    });
    expect(withFactText(data, fact.id, "  ").facts).toHaveLength(3);
  });
});

describe("what is sent with a later request", () => {
  const limits = { count: 12, chars: 200, total: 1500 };
  // Stands in for buildDigest's: names become placeholders.
  const anonymize = (text) =>
    text.replace(/Mia/g, "Person A").replace(/Tom/g, "Person B");

  it("is every kept fact, anonymized like the rest of the request", () => {
    const data = mergeKnown(undefined, [first]);
    const sent = knownFacts(anonymize, texts(data), limits);
    expect(sent).toEqual([
      "Person A puts in a little more effort.",
      "Person A suggests most of the plans.",
      "Person B answers serious things with jokes.",
      "The trip to Lisbon in May.",
    ]);
    expect(sent.join(" ")).not.toMatch(/Mia|Tom/);
  });

  it("no longer carries a removed fact", () => {
    const data = mergeKnown(undefined, [first]);
    const gone = data.facts.find((fact) => fact.text.includes("plans"));
    const sent = knownFacts(
      anonymize,
      texts(withoutFact(data, gone.id)),
      limits,
    );
    expect(sent).toHaveLength(3);
    expect(sent.join(" ")).not.toContain("plans");
  });

  it("stays within the count, the length of one and the total", () => {
    const many = Array.from({ length: 30 }, (_, i) => `Fact ${i} about Mia`);
    expect(knownFacts(anonymize, many, limits)).toHaveLength(12);
    expect(knownFacts(anonymize, ["x".repeat(500)], limits)[0]).toHaveLength(
      200,
    );
    const long = Array.from({ length: 12 }, (_, i) => `${i} `.padEnd(200, "y"));
    const sent = knownFacts(anonymize, long, limits);
    expect(sent.join("").length).toBeLessThanOrEqual(1500);
    expect(sent.every((fact) => !/[\n\r]/.test(fact))).toBe(true);
  });

  it("is nothing at all without facts", () => {
    expect(knownFacts(anonymize, [], limits)).toBeUndefined();
    expect(knownFacts(anonymize, undefined, limits)).toBeUndefined();
  });
});
