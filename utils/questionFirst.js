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
 * shortcut: English only, so not in utils/translations; move the texts there
 * once the team has agreed on them.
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

/** The same in words. */
export function freeNote({ total, day }, today) {
  const last = FREE_TOTAL - total === 1;
  switch (freeState({ total, day }, today)) {
    case "pro":
      return `You've used your ${FREE_TOTAL} free answers, the next one needs Pro.`;
    case "tomorrow":
      return last
        ? "Your last free answer is tomorrow."
        : "Your next free answer is tomorrow.";
    default:
      if (last) return "One answer is free today, your last free one.";
      return total
        ? "One answer is free today, and one more tomorrow."
        : "One answer is free today, the next one tomorrow and the last one the day after.";
  }
}

/**
 * What leaves the device, as buildDigest (utils/ai/digest.js) does it: the
 * writers' names go, but not those of others they write about.
 */
export const REPLACED =
  "Before that, your device replaces the names of everyone writing in it, phone numbers, emails and links.";
export const FILE_PRIVACY = `Your file is read on this device. Only if you ask the AI is text from the chat sent. ${REPLACED}`;
export const AI_PRIVACY = `${REPLACED} We don't store your chat, and the provider doesn't train on it.`;

/** The upload flow's step in the address, so the browser's Back goes one back. */
export const UPLOAD_QUERY = "upload";
/** Their names there: who (-1), what (0), then the flow's own 1 to 3. */
export const UPLOAD_STEPS = ["who", "what", "app", "export", "file"];

export const HEADING = "Want to understand someone better?";

export const MAX_PICKS = 3;
/** The reader's own question, offered under every relationship. */
export const OWN = "own";
export const OWN_LABEL = "Ask your own question";

/**
 * The questions, by their number in the brief. "They", as the name isn't
 * known before the upload.
 *
 * `named`: the same once it is, for the reader's eyes only: the AI gets `text`.
 * Without it the question doesn't speak of the other person.
 * `chart`: the one graphic shown for it (utils/chatTrends.js, and the
 * results' own curve for "messages"); none where no curve says anything.
 * `topic`: the reader types what "…" is.
 * `sample`: the ready-made question closest to it, the only kind the sample
 * chat has readings for (utils/ai/questions.js).
 */
export const QUESTIONS = {
  1: {
    text: "Which of my messages made them happiest?",
    named: "Which of my messages made {name} happiest?",
  },
  2: {
    text: "Are they into me?",
    named: "Is {name} into me?",
    chart: "starts",
    sample: "into",
  },
  4: {
    text: "Are they losing interest?",
    named: "Is {name} losing interest?",
    chart: "replies",
    sample: "worried",
  },
  6: { text: "How can I surprise them?", named: "How can I surprise {name}?" },
  7: {
    text: "How can we talk better?",
    named: "How can {name} and I talk better?",
    chart: "starts",
    sample: "better",
  },
  8: {
    text: "What do we keep fighting about, and how do we stop?",
    named: "What do {name} and I keep fighting about, and how do we stop?",
  },
  11: {
    text: "What can I learn from this, and do differently?",
    chart: "messages",
  },
  12: {
    text: "How do I get them back?",
    named: "How do I get {name} back?",
    chart: "messages",
  },
  13: {
    text: "Should I text them again?",
    named: "Should I text {name} again?",
    chart: "starts",
  },
  14: { text: "When did it start going wrong?", chart: "messages" },
  15: {
    text: "What makes our friendship special?",
    named: "What makes my friendship with {name} special?",
    chart: "messages",
  },
  16: {
    text: "Is this friendship one-sided?",
    named: "Is my friendship with {name} one-sided?",
    chart: "starts",
    sample: "effort",
  },
  17: {
    text: "Are they annoyed with me?",
    named: "Is {name} annoyed with me?",
    chart: "replies",
  },
  18: {
    text: "How can I get closer to them?",
    named: "How can I get closer to {name}?",
    chart: "starts",
  },
  19: {
    text: "Where do we misunderstand each other?",
    named: "Where do {name} and I misunderstand each other?",
  },
  20: {
    text: "What do they think about … ?",
    named: "What does {name} think about … ?",
    topic: true,
  },
  21: {
    text: "What do they really think of me?",
    named: "What does {name} really think of me?",
    chart: "replies",
  },
  22: {
    text: "Is there anything I should be worried about?",
    chart: "messages",
    sample: "worried",
  },
  23: {
    text: "What would be a nice present for them?",
    named: "What would be a nice present for {name}?",
    sample: "gift",
  },
  25: { text: "How can I communicate better?", sample: "better" },
};

/** Who the chat is with, and what is offered then. A group gets no questions. */
export const RELATIONSHIPS = [
  { id: "crush", label: "My crush", questions: ["1", "2", "4", "25"] },
  { id: "partner", label: "My partner", questions: ["6", "7", "8", "23"] },
  { id: "ex", label: "My ex", questions: ["11", "14", "13", "12"] },
  { id: "friend", label: "A friend", questions: ["15", "16", "17"] },
  { id: "family", label: "Family", questions: ["19", "18"] },
  { id: "other", label: "Someone else", questions: ["20", "21", "22"] },
  { id: "group", label: "A group chat", questions: [] },
];

/** The graphic for a question: "messages", "starts", "replies" or null. */
export const chartFor = (id) => QUESTIONS[id]?.chart ?? null;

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
 * The question as asked, with what the reader typed; "" while that is
 * missing. With `name`, about them by name, except the reader's own.
 */
export function questionText(id, { own = "", topic = "", name = "" } = {}) {
  if (id === OWN) return own.trim();
  const question = QUESTIONS[id];
  if (!question) return "";
  const text =
    name && question.named
      ? question.named.replace("{name}", () => name)
      : question.text;
  if (!question.topic) return text;
  const about = topic.trim().replace(/\?+$/, "").trim();
  return about ? text.replace("… ?", () => `${about}?`) : "";
}

/**
 * What the AI flow opens with (composables/useAiFlow.ts): the question as a
 * typed one, or for the sample chat the ready-made one it has a reading for.
 */
export const questionTarget = (id, sample = false) =>
  (sample && QUESTIONS[id]?.sample) || "custom";
