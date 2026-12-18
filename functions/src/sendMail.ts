import * as logger from "firebase-functions/logger";
import { defineSecret, defineString } from "firebase-functions/params";
import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { FieldValue, type DocumentData } from "firebase-admin/firestore";
import { createTransport } from "nodemailer";
import { db } from "./firebase";
import {
  feedbackMessage,
  replyAddress,
  type MailMessage,
} from "./mailMessages";

/**
 * Sends every document added to `mail`, replacing the Trigger Email
 * extension (Firebase Extensions shut down in March 2027). Documents keep the
 * extension's shape: `{ to, message: { subject, text, html } }` from our
 * functions, or `{ template: { name: "feedback", data } }` from the site's
 * feedback form, which goes to the support inbox. `delivery.state` records
 * the outcome as the extension did.
 */

const smtpPassword = defineSecret("SMTP_PASSWORD");
// Firestore triggers have to run where the database is: eur3 maps to
// europe-west1, a regional database to its own region.
const mailRegion = defineString("MAIL_REGION");

const SENDER = "app@whatsanalyze.com";
const FROM = `WhatsAnalyze <${SENDER}>`;
const SUPPORT = "support@whatsanalyze.com";

type Outgoing = MailMessage & { to: string; replyTo: string };

function outgoing(mail: DocumentData): Outgoing | undefined {
  if (mail.template?.name === "feedback") {
    return {
      ...feedbackMessage(mail.template.data ?? {}),
      to: SUPPORT,
      replyTo: replyAddress(mail.template.data?.email) ?? SUPPORT,
    };
  }
  // Only our own functions write `to`; Firestore rules refuse it from clients.
  if (typeof mail.to === "string" && mail.message?.subject) {
    return { ...mail.message, to: mail.to, replyTo: SUPPORT };
  }
  return undefined;
}

export const sendQueuedMail = onDocumentCreated(
  { document: "mail/{id}", region: mailRegion, secrets: [smtpPassword] },
  async (event) => {
    const ref = event.data?.ref;
    if (!ref) return;

    // Triggers can fire more than once: claim the document so it goes out once.
    const mail = await db.runTransaction(async (tx) => {
      const data = (await tx.get(ref)).data();
      if (!data || (data.delivery && data.delivery.state !== "PENDING")) {
        return undefined;
      }
      tx.update(ref, {
        "delivery.state": "PROCESSING",
        "delivery.startTime": FieldValue.serverTimestamp(),
        "delivery.attempts": FieldValue.increment(1),
      });
      return data;
    });
    if (!mail) return;

    const redact = mail.sensitive
      ? {
          to: FieldValue.delete(),
          message: FieldValue.delete(),
          // Keep only the redacted receipt marker through webhook retries.
          ...(mail.receipt
            ? { expireAt: new Date(Date.now() + 90 * 86_400_000) }
            : {}),
        }
      : {};
    const message = outgoing(mail);
    if (!message) {
      await ref.update({
        ...redact,
        "delivery.state": "ERROR",
        "delivery.error":
          "Neither a message with a recipient nor a known template",
        "delivery.endTime": FieldValue.serverTimestamp(),
      });
      logger.error("✉️ Mail without recipient or known template", {
        id: ref.id,
      });
      return;
    }

    try {
      const info = await createTransport({
        host: "smtp.purelymail.com",
        port: 465,
        secure: true,
        auth: { user: SENDER, pass: smtpPassword.value() },
      }).sendMail({ from: FROM, ...message });
      await ref.update({
        ...redact,
        "delivery.state": "SUCCESS",
        "delivery.endTime": FieldValue.serverTimestamp(),
        "delivery.info": {
          messageId: info.messageId ?? null,
          accepted: info.accepted.length,
          rejected: info.rejected.length,
          response: mail.sensitive ? null : (info.response ?? null),
        },
      });
    } catch (error: any) {
      const detail = mail.sensitive
        ? "Private mail delivery failed"
        : String(error?.message ?? error);
      await ref.update({
        ...redact,
        "delivery.state": "ERROR",
        "delivery.error": detail,
        "delivery.endTime": FieldValue.serverTimestamp(),
      });
      logger.error("✉️ Mail failed", { id: ref.id, error: detail });
    }
  },
);
