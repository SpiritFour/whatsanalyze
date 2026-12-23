/**
 * Wrapped's AI slides (utils/wrapped/aiSlides.ts): offered at the end of the
 * reader's own story, made with a Pro login or bought once for that story.
 * The model never runs here: createWrappedSlides is answered by the test.
 */
const {
  EXAMPLE_CHAT,
  STRIPE_CHECKOUT,
  activeSubscription,
  expect,
  gaEvents,
  stubCallable,
  stubCallableFailure,
  stubStripeCheckout,
  test,
} = require("./fixtures");

const SESSION = "cs_test_wrapped12345";

const SLIDES = {
  awards: [
    {
      alias: "Person A",
      emoji: "🗓️",
      title: "Calendar Whisperer",
      reason: "Person A plans, Person B agrees and forgets.",
    },
    {
      alias: "Person B",
      emoji: "🍕",
      title: "Pizza Ambassador",
      reason: "Every plan ends with pizza.",
    },
  ],
  chapters: [
    { when: "January", title: "The big plan", text: "Nobody knew the date." },
    { when: "March", title: "The sequel", text: "Now with a date." },
  ],
  gag: "Whether Person B has left the house yet.",
  forecast: "Person A will send a calendar invite for lunch.",
};

/** Steps on until `target` is on screen, as the arrow key does. */
const stepTo = async (page, target, max = 30) => {
  for (let i = 0; i < max && !(await target.isVisible()); i += 1) {
    await page.keyboard.press("ArrowRight");
    await page.waitForTimeout(250);
  }
  await expect(target).toBeVisible();
};

const openOwnStory = async (page) => {
  await page.goto("/wrapped/");
  await page.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
  await page.waitForURL(/wrapped\/results/);
  await expect(page.locator(".cover-names")).toHaveText("John & Jane");
};

/** Through the checkout and back, as a buyer comes back from Stripe. */
const payFor = async (page) => {
  await stubStripeCheckout(page);
  await stepTo(page, page.getByTestId("ai-offer"));
  await page.getByTestId("ai-buy").click();
  await page.waitForURL(STRIPE_CHECKOUT);
  await page.goto(`/wrapped/results/?wrapped_session=${SESSION}`);
};

const logIn = (page) =>
  page.addInitScript(
    (subscription) => {
      localStorage.setItem(
        "subscription",
        JSON.stringify({ subscription, isVerified: true }),
      );
    },
    {
      ...activeSubscription(),
      email: "a@example.com",
      subscriptionId: "sub_123",
    },
  );

const steps = async (page) =>
  (await gaEvents(page))
    .filter((event) => event.name === "wrapped_ai_slides")
    .map((event) => event.params.step);

const dataOf = (request) => request.postDataJSON().data;

test.describe("Wrapped's AI slides", () => {
  test("bought once: nothing is sent before, and the slides open after the payment @mobile", async ({
    page,
  }) => {
    const slides = await stubCallable(page, "createWrappedSlides", {
      slides: SLIDES,
    });
    const checkouts = await stubStripeCheckout(page);
    await openOwnStory(page);
    await stepTo(page, page.getByTestId("ai-offer"));
    await expect(page.getByTestId("ai-buy")).toContainText("€0.99");
    await expect(page.getByTestId("ai-pro")).toHaveAttribute(
      "href",
      /\/subscribe\/?\?from=/,
    );
    await expect(page.getByTestId("ai-offer")).toContainText("OpenAI");
    expect(await steps(page)).toEqual(["offered"]);

    await page.getByTestId("ai-buy").click();
    await page.waitForURL(STRIPE_CHECKOUT);
    expect(slides).toHaveLength(0);
    const checkout = dataOf(checkouts[0]);
    expect(checkout).toMatchObject({ mode: "payment", product: "wrapped" });
    // The function knows the price; the page doesn't get to name one.
    expect(checkout.priceId ?? null).toBeNull();
    expect(checkout.successUrl).toContain(
      "/wrapped/results/?wrapped_session={CHECKOUT_SESSION_ID}",
    );

    await page.goto(`/wrapped/results/?wrapped_session=${SESSION}`);
    const awards = page.getByTestId("ai-awards");
    await expect(awards).toBeVisible();
    // The placeholders are people again, also inside a sentence.
    await expect(awards).toContainText("Calendar Whisperer");
    await expect(awards).toContainText(/(John|Jane) plans, (John|Jane) agrees/);
    await expect(awards).not.toContainText("Person");
    await expect(page).not.toHaveURL(/wrapped_session/);

    expect(slides).toHaveLength(1);
    const sent = dataOf(slides[0]);
    expect(sent.purchase).toBe(SESSION);
    expect(sent.chat.people).toEqual(["Person A", "Person B"]);
    expect(JSON.stringify(sent)).not.toMatch(/John|Jane/);

    await stepTo(page, page.getByTestId("ai-chapters"));
    await stepTo(page, page.getByTestId("ai-forecast"));
    await stepTo(page, page.getByTestId("copy-link"));
    const events = await gaEvents(page);
    expect(
      events.filter((event) => event.name === "checkout_completed"),
    ).toHaveLength(1);
    expect(await steps(page)).toEqual(["started", "ready"]);

    // A reload shows them again without another run.
    await page.reload();
    await stepTo(page, page.getByTestId("ai-awards"));
    expect(slides).toHaveLength(1);
  });

  test("with Pro there is nothing to buy, and they are made with the login", async ({
    page,
  }) => {
    await logIn(page);
    const slides = await stubCallable(page, "createWrappedSlides", {
      slides: SLIDES,
    });
    await openOwnStory(page);
    await stepTo(page, page.getByTestId("ai-offer"));
    await expect(page.getByTestId("ai-buy")).toHaveCount(0);
    // Not before they ask for it.
    expect(slides).toHaveLength(0);
    await page.getByTestId("ai-make").click();
    await expect(page.getByTestId("ai-awards")).toBeVisible();
    expect(dataOf(slides[0])).toMatchObject({
      email: "a@example.com",
      subscriptionId: "sub_123",
    });
    expect(dataOf(slides[0]).purchase ?? null).toBeNull();
  });

  test("a run that fails after the payment can be tried again without paying", async ({
    page,
  }) => {
    await stubCallableFailure(page, "createWrappedSlides", "analysis_failed");
    await openOwnStory(page);
    await payFor(page);
    await expect(page.getByTestId("ai-offer").getByRole("alert")).toBeVisible();
    await expect(page.getByTestId("ai-buy")).toHaveCount(0);

    await page.unroute("**/createWrappedSlides");
    const slides = await stubCallable(page, "createWrappedSlides", {
      slides: SLIDES,
    });
    await page.getByTestId("ai-make").click();
    await expect(page.getByTestId("ai-awards")).toBeVisible();
    expect(dataOf(slides[0]).purchase).toBe(SESSION);
  });

  test("a payment that doesn't check out brings the offer back", async ({
    page,
  }) => {
    await stubCallableFailure(page, "createWrappedSlides", "purchase_invalid", {
      status: 403,
      code: "PERMISSION_DENIED",
    });
    await openOwnStory(page);
    await payFor(page);
    await expect(page.getByTestId("ai-offer").getByRole("alert")).toBeVisible();
    await expect(page.getByTestId("ai-buy")).toBeVisible();
    const names = (await gaEvents(page)).map((event) => event.name);
    expect(names).not.toContain("checkout_completed");
  });

  test("paid in a tab that lost the story: the same chat again gets them", async ({
    page,
  }) => {
    await stubCallable(page, "createWrappedSlides", { slides: SLIDES });
    await page.goto(`/wrapped/results/?wrapped_session=${SESSION}`);
    await expect(page.getByTestId("wrapped-empty")).toContainText(
      "Upload the same chat again",
    );
    await openOwnStory(page);
    await stepTo(page, page.getByTestId("ai-make"));
    await page.getByTestId("ai-make").click();
    await expect(page.getByTestId("ai-awards")).toBeVisible();
  });

  test("nobody pays when the chat is no longer here", async ({ page }) => {
    await stubCallable(page, "createWrappedSlides", { slides: SLIDES });
    await openOwnStory(page);
    // Neither in memory nor saved: a reload with an empty library.
    await page.addInitScript(() => {
      indexedDB.open = () => {
        throw new Error("no storage");
      };
    });
    await page.reload();
    await stepTo(page, page.getByTestId("ai-buy"));
    await page.getByTestId("ai-buy").click();
    await expect(page.getByTestId("ai-offer").getByRole("alert")).toContainText(
      "no longer in this browser",
    );
    await expect(page.getByTestId("ai-buy")).toHaveCount(0);
  });

  test("back from the checkout without paying: the offer again", async ({
    page,
  }) => {
    await openOwnStory(page);
    await page.goto("/wrapped/results/?wrapped_ai=back");
    await expect(page.getByTestId("ai-buy")).toBeVisible();
    await expect(page).not.toHaveURL(/wrapped_ai/);
    const names = (await gaEvents(page)).map((event) => event.name);
    expect(names).toContain("checkout_cancelled");
  });

  test("the sample's story has no offer", async ({ page }) => {
    await page.goto("/wrapped/results");
    await page
      .getByTestId("wrapped-empty")
      .locator(".no-story__sample")
      .click();
    await stepTo(page, page.getByTestId("make-yours"));
    const viewed = (await gaEvents(page)).map((e) => e.params?.slide_name);
    expect(viewed).toContain("Finale");
    expect(viewed).not.toContain("AiAwards");
  });
});
