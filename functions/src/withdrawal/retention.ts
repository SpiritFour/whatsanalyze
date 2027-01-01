import * as logger from "firebase-functions/logger";
import { onSchedule } from "firebase-functions/v2/scheduler";
import { Timestamp } from "firebase-admin/firestore";
import { db } from "../firebase";

/**
 * Deletes what is over in one collection (`expireAt`, see withdrawalExpiry),
 * each together with its mails in `mail`, which hold the same data and name
 * it in `field`. A mail someone queued again by hand goes too, as long as it
 * kept the old one's fields.
 */
async function deleteExpired(collection: string, field: string) {
  let deleted = 0;
  for (;;) {
    const expired = await db
      .collection(collection)
      .where("expireAt", "<=", Timestamp.now())
      .limit(100)
      .get();
    if (expired.empty) break;
    for (const { ref } of expired.docs) {
      const mails = await db
        .collection("mail")
        .where(field, "==", ref.id)
        .get();
      const batch = db.batch();
      mails.docs.forEach((mail) => batch.delete(mail.ref));
      batch.delete(ref);
      await batch.commit();
    }
    deleted += expired.size;
  }
  logger.info("Expired documents deleted", { collection, deleted });
}

/**
 * Every day: withdrawals, cancellations, tester answers and the paid periods of
 * cancelled PayPal subscriptions that are over.
 */
export const deleteExpiredWithdrawals = onSchedule(
  { schedule: "every day 03:37", timeZone: "Europe/Berlin" },
  async () => {
    await deleteExpired("withdrawals", "withdrawal");
    await deleteExpired("cancellations", "cancellation");
    // These have no mails.
    await deleteExpired("testerFeedback", "testerFeedback");
    await deleteExpired("paypalPaidUntil", "paypalPaidUntil");
  },
);
