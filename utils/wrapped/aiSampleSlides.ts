import { shallowRef } from "vue";
import type { WrappedAiSlides } from "~/functions/src/ai/wrappedSlidesPrompt";
import type { StorySlide } from "~/utils/wrapped/story";
import { AI_CARDS, type AiCardKind } from "~/utils/wrapped/aiCards";

/**
 * The AI's cards for the sample chat (Emma and Leo), so its story shows what
 * Pro adds. Written beforehand and shipped with the site: no AI is asked.
 * The seven in the landing page's deck are its own strings
 * (`home.aiCards.sample`), so both say the same; the others are in
 * static/sample/wrapped/, one file per language.
 */
type SampleFile = Pick<
  WrappedAiSlides,
  "typical" | "dictionary" | "chapters" | "powers"
> & { genre: string };

export const sampleSlidesUrl = (locale: string) =>
  `/sample/wrapped/${locale}.json`;

export function buildSampleSlides(
  { genre, ...rest }: SampleFile,
  t: (_key: string) => string,
): WrappedAiSlides {
  const text = (key: string) => t(`home.aiCards.sample.${key}`);
  return {
    ...rest,
    awards: [
      {
        alias: "Emma",
        emoji: "📣",
        title: text("award1"),
        reason: text("reason1"),
      },
      {
        alias: "Leo",
        emoji: "😴",
        title: text("award2"),
        reason: text("reason2"),
      },
    ],
    emojis: [
      { alias: "Emma", emoji: "🌅", reason: text("emoji1") },
      { alias: "Leo", emoji: "🧳", reason: text("emoji2") },
    ],
    gag: text("gag"),
    names: [text("name1"), text("name2"), text("name3")],
    forecast: text("forecast"),
    message: { alias: "Leo", quote: text("quote"), why: text("why") },
    movie: {
      title: text("film"),
      genre,
      tagline: text("tagline"),
      starring: [
        { alias: "Emma", role: text("role1") },
        { alias: "Leo", role: text("role2") },
      ],
    },
  };
}

/**
 * The order they come in there, one after each of the free slides: the
 * colours of neighbours differ, and the easy ones come first.
 */
const ORDER: AiCardKind[] = [
  "typical",
  "awards",
  "emojis",
  "dictionary",
  "chapters",
  "message",
  "gag",
  "names",
  "movie",
  "forecast",
  "powers",
];

/**
 * One free slide, one of Pro's, and so on. The story starts as ever, and a
 * guess is followed by the slide it leads to.
 */
export function mixIntoStory(
  free: StorySlide[],
  cards: { kind: AiCardKind; slide: StorySlide }[],
): StorySlide[] {
  const waiting = ORDER.flatMap(
    (kind) => cards.find((card) => card.kind === kind)?.slide ?? [],
  );
  const story: StorySlide[] = [];
  for (const slide of free) {
    story.push(slide);
    if (["Cover", "FirstMessages"].includes(slide.name)) continue;
    if (slide.name.startsWith("Guess")) continue;
    const card = waiting.shift();
    if (card) story.push(card);
  }
  return [...story, ...waiting];
}

export const sampleSlides = shallowRef<WrappedAiSlides | null>(null);
/** The language they are in. */
let loaded = "";

/** Where the sample's story opens: the card that was tapped, or its start. */
let start = "";
export const openSampleAt = (card?: AiCardKind) => {
  start = AI_CARDS.find(({ kind }) => kind === card)?.name ?? "";
};
export const takeSampleStart = () => {
  const at = start;
  start = "";
  return at;
};

/** The cards in this language. Without them the story plays as the free one. */
export async function loadSampleSlides(
  locale: string,
  t: (_key: string) => string,
) {
  if (loaded === locale) return;
  try {
    const response = await fetch(sampleSlidesUrl(locale));
    if (!response.ok) throw new Error(`sample_cards_http_${response.status}`);
    sampleSlides.value = buildSampleSlides(await response.json(), t);
    loaded = locale;
  } catch (error) {
    sampleSlides.value = null;
    loaded = "";
    console.warn("No AI cards for the sample story", error);
  }
}
