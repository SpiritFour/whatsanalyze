import * as logger from "firebase-functions/logger";
import { onSchedule } from "firebase-functions/v2/scheduler";
import { Timestamp } from "firebase-admin/firestore";
import { db } from "../firebase";

/**
 * Every day: delete the withdrawals whose time is over (`expireAt`, see
 * withdrawalExpiry), each together with its mails in `mail`, which hold the
 * same data. A mail someone queued again by hand goes too, as long as it kept
 * the old one's fields.
 */
export const deleteExpiredWithdrawals = onSchedule(
  { schedule: "every day 03:37", timeZone: "Europe/Berlin" },
  async () => {
    let deleted = 0;
    for (;;) {
      const expired = await db
        .collection("withdrawals")
        .where("expireAt", "<=", Timestamp.now())
        .limit(100)
        .get();
      if (expired.empty) break;
      for (const { ref } of expired.docs) {
        const mails = await db
          .collection("mail")
          .where("withdrawal", "==", ref.id)
          .get();
        const batch = db.batch();
        mails.docs.forEach((mail) => batch.delete(mail.ref));
        batch.delete(ref);
        await batch.commit();
      }
      deleted += expired.size;
    }
    logger.info("Expired withdrawals deleted", { deleted });
  },
);
