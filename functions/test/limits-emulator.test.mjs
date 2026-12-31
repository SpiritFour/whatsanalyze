// The daily limits, the login lookup and the reminders rule, against the local
// Firestore emulator. CI runs it; `npm test` alone skips it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { emulator } from "./fixtures/warnings.mjs";

// Firebase fills these from functions/.env.*; unset, a limit is 0.
Object.assign(process.env, {
  AI_DAILY_LIMIT: "10",
  AI_GLOBAL_DAILY_LIMIT: "500",
  AI_PREVIEW_PER_IP: "2",
  AI_PREVIEW_DAILY_LIMIT: "600",
});

const require = createRequire(import.meta.url);
const { db } = require("../lib/firebase");
const { takeToday, returnToday, today } = require("../lib/ai/dailyCount");
const {
  dailyLimit,
  spendAllowance,
  returnAllowance,
  takeFree,
  returnFree,
} = require("../lib/ai/analyzeChatAi");
const { notCounted, resolveCaller } = require("../lib/ai/credentials");
const { lookupSubscription } = require("../lib/stripe/verifySubscription");

const local = (name, fn) => test(name, { skip: !emulator }, fn);
const counter = () => db.collection("testCounters").doc(randomUUID());
const count = async (ref) => (await ref.get()).get("count");

local("the last use works, the next is refused and not counted", async () => {
  const mine = counter();
  const all = counter();
  const take = () =>
    takeToday([
      { ref: mine, limit: 2 },
      { ref: all, limit: 10 },
    ]);
  assert.deepEqual(await take(), { full: -1, left: 1 });
  assert.deepEqual(await take(), { full: -1, left: 0 });
  assert.deepEqual(await take(), { full: 0, left: 0 });
  assert.equal(await count(mine), 2);
  assert.equal(await count(all), 2);
});

local("a full cap across everyone costs nobody a use", async () => {
  const mine = counter();
  const all = counter();
  await all.set({ day: today(), count: 5 });
  assert.deepEqual(
    await takeToday([
      { ref: mine, limit: 2 },
      { ref: all, limit: 5 },
    ]),
    { full: 1, left: 2 },
  );
  assert.equal((await mine.get()).exists, false);
});

local("calls at the same moment can't pass the limit together", async () => {
  const ref = counter();
  const taken = await Promise.all(
    Array.from({ length: 6 }, () => takeToday([{ ref, limit: 3 }])),
  );
  assert.equal(taken.filter(({ full }) => full === -1).length, 3);
  assert.equal(await count(ref), 3);
});

local("yesterday's count doesn't matter, and can't be given back", async () => {
  const ref = counter();
  await ref.set({ day: "2020-01-01", count: 9 });
  await returnToday([{ ref }]);
  assert.equal(await count(ref), 9);
  assert.deepEqual(await takeToday([{ ref, limit: 2 }]), { full: -1, left: 1 });
});

local("a failed subscriber call gives the use and its total back", async () => {
  const id = `sub_${randomUUID()}`;
  const ref = db.collection("aiUsage").doc(id);
  const total = db.collection("aiUsageGlobal").doc("total");
  assert.equal(await spendAllowance(id, 2, "report"), 1);
  assert.equal(await spendAllowance(id, 2, "coach"), 0);
  await assert.rejects(spendAllowance(id, 2, "coach"), /daily_limit/);
  const billed = await count(total);
  await returnAllowance(id, "report");
  const { count: used, reports, coachTurns } = (await ref.get()).data();
  assert.deepEqual(
    { used, reports, coachTurns },
    {
      used: 1,
      reports: 0,
      coachTurns: 1,
    },
  );
  // The cap on what a day may cost still counts it.
  assert.equal(await count(total), billed);
  assert.equal(await spendAllowance(id, 2, "report"), 0);
});

local("a failed free call gives the visitor their use back", async () => {
  const ip = randomUUID();
  assert.equal((await takeFree("preview", ip)).left, 1);
  assert.equal((await takeFree("preview", ip)).left, 0);
  assert.equal((await takeFree("preview", ip)).taken, "used");
  await returnFree("preview", ip);
  assert.equal((await takeFree("preview", ip)).taken, "ok");
});

local(
  "the login takes the email in any case, but only that email",
  async () => {
    const subscriptionId = `sub_${randomUUID()}`;
    await db
      .collection("subscriptions")
      .doc(randomUUID())
      .set({
        email: "Max.Sample@Example.com",
        subscriptionId,
        expiresAt: new Date(Date.now() + 86_400_000),
        plan: "ultra",
      });
    const found = await lookupSubscription(
      " max.sample@example.com",
      subscriptionId,
    );
    assert.equal(found.isValid, true);
    assert.equal(found.plan, "ultra");
    for (const [email, id] of [
      ["eve@example.com", subscriptionId],
      ["max.sample@example.com", "sub_other"],
    ]) {
      assert.equal((await lookupSubscription(email, id)).isValid, false);
    }
  },
);

local("testers and the demo account aren't counted as customers", async () => {
  const email = "login@example.com";
  for (const [prefix, fields, counted, limit] of [
    ["sub_", {}, true, 10],
    ["demo-", { internal: true }, false, 1000],
    // By the id alone, so a new login can't miss a field for it.
    ["tester-", {}, false, 10],
    ["tester-", { tester: true, daysFromFirstUse: 14 }, false, 10],
  ]) {
    const subscriptionId = prefix + randomUUID();
    await db
      .collection("subscriptions")
      .doc(randomUUID())
      .set({
        email,
        subscriptionId,
        ...(fields.daysFromFirstUse
          ? {}
          : { expiresAt: new Date(Date.now() + 86_400_000) }),
        ...fields,
      });
    const caller = await resolveCaller({ email, subscriptionId });
    assert.equal(notCounted(caller), !counted, prefix);
    assert.equal(dailyLimit(caller), limit, prefix);
  }
  assert.equal(notCounted({ kind: "preview" }), false);
});

local("nobody can queue reminder mails from outside", async () => {
  const res = await fetch(
    `http://${process.env.FIRESTORE_EMULATOR_HOST}/v1/projects/demo-refunds/databases/(default)/documents/wrappedReminders`,
    {
      method: "POST",
      body: JSON.stringify({
        fields: {
          email: { stringValue: "victim@example.com" },
          locale: { stringValue: "en" },
          notifyAt: { timestampValue: new Date().toISOString() },
        },
      }),
    },
  );
  assert.equal(res.status, 403);
});

local("a login can start its days at the first use", async () => {
  const add = async (fields) => {
    const subscriptionId = `sub_${randomUUID()}`;
    const ref = db.collection("subscriptions").doc(randomUUID());
    await ref.set({ email: "max@example.com", subscriptionId, ...fields });
    return { ref, use: (email) => lookupSubscription(email, subscriptionId) };
  };
  const right = "max@example.com";
  const login = await add({ daysFromFirstUse: 14 });
  const unused = await add({ daysFromFirstUse: 14 });

  // A wrong email is no use.
  assert.equal((await login.use("eve@example.com")).isValid, false);
  assert.equal((await login.ref.get()).get("expiresAt"), undefined);

  const before = Date.now();
  const uses = await Promise.all([login.use(right), login.use(right)]);
  uses.push(await login.use(right));
  const [end, ...others] = uses.map((use) => use.expiresAt);
  assert.ok(uses.every((use) => use.isValid && use.plan === "pro"));
  assert.deepEqual(others, [end, end]);
  const days = (Date.parse(end) - before) / 86_400_000;
  assert.ok(days >= 14 && days < 14.001, `${days} days`);
  assert.equal((await unused.ref.get()).get("expiresAt"), undefined);

  // Over, or switched off before anyone used it: it doesn't start again.
  for (const { ref, use } of [login, unused]) {
    await ref.update({ expiresAt: new Date(Date.now() - 1000) });
    assert.match((await use(right)).message, /expired/);
  }

  // A payment whose webhook hasn't written the end yet still has to wait.
  const paying = await add({});
  assert.equal((await paying.use(right)).isValid, false);
  assert.equal((await paying.ref.get()).get("expiresAt"), undefined);
});
