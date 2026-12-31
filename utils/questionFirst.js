/**
 * "Question first": the visitor says who the chat is with and what they want
 * to know before the export steps, then sees one graphic for the first
 * question and asks the AI with a tap. A preview for the team, off for
 * everyone: `?question_first=new` on any page turns it on for the device,
 * `?question_first=control` off again (as `?film_test=` and `?picture_test=`
 * do for their tests).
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
  if (picked !== "new" && picked !== "control") return;
  try {
    storage()?.setItem(KEY, `qa_${picked}`);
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

export const HEADING = "Want to understand someone better?";

export const MAX_PICKS = 3;
/** The reader's own question, offered under every relationship. */
export const OWN = "own";
export const OWN_LABEL = "Ask your own question";

/**
 * The questions, by their number in the brief. "They", as the name isn't
 * known before the upload.
 *
 * `chart`: the one graphic shown for it (utils/chatTrends.js, and the
 * results' own curve for "messages"); none where no curve says anything.
 * `topic`: the reader types what "…" is.
 * `sample`: the ready-made question closest to it, the only kind the sample
 * chat has readings for (utils/ai/questions.js).
 */
export const QUESTIONS = {
  1: { text: "Which of my messages made them happiest?" },
  2: { text: "Are they into me?", chart: "starts", sample: "into" },
  4: { text: "Are they losing interest?", chart: "replies", sample: "worried" },
  6: { text: "How can I surprise them?" },
  7: { text: "How can we talk better?", chart: "starts", sample: "better" },
  8: { text: "What do we keep fighting about, and how do we stop?" },
  11: {
    text: "What can I learn from this, and do differently?",
    chart: "messages",
  },
  12: { text: "How do I get them back?", chart: "messages" },
  13: { text: "Should I text them again?", chart: "starts" },
  14: { text: "When did it start going wrong?", chart: "messages" },
  15: { text: "What makes our friendship special?", chart: "messages" },
  16: {
    text: "Is this friendship one-sided?",
    chart: "starts",
    sample: "effort",
  },
  17: { text: "Are they annoyed with me?", chart: "replies" },
  18: { text: "How can I get closer to them?", chart: "starts" },
  19: { text: "Where do we misunderstand each other?" },
  20: { text: "What do they think about … ?", topic: true },
  21: { text: "What do they really think of me?", chart: "replies" },
  22: {
    text: "Is there anything I should be worried about?",
    chart: "messages",
    sample: "worried",
  },
  23: { text: "What would be a nice present for them?", sample: "gift" },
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

/**
 * The question as asked, with what the reader typed; "" while that is
 * missing.
 */
export function questionText(id, { own = "", topic = "" } = {}) {
  if (id === OWN) return own.trim();
  const question = QUESTIONS[id];
  if (!question) return "";
  if (!question.topic) return question.text;
  const about = topic.trim().replace(/\?+$/, "").trim();
  return about ? question.text.replace("… ?", () => `${about}?`) : "";
}

/**
 * What the AI flow opens with (composables/useAiFlow.ts): the question as a
 * typed one, or for the sample chat the ready-made one it has a reading for.
 */
export const questionTarget = (id, sample = false) =>
  (sample && QUESTIONS[id]?.sample) || "custom";
