const {
  EXAMPLE_CHAT,
  expect,
  expectAsked,
  newYearSeason,
  stubCallable,
  test,
} = require("./fixtures");

/**
 * A link that picks the AI's question (?ask=, from the analyzer's "Ask AI"
 * card and the situation pages) has to survive the prerendered page's
 * hydration, and the question has to reach the AI.
 */
test("a question picked by the link is chosen and sent", async ({ page }) => {
  const calls = await stubCallable(page, "analyzeChatAi", {
    insights: {
      answer: "Say what you need before it turns into a fight.",
      summary: "Two friends planning trips.",
      vibe: "Travel buddies",
      people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
      dynamics: [],
      topics: [],
      highlights: [],
    },
    locked: { people: 1, dynamics: 0, topics: 0, highlights: 0 },
  });

  await page.goto("/tools/ai-chat-analyzer/?ask=better");
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await expectAsked(page, "How could we communicate better?");

  await page.getByRole("button", { name: "Get my free AI preview" }).click();
  await expect(page.locator(".report-answer")).toContainText(
    "before it turns into a fight",
  );
  const sent = JSON.parse(calls[0].postData()).data;
  expect(sent.ask.question).toBe("How could we communicate better?");
  expect(sent.ask.own ?? null).toBeNull();
});

// Wrapped's last slide sends ?ask=year: the year, asked in words the reader
// can still change, since the sample has readings for the presets only.
test("Wrapped's year question is filled in and sent", async ({ page }) => {
  const calls = await stubCallable(page, "analyzeChatAi", {
    insights: {
      answer: "A year of plans that mostly happened.",
      summary: "Two friends planning trips.",
      vibe: "Travel buddies",
      people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
      dynamics: [],
      topics: [],
      highlights: [],
    },
    locked: { people: 1, dynamics: 0, topics: 0, highlights: 0 },
  });

  await page.goto("/tools/ai-chat-analyzer/?ask=year&source=wrapped");
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  // The question's own box, behind "Change the question"; the background
  // box below shares the class.
  await page
    .getByRole("button", { name: "Change the question or add context" })
    .click();
  await expect(
    page.getByPlaceholder("e.g. Why do our conversations always die out?"),
  ).toHaveValue(/^How was our 20\d\d\?/);

  await page.getByRole("button", { name: "Get my free AI preview" }).click();
  await expect(page.locator(".report-answer")).toContainText("mostly happened");
  const sent = JSON.parse(calls[0].postData()).data;
  expect(sent.ask.question).toMatch(/^How was our 20\d\d\?/);
  // Our words, so not stored as a question of their own.
  expect(sent.ask.own ?? null).toBeNull();
});

const OWN_QUESTION = "e.g. Why do our conversations always die out?";

// The panel used to fold away at the first letter: the typed question counted
// as the link's, which leads with the button that answers it.
test("a question of their own instead of the link's can be typed @mobile @ios", async ({
  page,
}) => {
  const calls = await stubCallable(page, "analyzeChatAi", {
    insights: {
      answer: "Because you both wait for the other one.",
      summary: "Two friends planning trips.",
      vibe: "Travel buddies",
      people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
      dynamics: [],
      topics: [],
      highlights: [],
    },
    locked: { people: 1, dynamics: 0, topics: 0, highlights: 0 },
  });

  // It needs to know who "I" is, so the panel is open without the toggle.
  await page.goto("/tools/ai-chat-analyzer/?ask=into");
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByRole("button", { name: "Ask your own question" }).click();

  const own = page.getByPlaceholder(OWN_QUESTION);
  await expect(own).toBeInViewport();
  await expect(own).toBeFocused();
  await page.keyboard.type("Why do we go quiet?", { delay: 20 });
  await expect(own).toHaveValue("Why do we go quiet?");
  await expect(own).toBeInViewport();

  await page.getByRole("button", { name: "Get my free AI preview" }).click();
  await expect(page.locator(".report-answer")).toContainText("wait for");
  const sent = JSON.parse(calls[0].postData()).data;
  expect(sent.ask.question).toBe("Why do we go quiet?");
  expect(sent.ask.own).toBe(true);
});

// The button used to be grey with the reason far below it.
test('says at the grey button that it needs to know who "you" is @mobile @ios', async ({
  page,
}) => {
  const calls = await stubCallable(page, "analyzeChatAi", {});
  await page.goto("/tools/ai-chat-analyzer/?ask=into");
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);

  const cloud = page.locator("#ai-cloud");
  const start = cloud.getByRole("button", { name: "Get my free AI preview" });
  const needsMe = cloud.getByTestId("ai-needs-me");
  await expect(start).toBeDisabled();
  await expect(needsMe).toContainText("Pick which one is you first");
  // Measured in one go: the page still scrolls to the card.
  const gap = await start.evaluate(
    (button) =>
      button.getBoundingClientRect().top -
      button.previousElementSibling.getBoundingClientRect().bottom,
  );
  expect(gap).toBeGreaterThanOrEqual(0);
  expect(gap).toBeLessThan(40);

  await needsMe.getByRole("button").first().click();
  await expect(needsMe).toBeHidden();
  await expect(start).toBeEnabled();
  expect(calls).toHaveLength(0);
});

test("the link's question can be emptied and written again @mobile @ios", async ({
  page,
}) => {
  await page.goto("/tools/ai-chat-analyzer/?ask=year&source=wrapped");
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  const toggle = page.getByRole("button", {
    name: "Change the question or add context",
  });
  await toggle.click();

  const own = page.getByPlaceholder(OWN_QUESTION);
  await own.fill("");
  // Still where it was, below the button that answers it.
  await expect(toggle).toBeVisible();
  await expect(own).toBeInViewport();
  await own.pressSequentially("Who wrote more?", { delay: 20 });
  await expect(own).toHaveValue("Who wrote more?");
  await expect(own).toBeInViewport();
});

// The present on the home page sends ?ask=present: the best present for the
// other person, asked like Wrapped's year.
test("the home page's present asks for a gift idea", async ({ page }) => {
  test.skip(
    newYearSeason(),
    "the New Year's card replaces it until 15 January",
  );
  const calls = await stubCallable(page, "analyzeChatAi", {
    insights: {
      answer: "A weekend trip they keep planning.",
      summary: "Two friends planning trips.",
      vibe: "Travel buddies",
      people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
      dynamics: [],
      topics: [],
      highlights: [],
    },
    locked: { people: 1, dynamics: 0, topics: 0, highlights: 0 },
  });

  await page.goto("/");
  // The present opens the home page's upload; the chat then goes to the
  // analyzer with the question, no second upload.
  await page.getByTestId("home-feature-ai").click();
  await expect(page.getByTestId("upload-flow")).toBeVisible();
  await page.locator("#uploadmytextfile").setInputFiles(EXAMPLE_CHAT);
  await expect(page).toHaveURL(/\/tools\/ai-chat-analyzer\/?\?ask=present$/);
  await page
    .getByRole("button", { name: "Change the question or add context" })
    .click();
  await expect(
    page.getByPlaceholder("e.g. Why do our conversations always die out?"),
  ).toHaveValue("What would be the best present for your chat partner?");

  await page.getByRole("button", { name: "Get my free AI preview" }).click();
  await expect(page.locator(".report-answer")).toContainText("weekend trip");
  const sent = JSON.parse(calls[0].postData()).data;
  expect(sent.ask.question).toBe(
    "What would be the best present for your chat partner?",
  );
  expect(sent.ask.own ?? null).toBeNull();
});

// From 20 December to 15 January the home page's AI card asks the New
// Year's question (?ask=newyear), which is for Pro only: no free preview
// goes out, the cloud card leads to Pro.
test("the home page's New Year card asks for resolutions", async ({ page }) => {
  test.skip(!newYearSeason(), "only from 20 December to 15 January");
  const calls = await stubCallable(page, "analyzeChatAi", { insights: {} });

  await page.goto("/");
  await expect(page.getByTestId("home-feature-ai")).toHaveCount(0);
  await page.getByTestId("home-feature-newyear").click();
  await expect(page.getByTestId("upload-flow")).toBeVisible();
  await page.locator("#uploadmytextfile").setInputFiles(EXAMPLE_CHAT);
  await expect(page).toHaveURL(/\/tools\/ai-chat-analyzer\/?\?ask=newyear$/);
  await expectAsked(
    page,
    "Create New Year's resolutions for your relationship",
  );

  await expect(page.getByTestId("ai-pro-only")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Unlock with Pro" }),
  ).toBeVisible();
  expect(calls).toHaveLength(0);
});
