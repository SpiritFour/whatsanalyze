/**
 * Getting into an existing subscription and staying in it: verification
 * through Stripe, through PayPal for the customers who subscribed before the
 * move, and logging back out.
 */
const {
  activeSubscription,
  expect,
  gaEvents,
  stubCallable,
  stubCallableFailure,
  test,
} = require("./fixtures");

/** Per page_view and event so far: is it left out of GA4 (setInternalTraffic)? */
const leftOut = (page) =>
  page.evaluate(() => {
    let internal = false;
    const calls = [];
    for (const [command, name] of window.dataLayer ?? []) {
      if (command === "set" && name?.traffic_type === "internal")
        internal = true;
      if (command === "config" || command === "event")
        calls.push({ command, name, internal });
    }
    return calls;
  });

/** The test build sends no page views; from here on, this page's do. */
const withPageViews = (page) =>
  page.route("**/subscribe**", async (route) => {
    if (route.request().resourceType() !== "document") return route.fallback();
    const response = await route.fetch();
    const html = await response.text();
    const body = html.replace(/\blocal:true/, "local:false");
    expect(body).not.toBe(html);
    await route.fulfill({ response, body });
  });

test.describe("leaving tester logins out of the analytics", () => {
  const active = (page) =>
    expect(
      page.getByRole("heading", { name: /your subscription is active/i }),
    ).toBeVisible();

  test("from the login on, and from the first page view after it", async ({
    page,
  }) => {
    await stubCallable(page, "verifySubscription", activeSubscription());
    // No `internal=1`, as in a browser that never saw the tester's link.
    await page.goto("/subscribe?email=t@example.com&token=tester-made-up");
    await active(page);
    await page.evaluate(() => window.gtag("event", "after_login"));
    expect((await leftOut(page)).at(-1)).toMatchObject({
      name: "after_login",
      internal: true,
    });

    // By the stored login alone: a browser logged in before this existed.
    await page.evaluate(() => localStorage.removeItem("wa-internal"));
    await withPageViews(page);
    await page.goto("/subscribe?internal=0");
    await active(page);
    const calls = await leftOut(page);
    expect(calls.map(({ command }) => command)).toContain("config");
    expect(calls.every(({ internal }) => internal)).toBe(true);
  });

  test("but no customer", async ({ page }) => {
    await stubCallable(page, "verifySubscription", activeSubscription());
    await page.goto("/subscribe?email=c@example.com&token=sub_made_up");
    await active(page);
    await withPageViews(page);
    await page.reload();
    await active(page);
    const calls = await leftOut(page);
    expect(calls.map(({ command }) => command)).toContain("config");
    expect(calls.some(({ internal }) => internal)).toBe(false);
  });
});

test.describe("verifying a Stripe subscription", () => {
  test("activates it from the link in the email", async ({ page }) => {
    await stubCallable(page, "verifySubscription", activeSubscription());

    await page.goto("/subscribe?email=test@example.com&token=sub_test123");

    await expect(
      page.getByRole("heading", { name: /your subscription is active/i }),
    ).toBeVisible();
    await expect(page.getByText("test@example.com")).toBeVisible();
    await expect(page.getByText("sub_test123")).toBeVisible();
  });

  test("activates it from a fresh checkout, which names the subscription", async ({
    page,
  }) => {
    await stubCallable(
      page,
      "verifySubscription",
      activeSubscription({ customerName: "Sam Subscriber" }),
    );

    await page.goto(
      "/subscribe?email=sam@example.com&subscription_id=sub_test_home",
    );

    await expect(
      page.getByRole("heading", { name: "Your subscription is Active" }),
    ).toBeVisible();
    await expect(page.getByText("sub_test_home")).toBeVisible();
  });

  test("keeps it across a reload without asking the backend again", async ({
    page,
  }) => {
    const calls = await stubCallable(
      page,
      "verifySubscription",
      activeSubscription(),
    );

    await page.goto("/subscribe?email=test@example.com&token=sub_test123");
    await expect(
      page.getByRole("heading", { name: /your subscription is active/i }),
    ).toBeVisible();

    // Straight to /subscribe without the credentials in the URL: the stored
    // subscription has to carry access on its own.
    await page.goto("/subscribe");
    await expect(
      page.getByRole("heading", { name: /your subscription is active/i }),
    ).toBeVisible();
    expect(calls).toHaveLength(1);
  });

  test("stays logged out after logging out", async ({ page }) => {
    await stubCallable(page, "verifySubscription", activeSubscription());
    page.on("dialog", (dialog) => dialog.accept());

    await page.goto("/subscribe?email=test@example.com&token=sub_test123");
    await expect(
      page.getByRole("heading", { name: /your subscription is active/i }),
    ).toBeVisible();

    await page.getByRole("button", { name: /logout/i }).click();
    await expect(
      page.getByRole("heading", { name: /restore or verify existing access/i }),
    ).toBeVisible();

    // Logging out has to outlive the reload: the stored copy is written on a
    // later tick, and navigating away used to beat it.
    await page.goto("/subscribe");
    await expect(
      page.getByRole("heading", { name: /your subscription is active/i }),
    ).toHaveCount(0);
  });

  test("reports an expired subscription instead of letting it in", async ({
    page,
  }) => {
    await stubCallable(page, "verifySubscription", {
      isValid: false,
      message: "Subscription has expired",
    });

    await page.goto(
      "/subscribe?email=expired@example.com&token=sub_expired123",
    );

    await expect(
      page.getByText(
        /subscription has expired|subscription could not be verified/i,
      ),
    ).toBeVisible();
  });

  // The explanation used to sit below the pricing table, off screen. Someone
  // following the link in their renewal email saw an ordinary sales page with
  // no sign that anything had gone wrong.
  test("says why the link did not work without making them scroll", async ({
    page,
  }) => {
    await stubCallable(page, "verifySubscription", {
      isValid: false,
      message: "Subscription has expired",
    });

    await page.goto(
      "/subscribe?email=expired@example.com&token=sub_expired123",
    );

    await expect(page.getByText(/subscription has expired/i)).toBeInViewport();
  });

  // GA4 and Sentry read the page's address, so what logs a customer in must
  // be gone from it before either of them, or the router, sees it.
  test("takes the login out of the address, and logs in with it @ios", async ({
    page,
  }) => {
    const calls = await stubCallable(
      page,
      "verifySubscription",
      activeSubscription(),
    );
    // Every address the page itself ever sets.
    await page.addInitScript(() => {
      window.addresses = [];
      for (const method of ["pushState", "replaceState"]) {
        const original = history[method];
        history[method] = function (...args) {
          original.apply(this, args);
          window.addresses.push(location.href);
        };
      }
    });

    await page.goto(
      "/subscribe?utm_source=mail&gclid=g1&token=sub_test123&email=a%2Bb@example.com",
    );
    await expect(
      page.getByRole("heading", { name: /your subscription is active/i }),
    ).toBeVisible();
    expect(calls[0].postDataJSON().data).toMatchObject({
      email: "a+b@example.com",
      subscriptionId: "sub_test123",
    });
    const addresses = await page.evaluate(() => window.addresses);
    expect(addresses.length).toBeGreaterThan(0);
    for (const address of [...addresses, page.url()]) {
      expect(address).not.toMatch(/token|email|sub_test123|example\.com/);
    }
    expect(page.url()).toContain("utm_source=mail&gclid=g1");

    // The next page's referrer is this address.
    await page.evaluate(() => location.assign("/about/"));
    await page.waitForURL(/about/);
    expect(await page.evaluate(() => document.referrer)).not.toMatch(
      /token|email/,
    );
  });

  test("tries a login link again after a reload", async ({ page }) => {
    const calls = await stubCallable(page, "verifySubscription", {
      isValid: false,
      message: "Subscription has expired",
    });
    await page.goto("/subscribe?email=a@example.com&token=sub_expired123");
    await expect(page.getByText(/subscription has expired/i)).toBeVisible();

    await page.reload();
    await expect.poll(() => calls.length).toBe(2);
    expect(calls[1].postDataJSON()).toEqual(calls[0].postDataJSON());
  });

  test("does not send the subscription id with the portal's event", async ({
    page,
  }) => {
    await stubCallable(page, "verifySubscription", activeSubscription());
    // On the page itself, so its events can still be read.
    await stubCallable(page, "createCustomerPortal", { url: "#portal" });
    await page.goto("/subscribe?email=a@example.com&token=sub_test123");
    await page.getByRole("button", { name: /manage/i }).click();
    await page.waitForURL(/#portal/);
    const events = await gaEvents(page);
    expect(
      events.find(({ name }) => name === "customer_portal_opened").params,
    ).toMatchObject({ subscription_id: "known" });
    expect(JSON.stringify(events)).not.toMatch(/sub_test123|example\.com/);
  });

  // The session id is the proof of payment: a reload or a shared link would
  // replay it.
  test("drops the checkout session from the URL on the way in", async ({
    page,
  }) => {
    await stubCallable(page, "getCheckoutSession", {
      mode: "subscription",
      payment_status: "paid",
      subscription: "sub_from_checkout",
      customer_details: { email: "buyer@example.com" },
    });
    await stubCallable(page, "verifySubscription", activeSubscription());

    await page.goto("/subscribe?session_id=cs_test_subscription");

    await expect(
      page.getByRole("heading", { name: /your subscription is active/i }),
    ).toBeVisible();
    await expect(page).not.toHaveURL(/session_id/);
  });

  // The subscription id has no spaces to wrap at, and used to run over the
  // columns beside it — which only shows up where the columns are narrow.
  test("lays the subscription details out without overlap @mobile", async ({
    page,
  }) => {
    await stubCallable(page, "verifySubscription", activeSubscription());

    await page.goto("/subscribe?email=test@example.com&token=sub_test123");
    await expect(
      page.getByRole("heading", { name: /your subscription is active/i }),
    ).toBeVisible();

    const boxes = await Promise.all(
      [0, 1, 2].map((index) =>
        page.locator(".meta-item").nth(index).boundingBox(),
      ),
    );
    const overlaps = (a, b) =>
      a.x < b.x + b.width &&
      b.x < a.x + a.width &&
      a.y < b.y + b.height &&
      b.y < a.y + a.height;
    expect(overlaps(boxes[0], boxes[1])).toBe(false);
    expect(overlaps(boxes[0], boxes[2])).toBe(false);
    expect(overlaps(boxes[1], boxes[2])).toBe(false);
  });
});

/**
 * Where Stripe drops a subscriber who paid from inside Wrapped. Every way of
 * arriving here that is not a confirmed payment has to lead somewhere.
 */
test.describe("returning from a Wrapped checkout", () => {
  test("confirms the payment and offers the way on", async ({ page }) => {
    await stubCallable(page, "getCheckoutSession", {
      mode: "subscription",
      payment_status: "paid",
      subscription: "sub_wrapped",
      customer_details: { email: "buyer@example.com" },
    });
    await stubCallable(page, "verifySubscription", activeSubscription());

    await page.goto("/wrapped/subscription/success?session_id=cs_test_paid");

    await expect(
      page.getByRole("heading", { name: /payment successful/i }),
    ).toBeVisible();
    await expect(page.getByText("sub_wrapped")).toBeVisible();
  });

  // Opened on its own it used to render a header, a footer, and nothing at all
  // in between.
  test("says something when there is no checkout to confirm", async ({
    page,
  }) => {
    await page.goto("/wrapped/subscription/success");

    await expect(
      page.getByRole("heading", { name: /nothing to confirm here/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /back to whatsapp wrapped/i }),
    ).toBeVisible();
  });

  test("never hands the customer a raw Stripe error", async ({ page }) => {
    await stubCallableFailure(
      page,
      "getCheckoutSession",
      "No such checkout.session: cs_test_abc",
    );

    await page.goto("/wrapped/subscription/success?session_id=cs_test_abc");

    await expect(
      page.getByRole("heading", { name: /could not confirm your payment/i }),
    ).toBeVisible();
    await expect(page.getByText(/No such checkout\.session/)).toHaveCount(0);

    // A dead end is what made this page a support ticket: there has to be a
    // retry, somewhere to go, and someone to ask.
    await expect(
      page.getByRole("button", { name: /try again/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: /manage your subscription/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "info@whatsanalyze.com" }),
    ).toBeVisible();
  });

  test("does not call an unpaid checkout a payment", async ({ page }) => {
    await stubCallable(page, "getCheckoutSession", {
      mode: "subscription",
      payment_status: "unpaid",
      customer_details: { email: "buyer@example.com" },
    });

    await page.goto("/wrapped/subscription/success?session_id=cs_test_unpaid");

    await expect(
      page.getByRole("heading", { name: /did not go through/i }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /payment successful/i }),
    ).toHaveCount(0);
  });
});

// Customers who subscribed before the move to Stripe still log in on the same
// page with their PayPal subscription id. Those were never written to the
// Stripe collection verifySubscription reads, so they go to PayPal directly.
test.describe("verifying a legacy PayPal subscription", () => {
  const logIn = async (page, email, subscriptionId) => {
    await page.goto("/subscribe");
    await page.getByLabel("Email Address").fill(email);
    await page.getByLabel("Subscription ID").fill(subscriptionId);
    await page.getByRole("button", { name: "Verify Access" }).click();
  };

  test("checks it against PayPal, never against Stripe", async ({ page }) => {
    const paypalCalls = await stubCallable(page, "verifyPaypalSubscription", {
      isValid: true,
      subscriptionId: "I-XBCXVY6FXX47",
      email: "legacy@example.com",
      customerName: "Legacy Subscriber",
      expiresAt: new Date(Date.now() + 20 * 86400000).toISOString(),
    });
    const stripeCalls = await stubCallable(page, "verifySubscription", {
      isValid: false,
    });

    await logIn(page, "legacy@example.com", "I-XBCXVY6FXX47");

    await expect(
      page.getByRole("heading", { name: /your subscription is active/i }),
    ).toBeVisible();
    await expect(page.getByText("I-XBCXVY6FXX47")).toBeVisible();

    // A PayPal id must not be sent to the Stripe backend, which cannot know it.
    expect(stripeCalls).toHaveLength(0);
    const payload = paypalCalls[0].postDataJSON().data;
    expect(payload.subscriptionId).toBe("I-XBCXVY6FXX47");
    // By id only. Looking up by email would resolve a different subscription,
    // and the backend now reads the authoritative one off PayPal anyway.
    expect(payload.email).toBeUndefined();
  });

  test("reports a cancelled one as not found", async ({ page }) => {
    await stubCallable(page, "verifyPaypalSubscription", {
      isValid: false,
      message: "Subscription not found",
    });

    await logIn(page, "lapsed@example.com", "I-CANCELLED123");

    await expect(
      page.getByText(/subscription not found|could not be verified/i),
    ).toBeVisible();
  });
});

// #557: a subscriber could not tell from the header that Pro was on, least of
// all on a phone, where the subscription link sits behind the menu.
test.describe("the header", () => {
  // Runs in the page, so it takes the day count as its argument.
  const persist = () => (days) => {
    localStorage.setItem(
      "subscription",
      JSON.stringify({
        subscription: {
          email: "subscriber@example.com",
          subscriptionId: "sub_test_subscriber",
          expiresAt: new Date(Date.now() + days * 86400000).toISOString(),
        },
        isVerified: true,
      }),
    );
  };

  test("shows an active subscription @mobile", async ({ page }) => {
    await page.addInitScript(persist(), 30);
    await page.goto("/");

    await expect(page.getByTestId("header-subscription-active")).toBeVisible();
  });

  test("shows nothing without one @mobile", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator(".site-header")).toBeVisible();
    await expect(page.getByTestId("header-subscription-active")).toHaveCount(0);
  });

  test("asks again once the paid month is over, and finds it renewed", async ({
    page,
  }) => {
    const calls = await stubCallable(
      page,
      "verifySubscription",
      activeSubscription(),
    );
    await page.addInitScript(persist(), -1);
    await page.goto("/");

    await expect(page.getByTestId("header-subscription-active")).toBeVisible();
    expect(calls).toHaveLength(1);
  });

  test("shows nothing once it has ended, and keeps the login for a late renewal", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "verifySubscription", {
      isValid: false,
      message: "Subscription has expired",
    });
    await page.addInitScript(persist(), -1);
    await page.goto("/");

    await expect.poll(() => calls.length).toBe(1);
    await expect(page.getByTestId("header-subscription-active")).toHaveCount(0);
    await expect
      .poll(() =>
        page.evaluate(() => JSON.parse(localStorage.getItem("subscription"))),
      )
      .toMatchObject({
        subscription: { subscriptionId: "sub_test_subscriber" },
        isVerified: false,
      });
  });
});

test.describe("a forgotten subscription ID", () => {
  test("is mailed to the address typed in, with a neutral answer", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "resendSubscriptionId", {
      sent: true,
    });

    await page.goto("/subscribe");
    const forgot = page.locator("[data-sub-forgot-id]");
    await forgot.click();
    await expect(page.getByText(/enter your email above/i)).toBeVisible();
    expect(calls).toHaveLength(0);

    await page.locator("#sub-email").fill("lost@example.com");
    await forgot.click();
    await expect(
      page.getByText(/if we find a subscription for this email/i),
    ).toBeVisible();
    expect(calls).toHaveLength(1);
    expect(calls[0].postDataJSON()).toEqual({
      data: { email: "lost@example.com" },
    });
  });

  test("says so when asked too often", async ({ page }) => {
    await stubCallableFailure(
      page,
      "resendSubscriptionId",
      "too_many_requests",
      { status: 429, code: "RESOURCE_EXHAUSTED" },
    );

    await page.goto("/subscribe");
    await page.locator("#sub-email").fill("lost@example.com");
    await page.locator("[data-sub-forgot-id]").click();
    await expect(page.getByText(/too many requests/i)).toBeVisible();
  });
});
