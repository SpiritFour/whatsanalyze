// Who counts as a tester, and the one answer a tester login can send, against
// the local Firestore emulator. CI runs it; `npm test` alone skips most of it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { emulator } from "./fixtures/warnings.mjs";

const require = createRequire(import.meta.url);
const { db } = require("../lib/firebase");
const {
  handleTesterFeedback,
  testerFeedback,
} = require("../lib/tester/testerFeedback");
const { deleteExpiredWithdrawals } = require("../lib/withdrawal/retention");
const local = (name, fn) => test(name, { skip: !emulator }, fn);

const DAY = 86_400_000;
const answers = (patch) => ({
  useful: 4,
  easy: 5,
  realChat: true,
  whyNoChat: "",
  wouldPay: false,
  comment: "",
  ...patch,
});
const add = async (fields) => {
  const login = {
    email: "tester@example.com",
    subscriptionId: `tester-${randomUUID()}`,
  };
  const ref = db.collection("subscriptions").doc(randomUUID());
  await ref.set({ ...login, ...fields });
  return { login, ref };
};
const inDays = (days) => new Date(Date.now() + days * DAY);
const responses = (comment) =>
  db.collection("testerFeedback").where("comment", "==", comment).get();

test("anything but the questions' answers is refused", async () => {
  const login = { email: "tester@example.com", subscriptionId: "tester-x" };
  for (const input of [
    null,
    { ...login, email: "no address" },
    { ...login, subscriptionId: { a: 1 } },
    { ...login, transcript: "x" },
    { ...login, answers: {} },
    { ...login, answers: answers({ useful: 6 }) },
    { ...login, answers: answers({ easy: 0 }) },
    { ...login, answers: answers({ realChat: "yes" }) },
    { ...login, answers: answers({ whyNoChat: "x".repeat(501) }) },
    { ...login, answers: answers({ comment: "x".repeat(1001) }) },
    { ...login, answers: answers({ transcript: "x" }) },
  ])
    await assert.rejects(handleTesterFeedback(input), {
      code: "invalid-argument",
    });
});

local("only a login marked as a tester's can ask or answer", async () => {
  const comment = randomUUID();
  const refused = async (login) => {
    assert.equal(await handleTesterFeedback(login), null);
    assert.equal(
      await handleTesterFeedback({ ...login, answers: answers({ comment }) }),
      null,
    );
  };
  // A customer, also one whose id looks like a tester's, and our demo login.
  await refused((await add({ expiresAt: inDays(5) })).login);
  await refused((await add({ expiresAt: inDays(5), tester: "true" })).login);
  await refused((await add({ expiresAt: inDays(5), internal: true })).login);
  // A tester's id with another email, and an id nobody has.
  const { login } = await add({ expiresAt: inDays(5), tester: true });
  await refused({ ...login, email: "eve@example.com" });
  await refused({ ...login, subscriptionId: "tester-unknown" });
  assert.equal((await responses(comment)).size, 0);

  // The email in any case, like the login itself.
  const { tester } = await testerFeedback.run({
    data: { ...login, email: "Tester@Example.com", answers: null },
  });
  assert.equal(tester.sent, false);
  assert.equal(tester.feedbackUntil, tester.expiresAt + 7 * DAY);
});

local("an unused login starts its days, for its tester only", async () => {
  const { login, ref } = await add({ daysFromFirstUse: 14, tester: true });
  await handleTesterFeedback({ ...login, email: "eve@example.com" });
  assert.equal((await ref.get()).get("expiresAt"), undefined);
  const { expiresAt } = await handleTesterFeedback(login);
  assert.ok(Math.abs(expiresAt - inDays(14)) < 10_000);
  assert.equal((await ref.get()).get("expiresAt").toMillis(), expiresAt);
});

local("one answer per login, without the login in it", async () => {
  const { login, ref } = await add({ expiresAt: inDays(5), tester: true });
  const comment = randomUUID();
  const sent = { ...login, answers: answers({ comment }) };
  const both = await Promise.all([
    handleTesterFeedback(sent),
    handleTesterFeedback(sent),
  ]);
  assert.ok(both.every((tester) => tester.sent));
  assert.equal((await handleTesterFeedback(login)).sent, true);

  const { docs } = await responses(comment);
  assert.equal(docs.length, 1);
  const { receivedAt, expireAt, ...stored } = docs[0].data();
  assert.deepEqual(stored, answers({ comment }));
  assert.equal(expireAt.toMillis() - receivedAt.toMillis(), 90 * DAY);
  // The login itself still works as before.
  const { feedbackSent, expiresAt } = (await ref.get()).data();
  assert.equal(feedbackSent, true);
  assert.ok(expiresAt.toMillis() > Date.now());
});

local("the reason is kept only without a real chat", async () => {
  for (const [realChat, kept] of [
    [false, "too private"],
    [true, ""],
  ]) {
    const { login } = await add({ expiresAt: inDays(5), tester: true });
    const comment = randomUUID();
    await handleTesterFeedback({
      ...login,
      answers: answers({ realChat, whyNoChat: "too private", comment }),
    });
    const [doc] = (await responses(comment)).docs;
    assert.equal(doc.get("whyNoChat"), kept);
  }
});

local("feedback stays open for seven days after the login's end", async () => {
  const open = await add({ expiresAt: inDays(-6.9), tester: true });
  const sent = { ...open.login, answers: answers() };
  assert.equal((await handleTesterFeedback(sent)).sent, true);
  const closed = await add({ expiresAt: inDays(-7.1), tester: true });
  assert.equal(
    await handleTesterFeedback({ ...closed.login, answers: answers() }),
    null,
  );
});

local("old answers are deleted at night, newer ones stay", async () => {
  const feedback = db.collection("testerFeedback");
  const [old, kept] = [feedback.doc(randomUUID()), feedback.doc(randomUUID())];
  await old.set({ expireAt: inDays(-1) });
  await kept.set({ expireAt: inDays(1) });
  await deleteExpiredWithdrawals.run({});
  assert.equal((await old.get()).exists, false);
  assert.equal((await kept.get()).exists, true);
});

local("nobody can read or write the answers from outside", async () => {
  const url = `http://${process.env.FIRESTORE_EMULATOR_HOST}/v1/projects/demo-refunds/databases/(default)/documents/testerFeedback`;
  for (const [path, options] of [
    ["", {}],
    ["/known", {}],
    ["/known", { method: "PATCH", body: '{"fields":{}}' }],
  ])
    assert.equal((await fetch(url + path, options)).status, 403);
});
