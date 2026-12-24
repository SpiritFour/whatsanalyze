/**
 * Wrapped's AI slides (utils/wrapped/aiSlides.ts): offered at the end of the
 * reader's own story, on its last slide, and written for Pro.
 * The model never runs here: createWrappedSlides is answered by the test.
 */
const {
  EXAMPLE_CHAT,
  activeSubscription,
  expect,
  gaEvents,
  stubCallable,
  stubCallableFailure,
  stubShareStore,
  test,
  withoutWrappedAi,
} = require("./fixtures");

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
  typical: [
    { alias: "Person A", text: "are you there yet?" },
    { alias: "Person B", text: "define there" },
  ],
  emojis: [
    { alias: "Person A", emoji: "🧭", reason: "Knows the way." },
    { alias: "Person B", emoji: "🐌", reason: "Is on the way." },
  ],
  dictionary: [{ word: "on my way", meaning: "Still at home." }],
  message: { alias: "Person B", quote: "I did leave", why: "Did not." },
  movie: {
    title: "Nearly There",
    genre: "Slow thriller",
    tagline: "The table was booked.",
    starring: [{ alias: "Person A", role: "Waits" }],
  },
  powers: [
    { alias: "Person A", emoji: "⏰", power: "Is early", weakness: "Trains" },
    { alias: "Person B", emoji: "🛌", power: "Sleeps", weakness: "Doorbells" },
  ],
  names: ["Table for two", "On my way", "Where are you"],
  gag: "Whether Person B has left the house yet.",
  forecast: "Person A will send a calendar invite for lunch.",
};

/** Steps on until `target` is on screen, as the arrow key does. */
const stepTo = async (page, target, max = 45) => {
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

const LOGIN = { email: "a@example.com", subscriptionId: "sub_123" };
const setLogin = (subscription) =>
  localStorage.setItem(
    "subscription",
    JSON.stringify({ subscription, isVerified: true }),
  );
const subscription = () => ({ ...activeSubscription(), ...LOGIN });
const logIn = (page) => page.addInitScript(setLogin, subscription());

/** The tap, and the countdown that can still be cancelled, run out. */
const reveal = async (page) => {
  await page.getByTestId("ai-make").click();
  await expect(page.getByTestId("ai-send")).toContainText(
    /Sending to the AI in \d s/,
  );
  await expect(page.getByTestId("ai-send")).toHaveCount(0);
};

const steps = async (page) =>
  (await gaEvents(page))
    .filter((event) => event.name === "wrapped_ai_slides")
    .map((event) => event.params.step);

const dataOf = (request) => request.postDataJSON().data;

test.describe("Wrapped's AI slides", () => {
  test("without Pro: what they are and the way to Pro, and nothing is sent @mobile", async ({
    page,
  }) => {
    const slides = await stubCallable(page, "createWrappedSlides", {
      slides: SLIDES,
    });
    await openOwnStory(page);
    await stepTo(page, page.getByTestId("save-image"));
    const offer = page.getByTestId("ai-offer");
    await expect(offer).toContainText("Your awards");
    await expect(page.getByTestId("ai-pro")).toHaveText(/I want 11 more cards/);
    // Someone in the chat, by name.
    await expect(offer).toContainText("What award does Jane get?");
    await expect(offer).toContainText("€4.99 first month · then €9.99");
    await expect(page.getByTestId("ai-make")).toHaveCount(0);
    // One way to the AI, not two.
    await expect(page.getByTestId("ai-year")).toHaveCount(0);

    await page.getByTestId("ai-pro").click();
    await page.waitForURL(/\/subscribe\/?\?from=/);
    await expect(page.getByText("11 AI cards for your Wrapped")).toBeVisible();
    expect(slides).toHaveLength(0);
    expect(await steps(page)).toEqual(["offered"]);

    // Subscribed, and back on the story: where they left, ready to go.
    await page.evaluate(setLogin, subscription());
    await page.goto("/wrapped/results/");
    await reveal(page);
    await expect(page.getByTestId("ai-awards")).toBeVisible();
    expect(slides).toHaveLength(1);
  });

  test("with Pro they are written on a tap, and play before the last slide", async ({
    page,
  }) => {
    await logIn(page);
    const slides = await stubCallable(page, "createWrappedSlides", {
      slides: SLIDES,
    });
    await openOwnStory(page);
    await stepTo(page, page.getByTestId("ai-make"));
    await expect(page.getByTestId("ai-pro")).toHaveCount(0);
    await expect(page.getByTestId("ai-offer")).toContainText(
      "Included in your Pro",
    );
    // Not before they ask for it.
    expect(slides).toHaveLength(0);
    await page.getByTestId("ai-make").click();

    const awards = page.getByTestId("ai-awards");
    await expect(awards).toBeVisible();
    // The placeholders are people again, also inside a sentence.
    await expect(awards).toContainText("Calendar Whisperer");
    await expect(awards).toContainText(/(John|Jane) plans, (John|Jane) agrees/);
    await expect(awards).not.toContainText("Person");

    const sent = dataOf(slides[0]);
    expect(sent).toMatchObject(LOGIN);
    expect(sent.chat.people).toEqual(["Person A", "Person B"]);
    expect(JSON.stringify(sent.chat)).not.toMatch(/John|Jane/);

    // The other ten, in their order.
    for (const [card, text] of [
      ["typical", "define there"],
      ["emojis", "🐌"],
      ["dictionary", "Still at home."],
      ["message", "I did leave"],
      ["chapters", "The sequel"],
      ["gag", "left the house"],
      ["movie", "Waits"],
      ["powers", "Weakness: Doorbells"],
      ["names", "Table for two"],
      ["forecast", "calendar invite"],
    ]) {
      await page.keyboard.press("ArrowRight");
      const shown = page.getByTestId(`ai-${card}`);
      await expect(shown).toContainText(text);
      await expect(shown).not.toContainText("Person");
    }
    await stepTo(page, page.getByTestId("save-image"));
    await expect(page.getByTestId("ai-offer")).toHaveCount(0);
    await expect(page.getByTestId("ai-year")).toBeVisible();
    expect(await steps(page)).toEqual(["started", "ready"]);

    // A reload shows them again without another run.
    await page.reload();
    await stepTo(page, awards);
    expect(slides).toHaveLength(1);
  });

  test("the same chat opened again shows its cards without another run", async ({
    page,
  }) => {
    await logIn(page);
    const slides = await stubCallable(page, "createWrappedSlides", {
      slides: SLIDES,
    });
    await openOwnStory(page);
    await stepTo(page, page.getByTestId("ai-make"));
    await reveal(page);
    await expect(page.getByTestId("ai-awards")).toBeVisible();

    // Another day: the tab's own storage is gone, the saved chat is not.
    await page.evaluate(() => sessionStorage.clear());
    await openOwnStory(page);
    await stepTo(page, page.getByTestId("ai-awards"));
    await expect(page.getByTestId("ai-awards")).toContainText(
      "Calendar Whisperer",
    );
    expect(slides).toHaveLength(1);
  });

  test("a shared link has the cards in it", async ({ page, otherPerson }) => {
    const docs = await stubShareStore(page.context());
    await stubShareStore(otherPerson.context(), docs);
    await page
      .context()
      .grantPermissions(["clipboard-read", "clipboard-write"]);
    await logIn(page);
    await stubCallable(page, "createWrappedSlides", { slides: SLIDES });
    const asked = await stubCallable(otherPerson, "createWrappedSlides", {
      slides: SLIDES,
    });
    await openOwnStory(page);
    await stepTo(page, page.getByTestId("ai-make"));
    await reveal(page);
    await expect(page.getByTestId("ai-awards")).toBeVisible();
    await stepTo(page, page.getByTestId("save-image"));
    await page.getByTestId("share-image").click();
    await expect(
      page.getByText("Secure link copied to your clipboard."),
    ).toBeVisible();

    const link = await page.evaluate(() => navigator.clipboard.readText());
    await otherPerson.goto(link.replace(/^https?:\/\/[^/]+/, ""));
    await expect(otherPerson.locator(".cover-names")).toHaveText("John & Jane");
    await stepTo(otherPerson, otherPerson.getByTestId("ai-awards"));
    await expect(otherPerson.getByTestId("ai-awards")).toContainText(
      "Calendar Whisperer",
    );
    await stepTo(otherPerson, otherPerson.getByTestId("ai-forecast"));
    expect(asked).toHaveLength(0);
  });

  test("the countdown says what goes where, and cancelled nothing is sent @mobile", async ({
    page,
  }) => {
    await logIn(page);
    const slides = await stubCallable(page, "createWrappedSlides", {
      slides: SLIDES,
    });
    await openOwnStory(page);
    await stepTo(page, page.getByTestId("ai-make"));

    const send = page.getByTestId("ai-send");
    await page.getByTestId("ai-make").click();
    await expect(send).toContainText("OpenAI");
    await page.getByTestId("ai-send-cancel").click();
    await expect(send).toHaveCount(0);

    // Escape is a no as well.
    await page.getByTestId("ai-make").click();
    await expect(send).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(send).toHaveCount(0);

    // Longer than the countdown.
    await page.waitForTimeout(6_000);
    expect(slides).toHaveLength(0);
    await expect(page.getByTestId("ai-make")).toBeVisible();
    expect(await steps(page)).toEqual(["cancelled", "cancelled"]);
  });

  test("while they are written, the card and the share button make way for a big sign", async ({
    page,
  }) => {
    await logIn(page);
    await stubCallable(page, "createWrappedSlides", { slides: SLIDES });
    let answer;
    const held = new Promise((resolve) => (answer = resolve));
    await page.route("**/createWrappedSlides", async (route) => {
      if (route.request().method() === "POST") await held;
      return route.fallback();
    });
    await openOwnStory(page);
    await stepTo(page, page.getByTestId("ai-make"));
    await expect(page.getByTestId("share-image")).toBeVisible();
    await reveal(page);

    const sign = page.getByTestId("ai-working");
    await expect(sign).toContainText("The jury is reading your chat");
    await expect(page.getByTestId("share-image")).toHaveCount(0);
    await expect(page.getByTestId("share-card")).toHaveCount(0);
    await expect(page.getByTestId("ai-make")).toHaveCount(0);

    answer();
    await expect(page.getByTestId("ai-awards")).toBeVisible();
    await expect(sign).toHaveCount(0);
  });

  test("a card the AI had nothing for is left out", async ({ page }) => {
    await logIn(page);
    await stubCallable(page, "createWrappedSlides", {
      slides: { ...SLIDES, message: null, typical: [] },
    });
    await openOwnStory(page);
    await stepTo(page, page.getByTestId("ai-make"));
    await reveal(page);
    await expect(page.getByTestId("ai-awards")).toBeVisible();
    await page.keyboard.press("ArrowRight");
    await expect(page.getByTestId("ai-emojis")).toBeVisible();
    await stepTo(page, page.getByTestId("ai-dictionary"));
    await page.keyboard.press("ArrowRight");
    await expect(page.getByTestId("ai-chapters")).toBeVisible();
  });

  test("a run that fails can be tried again", async ({ page }) => {
    await logIn(page);
    await stubCallableFailure(page, "createWrappedSlides", "analysis_failed");
    await openOwnStory(page);
    await stepTo(page, page.getByTestId("ai-make"));
    await reveal(page);
    await expect(page.getByTestId("ai-offer").getByRole("alert")).toBeVisible();

    await page.unroute("**/createWrappedSlides");
    await stubCallable(page, "createWrappedSlides", { slides: SLIDES });
    await reveal(page);
    await expect(page.getByTestId("ai-awards")).toBeVisible();
  });

  test("today's analyses used up: says so, without another try", async ({
    page,
  }) => {
    await logIn(page);
    await stubCallableFailure(page, "createWrappedSlides", "daily_limit", {
      status: 429,
      code: "RESOURCE_EXHAUSTED",
    });
    await openOwnStory(page);
    await stepTo(page, page.getByTestId("ai-make"));
    await reveal(page);
    await expect(page.getByTestId("ai-offer").getByRole("alert")).toContainText(
      "Come back tomorrow",
    );
    await expect(page.getByTestId("ai-make")).toHaveCount(0);
  });

  test("a chat that is no longer here is asked for again", async ({ page }) => {
    await logIn(page);
    await openOwnStory(page);
    // Neither in memory nor saved: a reload with an empty library.
    await page.addInitScript(() => {
      indexedDB.open = () => {
        throw new Error("no storage");
      };
    });
    await page.reload();
    await stepTo(page, page.getByTestId("ai-make"));
    await reveal(page);
    await expect(page.getByTestId("ai-offer").getByRole("alert")).toContainText(
      "no longer in this browser",
    );
  });

  test("the sample's story has no offer", async ({ page }) => {
    await page.goto("/wrapped/results");
    await page
      .getByTestId("wrapped-empty")
      .locator(".no-story__sample")
      .click();
    await stepTo(page, page.getByTestId("make-yours"));
    await expect(page.getByTestId("ai-offer")).toHaveCount(0);
  });

  test("shows Pro's cards in the example, from the one that was tapped", async ({
    page,
  }) => {
    const calls = [];
    page.on("request", (request) => {
      if (request.url().includes("createWrappedSlides")) calls.push(request);
    });
    await page.goto("/wrapped/");
    await expect(page.locator(".story-preview__card--front")).toHaveAttribute(
      "data-card",
      "ai-emojis",
    );
    await page.getByTestId("wrapped-preview-open").click();
    await page.waitForURL(/wrapped\/results/);
    const slide = page.locator(".story-slide");
    await expect(page.getByTestId("ai-emojis")).toBeVisible();
    await expect(slide).toContainText("Pro");
    // On through the rest, to the way to one's own.
    for (const kind of [
      "dictionary",
      "chapters",
      "message",
      "gag",
      "names",
      "movie",
      "forecast",
      "powers",
    ]) {
      await stepTo(page, page.getByTestId(`ai-${kind}`));
    }
    await stepTo(page, page.getByTestId("make-yours"));
    // One at a time: a free slide always comes between two of Pro's.
    const seen = (await gaEvents(page))
      .filter((event) => event.name === "story_slide_view")
      .map((event) => event.params.slide_name);
    expect(seen[0]).toBe("AiEmojis");
    expect(seen.join(" ")).not.toMatch(/Ai\w+ Ai/);

    // After a reload they are still there. No AI was asked.
    await page.reload();
    await expect(page.locator(".cover-names")).toBeVisible();
    await stepTo(page, page.getByTestId("ai-typical"));
    await stepTo(page, page.getByTestId("ai-awards"));
    expect(calls).toHaveLength(0);
  });

  test("leaves them out of the example while they are off", async ({
    page,
  }) => {
    await withoutWrappedAi(page);
    await page.goto("/wrapped/results/");
    await page
      .getByTestId("wrapped-empty")
      .locator(".no-story__sample")
      .click();
    await expect(page.locator(".cover-names")).toBeVisible();
    for (let step = 0; step < 40; step++) {
      await expect(page.locator("[data-testid^=ai-]")).toHaveCount(0);
      if (await page.getByTestId("make-yours").count()) return;
      await page.keyboard.press("ArrowRight");
    }
    throw new Error("the story never ended");
  });
});
