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
import {
  analyticsEcommerce,
  analyticsWrapped,
} from "~/composables/useAnalytics";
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
 * Wrapped's AI slides (createWrappedSlides): an award for everyone, the year
 * in chapters, the running joke and a forecast. For Pro, or bought once for
 * one story. Nothing is sent before the reader taps the button that says
 * what goes where.
 *
 * Kept in this tab: the slides, and before a trip to Stripe the anonymized
 * sample, since the page is gone by the time the payment is through and a
 * chat that wasn't saved is gone with it. Kept on the device: which payment
 * is for which story, so a closed tab doesn't lose it.
 */

export type AiSlidesState =
  /** Not asked for: what they are and what they cost. */
  | "offer"
  | "working"
  | "ready"
  /** Didn't work, can be tried again. */
  | "failed"
  /** The purchase's runs are used up. */
  | "used"
  /** A subscriber's analyses for today are. */
  | "limit"
  /** The payment couldn't be confirmed. */
  | "unpaid"
  /** The chat isn't on this device any more. */
  | "noChat";

export const aiSlidesState = ref<AiSlidesState>("offer");
export const aiSlides = shallowRef<WrappedAiSlides | null>(null);
/** The story the state above is about. */
let current: string | null = null;

const SLIDES_KEY = "whatsanalyze_wrapped_ai";
const SAMPLE_KEY = "whatsanalyze_wrapped_ai_sample";
const PURCHASE_KEY = "whatsanalyze_wrapped_ai_purchase";

const read = <T>(kind: "sessionStorage" | "localStorage", key: string) => {
  try {
    return JSON.parse(window[kind].getItem(key) ?? "null") as T | null;
  } catch {
    return null;
  }
};
const write = (
  kind: "sessionStorage" | "localStorage",
  key: string,
  value: unknown,
) => {
  try {
    if (value === null) window[kind].removeItem(key);
    else window[kind].setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};

interface Sample {
  key: string;
  chat: SlidesChat;
  /** Placeholder to real name; never sent. */
  names: Record<string, string>;
}
interface Purchase {
  sessionId: string;
  /** The story it was bought for; null when the tab lost it. */
  key: string | null;
}

type SavedChat = () => Promise<ChatMessage[] | null>;

/**
 * The story's sample, kept in the tab. Called before a checkout, so nobody
 * pays for slides whose chat is no longer there to make them from.
 */
export async function prepareSample(
  data: Highlights,
  savedChat?: SavedChat,
): Promise<Sample | null> {
  const key = storyKey(data);
  const kept = read<Sample>("sessionStorage", SAMPLE_KEY);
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
  write("sessionStorage", SAMPLE_KEY, sample);
  return sample;
}

const purchases = () => {
  const kept = read<Purchase[]>("localStorage", PURCHASE_KEY);
  return Array.isArray(kept) ? kept : [];
};
/** Newest first; a purchase known already gets the story it is for. */
const keepPurchase = (purchase: Purchase) =>
  write(
    "localStorage",
    PURCHASE_KEY,
    [
      purchase,
      ...purchases().filter((p) => p.sessionId !== purchase.sessionId),
    ].slice(0, 20),
  );
const dropPurchase = (sessionId: string) =>
  write(
    "localStorage",
    PURCHASE_KEY,
    purchases().filter((p) => p.sessionId !== sessionId),
  );

/** Back from Stripe: the payment is for the story this tab prepared. */
export function rememberSlidesPurchase(sessionId: string) {
  keepPurchase({
    sessionId,
    key: read<Sample>("sessionStorage", SAMPLE_KEY)?.key ?? null,
  });
}

/** The payment that covers this story, or one no story is known for yet. */
export function slidesPurchase(data?: Highlights | null): string | null {
  if (!data) return null;
  const key = storyKey(data);
  const all = purchases();
  return (
    all.find((p) => p.key === key)?.sessionId ??
    all.find((p) => p.key === null)?.sessionId ??
    null
  );
}

/** A story opened: its slides if this tab has them, or the offer. */
export function openStorySlides(data: Highlights) {
  const key = storyKey(data);
  // The chat was missing before: it may be here again now.
  if (current === key && aiSlidesState.value !== "noChat") return;
  current = key;
  const kept = read<{ key: string; slides: WrappedAiSlides }>(
    "sessionStorage",
    SLIDES_KEY,
  );
  aiSlides.value = kept?.key === key ? kept.slides : null;
  aiSlidesState.value = aiSlides.value ? "ready" : "offer";
}

const STATE_OF: Record<string, AiSlidesState> = {
  purchase_used: "used",
  purchase_invalid: "unpaid",
  daily_limit: "limit",
};

/**
 * Makes the slides, with the reader's login or the payment for this story.
 * `bought`: straight from the checkout, which this then confirms.
 */
export async function makeSlides(
  functions: () => Promise<any>,
  data: Highlights,
  locale: string,
  login: { email: string; subscriptionId: string } | null,
  savedChat?: SavedChat,
  bought = false,
) {
  const purchase = login ? null : slidesPurchase(data);
  if (aiSlidesState.value === "working" || (!login && !purchase)) return;
  const key = storyKey(data);
  const mode = login ? "pro" : "purchase";
  const startedAt = performance.now();
  current = key;
  aiSlidesState.value = "working";
  analyticsWrapped.aiSlides("started", mode);

  const end = (state: AiSlidesState, reason?: string) => {
    analyticsWrapped.aiSlides(
      state === "ready" ? "ready" : "failed",
      mode,
      reason,
      performance.now() - startedAt,
    );
    // Another story was opened meanwhile: this isn't about that one.
    if (current === key) aiSlidesState.value = state;
  };

  try {
    const sample = await prepareSample(data, savedChat);
    if (!sample) return end("noChat", "no_chat");
    const callable = httpsCallable<unknown, { slides: WrappedAiSlides }>(
      await functions(),
      "createWrappedSlides",
      { timeout: 180_000 },
    );
    const { data: result } = await callable({
      ...(login ?? { purchase }),
      chat: sample.chat,
      language: (locale in AI_LANGUAGES ? locale : "en") as AiLanguage,
    });
    if (bought) analyticsEcommerce.checkoutCompleted("one_time", "wrapped_ai");
    const slides = restoreNames(
      result.slides,
      slideNames(sample.names, shortName),
    );
    write("sessionStorage", SLIDES_KEY, { key, slides });
    // Bought in a tab that had lost the story: it is this one's from now on.
    if (purchase) keepPurchase({ sessionId: purchase, key });
    if (current === key) aiSlides.value = slides;
    end("ready");
  } catch (error: any) {
    const reason = callableErrorCode(String(error?.message ?? "unknown"));
    const state = STATE_OF[reason] ?? "failed";
    // Used up or not valid: the offer to buy it again has to come back.
    if (purchase && (state === "unpaid" || state === "used")) {
      dropPurchase(purchase);
    }
    // Paid, whatever went wrong with the slides after.
    if (bought && state !== "unpaid") {
      analyticsEcommerce.checkoutCompleted("one_time", "wrapped_ai");
    }
    end(state, reason);
    console.warn("No Wrapped AI slides", error);
  }
}
