const {
  test,
  expect,
  stubCallable,
  stubCallableFailure,
  activeSubscription,
  paidSession,
} = require("./fixtures");

const token = "test_receipt_".repeat(12);
const grant = "g".repeat(43);
const receipt = "/refund/#purchase=" + token;
const review = "a".repeat(64);
const purchase = {
  kind: "renewal",
  amount: 1234,
  currency: "eur",
  paidAt: 1768900000,
};
const screenFits = async (page) => {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
};

test("a private link needs verification and a deliberate submission @mobile @ios", async ({
  page,
}) => {
  const requests = [];
  page.on("request", (r) => requests.push(r.url()));
  const code = await stubCallable(page, "requestRefund", { status: "sent" });
  await page.goto(receipt);
  await expect(page).toHaveURL(/\/refund\/$/);
  const panel = page.locator(".refund-panel");
  await expect(panel.getByRole("heading", { level: 1 })).toHaveText(
    "Help with your purchase",
  );
  await expect(panel).toContainText("Check your downloads");
  await expect(panel).toContainText("subscription ID");
  await expect(
    panel.getByRole("link", { name: "Contact support" }),
  ).toHaveAttribute("href", "mailto:support@whatsanalyze.com");
  await expect(panel.getByRole("heading", { level: 2 })).toHaveText(
    "Request a refund",
  );
  await screenFits(page);
  expect(code).toHaveLength(0);
  expect(requests.some((url) => url.includes(token))).toBe(false);
  await expect(page.locator("select#refund-reason")).toHaveCount(0);
  await page.getByRole("button", { name: "Email me a code" }).click();
  await expect(panel.getByRole("heading", { level: 1 })).toHaveText(
    "Request a refund",
  );
  await expect(page.getByLabel("Verification code")).toBeVisible();
  expect(code[0].postDataJSON().data).toEqual({
    action: "code",
    token,
    locale: "en",
  });

  await stubCallableFailure(page, "requestRefund", "invalid_code", {
    status: 403,
    code: "PERMISSION_DENIED",
  });
  await page.getByLabel("Verification code").fill("111111");
  await page.getByRole("button", { name: "Verify purchase" }).click();
  await expect(page.getByRole("alert")).toContainText("Check the code");
  const verification = await stubCallable(page, "requestRefund", {
    status: "verified",
    grant,
    ...purchase,
  });
  await page.getByLabel("Verification code").fill("123456");
  await page.getByRole("button", { name: "Verify purchase" }).click();
  await expect(page.locator(".payment")).toContainText("Subscription renewal");
  await expect(page.locator(".payment")).toContainText("12.34");
  expect(verification[0].postDataJSON().data).toEqual({
    action: "verify",
    token,
    code: "123456",
  });
  await expect(page.getByText(/does not cancel/)).toBeVisible();
  await expect(page.locator("#refund-reason option")).toHaveCount(7);
  const sends = await stubCallable(page, "requestRefund", {
    status: "received",
  });
  await page.getByRole("button", { name: "Send request" }).click();
  expect(sends).toHaveLength(0);
  await page.getByLabel(/Why are you/).selectOption("unrecognized");
  await page.getByLabel("Short explanation").fill("Synthetic note");
  await expect(page.getByLabel("Short explanation")).toHaveAttribute(
    "maxlength",
    "400",
  );
  await screenFits(page);
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.locator(".refund-panel").getByRole("status")).toContainText(
    "Request received",
  );
  expect(sends).toHaveLength(1);
  expect(sends[0].postDataJSON().data).toEqual({
    action: "submit",
    token,
    grant,
    reason: "unrecognized",
    note: "Synthetic note",
  });
  expect(
    await page.evaluate(() =>
      JSON.stringify([
        localStorage,
        sessionStorage,
        window.history.state,
        window.dataLayer,
      ]),
    ),
  ).not.toMatch(/test_receipt_|Synthetic note|gggggggg/);
  await page.reload();
  await expect(page.getByText(/App Store or PayPal/)).toBeVisible();
  expect(sends).toHaveLength(1);
});

test("a verified PDF request can omit the note and has no renewal prompt", async ({
  page,
}) => {
  await stubCallable(page, "requestRefund", { status: "sent" });
  await page.goto(receipt);
  await page.getByRole("button", { name: "Email me a code" }).click();
  await page.getByLabel("Verification code").fill("123456");
  await stubCallable(page, "requestRefund", {
    status: "verified",
    grant,
    ...purchase,
    kind: "pdf",
  });
  await page.getByRole("button", { name: "Verify purchase" }).click();
  await page.getByLabel(/Why are you/).selectOption("other");
  const portal = page.getByText(/does not cancel/);
  await expect(portal).toHaveCount(0);
  const sends = await stubCallable(page, "requestRefund", {
    status: "received",
  });
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText(/Request received/)).toBeVisible();
  expect(sends[0].postDataJSON().data.note).toBe("");
  await expect(portal).toHaveCount(0);
});

test("German purchase help leads straight to verification on a narrow phone @phone-only @mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await stubCallable(page, "getCheckoutSession", {
    ...paidSession,
    refundToken: token,
  });
  await page.goto("/de/?session_id=cs_example&payment_success=true");
  const link = page.getByRole("link", { name: "Hilfe zum Kauf" });
  await expect(link).toHaveAttribute("href", "/de" + receipt);
  await expect(link).toHaveAttribute("target", "_blank");
  const [help] = await Promise.all([page.waitForEvent("popup"), link.click()]);
  const panel = help.locator(".refund-panel");
  await expect(panel.getByRole("heading", { level: 1 })).toHaveText(
    "Hilfe zum Kauf",
  );
  await expect(help).toHaveURL(/\/de\/refund\/$/);
  await expect(
    panel.getByRole("link", { name: "Abo verwalten" }),
  ).toHaveAttribute("href", "/de/subscribe/");
  await expect(
    panel.getByRole("link", { name: "Support kontaktieren" }),
  ).toHaveAttribute("href", "mailto:support@whatsanalyze.com");
  await expect(panel.getByRole("heading", { level: 2 })).toHaveText(
    "Erstattung anfragen",
  );
  await screenFits(help);
  const code = await stubCallable(help, "requestRefund", { status: "sent" });
  await help.getByRole("button", { name: "Code per E-Mail erhalten" }).click();
  await help.getByLabel("Bestätigungscode").fill("123456");
  expect(code[0].postDataJSON().data).toEqual({
    token,
    action: "code",
    locale: "de",
  });
  await stubCallable(help, "requestRefund", {
    status: "verified",
    grant,
    ...purchase,
    kind: "pdf",
  });
  await help.getByRole("button", { name: "Kauf bestätigen" }).click();
  await expect(panel.getByRole("heading", { level: 1 })).toHaveText(
    "Erstattung anfragen",
  );
  await expect(
    help.getByLabel("Warum möchtest du eine Erstattung?"),
  ).toBeVisible();
  await expect(
    help.getByRole("button", { name: "Anfrage senden" }),
  ).toBeVisible();
  await screenFits(help);
});

test("expired link recovery keeps the buyer address private @mobile", async ({
  page,
}) => {
  const recovery = await stubCallable(page, "requestRefund", {
    status: "recovered",
  });
  await page.goto(receipt);
  await page.locator("#language-select").selectOption("de");
  await expect(page).toHaveURL(/\/de\/refund\/$/);
  await page.getByRole("button", { name: "Code per E-Mail erhalten" }).click();
  await expect(page.locator(".refund-panel").getByRole("status")).toContainText(
    "Link ist abgelaufen",
  );
  expect(recovery[0].postDataJSON().data).toEqual({
    action: "code",
    token,
    locale: "de",
  });
  await expect(page.locator("#refund-code")).toHaveCount(0);
  await screenFits(page);
});

test("missing and unsupported links never start a refund", async ({ page }) => {
  const calls = await stubCallable(page, "requestRefund", {});
  await page.goto("/refund/#purchase=not-a-valid-link");
  await expect(page.getByText(/App Store or PayPal/)).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Email me a code" }),
  ).toHaveCount(0);
  expect(calls).toHaveLength(0);
});

test("purchase-specific links appear only when returned by a paid checkout @mobile", async ({
  page,
}) => {
  const link = page.getByRole("link", { name: "Help with your purchase" });
  await stubCallable(page, "getCheckoutSession", paidSession);
  await page.goto("/?session_id=cs_example&payment_success=true");
  await expect(page.getByText(/Your full chat PDF is paid/)).toBeVisible();
  await expect(link).toHaveCount(0);

  await stubCallable(page, "getCheckoutSession", {
    ...paidSession,
    refundToken: token,
  });
  await page.goto("/?session_id=cs_test&payment_success=true");
  await expect(link).toHaveAttribute("href", receipt);
  await expect(link).toHaveAttribute("rel", "noopener noreferrer");
  await expect(link).toHaveCSS("text-decoration-line", "underline");
  await expect(page.getByText("Request a refund")).toHaveCount(0);
  const session = {
    ...paidSession,
    mode: "subscription",
    subscription: "sub_test",
    refundToken: token,
  };
  await stubCallable(page, "getCheckoutSession", session);
  await stubCallable(page, "verifySubscription", activeSubscription());
  await page.goto("/subscribe/?session_id=cs_subscription");
  await expect(link).toHaveAttribute("href", receipt);
  await expect(page.locator(".active-card > a:last-child")).toHaveText(
    "Help with your purchase",
  );
  await page.goto("/wrapped/subscription/success/?session_id=cs_subscription");
  await expect(link).toHaveAttribute("href", receipt);
  await expect(page.getByText("Request a refund")).toHaveCount(0);
});

test("restoring another subscription never reuses a previous receipt", async ({
  page,
}) => {
  await stubCallable(page, "getCheckoutSession", {
    ...paidSession,
    mode: "subscription",
    subscription: "sub_old",
    refundToken: token,
  });
  await stubCallable(page, "verifySubscription", {
    isValid: false,
    message: "Subscription has expired",
  });
  await page.goto("/subscribe/?session_id=cs_old");
  await expect(page.locator(".link-error")).toBeVisible();
  await stubCallable(page, "verifySubscription", activeSubscription());
  await page.locator("#sub-email").fill("second@example.test");
  await page.locator("#sub-id").fill("sub_other");
  await page.locator(".restore-form button[type=submit]").click();
  await expect(page.locator(".active-card")).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Help with your purchase" }),
  ).toHaveCount(0);
});

test("a refunded subscriber can still manage renewal", async ({ page }) => {
  await stubCallable(page, "verifySubscription", {
    isValid: false,
    message: "refunded",
  });
  const calls = await stubCallable(page, "createCustomerPortal", {});
  await page.goto("/subscribe/?email=buyer%40example.test&token=sub_test");
  await expect(page.getByText(/Access for this payment ended/)).toBeVisible();
  expect(calls).toHaveLength(0);
  await page.getByRole("button", { name: "Manage Subscription" }).click();
  await expect.poll(() => calls.length).toBe(1);
});

test("a later confirmed refund closes cached access and keeps renewal management", async ({
  page,
}) => {
  await stubCallable(
    page,
    "verifySubscription",
    activeSubscription({ checkRefund: true }),
  );
  await page.goto("/subscribe/?email=buyer%40example.test&token=sub_test");
  await expect(page.locator(".active-card")).toBeVisible();
  await stubCallable(page, "verifySubscription", {
    isValid: false,
    message: "refunded",
  });
  await page.goto("/subscribe/");
  await expect(page.getByText(/Access for this payment ended/)).toBeVisible();
  await expect(page.locator(".active-card")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Manage Subscription" }),
  ).toBeVisible();
});

test("refunded PDFs stop unlocking after a return to the tab", async ({
  page,
}) => {
  await stubCallable(page, "getCheckoutSession", {
    ...paidSession,
    refundToken: token,
  });
  await page.goto("/?session_id=cs_example&payment_success=true");
  const hint = page.getByText(/Your full chat PDF is paid/);
  await expect(hint).toBeVisible();
  await stubCallable(page, "getCheckoutSession", {
    ...paidSession,
    payment_status: "refunded",
  });
  await page.evaluate(() => window.dispatchEvent(new Event("focus")));
  await expect(hint).toHaveCount(0);
  expect(
    await page.evaluate(() =>
      sessionStorage.getItem("whatsanalyze_one_time_purchase"),
    ),
  ).not.toContain("cs_example");
});

for (const action of ["approve", "reject"]) {
  test(
    "team review requires sign-in and explicit confirmation to " +
      action +
      " @mobile",
    async ({ page }) => {
      const view = await stubCallable(page, "reviewRefund", {
        ...purchase,
        method: "card",
        charge: "ch_example",
        reason: "technical",
        note: "<script>test</script>",
        status: "requested",
      });
      await page.goto("/refund/#review=" + review);
      await expect(page).toHaveURL(/\/refund\/$/);
      expect(view).toHaveLength(0);
      // Stub the Google popup. Authorization is enforced and tested in Functions.
      await page.evaluate(() => {
        window.useNuxtApp().$firebase.signInReviewer =
          async () => async () => {};
      });
      await page.getByRole("button", { name: "Sign in with Google" }).click();
      await expect(page.getByText("<script>test</script>")).toBeVisible();
      expect(view[0].postDataJSON().data).toEqual({
        action: "view",
        id: review,
      });
      await screenFits(page);
      const button = page.getByRole("button", {
        name: action === "approve" ? "Approve refund" : "Reject request",
      });
      await button.click();
      const confirmation = page.getByRole("button", { name: /^Confirm / });
      await expect(confirmation).toBeDisabled();
      await page.getByRole("checkbox").check();
      await page.getByRole("button", { name: "Go back" }).click();
      await button.click();
      await expect(confirmation).toBeDisabled();
      await page.getByRole("checkbox").check();
      expect(view).toHaveLength(1);
      const decision = await stubCallable(page, "reviewRefund", {
        ...purchase,
        reason: "technical",
        status: action === "approve" ? "pending" : "rejected",
      });
      await confirmation.click();
      await expect(
        page.locator(".refund-panel").getByRole("status"),
      ).toContainText(action === "approve" ? "Pending at Stripe" : "Rejected");
      expect(decision[0].postDataJSON().data).toEqual({
        action,
        id: review,
        confirm: true,
      });
      await expect(button).toHaveCount(0);
    },
  );
}
