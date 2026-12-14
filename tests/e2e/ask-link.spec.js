const {
  EXAMPLE_CHAT,
  expect,
  expectAsked,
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
