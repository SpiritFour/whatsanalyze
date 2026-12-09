import { ref, shallowRef } from "vue";
import { AI_LANGUAGES, type AiLanguage } from "~/functions/src/ai/insights";
import type { ImageCard } from "~/functions/src/ai/shareImagePrompt";
import { analyticsWrapped } from "~/composables/useAnalytics";
import { shareImageInCloud } from "~/utils/ai/cloudModel";
import { callableErrorCode } from "~/utils/ai/cloudErrors";
import type { Highlights, RoleId } from "~/utils/wrapped/parsing/types";

/**
 * The illustrated picture of a Wrapped story: the chat's cast drawn by their
 * roles (createShareImage, the same model as an AI reading's picture). The
 * reader is asked once, on the story's first slide; on yes it is drawn while
 * they watch, and the finale shares it instead of the plain card. Free for
 * everyone, counted per visitor (functions/src/ai/shareImage.ts). Only the
 * roles and a few counts go out, never a name or a message.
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

/** What the picture is drawn from: roles in placeholders, and a few counts. */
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

/**
 * The reader's answer, kept so they are asked once. A new version of the
 * question (what is sent, or to whom) asks again.
 */
export const PICTURE_CONSENT_VERSION = "wrapped-picture-1";
const CONSENT_KEY = "whatsanalyze_wrapped_picture";

export function readPictureConsent(): boolean | null {
  try {
    const saved = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null");
    return saved?.version === PICTURE_CONSENT_VERSION ? !!saved.granted : null;
  } catch {
    return null;
  }
}

export function rememberPictureConsent(granted: boolean) {
  try {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({
        granted,
        version: PICTURE_CONSENT_VERSION,
        at: new Date().toISOString(),
      }),
    );
  } catch {
    // Private mode without storage: asked again next time.
  }
  analyticsWrapped.aiConsent(granted, PICTURE_CONSENT_VERSION);
}

/** The illustration (data URL) and its funny line, once drawn. */
export const wrappedPicture = shallowRef<{
  image: string;
  caption: string | null;
} | null>(null);
/** Where the picture is, for the finale to say it is still being drawn. */
export const wrappedPictureState = ref<"none" | "drawing" | "ready" | "failed">(
  "none",
);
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
  wrappedPictureState.value = "drawing";
  const language = (locale in AI_LANGUAGES ? locale : "en") as AiLanguage;
  const startedAt = performance.now();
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
    wrappedPictureState.value = "ready";
    analyticsWrapped.picture("ready", performance.now() - startedAt);
  } catch (error: any) {
    if (started !== data) return;
    wrappedPictureState.value = "failed";
    analyticsWrapped.picture(
      "failed",
      performance.now() - startedAt,
      callableErrorCode(String(error?.message ?? "unknown")),
    );
    console.warn("No Wrapped picture", error);
  }
}
