import { httpsCallable } from "firebase/functions";
import type {
  AiAsk,
  AiLanguage,
  ChatDigest,
  ChatInsights,
  CoachKind,
  CoachOptions,
  CoachTurn,
} from "~/functions/src/ai/insights";
import type { PreviewLocked } from "~/functions/src/ai/preview";
import type {
  ImageCard,
  WrappedChat,
} from "~/functions/src/ai/shareImagePrompt";

type Credentials = { email: string; subscriptionId: string };

/** Cloud analyses left today, and how many a day there are. */
export interface CloudAllowance {
  remaining: number;
  limit: number;
}

/**
 * The cloud half of the AI chat analysis. Sends the digest (never the chat)
 * to functions/src/ai/analyzeChatAi.ts, which runs whichever model AI_MODEL
 * names there. Without credentials it is the free preview: a shortened
 * report plus `locked`, what the full one has on top. Errors come back as
 * the function's message: "not_subscribed", "daily_limit", "preview_used" or
 * "analysis_failed".
 */
export async function analyzeInCloud(
  functions: () => Promise<any>,
  credentials: Credentials | null,
  digest: ChatDigest,
  language: AiLanguage,
  ask?: AiAsk,
  /** Counted over every message (utils/ai/readingFacts.js factsText). */
  facts?: string,
  /** The badges that changed noticeably (readingFacts.js notableBadges). */
  notable?: string[],
): Promise<{
  insights: ChatInsights;
  allowance: CloudAllowance | null;
  locked: PreviewLocked | null;
}> {
  const callable = httpsCallable<
    unknown,
    {
      insights: ChatInsights;
      remaining?: number;
      limit?: number;
      locked?: PreviewLocked;
    }
  >(await functions(), "analyzeChatAi", { timeout: 300_000 });
  const { data } = await callable({
    ...credentials,
    digest,
    language,
    ask,
    facts: facts || undefined,
    notable: notable?.length ? notable : undefined,
  });
  return {
    insights: data.insights,
    allowance: data.locked
      ? null
      : { remaining: data.remaining!, limit: data.limit! },
    locked: data.locked ?? null,
  };
}

/**
 * One coach turn in the cloud (coachChatAi), counted against the same daily
 * allowance as a report. Without credentials it is one of the few free
 * replies a visitor gets after a free preview, counted apart (`free`).
 * `history` is already in placeholders. A play-through ("play") is for Ultra
 * only and has its own few a day: `playsLeft`.
 */
export async function coachInCloud(
  functions: () => Promise<any>,
  credentials: Credentials | null,
  request: {
    digest: ChatDigest;
    language: AiLanguage;
    kind: CoachKind;
    history: CoachTurn[];
  } & CoachOptions,
): Promise<{
  reply: string;
  /** The message IDs the reply cites, checked by the function. */
  cited: string[];
  allowance: CloudAllowance;
  free: boolean;
  playsLeft?: number;
}> {
  const callable = httpsCallable<
    unknown,
    {
      reply: string;
      cited?: string[];
      remaining: number;
      limit: number;
      free?: boolean;
      playsLeft?: number;
    }
  >(await functions(), "coachChatAi", {
    // The stronger model gets the time a report has.
    timeout: request.kind === "play" ? 300_000 : 120_000,
  });
  const { data } = await callable({ ...credentials, ...request });
  return {
    reply: data.reply,
    cited: data.cited ?? [],
    allowance: { remaining: data.remaining, limit: data.limit },
    free: !!data.free,
    playsLeft: data.playsLeft,
  };
}

/**
 * Make a finished share picture public for 30 days, so it can be the link's
 * preview (functions/src/ai/sharePicture.ts): its id.
 */
export async function publishSharePictureInCloud(
  functions: () => Promise<any>,
  credentials: Credentials,
  request: {
    /** Made here, so the link is known before the upload. */
    id: string;
    image: string;
    target: string;
    title: string;
    caption: string | null;
    /** What the link is, for its preview: see toolsAi.sharePreviewAbout. */
    description: string;
  },
): Promise<string> {
  const callable = httpsCallable<unknown, { id: string }>(
    await functions(),
    "publishSharePicture",
    { timeout: 60_000 },
  );
  return (await callable({ ...credentials, ...request })).data.id;
}

export async function getCloudAllowance(
  functions: () => Promise<any>,
  credentials: Credentials,
): Promise<CloudAllowance> {
  const callable = httpsCallable<Credentials, CloudAllowance>(
    await functions(),
    "getAiAllowance",
  );
  return (await callable(credentials)).data;
}

/**
 * The picture of a reading, for Pro (functions/src/ai/shareImage.ts), from a
 * few lines of it in placeholders. Counted against its own, smaller daily
 * allowance. Errors: "not_subscribed", "image_daily_limit", "image_refused"
 * or "image_failed".
 */
export async function shareImageInCloud(
  functions: () => Promise<any>,
  /** None for a free Wrapped picture. */
  credentials: Credentials | null,
  request: {
    /** A reading's card, or a Wrapped story's from its roles. */
    card?: ImageCard;
    /** A Wrapped story's chat sample, anonymized (utils/wrapped/picture.ts). */
    chat?: WrappedChat;
    language: AiLanguage;
    variant: number;
    source?: "reading" | "wrapped";
  },
  /** Each rough version while it is drawn, base64 JPEG. */
  onPartial?: (_b64: string) => void,
): Promise<{
  image: string;
  mediaType: string;
  /** The funny line for the bottom, or null for a serious chat. */
  caption: string | null;
  style: string;
  allowance: CloudAllowance;
}> {
  const callable = httpsCallable<
    unknown,
    {
      image: string;
      mediaType: string;
      caption?: string | null;
      style?: string;
      remaining: number;
      limit: number;
    }
  >(await functions(), "createShareImage", { timeout: 180_000 });
  // Streamed: the function sends the rough versions as they are drawn.
  const { stream, data: result } = await callable.stream({
    ...credentials,
    ...request,
  });
  // Read below; a failed call rejects both, and the stream's error is thrown.
  result.catch(() => {});
  for await (const chunk of stream as AsyncIterable<{ partial?: string }>) {
    if (chunk?.partial) onPartial?.(chunk.partial);
  }
  // The result arrives before the stream ends. An error answered outside
  // the function (a 503 or 429 in front of it) is no stream at all: the
  // client then ends the stream and never settles the result.
  let timer: ReturnType<typeof setTimeout> | undefined;
  const data = await Promise.race([
    result,
    new Promise<never>((_, reject) => {
      timer = setTimeout(
        () => reject(new Error("The picture's stream ended without a result")),
        2_000,
      );
    }),
  ]).finally(() => clearTimeout(timer));
  return {
    image: data.image,
    mediaType: data.mediaType,
    caption: data.caption ?? null,
    style: data.style ?? "",
    allowance: { remaining: data.remaining, limit: data.limit },
  };
}
