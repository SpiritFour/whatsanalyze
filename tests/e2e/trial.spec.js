const { test, expect, stubCallable } = require("./fixtures");

const code = "x".repeat(32);
const email = "invite@example.test";
const grant = () => ({
  expiresAt: Date.now() + 3 * 86400000,
  feedbackUntil: Date.now() + 10 * 86400000,
  sent: false,
});

async function enter(page) {
  await page.goto("/trial/");
  await page.getByLabel("Invited email address").fill(email);
  await page.getByLabel("One-time code").fill(code);
  await page.getByRole("button", { name: "Start free trial" }).click();
}

test("private Pro access and feedback survive navigation and expiry @mobile @ios", async ({
  page,
}) => {
  const trial = grant();
  const calls = await stubCallable(page, "webTrial", { trial });
  const checkout = await stubCallable(page, "createCheckoutSession", {});
  const allowance = await stubCallable(page, "getAiAllowance", {
    remaining: 10,
    limit: 10,
  });
  await enter(page);
  await expect(page.getByText(/Pro trial until/).first()).toBeVisible();
  expect(calls).toHaveLength(1);
  const { subscriptionId } = calls[0].postDataJSON().data;
  expect(subscriptionId).toMatch(/^trial_[a-f0-9]{64}$/);
  expect(page.url()).not.toContain(code);
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain(
    code,
  );
  await page.goto("/tools/ai-chat-analyzer/");
  await expect.poll(() => allowance.length).toBeGreaterThan(0);
  expect(allowance[0].postDataJSON().data).toMatchObject({
    email,
    subscriptionId,
  });
  trial.expiresAt = Date.now() - 1;
  await page.goto("/");
  await page.getByRole("link", { name: /Your Pro trial has ended/ }).click();
  await expect(page.getByText("Your Pro trial has ended.")).toBeVisible();
  await page
    .getByRole("group", { name: "How useful was Pro?" })
    .getByText("4")
    .click();
  await page
    .getByRole("group", { name: "How easy was it to use?" })
    .getByText("5")
    .click();
  await page.locator("article textarea").fill("More examples");
  trial.sent = true;
  await page.getByRole("button", { name: "Send feedback" }).click();
  await expect(
    page.getByText("Thanks for your feedback!", { exact: true }),
  ).toBeVisible();
  expect(calls.at(-1).postDataJSON().data).toEqual({
    action: "feedback",
    email,
    subscriptionId,
    useful: 4,
    easy: 5,
    comment: "More examples",
  });
  expect(checkout.filter((r) => !r.postDataJSON().data.warmup)).toHaveLength(0);
});

test("Ultra still owns billing and cloud usage alongside a trial", async ({
  page,
}) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      "subscription",
      JSON.stringify({
        isVerified: true,
        subscription: {
          email: "paid@example.test",
          subscriptionId: "sub_paid",
          plan: "ultra",
          expiresAt: new Date(Date.now() + 86400000).toISOString(),
        },
      }),
    ),
  );
  await stubCallable(page, "webTrial", { trial: grant() });
  const calls = await stubCallable(page, "getAiAllowance", {
    remaining: 100,
    limit: 100,
  });
  await enter(page);
  await expect(page.getByText(/Pro trial until/).first()).toBeVisible();
  await page.goto("/subscribe/");
  await expect(page.getByText("sub_paid", { exact: true })).toBeVisible();
  await expect(page.locator(".meta-value", { hasText: "Ultra" })).toBeVisible();
  await page.goto("/tools/ai-chat-analyzer/");
  await expect.poll(() => calls.length).toBeGreaterThan(0);
  expect(calls[0].postDataJSON().data).toMatchObject({
    email: "paid@example.test",
    subscriptionId: "sub_paid",
  });
});

test("a refused code is cleared and grants nothing", async ({ page }) => {
  await stubCallable(page, "webTrial", { trial: null });
  await enter(page);
  await expect(page.locator("article [role=alert]")).toBeVisible();
  await expect(page.getByLabel("One-time code")).toHaveValue("");
  await expect(page.locator("article textarea")).toHaveCount(0);
});

test("a trial stays off the cancellation form", async ({ page }) => {
  await stubCallable(page, "webTrial", { trial: grant() });
  await enter(page);
  await expect(page.getByText(/Pro trial until/).first()).toBeVisible();
  await page.getByRole("link", { name: "Cancel contracts here" }).click();
  await expect(page.locator("[data-cancel-form]")).toBeVisible();
  await expect(page.getByText(/Pro trial until/)).toHaveCount(0);
  await expect(page.locator('input[name="contract"]:checked')).toHaveCount(0);
});
