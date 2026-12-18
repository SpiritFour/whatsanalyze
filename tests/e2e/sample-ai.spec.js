const {
  EXAMPLE_CHAT,
  expect,
  expectSending,
  gaEvents,
  stubCallable,
  test,
} = require("./fixtures");

/**
 * The sample chat's AI readings were made in advance (utils/ai/sample.ts):
 * trying the AI on it shows those after a wait, without a call to the cloud,
 * so it costs nothing and the visitor's free preview stays theirs.
 */

const reading = (answer) => ({
  answer,
  summary: "Emma and Leo, a year in.",
  vibe: "Warm, then strained",
  people: [
    { name: "Emma", role: "The one who reaches out", style: "Warm" },
    { name: "Leo", role: "The busy one", style: "Short replies" },
  ],
  dynamics: [{ title: "Plans that fall through", description: "Often." }],
  topics: [{ title: "Gerald the pigeon", description: "A running joke." }],
  highlights: ["Lisbon"],
});

// What static/sample/ai/en.json holds, with the sample chat's own numbers
// (scripts/sample-chat/generate.mjs) so the page takes it for the sample's.
const SAMPLE_READINGS = {
  chat: { messages: 2389, from: "2025-09-12", to: "2026-10-24" },
  model: "test",
  readings: {
    none: reading(""),
    better: reading("Say when you're running late, before it's late."),
    arguments: reading("Cancelled plans."),
    effort: reading("Emma, lately."),
    "into:Emma": reading("Yes, though he shows it less."),
    "into:Leo": reading("Yes."),
    "worried:Emma": reading("Leo has been pulling away since August."),
    "worried:Leo": reading("Emma feels like an afterthought."),
    "gift:Emma": reading("Something with Gerald on it."),
    "gift:Leo": reading("Pastéis de nata."),
  },
  coach: [
    {
      id: "plans",
      kind: "ask",
      me: null,
      prompt: "Why do our plans keep falling through?",
      reply: "Work keeps winning the last-minute decisions.",
    },
    {
      id: "breakup",
      kind: "reply",
      me: "Emma",
      prompt:
        "what is that supposed to mean?? if you want to break up just say it",
      reply: "Ok, tomorrow works. Honestly, this makes me nervous.",
    },
  ],
};

const openSample = async (page) => {
  await page.route("**/sample/ai/en.json", (route) =>
    route.fulfill({ json: SAMPLE_READINGS }),
  );
  const aiCalls = await stubCallable(page, "analyzeChatAi", {});
  const coachCalls = await stubCallable(page, "coachChatAi", {});
  await page.clock.install();
  await page.goto("/tools/ai-chat-analyzer/");
  await page.getByRole("button", { name: "See a sample chat" }).click();
  await expect(page.locator("#ai-choose")).toBeVisible();
  return { aiCalls, coachCalls };
};

test("the sample's reading and coach come without asking the cloud", async ({
  page,
}) => {
  const { aiCalls, coachCalls } = await openSample(page);
  await expect(
    page.getByText("its AI readings were made in advance"),
  ).toBeVisible();

  await page
    .getByRole("button", { name: "How could we communicate better?" })
    .click();
  await page.getByRole("button", { name: "Show the AI reading" }).click();
  await expect(
    page.getByText("The AI is reading the sample chat…"),
  ).toBeVisible();
  await page.clock.fastForward(10_000);

  const report = page.locator("#ai-report");
  await expect(
    report.getByText("Say when you're running late, before it's late."),
  ).toBeVisible();
  await expect(
    report.getByText("This is the sample chat's full reading"),
  ).toBeVisible();

  // The coach offers what it has answers for, not a box to type into.
  const coach = page.locator(".coach");
  await expect(coach.locator("textarea")).toHaveCount(0);
  await coach
    .getByRole("button", { name: "Why do our plans keep falling through?" })
    .click();
  await page.clock.fastForward(3_000);
  await expect(
    coach.getByText("Work keeps winning the last-minute decisions."),
  ).toBeVisible();

  await coach.getByRole("radio", { name: "Help me reply" }).click();
  await expect(coach.getByText("Draft from Emma")).toBeVisible();

  expect(aiCalls).toHaveLength(0);
  expect(coachCalls).toHaveLength(0);

  // Then their own chat, straight from the end of the sample's reading.
  await expect(
    page.getByText("Your turn: what would your chat say?"),
  ).toBeVisible();
  // It starts the same upload flow as "Analyze your chat now".
  await page.getByRole("button", { name: "Choose my chat file" }).click();
  const flow = page.getByTestId("upload-flow");
  await flow.getByTestId("upload-flow-skip").click();
  const [chooser] = await Promise.all([
    page.waitForEvent("filechooser"),
    flow.getByTestId("upload-flow-select").click(),
  ]);
  await chooser.setFiles(EXAMPLE_CHAT);
  await expect(
    page.getByRole("button", { name: "Get my free AI preview" }),
  ).toBeVisible();
  await expect(
    page.getByText("Your turn: what would your chat say?"),
  ).toHaveCount(0);
});

test("on the sample, each side gets its own reading", async ({ page }) => {
  const { aiCalls } = await openSample(page);
  // The sample never asks who you are: it is read from Emma's side, and
  // says so where the names are.
  const people = page.locator("#ai-ask .ask__chips").first();
  await expect(people.getByRole("button", { name: "Emma" })).toHaveClass(
    /chip--on/,
  );
  await expect(
    page.getByText("In the sample, you're Emma. Tap Leo for the other side."),
  ).toBeVisible();

  await page
    .getByRole("button", {
      name: "Is there anything I should be worried about?",
    })
    .click();
  const show = page.getByRole("button", { name: "Show the AI reading" });
  await expect(show).toBeEnabled();
  await show.click();
  await page.clock.fastForward(10_000);
  const report = page.locator("#ai-report");
  await expect(
    report.getByText("Leo has been pulling away since August."),
  ).toBeVisible();
  await expect(report.getByText("Written to Emma.")).toBeVisible();

  // Leo's side: his reading, made in advance too.
  await report.getByRole("button", { name: "See Leo's side" }).click();
  await expect(
    page.getByText("The AI is reading the sample chat…"),
  ).toBeVisible();
  await page.clock.fastForward(10_000);
  await expect(
    report.getByText("Emma feels like an afterthought."),
  ).toBeVisible();
  await expect(report.getByText("Written to Leo.")).toBeVisible();
  await expect(
    report.getByRole("button", { name: "See Emma's side" }),
  ).toBeVisible();

  expect(aiCalls).toHaveLength(0);
  const events = await gaEvents(page);
  expect(
    events.filter(
      (e) => e.name === "tool_cta_click" && e.params.tool_name === "ai_sample",
    ),
  ).toMatchObject([{ params: { cta_type: "switch_reader" } }]);
  expect(events.filter((e) => e.name === "ai_analysis_finished").length).toBe(
    2,
  );
  // A side picked for the sample is not an answer to "Which one is you?".
  expect(events.filter((e) => e.name === "me_answered")).toHaveLength(0);
});

// Home, the sample, then a question about "me" from its results: it used to
// wait, greyed out, for a name chosen a screen further down.
test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("the sample's question about me needs no pick @mobile @phone-only", async ({
    page,
  }) => {
    await page.route("**/sample/ai/en.json", (route) =>
      route.fulfill({ json: SAMPLE_READINGS }),
    );
    const aiCalls = await stubCallable(page, "analyzeChatAi", {});
    await page.clock.install();
    await page.goto("/");
    await page
      .locator("#dropzone-slot")
      .getByRole("button", { name: "See a sample chat" })
      .click();
    await expect(page.locator("#ask-ai")).toBeVisible();
    await page
      .locator("#ask-ai")
      .getByRole("link", { name: "Is the other person into me?" })
      .click();

    const flow = page.getByTestId("ai-flow");
    await expectSending(page, "Is the other person into me?");
    await expect(flow.getByTestId("ai-card-me")).toHaveCount(0);
    await page.clock.fastForward(6_000);
    await expect(
      flow.getByText("The AI is reading the sample chat…"),
    ).toBeVisible();
    await page.clock.fastForward(10_000);
    const report = flow.locator("#ai-report");
    await expect(
      report.getByText("Yes, though he shows it less."),
    ).toBeVisible();
    await expect(report.getByText("Written to Emma.")).toBeInViewport();
    await expect(
      report.getByRole("button", { name: "See Leo's side" }),
    ).toBeInViewport();
    expect(aiCalls).toHaveLength(0);
  });
});

test("a question of one's own needs one's own chat", async ({ page }) => {
  const { aiCalls } = await openSample(page);
  await page.getByRole("button", { name: "Ask your own question" }).click();
  await expect(
    page.getByText("Your own question needs your own chat."),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Show the AI reading" }),
  ).toBeDisabled();
  expect(aiCalls).toHaveLength(0);
});

test("a sample that can't load says so plainly", async ({ page }) => {
  // Offline, or the server gone: the browser's own "Load failed" told
  // nobody anything.
  await page.route("**/sample/chat.txt", (route) => route.abort());
  await page.goto("/tools/ai-chat-analyzer/");
  await page.getByRole("button", { name: "See a sample chat" }).click();
  await expect(
    page.getByText(
      "Couldn't load the sample chat. Check your connection and try again.",
    ),
  ).toBeVisible();
});

test("the sample keeps its name after a reload", async ({ page }) => {
  await openSample(page);
  await page.reload();
  await expect(
    page.getByText("Sample WhatsApp Chat (Emma & Leo)"),
  ).toBeVisible();
});
