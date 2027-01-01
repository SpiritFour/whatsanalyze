import { HttpsError, onCall } from "firebase-functions/https";
import { defineInt } from "firebase-functions/params";
import * as logger from "firebase-functions/logger";
import type Stripe from "stripe";
import { z } from "zod";
import { db } from "../firebase";
import { appEntitlementSecret } from "../ai/credentials";
import { codesMatch, normalizeEmail, opaqueId } from "../app/entitlement";
import { emailBaseUrl } from "../mail";
import {
  DAY_MS,
  HOUR_MS,
  emailSchema,
  ipOf,
  sleep,
  today,
  withinLimits,
} from "../app/unlock";
import { SUPPORT } from "../mailMessages";
import {
  cancelPaypalSubscription,
  findPaypalSubscription,
  paypalPaidUntil,
  paypalSecret,
} from "../paypal/verifyPaypalSubscription";
import { getStripe, stripeSecretKey } from "../stripe/common";
import {
  findSubscription,
  lookupActiveSubscriptionByEmail,
  subscriptionsByEmail,
} from "../stripe/verifySubscription";
import { endWithPeriod } from "../stripe/yearThenMonthly";
import { line } from "../withdrawal/submitWithdrawal";
import { withdrawalExpiry } from "../withdrawal/withdrawalMail";
import {
  CANCELLATION_LANGUAGES,
  CONTRACTS,
  KINDS,
  asksForId,
  berlinDay,
  cancellationNotice,
  cancellationReceipt,
  providerOf,
  type Cancellation,
  type Ending,
} from "./cancellationMail";

/**
 * "Cancel contracts here" (/cancel), without a login: keeps the declaration
 * with the time it arrived, mails the customer a confirmation and, when email
 * and subscription ID name one active subscription at Stripe or PayPal, ends
 * that with the paid period. Without an ID, but with one subscription that
 * fits, the mail has a link, and nothing ends unless the customer confirms
 * there (confirmCancellation). Otherwise it asks for the ID and promises no
 * end. In both cases, as in every other, the team is told, and nothing changes
 * at Stripe or PayPal.
 *
 * The answer is the same either way, after the same wait, so the page can't
 * tell anyone whether an address has a subscription. Only the mail to that
 * address says more.
 */

const perIp = defineInt("CANCELLATIONS_PER_IP", { default: 10 });
const perEmail = defineInt("CANCELLATIONS_PER_EMAIL", { default: 5 });
const daily = defineInt("CANCELLATIONS_DAILY_LIMIT", { default: 300 });

const MIN_REQUEST_MS = 2_000;
/** How long the link in the mail works, at most. */
const LINK_LIFETIME_MS = 7 * DAY_MS;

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

/** Ends what was cancelled, if it is clear which subscription that is. */
async function endContract(c: Cancellation): Promise<Ending> {
  if (!c.reference) return findByEmail(c);
  if (providerOf(c) === "PayPal") return endInPaypal(c);
  const ours = await findSubscription(c.email, c.reference);
  if (!ours)
    return {
      why: "ID and email don't name one of our subscriptions",
      ask: true,
    };
  if ((ours.plan === "ultra" ? "ultra" : "pro") !== c.contract)
    return { why: "the ID belongs to the other plan", proven: true };
  return endWithPaidPeriod(c, c.reference);
}

/** The same for a subscription from before Stripe. */
async function endInPaypal(c: Cancellation): Promise<Ending> {
  const ours = await findPaypalSubscription(c.email, c.reference);
  if (!ours)
    return {
      why: "ID and email don't name one of our subscriptions",
      ask: true,
    };
  const proven = true;
  // Ultra was never sold through PayPal.
  if (c.contract !== "pro")
    return { why: "the ID belongs to the other plan", proven };
  const endsAt = await paypalPaidUntil(ours);
  if (!endsAt)
    return {
      why: `the subscription is "${ours.status}", and we don't know until when it is paid`,
      proven,
    };
  if (c.endDate > berlinDay(endsAt))
    return {
      why: "it should go on beyond the period already paid for",
      proven,
    };
  if (ours.status === "ACTIVE") await cancelPaypalSubscription(ours.id, endsAt);
  return { endsAt, proven };
}

/**
 * Without an ID nothing ends here: anyone can type anyone's address. One
 * subscription that fits can be ended through a link in the mail to it.
 */
async function findByEmail(c: Cancellation): Promise<Ending> {
  const { stored, active } = await subscriptionsByEmail(c.email);
  if (!stored)
    return { why: "no ID was given, and no subscription found", ask: true };
  const fitting = active.filter(({ plan }) => plan === c.contract);
  if (fitting.length !== 1)
    return {
      why: fitting.length
        ? "no subscription ID was given, and the address has several"
        : active.length
          ? "no subscription ID was given, and the address has the other plan"
          : "no subscription ID was given, and the address has none paid up",
    };
  return endWithPaidPeriod(c, fitting[0].subscriptionId, true);
}

/**
 * Ends a subscription with its paid period, if that is when it should end.
 * `ask`: only says that it can be, for the link in the mail.
 */
async function endWithPaidPeriod(
  c: Cancellation,
  subscriptionId: string,
  ask = false,
): Promise<Ending> {
  const proven = !ask;
  const stripe = getStripe();
  const subscription = await stripe.subscriptions.retrieve(
    subscriptionId,
    {},
    { timeout: 10_000, maxNetworkRetries: 1 },
  );
  if (subscription.status !== "active")
    return { why: `the subscription is "${subscription.status}"`, proven };
  const endsAt = endOf(subscription);
  if (c.endDate > berlinDay(endsAt))
    return {
      why: "it should go on beyond the period already paid for",
      proven,
    };
  if (subscription.cancel_at_period_end || subscription.cancel_at)
    return { endsAt, proven };
  if (ask)
    return {
      why: "no subscription ID was given",
      link: {
        subscriptionId,
        // Not beyond the next payment: a person has to refund that.
        until: new Date(
          Math.min(c.receivedAt.getTime() + LINK_LIFETIME_MS, endsAt.getTime()),
        ),
      },
    };
  return { endsAt: endOf(await endWithPeriod(stripe, subscription)), proven };
}

/** Proves that a link came from the mail about this one cancellation. */
const signatureOf = (id: string) =>
  opaqueId(appEntitlementSecret.value(), "cancellation-link", id);

/**
 * `token` is one of the parameters that config/stale-asset-reload.js takes out
 * of the address before GA4 or Sentry read it.
 */
const confirmUrl = (id: string, locale: string) =>
  `${emailBaseUrl.value()}${locale === "en" ? "" : `/${locale}`}/cancel-confirm/?token=${id}.${signatureOf(id)}`;

export const submitCancellation = onCall(
  {
    cors: true,
    secrets: [appEntitlementSecret, stripeSecretKey, paypalSecret],
  },
  async (request) => {
    const receivedAt = new Date();
    const answerAt = Date.now() + MIN_REQUEST_MS;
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
    // Stripe refuses to release a yearly plan's schedule a second time, and
    // PayPal to cancel twice.
    const ending = await endContract(cancellation)
      .catch(() => endContract(cancellation))
      .catch(async (error): Promise<Ending> => {
        logger.error("Could not end a cancelled subscription", {
          error: error.code ?? error.message,
        });
        const provider = providerOf(cancellation);
        const find =
          provider === "PayPal" ? findPaypalSubscription : findSubscription;
        const ours =
          cancellation.reference &&
          (await find(email, cancellation.reference).catch(() => undefined));
        return { why: `${provider} refused or didn't answer`, proven: !!ours };
      });

    const batch = db.batch();
    const ref = db.collection("cancellations").doc();
    batch.create(ref, {
      ...cancellation,
      endsAt: ending.endsAt ?? null,
      ...(ending.link && { link: ending.link }),
      expireAt: withdrawalExpiry(receivedAt),
    });
    batch.create(db.collection("mail").doc(`cancellation_${ref.id}`), {
      cancellation: ref.id, // deleted with it (withdrawal/retention.ts)
      to: email,
      message: cancellationReceipt(
        cancellation,
        ending,
        ending.link && confirmUrl(ref.id, cancellation.locale),
        ref.id,
      ),
    });
    // Nothing left to do for the team when it is ended and nobody has to
    // look at a reason.
    if (!ending.endsAt || kind === "good_cause") {
      const found = ending.endsAt
        ? null
        : await lookupActiveSubscriptionByEmail(email);
      batch.create(db.collection("mail").doc(`cancellation_${ref.id}_team`), {
        cancellation: ref.id,
        to: SUPPORT,
        replyTo: email,
        message: cancellationNotice(cancellation, ending, found, {
          reference: ref.id,
        }),
      });
    }
    await batch.commit();
    logger.info("Cancellation received", {
      id: ref.id,
      contract,
      kind,
      byHand: ending.why ?? false,
      mailed: ending.link
        ? "link"
        : asksForId(cancellation, ending)
          ? "question"
          : undefined,
    });

    await sleep(Math.max(0, answerAt - Date.now()));
    return { receivedAt: receivedAt.toISOString() };
  },
);

/** Firestore's code for a document that is already there. */
const ALREADY_EXISTS = 6;

/**
 * The button behind the link in the mail (/cancel-confirm): ends the
 * subscription as a matching ID does, and mails the end date. Opening the page
 * alone doesn't call this, as mail scanners open links. Used again, it says
 * the same end date and changes nothing.
 */
export const confirmCancellation = onCall(
  { cors: true, secrets: [appEntitlementSecret, stripeSecretKey] },
  async (request) => {
    const [id = "", signature = ""] = String(request.data?.token ?? "").split(
      ".",
    );
    // Before anything is read, so guessing costs nothing and learns nothing.
    if (!id || !codesMatch(signatureOf(id), signature))
      throw new HttpsError("permission-denied", "invalid_link");

    const ref = db.collection("cancellations").doc(id);
    const data = (await ref.get()).data();
    if (data?.endsAt)
      return { endsAt: data.endsAt.toDate().toISOString() as string };
    const confirmedAt = new Date();
    if (!data?.link || data.link.until.toDate() <= confirmedAt)
      throw new HttpsError("failed-precondition", "expired_link");

    const cancellation = {
      ...data,
      receivedAt: data.receivedAt.toDate(),
    } as Cancellation;
    const end = () =>
      endWithPaidPeriod(cancellation, data.link.subscriptionId as string);
    // Twice, as above.
    const ending = await end()
      .catch(end)
      .catch((error) => {
        logger.error("Could not end a confirmed cancellation", {
          id,
          error: error.code ?? error.message,
        });
        throw new HttpsError("unavailable", "stripe_failed");
      });
    // It changed since the mail. The page says to send the form again, and that
    // finds what is true now and hands it to the team.
    if (!ending.endsAt) {
      logger.warn("Confirmed cancellation couldn't be ended", {
        id,
        why: ending.why,
      });
      throw new HttpsError("failed-precondition", "changed");
    }

    const batch = db.batch();
    batch.update(ref, { endsAt: ending.endsAt, confirmedAt });
    const mail = db.collection("mail");
    batch.create(mail.doc(`cancellation_${id}_confirmed`), {
      cancellation: id,
      to: cancellation.email,
      message: cancellationReceipt(cancellation, ending, "", id),
    });
    batch.create(mail.doc(`cancellation_${id}_confirmed_team`), {
      cancellation: id,
      to: SUPPORT,
      replyTo: cancellation.email,
      message: cancellationNotice(cancellation, ending, null, {
        confirmedAt,
        reference: id,
      }),
    });
    await batch.commit().catch((error) => {
      // Tapped twice at once: the other one wrote it all.
      if (error.code !== ALREADY_EXISTS) throw error;
    });
    logger.info("Cancellation confirmed", { id });
    return { endsAt: ending.endsAt.toISOString() };
  },
);
