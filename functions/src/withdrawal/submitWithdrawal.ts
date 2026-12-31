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
  today,
  withinLimits,
} from "../app/unlock";
import { SUPPORT } from "../mailMessages";
import {
  PURCHASES,
  WITHDRAWAL_LANGUAGES,
  withdrawalExpiry,
  withdrawalNotice,
  withdrawalReceipt,
  type Withdrawal,
} from "./withdrawalMail";

/**
 * "Withdraw from contract" (/withdrawal): keeps the declaration with the time
 * it arrived, mails the customer a receipt and tells the team. It cancels and
 * refunds nothing: someone checks the purchase first.
 *
 * It never says whether the address belongs to a customer, and it can't be
 * used to send strangers links: names and references with a web address in
 * them are refused, and the mails are limited per IP, per address and a day.
 */

const perIp = defineInt("WITHDRAWALS_PER_IP", { default: 10 });
const perEmail = defineInt("WITHDRAWALS_PER_EMAIL", { default: 5 });
const daily = defineInt("WITHDRAWALS_DAILY_LIMIT", { default: 300 });

const LINK = /:\/\/|www\.|[<>]/i;
/** One line of text without a web address in it. Cancellations use it too. */
export const line = (max: number) =>
  z
    .string()
    .transform((value) => value.replace(/\s+/g, " ").trim())
    .pipe(
      z
        .string()
        .max(max)
        .refine((value) => !LINK.test(value)),
    );

const requestSchema = z.object({
  name: line(120).pipe(z.string().min(1)),
  email: emailSchema,
  purchase: z.enum(PURCHASES),
  // Firebase's callable SDK sends an omitted field as null.
  reference: line(120)
    .nullish()
    .transform((value) => value ?? ""),
  locale: z
    .string()
    .nullish()
    .transform(
      (value) => WITHDRAWAL_LANGUAGES.find((l) => l === value) ?? "en",
    ),
});

export const submitWithdrawal = onCall(
  { cors: true, secrets: [appEntitlementSecret] },
  async (request) => {
    const receivedAt = new Date();
    const parsed = requestSchema.safeParse(request.data);
    if (!parsed.success) {
      const field = String(parsed.error.issues[0]?.path[0] ?? "request");
      throw new HttpsError("invalid-argument", `invalid_${field}`);
    }
    const withdrawal: Withdrawal = { ...parsed.data, receivedAt };
    const secret = appEntitlementSecret.value();
    const day = today();

    const allowed = await withinLimits([
      {
        name: "WITHDRAWALS_PER_IP",
        id: opaqueId(secret, "withdrawal-ip", day, ipOf(request)),
        limit: perIp.value(),
        windowMs: DAY_MS,
      },
      {
        name: "WITHDRAWALS_PER_EMAIL",
        id: opaqueId(
          secret,
          "withdrawal-email",
          normalizeEmail(withdrawal.email),
        ),
        limit: perEmail.value(),
        windowMs: HOUR_MS,
      },
      {
        name: "WITHDRAWALS_DAILY_LIMIT",
        id: `withdrawals-all-${day}`,
        limit: daily.value(),
        windowMs: DAY_MS,
      },
    ]);
    // The page then gives our email address: it must never look sent.
    if (!allowed) {
      throw new HttpsError("resource-exhausted", "too_many_requests");
    }

    // All three or none: no receipt for a withdrawal nobody was told about.
    const batch = db.batch();
    const ref = db.collection("withdrawals").doc();
    batch.create(ref, {
      ...withdrawal,
      expireAt: withdrawalExpiry(receivedAt),
    });
    batch.create(db.collection("mail").doc(`withdrawal_${ref.id}`), {
      withdrawal: ref.id, // deleted with it (retention.ts)
      to: withdrawal.email,
      message: withdrawalReceipt(withdrawal),
    });
    batch.create(db.collection("mail").doc(`withdrawal_${ref.id}_team`), {
      withdrawal: ref.id,
      to: SUPPORT,
      replyTo: withdrawal.email,
      message: withdrawalNotice(withdrawal),
    });
    await batch.commit();
    logger.info("Withdrawal received", {
      id: ref.id,
      purchase: withdrawal.purchase,
    });

    return { receivedAt: receivedAt.toISOString() };
  },
);
