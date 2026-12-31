import { HttpsError, onCall } from "firebase-functions/https";
import { defineInt } from "firebase-functions/params";
import * as logger from "firebase-functions/logger";
import { z } from "zod";
import { db } from "../firebase";
import { appEntitlementSecret } from "../ai/credentials";
import { normalizeEmail, opaqueId } from "../app/entitlement";
import {
  DAY_MS,
  HOUR_MS,
  emailSchema,
  ipOf,
  sleep,
  today,
  withinLimits,
} from "../app/unlock";
import { buildSubscriptionLoginUrl } from "../mail";
import { subscriptionIdMessage } from "../mailMessages";
import { lookupActiveSubscriptionByEmail } from "./verifySubscription";

/**
 * "Forgot your subscription ID?" on /subscribe: mails the ID and the login
 * link to the address, if it has a paid-up Stripe subscription (any payment
 * method: the webhook mirrors them all). Answers the same either way, after
 * the same wait, so it can't tell who is a customer. Legacy PayPal IDs are
 * not found here: they live only in PayPal.
 */

const mailsPerIp = defineInt("RESEND_SUB_ID_PER_IP", { default: 10 });
const mailsPerEmail = defineInt("RESEND_SUB_ID_PER_EMAIL", { default: 3 });

const MIN_REQUEST_MS = 1_500;

export const resendSubscriptionId = onCall(
  { cors: true, secrets: [appEntitlementSecret] },
  async (request) => {
    const startedAt = Date.now();
    const parsed = z.object({ email: emailSchema }).safeParse(request.data);
    if (!parsed.success) {
      throw new HttpsError("invalid-argument", "invalid_email");
    }
    const secret = appEntitlementSecret.value();
    const emailId = opaqueId(
      secret,
      "email",
      normalizeEmail(parsed.data.email),
    );

    const allowed = await withinLimits([
      {
        name: "RESEND_SUB_ID_PER_IP",
        id: opaqueId(secret, "resend-ip", today(), ipOf(request)),
        limit: mailsPerIp.value(),
        windowMs: DAY_MS,
      },
      {
        name: "RESEND_SUB_ID_PER_EMAIL",
        id: opaqueId(secret, "resend-email", emailId),
        limit: mailsPerEmail.value(),
        windowMs: HOUR_MS,
      },
    ]);

    if (allowed) {
      try {
        const active = await lookupActiveSubscriptionByEmail(parsed.data.email);
        if (active) {
          await db.collection("mail").add({
            to: parsed.data.email,
            message: subscriptionIdMessage({
              plan: active.plan,
              loginUrl: buildSubscriptionLoginUrl(active),
              subscriptionId: active.subscriptionId,
            }),
          });
          logger.info("✉️ Subscription ID mail queued", {
            id: emailId.slice(0, 10),
          });
        } else {
          logger.info("Subscription ID asked for without a subscription", {
            id: emailId.slice(0, 10),
          });
        }
      } catch (error: any) {
        // Said nowhere but the logs: the answer must stay the same.
        logger.error("Subscription ID request failed", {
          error: error.message,
        });
      }
    }

    await sleep(Math.max(0, MIN_REQUEST_MS - (Date.now() - startedAt)));
    if (!allowed)
      throw new HttpsError("resource-exhausted", "too_many_requests");
    return { sent: true };
  },
);
