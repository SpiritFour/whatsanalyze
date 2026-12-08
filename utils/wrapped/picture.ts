import { shallowRef } from "vue";
import type { AiLanguage } from "~/functions/src/ai/insights";
import type { ImageCard } from "~/functions/src/ai/shareImagePrompt";
import { shareImageInCloud } from "~/utils/ai/cloudModel";
import type { Highlights, RoleId } from "~/utils/wrapped/parsing/types";

/**
 * The illustrated picture of a Wrapped story: the chat's cast drawn by their
 * roles (createShareImage, the same as an AI reading's picture). Started as
 * the story opens, so it is usually ready by the last slide; the finale then
 * shares it instead of the plain card. Only roles go out, never a name.
 */

/** Image-safe words for each role: "machine gun" would trip moderation. */
const ROLE_WORDS: Record<RoleId, string> = {
  nightOwl: "night owl, awake at 3 AM",
  earlyBird: "early bird, texting at sunrise",
  novelist: "novelist who writes long messages",
  minimalist: "minimalist who answers in one word",
  speedster: "speedster who replies instantly",
  ghost: "ghost who leaves messages on read",
  starter: "conversation starter",
  emojiPoet: "emoji poet",
  machineGun: "rapid-fire texter sending many tiny messages",
  interrogator: "curious one asking endless questions",
  comedian: "comedian who makes everyone laugh",
  paparazzi: "photographer sharing every moment",
};

const LETTERS = "ABCDEFGH";

export function wrappedImageCard(data: Highlights): ImageCard | null {
  const people = data.people.slice(0, 8).map((person, i) => ({
    alias: `Person ${LETTERS[i]}`,
    role: person.role ? ROLE_WORDS[person.role.id] : "loyal friend",
  }));
  if (!people.length) return null;
  const emoji = data.totals.topEmoji
    ? `, the favourite emoji ${data.totals.topEmoji}`
    : "";
  return {
    vibe: `A year of chatting, ${data.year}`,
    summary: null,
    people,
    topics: [],
    highlight: `${data.totals.messages} messages over ${data.totals.daysActive} days, busiest at ${data.peakHour}:00${emoji}`,
  };
}

/** The illustration (data URL) and its funny line, once drawn. */
export const wrappedPicture = shallowRef<{
  image: string;
  caption: string | null;
} | null>(null);
let started: Highlights | null = null;

/** Once per story; a failure just leaves the plain card. */
export async function startWrappedPicture(
  functions: unknown,
  data: Highlights,
  locale: string,
) {
  const card = wrappedImageCard(data);
  if (!card || started === data) return;
  started = data;
  wrappedPicture.value = null;
  const language = (
    ["en", "de", "es", "fr", "pt", "it"].includes(locale) ? locale : "en"
  ) as AiLanguage;
  try {
    const result = await shareImageInCloud(functions, null, {
      card,
      language,
      variant: 0,
      source: "wrapped",
    });
    if (started !== data) return;
    wrappedPicture.value = {
      image: `data:${result.mediaType};base64,${result.image}`,
      caption: result.caption,
    };
  } catch (error) {
    // shortcut: no retry or message, the plain card still works; add both if the picture becomes the main share.
    console.warn("No Wrapped picture", error);
  }
}
