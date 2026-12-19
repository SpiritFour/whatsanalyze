// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  feedbackMessage,
  purchaseReceiptMessage,
  replyAddress,
  subscriptionConfirmationMessage,
} from "../src/mailMessages.ts";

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
  customerName: "<b>Bob</b>",
  loginUrl: "https://whatsanalyze.com/subscribe?token=sub_1&email=a%40b.c",
  subscriptionId: "sub_1",
  amountPaid: "€4.99",
  renewalAmount: "€9.99",
  renewalDate: "January 13, 2027",
};

test("the subscription mail escapes the customer's name and keeps the facts", () => {
  const m = subscriptionConfirmationMessage(subscription);
  assert.ok(m.html.includes("&lt;b&gt;Bob"));
  assert.ok(!m.html.includes("/refund/") && !m.text.includes("/refund/"));
  assert.doesNotMatch(m.html + m.text, /Help with your purchase/);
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

for (const [locale, label] of [
  ["en", "Help with your purchase"],
  ["de", "Hilfe zum Kauf"],
]) {
  test(`all ${locale} receipts end with one secondary purchase help link`, () => {
    const prefix = locale === "en" ? "" : "/" + locale;
    const url = `https://shop.example.test${prefix}/refund/#purchase=example`;
    const help = { locale, url };
    for (const [mail, facts] of [
      [purchaseReceiptMessage("pdf", help), ["full chat PDF", "download"]],
      [
        subscriptionConfirmationMessage(subscription, help),
        [
          "Open your account",
          "Charged today",
          "Renews on",
          "Manage Subscription",
          "WhatsAnalyze Team",
        ],
      ],
      [
        purchaseReceiptMessage("renewal", help),
        ["has renewed", "Manage Subscription"],
      ],
    ]) {
      assert.doesNotMatch(mail.subject, /refund|help|hilfe/i);
      for (const body of [mail.html, mail.text]) {
        assert.equal(body.split(url).length, 2);
        assert.equal(body.split(label).length, 2);
        assert.doesNotMatch(body.replace(url, ""), /refund|erstattung/i);
        for (const fact of facts)
          assert.ok(body.split(label)[0].includes(fact), fact);
      }
      assert.ok(mail.text.endsWith(`\n\n${label}\n${url}`));
      const footer = mail.html.slice(mail.html.lastIndexOf("<a "));
      assert.ok(footer.startsWith(`<a href="${url}"`));
      assert.match(footer, /text-decoration:underline/);
      assert.ok(footer.includes(`>${label}</a>`));
      assert.match(footer, /<\/a><\/p>\s*(<\/body><\/html>)?$/);
    }
  });
}

test("replyAddress keeps a plain address and drops anything that could add recipients", () => {
  assert.equal(replyAddress(" a@b.co "), "a@b.co");
  assert.equal(replyAddress("a@b.co, c@d.co"), undefined);
  assert.equal(replyAddress("Eve <a@b.co>"), undefined);
  assert.equal(replyAddress("nope"), undefined);
  assert.equal(replyAddress(undefined), undefined);
});
