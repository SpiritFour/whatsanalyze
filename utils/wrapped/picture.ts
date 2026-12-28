import { ref, shallowRef, watch } from "vue";
import { AI_LANGUAGES, type AiLanguage } from "~/functions/src/ai/insights";
import {
  MAX_IMAGE_PEOPLE,
  MAX_WRAPPED_CHARS,
  type ImageCard,
  type WrappedChat,
} from "~/functions/src/ai/shareImagePrompt";
import type { ChatMessage } from "~/composables/useChatTool";
import type { KeptPicture } from "~/composables/useLibrary";
import { buildDigest } from "~/utils/ai/digest";
import { isStoryChat } from "~/utils/wrapped/storyChat";
import { analyticsWrapped } from "~/composables/useAnalytics";
import { shareImageInCloud } from "~/utils/ai/cloudModel";
import { callableErrorCode } from "~/utils/ai/cloudErrors";
import type { Highlights, RoleId } from "~/utils/wrapped/parsing/types";

/**
 * The illustrated picture of a Wrapped story (createShareImage, the same
 * model as an AI reading's picture). The reader is asked once, on the
 * story's first slide; on yes it is drawn while they watch, and the finale
 * shares it instead of the plain card. Free for everyone, counted per
 * visitor (functions/src/ai/shareImage.ts).
 *
 * It is drawn from the chat itself, so it has the chat's own plans, jokes
 * and places: a sample of the year's messages, anonymized here first, as
 * for an AI reading (names become "Person A", phone numbers, emails and
 * links are removed). After a reload, from the chat saved on this device;
 * with none (the reader said "Don't keep"), from the story's roles alone.
 */

/**
 * The story's messages, as the upload handed them over: what the picture
 * reads. The chat itself is saved on this device by the library (unless the
 * reader said "Don't keep"); this is the tab's copy in memory, gone on a
 * reload, when the picture reads the saved chat instead (storyMessages).
 */
const wrappedChat = shallowRef<ChatMessage[] | null>(null);
/** An upload is reading its chat: the messages are a few seconds away. */
let expectingChat = false;
export function rememberWrappedChat(messages: ChatMessage[] | null) {
  wrappedChat.value = messages;
  expectingChat = false;
}
/** A new upload has started: forget the last chat, its messages are coming. */
export function expectWrappedChat() {
  wrappedChat.value = null;
  expectingChat = true;
}

/** The anonymized sample of the story's year that the picture is drawn from. */
export function wrappedChatSample(
  messages: ChatMessage[],
  year: number,
): WrappedChat | null {
  const ofYear = messages.filter(
    (m) => new Date(m.date).getFullYear() === year,
  );
  const { digest } = buildDigest(
    ofYear.length ? ofYear : messages,
    MAX_WRAPPED_CHARS,
  );
  const people = digest.participants
    .map((p: { alias: string }) => p.alias)
    .slice(0, MAX_IMAGE_PEOPLE);
  if (!people.length || !digest.transcript) return null;
  return {
    transcript: digest.transcript.slice(0, MAX_WRAPPED_CHARS),
    people,
    year,
  };
}

/** The messages, if the upload is still reading them: a few seconds at most. */
function chatSoon(ms = 6000): Promise<ChatMessage[] | null> {
  if (wrappedChat.value) return Promise.resolve(wrappedChat.value);
  return new Promise((resolve) => {
    const done = (value: ChatMessage[] | null) => {
      stop();
      clearTimeout(timer);
      resolve(value);
    };
    const stop = watch(wrappedChat, (value) => value && done(value));
    const timer = setTimeout(() => done(wrappedChat.value), ms);
  });
}

/**
 * The story's messages: the upload's, if it is still reading them a few
 * seconds at most; otherwise, after a reload, the chat saved on this device,
 * if it is this story's. Null draws the picture from the roles alone.
 */
export async function storyMessages(
  data: Highlights,
  savedChat?: () => Promise<ChatMessage[] | null>,
): Promise<ChatMessage[] | null> {
  if (wrappedChat.value) return wrappedChat.value;
  if (expectingChat) {
    const coming = await chatSoon();
    if (coming) return coming;
  }
  const saved = savedChat ? await savedChat().catch(() => null) : null;
  if (!saved || !isStoryChat(saved, data)) return null;
  wrappedChat.value = saved;
  return saved;
}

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
  goodMorning: "cheerful one who greets everyone at sunrise",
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
 * question (what is sent, to whom, or what is promised about it) asks again.
 * 3: no longer says the excerpts aren't stored, only that they go to OpenAI.
 */
export const PICTURE_CONSENT_VERSION = "wrapped-picture-3";
/** Versions of the question asked before the picture test began. */
const EARLIER_CONSENT_VERSIONS = ["wrapped-picture-2"];
const CONSENT_KEY = "whatsanalyze_wrapped_picture";

function savedPictureConsent(): { granted?: boolean; version?: string } | null {
  try {
    return JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null");
  } catch {
    return null;
  }
}

export function readPictureConsent(): boolean | null {
  const saved = savedPictureConsent();
  return saved?.version === PICTURE_CONSENT_VERSION ? !!saved.granted : null;
}

/**
 * The question was answered on this device, in this version or an earlier
 * one. The picture test keeps whoever answered before it began in their own
 * group (utils/wrapped/pictureTest.js), whatever version they saw; asking
 * them again does not move them into the comparison.
 */
export function answeredPictureBefore(): boolean {
  const version = savedPictureConsent()?.version;
  return (
    version === PICTURE_CONSENT_VERSION ||
    EARLIER_CONSENT_VERSIONS.includes(version ?? "")
  );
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
/** How far along it is, 0 to 1: an estimate, moved on by each rough version. */
export const wrappedPictureProgress = ref(0);
/** The latest rough version while it is drawn (data URL), to show it forming. */
export const wrappedPicturePartial = shallowRef<string | null>(null);
/** A picture takes about this long: describing the chat, then drawing it. */
const EXPECTED_MS = 30_000;
let started: Highlights | null = null;

/** Once per story; a failure leaves the plain card, and the finale says so. */
/**
 * What this device keeps of a story (the library, composables/useLibrary.ts):
 * its chat, and the picture once drawn, kept with that chat. A reload then
 * shows the same picture again instead of drawing, and paying for, another.
 */
export interface StoryOnDevice {
  /** The chat saved on this device: the tab's active one. */
  chat: () => Promise<ChatMessage[] | null>;
  picture: (
    _messages: ChatMessage[],
    _key: string,
  ) => Promise<KeptPicture | null>;
  keep: (_messages: ChatMessage[], _key: string, _picture: KeptPicture) => void;
}

/** One picture per chat and story year. */
const pictureKey = (data: Highlights) => `wrapped-${data.year}`;

export async function startWrappedPicture(
  functions: () => Promise<any>,
  data: Highlights,
  locale: string,
  onDevice?: StoryOnDevice,
) {
  const card = wrappedImageCard(data);
  if (!card || started === data) return;
  started = data;
  wrappedPicture.value = null;
  wrappedPicturePartial.value = null;
  wrappedPictureProgress.value = 0;
  wrappedPictureState.value = "drawing";
  const language = (locale in AI_LANGUAGES ? locale : "en") as AiLanguage;
  const startedAt = performance.now();
  // Eases towards the end without reaching it; the rough versions push it on.
  let floor = 0;
  const tick = setInterval(() => {
    const elapsed = performance.now() - startedAt;
    wrappedPictureProgress.value = Math.max(
      floor,
      0.92 * (1 - Math.exp(-elapsed / (EXPECTED_MS / 2.5))),
    );
  }, 250);
  let from: "chat" | "roles" = "roles";
  try {
    const messages = await storyMessages(data, onDevice?.chat);
    // Drawn before for this chat and year, and kept with it: shown again
    const kept =
      messages && onDevice
        ? await onDevice.picture(messages, pictureKey(data)).catch(() => null)
        : null;
    if (started !== data) return;
    if (kept) {
      wrappedPictureProgress.value = 1;
      wrappedPicture.value = { image: kept.image, caption: kept.caption };
      wrappedPictureState.value = "ready";
      analyticsWrapped.picture("kept", performance.now() - startedAt, "chat");
      return;
    }
    const chat = messages ? wrappedChatSample(messages, data.year) : null;
    if (chat) from = "chat";
    let partials = 0;
    const result = await shareImageInCloud(
      functions,
      null,
      {
        ...(chat ? { chat } : { card }),
        language,
        variant: 0,
        source: "wrapped",
      },
      (b64) => {
        if (started !== data) return;
        partials += 1;
        floor = partials === 1 ? 0.7 : 0.88;
        wrappedPicturePartial.value = `data:image/jpeg;base64,${b64}`;
      },
    );
    if (started !== data) return;
    wrappedPictureProgress.value = 1;
    wrappedPicture.value = {
      image: `data:${result.mediaType};base64,${result.image}`,
      caption: result.caption,
    };
    wrappedPictureState.value = "ready";
    if (messages && onDevice) {
      onDevice.keep(messages, pictureKey(data), {
        ...wrappedPicture.value,
        style: result.style,
      });
    }
    analyticsWrapped.picture("ready", performance.now() - startedAt, from);
  } catch (error: any) {
    if (started !== data) return;
    wrappedPictureState.value = "failed";
    wrappedPicturePartial.value = null;
    analyticsWrapped.picture(
      "failed",
      performance.now() - startedAt,
      from,
      callableErrorCode(String(error?.message ?? "unknown")),
    );
    console.warn("No Wrapped picture", error);
  } finally {
    clearInterval(tick);
  }
}
