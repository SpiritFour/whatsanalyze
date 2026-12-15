/**
 * How the eval scores one on-device reading. Pure functions over the reading
 * (placeholders still in, as the model wrote it) and the chat's anonymized
 * messages (the corpus), so they run in Node, in Jest and anywhere else.
 *
 * Four scores from 0 to 1, each the share of checks passed:
 * - format: every field there, in its size, nothing broken (JSON, tags);
 * - grounding: quotes are really in the chat, people are its placeholders,
 *   no first names or dates the chat doesn't have;
 * - language: prose in the language asked for, and in its script;
 * - usefulness: items with a concrete detail from the chat, minus stock
 *   phrases and repeats. A proxy: the eval adds a judged score on top.
 */
import { isInLanguage } from "../../utils/ai/onDevice/language.js";
import { splitSentences } from "../../utils/ai/onDevice/validate.js";
import { FIRST_NAMES } from "../../utils/ai/onDevice/names.js";

export const normalize = (text) =>
  String(text ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’`´]/g, "'")
    .replace(/[^\p{L}\p{N}'\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const LINE = /^(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2}) (Person [A-Z]+): (.*)$/;

/**
 * The corpus as the scorer needs it: normalized message texts in one
 * searchable string, the days and months messages were sent on, the years
 * covered, word frequencies and the placeholders.
 *
 * @param {{ lines: string[], participants: { alias: string }[] }} corpus
 */
export function indexCorpus(corpus) {
  const texts = [];
  const days = new Set();
  const months = new Set();
  const counts = new Map();
  let total = 0;
  for (const line of corpus.lines) {
    const m = LINE.exec(line);
    if (!m) continue;
    days.add(m[1]);
    months.add(m[1].slice(0, 7));
    const text = normalize(m[4]);
    texts.push(text);
    for (const word of text.split(" ")) {
      if (!word) continue;
      counts.set(word, (counts.get(word) ?? 0) + 1);
      total += 1;
    }
  }
  const years = [...days].map((d) => Number(d.slice(0, 4)));
  return {
    haystack: ` ${texts.join(" | ")} `,
    days,
    months,
    firstYear: Math.min(...years),
    lastYear: Math.max(...years),
    counts,
    total,
    // Every sender, not just the 50 most active the digest lists.
    aliases: new Set([
      ...corpus.participants.map((p) => p.alias),
      ...corpus.lines.map((l) => LINE.exec(l)?.[3]).filter(Boolean),
    ]),
  };
}

/** Every piece of prose in a reading, with where it came from. */
export function readingTexts(insights) {
  const out = [];
  const add = (field, text) => {
    if (typeof text === "string" && text.trim()) out.push({ field, text });
  };
  add("summary", insights.summary);
  add("vibe", insights.vibe);
  add("answer", insights.answer);
  for (const t of insights.topics ?? []) {
    add("topic.title", t.title);
    add("topic.description", t.description);
  }
  for (const p of insights.people ?? []) {
    add("people.role", p.role);
    add("people.style", p.style);
  }
  for (const d of insights.dynamics ?? []) {
    add("dynamic.title", d.title);
    add("dynamic.description", d.description);
  }
  for (const h of insights.highlights ?? []) add("highlight", h);
  return out;
}

/** In quotation marks, or in the brackets Japanese quotes with. */
const QUOTE =
  /["“”„«»]([^"“”„«»\n]{4,240})["“”«»]|[「『]([^「」『』\n]{2,240})[」』]/g;

/** Quoted passages in a text: what the reading presents as said in the chat. */
export const quotesIn = (text) =>
  [...String(text).matchAll(QUOTE)]
    .map((m) => (m[1] ?? m[2]).trim())
    .filter(
      (q) => normalize(q).split(" ").length >= 2 || normalize(q).length >= 8,
    );

/** Is a quote really in the chat (case, punctuation and emoji aside)? */
export function isGroundedQuote(quote, index) {
  const q = normalize(quote.replace(/…$/, ""));
  if (!q) return true;
  return index.haystack.includes(q);
}

/** First names in a text that the chat never mentions. */
export function inventedNames(text, index) {
  const found = [];
  for (const word of String(text).match(/\p{Lu}[\p{Ll}]+/gu) ?? []) {
    const w = word.toLowerCase();
    if (FIRST_NAMES.has(w) && !index.counts.has(w)) found.push(word);
  }
  return found;
}

/** Placeholders the chat doesn't have ("Person F" in a chat of two). */
export function unknownAliases(text, index) {
  return [
    ...String(text).matchAll(
      /\b(?:Person|Persona|Personne|Pessoa)\s+([A-Z]{1,2})\b/g,
    ),
  ]
    .map((m) => `Person ${m[1]}`)
    .filter((alias) => !index.aliases.has(alias));
}

const MONTHS = {
  january: 1,
  february: 2,
  march: 3,
  april: 4,
  may: 5,
  june: 6,
  july: 7,
  august: 8,
  september: 9,
  october: 10,
  november: 11,
  december: 12,
  januar: 1,
  februar: 2,
  märz: 3,
  mai: 5,
  juni: 6,
  juli: 7,
  oktober: 10,
  dezember: 12,
  enero: 1,
  febrero: 2,
  marzo: 3,
  abril: 4,
  mayo: 5,
  junio: 6,
  julio: 7,
  agosto: 8,
  septiembre: 9,
  octubre: 10,
  noviembre: 11,
  diciembre: 12,
  janvier: 1,
  février: 2,
  mars: 3,
  avril: 4,
  juin: 6,
  juillet: 7,
  août: 8,
  septembre: 9,
  octobre: 10,
  novembre: 11,
  décembre: 12,
  gennaio: 1,
  febbraio: 2,
  aprile: 4,
  maggio: 5,
  giugno: 6,
  luglio: 7,
  settembre: 9,
  ottobre: 10,
  dicembre: 12,
  janeiro: 1,
  fevereiro: 2,
  março: 3,
  maio: 5,
  junho: 6,
  julho: 7,
  setembro: 9,
  outubro: 10,
  novembro: 11,
  dezembro: 12,
};
const pad = (n) => String(n).padStart(2, "0");

/**
 * Dates a text states that no message was sent on: a day (2024-03-05,
 * 5.3.2024, 03/05/2024), a month with its year (March 2024), or a year
 * outside the chat.
 */
export function wrongDates(text, index) {
  const wrong = [];
  const s = String(text);
  for (const m of s.matchAll(/\b(\d{4})-(\d{2})-(\d{2})\b/g)) {
    if (!index.days.has(`${m[1]}-${m[2]}-${m[3]}`)) wrong.push(m[0]);
  }
  for (const m of s.matchAll(/\b(\d{1,2})[./](\d{1,2})[./](\d{4})\b/g)) {
    const a = `${m[3]}-${pad(m[2])}-${pad(m[1])}`;
    const b = `${m[3]}-${pad(m[1])}-${pad(m[2])}`;
    if (!index.days.has(a) && !index.days.has(b)) wrong.push(m[0]);
  }
  for (const m of s.matchAll(/\b(\p{L}+)\s+(\d{4})\b/gu)) {
    const month = MONTHS[m[1].toLowerCase()];
    if (month && !index.months.has(`${m[2]}-${pad(month)}`)) wrong.push(m[0]);
  }
  for (const m of s.matchAll(/\b(19\d{2}|20\d{2})\b/g)) {
    const year = Number(m[1]);
    if (year < index.firstYear || year > index.lastYear + 1) wrong.push(m[0]);
  }
  return wrong;
}

/** Phrases that fit any chat: a reading made of them says nothing. */
const GENERIC = [
  "strong bond",
  "deep connection",
  "close bond",
  "close relationship",
  "communicate openly",
  "open communication",
  "mutual respect",
  "support each other",
  "supportive of each other",
  "healthy relationship",
  "share a lot",
  "share their thoughts",
  "various topics",
  "different topics",
  "a variety of",
  "everyday life",
  "daily life",
  "keep each other updated",
  "enge bindung",
  "starke bindung",
  "tiefe verbindung",
  "enge beziehung",
  "offen kommunizieren",
  "offene kommunikation",
  "gegenseitigen respekt",
  "unterstützen sich gegenseitig",
  "verschiedene themen",
  "alltag",
  "halten sich auf dem laufenden",
];

/** Words common enough in this chat to say nothing specific about it. */
const isDistinctive = (word, index) => {
  if (word.length < 4) return false;
  const n = index.counts.get(word) ?? 0;
  return n > 0 && n / index.total <= 0.002;
};

/** Does an item point at something concrete from the chat? */
export function isSpecific(text, index) {
  if (quotesIn(text).some((q) => isGroundedQuote(q, index))) return true;
  if (/\d/.test(text.replace(/\bPerson [A-Z]+\b/g, ""))) return true;
  return normalize(text)
    .split(" ")
    .some((w) => isDistinctive(w, index));
}

const words = (text) =>
  new Set(
    normalize(text)
      .split(" ")
      .filter((w) => w.length > 3),
  );
const overlap = (a, b) => {
  const A = words(a);
  const B = words(b);
  if (!A.size || !B.size) return 0;
  let shared = 0;
  for (const w of A) if (B.has(w)) shared += 1;
  return shared / Math.min(A.size, B.size);
};

/** Pairs of items that say nearly the same thing. */
export function repeats(texts) {
  let count = 0;
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      if (overlap(texts[i], texts[j]) >= 0.7) count += 1;
    }
  }
  return count;
}

const sentences = (text) =>
  splitSentences(String(text)).filter((s) => s.trim().length > 2).length;

/**
 * Every score for one reading.
 *
 * @param {any} insights the reading, placeholders not yet replaced
 * @param {ReturnType<typeof indexCorpus>} index
 * @param {{ lang: string, asked: boolean, participants: number }} context
 */
export function scoreReading(insights, index, { lang, asked, participants }) {
  const issues = [];
  const check = (list, ok, issue) => {
    list.push(ok);
    if (!ok) issues.push(issue);
  };

  const format = [];
  const all = readingTexts(insights);
  const joined = all.map((t) => t.text).join("\n");
  check(format, !!insights.summary?.trim(), "format: no summary");
  check(
    format,
    sentences(insights.summary) <= 4 && (insights.summary ?? "").length <= 700,
    "format: summary too long",
  );
  const vibeWords = (insights.vibe ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  check(format, vibeWords >= 1 && vibeWords <= 6, "format: vibe not 1-6 words");
  check(
    format,
    (insights.topics?.length ?? 0) >= 2,
    "format: fewer than 2 topics",
  );
  check(
    format,
    (insights.dynamics?.length ?? 0) >= 2,
    "format: fewer than 2 dynamics",
  );
  check(
    format,
    (insights.highlights?.length ?? 0) >= 1,
    "format: no highlight",
  );
  const expectedPeople = Math.min(participants, 8);
  const people = insights.people ?? [];
  check(
    format,
    people.length >= Math.min(expectedPeople, 2) && people.length <= 8,
    "format: people missing",
  );
  check(
    format,
    new Set(people.map((p) => p.name)).size === people.length &&
      people.every((p) => index.aliases.has(p.name)),
    "format: people not named by their placeholders",
  );
  check(
    format,
    !/<\/?think>|```|^\s*[{[]|"\w+"\s*:/m.test(joined),
    "format: leftover markup or JSON",
  );
  check(
    format,
    !/\[(phone|email|link|iban)\]/i.test(joined),
    "format: privacy blanks repeated",
  );
  if (asked) {
    check(
      format,
      sentences(insights.answer) >= 2,
      "format: question not answered",
    );
  }

  const grounding = [];
  for (const { field, text } of all) {
    for (const q of quotesIn(text)) {
      check(
        grounding,
        isGroundedQuote(q, index),
        `grounding: quote not in chat (${field}): "${q.slice(0, 60)}"`,
      );
    }
    for (const name of inventedNames(text, index)) {
      check(grounding, false, `grounding: invented name (${field}): ${name}`);
    }
    for (const alias of unknownAliases(text, index)) {
      check(grounding, false, `grounding: no such person (${field}): ${alias}`);
    }
    for (const date of wrongDates(text, index)) {
      check(
        grounding,
        false,
        `grounding: date not in chat (${field}): ${date}`,
      );
    }
  }
  // Grounding is about what was claimed: nothing wrong is a pass.
  if (!grounding.length) grounding.push(true);

  const language = [];
  for (const { field, text } of all) {
    if (field === "vibe") continue;
    const prose = text.replace(QUOTE, " ");
    check(
      language,
      isInLanguage(prose, lang),
      `language: not ${lang} (${field}): ${prose.slice(0, 60)}`,
    );
  }
  if (!language.length) language.push(false);

  const items = [
    ...(insights.topics ?? []).map((t) => `${t.title}: ${t.description}`),
    ...(insights.dynamics ?? []).map((d) => `${d.title}: ${d.description}`),
    ...(insights.highlights ?? []),
    ...people.map((p) => p.style),
  ].filter(Boolean);
  const specific = items.filter((t) => isSpecific(t, index)).length;
  const generic = items.filter((t) =>
    GENERIC.some((g) => normalize(t).includes(g)),
  ).length;
  // Style lines share their frame by design ("Writes short messages, …");
  // only identical ones repeat. Everything else must not say the same twice.
  const styles = people.map((p) => p.style).filter(Boolean);
  const repeated =
    repeats(items.filter((t) => !styles.includes(t))) +
    (styles.length - new Set(styles).size);
  if (generic) issues.push(`usefulness: ${generic} generic item(s)`);
  if (repeated) issues.push(`usefulness: ${repeated} repeated pair(s)`);
  const usefulness = items.length
    ? Math.max(0, (specific - generic - repeated) / items.length)
    : 0;

  const mean = (list) => list.filter(Boolean).length / list.length;
  const scores = {
    format: mean(format),
    grounding: mean(grounding),
    language: mean(language),
    usefulness,
  };
  return {
    ...scores,
    quality:
      (scores.format + scores.grounding + scores.language + scores.usefulness) /
      4,
    issues,
  };
}
