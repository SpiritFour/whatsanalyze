import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
} from "node:crypto";
import type { DecodedIdToken } from "firebase-admin/auth";
import { z } from "zod";
import { normalizeEmail, opaqueId } from "../app/entitlement";
import { replyAddress } from "../mailMessages";

export const DAY = 86_400_000;
export const digest = (value: string) =>
  createHash("sha256").update(value).digest("hex");

const settings = z.object({
  enabled: z.literal(true),
  inbox: z
    .string()
    .email()
    .refine((value) => replyAddress(value) === value),
  reviewers: z.array(z.string().regex(/^[A-Za-z0-9_-]{16,128}$/)).min(1),
});

export function configuration(data: unknown) {
  return settings.safeParse(data).data;
}

export function reviewerAllowed(user: DecodedIdToken, now = Date.now()) {
  const age = now - user.auth_time * 1000;
  return (
    user.email_verified === true &&
    user.firebase?.sign_in_provider === "google.com" &&
    age >= 0 &&
    age < 10 * 60_000
  );
}

export const language = (path?: string | null) =>
  path?.match(/^\/(de|es|fr|pt|it|ja|ko|zh-hant|hi|he)\//)?.[1] || "en";

const receipt = z.object({
  source: z.string().regex(/^(cs_|in_)[A-Za-z0-9_]{1,250}$/),
  owner: z.string().length(64),
  expires: z.number(),
  recoverUntil: z.number(),
});

export type Receipt = z.infer<typeof receipt>;
export const ownerOf = (secret: string, email: string) =>
  opaqueId(secret, "refund-owner", normalizeEmail(email));

// Checkout IDs can also restore access. Keep them out of even the decoded URL.
// Domain separation from the existing app unlock keys, and a fresh IV per link.
const key = (secret: string) =>
  Buffer.from(opaqueId(secret, "refund-link-v1"), "hex");

export function issueLink(
  secret: string,
  source: string,
  email: string,
  recoverUntil: number,
  now = Date.now(),
) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(secret), iv);
  const payload = receipt.parse({
    source,
    owner: ownerOf(secret, email),
    expires: Math.min(now + 7 * DAY, recoverUntil),
    recoverUntil,
  });
  const body = cipher.update(JSON.stringify(payload));
  return Buffer.concat([
    iv,
    body,
    cipher.final(),
    cipher.getAuthTag(),
  ]).toString("base64url");
}

export function readLink(
  secret: string,
  token: string,
  now = Date.now(),
): Receipt | null {
  try {
    const bytes = Buffer.from(token, "base64url");
    if (bytes.toString("base64url") !== token) return null;
    const cipher = createDecipheriv(
      "aes-256-gcm",
      key(secret),
      bytes.subarray(0, 12),
    );
    cipher.setAuthTag(bytes.subarray(-16));
    const plain = Buffer.concat([
      cipher.update(bytes.subarray(12, -16)),
      cipher.final(),
    ]);
    const result = receipt.parse(JSON.parse(plain.toString()));
    return result.recoverUntil > now ? result : null;
  } catch {
    return null;
  }
}

export const customerInput = z.discriminatedUnion("action", [
  z.strictObject({
    action: z.literal("code"),
    locale: z.string().max(7),
    token: z.string().min(64).max(900),
  }),
  z.strictObject({
    action: z.literal("verify"),
    token: z.string().min(64).max(900),
    code: z.string().regex(/^\d{6}$/),
  }),
  z.strictObject({
    action: z.literal("submit"),
    token: z.string().min(64).max(900),
    grant: z.string().regex(/^[\w-]{43}$/),
    reason: z.enum([
      "technical",
      "dissatisfied",
      "accidental",
      "renewal",
      "unrecognized",
      "other",
    ]),
    note: z.string().trim().max(400),
  }),
]);

export const reviewInput = z
  .strictObject({
    id: z.string().regex(/^[a-f0-9]{64}$/),
    action: z.enum(["view", "approve", "reject", "reconcile"]),
    confirm: z.literal(true).optional(),
  })
  .refine((data) => data.action === "view" || data.confirm === true);
