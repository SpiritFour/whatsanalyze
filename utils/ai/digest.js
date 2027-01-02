import { participantMessages } from "~/utils/utils";
import { analyzeInactivity } from "~/utils/inactivity";
import { idLine } from "~/utils/ai/ask/citations";

/**
 * Reduce a chat to what an AI analysis is allowed to see.
 *
 * Runs in the browser for both the on-device and the cloud model, so the cloud
 * only ever receives this: excerpts sampled across the whole chat, with every
 * participant renamed to a placeholder and phone numbers, emails and links
 * blanked. The placeholders map back to the real names on the device
 * (`restoreNames`), so the answer still reads "Anna", without the cloud ever
 * having been told who Anna is.
 */

/** Messages in one excerpt. Long enough to follow a conversation. */
const WINDOW = 20;
/** A single message is cut here, so one wall of text can't eat the budget. */
const MAX_MESSAGE_CHARS = 280;
/**
 * Participants listed, the most active first: what the cloud function's
 * digestSchema accepts. A bigger group was sent whole and turned away as
 * "Malformed analysis request". The rest still appear in the transcript.
 */
const MAX_PARTICIPANTS = 50;

/** Far above any real name; a longer one is a damaged line of the export. */
const MAX_NAME_CHARS = 200;

/** WhatsApp's stand-ins for media, in the languages it exports. */
const MEDIA_PLACEHOLDER =
  /^<.*(omitted|omitido|omis|weggelassen|ausgeschlossen|omessi|ocultad|non inclus|nicht einbezogen)>$|^(image|video|audio|sticker|GIF|document) omitted$/i;

const ESCAPE = /[.*+?^${}()|[\]\\]/g;

/**
 * Cut to at most `max` UTF-16 units from the start (`head`) or the end
 * (`tail`) without splitting an emoji in two: half of one makes OpenAI turn
 * the whole request down as invalid JSON.
 */
const isHighSurrogate = (code) => code >= 0xd800 && code <= 0xdbff;
const isLowSurrogate = (code) => code >= 0xdc00 && code <= 0xdfff;
const head = (text, max) =>
  text.length <= max
    ? text
    : text.slice(0, isHighSurrogate(text.charCodeAt(max - 1)) ? max - 1 : max);
const tail = (text, max) => {
  if (text.length <= max) return text;
  const start = text.length - max;
  return text.slice(isLowSurrogate(text.charCodeAt(start)) ? start + 1 : start);
};

const alias = (index) => {
  let label = "";
  let n = index;
  do {
    label = String.fromCharCode(65 + (n % 26)) + label;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return `Person ${label}`;
};

/**
 * Chinese and Japanese put no space around a name ("健太の返信", "家豪每次"),
 * and Korean writes its particles onto it ("서준이 때문에"). Script
 * extensions, so the "々" and "ー" inside names count too.
 */
const CJK_CLASS = "\\p{scx=Han}\\p{scx=Hira}\\p{scx=Kana}\\p{scx=Hang}";
const CJK = new RegExp(`[${CJK_CLASS}]`, "u");
/** A letter or digit that makes a name part of a longer word. */
const WORD_CHAR = "[\\p{L}\\p{N}]";
/** The same, but CJK, which runs straight into names, doesn't count. */
const SPACED_WORD_CHAR = `(?![${CJK_CLASS}])${WORD_CHAR}`;
/** Hebrew writes "and, the, in, as, to, from, that" onto the next word. */
const HEBREW = /\p{Script=Hebrew}/u;
const HEBREW_PREFIX = "[ובהכלמש]";

/**
 * A name as a whole word, in any script: "Ana" must not match "Banana".
 *
 * Except where that would never match. The edge of a name in Chinese,
 * Japanese or Korean script is matched whatever its neighbour, and any
 * name may touch CJK text ("Kenさん"). A Hebrew name may carry one or two
 * prefix letters, which stay in front of the placeholder ("ליונתן" →
 * "לPerson A").
 *
 * Both replace too much at times, which is the safer mistake: a name that is
 * also a word goes as that word too (the given name "美麗" of "李美麗" is
 * "beautiful"), a CJK name goes inside longer words that contain it, and a
 * Hebrew name goes where a word happens to start with a prefix letter
 * before it ("אור" in "לאור", "in light of"). A one-character CJK name is
 * the exception: it keeps the whole-word check, or "愛" would take "可愛い"
 * ("cute") with it.
 */
const namePattern = (name) => {
  const chars = [...name];
  const single = chars.length === 1 && CJK.test(name);
  const open = (char) => !single && CJK.test(char);
  // The edge before the name is group 1, matched and put back with "$1"
  // rather than a lookbehind, which Safari before 16.4 can't even parse.
  // shortcut: a name that starts and ends with a symbol, written twice with
  // nothing between ("🌸Ana🌸🌸Ana🌸"), keeps its second copy; fine unless seen.
  let before = open(chars[0])
    ? "()"
    : `(^|[^\\p{L}\\p{N}]${single ? "" : `|[${CJK_CLASS}]`})`;
  if (HEBREW.test(chars[0])) {
    before = `((?:^|[^\\p{L}\\p{N}])${HEBREW_PREFIX}{0,2})`;
  }
  const word = single ? WORD_CHAR : SPACED_WORD_CHAR;
  const after = open(chars.at(-1)) ? "" : `(?!${word})`;
  return new RegExp(`${before}${name.replace(ESCAPE, "\\$&")}${after}`, "giu");
};

/**
 * The parts of a name in Chinese, Japanese or Korean script that a chat
 * uses on their own. The family name comes first ("佐藤 美咲"), and both
 * parts go: friends use the given name, Japanese colleagues the family name
 * ("佐藤さん"). Without a space, a three-character Chinese or Korean name is
 * a one-character family name and a given name ("林家豪", "박서준"), four
 * characters are two and two ("佐藤美咲", "남궁민수"), and a Japanese given
 * name in kana follows the family name in kanji ("田中ゆい").
 */
function cjkParts(name) {
  const words = name.split(/[\s・]+/).filter(Boolean);
  if (words.length > 1) return words;
  const kana = name.match(/^(\p{Script=Han}+)([\p{scx=Hira}\p{scx=Kana}]+)$/u);
  if (kana) return [kana[1], kana[2]];
  const chars = [...name];
  if (!/^(?:\p{Script=Han}+|\p{Script=Hangul}+)$/u.test(name)) return [];
  if (chars.length === 3) return [chars.slice(1).join("")];
  if (chars.length === 4) {
    return [chars.slice(0, 2).join(""), chars.slice(2).join("")];
  }
  return [];
}

/**
 * Whether part of a name is worth replacing on its own. A one- or two-letter
 * first name would match half the chat; in CJK script two characters are a
 * whole given name, but one ("金", "이") is a word far more often.
 */
const usablePart = (part) =>
  CJK.test(part)
    ? [...part].length >= 2
    : part.length >= 3 && !/^\+?\d/.test(part);

/**
 * A name as it can be looked for in a text. A damaged export can give one tens
 * of thousands of characters, mostly empty bytes: too large for a pattern,
 * which failed the whole analysis.
 */
const searchable = (author) =>
  head(author.replace(/\p{Cc}+/gu, " ").trim(), MAX_NAME_CHARS).trim();

const pad = (n) => String(n).padStart(2, "0");
const stamp = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
const day = (d) => stamp(d).slice(0, 10);

/**
 * @param {import("~/composables/useChatTool").ChatMessage[]} messages
 * @param {number} maxChars transcript budget
 * @param {{ ids?: boolean }} [options] `ids`: each transcript line starts
 *   with its message ID ("[m412] …"), for a reading that cites them
 * @returns {{ digest: import("~/functions/src/ai/insights").ChatDigest,
 *   names: Record<string, string>, anonymize: (text: string) => string,
 *   messages: { t: number, a: string, x: string }[] }}
 *   `names` maps placeholder → real name, to undo the renaming in the
 *   answer; `anonymize` applies the same renaming to any other text;
 *   `messages` is every message as the model may see it, which stays on
 *   the device (the on-device reading counts over all of them); `sources`
 *   is the chat message each of those came from, also only on the device;
 *   `counts`
 *   is who starts conversations and the average reply, as the results
 *   page counts them (see sharedCounts).
 */
export function buildDigest(messages, maxChars, { ids = false } = {}) {
  const spoken = participantMessages(messages);
  if (!spoken.length) throw new Error("no_messages");

  const counts = new Map();
  for (const m of spoken) counts.set(m.author, (counts.get(m.author) ?? 0) + 1);
  const authors = [...counts.entries()].sort((a, b) => b[1] - a[1]);

  const names = {};
  const aliasOf = new Map();
  // Full names first, then first names, so "Anna Schmidt" is replaced whole
  // before "Anna" gets a chance to leave "Person A Schmidt" behind.
  const replacements = [];
  const firstNames = [];
  // Every name and part of one as it stands in a text, for `anyName`.
  const written = [];
  authors.forEach(([author], i) => {
    const a = alias(i);
    names[a] = author;
    aliasOf.set(author, a);
    const name = searchable(author);
    if (!name) return;
    replacements.push([namePattern(name), `$1${a}`]);
    written.push(name);
    const cjk = CJK.test(name);
    // The full name run together is a handle or a password, never a word:
    // match it anywhere ("janedoe92", "JaneDoeStreet"). In CJK script it is
    // simply how the name is written ("佐藤美咲" for "佐藤 美咲").
    const joined = name.replace(/\s+/g, "");
    if (joined !== name && (joined.length >= 6 || cjk)) {
      replacements.push([new RegExp(joined.replace(ESCAPE, "\\$&"), "gi"), a]);
      written.push(joined);
    }
    const parts = cjk ? cjkParts(name) : [name.split(/\s+/)[0]];
    for (const part of parts) {
      if (part !== name && usablePart(part)) {
        firstNames.push([namePattern(part), `$1${a}`]);
        written.push(part);
      }
    }
  });
  replacements.push(...firstNames);
  // Most messages name nobody. One look for any name first: trying a group's
  // hundreds of patterns on every message froze the page for seconds.
  const anyName = new RegExp(
    written.map((name) => name.replace(ESCAPE, "\\$&")).join("|"),
    "iu",
  );

  // Also used on the reader's own question, which can name people too.
  const anonymize = (text) => {
    let out = text
      .replace(/\u200e/g, "")
      .replace(/https?:\/\/\S+|www\.\S+/gi, "[link]")
      .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, "[email]")
      // Before phone numbers: an IBAN's digits would otherwise half match.
      .replace(
        /\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){2,7}(?: ?[A-Z0-9]{1,3})?\b/g,
        "[iban]",
      )
      // Nine digits or more: a phone number, not a date like 12.10.2026.
      .replace(/\+?\d[\d\s\-/().]{6,}\d/g, (m) =>
        m.replace(/\D/g, "").length >= 9 ? "[phone]" : m,
      );
    if (anyName.test(out)) {
      for (const [pattern, a] of replacements) out = out.replace(pattern, a);
    }
    return out.replace(/\s+/g, " ").trim();
  };
  const scrub = (text) => {
    const out = anonymize(text);
    return out.length > MAX_MESSAGE_CHARS
      ? `${head(out, MAX_MESSAGE_CHARS)}…`
      : out;
  };

  const lines = [];
  // The same messages as data, for the on-device pipeline
  // (utils/ai/onDevice): time, placeholder and the scrubbed text.
  const anonymized = [];
  // And the message each one came from, which stays on the device: where a
  // citation of "m412" opens the chat (components/ai/AiCoach.vue).
  const sources = [];
  for (const m of spoken) {
    const text = String(m.message ?? "")
      .replace(/\u200e/g, "")
      .trim();
    if (!text || m.attachment || MEDIA_PLACEHOLDER.test(text)) continue;
    const x = scrub(text);
    const entry = { t: m.date.getTime(), a: aliasOf.get(m.author), x };
    lines.push(
      ids
        ? idLine(entry, anonymized.length)
        : `${stamp(m.date)} ${aliasOf.get(m.author)}: ${x}`,
    );
    anonymized.push(entry);
    sources.push(m);
  }
  if (!lines.length) throw new Error("no_messages");

  return {
    digest: {
      participants: authors
        .slice(0, MAX_PARTICIPANTS)
        .map(([author, count]) => ({
          alias: aliasOf.get(author),
          messages: count,
        })),
      totalMessages: spoken.length,
      firstDate: day(spoken[0].date),
      lastDate: day(spoken[spoken.length - 1].date),
      transcript: sample(lines, maxChars),
    },
    names,
    anonymize,
    messages: anonymized,
    sources,
    // The whole transcript's length: more than a budget, and that budget
    // reads only part of the chat.
    chars: lines.join("\n").length,
    counts: sharedCounts(messages, aliasOf),
  };
}

/**
 * Who starts conversations and how long replies take, counted exactly as
 * the results page's lenses count them (utils/inactivity.js: a new
 * conversation after 6 hours of quiet, media included), by placeholder.
 * The on-device reading states these numbers, so it can never disagree
 * with the page one click away.
 */
function sharedCounts(messages, aliasOf) {
  const inactivity = analyzeInactivity(messages);
  if (!inactivity) return null;
  const people = {};
  for (const p of inactivity.participants) {
    const alias = aliasOf.get(p.name);
    if (!alias) continue;
    people[alias] = {
      starts: p.conversationStartersCount,
      startPct: p.conversationStartersPct,
      avgReplyMs: p.avgResponseTimeMs || null,
    };
  }
  return { conversations: inactivity.conversationInitiations.total, people };
}

/**
 * Every message as a transcript line that starts with its message ID, for
 * "Ask your chat": "[m412] 2026-01-01 12:00 Person A: hi". The ID is the
 * message's index in `messages`, so a citation leads back to it
 * (utils/ai/ask/citations.js).
 *
 * @param {{ t: number, a: string, x: string }[]} messages from buildDigest
 * @returns {string[]}
 */
export function idLines(messages) {
  return messages.map(idLine);
}

/**
 * Something the reader typed for the AI (their question, background the
 * chat doesn't show) as the model may see it: through the chat's own
 * `anonymize`, capped after it, since a name can come out longer as its
 * placeholder. Undefined when there is nothing left to send.
 *
 * @param {(text: string) => string} anonymize from buildDigest
 * @param {string | null | undefined} text
 * @param {number} maxChars
 * @returns {string | undefined}
 */
export function readerText(anonymize, text, maxChars) {
  const out = head(anonymize(String(text ?? "")), maxChars).trim();
  return out || undefined;
}

/**
 * What earlier readings of this chat found (utils/library/known.js), as a
 * later request may carry it: each fact through the chat's own `anonymize`
 * like everything else the reader sends, then as many as fit the limits,
 * in the order given. Undefined when there is nothing to send.
 *
 * @param {(text: string) => string} anonymize from buildDigest
 * @param {string[] | null | undefined} facts
 * @param {{ count: number, chars: number, total: number }} limits the
 *   server's (MAX_KNOWN_* in functions/src/ai/insights.ts)
 * @returns {string[] | undefined}
 */
export function knownFacts(anonymize, facts, { count, chars, total }) {
  const out = [];
  let used = 0;
  for (const fact of facts ?? []) {
    const line = readerText(anonymize, fact.replace(/\s+/g, " "), chars);
    if (!line || used + line.length > total) continue;
    out.push(line);
    used += line.length;
    if (out.length === count) break;
  }
  return out.length ? out : undefined;
}

/**
 * Whole conversations from across the chat rather than its first N lines:
 * evenly spaced windows of consecutive messages, the last one always ending
 * on the most recent message.
 */
const SEPARATOR = "\n…\n";

export function sample(lines, maxChars) {
  const all = lines.join("\n");
  if (all.length <= maxChars) return all;

  const avgLine = all.length / lines.length;
  const windows = Math.max(
    1,
    Math.floor(maxChars / (avgLine * WINDOW + SEPARATOR.length)),
  );
  const lastStart = Math.max(0, lines.length - WINDOW);
  const starts = Array.from({ length: windows }, (_, i) =>
    windows === 1 ? lastStart : Math.round((lastStart * i) / (windows - 1)),
  );

  // Newest first, so if the estimate overshoots it is the oldest excerpt
  // that is dropped, never the latest.
  const chunks = [];
  let used = 0;
  for (const start of [...new Set(starts)].reverse()) {
    const chunk = lines.slice(start, start + WINDOW).join("\n");
    const need = chunks.length ? chunk.length + SEPARATOR.length : chunk.length;
    if (used + need > maxChars) continue;
    chunks.unshift(chunk);
    used += need;
  }
  // A single window bigger than the budget still has to say something.
  if (!chunks.length) return tail(all, maxChars);
  return chunks.join(SEPARATOR);
}

/**
 * Put the real names back wherever the model wrote a placeholder — including
 * where it translated "Person" into the language it was asked to answer in,
 * then with or without a space ("人物A", "사람 A", "אדם A"). German writes
 * the possessive without an apostrophe ("Person Bs Entschuldigung"): the
 * "s" stays, on the name.
 */
const PLACEHOLDER =
  /(?:\b(?:Person|Persona|Personne|Pessoa)\s+|(?:人物|パーソン|사람|인물|व्यक्ति|אדם) ?)([A-Z]{1,2})(s?)\b/g;

export function restoreNames(insights, names) {
  const restore = (text) =>
    text.replace(PLACEHOLDER, (match, label, s) =>
      names[`Person ${label}`] ? names[`Person ${label}`] + s : match,
    );
  return JSON.parse(JSON.stringify(insights), (_key, value) =>
    typeof value === "string" ? restore(value) : value,
  );
}

/**
 * Letters that are also a word, by the language of the answer: "A parrot
 * steals the scene". In the other languages no single capital is one.
 */
const LETTER_WORDS = {
  en: "AI",
  es: "AEOUY",
  fr: "AOY",
  it: "AEIO",
  pt: "AEO",
};
/** What a letter after it names, which is no person: "Plan B", "ein A". */
const LETTER_OF =
  /^(?:plan[oe]?|pian[oi]|option|opci[oó]n|opzione|opção|variante?|version|team|equipo|équipe|squadra|group[eo]?|grupo|gruppo|gruppe|type?|tipo|teil|part[ei]?|serie|series|vitamina?e?|hepatitis|note|grade|klasse|classe?|terminal|block|gate|gleis|section|punkt|point|punto|ponto|schritt|step|stufe|level|liga|an?|the|eine?[nmr]?|el|la|le|il|una?|une|uma?|プラン|ビタミン|플랜|비타민)$/iu;
/**
 * What is skipped whole before looking for letters: placeholders already in
 * full, quotes (the chat's own words), "von A nach B", "A bis Z", "A und O".
 */
const SKIP = [
  PLACEHOLDER.source.replace(/\((?!\?)/g, "(?:"),
  "„[^“”]*[“”]",
  "“[^”]*”",
  '"[^"]*"',
  "«[^»]*»",
  "「[^」]*」",
  "\\b(?:von|from|de|da|du) [A-Z] (?:nach|bis|zu|to|à|a|até|hasta) [A-Z]\\b",
  "\\bA (?:bis|to|a|à) Z\\b",
  "\\bA (?:und|und das) O\\b",
].join("|");
const BARE = new RegExp(`${SKIP}|([A-Z])(s?)`, "gu");
/** Another person's letter opening a later clause: ", B plans and C …". */
const NEXT_CLAUSE =
  /(?:[,;]\s+(?:(?:and|but|while|y|e|et|mais|pero|ma|mas)\s+)?|\s(?:and|y|e|et)\s+)([A-Z])(?=\s+(?!(?:and|y|e|et)\s))/gu;
/** "A, B", "A and B": the letter starts a list of people. */
const LISTED =
  /^(?:,\s*|\s*&\s*|\s+(?:and|or|y|o|e|et|ou)\s+)([A-Z])(?![\p{L}\p{N}.'’/-])/u;
/** An English verb ("A greets"), not a noun the article could stand before. */
const ENGLISH_VERB =
  /^\s+(?!(?:series|species|means|news)\b)(?:is|[a-z]+[^\Wsui]s)\b/;

/** What may stand right before a letter on its own, and what may not after. */
const ALONE_BEFORE = new RegExp(`(?:^|[\\s(*、。，：；（${CJK_CLASS}])$`, "u");
const JOINED_AFTER = new RegExp(
  `^(?:${SPACED_WORD_CHAR}|[-/+&#°"”“]|[.'’]\\p{L}| \\d)`,
  "u",
);

/**
 * Write a placeholder out again where the model cut it down to its letter:
 * "Also: A trägt viel, B hat …" becomes "Also: Person A trägt viel, Person B
 * hat …", for restoreNames and the coach's next turn. The prompt asks for
 * the full form, but models shorten it when they sum everyone up.
 *
 * A letter that may be an ordinary one stays ("Plan B", "z. B.", and the
 * article in "A parrot …"), so now and then a person's does too.
 * shortcut: only the first 26 people; "AB" or "TV" is far more often a word.
 *
 * @template T
 * @param {T} answer a reading or a coach's reply, as the model wrote it
 * @param {Record<string, string>} names from buildDigest
 * @param {string} language the answer's (AI_LANGUAGES)
 * @returns {T}
 */
export function fullPlaceholders(answer, names, language) {
  const known = (letter) => !!names[`Person ${letter}`];
  const words = LETTER_WORDS[language] ?? "";

  // People whose letter opens a clause in this part of a sentence.
  const clauses = (part) =>
    [...part.matchAll(NEXT_CLAUSE)].filter((m) => known(m[1])).length;
  // Whether a letter that is also a word stands for a person after all.
  const opensClause = (before, rest) => {
    const sentence = rest.split(/[.!?\n]/)[0];
    if (!sentence.trim() || known(LISTED.exec(sentence)?.[1])) return true;
    const others = clauses(sentence);
    // ", E aparece de noche": the word would be lowercase there.
    if (/,\s*$/.test(before))
      return others + clauses(before.split(/[.!?\n]/).at(-1)) > 0;
    return (
      others > 1 ||
      (others === 1 && language === "en" && ENGLISH_VERB.test(sentence))
    );
  };

  const isPerson = (letter, s, before, rest) => {
    if (!known(letter)) return false;
    const owns = /^['’]s(?!\p{L})/u.test(rest);
    // Alone: not in a word, "A-Team", "A/B", "B2" or "A 7".
    if (!ALONE_BEFORE.test(before) || (!owns && JOINED_AFTER.test(rest)))
      return false;
    // "Bs Anstoß" is German; "As" and "Es" are words.
    if (s && (language !== "de" || letter === "E")) return false;
    // "z. B.", "J. B. Smith"
    if (rest.startsWith(".") && /(?:^|\P{L})\p{L}\.\s*$/u.test(before))
      return false;

    const text = before.replace(/(?:\s*\[m\d+\])+\s*$/, " ");
    const starts = (part) => /(?:^|[.!?…:;–—•*(\n。：；（])\s*$/u.test(part);
    const isWord = words.includes(letter);
    if (starts(text) || (isWord && /,\s*$/.test(text)))
      return !isWord || owns || opensClause(text, rest);
    // "20 C"
    if (/\d\s*$/.test(text)) return false;
    const word = /[\p{L}\p{M}]+(?=\s*$)/u.exec(text);
    if (word && LETTER_OF.test(word[0])) return false;
    // "Hepatitis C", "Serie A": a noun's letter, unless it opens the
    // sentence like "Wenn A schreibt".
    if (word && /^\p{Lu}/u.test(word[0]) && !starts(text.slice(0, word.index)))
      return false;
    // English "I", and a title's "What A Day".
    return !isWord || (letter !== "I" && !/^\s+\p{Lu}/u.test(rest));
  };

  const write = (text) =>
    text.replace(BARE, (match, letter, s, at) =>
      letter &&
      isPerson(letter, s, text.slice(0, at), text.slice(at + match.length))
        ? `Person ${match}`
        : match,
    );
  return JSON.parse(JSON.stringify(answer), (_key, value) =>
    typeof value === "string" ? write(value) : value,
  );
}

/** Messages in a transcript (or part), not counting the "…" between excerpts. */
export const countLines = (transcript) =>
  transcript.split("\n").filter((line) => line && line !== "…").length;

/**
 * What a report can show: blanks dropped, repeats dropped, lists capped. A
 * small model leaves empty items and says the same thing twice; a big one
 * occasionally does too, and an empty card reads as broken either way.
 */
export function tidyInsights(insights) {
  const text = (value) => (typeof value === "string" ? value.trim() : "");
  const unique = (items, key, max) => {
    const seen = new Set();
    return items
      .filter((item) => {
        const k = key(item).toLowerCase();
        if (!k || seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, max);
  };
  const ids = (list) =>
    Array.isArray(list) ? list.filter((id) => typeof id === "string") : [];
  const items = (list, max, extra = () => ({})) =>
    unique(
      (list ?? [])
        .map((i) => ({
          title: text(i.title),
          description: text(i.description),
          cites: ids(i.cites),
          ...extra(i),
        }))
        .filter((i) => i.description),
      (i) => i.description,
      max,
    );
  // Highlights stay plain strings; their citations sit beside them.
  const highlights = unique(
    (insights.highlights ?? []).map((h, i) => ({
      text: text(h),
      cites: ids(insights.highlightCites?.[i]),
    })),
    (h) => h.text,
    3,
  );
  const steps = insights.nextSteps;
  // Fields a reading from before the charts lacks stay out of it.
  const position = (value) =>
    Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : null;
  const { timeline, captions } = insights;
  return {
    answer: text(insights.answer),
    answerShort: text(insights.answerShort),
    answerWhy: (insights.answerWhy ?? [])
      .map((w) => ({ point: text(w?.point), cites: ids(w?.cites) }))
      .filter((w) => w.point)
      .slice(0, 4),
    summary: text(insights.summary),
    vibe: text(insights.vibe),
    topics: items(insights.topics, 5),
    people: unique(
      (insights.people ?? [])
        .map((p) => ({
          name: text(p.name),
          role: text(p.role),
          style: text(p.style),
          attachment: text(p.attachment) || "none",
          attachmentLine: text(p.attachmentLine),
          direct: position(p.direct),
          planner: position(p.planner),
        }))
        .filter((p) => p.name),
      (p) => p.name,
      8,
    ),
    timeline: {
      periods: (timeline?.periods ?? []).map((p) => ({
        title: text(p.title),
        from: text(p.from),
        to: text(p.to),
      })),
      moments: (timeline?.moments ?? [])
        .map((m) => ({
          title: text(m.title),
          cite: text(m.cite),
          date: text(m.date),
          tense: !!m.tense,
        }))
        .filter((m) => m.title && m.date),
    },
    captions: { mood: text(captions?.mood), balance: text(captions?.balance) },
    dynamics: items(insights.dynamics, 4, (i) => ({
      badge: typeof i.badge === "string" ? i.badge : "none",
    })),
    highlights: highlights.map((h) => h.text),
    highlightCites: highlights.map((h) => h.cites),
    nextSteps: {
      try: text(steps?.try),
      ask: text(steps?.ask),
      watch: text(steps?.watch),
      watchBadge:
        typeof steps?.watchBadge === "string" ? steps.watchBadge : "none",
    },
    // Only the New Year's reading has a list of resolutions.
    ...(Array.isArray(insights.resolutions)
      ? {
          resolutions: unique(
            insights.resolutions
              .map((r) => ({
                who: text(r?.who),
                title: text(r?.title),
                description: text(r?.description),
              }))
              .filter((r) => r.title),
            (r) => r.title,
            8,
          ),
        }
      : {}),
  };
}
