/**
 * Paying for the full chat PDF, and what that payment does and does not
 * unlock. Everything Stripe is stubbed: no test leaves the machine, and the
 * assertions are about what the client asks to be charged and what it hands
 * over afterwards.
 */
const {
  EXAMPLE_CHAT,
  STRIPE_CHECKOUT,
  activeSubscription,
  analyzeChat,
  expect,
  gaEvents,
  otherChatFile,
  paidSession,
  stubCallable,
  stubStripeCheckout,
  test,
  tickConsent,
} = require("./fixtures");
const { WRAPPED_PAYWALL_ENABLED } = require("../../config/wrapped.js");

/** Walk through the paywall the way a buyer does, up to leaving for Stripe. */
const startOneTimeCheckout = async (
  page,
  button = "Download full chat PDF",
) => {
  await page.getByRole("button", { name: button }).first().click();
  await tickConsent(page);
  await page.getByRole("button", { name: "Buy Now" }).click();
  await page.waitForURL("https://checkout.stripe.test/**");
};

/** Come back from Stripe the way a buyer does, with the session in the URL. */
const returnFromCheckout = (page, sessionId) =>
  page.goto(`/?session_id=${sessionId}&payment_success=true`);

/**
 * The full PDF has to be out of reach: no download button anywhere, and the
 * paywall offering to buy instead. Checking only that the pricing table is
 * back would pass while a download button sat right next to it.
 */
const expectPaywall = async (page) => {
  await expect(page.getByText("Choose Your Plan")).toBeVisible();
  await expect(
    page.getByRole("button", { name: /^Download now$/i }),
  ).toHaveCount(0);

  await page
    .getByRole("button", { name: /Download full chat PDF/i })
    .first()
    .click();
  await expect(page.getByRole("button", { name: /Buy Now/i })).toBeVisible();
  await expect(
    page.getByRole("button", { name: /^Download now$/i }),
  ).toHaveCount(0);
};

/**
 * Plant the cookies gtag would have written. GA itself is blocked in the
 * suite, so without these there is nothing for the client to read.
 */
const setGaCookies = (page) =>
  page.context().addCookies([
    {
      name: "_ga",
      value: "GA1.1.1234567890.1700000000",
      url: "http://localhost:4173",
    },
    {
      name: "_ga_XYC2EWGZZ3",
      value: "GS2.1.s1700000123$o3$g1$t1700000456$j49$l0$h0",
      url: "http://localhost:4173",
    },
  ]);

test.describe("buying the full PDF once", () => {
  test("asks Stripe to charge the one-time price for the chat on screen", async ({
    page,
  }) => {
    const checkout = await stubStripeCheckout(page);

    await page.goto("/");
    await analyzeChat(page);

    await page
      .getByRole("button", { name: /Download full chat PDF/i })
      .first()
      .click();
    await expect(page.getByText("Unlock the full PDF")).toBeVisible();
    await tickConsent(page);
    await page.getByRole("button", { name: /Buy Now \(€7\.99\)/i }).click();

    await expect(page).toHaveURL(STRIPE_CHECKOUT);
    const payload = checkout[0].postDataJSON().data;
    expect(payload.mode).toBe("payment");
    expect(payload.priceId).toBeTruthy();
  });

  test("delivers the full PDF on the way back from a paid checkout", async ({
    page,
  }) => {
    await stubCallable(page, "getCheckoutSession", paidSession);
    await stubStripeCheckout(page);

    // Analyze a chat first: that is what the one-time payment buys, and it has
    // to survive the redirect to Stripe and back.
    await page.goto("/");
    await analyzeChat(page);
    await startOneTimeCheckout(page);

    const downloadPromise = page.waitForEvent("download");
    await returnFromCheckout(page, "cs_test_paid");

    // While the payment is confirmed and the PDF built, a card on screen says
    // so: without it the buyer stares at the top of the page until the file
    // suddenly appears.
    const status = page.locator("[data-purchase-status]");
    await expect(status).toBeInViewport();

    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
    await expect(status).toHaveAttribute("data-stage", "ready");
    await expect(status).toContainText("Your PDF is ready");

    // Stripe drops the buyer at the top of a long page — they should be looking
    // at the download section they paid for, not at the hero.
    await expect(page.locator("#payButton")).toBeInViewport();

    // The proof of payment must not stay in the URL, where a reload or a shared
    // link would replay it.
    await expect(page).toHaveURL(/\/$/);

    // The full PDF stays unlocked for the session instead of showing the
    // pricing table again.
    await expect(page.getByText("Choose Your Plan")).toHaveCount(0);
  });

  test.describe("on an iPhone", () => {
    test.use({
      userAgent:
        "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1",
    });

    test("makes the paid PDF on the way back, then saves it on a tap @ios", async ({
      page,
    }) => {
      test.setTimeout(180_000);
      await stubCallable(page, "getCheckoutSession", paidSession);
      await stubStripeCheckout(page);
      await page.goto("/");
      await analyzeChat(page);
      await startOneTimeCheckout(page);

      const downloads = [];
      page.on("download", (download) => downloads.push(download));
      await returnFromCheckout(page, "cs_test_paid");

      // A download there would only open the PDF in place of the page, so
      // the card says how to save it instead of claiming it was saved.
      const status = page.locator("[data-purchase-status]");
      await expect(status).toHaveAttribute("data-stage", "ready", {
        timeout: 120_000,
      });
      await expect(status).toContainText("Tap “Save PDF”");
      const save = page.locator("[data-pdf-download]");
      await expect(save).toHaveText("Save PDF");
      expect(downloads).toEqual([]);

      await page.evaluate(() => {
        window.__shared = [];
        navigator.canShare = () => true;
        navigator.share = async ({ files }) => {
          window.__shared.push(...files.map((f) => `${f.type} ${f.name}`));
        };
      });
      await save.click();
      await expect
        .poll(() => page.evaluate(() => window.__shared))
        .toEqual([expect.stringMatching(/^application\/pdf .+\.pdf$/)]);
      expect(downloads).toEqual([]);
    });
  });

  test("brings a buyer on the court evidence page back there with the court PDF", async ({
    page,
  }) => {
    await stubCallable(page, "getCheckoutSession", paidSession);
    const checkout = await stubStripeCheckout(page);

    await page.goto("/tools/court-evidence");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(EXAMPLE_CHAT);
    await startOneTimeCheckout(page);

    const { successUrl } = checkout[0].postDataJSON().data;
    expect(successUrl).toMatch(/\/tools\/court-evidence\/?\?session_id=/);

    const downloadPromise = page.waitForEvent("download");
    await page.goto(
      `/tools/court-evidence?session_id=cs_test_paid&payment_success=true`,
    );
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(
      /^WhatsAnalyze Court Transcript.*\.pdf$/,
    );
    await expect(page).toHaveURL(/\/tools\/court-evidence\/?$/);
  });

  test.describe("a KakaoTalk chat bought before its seconds were read", () => {
    // Fingerprints hold local times.
    test.use({ timezoneId: "Europe/Berlin" });

    const upload = (page, lastTime) =>
      page.locator("#dropzone-slot input[type=file]").setInputFiles({
        name: "KakaoTalk_Chat.csv",
        mimeType: "text/csv",
        buffer: Buffer.from(
          `Date,User,Message\n2026-03-14 06:49:07,"Alice","hi"\n2026-03-14 ${lastTime},"Bob","hey"`,
        ),
      });

    test("is still unlocked, and no other one is", async ({ page }) => {
      await page.addInitScript(() =>
        sessionStorage.setItem(
          "whatsanalyze_one_time_purchase",
          // As in utils/chatFingerprint.spec.js
          JSON.stringify({ sessionId: "cs_test", chatFingerprint: "tf4k0g" }),
        ),
      );
      await page.goto("/tools/court-evidence");
      await upload(page, "06:50:41");
      await expect(page.locator("#payButton")).toBeVisible();
      await expect(
        page.getByRole("button", { name: /^Download now$/i }),
      ).toBeVisible();

      await page.goto("/tools/court-evidence");
      await upload(page, "06:55:41");
      await expectPaywall(page);
    });
  });

  test("makes the excerpt that was chosen before paying, and unlocks the whole chat", async ({
    page,
  }) => {
    await stubCallable(page, "getCheckoutSession", paidSession);
    await stubStripeCheckout(page);

    await page.goto("/tools/court-evidence");
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(EXAMPLE_CHAT);
    await page.locator('[name="court-language"]').selectOption("de");
    await page.locator('input[name="court-part"][value="true"]').check();
    await page.locator('input[name="court-from"]').fill("2020-09-27");
    await page.locator('input[name="court-to"]').fill("2020-12-16");
    // The button says what it gives.
    await expect(
      page.getByRole("button", { name: "Download full chat PDF" }),
    ).toHaveCount(0);
    await startOneTimeCheckout(page, "Download excerpt as PDF");

    const downloadPromise = page.waitForEvent("download");
    await page.goto(
      `/tools/court-evidence?session_id=cs_test_paid&payment_success=true`,
    );
    expect((await downloadPromise).suggestedFilename()).toContain(
      "Auszug 2020-09-27 bis 2020-12-16",
    );

    // Paid for once: any other period of this chat, and all of it.
    await page.locator('input[name="court-part"][value="false"]').check();
    const whole = page.waitForEvent("download");
    await page.locator("[data-pdf-download]").click();
    expect((await whole).suggestedFilename()).toMatch(
      /^WhatsAnalyze Chat-Abschrift - J\w+ Doe\.pdf$/,
    );
  });

  test("hands the GA identifiers to checkout, so the sale can be attributed", async ({
    page,
  }) => {
    // The purchase itself is reported by the Stripe webhook, which sees the
    // money but not the visitor. These ids are the whole link between the two.
    const checkout = await stubStripeCheckout(page);
    await setGaCookies(page);
    await page.addInitScript(() =>
      window.localStorage.setItem("wa-first-landing", "/wrapped/"),
    );

    await page.goto("/");
    await analyzeChat(page);
    await startOneTimeCheckout(page);

    // The page checkout started on and the first landing page go along, so
    // the purchase can be attributed to them too.
    expect(checkout[0].postDataJSON().data.analytics).toEqual({
      clientId: "1234567890.1700000000",
      sessionId: "1700000123",
      contentGroup: "/",
      firstLanding: "/wrapped/",
      device: "desktop",
      sourcePage: "/",
    });
  });

  test("still starts checkout when GA never loaded", async ({ page }) => {
    // An ad blocker: analytics agreed to, but no ids to send, and buying must
    // work exactly the same.
    const checkout = await stubStripeCheckout(page);

    await page.goto("/");
    await analyzeChat(page);
    await startOneTimeCheckout(page);

    // Only the product the sale came from, the page and the kind of device,
    // which need no cookie.
    expect(checkout[0].postDataJSON().data.analytics).toEqual({
      contentGroup: "/",
      device: "desktop",
      sourcePage: "/",
    });
  });

  test.describe("with analytics declined", () => {
    test.use({ consent: "denied" });

    test("hands checkout no GA identifiers, even with old cookies", async ({
      page,
    }) => {
      // Without them the webhook reports nothing to GA
      // (functions/src/analytics/measurementProtocol.ts), so this is what
      // keeps a sale of someone who said no away from Google.
      const checkout = await stubStripeCheckout(page);
      await setGaCookies(page);

      await page.goto("/");
      await analyzeChat(page);
      await startOneTimeCheckout(page);

      // The checkout still includes the current page and device, but no
      // cookie identifiers, content group or saved first landing.
      expect(checkout[0].postDataJSON().data.analytics).toEqual({
        device: "desktop",
        sourcePage: "/",
      });
    });
  });

  test("locks the full PDF again when a different chat is uploaded", async ({
    page,
  }) => {
    await stubCallable(page, "getCheckoutSession", paidSession);
    await stubStripeCheckout(page);

    await page.goto("/");
    await analyzeChat(page);
    // Buy through the paywall, so the purchase is tied to the chat on screen.
    await startOneTimeCheckout(page);

    const downloadPromise = page.waitForEvent("download");
    await returnFromCheckout(page, "cs_test_paid");
    await downloadPromise;

    // A single payment buys the PDF of one chat. The next upload is a new chat,
    // and has to be paid for.
    await analyzeChat(page, otherChatFile());
    await expect(page.locator("#chat")).toContainText("message 0 🎉");
    await expectPaywall(page);
    await expect(
      page.getByText("Your full chat PDF is paid for"),
    ).toBeVisible();
  });

  test("keeps the paywall closed for a purchase that names no chat", async ({
    page,
  }) => {
    // What a browser is left with after paying on a build that did not record
    // the chat yet. It must not unlock whatever chat is opened next.
    await page.addInitScript(() => {
      sessionStorage.setItem(
        "whatsanalyze_one_time_purchase",
        JSON.stringify({ sessionId: "cs_test_without_chat" }),
      );
    });

    await page.goto("/");
    await analyzeChat(page);

    await expectPaywall(page);
  });

  test("keeps the paywall closed when the checkout session was not paid", async ({
    page,
  }) => {
    await stubCallable(page, "getCheckoutSession", {
      ...paidSession,
      payment_status: "unpaid",
    });

    await page.goto("/");
    await analyzeChat(page);
    await returnFromCheckout(page, "cs_test_unpaid");

    await expectPaywall(page);
  });
});

test.describe("starting a subscription", () => {
  test("charges the full subscription price from /wrapped", async ({
    page,
  }) => {
    test.skip(!WRAPPED_PAYWALL_ENABLED, "no pricing card on a free /wrapped");
    const checkout = await stubStripeCheckout(page);

    await page.goto("/wrapped");
    await page.getByRole("button", { name: "Subscribe Now" }).click();

    await expect(page).toHaveURL(/^https:\/\/checkout\.stripe\.test\//);
    // The reduced first month is a server-side coupon on the full price, so
    // the client must ask for the full subscription price, never a cheaper one.
    const payload = checkout[0].postDataJSON().data;
    expect(payload.mode).toBe("subscription");
    expect(payload.priceId).toBe("price_1UGehh74KJ57kF2woEzDq1UR");
  });

  // Without them the backend falls back to /subscribe, and someone who paid
  // from inside Wrapped never sees the Wrapped success page.
  test("brings a subscriber who paid inside Wrapped back into Wrapped", async ({
    page,
  }) => {
    test.skip(!WRAPPED_PAYWALL_ENABLED, "no pricing card on a free /wrapped");
    const checkout = await stubStripeCheckout(page);

    await page.goto("/wrapped");
    await page.getByRole("button", { name: "Subscribe Now" }).click();
    await expect(page).toHaveURL(/^https:\/\/checkout\.stripe\.test\//);

    const payload = checkout[0].postDataJSON().data;
    expect(payload.successUrl).toMatch(
      /\/wrapped\/subscription\/success\/\?session_id=\{CHECKOUT_SESSION_ID\}$/,
    );
    expect(payload.cancelUrl).toMatch(/\/wrapped\/subscription\/canceled\/$/);
  });

  /**
   * Both entry points used to be `<component :is="'NuxtLink'">`, which ships a
   * literal `<NUXTLINK>` element: a CTA that looks right and goes nowhere. The
   * header nav was the only way left into the subscription from the analyzer.
   */
  test("reaches the subscription page from the analyzed chat", async ({
    page,
  }) => {
    await page.goto("/");
    await analyzeChat(page);

    // Nothing on the results may be one of those unclickable pseudo-elements.
    await expect(page.locator("nuxtlink")).toHaveCount(0);

    await page.getByRole("link", { name: "Subscribe Now" }).click();
    await page.waitForURL(/\/subscribe\/?\?from=(\/|%2F)$/);
    await expect(
      page.getByRole("button", { name: "Subscribe Now" }),
    ).toBeVisible();
  });

  test("starts the subscription checkout from the paywall dialog", async ({
    page,
  }) => {
    const checkout = await stubStripeCheckout(page);
    await page.goto("/");
    await analyzeChat(page);

    await page
      .getByRole("button", { name: /Download full chat PDF/i })
      .first()
      .click();
    // The subscription leads the dialog: its first month costs less than
    // the one PDF.
    const subscribe = page.locator("[data-pdf-subscribe]");
    await expect(subscribe).toHaveText("Subscribe Now");
    await expect(page.getByText("€4.99", { exact: true })).toBeVisible();
    // Both products are on view, so both are recorded as seen.
    const viewed = (await gaEvents(page))
      .filter((e) => e.name === "view_item")
      .map((e) => e.params.items[0].item_id);
    expect(viewed).toEqual(
      expect.arrayContaining(["full_chat_pdf", "pro_subscription"]),
    );
    await subscribe.click();

    // One tap to Stripe, as for the one-time payment; /subscribe only
    // confirms it on the way back to this page.
    await expect(page).toHaveURL(STRIPE_CHECKOUT);
    const payload = checkout[0].postDataJSON().data;
    expect(payload.mode).toBe("subscription");
    expect(payload.successUrl).toMatch(
      /\/subscribe\/?\?session_id=\{CHECKOUT_SESSION_ID\}&from=(%2F|\/)$/,
    );
  });

  test("keeps the subscription page one link away in the dialog", async ({
    page,
  }) => {
    await page.goto("/");
    await analyzeChat(page);
    await page
      .getByRole("button", { name: /Download full chat PDF/i })
      .first()
      .click();
    await page.locator("[data-pdf-subscribe-more]").click();

    await page.waitForURL(/\/subscribe\/?\?from=(\/|%2F)$/);
    await expect(page.getByTestId("from-pdf")).toContainText(
      "Your PDF is waiting",
    );
  });

  test("makes the PDF for someone who subscribed from its paywall", async ({
    page,
  }) => {
    await stubStripeCheckout(page);
    await stubCallable(page, "getCheckoutSession", {
      mode: "subscription",
      payment_status: "paid",
      subscription: "sub_from_pdf",
      customer_details: { email: "buyer@example.com" },
    });
    await stubCallable(page, "verifySubscription", activeSubscription());

    await page.goto("/");
    await analyzeChat(page);
    await page
      .getByRole("button", { name: /Download full chat PDF/i })
      .first()
      .click();
    await page.locator("[data-pdf-subscribe]").click();
    await page.waitForURL(STRIPE_CHECKOUT);

    // Stripe sends subscribers to /subscribe, which sends them on to the chat.
    const downloadPromise = page.waitForEvent("download");
    await page.goto("/subscribe?session_id=cs_test_sub&from=%2F");
    await expect(page.locator("[data-sub-returning]")).toContainText(
      "make your PDF",
    );

    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("#payButton")).toBeInViewport();
    const status = page.locator("[data-purchase-status]");
    await expect(status).toHaveAttribute("data-stage", "ready");
    await expect(status).toBeInViewport();
  });

  test("makes the PDF for someone who subscribed from the pricing card", async ({
    page,
  }) => {
    await stubStripeCheckout(page);
    await stubCallable(page, "getCheckoutSession", {
      mode: "subscription",
      payment_status: "paid",
      subscription: "sub_from_card",
      customer_details: { email: "buyer@example.com" },
    });
    await stubCallable(page, "verifySubscription", activeSubscription());

    await page.goto("/");
    await analyzeChat(page);
    await page.getByRole("link", { name: "Subscribe Now" }).click();
    await expect(page.getByTestId("from-pdf")).toBeVisible();
    await page.getByRole("button", { name: "Subscribe Now" }).click();
    await page.waitForURL(STRIPE_CHECKOUT);

    const downloadPromise = page.waitForEvent("download");
    await page.goto("/subscribe?session_id=cs_test_sub&from=%2F");
    await expect(page.locator("[data-sub-returning]")).toContainText(
      "make your PDF",
    );
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
  });

  test("makes no PDF for someone who subscribed from elsewhere", async ({
    page,
  }) => {
    await stubStripeCheckout(page);
    await stubCallable(page, "getCheckoutSession", {
      mode: "subscription",
      payment_status: "paid",
      subscription: "sub_from_results",
      customer_details: { email: "buyer@example.com" },
    });
    await stubCallable(page, "verifySubscription", activeSubscription());
    const downloads = [];
    page.on("download", (download) => downloads.push(download));

    await page.goto("/");
    await analyzeChat(page);
    // Not from the PDF section: straight to the subscription page.
    await page.goto("/subscribe?from=%2F");
    await expect(page.getByTestId("from-pdf")).toHaveCount(0);
    await page.getByRole("button", { name: "Subscribe Now" }).click();
    await page.waitForURL(STRIPE_CHECKOUT);

    await page.goto("/subscribe?session_id=cs_test_sub&from=%2F");
    await expect(page).toHaveURL(/\/$/);
    // Unlocked, but theirs to click: they did not come for the PDF.
    await expect(
      page.getByRole("button", { name: /^Download now$/i }),
    ).toBeVisible();
    await page.waitForTimeout(1500);
    expect(downloads).toHaveLength(0);
    await expect(page.locator("[data-purchase-status]")).toHaveCount(0);
  });

  test("sends a subscriber from /subscribe to Stripe checkout", async ({
    page,
  }) => {
    const checkout = await stubStripeCheckout(page);

    await page.goto("/subscribe");
    await page.getByRole("button", { name: "Subscribe Now" }).click();

    await expect(page).toHaveURL(STRIPE_CHECKOUT);
    expect(checkout).toHaveLength(1);
  });

  // One action, one name. It used to be "Subscribe Now with Stripe" here,
  // "Subscribe Now" in the pricing table and "Upgrade to Pro" in Wrapped.
  test("calls starting a subscription the same thing everywhere", async ({
    page,
  }) => {
    const paths = WRAPPED_PAYWALL_ENABLED
      ? ["/subscribe", "/wrapped"]
      : ["/subscribe"];
    for (const path of paths) {
      await page.goto(path);
      await expect(
        page.getByRole("button", { name: "Subscribe Now", exact: true }),
      ).toBeVisible();
    }
  });
});

test.describe("quoting prices", () => {
  test("quotes what Stripe charges, in one format", async ({ page }) => {
    await page.goto("/");
    await analyzeChat(page);

    const prices = page.locator(".pricing-card__price");
    await expect(prices.nth(0)).toHaveText("€0");
    // One format throughout, and a badge computed from the two prices beside
    // it: 15 → 7.99 is 47% off, and claiming more is a price indication risk
    // in the EU.
    await expect(prices.nth(1)).toHaveText(/^€7\.99\s*-47%\s*€15$/);
    // The intro month is a flat 5 € off coupon on the monthly price, so the
    // two have to be quoted 5 € apart or checkout contradicts the table.
    await expect(prices.nth(2)).toHaveText("€4.99 First Month");
    await expect(page.locator(".pricing-card__was--block")).toHaveText(
      "then €9.99/month",
    );

    // No "7,99 Euro" next to "7.99 EUR" next to "€9.99/month".
    await expect(
      page.locator(".pricing-card").getByText(/EUR|Euro/),
    ).toHaveCount(0);
  });

  // The main subscription funnel used to translate its nav and nothing else,
  // so /de/subscribe sold a German reader an English page — down to "€4,99
  // first month then €10 / month", which was not even the price charged.
  test("sells the subscription in the reader's language", async ({ page }) => {
    const expected = {
      de: {
        title: "Sieh alles, was die KI in deinem Chat gefunden hat",
        follow: "danach 9,99 € / Monat",
        pdf: "7,99 € pro PDF",
      },
      fr: {
        title: "Découvrez tout ce que l'IA a trouvé dans votre conversation",
        follow: "puis 9,99 € / mois",
        pdf: "7,99 € l'unité",
      },
      it: {
        title: "Scopri tutto quello che l'IA ha trovato nella tua chat",
        follow: "poi 9,99 € / mese",
        pdf: "7,99 € l'uno",
      },
      es: {
        title: "Descubre todo lo que la IA encontró en tu chat",
        follow: "luego 9,99 € / mes",
        pdf: "7,99 € cada uno",
      },
      pt: {
        title: "Veja tudo o que a IA encontrou na sua conversa",
        follow: "depois € 9,99 / mês",
        pdf: "€ 7,99 cada",
      },
    };

    for (const [locale, { title, follow, pdf }] of Object.entries(expected)) {
      await page.goto(`/${locale}/subscribe`);
      await expect(page.locator(".sub-title")).toHaveText(title);
      // The symbol position and the decimal comma follow the locale, so this
      // is the one place the recurring price can be checked as it is read.
      await expect(page.locator(".plan-price .follow-on").first()).toHaveText(
        follow,
      );
      await expect(page.locator(".compare")).toContainText(pdf);
      await expect(page.locator(".sub-page__container")).not.toContainText(
        "See everything the AI found",
      );
    }
  });
});

/*
 * Most people open the subscribe page from the free preview of an AI
 * reading, and the page used to sell PDFs and Wrapped without a word about
 * the AI. Now it leads with it, and says the reading waits for them.
 */
test.describe("the subscribe page sells the AI", () => {
  test("tells someone from their reading that it waits for them", async ({
    page,
  }) => {
    await page.goto("/subscribe?from=/tools/ai-chat-analyzer/");

    await expect(page.getByTestId("from-ai")).toContainText(
      "Your reading is waiting for you",
    );
    await expect(page.locator(".feature-list strong").first()).toHaveText(
      "The full AI reading",
    );
    // What the preview shows of it: the charts, the words are Pro's.
    const people = page.locator(".compare tr", { hasText: "Who's who" });
    await expect(people.locator("td")).toHaveText(["Charts", "All"]);
    await expect(page.locator(".compare")).toContainText("€7.99 each");

    // Paying still takes them back to the reading afterwards.
    const checkout = await stubStripeCheckout(page);
    await page.getByRole("button", { name: "Subscribe Now" }).click();
    await expect(page).toHaveURL(/^https:\/\/checkout\.stripe\.test\//);
    expect(checkout[0].postDataJSON().data.successUrl).toContain(
      "from=%2Ftools%2Fai-chat-analyzer%2F",
    );
  });

  test("records the page the visitor came from", async ({ page }) => {
    await page.goto("/de/subscribe?from=/de/tools/ai-chat-analyzer/");
    await expect(page.getByTestId("from-ai")).toBeVisible();

    const viewed = (await gaEvents(page)).find((e) => e.name === "view_item");
    expect(viewed.params).toMatchObject({
      origin: "subscribe_page",
      source_page: "/tools/ai-chat-analyzer/",
    });
  });

  test("counts the way back from Stripe as a finished checkout, not a view", async ({
    page,
  }) => {
    await stubCallable(page, "getCheckoutSession", {
      mode: "subscription",
      payment_status: "paid",
      subscription: "sub_back",
      customer_details: { email: "buyer@example.com" },
    });
    await stubCallable(page, "verifySubscription", activeSubscription());

    await page.goto("/subscribe?session_id=cs_test_sub");
    await expect
      .poll(async () => (await gaEvents(page)).map((e) => e.name))
      .toContain("checkout_completed");

    const events = await gaEvents(page);
    expect(
      events.find((e) => e.name === "checkout_completed").params,
    ).toMatchObject({
      checkout_type: "subscription",
      origin: "subscribe_page",
    });
    expect(events.map((e) => e.name)).not.toContain("view_item");
  });

  test("says nothing about a reading to anyone else", async ({ page }) => {
    await page.goto("/subscribe?from=/wrapped/");
    await expect(page.locator(".feature-list strong").first()).toHaveText(
      "The full AI reading",
    );
    await expect(page.getByTestId("from-ai")).toHaveCount(0);
  });
});
