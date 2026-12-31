import type {
  DocumentData,
  DocumentReference,
  FieldValue,
} from "firebase-admin/firestore";
import * as logger from "firebase-functions/logger";
import { db } from "../firebase";

/** A `{ day, count }` document that starts again from 0 every UTC day. */
export interface DailyCounter {
  ref: DocumentReference;
  limit: number;
  /** Names a cap across everyone, to warn before anyone is turned away. */
  cap?: string;
  /** What else the document keeps, worked out from what it holds now. */
  fields?: (_previous: DocumentData | undefined) => DocumentData;
}

export const today = () => new Date().toISOString().slice(0, 10);
export const usedToday = (data: DocumentData | undefined): number =>
  data?.day === today() ? (data?.count ?? 0) : 0;

/**
 * Count one use against every counter, or against none if one is full.
 * `full` is the first full counter's index, -1 when the use was counted;
 * `left` is what the first counter has left.
 */
export function takeToday(
  counters: DailyCounter[],
): Promise<{ full: number; left: number }> {
  return db.runTransaction(async (tx) => {
    const docs = await Promise.all(counters.map(({ ref }) => tx.get(ref)));
    const used = docs.map((doc) => usedToday(doc.data()));
    const full = counters.findIndex(({ limit }, i) => used[i] >= limit);
    const left = Math.max(0, counters[0].limit - used[0]);
    if (full !== -1) return { full, left };
    counters.forEach(({ ref, limit, cap, fields }, i) => {
      const count = used[i] + 1;
      tx.set(ref, { ...fields?.(docs[i].data()), day: today(), count });
      // Once a day, at 80%: a Cloud Monitoring alert on this line can say
      // "raise it" before anyone is turned away.
      if (cap && count === Math.ceil(limit * 0.8)) {
        logger.warn("AI cap nearly reached", { cap, count, limit });
      }
    });
    return { full, left: left - 1 };
  });
}

/**
 * Give a use back when nothing came of it. `fields` undoes what else was
 * counted. Never throws: the caller is already reporting a failure.
 */
export async function returnToday(
  counters: { ref: DocumentReference; fields?: Record<string, FieldValue> }[],
): Promise<void> {
  await db
    .runTransaction(async (tx) => {
      const docs = await Promise.all(counters.map(({ ref }) => tx.get(ref)));
      counters.forEach(({ ref, fields }, i) => {
        const used = usedToday(docs[i].data());
        if (used > 0) {
          tx.set(ref, { ...fields, count: used - 1 }, { merge: true });
        }
      });
    })
    .catch((error) =>
      logger.warn("Could not return a use", { error: error?.message }),
    );
}
