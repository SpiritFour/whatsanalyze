import { test } from "node:test";
import assert from "node:assert/strict";
import {
  continueMonthly,
  endWithPeriod,
} from "../src/stripe/yearThenMonthly.ts";

/** Just enough Stripe to see what is asked of it. */
function fake({ subscription = {}, phases = 1 } = {}) {
  const calls = [];
  const year = {
    items: [{ price: "price_year" }],
    start_date: 1,
    end_date: 2,
  };
  const schedule = { id: "sched_1", phases: Array(phases).fill(year) };
  const log =
    (name, result) =>
    async (...args) => {
      calls.push([name, ...args]);
      return result;
    };
  return {
    calls,
    subscriptions: {
      retrieve: async () => ({
        status: "active",
        cancel_at_period_end: false,
        cancel_at: null,
        schedule: null,
        ...subscription,
      }),
      update: log("cancel"),
    },
    subscriptionSchedules: {
      retrieve: async () => schedule,
      create: log("create", schedule),
      update: log("update"),
      release: log("release"),
    },
  };
}

test("a paid year goes on monthly", async () => {
  const stripe = fake();
  await continueMonthly(stripe, "sub_1", "price_month");
  assert.deepEqual(
    stripe.calls.map(([name]) => name),
    ["create", "update"],
  );
  const { phases, end_behavior } = stripe.calls[1][2];
  assert.equal(end_behavior, "release");
  assert.deepEqual(
    phases.map((phase) => phase.items[0].price),
    ["price_year", "price_month"],
  );
  assert.equal(phases[0].end_date, 2);
});

test("a redelivered invoice finishes the schedule once, and leaves a finished one", async () => {
  const half = fake({ subscription: { schedule: "sched_1" } });
  await continueMonthly(half, "sub_1", "price_month");
  assert.deepEqual(
    half.calls.map(([name]) => name),
    ["update"],
  );
  const done = fake({ subscription: { schedule: "sched_1" }, phases: 2 });
  await continueMonthly(done, "sub_1", "price_month");
  assert.deepEqual(done.calls, []);
});

test("a year already cancelled is not continued", async () => {
  for (const subscription of [
    { cancel_at_period_end: true },
    { cancel_at: 2 },
    { status: "canceled" },
  ]) {
    const stripe = fake({ subscription });
    await continueMonthly(stripe, "sub_1", "price_month");
    assert.deepEqual(stripe.calls, []);
  }
});

test("a scheduled subscription is released before it is ended", async () => {
  const stripe = fake();
  await endWithPeriod(stripe, { id: "sub_1", schedule: "sched_1" });
  await endWithPeriod(stripe, { id: "sub_2", schedule: null });
  assert.deepEqual(
    stripe.calls.map(([name, id]) => [name, id]),
    [
      ["release", "sched_1"],
      ["cancel", "sub_1"],
      ["cancel", "sub_2"],
    ],
  );
});
