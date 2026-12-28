import type { StoryTheme } from "~/components/wrapped/StoryContainer.vue";
import type { WrappedAiSlides } from "~/functions/src/ai/wrappedSlidesPrompt";

/**
 * The AI's cards in the order they play, with how each one looks
 * (components/wrapped/Stories/AiCard.vue) and how long it stays up. The offer
 * on the last slide and /subscribe name how many there are: `AI_CARD_COUNT`.
 */
export type AiCardKind = keyof WrappedAiSlides;
interface AiCard {
  kind: AiCardKind;
  /** What analytics calls the slide. */
  name: string;
  theme: StoryTheme;
  duration: number;
}

export const AI_CARDS: AiCard[] = [
  { kind: "awards", name: "AiAwards", theme: "lime", duration: 14000 },
  { kind: "typical", name: "AiTypical", theme: "mint", duration: 11000 },
  { kind: "emojis", name: "AiEmojis", theme: "violet", duration: 12000 },
  { kind: "dictionary", name: "AiDictionary", theme: "cream", duration: 12000 },
  { kind: "message", name: "AiMessage", theme: "sunset", duration: 10000 },
  { kind: "chapters", name: "AiChapters", theme: "ocean", duration: 14000 },
  { kind: "gag", name: "AiGag", theme: "rose", duration: 9000 },
  { kind: "movie", name: "AiMovie", theme: "ink", duration: 11000 },
  { kind: "powers", name: "AiPowers", theme: "violet", duration: 13000 },
  { kind: "names", name: "AiNames", theme: "lime", duration: 9000 },
  { kind: "forecast", name: "AiForecast", theme: "night", duration: 9000 },
];

export const AI_CARD_COUNT = AI_CARDS.length;

/** The emoji a card goes by where the card itself isn't shown. */
export const AI_CARD_EMOJIS: Record<AiCardKind, string> = {
  awards: "🏆",
  typical: "💬",
  emojis: "🫵",
  dictionary: "📖",
  message: "💌",
  chapters: "📅",
  gag: "🤡",
  movie: "🎬",
  powers: "🦸",
  names: "🏷️",
  forecast: "🔮",
};

/** What a card is called there. */
export function aiCardTitle(
  kind: AiCardKind,
  year: number,
  t: (_key: string, _named: Record<string, unknown>) => string,
) {
  const key = kind === "movie" ? "film" : kind;
  return t(`results.story.ai.${key}`, {
    year: kind === "forecast" ? year + 1 : year,
  });
}

/** The cards a run has something for: a quote that isn't real is left out. */
export const filledCards = (slides: WrappedAiSlides) =>
  AI_CARDS.filter(({ kind }) => {
    const card = slides[kind];
    return Array.isArray(card) ? card.length > 0 : !!card;
  });
