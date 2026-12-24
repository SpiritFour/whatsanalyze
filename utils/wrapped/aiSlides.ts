import { ref, shallowRef } from "vue";
import { httpsCallable } from "firebase/functions";
import { AI_LANGUAGES, type AiLanguage } from "~/functions/src/ai/insights";
import {
  MAX_SLIDES_CHARS,
  MAX_SLIDES_PEOPLE,
  type SlidesChat,
  type WrappedAiSlides,
} from "~/functions/src/ai/wrappedSlidesPrompt";
import type { ChatMessage } from "~/composables/useChatTool";
import { analyticsWrapped } from "~/composables/useAnalytics";
import { restoreNames } from "~/utils/ai/digest";
import { callableErrorCode } from "~/utils/ai/cloudErrors";
import {
  slideNames,
  slidesSample,
  storyKey,
} from "~/utils/wrapped/aiSlidesSample";
import { shortName } from "~/utils/wrapped/story";
import { storyMessages } from "~/utils/wrapped/picture";
import type { Highlights } from "~/utils/wrapped/parsing/types";

/**
 * Wrapped's AI cards (createWrappedSlides), 11 of them
 * (utils/wrapped/aiCards.ts), for Pro. Nothing is sent
 * before the reader taps the button that says what goes where.
 *
 * The slides are kept with the chat saved on this device, so the same story
 * shows them again without another run, and are forgotten with it. This tab
 * keeps them too, for a chat that isn't saved, and before a trip to the
 * checkout the anonymized sample: the page is gone by the time they are back.
 */

export type AiSlidesState =
  /** Not asked for: what they are, and the way to Pro. */
  | "offer"
  | "working"
  | "ready"
  /** Didn't work, can be tried again. */
  | "failed"
  /** The subscriber's analyses for today are used up. */
  | "limit"
  /** The chat isn't on this device any more. */
  | "noChat";

export const aiSlidesState = ref<AiSlidesState>("offer");
export const aiSlides = shallowRef<WrappedAiSlides | null>(null);
/** The story the state above is about. */
let current: string | null = null;

const SLIDES_KEY = "whatsanalyze_wrapped_ai";
const SAMPLE_KEY = "whatsanalyze_wrapped_ai_sample";
const RETURN_KEY = "whatsanalyze_wrapped_ai_return";

const read = <T>(key: string) => {
  try {
    return JSON.parse(sessionStorage.getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
};
const write = (key: string, value: unknown) => {
  try {
    if (value === null) sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or a full tab: they are only made again.
  }
};

interface Sample {
  key: string;
  chat: SlidesChat;
  /** Placeholder to real name; never sent. */
  names: Record<string, string>;
}
type SavedChat = () => Promise<ChatMessage[] | null>;

/** What this device keeps with the chat (composables/useLibrary.ts). */
export interface SlidesOnDevice {
  chat: SavedChat;
  slides: (
    _messages: ChatMessage[],
    _story: string,
  ) => Promise<WrappedAiSlides | null>;
  keepSlides: (
    _messages: ChatMessage[],
    _story: string,
    _slides: WrappedAiSlides,
  ) => void;
}

async function savedSlides(data: Highlights, onDevice: SlidesOnDevice) {
  const messages = await storyMessages(data, onDevice.chat);
  return messages ? onDevice.slides(messages, storyKey(data)) : null;
}

/** The story's sample, kept in the tab: also called before a checkout. */
export async function prepareSample(
  data: Highlights,
  savedChat?: SavedChat,
): Promise<Sample | null> {
  const key = storyKey(data);
  const kept = read<Sample>(SAMPLE_KEY);
  if (kept?.key === key) return kept;
  const messages = await storyMessages(data, savedChat);
  const made = messages
    ? slidesSample(messages, data.year, {
        maxChars: MAX_SLIDES_CHARS,
        maxPeople: MAX_SLIDES_PEOPLE,
      })
    : null;
  if (!made) return null;
  const sample = { key, ...made };
  write(SAMPLE_KEY, sample);
  return sample;
}

/** Off to Pro from this story: back on it, it opens where they left. */
export const leaveForPro = () => write(RETURN_KEY, true);
export function backFromPro(): boolean {
  const back = read<boolean>(RETURN_KEY) === true;
  write(RETURN_KEY, null);
  return back;
}

/** A story opened: its slides if this device has them, or the offer. */
export async function openStorySlides(
  data: Highlights,
  onDevice: SlidesOnDevice,
) {
  const key = storyKey(data);
  // The chat was missing before: it may be here again now.
  if (current === key && aiSlidesState.value !== "noChat") return;
  current = key;
  const kept = read<{ key: string; slides: WrappedAiSlides }>(SLIDES_KEY);
  aiSlides.value = kept?.key === key ? kept.slides : null;
  aiSlidesState.value = aiSlides.value ? "ready" : "offer";
  if (aiSlides.value) return;
  const saved = await savedSlides(data, onDevice).catch(() => null);
  if (!saved || current !== key || aiSlidesState.value !== "offer") return;
  aiSlides.value = saved;
  aiSlidesState.value = "ready";
}

/** Makes the slides, out of the subscriber's analyses for today. */
export async function makeSlides(
  functions: () => Promise<any>,
  data: Highlights,
  locale: string,
  login: { email: string; subscriptionId: string },
  onDevice: SlidesOnDevice,
) {
  if (aiSlidesState.value === "working") return;
  const key = storyKey(data);
  const startedAt = performance.now();
  current = key;
  aiSlidesState.value = "working";
  analyticsWrapped.aiSlides("started");

  const end = (state: AiSlidesState, reason?: string) => {
    analyticsWrapped.aiSlides(
      state === "ready" ? "ready" : "failed",
      reason,
      performance.now() - startedAt,
    );
    // Another story was opened meanwhile: this isn't about that one.
    if (current === key) aiSlidesState.value = state;
  };

  try {
    // Tapped before the ones kept here were read: no second run.
    const saved = await savedSlides(data, onDevice).catch(() => null);
    if (saved) {
      if (current === key) aiSlides.value = saved;
      return end("ready", "kept");
    }
    const sample = await prepareSample(data, onDevice.chat);
    if (!sample) return end("noChat", "no_chat");
    const callable = httpsCallable<unknown, { slides: WrappedAiSlides }>(
      await functions(),
      "createWrappedSlides",
      { timeout: 180_000 },
    );
    const { data: result } = await callable({
      ...login,
      chat: sample.chat,
      language: (locale in AI_LANGUAGES ? locale : "en") as AiLanguage,
    });
    const slides = restoreNames(
      result.slides,
      slideNames(sample.names, shortName),
    );
    write(SLIDES_KEY, { key, slides });
    const messages = await storyMessages(data, onDevice.chat);
    if (messages) onDevice.keepSlides(messages, key, slides);
    if (current === key) aiSlides.value = slides;
    end("ready");
  } catch (error: any) {
    const reason = callableErrorCode(String(error?.message ?? "unknown"));
    end(reason === "daily_limit" ? "limit" : "failed", reason);
    console.warn("No Wrapped AI slides", error);
  }
}
