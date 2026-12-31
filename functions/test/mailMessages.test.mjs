// Run with `npm run build && npm test` in functions/.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const {
  feedbackMessage,
  pdfConfirmationMessage,
  replyAddress,
  subscriptionConfirmationMessage,
  subscriptionIdMessage,
} = require("../lib/mailMessages");

test("feedback from the site can't inject HTML or headers", () => {
  const m = feedbackMessage({
    name: "Eve<script>\r\nBcc: x@y.z",
    text: "<img src=x onerror=alert(1)>",
    rating: 5,
    locale: "de",
    email: "eve@example.com",
  });
  assert.ok(!m.html.includes("<script>"));
  assert.ok(!m.html.includes("<img"));
  assert.ok(m.html.includes("&lt;img"));
  assert.ok(!/[\r\n]/.test(m.subject));
});

const subscription = {
  plan: "pro",
  customerName: "<b>Bob</b>",
  loginUrl: "https://whatsanalyze.com/subscribe?token=sub_1&email=a%40b.c",
  subscriptionId: "sub_1",
  amountPaid: "€4.99",
  renewalAmount: "€9.99",
  renewalDate: "January 13, 2027",
  site: "https://whatsanalyze.com",
};

test("the subscription mail escapes the customer's name and keeps the facts", () => {
  const m = subscriptionConfirmationMessage({ ...subscription, plan: "ultra" });
  assert.ok(m.html.includes("&lt;b&gt;Bob"));
  for (const part of [m.subject, m.text, m.html]) {
    assert.ok(part.includes("WhatsAnalyze Ultra"), part);
    assert.ok(!part.includes("WhatsAnalyze Pro"), part);
  }
  assert.ok(m.text.includes("<b>Bob</b>"), "plain text stays plain");
  for (const fact of ["€4.99", "€9.99", "January 13, 2027", "sub_1"]) {
    assert.ok(m.text.includes(fact) && m.html.includes(fact), fact);
  }
  assert.ok(
    m.html.includes(
      'href="https://whatsanalyze.com/subscribe?token=sub_1&amp;email=a%40b.c"',
    ),
  );
});

test("replyAddress keeps a plain address and drops anything that could add recipients", () => {
  assert.equal(replyAddress(" a@b.co "), "a@b.co");
  assert.equal(replyAddress("a@b.co, c@d.co"), undefined);
  assert.equal(replyAddress("Eve <a@b.co>"), undefined);
  assert.equal(replyAddress("nope"), undefined);
  assert.equal(replyAddress(undefined), undefined);
});

test("the forgotten-ID mail carries the ID and the escaped login link", () => {
  const m = subscriptionIdMessage({
    plan: "pro",
    loginUrl: "https://whatsanalyze.com/subscribe?token=sub_1&email=a%40b.c",
    subscriptionId: "sub_1",
  });
  assert.ok(m.text.includes("sub_1"));
  assert.ok(m.text.includes("token=sub_1&email=a%40b.c"));
  assert.ok(m.html.includes("token=sub_1&amp;email=a%40b.c"));
});

test("the subscription mail names the plan that was bought and promises no pause", () => {
  for (const plan of ["pro", "ultra"]) {
    const planName =
      plan === "ultra" ? "WhatsAnalyze Ultra" : "WhatsAnalyze Pro";
    const m = subscriptionConfirmationMessage({ ...subscription, plan });
    assert.equal(m.subject, `Subscription Confirmation - ${planName}`);
    const other = planName.endsWith("Ultra") ? "Pro" : "Ultra";
    for (const body of [m.text, m.html]) {
      assert.ok(body.includes(`Thank you for joining ${planName}.`));
      assert.ok(!body.includes(`WhatsAnalyze ${other}`));
      assert.ok(body.includes("You can cancel anytime"));
      // The way out without a login.
      assert.ok(body.includes(`${subscription.site}/cancel/`));
      assert.doesNotMatch(body, /pause/i);
    }
  }
});

test("both purchase mails carry the withdrawal information, the PDF's also the consent", () => {
  const pdf = {
    customerName: "",
    amountPaid: "€6.99",
    date: "December 29, 2026",
    reference: "pi_1",
    site: "https://whatsanalyze.com",
  };
  for (const [message, data] of [
    [subscriptionConfirmationMessage, subscription],
    [pdfConfirmationMessage, pdf],
  ]) {
    const m = message(data);
    for (const body of [m.text, m.html]) {
      for (const part of [
        "WhatsAnalyze GbR",
        "info@whatsanalyze.com",
        "Widerrufsbelehrung",
        "Muster-Widerrufsformular",
        "Withdrawal information",
        "https://whatsanalyze.com/withdrawal/",
        "https://whatsanalyze.com/de/withdrawal/",
      ]) {
        assert.ok(body.includes(part), part);
      }
    }
    // None given, as for every subscription: none is claimed.
    assert.ok(!m.text.includes("You agreed"));
  }
  const consent = { text: "Ich <stimme> zu.", at: "December 29, 2026" };
  const agreed = pdfConfirmationMessage({ ...pdf, consent });
  assert.ok(agreed.text.includes('(December 29, 2026): "Ich <stimme> zu."'));
  assert.ok(agreed.html.includes("Ich &lt;stimme&gt; zu."));
  const m = pdfConfirmationMessage(pdf);
  assert.ok(m.text.startsWith("Thank you!"));
  assert.ok(m.text.includes("€6.99") && m.text.includes("pi_1"));
  // Addresses are links, without the full stop that follows one.
  for (const path of [
    "/withdrawal/",
    "/de/withdrawal/",
    "/impressum/#kaeufe",
  ]) {
    const url = `https://whatsanalyze.com${path}`;
    assert.ok(m.html.includes(`<a href="${url}">${url}</a>`), url);
  }
});
