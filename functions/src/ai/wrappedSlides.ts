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
 * analyses. Nobody else: there is no free run.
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
        plan: caller.plan,
        durationMs: Date.now() - startedAt,
        inputTokens: usage.inputTokens,
        outputTokens: usage.outputTokens,
        awards: slides.awards.length,
        chapters: slides.chapters.length,
      });
      return { slides };
    } catch (error: any) {
      logger.error("AI Wrapped slides failed", {
        model: aiModel.value(),
        plan: caller.plan,
        error: error?.message,
      });
      throw new HttpsError("internal", "analysis_failed");
    }
  },
);
