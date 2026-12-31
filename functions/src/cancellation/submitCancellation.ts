import { HttpsError, onCall } from "firebase-functions/https";
import { defineInt } from "firebase-functions/params";
import * as logger from "firebase-functions/logger";
import type Stripe from "stripe";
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
import { getStripe, stripeSecretKey } from "../stripe/common";
import {
  findSubscription,
  lookupActiveSubscriptionByEmail,
} from "../stripe/verifySubscription";
import { endWithPeriod } from "../stripe/yearThenMonthly";
import { line } from "../withdrawal/submitWithdrawal";
import { withdrawalExpiry } from "../withdrawal/withdrawalMail";
import {
  CANCELLATION_LANGUAGES,
  CONTRACTS,
  KINDS,
  berlinDay,
  cancellationNotice,
  cancellationReceipt,
  type Cancellation,
  type Ending,
} from "./cancellationMail";

/**
 * "Cancel contracts here" (/cancel), without a login: keeps the declaration
 * with the time it arrived, mails the customer a confirmation and, when email
 * and subscription ID name one active subscription, ends that with the paid
 * period. Everything else goes to the team, and nothing changes in Stripe.
 *
 * The answer is the same either way, so the page can't tell anyone whether an
 * address has a subscription. Only the mail to that address says more.
 */

const perIp = defineInt("CANCELLATIONS_PER_IP", { default: 10 });
const perEmail = defineInt("CANCELLATIONS_PER_EMAIL", { default: 5 });
const daily = defineInt("CANCELLATIONS_DAILY_LIMIT", { default: 300 });

/** Firebase's callable SDK sends an omitted field as null. */
const optional = <T extends z.ZodType<string>>(schema: T) =>
  z.preprocess((value) => value ?? "", schema);

const requestSchema = z
  .object({
    kind: z.enum(KINDS),
    // Links are fine here: "your page … doesn't work" is a reason.
    reason: optional(z.string().trim().max(1000)),
    name: line(120).pipe(z.string().min(1)),
    email: emailSchema,
    contract: z.enum(CONTRACTS),
    reference: optional(line(120)),
    endDate: optional(z.union([z.literal(""), z.iso.date()])),
    locale: optional(z.string()).transform(
      (value) => CANCELLATION_LANGUAGES.find((l) => l === value) ?? "en",
    ),
  })
  .refine(({ kind, reason }) => kind === "ordinary" || reason, {
    path: ["reason"],
  })
  // Nobody has to give a reason to cancel, so none is kept.
  .transform((c) => (c.kind === "ordinary" ? { ...c, reason: "" } : c));

/** When a subscription that doesn't renew is over. */
const endOf = ({ cancel_at, items }: Stripe.Subscription) =>
  new Date(
    (cancel_at ??
      Math.max(...items.data.map((item) => item.current_period_end))) * 1000,
  );

/** Ends the subscription with its paid period, if it is clear which and when. */
async function endInStripe(c: Cancellation): Promise<Ending> {
  if (!c.reference) return { why: "no subscription ID was given" };
  const ours = await findSubscription(c.email, c.reference);
  if (!ours) return { why: "ID and email don't name one of our subscriptions" };
  if ((ours.plan === "ultra" ? "ultra" : "pro") !== c.contract)
    return { why: "the ID belongs to the other plan" };

  const stripe = getStripe();
  const subscription = await stripe.subscriptions.retrieve(
    c.reference,
    {},
    { timeout: 10_000, maxNetworkRetries: 1 },
  );
  if (subscription.status !== "active")
    return { why: `the subscription is "${subscription.status}"` };
  const endsAt = endOf(subscription);
  if (c.endDate > berlinDay(endsAt))
    return { why: "it should go on beyond the period already paid for" };
  if (subscription.cancel_at_period_end || subscription.cancel_at)
    return { endsAt };
  return { endsAt: endOf(await endWithPeriod(stripe, subscription)) };
}

export const submitCancellation = onCall(
  { cors: true, secrets: [appEntitlementSecret, stripeSecretKey] },
  async (request) => {
    const receivedAt = new Date();
    const parsed = requestSchema.safeParse(request.data);
    if (!parsed.success) {
      const field = String(parsed.error.issues[0]?.path[0] ?? "request");
      throw new HttpsError("invalid-argument", `invalid_${field}`);
    }
    const cancellation: Cancellation = { ...parsed.data, receivedAt };
    const { email, kind, contract } = cancellation;
    const secret = appEntitlementSecret.value();
    const day = today();

    const allowed = await withinLimits([
      {
        name: "CANCELLATIONS_PER_IP",
        id: opaqueId(secret, "cancellation-ip", day, ipOf(request)),
        limit: perIp.value(),
        windowMs: DAY_MS,
      },
      {
        name: "CANCELLATIONS_PER_EMAIL",
        id: opaqueId(secret, "cancellation-email", normalizeEmail(email)),
        limit: perEmail.value(),
        windowMs: HOUR_MS,
      },
      {
        name: "CANCELLATIONS_DAILY_LIMIT",
        id: `cancellations-all-${day}`,
        limit: daily.value(),
        windowMs: DAY_MS,
      },
    ]);
    // The page then gives our email address: it must never look sent.
    if (!allowed) {
      throw new HttpsError("resource-exhausted", "too_many_requests");
    }

    // Before anything is stored: should the rest fail, the page says so, and
    // sending it again finds the subscription ending already. Tried twice, as
    // Stripe refuses to release a yearly plan's schedule a second time.
    const ending = await endInStripe(cancellation)
      .catch(() => endInStripe(cancellation))
      .catch((error): Ending => {
        logger.error("Could not end a cancelled subscription", {
          error: error.code ?? error.message,
        });
        return { why: "Stripe refused or didn't answer" };
      });

    const batch = db.batch();
    const ref = db.collection("cancellations").doc();
    batch.create(ref, {
      ...cancellation,
      endsAt: ending.endsAt ?? null,
      expireAt: withdrawalExpiry(receivedAt),
    });
    batch.create(db.collection("mail").doc(`cancellation_${ref.id}`), {
      cancellation: ref.id, // deleted with it (withdrawal/retention.ts)
      to: email,
      message: cancellationReceipt(cancellation, ending.endsAt),
    });
    // Nothing left to do for the team when Stripe has it and nobody has to
    // look at a reason.
    if (!ending.endsAt || kind === "good_cause") {
      const found = ending.endsAt
        ? null
        : await lookupActiveSubscriptionByEmail(email);
      batch.create(db.collection("mail").doc(`cancellation_${ref.id}_team`), {
        cancellation: ref.id,
        to: SUPPORT,
        replyTo: email,
        message: cancellationNotice(cancellation, ending, found),
      });
    }
    await batch.commit();
    logger.info("Cancellation received", {
      id: ref.id,
      contract,
      kind,
      byHand: ending.why ?? false,
    });

    return { receivedAt: receivedAt.toISOString() };
  },
);
