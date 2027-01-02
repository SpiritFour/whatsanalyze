/**
 * The AI page's ready-made questions, by the id their labels go by
 * (`toolsAi.ask_<id>`). Some only make sense once we know who "I" is.
 * The sample chat's readings were made for exactly these
 * (scripts/sample-chat/readings.mjs).
 *
 * `sendable`: a reading about how the two talk, not about one side, which
 * the reader may send to the other person in the chat (utils/ai/sendReading.js).
 * Whether they're into me, what to worry about, a gift, who argues better or
 * who tries harder all take a side, and sent to the other person they can
 * turn a reading into an argument.
 *
 * `pair`: about one other person, so it makes no sense in a group.
 */
export const AI_QUESTIONS = [
  { id: "into", needsMe: true, pair: true },
  { id: "arguments", needsMe: false },
  { id: "worried", needsMe: true },
  { id: "gift", needsMe: true, pair: true },
  { id: "effort", needsMe: false },
  { id: "better", needsMe: false, sendable: true },
];

/**
 * Questions that belong to a time of year, offered only then (`season`:
 * [month, day] from and until, both included, across the new year if `from`
 * is the later date). A link that names one (?ask=newyear) still opens it.
 *
 * Kept apart from AI_QUESTIONS: the sample chat has no readings for them
 * (static/sample/ai/), so like a question of the reader's own they need the
 * reader's own chat.
 *
 * `prompt`: what the model is asked has its own text (`toolsAi.prompt_<id>`),
 * longer than the label the reader sees (`toolsAi.ask_<id>`): the things to
 * check in the chat before answering.
 *
 * `pro`: subscribers only, with no free preview and no on-device reading.
 * The function knows it by its id (AiAsk.preset in functions/src/ai/
 * insights.ts) and shapes the reading for it: newyear adds a list of
 * resolutions, for each person and for them together.
 *
 * newyear: a year-end look at the chat, about both people so it can be sent.
 * What it checks follows relationship research and year-end review practice:
 * whether a reach-out is answered ("turning toward" a bid, Gottman), how good
 * news is met (active-constructive responding, Gable & Reis), who starts,
 * plans that never happened, what keeps coming back as friction, thanks and
 * support, and the best moments, to keep doing what works.
 */
export const SEASONAL_QUESTIONS = [
  {
    id: "newyear",
    needsMe: false,
    pair: true,
    sendable: true,
    prompt: true,
    pro: true,
    season: { from: [12, 20], until: [1, 15] },
  },
];

/** Whether a question is for subscribers only (`pro`). */
export const isProQuestion = (id) =>
  ALL_QUESTIONS.some((q) => q.id === id && q.pro);

/** Sorts question ids: free ones first, otherwise in the order they had. */
export const freeFirst = (a, b) =>
  Number(isProQuestion(a)) - Number(isProQuestion(b));

/** Every question with a label of its own, seasonal ones included. */
export const ALL_QUESTIONS = [...AI_QUESTIONS, ...SEASONAL_QUESTIONS];

/** Whether a question is only about two people (`pair`). */
export const isPairQuestion = (id) =>
  ALL_QUESTIONS.some((q) => q.id === id && q.pair);

/** Whether a seasonal question is offered on this date (local time). */
export function inSeason(question, date = new Date()) {
  const season = question?.season;
  if (!season) return true;
  const day = (date.getMonth() + 1) * 100 + date.getDate();
  const from = season.from[0] * 100 + season.from[1];
  const until = season.until[0] * 100 + season.until[1];
  return from <= until
    ? day >= from && day <= until
    : day >= from || day <= until;
}

/** The ids of the seasonal questions offered on this date. */
export const seasonalQuestionIds = (date = new Date()) =>
  SEASONAL_QUESTIONS.filter((q) => inSeason(q, date)).map((q) => q.id);

/** Whether the id is a seasonal question, in season or not. */
export const isSeasonalQuestion = (id) =>
  SEASONAL_QUESTIONS.some((q) => q.id === id);
