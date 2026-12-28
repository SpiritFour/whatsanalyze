import { HttpsError, onCall } from "firebase-functions/https";
import { defineInt, defineString } from "firebase-functions/params";
import * as logger from "firebase-functions/logger";
import { generateText, Output } from "ai";
import { z } from "zod";
import type { DocumentData } from "firebase-admin/firestore";
import { db } from "../firebase";
import { paypalSecret } from "../paypal/verifyPaypalSubscription";
import {
  appCredentialSecrets,
  INTERNAL_DAILY_LIMIT,
  resolveCaller,
} from "./credentials";
import {
  aiApiKey,
  aiModel,
  aiWrappedPicturePerIp,
  credentialFields,
  languageModel,
  returnFree,
  takeFree,
} from "./analyzeChatAi";
import { AI_LANGUAGES } from "./insights";
import { clientIp } from "./preview";
import { OpenAiImageError, streamImage } from "./openaiImageStream";
import {
  buildCaptionPrompt,
  buildImagePrompt,
  captionLine,
  buildWrappedCardPrompt,
  captionSchema,
  imageCardSchema,
  imageStyle,
  wrappedCard,
  wrappedCardDraftSchema,
  wrappedChatSchema,
  type ImageCard,
  type WrappedChat,
} from "./shareImagePrompt";

/**
 * The picture a Pro subscriber can make of their AI reading, to share it:
 * an illustrated scene of the chat's cast, drawn by OpenAI's image model.
 * The browser puts the caption on it and shares it with the reading's link.
 *
 * Pro only for a reading. The browser sends a few lines of it in placeholders
 * (shareImagePrompt.ts), never the chat. The picture comes back to the
 * browser and nothing here keeps it.
 *
 * Wrapped draws one for its story too (source "wrapped"), free for everyone
 * who said yes to it (utils/wrapped/picture.ts): from a sample of the year's
 * messages, anonymized in the browser, which the text model first turns
 * into the card (or from the story's roles, when the browser has no
 * messages). Counted per visitor and against its own daily cap, never a
 * subscriber's.
 *
 * It runs on OpenAI, through the same key as the text analysis
 * (AI_API_KEY), so it only works while AI_MODEL is an OpenAI model. An image
 * costs far more than a reading, so it has its own, smaller daily allowance
 * per subscriber, apart from the readings'.
 */

/** An OpenAI image model id. */
const aiImageModel = defineString("AI_IMAGE_MODEL", {
  default: "gpt-image-2",
});
/** low, medium or high: the main lever on an image's price and wait. */
const aiImageQuality = defineString("AI_IMAGE_QUALITY", {
  default: "low",
});
/** Pictures per subscriber per UTC day. */
const aiImageDailyLimit = defineInt("AI_IMAGE_DAILY_LIMIT", { default: 3 });

/** Portrait, for stories and a phone's share sheet. */
const SIZE = "1024x1536" as const;

const requestSchema = z.object({
  ...credentialFields,
  /** A reading's picture: a few lines of it (shareImagePrompt.ts). */
  card: imageCardSchema.nullish(),
  /** A Wrapped story's: a sample of its chat, anonymized in the browser. */
  chat: wrappedChatSchema.nullish(),
  language: z.enum(Object.keys(AI_LANGUAGES) as [keyof typeof AI_LANGUAGES]),
  /** Which picture of this reading it is: picks the style (shareImagePrompt.ts). */
  variant: z.number().int().min(0).max(100).nullish(),
  /**
   * A Wrapped story's picture: free for everyone who said yes to it, from
   * Wrapped's own allowance (per visitor and per day), no login.
   */
  source: z.enum(["reading", "wrapped"]).nullish(),
});

/**
 * The funny line for the bottom of the picture, or null when the chat is
 * serious or the line couldn't be written: the picture goes out without one
 * rather than failing.
 */
async function writeCaption(
  card: ImageCard,
  language: keyof typeof AI_LANGUAGES,
): Promise<string | null> {
  try {
    const { system, prompt } = buildCaptionPrompt(card, AI_LANGUAGES[language]);
    const { output } = await generateText({
      model: languageModel(aiModel.value(), aiApiKey.value()),
      system,
      prompt,
      output: Output.object({ schema: captionSchema }),
      maxOutputTokens: 2_000,
      providerOptions: {
        openai: { reasoningEffort: "low", store: false },
      },
    });
    return captionLine(output);
  } catch (error: any) {
    logger.warn("Share picture caption failed", { error: error?.message });
    return null;
  }
}

/** A Wrapped chat's card: the text model describes the scene from the sample. */
async function cardFromChat(chat: WrappedChat): Promise<ImageCard> {
  const { system, prompt } = buildWrappedCardPrompt(chat);
  const { output } = await generateText({
    model: languageModel(aiModel.value(), aiApiKey.value()),
    system,
    prompt,
    output: Output.object({ schema: wrappedCardDraftSchema }),
    maxOutputTokens: 3_000,
    providerOptions: {
      openai: { reasoningEffort: "low", store: false },
    },
  });
  return wrappedCard(output, chat);
}

const today = () => new Date().toISOString().slice(0, 10);
const usedToday = (data: DocumentData | undefined) =>
  data?.day === today() ? (data?.count ?? 0) : 0;

/**
 * Take one picture from the subscriber's allowance for today. Returns what
 * they have left, or null when it is used up.
 */
async function takeImage(
  allowanceId: string,
  limit: number,
): Promise<number | null> {
  const ref = db.collection("aiImageUsage").doc(allowanceId);
  return db.runTransaction(async (tx) => {
    const used = usedToday((await tx.get(ref)).data());
    if (used >= limit) return null;
    tx.set(ref, { day: today(), count: used + 1 });
    return limit - used - 1;
  });
}

/** Give a picture back to the allowance when the model drew none. */
async function returnImage(allowanceId: string) {
  const ref = db.collection("aiImageUsage").doc(allowanceId);
  await db
    .runTransaction(async (tx) => {
      const used = usedToday((await tx.get(ref)).data());
      if (used > 0) tx.set(ref, { day: today(), count: used - 1 });
    })
    .catch((error) =>
      logger.warn("Could not return an image to the allowance", {
        error: error?.message,
      }),
    );
}

/** OpenAI's safety system turned the prompt or the picture down. */
const wasRefused = (error: any) =>
  (error instanceof OpenAiImageError && error.code === "moderation_blocked") ||
  /moderation|safety system|content_policy/i.test(String(error?.message));

/**
 * Rough versions sent while the picture is drawn, so the wait shows progress.
 * Each costs a little more output; two is enough to see it take shape.
 */
const PARTIAL_IMAGES = 2;

export const createShareImage = onCall(
  {
    cors: true,
    secrets: [aiApiKey, paypalSecret, ...appCredentialSecrets],
    // An image takes ~10-60 s, by quality.
    timeoutSeconds: 180,
    memory: "512MiB",
    maxInstances: 3,
  },
  async (request, response) => {
    const parsed = requestSchema.safeParse(request.data);
    const wrapped = parsed.success && parsed.data.source === "wrapped";
    // A reading sends its card; a Wrapped story its chat sample, or a card
    // from its roles.
    if (
      !parsed.success ||
      !(parsed.data.card || (wrapped && parsed.data.chat))
    ) {
      throw new HttpsError("invalid-argument", "Malformed image request");
    }
    if (!aiModel.value().startsWith("openai:")) {
      logger.error("Share images need an OpenAI key in AI_API_KEY", {
        model: aiModel.value(),
      });
      throw new HttpsError("unavailable", "image_failed");
    }
    // A reading's picture is Pro's, from the subscriber's allowance. A
    // Wrapped story's is free, counted per visitor (their IP, hashed with
    // the day) and against Wrapped's own daily cap (analyzeChatAi.ts).
    let caller: string;
    let remaining: number;
    let limit: number;
    let giveBack: () => Promise<void>;
    let internal: boolean | undefined;
    let plan: string | undefined;
    if (wrapped) {
      const ip = clientIp(
        request.rawRequest.headers["x-forwarded-for"],
        request.rawRequest.ip,
      );
      const free = await takeFree("wrappedPicture", ip);
      if (free.taken !== "ok") {
        throw new HttpsError(
          "resource-exhausted",
          free.taken === "used" ? "image_daily_limit" : "image_global_limit",
        );
      }
      caller = "wrapped";
      remaining = free.left;
      limit = aiWrappedPicturePerIp.value();
      giveBack = () => returnFree("wrappedPicture", ip);
    } else {
      const resolved = await resolveCaller(parsed.data);
      if (resolved.kind === "preview") {
        throw new HttpsError("permission-denied", "not_subscribed");
      }
      limit = resolved.internal
        ? INTERNAL_DAILY_LIMIT
        : aiImageDailyLimit.value();
      internal = resolved.internal;
      plan = resolved.plan;
      const left = await takeImage(resolved.allowanceId, limit);
      if (left === null) {
        throw new HttpsError("resource-exhausted", "image_daily_limit");
      }
      caller = resolved.kind;
      remaining = left;
      giveBack = () => returnImage(resolved.allowanceId);
    }

    const { language } = parsed.data;
    const style = imageStyle(parsed.data.variant ?? 0);
    const startedAt = Date.now();
    try {
      const card =
        wrapped && parsed.data.chat
          ? await cardFromChat(parsed.data.chat)
          : parsed.data.card!;
      const captioned = writeCaption(card, language);
      const drawingAt = Date.now();
      let partials = 0;
      let firstPartialMs: number | null = null;
      // The rough versions go out as they come, to a page that asked for
      // them (`stream()`); a plain call just gets the finished picture.
      const image = await streamImage(
        {
          apiKey: aiApiKey.value(),
          model: aiImageModel.value(),
          prompt: buildImagePrompt(card, style),
          size: SIZE,
          quality: aiImageQuality.value(),
          partialImages: request.acceptsStreaming ? PARTIAL_IMAGES : 0,
        },
        (partial, index) => {
          partials += 1;
          firstPartialMs ??= Date.now() - drawingAt;
          void response?.sendChunk({ partial, index }).catch(() => {});
        },
      );
      const caption = await captioned;
      logger.info("AI share image done", {
        model: aiImageModel.value(),
        style: style.id,
        caption: caption !== null,
        quality: aiImageQuality.value(),
        caller,
        internal,
        plan,
        source: parsed.data.source ?? "reading",
        // A Wrapped picture: drawn from the chat sample, or the roles alone
        from: parsed.data.chat ? "chat" : "card",
        people: card.people.length,
        durationMs: Date.now() - startedAt,
        bytes: Math.floor((image.b64.length * 3) / 4),
        streamed: request.acceptsStreaming,
        // Rough versions OpenAI sent while drawing, and how soon the first
        // came: at low quality it may finish before sending any.
        partials,
        firstPartialMs,
        drawingMs: Date.now() - drawingAt,
        // What OpenAI bills an image by: tokens in, image tokens out.
        inputTokens: image.inputTokens,
        outputTokens: image.outputTokens,
      });
      return {
        image: image.b64,
        mediaType: "image/jpeg",
        caption,
        style: style.id,
        remaining,
        limit,
      };
    } catch (error: any) {
      await giveBack();
      const refused = wasRefused(error);
      logger.error("AI share image failed", {
        model: aiImageModel.value(),
        refused,
        error: error?.message,
      });
      throw new HttpsError(
        refused ? "failed-precondition" : "internal",
        refused ? "image_refused" : "image_failed",
      );
    }
  },
);
