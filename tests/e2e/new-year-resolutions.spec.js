/**
 * /tools/new-year-resolutions: the New Year's deep dive. It shows what the
 * AI checks and the question each check leaves the reader, and hands the
 * chat to the AI with the New Year's question already picked, in season or
 * not (a link names it).
 */
const {
  EXAMPLE_CHAT,
  activeSubscription,
  analyzeChat,
  expect,
  expectAsked,
  gaEvents,
  newYearSeason,
  stubCallable,
  test,
} = require("./fixtures");

const PAGE = "/tools/new-year-resolutions";
const QUESTION = "Create New Year's resolutions for your relationship";

test.describe("New Year's resolutions", () => {
  test("shows the seven checks, each with its question, in English and German", async ({
    page,
  }) => {
    await page.goto(PAGE);
    await expect(page.locator("h1")).toHaveText(QUESTION);
    await expect(page.locator(".check")).toHaveCount(7);
    await expect(page.locator(".check__ask").first()).toContainText(
      "Which of their messages did I leave hanging this year?",
    );
    // The example reads the same question the drop box hands over, and
    // lists its resolutions by person, then together.
    await expect(page.locator(".example")).toContainText(QUESTION);
    await expect(
      page.locator(".example [data-testid=ai-resolutions] .report-sub"),
    ).toHaveText(["Mia", "Sam", "Together"]);

    await page.goto(`/de${PAGE}`);
    await expect(page.locator("html")).toHaveAttribute("lang", /^de/);
    await expect(page.locator(".check")).toHaveCount(7);
  });

  test("hands a dropped chat to the AI with the New Year's question", async ({
    page,
  }) => {
    await page.goto(PAGE);
    await page
      .locator("#dropzone-slot input[type=file]")
      .setInputFiles(EXAMPLE_CHAT);
    await expect(page).toHaveURL(/\/tools\/ai-chat-analyzer\/?\?ask=newyear$/);
    await expect(page.locator("#ai-choose")).toBeVisible();
    await expectAsked(page, QUESTION);
  });

  test("is for Pro only: no free preview and no on-device reading", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", { insights: {} });
    await page.goto("/tools/ai-chat-analyzer/?ask=newyear");
    await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
    await expectAsked(page, QUESTION);

    await expect(page.getByTestId("ai-pro-only")).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Get my free AI preview" }),
    ).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Analyze on this device" }),
    ).toHaveCount(0);
    await page.getByRole("button", { name: "Unlock with Pro" }).click();
    await page.waitForURL((url) => url.pathname.includes("/subscribe"));
    expect(calls).toHaveLength(0);
    // Counted apart from the other ways to Pro.
    expect(
      (await gaEvents(page)).filter(
        (e) =>
          e.name === "tool_cta_click" &&
          e.params.cta_type === "subscribe" &&
          e.params.from === "newyear",
      ),
    ).toHaveLength(1);
  });

  test("a subscriber gets the resolutions, by person and together", async ({
    page,
  }) => {
    // A visitor picks it, subscribes, and comes back to the question.
    await page.goto("/tools/ai-chat-analyzer/?ask=newyear");
    await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
    await page.getByRole("button", { name: "Unlock with Pro" }).click();
    await page.waitForURL((url) => url.pathname.includes("/subscribe"));

    await stubCallable(page, "getCheckoutSession", {
      mode: "subscription",
      payment_status: "paid",
      subscription: "sub_test123",
      customer_details: { email: "test@example.com" },
    });
    await stubCallable(page, "verifySubscription", activeSubscription());
    await stubCallable(page, "getAiAllowance", { remaining: 5, limit: 10 });
    const calls = await stubCallable(page, "analyzeChatAi", {
      insights: {
        answer: "Plans keep slipping. Which one do you start with?",
        summary: "Two friends planning trips.",
        vibe: "Travel buddies",
        people: [
          { name: "Person A", role: "Planner", style: "Long messages" },
          { name: "Person B", role: "Joker", style: "Short messages" },
        ],
        dynamics: [],
        topics: [],
        highlights: [],
        resolutions: [
          {
            who: "Person A",
            title: "Fly solo once",
            description: "Said in May.",
          },
          { who: "Person B", title: "Write first", description: "Autumn." },
          {
            who: "together",
            title: "Book the trip",
            description: "Six times.",
          },
        ],
      },
      remaining: 4,
      limit: 10,
    });
    await page.goto(
      `/subscribe?session_id=cs_test_subscription&from=${encodeURIComponent("/tools/ai-chat-analyzer/")}`,
    );
    await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
    await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
    await expectAsked(page, QUESTION);
    await expect(page.getByTestId("ai-pro-only")).toHaveCount(0);
    await page.getByRole("button", { name: "Get my AI report" }).click();

    const groups = page.locator("#ai-report [data-testid=ai-resolutions]");
    await expect(groups.locator(".report-sub")).toHaveCount(3);
    await expect(groups.last().locator(".report-sub")).toHaveText("Together");
    await expect(groups.last()).toContainText("Book the trip");
    // Real names, not the placeholders the model wrote.
    await expect(page.locator("#ai-report")).not.toContainText("Person A");
    const sent = JSON.parse(calls[0].postData()).data;
    expect(sent.ask.preset).toBe("newyear");
    expect(sent.ask.question).toMatch(/^Which New Year's resolutions/);
    expect(sent.subscriptionId).toBe("sub_test123");
  });

  test("asks for the reader's own chat when the sample is open", async ({
    page,
  }) => {
    // The sample's readings were made for the other questions.
    await page.goto("/tools/ai-chat-analyzer/?ask=newyear&try=sample");
    await expect(
      page.getByText("This question needs your own chat"),
    ).toBeVisible();
  });

  test("closes the results' AI questions, marked Pro, for the reader's own chat @mobile", async ({
    page,
  }) => {
    test.skip(!newYearSeason(), "only from 20 December to 15 January");
    await page.goto("/");
    await expect(
      page.getByTestId("home-feature-newyear").getByTestId("pro-badge"),
    ).toBeVisible();
    await analyzeChat(page);
    const questions = page.locator("#ask-ai").getByRole("link");
    // The only one that needs Pro, after the free ones; read out with it.
    await expect(questions.getByTestId("pro-badge")).toHaveCount(1);
    await expect(questions.last()).toHaveAccessibleName(`${QUESTION} Pro`);
    await questions.last().click();
    await expect(page).toHaveURL(/\?ai=newyear/);
  });

  test("a subscriber sees no Pro badge", async ({ page }) => {
    test.skip(!newYearSeason(), "only from 20 December to 15 January");
    await page.addInitScript(() =>
      localStorage.setItem(
        "subscription",
        JSON.stringify({
          subscription: {
            email: "test@example.com",
            subscriptionId: "sub_test123",
            expiresAt: "2099-01-01T00:00:00.000Z",
          },
          isVerified: true,
        }),
      ),
    );
    await page.goto("/");
    await expect(page.getByTestId("header-subscription-active")).toBeVisible();
    await expect(page.getByTestId("home-feature-newyear")).toBeVisible();
    await expect(page.getByTestId("pro-badge")).toHaveCount(0);
    await analyzeChat(page);
    await expect(page.locator("#ask-ai").getByRole("link").last()).toHaveText(
      QUESTION,
    );
    await expect(page.getByTestId("pro-badge")).toHaveCount(0);
  });

  test("leads the AI page's questions while it is in season", async ({
    page,
  }) => {
    test.skip(!newYearSeason(), "only from 20 December to 15 January");
    await page.goto("/tools/");
    await expect(
      page.locator(`a[href$="${PAGE}/"], a[href$="${PAGE}"]`).first(),
    ).toBeAttached();
  });
});
