import { HttpsError, onCall } from "firebase-functions/https";
import * as logger from "firebase-functions/logger";
import { generateText, Output } from "ai";
import { z } from "zod";
import { paypalSecret } from "../paypal/verifyPaypalSubscription";
import {
  aiApiKey,
  aiModel,
  credentialFields,
  dailyLimit,
  languageModel,
  returnAllowance,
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
 * Wrapped's 11 AI cards (utils/wrapped/aiCards.ts), written in one run, for
 * Pro and Ultra out of their daily analyses. Nobody else: there is no free
 * run.
 */

const requestSchema = z.object({
  ...credentialFields,
  chat: slidesChatSchema,
  language: z.enum(Object.keys(AI_LANGUAGES) as [keyof typeof AI_LANGUAGES]),
});

export const createWrappedSlides = onCall(
  {
    cors: true,
    secrets: [aiApiKey, paypalSecret, ...appCredentialSecrets],
    timeoutSeconds: 180,
    maxInstances: 3,
  },
  async (request) => {
    const parsed = requestSchema.safeParse(request.data);
    if (!parsed.success) {
      throw new HttpsError("invalid-argument", "Malformed slides request");
    }
    const { chat, language } = parsed.data;
    const caller = await resolveCaller(parsed.data);
    if (caller.kind === "preview") {
      throw new HttpsError("permission-denied", "not_subscribed");
    }
    await spendAllowance(caller.allowanceId, dailyLimit(caller), "report");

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
        maxOutputTokens: 12_000,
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
        plan: caller.plan,
        durationMs: Date.now() - startedAt,
        inputTokens: usage.inputTokens,
        outputTokens: usage.outputTokens,
        people: chat.people.length,
        // Cards the run left empty, so a weak spot shows up here.
        empty: Object.entries(slides)
          .filter(([, card]) => !card || (Array.isArray(card) && !card.length))
          .map(([name]) => name),
      });
      return { slides };
    } catch (error: any) {
      await returnAllowance(caller.allowanceId, "report");
      logger.error("AI Wrapped slides failed", {
        model: aiModel.value(),
        plan: caller.plan,
        error: error?.message,
      });
      throw new HttpsError("internal", "analysis_failed");
    }
  },
);
