import { test } from "node:test";
import assert from "node:assert/strict";
import { randomBytes, randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { emulator } from "./fixtures/warnings.mjs";

const require = createRequire(import.meta.url);
const { db } = require("../lib/firebase");
const { issueInvite, grantRef } = require("../lib/trial/access");
const { handleTrial, webTrial } = require("../lib/trial/webTrial");
const { resolveCaller } = require("../lib/ai/credentials");
const { dailyLimit } = require("../lib/ai/analyzeChatAi");
const local = (name, fn) => test(name, { skip: !emulator }, fn);
const id = () => "trial_" + randomBytes(32).toString("hex");
const email = randomUUID() + "@example.test";
const day = 86400000;

test("no client duration, extra fields, invalid rating, large text or invalid code", async () => {
  const request = {
    email,
    subscriptionId: id(),
    action: "feedback",
    useful: 5,
    easy: 4,
    comment: "",
  };
  for (const patch of [
    { days: 4 },
    { transcript: "x" },
    { useful: 6 },
    { easy: 0 },
    { comment: "x".repeat(1001) },
    { action: "redeem", code: "bad" },
  ])
    await assert.rejects(handleTrial({ ...request, ...patch }), {
      code: "invalid-argument",
    });
  await assert.rejects(issueInvite(email, 15));
});

local(
  "only one browser wins, Pro ends at expiry, one private response remains possible for a week",
  async () => {
    const { code } = await issueInvite(email);
    const redeem = (subscriptionId, address = email) =>
      handleTrial({ action: "redeem", email: address, subscriptionId, code });
    assert.equal(await redeem(id(), "other@example.test"), null);
    const ids = [id(), id()];
    const start = Date.now();
    const results = await Promise.all(ids.map((value) => redeem(value)));
    assert.equal(results.filter(Boolean).length, 1);
    const grant = results.find(Boolean);
    assert.ok(
      grant.expiresAt >= start + 3 * day &&
        grant.expiresAt <= Date.now() + 3 * day,
    );
    assert.equal(grant.feedbackUntil, grant.expiresAt + 7 * day);
    const subscriptionId = ids[results.indexOf(grant)];
    const login = { email, subscriptionId };
    assert.equal(await redeem(subscriptionId), null);
    const caller = await resolveCaller(login);
    assert.equal(caller.kind, "web");
    assert.equal(caller.plan, "pro");
    assert.equal(dailyLimit(caller), dailyLimit({ plan: "pro" }));
    assert.notEqual(caller.allowanceId, subscriptionId);
    assert.deepEqual(
      await resolveCaller({ ...login, email: email.toUpperCase() }),
      caller,
    );
    await assert.rejects(
      resolveCaller({ ...login, email: "other@example.test" }),
      /not_subscribed/,
    );
    const ref = grantRef(email, subscriptionId);
    await ref.update({ expiresAt: Date.now() });
    await assert.rejects(resolveCaller(login), /not_subscribed/);
    const comment = randomUUID();
    const feedback = {
      action: "feedback",
      ...login,
      useful: 4,
      easy: 5,
      comment,
    };
    assert.equal(
      await handleTrial({ ...feedback, subscriptionId: id() }),
      null,
    );
    const responses = await Promise.all([
      handleTrial(feedback),
      handleTrial(feedback),
    ]);
    assert.ok(responses.every((result) => result.sent && !result.comment));
    const docs = await db
      .collection("trialFeedback")
      .where("comment", "==", comment)
      .get();
    assert.equal(docs.size, 1);
    assert.deepEqual(Object.keys(docs.docs[0].data()).sort(), [
      "comment",
      "easy",
      "expireAt",
      "receivedAt",
      "useful",
    ]);
    await ref.update({ feedbackUntil: Date.now() });
    assert.equal(await handleTrial(feedback), null);
    assert.equal(await handleTrial({ action: "status", ...login }), null);
  },
);

local(
  "configurable length and stale invite rejected before TTL cleanup",
  async (t) => {
    const { code, expireAt } = await issueInvite(email, 5, 1);
    const request = { action: "redeem", email, subscriptionId: id(), code };
    const now = t.mock.method(Date, "now", () => expireAt.getTime());
    assert.equal(await handleTrial(request), null);
    now.mock.restore();
    const grant = await handleTrial(request);
    assert.ok(Math.abs(grant.expiresAt - Date.now() - 5 * day) < 10000);
  },
);

local("trial collections deny client get, list and writes", async () => {
  for (const collection of ["trialInvites", "trialGrants", "trialFeedback"]) {
    const url =
      "http://" +
      process.env.FIRESTORE_EMULATOR_HOST +
      "/v1/projects/demo-refunds/databases/(default)/documents/" +
      collection;
    for (const [path, opts] of [
      ["", {}],
      ["/known", {}],
      ["/known", { method: "PATCH", body: '{"fields":{}}' }],
    ])
      assert.equal((await fetch(url + path, opts)).status, 403);
  }
});

local("a throttled browser cannot redeem", async () => {
  const { opaqueId } = require("../lib/app/entitlement");
  const { today, ipOf } = require("../lib/app/unlock");
  const secret = "x".repeat(32);
  process.env.APP_ENTITLEMENT_SECRET = secret;
  const request = {
    rawRequest: { headers: {}, ip: "192.0.2.9" },
    data: {
      action: "redeem",
      email,
      subscriptionId: id(),
      code: (await issueInvite(email)).code,
    },
  };
  const counter = opaqueId(secret, "trial-ip", today(), ipOf(request));
  await db
    .collection("appUnlockLimits")
    .doc(counter)
    .set({ since: Date.now(), count: 60 });
  await assert.rejects(webTrial.run(request), { code: "resource-exhausted" });
});
