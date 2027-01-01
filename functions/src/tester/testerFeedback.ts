import { HttpsError, onCall } from "firebase-functions/https";
import { z } from "zod";
import { normalizeEmail } from "../app/entitlement";
import { DAY_MS, emailSchema } from "../app/unlock";
import { db } from "../firebase";
import { lookupSubscription } from "../stripe/verifySubscription";

const rating = z.number().int().min(1).max(5);
const answersSchema = z.strictObject({
  useful: rating,
  easy: rating,
  realChat: z.boolean(),
  whyNoChat: z.string().trim().max(500),
  wouldPay: z.boolean(),
  comment: z.string().trim().max(1000),
});
const requestSchema = z.strictObject({
  email: emailSchema,
  subscriptionId: z.string().min(1).max(120),
  // Firebase's callable SDK sends an omitted field as null.
  answers: answersSchema.nullish(),
});

/**
 * Where a tester login stands, and its one answer to the feedback form. Null
 * for everybody else: only a `subscriptions` document we marked by hand with
 * `tester: true` counts. Stripe's documents never have the field.
 */
export async function handleTesterFeedback(input: unknown) {
  const parsed = requestSchema.safeParse(input);
  if (!parsed.success)
    throw new HttpsError("invalid-argument", "invalid_feedback");
  const { email, subscriptionId, answers } = parsed.data;

  // A login can run from its first use, and this may be it.
  await lookupSubscription(email, subscriptionId);

  const login = db
    .collection("subscriptions")
    .where("subscriptionId", "==", subscriptionId)
    .limit(1);
  return db.runTransaction(async (tx) => {
    const doc = (await tx.get(login)).docs[0];
    const data = doc?.data();
    if (
      data?.tester !== true ||
      typeof data.email !== "string" ||
      normalizeEmail(data.email) !== normalizeEmail(email)
    )
      return null;
    const now = Date.now();
    const expiresAt: number | undefined = data.expiresAt?.toMillis?.();
    if (!expiresAt) return null;
    const feedbackUntil = expiresAt + 7 * DAY_MS;
    if (feedbackUntil <= now) return null;

    if (answers && !data.feedbackSent) {
      // Nothing in here says which login it came from.
      tx.create(db.collection("testerFeedback").doc(), {
        ...answers,
        whyNoChat: answers.realChat ? "" : answers.whyNoChat,
        receivedAt: new Date(now),
        // Deleted then by deleteExpiredWithdrawals.
        expireAt: new Date(now + 90 * DAY_MS),
      });
      tx.update(doc.ref, { feedbackSent: true });
    }
    return { expiresAt, feedbackUntil, sent: !!(answers || data.feedbackSent) };
  });
}

export const testerFeedback = onCall({ cors: true }, async (request) => ({
  tester: await handleTesterFeedback(request.data),
}));
