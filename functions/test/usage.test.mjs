// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import { nextUsage } from "../src/ai/usage.ts";

test("nextUsage starts a new subscriber's totals and first day", () => {
  assert.deepEqual(nextUsage(undefined, "report", "2026-12-01"), {
    day: "2026-12-01",
    count: 1,
    firstDay: "2026-12-01",
    lastDay: "2026-12-01",
    reports: 1,
    coachTurns: 0,
  });
});

test("nextUsage resets today's count on a new day but keeps the totals", () => {
  const after = nextUsage(
    {
      day: "2026-12-01",
      count: 4,
      firstDay: "2026-11-20",
      lastDay: "2026-12-01",
      reports: 2,
      coachTurns: 2,
    },
    "coach",
    "2026-12-02",
  );
  assert.deepEqual(after, {
    day: "2026-12-02",
    count: 1,
    firstDay: "2026-11-20",
    lastDay: "2026-12-02",
    reports: 2,
    coachTurns: 3,
  });
  assert.equal(nextUsage(after, "report", "2026-12-02").count, 2);
});
