/**
 * What "Ask your chat" offers to ask, before anything is typed: three
 * questions that follow from the question the reading answered (its preset,
 * utils/ai/questions.js), and one about a topic the reading found. Fixed
 * and translated (`toolsAi.suggest_<preset>_<n>`, `toolsAi.suggest_topic`):
 * no model call, nothing to wait for, and the same in every language.
 *
 * Each one is answerable from a chat: when, who, what changed, what was
 * said. None asks to list someone's messages.
 */
import { ALL_QUESTIONS } from "../questions.js";

/** Suggestions per preset; "none" for a reading without one or with a question of the reader's own. */
export const SUGGESTION_PRESETS = [...ALL_QUESTIONS.map((q) => q.id), "none"];
export const SUGGESTIONS_PER_PRESET = 3;

/** A topic's title as a suggestion can hold it: short, one line. */
const MAX_TOPIC_CHARS = 40;

/**
 * @param {string | null | undefined} asked the preset the reading answered
 * @param {{ title: string }[]} [topics] the reading's topics, names restored
 * @returns {{ id: string, key: string, topic?: string }[]} `id` for
 *   analytics, `key` to translate, `topic` to fill it with
 */
export function suggestionsFor(asked, topics = []) {
  const preset = SUGGESTION_PRESETS.includes(asked) ? asked : "none";
  const out = Array.from({ length: SUGGESTIONS_PER_PRESET }, (_, i) => ({
    id: `${preset}_${i + 1}`,
    key: `toolsAi.suggest_${preset}_${i + 1}`,
  }));
  const topic = topics
    .map((t) => String(t?.title ?? "").trim())
    .find((title) => title && title.length <= MAX_TOPIC_CHARS);
  if (topic) out.push({ id: "topic", key: "toolsAi.suggest_topic", topic });
  return out;
}
