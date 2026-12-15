/**
 * Every slot the model fills is checked before it reaches the reading: in
 * the language asked for, the right size, naming only people who are there,
 * claiming nothing (a quote, a name, a number) its source doesn't hold, and
 * not the model's own instructions said back.
 * A slot that fails is dropped and compose.js uses its template instead;
 * the reason goes into the run's log so the eval can count it.
 */
import { isInLanguage } from "./language.js";
import { FIRST_NAMES } from "./names.js";
import { TONES } from "./templates.js";
import { COMMON, FILLER } from "./slices.js";

const norm = (text) =>
  String(text ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’`´]/g, "'")
    .replace(/[^\p{L}\p{N}'\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();

const PLACEHOLDER = /\b(?:Person|Persona|Personne|Pessoa)\s+([A-Z]{1,2})\b/g;
/** A quote: in quotation marks, or in the brackets Japanese quotes with. */
const QUOTED =
  /["“”„«»]([^"“”„«»\n]{3,240})["“”«»]|[「『]([^「」『』\n]{2,240})[」』]/g;

/** Topics that fit every chat, in the six languages: no topic at all. */
const EMPTY_TOPICS = new Set(
  "chat conversation conversations talk talking messages message everyday life daily life various topics small talk unterhaltung gespräch gespräche nachrichten alltag smalltalk verschiedenes conversación charla mensajes vida diaria conversation discussion messages quotidien conversa mensagens dia a dia conversazione chiacchiere messaggi quotidianità".split(
    " ",
  ),
);

/** Labels for a mood or a kind of message rather than what it's about. */
const NOT_A_SUBJECT =
  /^(?:an? |the |ein(?:e|en)? |die |der |das |un[ae]? |le |la |o |a )?(?:funny|lustige?|divertid[oa]|drôle|engraçad[oa])\b|greeting|humou?r|\bjokes?\b|banter|catching up|small ?talk|begrüßung|\bwitze\b|\bspaß\b|saludo|broma|salutation|blague|saluto|scherz/i;

const wordsOf = (text) =>
  norm(String(text ?? "").replace(PLACEHOLDER, " "))
    .split(" ")
    .filter(Boolean);

/**
 * Does a slot repeat the task's own instructions (tasks.js)? The 1B model
 * sometimes answers with them: "Never a person, a subject, plan or event
 * from the excerpt." as what happens in a chat. Five words in a row from
 * the instructions, or a short slot found in them whole, is an echo.
 * Placeholders don't count: the instructions list them, and so do answers.
 *
 * @param {string} text
 * @param {string} [instructions] the task's system text
 */
export function echoesInstructions(text, instructions) {
  if (!instructions) return false;
  const told = wordsOf(instructions);
  const said = wordsOf(text);
  if (said.length >= 2 && ` ${told.join(" ")} `.includes(` ${said.join(" ")} `))
    return true;
  const N = 5;
  const runs = new Set();
  for (let i = 0; i + N <= told.length; i++)
    runs.add(told.slice(i, i + N).join(" "));
  for (let i = 0; i + N <= said.length; i++) {
    if (runs.has(said.slice(i, i + N).join(" "))) return true;
  }
  return false;
}

/**
 * Problems with a piece of model prose, or [] if it may be shown.
 *
 * @param {string} text
 * @param {{ lang: string, source: string, aliases: string[],
 *   minWords?: number, maxWords?: number, instructions?: string }} context
 *   `source`: everything the model was shown; what the text may draw on.
 *   `instructions`: what it was told (the task's system text); never an
 *   answer.
 */
export function proseIssues(
  text,
  { lang, source, aliases, minWords = 1, maxWords = 40, instructions },
) {
  const issues = [];
  const s = String(text ?? "").trim();
  const words = s.split(/\s+/).filter(Boolean).length;
  if (!s) return ["empty"];
  if (words < minWords) issues.push("too_short");
  if (words > maxWords) issues.push("too_long");
  // Quoted chat text may be in the chat's own language and script; the
  // rest is the reading's. A line copied unquoted from a Japanese chat into
  // an English reading fails here.
  if (!isInLanguage(s.replace(QUOTED, " "), lang)) issues.push("language");
  if (echoesInstructions(s, instructions)) issues.push("instructions");
  if (/[{}<>]|```|\\n/.test(s)) issues.push("markup");
  const known = new Set(aliases);
  for (const m of s.matchAll(PLACEHOLDER)) {
    if (!known.has(`Person ${m[1]}`)) issues.push("unknown_person");
  }
  const haystack = ` ${norm(source)} `;
  for (const m of s.matchAll(QUOTED)) {
    const quote = norm(m[1] ?? m[2]);
    if (!haystack.includes(` ${quote} `) && !haystack.includes(quote)) {
      issues.push("quote_not_in_source");
    }
  }
  for (const word of s.match(/\p{Lu}\p{Ll}+/gu) ?? []) {
    const w = word.toLowerCase();
    if (FIRST_NAMES.has(w) && !haystack.includes(` ${w} `))
      issues.push("invented_name");
  }
  // Numbers come from code: one the source doesn't have was made up.
  for (const n of s.replace(PLACEHOLDER, "").match(/\d+(?:[.,:]\d+)*/g) ?? []) {
    if (!String(source).includes(n)) issues.push("invented_number");
  }
  return [...new Set(issues)];
}

/** I, we and you, in the six languages: a message retold, not described. */
const FIRST_PERSON =
  /(?:^|[^\p{L}])(?:i|i'm|i'll|i've|my|me|we|our|you|your|ich|mir|mich|mein\w*|wir|uns|du|dich|dir|yo|mi|me|nosotros|tú|je|j'|moi|nous|tu|io|noi|eu|nós|você)(?=[^\p{L}']|$)/iu;

/** Words that say who did something, not what: no evidence either way. */
const VERBS = new Set(
  "says said asks asked tells told writes wrote replies replied answers answered suggests suggested mentions mentioned sends sent shares shared agrees agreed wants wanted thinks thought feels felt then also that they them with about their sagt fragt schreibt antwortet schlägt erzählt meint findet möchte will dann auch dass über ihre sich dice pregunta escribe responde propone dit demande écrit répond propose dice chiede scrive risponde propone diz pergunta escreve responde sugere".split(
    " ",
  ),
);
const stems = (text) =>
  (
    String(text)
      .toLowerCase()
      .match(/\p{L}{4,}/gu) ?? []
  )
    .filter((w) => !VERBS.has(w))
    .map((w) => w.slice(0, 5));

/**
 * Does a "Person X does …" clause point at what someone else wrote? Its
 * content words are looked up in X's messages and in everyone else's; a
 * clause only the others' messages match was given to the wrong person.
 */
export function misattributed(sentence, slice) {
  for (const m of String(sentence).matchAll(
    /\b(?:Person|Persona|Personne|Pessoa)\s+([A-Z]{1,2})\b([^.,;:!?]*)/g,
  )) {
    const alias = `Person ${m[1]}`;
    const clause = stems(m[2].split(/\b(?:and|und|y|et|e)\b/)[0]).slice(0, 6);
    if (!clause.length) continue;
    const own = new Set(
      stems(
        slice.lines
          .filter((l) => l.a === alias)
          .map((l) => l.x)
          .join(" "),
      ),
    );
    const other = new Set(
      stems(
        slice.lines
          .filter((l) => l.a !== alias)
          .map((l) => l.x)
          .join(" "),
      ),
    );
    const mine = clause.filter((w) => own.has(w)).length;
    const theirs = clause.filter((w) => other.has(w) && !own.has(w)).length;
    if (theirs > 0 && mine === 0) return true;
  }
  return false;
}

/**
 * A slice description, slot by slot: each is the value to use or null.
 *
 * @param {Record<string, unknown> | null} answer parsed model output
 * @param {{ lines: { n: number, a: string, x: string }[] }} slice
 * @param {string} lang
 * @param {string} [instructions] the task's system text (describeSlice)
 * @returns {{ topic: string | null, about: string | null, tone: string | null,
 *   moment: number | null, issues: string[] }}
 */
export function checkSlice(answer, slice, lang, instructions = "") {
  const issues = [];
  if (!answer) {
    return {
      topic: null,
      raw: null,
      about: null,
      tone: null,
      moment: null,
      issues: ["unparsed"],
    };
  }
  const source = slice.lines.map((l) => `${l.a}: ${l.x}`).join("\n");
  const aliases = [...new Set(slice.lines.map((l) => l.a))];

  let topic =
    typeof answer.topic === "string"
      ? answer.topic.trim().replace(/[.!]+$/, "")
      : "";
  const topicIssues = proseIssues(topic, {
    lang,
    source,
    aliases,
    maxWords: 6,
    instructions,
  });
  if (/Person [A-Z]/.test(topic)) topicIssues.push("person_as_topic");
  if (EMPTY_TOPICS.has(norm(topic)) || NOT_A_SUBJECT.test(topic)) {
    topicIssues.push("empty_topic");
  }
  // A filler word ("Natürlich", "Same") or a message's own words ("Kurz
  // telefonieren?", "Mega Event 🤯") is no subject.
  const topicWords = norm(topic).split(" ").filter(Boolean);
  if (
    /[?!]|\p{Extended_Pictographic}/u.test(topic) ||
    (topicWords.length === 1 &&
      (COMMON.has(topicWords[0]) ||
        FILLER.has(topicWords[0]) ||
        topicWords[0].length < 4))
  ) {
    topicIssues.push("not_a_topic");
  }
  if (topic.length > 56) topicIssues.push("too_long");
  if (topicIssues.length) {
    issues.push(...topicIssues.map((i) => `topic:${i}`));
    topic = null;
  }
  // As written for running text ("travel plans"); capitalized as a title.
  const raw = topic;
  if (topic) topic = topic.charAt(0).toUpperCase() + topic.slice(1);

  let about = typeof answer.about === "string" ? answer.about.trim() : "";
  const aboutIssues = proseIssues(about, {
    lang,
    source,
    aliases,
    minWords: 4,
    maxWords: 32,
    instructions,
  });
  // Who did what is where a small model goes wrong: the sentence says what
  // happens, and the highlight (quoted, with its author) says who.
  // Who did what is where a small model goes wrong ("Person A cancels"
  // when Person B did): each "Person X …" must be about X's own messages.
  if (misattributed(about, slice)) aboutIssues.push("misattributed");
  // A message copied ("Meet at Davos Platz.") describes nothing.
  const copy = norm(about);
  if (
    /\bperson [a-z]{1,2}:/i.test(about) ||
    (copy.split(" ").length >= 3 &&
      slice.lines.some((l) => norm(l.x).includes(copy)))
  ) {
    aboutIssues.push("copied_message");
  }
  // "I forgot to help Max" is a message retold, not a description of one.
  if (FIRST_PERSON.test(about)) aboutIssues.push("first_person");
  if (aboutIssues.length) {
    issues.push(...aboutIssues.map((i) => `about:${i}`));
    about = null;
  } else if (!/[.!?…]$/.test(about)) {
    about = `${about}.`;
  }

  const tone = TONES.includes(answer.tone) ? answer.tone : null;
  if (!tone) issues.push("tone:invalid");

  let moment = Number.isInteger(answer.moment) ? answer.moment : null;
  const line = slice.lines.find((l) => l.n === moment);
  // A highlight has to say something: "ok" or one emoji is no moment.
  if (!line || (line.x.match(/[\p{L}\p{N}]+/gu) ?? []).length < 4) {
    issues.push("moment:invalid");
    moment = null;
  }
  return { topic, raw, about, tone, moment, issues };
}

/**
 * Sentences, each keeping its . ! or ?. A loop, not a lookbehind split:
 * Safari before 16.4 can't parse lookbehind and the whole chunk fails.
 *
 * @param {string} text
 */
export function splitSentences(text) {
  const out = [];
  let start = 0;
  for (const m of text.matchAll(/[.!?]\s+/g)) {
    out.push(text.slice(start, m.index + 1));
    start = m.index + m[0].length;
  }
  out.push(text.slice(start));
  return out;
}

/**
 * The model's note on the reader's question, or null with the reasons.
 *
 * @param {Record<string, unknown> | null} parsed
 * @param {{ lang: string, source: string, aliases: string[],
 *   instructions?: string }} context
 */
export function checkNote(parsed, context) {
  const text = typeof parsed?.note === "string" ? parsed.note.trim() : "";
  const issues = proseIssues(text, { ...context, minWords: 6, maxWords: 55 });
  const sentences = splitSentences(text).filter((s) => s.length > 2).length;
  if (sentences > 2) issues.push("sentences");
  if (/\d/.test(text.replace(/\bPerson [A-Z]+\b/g, ""))) issues.push("number");
  if (/\bas an ai\b|\blanguage model\b|\bals ki\b/i.test(text))
    issues.push("meta");
  return { note: issues.length ? null : text, issues: [...new Set(issues)] };
}
