/**
 * "Question first": the visitor says who the chat is with and what they want
 * to know before the export steps, then sees one graphic for the first
 * question and asks the AI with a tap. A preview for the team, off for
 * everyone: `?question_first=new` on any page turns it on for the device,
 * `?question_first=control` off again (as `?film_test=` and `?picture_test=`
 * do for their tests). `=free`, `=tomorrow` and `=pro` turn it on with the free
 * questions in that state (freeState), to see each without waiting a day.
 *
 * Nobody is drawn into a group here and nothing is counted. A later 50/50
 * test keeps `new` or `control` where the pick is kept now: every part of the
 * flow asks showsQuestionFirst().
 *
 * The texts are `questionFirst` in utils/translations; `t` here is vue-i18n's.
 */

const KEY = "whatsanalyze_question_first";
const ARMS = ["new", "control", "qa_new", "qa_control"];

const storage = () => {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
};

/** Keeps a team member's pick from the page's query; anything else is ignored. */
export function rememberQuestionFirst(search = "") {
  const picked = new URLSearchParams(search).get("question_first");
  const used = {
    control: { total: 0, day: "" },
    free: { total: 1, day: "" },
    tomorrow: { total: 1, day: utcDay() },
    pro: { total: FREE_TOTAL, day: utcDay() },
  }[picked];
  if (!used && picked !== "new") return;
  try {
    storage()?.setItem(KEY, picked === "control" ? "qa_control" : "qa_new");
    if (used) keepFreeUsed(used);
  } catch {
    // Storage blocked: the preview can't be turned on here.
  }
}

/** This device's group; "control" (today's pages) unless one was kept. */
export function questionFirstArm() {
  try {
    const kept = storage()?.getItem(KEY);
    return ARMS.includes(kept) ? kept : "control";
  } catch {
    return "control";
  }
}

export const showsQuestionFirst = (arm) => arm === "new" || arm === "qa_new";

/** Free questions a device gets, one a day; after them Pro is required. */
export const FREE_TOTAL = 3;
const FREE_KEY = "whatsanalyze_free_questions";

/** The day the function counts free previews by (functions/src/ai/dailyCount.ts). */
export const utcDay = () => new Date().toISOString().slice(0, 10);

/**
 * The free questions this device has had: how many, and the day of the last.
 *
 * shortcut: clearing the browser's storage starts again at 0. The function
 * only holds the limit per IP and day; a total nobody can reset has to be
 * counted there before this goes live.
 */
export function freeUsed() {
  try {
    const { total, day } = JSON.parse(storage()?.getItem(FREE_KEY)) ?? {};
    return { total: Number(total) || 0, day: String(day ?? "") };
  } catch {
    return { total: 0, day: "" };
  }
}

export function keepFreeUsed(used) {
  try {
    storage()?.setItem(FREE_KEY, JSON.stringify(used));
  } catch {
    // Storage blocked: the function's daily limit still holds.
  }
}

/** A free question now ("free"), again "tomorrow", or only with "pro". */
export function freeState({ total, day }, today = utcDay()) {
  if (total >= FREE_TOTAL) return "pro";
  return day === today ? "tomorrow" : "free";
}

/** The same in words: what is free, and when the next one is. */
export function freeNote({ total, day }, t, today) {
  const last = FREE_TOTAL - total === 1;
  const key = {
    pro: "pro",
    tomorrow: last ? "tomorrowLast" : "tomorrow",
    free: last ? "last" : total ? "second" : "first",
  }[freeState({ total, day }, today)];
  return t(`questionFirst.free_${key}`, { n: FREE_TOTAL });
}

/**
 * Said where a tap asks: that it uses today's free answer, or when the next
 * one is and that Pro answers now.
 */
export function askNote({ total, day }, t, today) {
  if (freeState({ total, day }, today) === "free")
    return t(
      FREE_TOTAL - total === 1
        ? "questionFirst.usesLast"
        : "questionFirst.uses",
    );
  const note = freeNote({ total, day }, t, today);
  return total >= FREE_TOTAL
    ? note
    : `${note} ${t("questionFirst.nowWithPro")}`;
}

/** Several of the texts, as one paragraph. */
const paragraph = (t, keys) =>
  keys.map((key) => t(`questionFirst.${key}`)).join(" ");

/**
 * What leaves the device, as buildDigest (utils/ai/digest.js) does it: the
 * whole text up to the budget (PREVIEW_ and CLOUD_TRANSCRIPT_CHARS), excerpts
 * of a longer chat, without the writers' names but with those of others.
 */
export const filePrivacy = (t) =>
  paragraph(t, ["fileRead", "amount", "replaced"]);
export const askPrivacy = (t) =>
  paragraph(t, ["asking", "amount", "replaced", "stored"]);

/** The upload flow's step in the address, so the browser's Back goes one back. */
export const UPLOAD_QUERY = "upload";
/** Their names there: who (-1), what (0), then the flow's own 1 to 3. */
export const UPLOAD_STEPS = ["who", "what", "app", "export", "file"];

export const MAX_PICKS = 3;
/** The reader's own question, offered under every relationship. */
export const OWN = "own";

/**
 * The questions, by their number in the brief; the texts are `q<number>`.
 * Those speak of "them", as the name isn't known before the upload.
 *
 * `named`: also there as `q<number>_name`, by name once that is known, for the
 * reader's eyes only: the AI gets the other. Without it the question doesn't
 * speak of the other person.
 * `chart`: the one graphic shown for it (utils/chatTrends.js, and the
 * results' own "messages" per day and "people"), where not "messages".
 * `sample`: the ready-made question closest to it, the only kind the sample
 * chat has readings for (utils/ai/questions.js).
 */
export const QUESTIONS = {
  1: { named: true },
  2: { named: true, chart: "starts", sample: "into" },
  4: { named: true, chart: "replies", sample: "worried" },
  6: { named: true },
  7: { named: true, chart: "starts", sample: "better" },
  8: { named: true },
  11: {},
  12: { named: true },
  13: { named: true, chart: "starts" },
  14: {},
  15: { named: true },
  16: { named: true, chart: "starts", sample: "effort" },
  17: { named: true, chart: "replies" },
  18: { named: true, chart: "starts" },
  19: { named: true },
  21: { named: true, chart: "replies" },
  22: { sample: "worried" },
  23: { named: true, sample: "gift" },
  25: { sample: "better" },
  // Not in the brief: about a group
  31: { chart: "people" },
  32: {},
  33: {},
  34: {},
};

const GROUP_QUESTIONS = ["31", "32", "33", "34"];

/** Who the chat is with (`who_<id>` in the texts), and what is offered then. */
export const RELATIONSHIPS = [
  { id: "crush", questions: ["1", "2", "4", "25"] },
  { id: "partner", questions: ["6", "7", "8", "23"] },
  { id: "ex", questions: ["11", "14", "13", "12"] },
  { id: "friend", questions: ["15", "16", "17"] },
  { id: "family", questions: ["19", "18"] },
  { id: "other", questions: ["21", "19", "22"] },
  { id: "group", questions: GROUP_QUESTIONS },
];

/** The one someone can say more about, in their words (at most this long). */
export const OTHER = "other";
export const MAX_OTHER_CHARS = 60;

/** Makes sense in a chat of more than two: the rest is about one person. */
export const fitsGroup = (id) => id === OWN || GROUP_QUESTIONS.includes(id);

/** The graphic for a question: "messages", "starts", "replies" or "people". */
export const chartFor = (id) => QUESTIONS[id]?.chart ?? "messages";

/** Picks a question, or drops it again; a fourth is not taken. */
export function togglePick(picked, id) {
  if (picked.includes(id)) return picked.filter((other) => other !== id);
  return picked.length < MAX_PICKS ? [...picked, id] : picked;
}

/** What apps write for someone without a name. */
const NO_NAME =
  /^(unknown|deleted account|(whatsapp|instagram|facebook|telegram) user)$/i;
/** "Dr. Weber", "My Love", "Uncle Bob": not a name without what follows. */
const NOT_ALONE =
  /^(mr|mrs|ms|miss|dr|prof|sir|the|my|big|little|uncle|aunt|auntie|herr|frau|mein|meine|mi|mon|ma|el|la)\.?$/i;

/**
 * What to call someone in a sentence, from how the export names them (as
 * saved in the phone: "Leo Baumann 🌻", "~Leo"): their first name. "" when
 * that is no name, such as a phone number.
 */
export function callName(name = "") {
  const words = name
    .replace(/\p{Cf}|\uFE0F/gu, "")
    .replace(/[^\p{L}\p{M}\p{N}\s.'’-]/gu, " ")
    .split(/\s+/)
    .filter((word) => /\p{L}/u.test(word));
  const whole = words.join(" ");
  if (NO_NAME.test(whole)) return "";
  const called = NOT_ALONE.test(words[0] ?? "") ? whole : (words[0] ?? "");
  return called.length <= 30 ? called : "";
}

/**
 * The question as asked; "" for an own one not typed yet, and for one no
 * longer offered. With `name`, about them by name, except the reader's own.
 */
export function questionText(id, t, { own = "", name = "" } = {}) {
  if (id === OWN) return own.trim();
  const question = QUESTIONS[id];
  if (!question) return "";
  return t(`questionFirst.q${id}${name && question.named ? "_name" : ""}`, {
    name,
  });
}

/** The same as offered, before anything is typed. */
export const questionLabel = (id, t) =>
  id === OWN ? t("toolsAi.askCustom") : questionText(id, t);

/**
 * What the AI flow opens with (composables/useAiFlow.ts): the question as a
 * typed one, or for the sample chat the ready-made one it has a reading for.
 */
export const questionTarget = (id, sample = false) =>
  (sample && QUESTIONS[id]?.sample) || "custom";
