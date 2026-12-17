import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import {
  linkOptIn,
  optIn,
  warnedLink,
  warnedSale,
} from "./fixtures/warnings.mjs";

const require = createRequire(import.meta.url);
const {
  warningPolicy,
  warningPurchase,
} = require("../lib/refunds/warningPolicy");

const check = (f, settings = optIn, since = 0) =>
  warningPurchase(f.stripe, f.event, warningPolicy(settings, false), since);

test("only an explicit, mode-specific protected opt-in can enable refunds", () => {
  for (const bad of [null, {}, false, { inbox: optIn.inbox }])
    assert.equal(warningPolicy(bad, false), undefined);
  for (const change of [
    { autoRefunds: "true" },
    { autoRefunds: false },
    { plainCardLiability: "unknown" },
    { plainCardLiability: undefined },
    { linkCardLiability: "unknown" },
    { linkCardLiability: "varies" },
    { linkCardLiability: true },
    { linkCardLiability: null },
    { accountId: "" },
    { inbox: "public@example.test,other@example.test" },
    { livemode: true },
    { livemode: undefined },
    { maxEurCents: 0 },
    { maxEurCents: 10.1 },
    { maxEurCents: "1000" },
    { maxEurCent: 1 },
  ])
    assert.equal(warningPolicy({ ...optIn, ...change }, false), undefined);
  assert.equal(warningPolicy(optIn, false).maxEurCents, 1000);
  assert.equal(warningPolicy(optIn, true), undefined);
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
    assert.equal(await check(f, { ...optIn, maxEurCents: 999 }), null);
    assert.equal(
      (await check(warnedSale(kind, 1001), { ...optIn, maxEurCents: 1001 }))
        .amount,
      1001,
    );
    assert.equal(await check(f, optIn, f.charge.created), null);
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
  const linkOnly = { ...linkOptIn };
  delete linkOnly.plainCardLiability;
  assert.equal(await check(warnedSale(), linkOnly), null);
  for (const form of ["direct", "wallet"]) {
    const f = warnedLink(form);
    assert.equal(await check(f, optIn), null);
    assert.equal((await check(f, linkOnly)).charge, f.charge.id);
    assert.equal((await check(f, linkOptIn)).amount, 1000);
    assert.equal(await check(f, linkOptIn, f.charge.created), null);
    assert.equal(await check(warnedLink(form, "pdf", 1001), linkOptIn), null);
    assert.equal(
      await check(f, { ...linkOptIn, accountId: "acct_other" }),
      null,
    );
    f.warning.actionable = false;
    assert.equal(await check(f, linkOptIn), null);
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
      assert.equal(await check(f, linkOptIn), null, String(group));
    }
    for (const change of [
      (f) => (f.link.three_d_secure = { result: "authenticated" }),
      (f) => (f.link.network_token = { used: true }),
      (f) => (f.pi.managed_payments = { enabled: true }),
      (f) => (f.charge.payment_method_details.paypal = {}),
    ]) {
      const f = warnedLink(form);
      change(f);
      assert.equal(await check(f, linkOptIn), null, String(change));
    }
  }
  for (const change of [
    (f) => (f.charge.payment_method_details.card = f.card),
    (f) => delete f.charge.payment_method_details.link,
    (f) => (f.pi.payment_method_types = ["card"]),
  ]) {
    const f = warnedLink();
    change(f);
    assert.equal(await check(f, linkOptIn), null, String(change));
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
    assert.equal(await check(f, linkOptIn), null, String(change));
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
    assert.equal(await check(f, linkOptIn), null, String(change));
  }
});

test("only one verified direct payment with a fresh actionable warning, no refund or dispute", async () => {
  for (const change of [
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
    await check(warnedSale(), { ...optIn, accountId: "acct_other" }),
    null,
  );
  const f = warnedSale("renewal");
  f.payment.amount_paid--;
  assert.equal(await check(f), null);
});
