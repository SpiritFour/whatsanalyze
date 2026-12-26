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
});

// From 20 December to 15 January the home page's AI card asks the New
// Year's question (?ask=newyear): the reader sees the short question, the
// model gets it with what to check in the chat.
test("the home page's New Year card asks for resolutions", async ({ page }) => {
  test.skip(!newYearSeason(), "only from 20 December to 15 January");
  const calls = await stubCallable(page, "analyzeChatAi", {
    insights: {
      answer: "Book the trip you keep planning. What will you book first?",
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
  await expect(page.getByTestId("home-feature-ai")).toHaveCount(0);
  await page.getByTestId("home-feature-newyear").click();
  await expect(page.getByTestId("upload-flow")).toBeVisible();
  await page.locator("#uploadmytextfile").setInputFiles(EXAMPLE_CHAT);
  await expect(page).toHaveURL(/\/tools\/ai-chat-analyzer\/?\?ask=newyear$/);
  await expectAsked(page, "Which New Year's resolutions does our chat need?");

  await page.getByRole("button", { name: "Get my free AI preview" }).click();
  await expect(page.locator(".report-answer")).toContainText("Book the trip");
  const sent = JSON.parse(calls[0].postData()).data;
  expect(sent.ask.question).toMatch(
    /^Which New Year's resolutions does our chat need\? Check: .+ End with one question for us\.$/,
  );
  // About both of them: who "I" is doesn't go to the model.
  expect(sent.ask.me ?? null).toBeNull();
});
