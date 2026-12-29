// Refunds through the signed webhook, on a dedicated local Firestore emulator.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import {
  emulator,
  managedSale,
  refundSale,
  signedWebhook,
  warnedSale,
} from "./fixtures/warnings.mjs";

const require = createRequire(import.meta.url);
const { db } = require("../lib/firebase");
const reporting = require("../lib/analytics/measurementProtocol");
const {
  lookupSubscription,
  lookupActiveSubscriptionByEmail,
} = require("../lib/stripe/verifySubscription");

const local = (name, fn) => test(name, { skip: !emulator }, fn);
const paid = "invoice.payment_succeeded";

/** One customer at a time, with the webhook's Stripe reads and no GA4. */
function shop(t) {
  let f;
  t.mock.method(reporting, "sendPurchaseEvent", async () => {});
  const deliver = signedWebhook(t, () => f);
  return {
    deliver,
    use(sale) {
      f = sale;
      f.stripe.customers = {
        retrieve: async () => ({ email: f.email, name: "Sample" }),
      };
      f.invoice.subtotal = f.invoice.amount_paid;
      f.invoice.parent.subscription_details.metadata = {
        ...f.invoice.parent.subscription_details.metadata,
        ga_client_id: "mock",
      };
      f.invoice.lines.data[0].period = { end: f.invoice.created + 31 * 86400 };
      return f;
    },
  };
}

async function hasAccess(f) {
  const { isValid } = await lookupSubscription(f.email, f.subscription);
  const app = await lookupActiveSubscriptionByEmail(f.email);
  assert.equal(!!app, isValid);
  return isValid;
}

const mails = async (f) =>
  (await db.collection("mail").where("to", "==", f.email).get()).size;

local(
  "Dashboard and Managed Payments refunds end access, and a late failure restores it",
  async (t) => {
    const { deliver, use } = shop(t);
    for (const sale of [warnedSale, managedSale]) {
      const f = use(sale("renewal"));
      assert.equal(await deliver(paid, f.invoice), 200);
      assert.equal(await hasAccess(f), true);

      const refund = refundSale(f, { status: "pending" });
      const pending = { ...refund };
      assert.equal(await deliver("refund.created", pending), 200);
      assert.equal(await hasAccess(f), true);

      refund.status = "succeeded";
      await deliver("refund.updated", refund, { account: "acct_other" });
      await deliver("refund.updated", refund, { livemode: true });
      assert.equal(
        await deliver("refund.updated", refund, { secret: "x" }),
        400,
      );
      assert.equal(await hasAccess(f), true);

      const { list } = f.stripe.refunds;
      f.stripe.refunds.list = async () => {
        throw Error("offline");
      };
      assert.equal(await deliver("refund.updated", refund), 500);
      f.stripe.refunds.list = list;
      // Stripe's retry, a duplicate, and the first event arriving again.
      for (const [type, object] of [
        ["refund.updated", refund],
        ["refund.updated", refund],
        ["refund.created", pending],
        [paid, f.invoice],
      ]) {
        assert.equal(await deliver(type, object), 200);
        assert.equal(await hasAccess(f), false, type);
      }

      assert.deepEqual(f.planChanges, [{ cancel_at_period_end: true }]);

      refund.status = "failed";
      assert.equal(await deliver("refund.failed", refund), 200);
      assert.equal(await hasAccess(f), true);
      assert.equal(f.plan.cancel_at_period_end, true);
      assert.equal(f.calls.length, 0);
      assert.equal(await mails(f), 0);
    }
  },
);

local(
  "refunding an older invoice or part of the latest one keeps access",
  async (t) => {
    const { deliver, use } = shop(t);
    const f = use(warnedSale("renewal"));
    await deliver(paid, f.invoice);
    const part = refundSale(f, { amount: 1 });
    assert.equal(await deliver("refund.created", part), 200);
    assert.equal(await hasAccess(f), true);
    await deliver(paid, {
      ...f.invoice,
      id: "in_newer" + f.invoice.id.slice(3),
      created: f.invoice.created + 1,
    });
    const rest = refundSale(f, { amount: f.invoice.amount_paid - 1 });
    assert.equal(await deliver("refund.created", rest), 200);
    assert.equal(await hasAccess(f), true);
    assert.equal(f.planChanges.length, 0);
  },
);

local(
  "a refund that arrives before its paid invoice still ends access",
  async (t) => {
    const { deliver, use } = shop(t);
    const f = use(managedSale());
    // A plan paid for a year: it must not go on by the month either.
    f.invoice.lines.data[0].pricing.price_details.price = "price_pro_year";
    const refund = refundSale(f);
    assert.equal(await deliver("refund.created", refund), 200);
    for (const again of [1, 2]) {
      assert.equal(await deliver(paid, f.invoice), 200);
      assert.equal(await hasAccess(f), false, `delivery ${again}`);
    }
    assert.deepEqual(f.planChanges, [{ cancel_at_period_end: true }]);
    // No "you now have access" mail with a login that doesn't work.
    assert.equal(await mails(f), 0);

    // Resumed by the customer: the next month is a new payment.
    f.invoice.lines.data[0].pricing.price_details.price = "price_pro";
    f.refunds.length = 0;
    const next = { ...f.invoice, id: "in_next" + f.invoice.id.slice(3) };
    next.created += 31 * 86400;
    next.billing_reason = "subscription_cycle";
    f.payment.invoice = next.id;
    f.stripe.invoicePayments.list = async () => ({ data: [f.payment] });
    assert.equal(await deliver(paid, next), 200);
    assert.equal(await hasAccess(f), true);
  },
);

local(
  "overlapping success and failure events end on Stripe's latest answer",
  async (t) => {
    const { deliver, use } = shop(t);
    const f = use(warnedSale("renewal"));
    await deliver(paid, f.invoice);
    const refund = refundSale(f);
    const { list } = f.stripe.refunds;
    let failure;
    f.stripe.refunds.list = async () => {
      const answer = structuredClone(await list());
      if (!failure) {
        // It fails while the first event still holds the older answer.
        refund.status = "failed";
        failure = deliver("refund.failed", { ...refund });
        await new Promise((done) => setTimeout(done, 500));
      }
      return answer;
    };
    assert.equal(await deliver("refund.updated", { ...refund }), 200);
    assert.equal(await failure, 200);
    assert.equal(await hasAccess(f), true);
  },
);
