import type { DocumentData, DocumentReference } from "firebase-admin/firestore";
import { HttpsError } from "firebase-functions/https";
import { appEntitlementSecret } from "./ai/credentials";
import { codesMatch, opaqueId } from "./app/entitlement";
import { DAY_MS } from "./app/unlock";
import { db } from "./firebase";
import { emailBaseUrl } from "./mail";

/** How long the link works, at most. */
export const LINK_LIFETIME_MS = 7 * DAY_MS;

/**
 * The link in the mail about one cancellation or withdrawal. Only who reads
 * the mail has it, so using it proves that the address is theirs. Both lead
 * to /cancel-confirm, which tells them apart by the "w." of a withdrawal.
 */
type Kind = "cancellation" | "withdrawal";
const PREFIX = { cancellation: "", withdrawal: "w." };

const signatureOf = (kind: Kind, id: string) =>
  opaqueId(appEntitlementSecret.value(), `${kind}-link`, id);

/**
 * `token` is one of the parameters that config/stale-asset-reload.js takes out
 * of the address before GA4 or Sentry read it.
 */
export const confirmUrl = (kind: Kind, id: string, locale: string) =>
  `${emailBaseUrl.value()}${locale === "en" ? "" : `/${locale}`}/cancel-confirm/?token=${PREFIX[kind]}${id}.${signatureOf(kind, id)}`;

/** Which one a token is about, if the link is ours. */
function linkedId(kind: Kind, token: unknown): string | undefined {
  const text = String(token ?? "");
  if (!text.startsWith(PREFIX[kind])) return undefined;
  const [id = "", signature = ""] = text.slice(PREFIX[kind].length).split(".");
  return id && codesMatch(signatureOf(kind, id), signature) ? id : undefined;
}

/**
 * What a tap on the page behind the link is about. Refuses a link that isn't
 * ours before anything is read, so guessing costs nothing and learns nothing.
 * One that was used (`confirmedAt`) still opens: a second tap gets the answer
 * of the first. Each kind's own function does what follows.
 */
export async function openLink(
  kind: Kind,
  token: unknown,
  now: Date,
): Promise<{ id: string; ref: DocumentReference; data: DocumentData }> {
  const id = linkedId(kind, token);
  if (!id) throw new HttpsError("permission-denied", "invalid_link");
  const ref = db.collection(`${kind}s`).doc(id);
  const data = (await ref.get()).data();
  if (!data?.link || (!data.confirmedAt && data.link.until.toDate() <= now))
    throw new HttpsError("failed-precondition", "expired_link");
  return { id, ref, data };
}
