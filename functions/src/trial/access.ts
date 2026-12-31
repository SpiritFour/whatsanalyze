import { createHash, randomBytes } from "node:crypto";
import { z } from "zod";
import { normalizeEmail } from "../app/entitlement";
import { db } from "../firebase";

const DAY = 86400000;
export const trialId = z.string().regex(/^trial_[a-f0-9]{64}$/);
export const inviteCode = z.string().regex(/^[A-Za-z0-9_-]{32}$/);
const duration = z.number().int().min(1).max(14);
const hash = (...values: string[]) =>
  createHash("sha256").update(JSON.stringify(values)).digest("hex");

const inviteRef = (email: string, code: string) =>
  db.collection("trialInvites").doc(hash(code, normalizeEmail(email)));

export const grantRef = (email: string, id: string) =>
  db.collection("trialGrants").doc(hash(id, normalizeEmail(email)));

// Called only from the IAM-authenticated operator script. The whole code
// and address are needed to find this invite, even with a database export.
export async function issueInvite(email: string, days = 3, validDays = 7) {
  const code = randomBytes(24).toString("base64url");
  const expireAt = new Date(Date.now() + duration.parse(validDays) * DAY);
  await inviteRef(email, code).create({ days: duration.parse(days), expireAt });
  return { code, expireAt };
}

export async function redeem(email: string, code: string, id: string) {
  const invite = inviteRef(email, code);
  const grant = grantRef(email, id);
  return db.runTransaction(async (tx) => {
    const data = (await tx.get(invite)).data();
    const now = Date.now();
    const days = duration.safeParse(data?.days);
    if (!days.success || !(data?.expireAt?.toMillis() > now)) return null;
    const expiresAt = now + days.data * DAY;
    const feedbackUntil = expiresAt + 7 * DAY;
    tx.delete(invite);
    tx.create(grant, {
      expiresAt,
      feedbackUntil,
      expireAt: new Date(feedbackUntil),
    });
    return { expiresAt, feedbackUntil, sent: false };
  });
}

// A separate namespace keeps trials out of billing, account recovery and
// the native app. Never use a login credential as a usage document id.
export async function trialAllowance(email: string, id: string) {
  if (!trialId.safeParse(id).success) return null;
  const grant = grantRef(email, id);
  const data = (await grant.get()).data();
  return data && data.expiresAt > Date.now() ? "trial_" + grant.id : null;
}
