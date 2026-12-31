const {
  activeSubscription,
  expect,
  stubCallable,
  stubCallableFailure,
  test,
} = require("./fixtures");

const DAY = 86400000;
const email = "tester@example.test";
const subscriptionId = "tester-example";
const tester = (patch) => ({
  expiresAt: Date.now() + 5 * DAY,
  feedbackUntil: Date.now() + 12 * DAY,
  sent: false,
  ...patch,
});

/** A browser that has logged in before. */
const loggedIn = (page, patch) =>
  page.addInitScript(
    (subscription) =>
      localStorage.setItem(
        "subscription",
        JSON.stringify({ isVerified: true, subscription }),
      ),
    {
      email,
      subscriptionId,
      plan: "pro",
      expiresAt: new Date(Date.now() + 5 * DAY).toISOString(),
      ...patch,
    },
  );
const banner = (page) =>
  page.getByRole("link", { name: /Pro trial.*Share feedback/ });
const choose = (page, group, answer) =>
  page
    .getByRole("group", { name: group })
    .getByText(answer, { exact: true })
    .click();

test("a tester logs in, follows the banner and answers once @mobile @ios", async ({
  page,
}) => {
  const answer = { tester: tester() };
  const calls = await stubCallable(page, "testerFeedback", answer);
  await stubCallable(
    page,
    "verifySubscription",
    activeSubscription({ customerId: undefined }),
  );
  await page.goto(`/subscribe?email=${email}&token=${subscriptionId}`);
  await banner(page).click();
  await expect(page).toHaveURL(/\/tester-feedback\/?$/);
  await expect(banner(page)).toHaveCount(0);
  await expect(page.getByText(/^Pro trial until/)).toBeVisible();

  await choose(page, "How useful was Pro?", "4");
  await choose(page, "How easy was it to use?", "5");
  await expect(page.getByLabel("Why not?")).toHaveCount(0);
  await choose(page, "Did you upload a real chat?", "No");
  await page.getByLabel("Why not?").fill("Too private");
  await choose(page, "Would you pay for it?", "Yes");
  await page.getByLabel("What would you change?").fill("More examples");

  answer.tester.sent = true;
  await page.getByRole("button", { name: "Send feedback" }).click();
  await expect(page.getByText("Thanks for your feedback!")).toBeVisible();
  await expect(page.locator("article form")).toHaveCount(0);
  expect(calls.at(-1).postDataJSON().data).toEqual({
    email,
    subscriptionId,
    answers: {
      useful: 4,
      easy: 5,
      realChat: false,
      whyNoChat: "Too private",
      wouldPay: true,
      comment: "More examples",
    },
  });

  await page.goto("/");
  await expect.poll(() => calls.length).toBeGreaterThan(2);
  await expect(banner(page)).toHaveCount(0);
});

test("the form still opens after the login has ended", async ({ page }) => {
  const ended = Date.now() - DAY;
  await loggedIn(page, { expiresAt: new Date(ended).toISOString() });
  await stubCallable(page, "verifySubscription", {
    isValid: false,
    message: "Subscription has expired",
  });
  await stubCallable(page, "testerFeedback", {
    tester: tester({ expiresAt: ended, feedbackUntil: ended + 7 * DAY }),
  });
  await page.goto("/wrapped/");
  await banner(page).click();
  await expect(page.getByText("Your Pro trial has ended.")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Send feedback" }),
  ).toBeVisible();
});

test("customers and free visitors see neither banner nor form", async ({
  page,
}) => {
  const calls = await stubCallable(page, "testerFeedback", {
    tester: tester(),
  });
  await page.goto("/tester-feedback/");
  await expect(page.getByText(/This form is for people testing/)).toBeVisible();
  await expect(page.locator("article form")).toHaveCount(0);

  await loggedIn(page, { subscriptionId: "sub_customer" });
  for (const path of ["/", "/tester-feedback/"]) {
    await page.goto(path);
    await expect(banner(page)).toHaveCount(0);
  }
  await expect(page.getByText(/This form is for people testing/)).toBeVisible();
  // They don't even ask.
  expect(calls).toHaveLength(0);
});

test("the server's no counts, whatever the login looks like", async ({
  page,
}) => {
  await loggedIn(page);
  await stubCallable(page, "testerFeedback", { tester: null });
  await page.goto("/tester-feedback/");
  await expect(page.getByText(/This form is for people testing/)).toBeVisible();
  await expect(page.locator("article form")).toHaveCount(0);
});

test("a failed send says so and keeps the answers", async ({ page }) => {
  await loggedIn(page);
  await stubCallable(page, "testerFeedback", { tester: tester() });
  await page.goto("/tester-feedback/");
  await choose(page, "How useful was Pro?", "4");
  await choose(page, "How easy was it to use?", "5");
  await choose(page, "Did you upload a real chat?", "Yes");
  await choose(page, "Would you pay for it?", "No");
  await page.getByLabel("What would you change?").fill("More examples");
  await stubCallableFailure(page, "testerFeedback", "down");
  await page.getByRole("button", { name: "Send feedback" }).click();
  await expect(page.locator("article [role=alert]")).toBeVisible();
  await expect(page.getByLabel("What would you change?")).toHaveValue(
    "More examples",
  );
});
