import { factsText, namedFacts, readingFacts } from "./readingFacts";

const DAY = 864e5;
const H = 36e5;

/**
 * A chat of a year: in the first nine months A and B take turns starting
 * and B replies within minutes; in the last three A starts every day and B
 * takes hours (under the 3-hour pause that starts a new conversation).
 */
function chat() {
  const messages = [];
  const start = Date.UTC(2025, 0, 1);
  for (let d = 0; d < 365; d++) {
    const t = start + d * DAY;
    const late = d >= 365 - 85;
    const first = late || d % 2 ? "Person A" : "Person B";
    const other = first === "Person A" ? "Person B" : "Person A";
    messages.push({ t, a: first, x: "hi" });
    messages.push({ t: t + (late ? 2.5 * H : 5 * 60e3), a: other, x: "hey" });
  }
  return messages;
}

describe("readingFacts", () => {
  const facts = readingFacts(chat(), ["Person A", "Person B"]);

  it("splits who starts into earlier and the last three months", () => {
    expect(facts.starts.earlier["Person A"]).toBeGreaterThan(45);
    expect(facts.starts.earlier["Person A"]).toBeLessThan(55);
    expect(facts.starts.recent["Person A"]).toBeGreaterThan(95);
  });

  it("counts each person's typical reply, then and now", () => {
    expect(facts.reply["Person B"].earlier).toBeLessThan(10 * 60e3);
    expect(facts.reply["Person B"].recent).toBe(2.5 * H);
  });

  it("draws messages a week as a line, and averages it then and now", () => {
    expect(facts.weekly.series.length).toBe(26);
    expect(facts.weekly.earlier).toBe(14);
    expect(facts.weekly.recent).toBe(14);
  });

  it("says it all in one short block for the prompt, in placeholders", () => {
    const text = factsText(facts);
    expect(text).toMatch(/earlier Person A \d+%.*last 3 months Person A 9\d%/);
    expect(text).toMatch(/Person B \d+ min earlier, 3 h in the last 3 months/);
    expect(text.split("\n")).toHaveLength(3);
  });

  it("puts the real names in for the report", () => {
    const named = namedFacts(facts, { "Person A": "Anna", "Person B": "Ben" });
    expect(named.people).toEqual(["Anna", "Ben"]);
    expect(named.starts.recent.Anna).toBeGreaterThan(95);
    expect(named.reply.Ben.recent).toBe(2.5 * H);
  });

  it("has no then-and-now for a chat only weeks old", () => {
    const short = chat().slice(-40);
    const f = readingFacts(short, ["Person A", "Person B"]);
    expect(f.starts.earlier).toBeNull();
    expect(f.weekly.earlier).toBeNull();
    expect(factsText(f)).not.toMatch(/earlier/);
    expect(readingFacts(short.slice(0, 1), ["Person A"])).toBeNull();
  });
});
