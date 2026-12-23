import { HttpsError, onCall } from "firebase-functions/https";
import * as logger from "firebase-functions/logger";
import { generateText, Output } from "ai";
import { z } from "zod";
import { db } from "../firebase";
import { paypalSecret } from "../paypal/verifyPaypalSubscription";
import { getStripe, stripeSecretKey, wrappedPriceId } from "../stripe/common";
import { wrappedPurchaseProblem } from "../stripe/wrappedPurchase";
import {
  aiApiKey,
  aiModel,
  credentialFields,
  dailyLimit,
  languageModel,
  optional,
  spendAllowance,
} from "./analyzeChatAi";
import { appCredentialSecrets, resolveCaller } from "./credentials";
import { AI_LANGUAGES } from "./insights";
import {
  buildSlidesPrompt,
  slidesChatSchema,
  slidesDraftSchema,
  tidySlides,
} from "./wrappedSlidesPrompt";

/**
 * Wrapped's AI slides (an award for everyone, the year in chapters, the
 * running joke and a forecast), for Pro and Ultra out of their daily
 * analyses, or for a one-time purchase of them (WRAPPED_PRICE_ID). Nobody
 * else: there is no free run.
 */

/**
 * Runs one purchase pays for: the first, and a few more for a lost tab, the
 * same chat uploaded again or another language.
 */
const RUNS_PER_PURCHASE = 3;

const requestSchema = z.object({
  ...credentialFields,
  /** The Checkout Session that bought the slides, instead of a login. */
  purchase: optional(z.string().regex(/^cs_[A-Za-z0-9_]{8,200}$/)),
  chat: slidesChatSchema,
  language: z.enum(Object.keys(AI_LANGUAGES) as [keyof typeof AI_LANGUAGES]),
});

const purchaseRef = (sessionId: string) =>
  db.collection("aiWrappedPurchases").doc(sessionId);

/** Checks the purchase with Stripe and takes one of its runs. */
async function takePurchase(sessionId: string) {
  let session;
  try {
    session = await getStripe().checkout.sessions.retrieve(sessionId, {
      expand: ["line_items", "payment_intent.latest_charge"],
    });
  } catch (error: any) {
    // An unknown id is the caller's; anything else is worth another try.
    if (error?.code === "resource_missing") {
      throw new HttpsError("permission-denied", "purchase_invalid");
    }
    logger.error("Wrapped purchase lookup failed", { error: error?.message });
    throw new HttpsError("unavailable", "analysis_failed");
  }
  const problem = wrappedPurchaseProblem(session, wrappedPriceId.value());
  if (problem) {
    logger.warn("Wrapped purchase refused", { problem });
    throw new HttpsError("permission-denied", "purchase_invalid");
  }
  const ref = purchaseRef(sessionId);
  const taken = await db.runTransaction(async (tx) => {
    const runs = (await tx.get(ref)).data()?.runs ?? 0;
    if (runs >= RUNS_PER_PURCHASE) return false;
    tx.set(ref, { runs: runs + 1, lastRunAt: new Date() });
    return true;
  });
  if (!taken) throw new HttpsError("resource-exhausted", "purchase_used");
}

/** A failed run isn't counted against what the buyer paid for. */
async function returnPurchase(sessionId: string) {
  const ref = purchaseRef(sessionId);
  await db
    .runTransaction(async (tx) => {
      const runs = (await tx.get(ref)).data()?.runs ?? 0;
      if (runs > 0) tx.set(ref, { runs: runs - 1 }, { merge: true });
    })
    .catch((error) =>
      logger.warn("Could not return a Wrapped run", { error: error?.message }),
    );
}

export const createWrappedSlides = onCall(
  {
    cors: true,
    secrets: [aiApiKey, stripeSecretKey, paypalSecret, ...appCredentialSecrets],
    timeoutSeconds: 180,
    maxInstances: 3,
  },
  async (request) => {
    const parsed = requestSchema.safeParse(request.data);
    if (!parsed.success) {
      throw new HttpsError("invalid-argument", "Malformed slides request");
    }
    const { chat, language, purchase } = parsed.data;
    let caller: string = "purchase";
    if (purchase) {
      await takePurchase(purchase);
    } else {
      const resolved = await resolveCaller(parsed.data);
      if (resolved.kind === "preview") {
        throw new HttpsError("permission-denied", "not_subscribed");
      }
      caller = resolved.plan;
      await spendAllowance(
        resolved.allowanceId,
        dailyLimit(resolved),
        "report",
      );
    }

    const startedAt = Date.now();
    try {
      const { system, prompt } = buildSlidesPrompt(
        chat,
        AI_LANGUAGES[language],
      );
      const { output, usage } = await generateText({
        model: languageModel(aiModel.value(), aiApiKey.value()),
        system,
        prompt,
        output: Output.object({ schema: slidesDraftSchema }),
        maxOutputTokens: 6_000,
        providerOptions: {
          openai: { reasoningEffort: "low", store: false },
          anthropic: { effort: "low" },
        },
      });
      const slides = tidySlides(output, chat);
      if (!slides) throw new Error("empty_slides");
      // Counts only, never a word of the chat or the slides.
      logger.info("AI Wrapped slides done", {
        model: aiModel.value(),
        caller,
        durationMs: Date.now() - startedAt,
        inputTokens: usage.inputTokens,
        outputTokens: usage.outputTokens,
        awards: slides.awards.length,
        chapters: slides.chapters.length,
      });
      return { slides };
    } catch (error: any) {
      if (purchase) await returnPurchase(purchase);
      logger.error("AI Wrapped slides failed", {
        model: aiModel.value(),
        caller,
        error: error?.message,
      });
      throw new HttpsError("internal", "analysis_failed");
    }
  },
);
