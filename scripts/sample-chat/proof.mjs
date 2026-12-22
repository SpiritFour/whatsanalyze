/**
 * What the polished readings (polish.mjs) point at, the same in every
 * language: the messages quoted under each card and reason, by ID (the
 * message's index in buildDigest's `messages`), and each dynamic's badge.
 * In the order the polished texts list them. A new chat.txt moves the IDs;
 * utils/ai/sampleReadings.spec.js pins what they quote.
 * None repeats a message its own card already quotes in the text.
 */
export const DYNAMICS = [
  { cites: ["m2255"], badge: "reply" },
  { cites: ["m2062"], badge: "none" },
  { cites: ["m1428", "m2299"], badge: "none" },
  { cites: ["m2297"], badge: "weekly" },
];
export const TOPICS = ["m160", "m1421", "m1664", "m2147", "m726"];
export const HIGHLIGHTS = ["m2", "m372", "m1662"];

/** Under each reason of "Why we think so", by reading. */
export const REASONS = {
  better: [["m1423"], ["m1879"], ["m2259", "m2260"]],
  arguments: [["m1422", "m1837"], ["m1566", "m1838"], ["m1843"]],
  effort: [["m2193"], ["m2259"], ["m1569", "m950"]],
  "into:Emma": [["m639"], ["m1078"], ["m2260"]],
  "into:Leo": [["m2197"], ["m1571", "m2070"], ["m2300"]],
  "worried:Emma": [["m2200"], ["m2257"], ["m2327"], ["m1843"]],
  "worried:Leo": [["m1840"], ["m2068"], ["m2259"], ["m2298"]],
  "gift:Emma": [["m157"], ["m1285"], ["m2258"]],
  "gift:Leo": [["m1077"], ["m2070"], ["m1666"]],
};

/**
 * "Ask the coach", by point of view: one of the coach's own questions
 * (coach.mjs), so the sample has its answer ready.
 */
export const ASK = { none: "plans", Emma: "talk", Leo: "plans" };
