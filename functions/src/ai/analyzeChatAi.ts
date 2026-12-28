import { createHash } from "node:crypto";
import { HttpsError, onCall } from "firebase-functions/https";
import {
  defineInt,
  defineSecret,
  defineString,
} from "firebase-functions/params";
import * as logger from "firebase-functions/logger";
import { generateText, Output, type LanguageModel } from "ai";
import { createAnthropic } from "@ai-sdk/anthropic";
import { createOpenAI } from "@ai-sdk/openai";
import { z } from "zod";
import type { DocumentData } from "firebase-admin/firestore";
import { db } from "../firebase";
import { paypalSecret } from "../paypal/verifyPaypalSubscription";
import {
  appCredentialSecrets,
  INTERNAL_DAILY_LIMIT,
  resolveCaller,
} from "./credentials";
import type { Plan } from "../stripe/common";
import {
  AI_LANGUAGES,
  CLOUD_TRANSCRIPT_CHARS,
  PREVIEW_TRANSCRIPT_CHARS,
  MAX_BACKGROUND_CHARS,
  MAX_COACH_CHARS,
  MAX_COACH_FACTS_CHARS,
  MAX_COACH_REPLY_CHARS,
  MAX_COACH_TURNS,
  coachTurnsFilled,
  COACH_KINDS,
  MAX_QUESTION_CHARS,
  buildCoachPrompt,
  REPLY_FOR,
  buildPrompt,
  checkCitations,
  coachOutcome,
  AI_PRESETS,
  insightsSchema,
  newYearInsightsSchema,
  PRO_ONLY_PRESETS,
  ULTRA_ONLY_KINDS,
  keepSentCites,
  knownSchema,
  placeMoments,
  sentMessageIds,
} from "./insights";
import { capToPreview, clientIp, toPreview } from "./preview";
import { nextUsage } from "./usage";

/**
 * The cloud half of the AI chat analysis: the full report for subscribers,
 * and a short free preview (preview.ts) for everyone else, limited per IP.
 * Subscribers are the website's, and the iOS app's: App Store Pro, or Pro
 * from the website unlocked in the app by email code (credentials.ts).
 *
 * Provider-agnostic on purpose. `AI_MODEL` names the model as
 * "<provider>:<model id>" and `AI_API_KEY` is that provider's key, so moving
 * between Anthropic and OpenAI is a config change and a redeploy:
 *
 *   AI_MODEL=openai:gpt-6-luna         (~1 cent, ~12 s for 30k tokens at low)
 *   AI_MODEL=anthropic:claude-sonnet-5 (~25 cents: priced for 10x the input)
 *
 * AI_REASONING_EFFORT is passed to whichever provider runs: OpenAI's
 * reasoningEffort, Anthropic's effort. Both take low…max.
 *
 * The browser never sends the raw chat, only the digest built in
 * utils/ai/digest.js: excerpts with names, numbers, emails and links already
 * replaced. The iOS app runs the same code (its WebEmbed copy). Nothing here
 * stores it.
 */

export const aiModel = defineString("AI_MODEL", {
  default: "openai:gpt-6-luna",
});
// "low": max took over 3 minutes on a 34k-token chat, low takes ~12 s with
// answers just as specific. Raise it only with the wait in mind.
const aiReasoningEffort = defineString("AI_REASONING_EFFORT", {
  default: "low",
});
export const aiApiKey = defineSecret("AI_API_KEY");
/** Analyses per subscriber per UTC day. The cost ceiling, not a feature. */
const aiDailyLimit = defineInt("AI_DAILY_LIMIT", { default: 10 });
/** The same for Ultra subscribers. */
const aiUltraDailyLimit = defineInt("AI_ULTRA_DAILY_LIMIT", { default: 100 });
/**
 * Ultra's reports run on this stronger model for the first
 * AI_ULTRA_MODEL_PER_DAY of a subscriber's day, then on AI_MODEL. It costs
 * about a dollar a report, so it has its own cap across everyone too.
 */
const aiUltraModel = defineString("AI_ULTRA_MODEL", {
  default: "openai:gpt-6.3-astra",
});
const aiUltraModelPerDay = defineInt("AI_ULTRA_MODEL_PER_DAY", { default: 3 });
const aiUltraModelDailyLimit = defineInt("AI_ULTRA_MODEL_DAILY_LIMIT", {
  default: 100,
});
/**
 * The coach's "Play it through", for Ultra only: always AI_ULTRA_MODEL, which
 * is what the page promises, so once a cap is reached the reader is told
 * instead of getting AI_MODEL. Its own caps, apart from the reports': per
 * subscriber and across everyone, per UTC day. 0 across everyone turns it off.
 */
const aiUltraPlayPerDay = defineInt("AI_ULTRA_PLAY_PER_DAY", { default: 3 });
const aiUltraPlayDailyLimit = defineInt("AI_ULTRA_PLAY_DAILY_LIMIT", {
  default: 30,
});
export const dailyLimit = ({
  plan,
  internal,
}: {
  plan: Plan;
  internal?: boolean;
}) =>
  internal
    ? INTERNAL_DAILY_LIMIT
    : (plan === "ultra" ? aiUltraDailyLimit : aiDailyLimit).value();
/**
 * Analyses per UTC day across everyone: the circuit breaker if subscriptions
 * themselves are abused (free test-mode ones on dev, or a leaked login
 * passed around). At ~1 cent typical and ~7 cents worst case per analysis,
 * this bounds a bad day.
 */
const aiGlobalDailyLimit = defineInt("AI_GLOBAL_DAILY_LIMIT", {
  default: 500,
});
/** Free previews per visitor (by IP) per UTC day. */
const aiPreviewPerIp = defineInt("AI_PREVIEW_PER_IP", { default: 2 });
/**
 * Free previews per UTC day across everyone, counted apart from the
 * subscribers' cap so a rush of previews never locks a paying user out.
 */
const aiPreviewDailyLimit = defineInt("AI_PREVIEW_DAILY_LIMIT", {
  default: 200,
});
/**
 * Free coach replies per visitor (by IP) per UTC day, after a free preview:
 * enough to try asking about the chat and to get one draft made calmer.
 */
const aiFreeCoachPerIp = defineInt("AI_FREE_COACH_PER_IP", { default: 3 });
/** Free coach replies per UTC day across everyone, apart from the previews. */
const aiFreeCoachDailyLimit = defineInt("AI_FREE_COACH_DAILY_LIMIT", {
  default: 600,
});
/**
 * Free replies to a pasted message (what-to-reply, no export) per visitor
 * (by IP) and across everyone per UTC day: counted apart from the coach's,
 * so someone who pastes first still has the coach's after uploading.
 */
const aiFreePastePerIp = defineInt("AI_FREE_PASTE_PER_IP", { default: 3 });
const aiFreePasteDailyLimit = defineInt("AI_FREE_PASTE_DAILY_LIMIT", {
  default: 600,
});
/**
 * Wrapped's illustrated share pictures (createShareImage, shareImage.ts):
 * free for everyone who says yes to them, so counted per visitor (by IP)
 * and across everyone per UTC day, apart from the readings' and the
 * subscribers' pictures, so a Wrapped rush never locks a subscriber out.
 */
export const aiWrappedPicturePerIp = defineInt("AI_WRAPPED_PICTURE_PER_IP", {
  default: 2,
});
const aiWrappedPictureDailyLimit = defineInt("AI_WRAPPED_PICTURE_DAILY_LIMIT", {
  default: 500,
});
/**
 * The iOS app's free previews and coach replies, counted like the website's
 * (per IP and across everyone, per UTC day) but apart from them, so the
 * app's can be tuned or turned off without touching the site's, and a rush
 * from one never uses up the other's.
 */
const aiAppPreviewPerIp = defineInt("AI_APP_PREVIEW_PER_IP", { default: 2 });
const aiAppPreviewDailyLimit = defineInt("AI_APP_PREVIEW_DAILY_LIMIT", {
  default: 200,
});
const aiAppFreeCoachPerIp = defineInt("AI_APP_FREE_COACH_PER_IP", {
  default: 3,
});
const aiAppFreeCoachDailyLimit = defineInt("AI_APP_FREE_COACH_DAILY_LIMIT", {
  default: 600,
});
/**
 * Output, reasoning included. A normal report at low effort is a few
 * thousand tokens; this stops a chat crafted to make the model write on.
 */
const MAX_OUTPUT_TOKENS = 8_000;

/**
 * Firebase's callable SDK sends an `undefined` field as `null`, so an omitted
 * optional field arrives as null and must read as "not given".
 */
export const optional = <T extends z.ZodType>(schema: T) =>
  schema.nullish().transform((value) => value ?? undefined);

const digestSchema = z.object({
  participants: z
    .array(z.object({ alias: z.string().max(20), messages: z.number() }))
    .max(50),
  totalMessages: z.number(),
  firstDate: z.string().max(30),
  lastDate: z.string().max(30),
  transcript: z.string().min(1).max(CLOUD_TRANSCRIPT_CHARS),
});
const languageSchema = z.enum(
  Object.keys(AI_LANGUAGES) as [keyof typeof AI_LANGUAGES],
);

/**
 * Who is asking (credentials.ts). All missing means a free preview. The iOS
 * app sends one of the app credentials, and `client: "ios"` so its free uses
 * are counted apart.
 */
export const credentialFields = {
  email: optional(z.string().min(1).max(320)),
  subscriptionId: optional(z.string().min(1).max(200)),
  appStoreTransaction: optional(z.string().min(1).max(16_000)),
  appEntitlement: optional(z.string().min(1).max(2048)),
  client: optional(z.enum(["web", "ios"])),
};

const requestSchema = z.object({
  ...credentialFields,
  language: languageSchema,
  digest: digestSchema,
  ask: optional(
    z.object({
      question: optional(z.string().max(MAX_QUESTION_CHARS)),
      me: optional(z.string().max(20)),
      // What the reader says the chat doesn't show, anonymized like it.
      background: optional(z.string().max(MAX_BACKGROUND_CHARS)),
      // A preset the reading is shaped for (insights.ts AI_PRESETS).
      preset: optional(z.enum(AI_PRESETS)),
      // What earlier readings of this chat found, kept on the device.
      known: optional(knownSchema),
    }),
  ),
  // Counted on the device over every message (utils/ai/readingFacts.js).
  facts: optional(z.string().max(MAX_COACH_FACTS_CHARS)),
  // The badges whose number changed noticeably, biggest first: what "watch"
  // is based on.
  notable: optional(z.array(z.enum(["starts", "reply", "weekly"])).max(3)),
});

export function languageModel(spec: string, apiKey: string): LanguageModel {
  const separator = spec.indexOf(":");
  const provider = spec.slice(0, separator);
  const modelId = spec.slice(separator + 1);
  switch (provider) {
    case "anthropic":
      return createAnthropic({ apiKey })(modelId);
    case "openai":
      return createOpenAI({ apiKey })(modelId);
    default:
      throw new Error(`Unknown AI provider in AI_MODEL: "${spec}"`);
  }
}

const today = () => new Date().toISOString().slice(0, 10);
/** A Pro caller's daily count: their subscription's, or `appstore_<id>`. */
const usageRef = (allowanceId: string) =>
  db.collection("aiUsage").doc(allowanceId);
const usedToday = (data: DocumentData | undefined) =>
  data?.day === today() ? (data?.count ?? 0) : 0;

/**
 * Count this analysis against today's allowance, the subscriber's and
 * everyone's. Returns what the subscriber has left after it, null once their
 * allowance is used up, or "global" when the day's overall cap is reached.
 */
/**
 * Logs once per day when a global cap is 80% used, so a Cloud Monitoring
 * alert on "AI cap nearly reached" can say "raise it" before anyone is
 * turned away.
 */
function warnNearCap(cap: string, count: number, limit: number) {
  if (count === Math.ceil(limit * 0.8)) {
    logger.warn("AI cap nearly reached", { cap, count, limit });
  }
}

async function takeFromAllowance(
  subscriptionId: string,
  limit: number,
  kind: "report" | "coach",
): Promise<number | null | "global"> {
  const ref = usageRef(subscriptionId);
  const globalRef = db.collection("aiUsageGlobal").doc("total");
  return db.runTransaction(async (tx) => {
    const [mine, all] = await Promise.all([tx.get(ref), tx.get(globalRef)]);
    const used = usedToday(mine.data());
    const usedByAll = usedToday(all.data());
    if (used >= limit) return null;
    if (usedByAll >= aiGlobalDailyLimit.value()) return "global";
    tx.set(ref, nextUsage(mine.data(), kind, today()));
    tx.set(globalRef, { day: today(), count: usedByAll + 1 });
    warnNearCap(
      "AI_GLOBAL_DAILY_LIMIT",
      usedByAll + 1,
      aiGlobalDailyLimit.value(),
    );
    return limit - used - 1;
  });
}

/** What runs on AI_ULTRA_MODEL, each counted on its own. */
const ULTRA_USES = {
  report: {
    collection: "aiUltraModelUsage",
    everyone: "ultraModel",
    perDay: aiUltraModelPerDay,
    daily: aiUltraModelDailyLimit,
    cap: "AI_ULTRA_MODEL_DAILY_LIMIT",
  },
  play: {
    collection: "aiUltraPlayUsage",
    everyone: "ultraPlay",
    perDay: aiUltraPlayPerDay,
    daily: aiUltraPlayDailyLimit,
    cap: "AI_ULTRA_PLAY_DAILY_LIMIT",
  },
};

/**
 * Whether this Ultra subscriber may use AI_ULTRA_MODEL for this: counted per
 * subscriber and across everyone per UTC day, unless either is used up. `left`
 * is what the subscriber has after it.
 */
async function takeUltraModel(
  kind: keyof typeof ULTRA_USES,
  allowanceId: string,
): Promise<{ taken: "ok" | "used" | "global"; left: number }> {
  const use = ULTRA_USES[kind];
  const ref = db.collection(use.collection).doc(allowanceId);
  const globalRef = db.collection("aiUsageGlobal").doc(use.everyone);
  return db.runTransaction(async (tx) => {
    const [mine, all] = await Promise.all([tx.get(ref), tx.get(globalRef)]);
    const used = usedToday(mine.data());
    const usedByAll = usedToday(all.data());
    const perDay = use.perDay.value();
    if (used >= perDay) return { taken: "used", left: 0 };
    if (usedByAll >= use.daily.value()) {
      return { taken: "global", left: perDay - used };
    }
    tx.set(ref, { day: today(), count: used + 1 });
    tx.set(globalRef, { day: today(), count: usedByAll + 1 });
    warnNearCap(use.cap, usedByAll + 1, use.daily.value());
    return { taken: "ok", left: perDay - used - 1 };
  });
}

/**
 * Take one of today's play-throughs, or throw what the page shows for it.
 * Taken before the day's allowance, so one turned away here costs nothing;
 * an allowance used up after it starts again at the same midnight (UTC).
 */
async function spendPlay(allowanceId: string): Promise<number> {
  const { taken, left } = await takeUltraModel("play", allowanceId);
  if (taken === "used") {
    throw new HttpsError("resource-exhausted", "play_daily_limit");
  }
  if (taken === "global") {
    logger.error("AI play-through daily limit reached", {
      limit: aiUltraPlayDailyLimit.value(),
    });
    throw new HttpsError("resource-exhausted", "play_cap");
  }
  return left;
}

/**
 * Give a play-through back when the model call failed, to the subscriber and
 * to everyone's count: there are only a few a day, and the page says to try
 * again.
 */
async function returnPlay(allowanceId: string) {
  const { collection, everyone } = ULTRA_USES.play;
  const refs = [
    db.collection(collection).doc(allowanceId),
    db.collection("aiUsageGlobal").doc(everyone),
  ];
  await db
    .runTransaction(async (tx) => {
      const counts = await Promise.all(refs.map((ref) => tx.get(ref)));
      counts.forEach((count, i) => {
        const used = usedToday(count.data());
        if (used > 0) tx.set(refs[i], { day: today(), count: used - 1 });
      });
    })
    .catch((error) =>
      logger.warn("Could not return a play-through", { error: error?.message }),
    );
}

/** The free uses there are, each counted on its own. */
const FREE_USES = {
  preview: {
    collection: "aiPreviewUsage",
    perIp: aiPreviewPerIp,
    daily: aiPreviewDailyLimit,
    cap: "AI_PREVIEW_DAILY_LIMIT",
  },
  coach: {
    collection: "aiFreeCoachUsage",
    perIp: aiFreeCoachPerIp,
    daily: aiFreeCoachDailyLimit,
    cap: "AI_FREE_COACH_DAILY_LIMIT",
  },
  paste: {
    collection: "aiFreePasteUsage",
    perIp: aiFreePastePerIp,
    daily: aiFreePasteDailyLimit,
    cap: "AI_FREE_PASTE_DAILY_LIMIT",
  },
  appPreview: {
    collection: "aiAppPreviewUsage",
    perIp: aiAppPreviewPerIp,
    daily: aiAppPreviewDailyLimit,
    cap: "AI_APP_PREVIEW_DAILY_LIMIT",
  },
  appCoach: {
    collection: "aiAppFreeCoachUsage",
    perIp: aiAppFreeCoachPerIp,
    daily: aiAppFreeCoachDailyLimit,
    cap: "AI_APP_FREE_COACH_DAILY_LIMIT",
  },
  wrappedPicture: {
    collection: "aiWrappedPictureUsage",
    perIp: aiWrappedPicturePerIp,
    daily: aiWrappedPictureDailyLimit,
    cap: "AI_WRAPPED_PICTURE_DAILY_LIMIT",
  },
};

/** The visitor's document for a free use today: the IP hashed with the day. */
const freeId = (day: string, ip: string) =>
  createHash("sha256").update(`${day}:${ip}`).digest("hex");

/**
 * Count a free use against the visitor's and everyone's daily allowance, and
 * say how many the visitor has left. The IP is hashed with the day, so
 * nothing stored can be tied back to an address or followed across days.
 */
export async function takeFree(
  kind: keyof typeof FREE_USES,
  ip: string,
): Promise<{
  taken: "ok" | "used" | "global";
  left: number;
  visitor: string;
}> {
  const use = FREE_USES[kind];
  const day = today();
  const id = freeId(day, ip);
  // Enough to tell visitors apart in the logs, only within the same day.
  const visitor = id.slice(0, 12);
  const ref = db.collection(use.collection).doc(id);
  const globalRef = db.collection("aiUsageGlobal").doc(kind);
  return db.runTransaction(async (tx) => {
    const [mine, all] = await Promise.all([tx.get(ref), tx.get(globalRef)]);
    const used = mine.data()?.count ?? 0;
    const usedByAll = usedToday(all.data());
    const perIp = use.perIp.value();
    if (used >= perIp) return { taken: "used", left: 0, visitor };
    if (usedByAll >= use.daily.value()) {
      return { taken: "global", left: perIp - used, visitor };
    }
    // For a Firestore TTL policy on expireAt: a day's counts are worthless
    // the day after.
    const expireAt = new Date(`${day}T00:00:00Z`);
    expireAt.setUTCDate(expireAt.getUTCDate() + 2);
    tx.set(ref, { count: used + 1, expireAt });
    tx.set(globalRef, { day, count: usedByAll + 1 });
    warnNearCap(use.cap, usedByAll + 1, use.daily.value());
    return { taken: "ok", left: perIp - used - 1, visitor };
  });
}

/**
 * Give a free use back when nothing came of it (the model drew no picture),
 * to the visitor and to everyone's count for the day.
 */
export async function returnFree(kind: keyof typeof FREE_USES, ip: string) {
  const day = today();
  const ref = db.collection(FREE_USES[kind].collection).doc(freeId(day, ip));
  const globalRef = db.collection("aiUsageGlobal").doc(kind);
  await db
    .runTransaction(async (tx) => {
      const [mine, all] = await Promise.all([tx.get(ref), tx.get(globalRef)]);
      const used = mine.data()?.count ?? 0;
      const usedByAll = usedToday(all.data());
      if (used > 0) tx.set(ref, { count: used - 1 }, { merge: true });
      if (usedByAll > 0) tx.set(globalRef, { day, count: usedByAll - 1 });
    })
    .catch((error) =>
      logger.warn("Could not return a free use", {
        kind,
        error: error?.message,
      }),
    );
}

const credentialsSchema = z.object(credentialFields);

/**
 * How many cloud analyses a subscriber has left today, for the page (or the
 * app) to show.
 */
export const getAiAllowance = onCall(
  { cors: true, secrets: [paypalSecret, ...appCredentialSecrets] },
  async (request) => {
    const parsed = credentialsSchema.safeParse(request.data);
    if (!parsed.success) {
      throw new HttpsError("invalid-argument", "Malformed request");
    }
    const caller = await resolveCaller(parsed.data);
    if (caller.kind === "preview") {
      throw new HttpsError("permission-denied", "not_subscribed");
    }
    const used = usedToday((await usageRef(caller.allowanceId).get()).data());
    const limit = dailyLimit(caller);
    return { remaining: Math.max(0, limit - used), limit };
  },
);

/**
 * Take one from today's allowance or throw what the page shows for it.
 * Shared by the report and every coach turn: both cost a model call.
 */
export async function spendAllowance(
  allowanceId: string,
  limit: number,
  kind: "report" | "coach",
): Promise<number> {
  const remaining = await takeFromAllowance(allowanceId, limit, kind);
  if (remaining === null) {
    throw new HttpsError("resource-exhausted", "daily_limit");
  }
  if (remaining === "global") {
    logger.error("Global AI daily limit reached", {
      limit: aiGlobalDailyLimit.value(),
    });
    throw new HttpsError("unavailable", "analysis_failed");
  }
  return remaining;
}

export const analyzeChatAi = onCall(
  {
    cors: true,
    secrets: [aiApiKey, paypalSecret, ...appCredentialSecrets],
    // ~12 s typically; the headroom is for a slow provider or a higher effort.
    timeoutSeconds: 300,
    // Several visitors waiting on a model at once is normal here, and each
    // one costs a container nothing while it waits.
    maxInstances: 3,
  },
  async (request) => {
    const parsed = requestSchema.safeParse(request.data);
    if (!parsed.success) {
      throw new HttpsError("invalid-argument", "Malformed analysis request");
    }
    const { language, digest, ask, client, facts, notable } = parsed.data;
    const caller = await resolveCaller(parsed.data);
    const preview = caller.kind === "preview";
    // The page already sends this much; this holds for a client that doesn't.
    if (preview) {
      digest.transcript = digest.transcript.slice(-PREVIEW_TRANSCRIPT_CHARS);
    }

    // Before a free use is taken: the page offers these to subscribers only.
    if (preview && ask?.preset && PRO_ONLY_PRESETS.includes(ask.preset)) {
      throw new HttpsError("permission-denied", "pro_only");
    }

    let remaining: number | null = null;
    if (caller.kind === "preview") {
      const raw = request.rawRequest;
      const { taken, visitor } = await takeFree(
        client === "ios" ? "appPreview" : "preview",
        clientIp(raw.headers["x-forwarded-for"], raw.ip),
      );
      if (taken === "global") {
        logger.error("AI preview daily limit reached", {
          limit: (client === "ios"
            ? aiAppPreviewDailyLimit
            : aiPreviewDailyLimit
          ).value(),
          client,
          visitor,
        });
        // Not "preview_used": this visitor may not have had one yet.
        throw new HttpsError("resource-exhausted", "preview_cap");
      }
      if (taken !== "ok") {
        throw new HttpsError("resource-exhausted", "preview_used");
      }
    } else {
      remaining = await spendAllowance(
        caller.allowanceId,
        dailyLimit(caller),
        "report",
      );
    }
    const model =
      caller.kind !== "preview" &&
      caller.plan === "ultra" &&
      (await takeUltraModel("report", caller.allowanceId)).taken === "ok"
        ? aiUltraModel.value()
        : aiModel.value();

    const startedAt = Date.now();
    try {
      const { system, prompt } = buildPrompt(
        digest,
        language,
        undefined,
        ask,
        facts,
        notable ?? [],
      );
      const { output, usage } = await generateText({
        model: languageModel(model, aiApiKey.value()),
        system,
        prompt,
        output: Output.object({
          schema:
            ask?.preset === "newyear" ? newYearInsightsSchema : insightsSchema,
        }),
        maxOutputTokens: MAX_OUTPUT_TOKENS,
        providerOptions: {
          openai: {
            reasoningEffort: aiReasoningEffort.value(),
            // The AI SDK defaults to store: true, which keeps every request
            // as retrievable application state in our OpenAI project for 30+
            // days. Nothing here needs it back: one call, no follow-ups.
            store: false,
          },
          anthropic: { effort: aiReasoningEffort.value() },
        },
      });
      // Only cited messages that were sent: counted, never the text, so how
      // often the model makes up a source can be watched.
      const checked = keepSentCites(output, sentMessageIds(digest.transcript));
      logger.info("AI analysis done", {
        model,
        preview,
        caller: caller.kind,
        internal: caller.kind !== "preview" && caller.internal,
        plan: caller.kind !== "preview" ? caller.plan : undefined,
        durationMs: Date.now() - startedAt,
        effort: aiReasoningEffort.value(),
        inputTokens: usage.inputTokens,
        outputTokens: usage.outputTokens,
        facts: !!facts,
        known: ask?.known?.length ?? 0,
        cited: checked.cited,
        droppedCitations: checked.dropped,
        repeatedCitations: checked.repeated,
      });
      const insights = placeMoments(checked.insights, digest.transcript);
      if (preview) return { model, ...toPreview(insights) };
      return {
        insights,
        model,
        remaining,
        limit: dailyLimit(caller),
      };
    } catch (error: any) {
      logger.error("AI analysis failed", {
        model,
        error: error.message,
      });
      throw new HttpsError("internal", "analysis_failed");
    }
  },
);

const coachRequestSchema = z
  .object({
    // All missing means a free reply after a free preview.
    ...credentialFields,
    language: languageSchema,
    digest: digestSchema,
    kind: z.enum(COACH_KINDS),
    me: optional(z.string().max(20)),
    context: optional(z.string().max(MAX_COACH_REPLY_CHARS)),
    background: optional(z.string().max(MAX_BACKGROUND_CHARS)),
    // What earlier readings of this chat found, kept on the device.
    known: optional(knownSchema),
    // Counted on the device over every message (utils/ai/ask).
    facts: optional(z.string().max(MAX_COACH_FACTS_CHARS)),
    // Picked for this question by the on-device search: within the same
    // budget as the transcript, checked below.
    excerpts: optional(z.string().max(CLOUD_TRANSCRIPT_CHARS)),
    // The lines carry message IDs, and the answer cites them.
    cite: optional(z.boolean()),
    // Reply help: the chat line the reader answers, as the transcript has it.
    replyTo: optional(z.string().max(MAX_COACH_CHARS)),
    outsider: optional(z.boolean()),
    // Who the message is from, as the reader picked (insights.ts REPLY_FOR).
    for: optional(z.enum(REPLY_FOR)),
    // "Another version": the replies already suggested, to differ from.
    previous: optional(z.array(z.string().max(MAX_COACH_REPLY_CHARS)).max(3)),
    history: z
      .array(
        z.object({
          role: z.enum(["user", "assistant"]),
          // Empty only for a paste without a draft (refined below).
          content: z.string().max(MAX_COACH_REPLY_CHARS),
        }),
      )
      .min(1)
      .max(MAX_COACH_TURNS)
      .refine((turns) => {
        const last = turns[turns.length - 1];
        return last.role === "user" && last.content.length <= MAX_COACH_CHARS;
      }),
  })
  .refine(
    ({ digest, excerpts }) =>
      digest.transcript.length + (excerpts?.length ?? 0) <=
      CLOUD_TRANSCRIPT_CHARS,
  )
  .refine(coachTurnsFilled);

/**
 * Follow-up questions and reply help after a report, one turn per call. The
 * browser sends the same anonymized digest plus the conversation so far,
 * already in placeholders; nothing is kept between calls.
 */
export const coachChatAi = onCall(
  {
    cors: true,
    secrets: [aiApiKey, paypalSecret, ...appCredentialSecrets],
    // As long as a report's: "play" has the stronger model read as much. The
    // page gives up on the other kinds after 120 s (cloudModel.ts).
    timeoutSeconds: 300,
    maxInstances: 3,
  },
  async (request) => {
    const parsed = coachRequestSchema.safeParse(request.data);
    if (!parsed.success) {
      throw new HttpsError("invalid-argument", "Malformed coach request");
    }
    const {
      language,
      digest,
      kind,
      me,
      context,
      background,
      known,
      facts,
      cite,
      replyTo,
      outsider,
      for: replyFor,
      previous,
    } = parsed.data;
    const { client } = parsed.data;
    let { excerpts } = parsed.data;
    const caller = await resolveCaller(parsed.data);
    const free = caller.kind === "preview";

    // Before anything is counted: the page offers these to Ultra only.
    if (
      ULTRA_ONLY_KINDS.includes(kind) &&
      (caller.kind === "preview" || caller.plan !== "ultra")
    ) {
      throw new HttpsError("permission-denied", "ultra_only");
    }

    let remaining: number;
    let limit: number;
    /** Play-throughs the subscriber has left today, for that kind only. */
    let playsLeft: number | undefined;
    if (caller.kind === "preview") {
      ({ transcript: digest.transcript, excerpts } = capToPreview(
        digest.transcript,
        excerpts,
        PREVIEW_TRANSCRIPT_CHARS,
      ));
      const raw = request.rawRequest;
      const kindOfUse =
        kind === "paste" ? "paste" : client === "ios" ? "appCoach" : "coach";
      const { taken, left, visitor } = await takeFree(
        kindOfUse,
        clientIp(raw.headers["x-forwarded-for"], raw.ip),
      );
      if (taken === "global") {
        logger.error("AI free coach daily limit reached", {
          limit: FREE_USES[kindOfUse].daily.value(),
          client,
          visitor,
        });
        throw new HttpsError("resource-exhausted", "preview_cap");
      }
      if (taken !== "ok") {
        throw new HttpsError("resource-exhausted", "coach_free_used");
      }
      remaining = left;
      limit = FREE_USES[kindOfUse].perIp.value();
    } else {
      if (kind === "play") playsLeft = await spendPlay(caller.allowanceId);
      remaining = await spendAllowance(
        caller.allowanceId,
        dailyLimit(caller),
        "coach",
      );
      limit = dailyLimit(caller);
    }
    const model = (kind === "play" ? aiUltraModel : aiModel).value();

    const startedAt = Date.now();
    /** The model answered, if only with reasoning: that one is used. */
    let answered = false;
    try {
      const { system, messages } = buildCoachPrompt(
        digest,
        language,
        kind,
        parsed.data.history,
        {
          me,
          context,
          background,
          known,
          facts,
          excerpts,
          cite,
          replyTo,
          outsider,
          for: replyFor,
          previous,
        },
      );
      const { text, usage } = await generateText({
        model: languageModel(model, aiApiKey.value()),
        system,
        messages,
        // A few paragraphs at most; the rest is reasoning headroom, more of
        // it for the stronger model.
        maxOutputTokens: kind === "play" ? MAX_OUTPUT_TOKENS : 4_000,
        providerOptions: {
          openai: {
            reasoningEffort: aiReasoningEffort.value(),
            store: false,
            // Every turn about one chat starts with the same system prompt
            // (buildCoachPrompt): the same key sends them to the same cache.
            // A hash of it, nothing readable.
            promptCacheKey: createHash("sha256")
              .update(system)
              .digest("hex")
              .slice(0, 32),
          },
          anthropic: { effort: aiReasoningEffort.value() },
        },
      });
      answered = true;
      // Nothing but reasoning: the page says it failed, rather than showing
      // an empty answer.
      if (kind === "play" && !text.trim()) throw new Error("Empty answer");
      // What kind of answer it was, and how many cited IDs were never sent:
      // counted, never the text, so how often the coach hands over or makes
      // up a source can be watched.
      const outcome = coachOutcome(text);
      const checked = cite
        ? checkCitations(text, sentMessageIds(digest.transcript, excerpts))
        : { text, cited: [] as string[], dropped: 0 };
      logger.info("AI coach turn done", {
        model,
        kind,
        free,
        caller: caller.kind,
        internal: caller.kind !== "preview" && caller.internal,
        plan: caller.kind !== "preview" ? caller.plan : undefined,
        durationMs: Date.now() - startedAt,
        inputTokens: usage.inputTokens,
        cachedInputTokens: usage.inputTokenDetails?.cacheReadTokens,
        outputTokens: usage.outputTokens,
        outcome: outcome.kind,
        reason: outcome.kind === "answer" ? undefined : outcome.reason,
        excerpts: !!excerpts,
        known: known?.length ?? 0,
        cited: checked.cited.length,
        droppedCitations: checked.dropped,
      });
      return {
        reply: checked.text,
        cited: checked.cited,
        remaining,
        limit,
        free,
        ...(playsLeft === undefined ? {} : { playsLeft }),
      };
    } catch (error: any) {
      if (kind === "play" && !answered && caller.kind !== "preview") {
        await returnPlay(caller.allowanceId);
      }
      logger.error("AI coach turn failed", {
        model,
        kind,
        error: error.message,
      });
      throw new HttpsError("internal", "analysis_failed");
    }
  },
);
