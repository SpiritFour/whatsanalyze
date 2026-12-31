import { HttpsError, onCall } from "firebase-functions/https";
import { z } from "zod";
import { db } from "../firebase";
import { appEntitlementSecret } from "../ai/credentials";
import { opaqueId } from "../app/entitlement";
import { emailSchema, HOUR_MS, ipOf, today, withinLimits } from "../app/unlock";
import { grantRef, inviteCode, redeem, trialId } from "./access";

const login = { email: emailSchema, subscriptionId: trialId };
const rating = z.number().int().min(1).max(5);
const schema = z.discriminatedUnion("action", [
  z.strictObject({ action: z.literal("redeem"), ...login, code: inviteCode }),
  z.strictObject({ action: z.literal("status"), ...login }),
  z.strictObject({
    action: z.literal("feedback"),
    ...login,
    useful: rating,
    easy: rating,
    comment: z.string().max(1000).trim(),
  }),
]);

export async function handleTrial(input: unknown) {
  const parsed = schema.safeParse(input);
  if (!parsed.success)
    throw new HttpsError("invalid-argument", "invalid_trial_request");
  const request = parsed.data;
  const { email, subscriptionId } = request;
  if (request.action === "redeem") {
    return redeem(email, request.code, subscriptionId);
  }
  const grant = grantRef(email, subscriptionId);
  return db.runTransaction(async (tx) => {
    const data = (await tx.get(grant)).data();
    const now = Date.now();
    if (!data || !(data.feedbackUntil > now)) return null;
    let sent = !!data.sent;
    if (request.action === "feedback" && !sent) {
      const { useful, easy, comment } = request;
      tx.create(db.collection("trialFeedback").doc(), {
        useful,
        easy,
        comment,
        receivedAt: new Date(now),
        expireAt: new Date(now + 90 * 86400000),
      });
      tx.update(grant, { sent: true });
      sent = true;
    }
    return {
      expiresAt: data.expiresAt,
      feedbackUntil: data.feedbackUntil,
      sent,
    };
  });
}

export const webTrial = onCall(
  { cors: true, secrets: [appEntitlementSecret] },
  async (request) => {
    const allowed = await withinLimits([
      {
        name: "WEB_TRIAL_PER_IP",
        id: opaqueId(
          appEntitlementSecret.value(),
          "trial-ip",
          today(),
          ipOf(request),
        ),
        limit: 60,
        windowMs: HOUR_MS,
      },
    ]);
    if (!allowed)
      throw new HttpsError("resource-exhausted", "too_many_requests");
    return { trial: await handleTrial(request.data) };
  },
);
