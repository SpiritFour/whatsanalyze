/**
 * The way from a checkout button to Stripe's page, on phones above all: the
 * function is woken while the price is read, a page brought back from Stripe
 * with the back gesture can be used again, and a start that fails says so
 * and can be retried.
 */
const {
  STRIPE_CHECKOUT,
  expect,
  gaEvents,
  isWarmup,
  stubCallableFailure,
  stubStripeCheckout,
  test,
} = require("./fixtures");

/** What the browser does when it shows a page from its back/forward cache. */
const comeBackFromCache = (page) =>
  page.evaluate(() =>
    window.dispatchEvent(
      new PageTransitionEvent("pageshow", { persisted: true }),
    ),
  );

/**
 * Every GA4 event, handed over the moment gtag queues it: the page is on its
 * way out once it heads for Stripe, and its dataLayer goes with it.
 */
const recordEvents = async (page) => {
  const events = [];
  await page.exposeFunction("__gaEvent", (name, params) =>
    events.push({ name, params }),
  );
  await page.addInitScript(() => {
    const queue = (window.dataLayer = window.dataLayer || []);
    const push = queue.push.bind(queue);
    queue.push = (...calls) => {
      for (const call of calls) {
        const [command, name, params] = Array.from(call);
        if (command === "event") window.__gaEvent(name, params);
      }
      return push(...calls);
    };
  });
  return events;
};

test.describe("starting a checkout", () => {
  test("wakes the checkout up while the price is read, then goes to Stripe @mobile", async ({
    page,
    isMobile,
  }) => {
    const warmups = [];
    page.on("request", (request) => {
      if (
        request.url().endsWith("/createCheckoutSession") &&
        request.method() === "POST" &&
        isWarmup(request)
      ) {
        warmups.push(request);
      }
    });
    const checkout = await stubStripeCheckout(page);

    await page.goto("/subscribe");
    await expect.poll(() => warmups.length).toBe(1);
    expect(checkout).toHaveLength(0);

    await page.getByRole("button", { name: "Subscribe Now" }).click();
    await expect(page).toHaveURL(STRIPE_CHECKOUT);

    expect(checkout).toHaveLength(1);
    expect(checkout[0].postDataJSON().data.analytics.device).toBe(
      isMobile ? "phone" : "desktop",
    );
    expect(warmups).toHaveLength(1);
  });

  test("records how long the way to Stripe took", async ({ page }) => {
    await stubStripeCheckout(page);
    const events = await recordEvents(page);

    await page.goto("/subscribe");
    await page.getByRole("button", { name: "Subscribe Now" }).click();
    await expect(page).toHaveURL(STRIPE_CHECKOUT);
    await expect
      .poll(() => events.map((e) => e.name))
      .toContain("checkout_redirect");

    const names = events.map((e) => e.name);
    expect(names.indexOf("begin_checkout")).toBeGreaterThan(-1);
    expect(names.indexOf("begin_checkout")).toBeLessThan(
      names.indexOf("checkout_redirect"),
    );
    const redirect = events.find((e) => e.name === "checkout_redirect");
    expect(redirect.params).toMatchObject({
      checkout_type: "subscription",
      origin: "subscribe_page",
      checkout_device: "desktop",
    });
    expect(redirect.params.wait_ms).toBeGreaterThanOrEqual(0);
  });

  test("reports Ultra as Ultra, from the price seen to the checkout", async ({
    page,
  }) => {
    await stubStripeCheckout(page);
    const events = await recordEvents(page);
    await page.goto("/subscribe");
    await expect.poll(() => events.map((e) => e.name)).toContain("view_item");
    const viewed = events.find((e) => e.name === "view_item");
    expect(viewed.params.items.map((i) => i.item_id)).toEqual([
      "pro_subscription",
      "ultra_subscription",
    ]);

    await page.getByRole("button", { name: "Get Ultra" }).click();
    await expect(page).toHaveURL(STRIPE_CHECKOUT);
    await expect
      .poll(() => events.map((e) => e.name))
      .toContain("begin_checkout");
    const started = events.find((e) => e.name === "begin_checkout");
    expect(started.params.origin).toBe("subscribe_page_ultra");
    expect(started.params.items.map((i) => i.item_id)).toEqual([
      "ultra_subscription",
    ]);
  });

  test.describe("with yearly prices set up", () => {
    // Offered only with Stripe's price ids, so the test brings its own.
    test.beforeEach(({ page }) =>
      page.route(/\/subscribe\/?$/, async (route) => {
        const response = await route.fetch();
        const body = (await response.text())
          .replace(/stripeYearlyPriceId:"\w*"/, 'stripeYearlyPriceId:"p_y"')
          .replace(
            /stripeUltraYearlyPriceId:"\w*"/,
            'stripeUltraYearlyPriceId:"u_y"',
          );
        await route.fulfill({ response, body });
      }),
    );

    for (const [button, plan, priceId, item, value] of [
      ["Subscribe Now", null, "p_y", "pro_subscription_yearly", 39.99],
      ["Get Ultra", "ultra", "u_y", "ultra_subscription_yearly", 149.99],
    ]) {
      test(`sells a year from "${button}" @mobile`, async ({ page }) => {
        const checkout = await stubStripeCheckout(page);
        const events = await recordEvents(page);
        await page.goto("/subscribe/");
        const price = page.locator(".highlight-card .plan-price");
        // Monthly stays the first offer.
        await expect(price).toContainText("€4.99");
        await page.getByText("Yearly", { exact: false }).first().click();
        await expect(price.locator(".amount")).toHaveText("€39.99");
        await expect(price).toContainText("€3.33 a month");
        await expect(price).toContainText("After the year, €9.99 a month");

        await page.getByRole("button", { name: button }).click();
        await expect(page).toHaveURL(STRIPE_CHECKOUT);
        const { data } = checkout[0].postDataJSON();
        expect(data).toMatchObject({ priceId, yearly: true });
        expect(data.plan).toBe(plan);
        await expect
          .poll(() => events.map((e) => e.name))
          .toContain("begin_checkout");
        const { params } = events.find((e) => e.name === "begin_checkout");
        expect(params.items[0].item_id).toBe(item);
        expect(params.value).toBe(value);
      });
    }
  });

  test("can be started again after coming back from Stripe with the back gesture @mobile", async ({
    page,
  }) => {
    // Stripe's page never comes back, so the button stays where it was left:
    // spinning, as in a page the browser kept while the visitor was on Stripe.
    await page.route("**/createCheckoutSession", async (route) => {
      const request = route.request();
      if (request.method() === "OPTIONS") {
        await route.fulfill({
          status: 204,
          headers: {
            "access-control-allow-origin": "*",
            "access-control-allow-headers": "*",
            "access-control-allow-methods": "POST, OPTIONS",
          },
        });
        return;
      }
      if (isWarmup(request)) {
        await route.fulfill({
          contentType: "application/json",
          headers: { "access-control-allow-origin": "*" },
          body: JSON.stringify({ data: {} }),
        });
      }
      // otherwise left hanging
    });

    await page.goto("/subscribe");
    const subscribe = page.locator(".checkout-btn").first();
    await subscribe.click();
    await expect(subscribe).toBeDisabled();
    await expect(subscribe).toHaveText("Redirecting to Stripe...");

    await comeBackFromCache(page);
    await expect(subscribe).toBeEnabled();
    await expect(subscribe).toHaveText("Subscribe Now");
  });

  test("says so when Stripe's page doesn't come, and can be tried again", async ({
    page,
  }) => {
    await stubCallableFailure(page, "createCheckoutSession", "Stripe is down");
    await page.goto("/subscribe");

    // Closed the moment it opens: the alert holds the page, and with it a
    // click that has not returned yet.
    const alerted = new Promise((resolve) =>
      page.once("dialog", async (dialog) => {
        await dialog.dismiss();
        resolve(dialog.message());
      }),
    );
    await page.getByRole("button", { name: "Subscribe Now" }).click();
    expect(await alerted).toBe("Unable to start checkout. Please try again.");

    await expect(
      page.getByRole("button", { name: "Subscribe Now" }),
    ).toBeEnabled();
    const failed = (await gaEvents(page)).find(
      (e) => e.name === "checkout_error",
    );
    expect(failed.params).toMatchObject({
      checkout_type: "subscription",
      origin: "subscribe_page",
      error_code: "functions/internal",
    });
  });
});
