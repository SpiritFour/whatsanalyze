/**
 * "What we know so far" about a saved chat: short facts taken from what its
 * AI readings found, each with the reading it comes from. Kept on the device
 * with the chat, as one artifact (`KNOWN`), and sent along with later AI
 * requests so they build on it (utils/ai/digest.js knownFacts).
 *
 * `data` is `{ facts, seen }`. `seen` lists the readings already gone
 * through: a reading is only ever harvested once, so a fact the reader
 * removed doesn't come back from it.
 */
export const KNOWN = "known";

/** One fact is one line; the server takes no more (knownSchema). */
export const MAX_FACT_CHARS = 200;
/** Kept per chat, newest first: older ones drop off the end. */
const MAX_KEPT = 40;

/** One line of plain text, cut to length; "" when nothing is left. */
export function tidyFact(text) {
  if (typeof text !== "string") return "";
  const line = text
    .replace(/\p{Cc}|[\u2028\u2029]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  return [...line].slice(0, MAX_FACT_CHARS).join("").trim();
}

/**
 * What a reading found, as short facts: the answer to the reader's question,
 * how the two interact, and the moments it picked. Taken from what the
 * reading already says, so keeping them costs no extra AI request.
 */
export function findingsOf(report) {
  const insights = report?.insights ?? {};
  const list = (value) => (Array.isArray(value) ? value : []);
  return [
    report?.question ? insights.answerShort : "",
    ...list(insights.dynamics).map((dynamic) => dynamic?.description),
    ...list(insights.highlights),
  ]
    .map(tidyFact)
    .filter(Boolean);
}

/**
 * The facts of readings not gone through yet, added to what is known.
 * `readings` are `{ id, createdAt, report }`. Returns `data` itself when
 * there is nothing new, so the caller knows not to write.
 */
export function mergeKnown(data, readings) {
  const facts = Array.isArray(data?.facts) ? data.facts : [];
  const seen = Array.isArray(data?.seen) ? data.seen : [];
  const fresh = readings.filter((reading) => !seen.includes(reading.id));
  if (!fresh.length) return data ?? { facts, seen };

  const have = new Set(facts.map((fact) => fact.text.toLowerCase()));
  const added = [];
  // Oldest first, so a fact two readings share is credited to the first.
  for (const reading of [...fresh].sort((a, b) => a.createdAt - b.createdAt)) {
    for (const [index, text] of findingsOf(reading.report).entries()) {
      if (have.has(text.toLowerCase())) continue;
      have.add(text.toLowerCase());
      added.push({
        // The same whoever harvests it: two tabs doing so at once agree.
        id: `${reading.id}:${index}`,
        text,
        // "you" is for what the reader adds themself.
        by: "reading",
        readingId: reading.id,
        at: reading.createdAt,
      });
    }
  }
  return {
    facts: [...facts, ...added].sort((a, b) => b.at - a.at).slice(0, MAX_KEPT),
    seen: [...seen, ...fresh.map((reading) => reading.id)],
  };
}

/** Without one fact: it is gone for good (its reading stays in `seen`). */
export const withoutFact = (data, factId) => ({
  ...data,
  facts: data.facts.filter((fact) => fact.id !== factId),
});

/** One fact reworded by the reader; emptied, it is removed. */
export function withFactText(data, factId, text) {
  const tidy = tidyFact(text);
  if (!tidy) return withoutFact(data, factId);
  return {
    ...data,
    facts: data.facts.map((fact) =>
      fact.id === factId ? { ...fact, text: tidy } : fact,
    ),
  };
}
