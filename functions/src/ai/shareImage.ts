import { createHash } from "node:crypto";
import { HttpsError, onCall } from "firebase-functions/https";
import { defineInt, defineString } from "firebase-functions/params";
import * as logger from "firebase-functions/logger";
import { generateText, Output } from "ai";
import { z } from "zod";
import type { DocumentData } from "firebase-admin/firestore";
import { db } from "../firebase";
import { paypalSecret } from "../paypal/verifyPaypalSubscription";
import { appCredentialSecrets, resolveCaller } from "./credentials";
import {
  aiApiKey,
  aiModel,
  credentialFields,
  languageModel,
} from "./analyzeChatAi";
import { AI_LANGUAGES } from "./insights";
import { clientIp } from "./preview";
import { OpenAiImageError, streamImage } from "./openaiImageStream";
import {
  buildCaptionPrompt,
  buildImagePrompt,
  captionLine,
  captionSchema,
  imageCardSchema,
  imageStyle,
  type ImageCard,
} from "./shareImagePrompt";

/**
 * The picture a Pro subscriber can make of their AI reading, to share it:
 * an illustrated scene of the chat's cast, drawn by OpenAI's image model.
 * The browser puts the caption on it and shares it with the reading's link.
 *
 * Pro only. The browser sends a few lines of the reading in placeholders
 * (shareImagePrompt.ts), never the chat. The picture comes back to the
 * browser and nothing here keeps it.
 *
 * It runs on OpenAI, through the same key as the text analysis
 * (AI_API_KEY), so it only works while AI_MODEL is an OpenAI model. An image
 * costs far more than a reading, so it has its own, smaller daily allowance
 * and its own overall cap, apart from the readings'.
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
/** Wrapped pictures per free visitor (by IP) per UTC day. */
const aiImageFreeDailyLimit = defineInt("AI_IMAGE_FREE_DAILY_LIMIT", {
  default: 1,
});
/** Pictures per UTC day across everyone: the circuit breaker. */
const aiImageGlobalDailyLimit = defineInt("AI_IMAGE_GLOBAL_DAILY_LIMIT", {
  default: 100,
});

/** Portrait, for stories and a phone's share sheet. */
const SIZE = "1024x1536" as const;

const requestSchema = z.object({
  ...credentialFields,
  card: imageCardSchema,
  language: z.enum(Object.keys(AI_LANGUAGES) as [keyof typeof AI_LANGUAGES]),
  /** Which picture of this reading it is: picks the style (shareImagePrompt.ts). */
  variant: z.number().int().min(0).max(100).nullish(),
  /** A Wrapped story's picture: free for everyone, limited per visitor. */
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

const today = () => new Date().toISOString().slice(0, 10);
const usedToday = (data: DocumentData | undefined) =>
  data?.day === today() ? (data?.count ?? 0) : 0;

/**
 * Take one picture from the subscriber's and everyone's allowance for today.
 * Returns what the subscriber has left, null when theirs is used up, or
 * "global" when the overall cap is reached.
 */
async function takeImage(
  allowanceId: string,
  limit: number,
): Promise<number | null | "global"> {
  const ref = db.collection("aiImageUsage").doc(allowanceId);
  const globalRef = db.collection("aiUsageGlobal").doc("image");
  return db.runTransaction(async (tx) => {
    const [mine, all] = await Promise.all([tx.get(ref), tx.get(globalRef)]);
    const used = usedToday(mine.data());
    const usedByAll = usedToday(all.data());
    if (used >= limit) return null;
    if (usedByAll >= aiImageGlobalDailyLimit.value()) return "global";
    tx.set(ref, { day: today(), count: used + 1 });
    tx.set(globalRef, { day: today(), count: usedByAll + 1 });
    if (usedByAll + 1 === Math.ceil(aiImageGlobalDailyLimit.value() * 0.8)) {
      logger.warn("AI cap nearly reached", {
        cap: "AI_IMAGE_GLOBAL_DAILY_LIMIT",
        count: usedByAll + 1,
        limit: aiImageGlobalDailyLimit.value(),
      });
    }
    return limit - used - 1;
  });
}

/** Give a picture back to the allowance when the model drew none. */
async function returnImage(allowanceId: string) {
  const ref = db.collection("aiImageUsage").doc(allowanceId);
  const globalRef = db.collection("aiUsageGlobal").doc("image");
  await db
    .runTransaction(async (tx) => {
      const [mine, all] = await Promise.all([tx.get(ref), tx.get(globalRef)]);
      const used = usedToday(mine.data());
      const usedByAll = usedToday(all.data());
      if (used > 0) tx.set(ref, { day: today(), count: used - 1 });
      if (usedByAll > 0)
        tx.set(globalRef, { day: today(), count: usedByAll - 1 });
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
    if (!parsed.success) {
      throw new HttpsError("invalid-argument", "Malformed image request");
    }
    const resolved = await resolveCaller(parsed.data);
    const wrapped = parsed.data.source === "wrapped";
    if (resolved.kind === "preview" && !wrapped) {
      throw new HttpsError("permission-denied", "not_subscribed");
    }
    // A free Wrapped picture counts per visitor: their IP, hashed with the
    // day, so nothing stored can be tied back to an address.
    const caller =
      resolved.kind === "preview"
        ? {
            kind: "free" as const,
            allowanceId: `free_${createHash("sha256")
              .update(
                `${today()}:${clientIp(
                  request.rawRequest.headers["x-forwarded-for"],
                  request.rawRequest.ip,
                )}`,
              )
              .digest("hex")}`,
          }
        : resolved;
    const limit =
      caller.kind === "free"
        ? aiImageFreeDailyLimit.value()
        : aiImageDailyLimit.value();
    if (!aiModel.value().startsWith("openai:")) {
      logger.error("Share images need an OpenAI key in AI_API_KEY", {
        model: aiModel.value(),
      });
      throw new HttpsError("unavailable", "image_failed");
    }

    const remaining = await takeImage(caller.allowanceId, limit);
    if (remaining === null) {
      throw new HttpsError("resource-exhausted", "image_daily_limit");
    }
    if (remaining === "global") {
      logger.error("Global AI image daily limit reached", {
        limit: aiImageGlobalDailyLimit.value(),
      });
      throw new HttpsError("unavailable", "image_failed");
    }

    const { card, language } = parsed.data;
    const style = imageStyle(parsed.data.variant ?? 0);
    const startedAt = Date.now();
    try {
      const captioned = writeCaption(card, language);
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
          void response?.sendChunk({ partial, index }).catch(() => {});
        },
      );
      const caption = await captioned;
      logger.info("AI share image done", {
        model: aiImageModel.value(),
        style: style.id,
        caption: caption !== null,
        quality: aiImageQuality.value(),
        caller: caller.kind,
        source: parsed.data.source ?? "reading",
        people: card.people.length,
        durationMs: Date.now() - startedAt,
        bytes: Math.floor((image.b64.length * 3) / 4),
        streamed: request.acceptsStreaming,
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
      await returnImage(caller.allowanceId);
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
