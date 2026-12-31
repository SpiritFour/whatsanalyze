// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  feedbackMessage,
  replyAddress,
  subscriptionConfirmationMessage,
  subscriptionIdMessage,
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

test("the subscription mail escapes the customer's name and keeps the facts", () => {
  const m = subscriptionConfirmationMessage({
    plan: "ultra",
    customerName: "<b>Bob</b>",
    loginUrl: "https://whatsanalyze.com/subscribe?token=sub_1&email=a%40b.c",
    subscriptionId: "sub_1",
    amountPaid: "€4.99",
    renewalAmount: "€9.99",
    renewalDate: "January 13, 2027",
  });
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
