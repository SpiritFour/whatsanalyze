import { randomBytes } from "node:crypto";
import { HttpsError, onCall } from "firebase-functions/https";
import type Stripe from "stripe";
import type { z } from "zod";
import { appEntitlementSecret } from "../ai/credentials";
import { clientIp } from "../ai/preview";
import {
  CODE_LIFETIME_MS,
  CODE_MAX_ATTEMPTS,
  codesMatch,
  newCode,
  opaqueId,
} from "../app/entitlement";
import { db } from "../firebase";
import { privateMail } from "../mail";
import { getStripe, stripeSecretKey, validateOrigin } from "../stripe/common";
import {
  configuration,
  customerInput,
  digest,
  issueLink,
  language,
  readLink,
} from "./access";
import { eligiblePurchase, type Purchase } from "./payments";
import {
  message,
  refundUrl,
  secureConfiguration,
  settingsRef,
} from "./receipts";
import { notifyBuyer, notifyTeam, requests, retention } from "./requests";

const unavailable = () => new HttpsError("failed-precondition", "unavailable");
const invalidCode = () => new HttpsError("permission-denied", "invalid_code");

async function limitMail(
  secret: string,
  ip: string,
  owner: string,
  source: string,
  recovering: boolean,
) {
  const limits = [
    { key: "ip:" + ip, max: 10 },
    { key: "owner:" + owner, max: 4 },
    { key: (recovering ? "recover:" : "code:") + source, max: 3 },
    { key: "total", max: 150 },
  ];
  const refs = limits.map(({ key }) =>
    db.collection("refundLimits").doc(opaqueId(secret, "refund-rate", key)),
  );
  await db.runTransaction(async (tx) => {
    const counters = await tx.getAll(...refs);
    const now = Date.now();
    counters.forEach((snap, i) => {
      const current = snap.data();
      const fresh = !current || current.until <= now;
      const count = fresh ? 0 : current.count;
      if (
        count >= limits[i].max ||
        (i === 2 && current && now - current.last < 60_000)
      )
        throw new HttpsError("resource-exhausted", "wait");
      const until = fresh ? now + 3_600_000 : current.until;
      tx.set(refs[i], {
        count: count + 1,
        last: now,
        until,
        expireAt: new Date(until),
      });
    });
  });
}

// No email, Stripe ID, refund amount or destination comes from the caller.
// A receipt is only enough to *send* a code. Even a forwarded link needs
// fresh proof from the original purchaser's inbox to see or submit anything.
export async function customerAction(
  stripe: Stripe,
  secret: string,
  data: z.infer<typeof customerInput>,
  ip: string,
) {
  const receipt = readLink(secret, data.token);
  if (
    !receipt ||
    !secureConfiguration(secret) ||
    !configuration((await settingsRef().get()).data())
  )
    throw unavailable();
  const challenge = db
    .collection("refundChallenges")
    .doc(opaqueId(secret, "refund-challenge", data.token));

  if (data.action === "code") {
    await limitMail(
      secret,
      ip,
      receipt.owner,
      receipt.source,
      receipt.expires <= Date.now(),
    );
    const purchase = await eligiblePurchase(stripe, secret, receipt);
    if (!purchase) throw unavailable();

    const mail = db.collection("mail").doc();
    if (receipt.expires <= Date.now()) {
      // Only a new link goes to the buyer. No proof is issued to this browser.
      const fresh = issueLink(
        secret,
        receipt.source,
        purchase.email,
        receipt.recoverUntil,
      );
      await mail.create(
        privateMail(
          purchase.email,
          message(
            "Open your new WhatsAnalyze refund link",
            "Your previous link expired. Use this link to request a verification code. Ignore this email if you did not ask for it.",
            refundUrl(fresh, language(`/${data.locale}/`)),
          ),
        ),
      );
      return { status: "recovered" };
    }

    const code = newCode();
    const until = Math.min(Date.now() + CODE_LIFETIME_MS, receipt.expires);
    const batch = db.batch();
    batch.set(challenge, {
      purchase,
      codeHash: opaqueId(secret, "refund-code", challenge.id, code),
      attempts: 0,
      until,
      expireAt: new Date(until),
    });
    batch.create(
      mail,
      privateMail(
        purchase.email,
        message(
          "Your WhatsAnalyze refund code",
          `Enter ${code} within 15 minutes on the refund page. Never share this code. If you did not ask for it, ignore this message.`,
        ),
      ),
    );
    await batch.commit();
    return { status: "sent" };
  }

  if (receipt.expires <= Date.now()) throw unavailable();
  const result = await db.runTransaction(async (tx) => {
    const pending = (await tx.get(challenge)).data();
    if (!pending || pending.until <= Date.now()) return null;
    const purchase = pending.purchase as Purchase;
    const request = requests().doc(digest(purchase.intent));
    if (data.action === "verify") {
      if (!pending.codeHash || pending.attempts >= CODE_MAX_ATTEMPTS)
        return null;
      if (
        !codesMatch(
          pending.codeHash,
          opaqueId(secret, "refund-code", challenge.id, data.code),
        )
      ) {
        tx.update(challenge, { attempts: pending.attempts + 1 });
        return null;
      }
      const existing = await tx.get(request);
      if (existing.get("warning")) throw unavailable();
      if (existing.exists) {
        tx.delete(challenge);
        return { status: "duplicate" };
      }
      const grant = randomBytes(32).toString("base64url");
      const until = Math.min(receipt.expires, Date.now() + CODE_LIFETIME_MS);
      tx.set(challenge, {
        purchase,
        grantHash: digest(grant),
        until,
        expireAt: new Date(until),
      });
      const { kind, paidAt, amount, currency } = purchase;
      return { status: "verified", grant, kind, paidAt, amount, currency };
    }

    if (
      !pending.grantHash ||
      !codesMatch(pending.grantHash, digest(data.grant))
    )
      return null;
    const config = configuration((await tx.get(settingsRef())).data());
    if (!config) throw unavailable();
    const existing = await tx.get(request);
    if (existing.get("warning")) throw unavailable();
    tx.delete(challenge);
    if (existing.exists) return { status: "duplicate" };
    tx.create(request, {
      purchase,
      reason: data.reason,
      note: data.note,
      status: "requested",
      createdAt: new Date(),
      expireAt: retention(),
    });
    notifyTeam(tx, config.inbox, request.id);
    notifyBuyer(tx, purchase, "requested");
    return { status: "received" };
  });
  if (!result) throw invalidCode();
  return result;
}

export const requestRefund = onCall(
  { secrets: [stripeSecretKey, appEntitlementSecret] },
  async (request) => {
    validateOrigin(request.rawRequest.get("origin"));
    const parsed = customerInput.safeParse(request.data);
    if (!parsed.success) throw unavailable();
    const ip = clientIp(
      request.rawRequest.headers["x-forwarded-for"],
      request.rawRequest.ip,
    );
    try {
      return await customerAction(
        getStripe(),
        appEntitlementSecret.value(),
        parsed.data,
        ip,
      );
    } catch (error) {
      if (error instanceof HttpsError) throw error;
      // Stripe and SMTP errors can contain identifiers. Keep them out of logs.
      throw new HttpsError("unavailable", "retry");
    }
  },
);
