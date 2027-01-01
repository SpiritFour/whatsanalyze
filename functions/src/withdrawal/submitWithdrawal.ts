import { HttpsError, onCall } from "firebase-functions/https";
import { defineInt } from "firebase-functions/params";
import type { DocumentData, DocumentReference } from "firebase-admin/firestore";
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
import { confirmUrl, openLink } from "../mailLink";
import { SUPPORT, type MailMessage } from "../mailMessages";
import { stripeSecretKey } from "../stripe/common";
import {
  checkSubscription,
  findRefundable,
  refundWithdrawal,
} from "./refundWithdrawal";
import {
  PURCHASES,
  WITHDRAWAL_LANGUAGES,
  withdrawalExpiry,
  type Withdrawal,
} from "./withdrawalMail";
import {
  withdrawalNotice,
  withdrawalReceipt,
  type Outcome,
  type Payment,
  type Untouched,
} from "./withdrawalMessages";

/**
 * "Withdraw from contract" (/withdrawal): keeps the declaration with the time
 * it arrived, mails the customer a receipt and tells the team. If email and
 * subscription ID name a subscription bought at most 14 days ago, it is
 * refunded in full and ended (refundWithdrawal.ts). Without an ID, but with
 * one such subscription under the address, the mail has a link, and the same
 * happens once the customer confirms there (confirmWithdrawal). If nothing is
 * found the mail asks for the ID. In every other case someone checks the
 * purchase, and nothing changes in Stripe.
 *
 * The answer is the same either way, after the same wait, so the page can't
 * tell anyone whether an address belongs to a customer. And it can't be
 * used to send strangers links: names and references with a web address in
 * them are refused, and the mails are limited per IP, per address and a day.
 */

const perIp = defineInt("WITHDRAWALS_PER_IP", { default: 10 });
const perEmail = defineInt("WITHDRAWALS_PER_EMAIL", { default: 5 });
const daily = defineInt("WITHDRAWALS_DAILY_LIMIT", { default: 300 });

/** Longer than the look at Stripe takes, or the wait would name customers. */
const MIN_REQUEST_MS = 5_000;
/** Checking the purchase may take this long; then a person does it. */
const CHECK_MS = 20_000;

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
  { cors: true, secrets: [appEntitlementSecret, stripeSecretKey] },
  async (request) => {
    const receivedAt = new Date();
    const answerAt = Date.now() + MIN_REQUEST_MS;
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

    const found = await Promise.race([
      findRefundable(withdrawal),
      sleep(CHECK_MS).then(() => Promise.reject(new Error("timeout"))),
    ]).catch((error): Untouched => {
      logger.error("Could not check a withdrawal", {
        error: error.code ?? error.message,
      });
      return {
        why: "the purchase couldn't be checked, Stripe didn't answer",
        ...(!withdrawal.reference && { ask: "id" }),
      };
    });
    await carryOut(db.collection("withdrawals").doc(), withdrawal, found);

    await sleep(Math.max(0, answerAt - Date.now()));
    return { receivedAt: receivedAt.toISOString() };
  },
);

/**
 * Refunds what `found` says and mails the customer and the team. Does nothing
 * if the link was used before (`confirmedAt`).
 */
async function carryOut(
  ref: DocumentReference,
  withdrawal: Withdrawal,
  found: Payment | Untouched,
  confirmedAt?: Date,
): Promise<void> {
  const suffix = confirmedAt ? "_confirmed" : "";
  const mail = (name: string, to: string, message: MailMessage) => ({
    id: `withdrawal_${ref.id}${suffix}${name}`,
    data: {
      withdrawal: ref.id, // deleted with it (retention.ts)
      to,
      ...(to === SUPPORT && { replyTo: withdrawal.email }),
      message,
    },
  });
  const notice = (outcome: Outcome, name = "_team") =>
    mail(
      name,
      SUPPORT,
      withdrawalNotice(withdrawal, outcome, ref.id, confirmedAt),
    );

  /** All or none: no receipt for a withdrawal nobody was told about. */
  const write = (
    mails: ReturnType<typeof mail>[],
    record: DocumentData,
    first = true,
  ) =>
    db.runTransaction(async (tx) => {
      // Tapped twice: whoever comes second finds the time of the first.
      if (first && confirmedAt && (await tx.get(ref)).get("confirmedAt"))
        return false;
      tx.set(ref, record, { merge: true });
      for (const { id, data } of mails)
        tx.create(db.collection("mail").doc(id), data);
      return true;
    });
  const link = "link" in found ? found.link : undefined;
  const record = confirmedAt
    ? { confirmedAt }
    : {
        ...withdrawal,
        ...(link && { link }),
        expireAt: withdrawalExpiry(withdrawal.receivedAt),
      };

  let outcome: Outcome;
  if ("intent" in found) {
    // Before the money moves: whatever breaks after this, the team knows that
    // a refund was started, and for what.
    const started = notice({ payment: found, state: "started" }, "_refund");
    if (!(await write([started], record))) return;
    outcome = await refundWithdrawal(found);
  } else outcome = found;

  const receipt = withdrawalReceipt(
    withdrawal,
    outcome,
    ref.id,
    link && confirmUrl("withdrawal", ref.id, withdrawal.locale),
  );
  const mails = [mail("", withdrawal.email, receipt), notice(outcome)];
  await ("intent" in found
    ? write(mails, { refunded: outcome.state === "done" }, false)
    : write(mails, record));
  logger.info(confirmedAt ? "Withdrawal confirmed" : "Withdrawal received", {
    id: ref.id,
    purchase: withdrawal.purchase,
    refund: outcome.state ?? outcome.why ?? false,
  });
}

/**
 * The button behind the link in the mail (/cancel-confirm): does what a
 * matching ID does, for the withdrawal as it arrived. Everything but the time
 * is checked again. Opening the page alone doesn't call this, as mail scanners
 * open links. Used again, it answers the same and changes nothing.
 */
export const confirmWithdrawal = onCall(
  { cors: true, secrets: [appEntitlementSecret, stripeSecretKey] },
  async (request) => {
    const confirmedAt = new Date();
    const { id, ref, data } = await openLink(
      "withdrawal",
      request.data?.token,
      confirmedAt,
    );
    if (!data.confirmedAt) {
      const withdrawal = {
        name: data.name,
        email: data.email,
        purchase: data.purchase,
        reference: data.reference,
        locale: data.locale,
        receivedAt: data.receivedAt.toDate(),
      } as Withdrawal;
      // Nothing has happened yet, so the page can say to try again.
      const found = await checkSubscription(
        withdrawal,
        data.link.subscriptionId,
      ).catch((error) => {
        logger.error("Could not check a confirmed withdrawal", {
          id,
          error: error.code ?? error.message,
        });
        throw new HttpsError("unavailable", "stripe_failed");
      });
      await carryOut(
        ref,
        withdrawal,
        // The tap proves it, also if the subscription has changed since.
        "intent" in found ? found : { why: found.why, proven: true },
        confirmedAt,
      );
    }
    return { refunded: (await ref.get()).get("refunded") === true };
  },
);
