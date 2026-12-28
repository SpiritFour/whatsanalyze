import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import {
  bothSettings,
  cardSettings,
  warnedLink,
  warnedSale,
} from "./fixtures/warnings.mjs";

const require = createRequire(import.meta.url);
const { warningPolicy, warningPurchase } = require("../lib/fraud/policy");

const check = (f, settings = cardSettings, since = 0) =>
  warningPurchase(f.stripe, f.event, warningPolicy(settings, false), since);

test("valid settings default to automatic refunds only for confirmed classes and the configured mode", () => {
  for (const settings of [cardSettings, bothSettings]) {
    const enabled = { ...settings, autoRefunds: true, maxEurCents: 1000 };
    assert.deepEqual(warningPolicy(settings, false), enabled);
    assert.deepEqual(
      warningPolicy({ ...settings, autoRefunds: true }, false),
      enabled,
    );
    assert.equal(warningPolicy(settings, true), undefined);
  }
});

test("false, malformed or incomplete settings never enable warning refunds", () => {
  for (const bad of [null, {}, false, { inbox: cardSettings.inbox }])
    assert.equal(warningPolicy(bad, false), undefined);
  for (const change of [
    { autoRefunds: "true" },
    { autoRefunds: "false" },
    { autoRefunds: null },
    { autoRefunds: 0 },
    { autoRefunds: 1 },
    { autoRefund: true },
    { autoRefunds: false },
    { plainCardLiability: "unknown" },
    { plainCardLiability: undefined },
    { linkCardLiability: "unknown" },
    { linkCardLiability: "varies" },
    { linkCardLiability: true },
    { linkCardLiability: null },
    { accountId: "" },
    { accountId: undefined },
    { inbox: undefined },
    { inbox: "public@example.test,other@example.test" },
    { livemode: true },
    { livemode: undefined },
    { maxEurCents: 0 },
    { maxEurCents: 10.1 },
    { maxEurCents: "1000" },
    { maxEurCent: 1 },
  ])
    assert.equal(
      warningPolicy({ ...cardSettings, ...change }, false),
      undefined,
    );
});

test("even a matching actionable warning is too old after deduplication markers expire", async () => {
  for (const f of [warnedSale(), warnedLink()]) {
    const stale = Math.floor(Date.now() / 1000) - 181 * 86400;
    f.charge.created = f.warning.created = f.event.data.object.created = stale;
    assert.equal(await check(f, bothSettings), null);
  }
});

test("the EUR cap is inclusive and applies to the actual captured total", async () => {
  for (const kind of ["pdf", "subscription", "renewal"]) {
    const f = warnedSale(kind);
    const purchase = await check(f);
    assert.equal(purchase.kind, kind);
    assert.equal(purchase.source, f.source);
    assert.equal(purchase.intent, f.pi.id);
    assert.equal(purchase.amount, 1000);
    assert.equal(await check(warnedSale(kind, 1001)), null);
    assert.equal(await check(f, { ...cardSettings, maxEurCents: 999 }), null);
    assert.equal(
      (
        await check(warnedSale(kind, 1001), {
          ...cardSettings,
          maxEurCents: 1001,
        })
      ).amount,
      1001,
    );
    assert.equal(await check(f, cardSettings, f.charge.created), null);
    f.session.presentment_details = {
      presentment_currency: "cad",
      presentment_amount: 1500,
    };
    assert.equal(await check(f), null);
  }
  const f = warnedSale("pdf", 1);
  f.card.brand = f.card.network = "mastercard";
  f.card.funding = "debit";
  assert.equal((await check(f)).amount, 1);
  assert.equal(await check(warnedSale("pdf", 0)), null);
});

test("card-funded Link requires its own liability confirmation for either integration", async () => {
  const linkOnly = { ...bothSettings };
  delete linkOnly.plainCardLiability;
  assert.equal(await check(warnedSale(), linkOnly), null);
  for (const form of ["direct", "wallet"]) {
    const f = warnedLink(form);
    assert.equal(await check(f, cardSettings), null);
    assert.equal((await check(f, linkOnly)).charge, f.charge.id);
    assert.equal((await check(f, bothSettings)).amount, 1000);
    assert.equal(await check(f, bothSettings, f.charge.created), null);
    assert.equal(
      await check(warnedLink(form, "pdf", 1001), bothSettings),
      null,
    );
    assert.equal(
      await check(f, { ...bothSettings, accountId: "acct_other" }),
      null,
    );
    f.warning.actionable = false;
    assert.equal(await check(f, bothSettings), null);
  }
});

test("unknown, non-card, or conflicting Link evidence goes to review even with both confirmations", async () => {
  for (const form of ["direct", "wallet"]) {
    for (const group of [
      undefined,
      null,
      "card",
      "lfsg_001",
      "lfsg_002",
      "lfsg_003",
      "lfsg_004",
      "lfsg_999",
    ]) {
      const f = warnedLink(form);
      f.link.funding_source_group = group;
      assert.equal(await check(f, bothSettings), null, String(group));
    }
    for (const change of [
      (f) => (f.link.three_d_secure = { result: "authenticated" }),
      (f) => (f.link.network_token = { used: true }),
      (f) => (f.pi.managed_payments = { enabled: true }),
      (f) => (f.charge.payment_method_details.paypal = {}),
    ]) {
      const f = warnedLink(form);
      change(f);
      assert.equal(await check(f, bothSettings), null, String(change));
    }
  }
  for (const change of [
    (f) => (f.charge.payment_method_details.card = f.card),
    (f) => delete f.charge.payment_method_details.link,
    (f) => (f.pi.payment_method_types = ["card"]),
  ]) {
    const f = warnedLink();
    change(f);
    assert.equal(await check(f, bothSettings), null, String(change));
  }
  for (const change of [
    (f) => (f.charge.payment_method_details.link = f.link),
    (f) => (f.card.wallet.type = "apple_pay"),
    (f) => (f.card.wallet.google_pay = {}),
    (f) => (f.card.wallet.dynamic_last4 = "0000"),
    (f) => (f.card.brand = f.card.network = "link"),
    (f) => (f.card.funding = "unknown"),
    (f) => (f.card.three_d_secure = { result: "authenticated" }),
    (f) => (f.card.network_token.used = true),
    (f) => delete f.card.network_token,
  ]) {
    const f = warnedLink("wallet");
    change(f);
    assert.equal(await check(f, bothSettings), null, String(change));
  }
});

test("other wallets, possible liability shifts and unknown coverage need review", async () => {
  for (const change of [
    (f) => (f.charge.payment_method_details.link = {}),
    (f) => (f.card.brand = f.card.network = "link"),
    (f) => (f.card.wallet = { type: "link" }),
    (f) => (f.card.wallet = { type: "apple_pay" }),
    (f) => delete f.card.wallet,
    (f) => (f.card.three_d_secure = { result: "authenticated" }),
    (f) => (f.card.three_d_secure = { result: "attempt_acknowledged" }),
    (f) => (f.card.three_d_secure = { result: "failed" }),
    (f) => delete f.card.three_d_secure,
    (f) => delete f.card.network_token,
    (f) => (f.card.network_token.used = true),
    (f) => (f.card.funding = "unknown"),
    (f) => (f.card.brand = "unknown"),
    (f) => (f.card.network = null),
    (f) => (f.card.moto = true),
    (f) => (f.charge.payment_method_details = { type: "card" }),
  ]) {
    const f = warnedSale();
    change(f);
    assert.equal(await check(f, bothSettings), null, String(change));
  }
});

test("only one verified direct payment with a fresh actionable warning, no refund or dispute", async () => {
  for (const change of [
    (f) => (f.event.data.object.payment_intent = null),
    (f) => (f.event.data.object.charge = null),
    (f) => (f.session.payment_status = "unpaid"),
    (f) => (f.session.mode = "setup"),
    (f) => (f.pi.payment_method = "pm_other"),
    (f) => (f.charge.payment_method_details.type = "unexpected"),
    (f) => (f.session.managed_payments = { enabled: true }),
    (f) => (f.session.line_items.has_more = true),
    (f) => (f.pi.status = "requires_capture"),
    (f) => f.pi.amount_received--,
    (f) => (f.pi.currency = "usd"),
    (f) => (f.pi.transfer_data = {}),
    (f) => (f.charge.payment_intent = "pi_other"),
    (f) => (f.charge.payment_method_details = null),
    (f) => (f.charge.livemode = true),
    (f) => (f.event.account = "acct_other"),
    (f) => (f.event.context = "acct_other"),
    (f) => (f.event.livemode = true),
    (f) => (f.event.data.object.actionable = false),
    (f) => (f.warning.actionable = false),
    (f) => delete f.warning.actionable,
    (f) => (f.warning.charge = "ch_other"),
    (f) => (f.warning.payment_intent = "pi_other"),
    (f) => (f.warning.livemode = true),
    (f) => (f.warning.id = "issfr_other"),
    (f) => f.warning.created--,
    (f) => (f.charge.id = "ch_other"),
    (f) => (f.charge.disputed = true),
    (f) => (f.charge.refunded = true),
    (f) => (f.charge.amount_refunded = 1),
    (f) => (f.charge.captured = false),
    (f) => f.charge.amount_captured--,
    (f) => (f.session.currency = f.pi.currency = f.charge.currency = "usd"),
    (f) => (f.session.currency_conversion = { source_currency: "usd" }),
    ...["session", "pi", "charge"].map(
      (key) => (f) =>
        (f[key].presentment_details = {
          presentment_currency: "usd",
          presentment_amount: 900,
        }),
    ),
    (f) => (f.charge.transfer = "tr_transfer"),
    (f) => (f.charge.review = "prv_pending"),
    (f) => (f.pi.application = "ca_other"),
    (f) => (f.pi.customer = "cus_other"),
    (f) => (f.pi.latest_charge = null),
    (f) => (f.session.payment_link = "plink_external"),
    (f) => (f.session.success_url = "https://other.example.test/"),
    (f) => (f.session.line_items.data[0].price.id = "price_unknown"),
    (f) => f.refunds.push({ status: "pending" }),
    (f) => f.refunds.push({ status: "failed" }),
    (f) => (f.stripe.refunds.list = async () => ({ data: [], has_more: true })),
    (f) =>
      (f.stripe.disputes.list = async () => ({
        data: [{ status: "warning_needs_response" }],
        has_more: false,
      })),
    (f) => (f.stripe.disputes.list = async () => ({ data: [] })),
    (f) =>
      (f.stripe.invoicePayments.list = async () => ({
        data: [f.payment],
        has_more: false,
      })),
    (f) =>
      (f.stripe.checkout.sessions.list = async () => ({
        data: [f.session],
        has_more: true,
      })),
  ]) {
    const f = warnedSale();
    change(f);
    assert.equal(await check(f), null, String(change));
  }
  assert.equal(
    await check(warnedSale(), { ...cardSettings, accountId: "acct_other" }),
    null,
  );
  const f = warnedSale("renewal");
  f.payment.amount_paid--;
  assert.equal(await check(f), null);
});

test("a plan paid once a year is ours too", async () => {
  for (const price of ["price_pro_year", "price_ultra_year"]) {
    const f = warnedSale("subscription");
    f.invoice.lines.data[0].pricing.price_details.price = price;
    assert.equal((await check(f))?.price, price);
  }
});

test("a yearly price sells its plan, and an empty id sells nothing", () => {
  const { isYearlyPrice, planOfPrice } = require("../lib/stripe/common");
  assert.equal(planOfPrice("price_ultra_year"), "ultra");
  assert.equal(planOfPrice("price_pro_year"), "pro");
  assert.equal(isYearlyPrice("price_pro_year"), true);
  assert.equal(isYearlyPrice("price_ultra_year"), true);
  assert.equal(isYearlyPrice("price_ultra"), false);
  assert.equal(isYearlyPrice(""), false);
});

test("manual, split and mismatched subscription payments are ineligible", async () => {
  for (const change of [
    (f) => (f.invoice.billing_reason = "manual"),
    (f) => (f.invoice.lines = null),
    (f) => (f.invoice.amount_paid_off_stripe = 1),
    (f) => f.invoice.amount_paid--,
    (f) => (f.invoice.lines.data[0].pricing.price_details.price = "other"),
    (f) => (f.invoice.customer = "cus_other"),
    (f) => (f.invoice.parent.subscription_details.subscription = "sub_other"),
    (f) => (f.session.invoice = "in_other"),
    (f) => (f.payment.payment.type = "payment_record"),
    (f) => (f.payment.invoice = "in_wrong"),
    (f) => f.payment.amount_paid--,
    (f) => (f.payment.status = "open"),
    (f) =>
      (f.stripe.invoicePayments.list = async () => ({
        data: [f.payment, f.payment],
      })),
  ]) {
    const f = warnedSale("subscription");
    change(f);
    assert.equal(await check(f), null, String(change));
  }
});
