import type { DocumentData } from "firebase-admin/firestore";

/**
 * A subscriber's `aiUsage` doc after one more report or coach turn: today's
 * count for the daily limit, plus lifetime totals and first/last day of use.
 */
export function nextUsage(
  prev: DocumentData | undefined,
  kind: "report" | "coach",
  day: string,
) {
  return {
    day,
    count: (prev?.day === day ? (prev?.count ?? 0) : 0) + 1,
    firstDay: prev?.firstDay ?? day,
    lastDay: day,
    reports: (prev?.reports ?? 0) + (kind === "report" ? 1 : 0),
    coachTurns: (prev?.coachTurns ?? 0) + (kind === "coach" ? 1 : 0),
  };
}
