/**
 * A question picked on the analyzer's results opens the AI flow over them
 * (components/ai/AiFlow.vue): full screen on a phone, a dialog on bigger
 * screens. Back, the close button and Escape all return to the results,
 * where they were, without analyzing the chat again. In the flow the
 * question counts down to being sent, then the answer shows.
 */
const {
  analyzeChat,
  expect,
  expectAsked,
  expectSending,
  gaEvents,
  stubCallable,
  test,
} = require("./fixtures");

const scrollY = (page) => page.evaluate(() => window.scrollY);

/** The results, scrolled to the Ask AI card, and how far down that is. */
const atAskAi = async (page) => {
  await page.goto("/");
  await analyzeChat(page);
  // After an analysis the page keeps itself on the results for a few
  // seconds (utils/scroll.js, scrollToSettled) until the visitor scrolls,
  // as a visitor would here; scrolling from a script doesn't count.
  await page.mouse.wheel(0, 1);
  await page.locator("#ask-ai").scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, -80));
  // Every question in view, so a click doesn't scroll first.
  await page.locator(".ask-ai__sent").scrollIntoViewIfNeeded();
  const y = await scrollY(page);
  expect(y).toBeGreaterThan(100);
  return y;
};

const item = (title) => ({ title, description: `${title} in detail` });
const PREVIEW = {
  insights: {
    answer: "Both of you, in turns.",
    summary: "Two friends planning trips.",
    vibe: "Travel buddies",
    people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
    dynamics: [item("Quick replies")],
    topics: [item("Weekend plans")],
    highlights: ["The lost passport"],
  },
  locked: { people: 1, dynamics: 2, topics: 3, highlights: 2 },
};

test.describe("the AI flow over the results", () => {
  test("opens a question in place, and back returns to the results where they were @mobile", async ({
    page,
  }) => {
    const y = await atAskAi(page);
    // Results are not rebuilt on the way back: this node would be replaced.
    await page.evaluate(() => {
      document.querySelector("#ask-ai").dataset.kept = "yes";
    });

    await page
      .getByRole("link", { name: "Is the other person into me?" })
      .click();

    const flow = page.getByTestId("ai-flow");
    await expect(page).toHaveURL(/\/\?ai=into$/);
    await expect(flow.getByRole("dialog")).toBeVisible();
    await expect(flow.locator("#ai-choose")).toBeVisible();
    // A phone gets the whole screen.
    if (page.viewportSize().width < 600) {
      const box = await flow.getByRole("dialog").boundingBox();
      expect(box.width).toBe(page.viewportSize().width);
      expect(box.height).toBe(page.viewportSize().height);
    }
    expect(await scrollY(page)).toBe(y);

    await page.goBack();
    await expect(flow).toHaveCount(0);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("#ask-ai")).toHaveAttribute("data-kept", "yes");
    await expect.poll(() => scrollY(page)).toBe(y);

    // Another question opens it again.
    await page
      .getByRole("link", { name: "Who puts more effort into this chat?" })
      .click();
    await expect(page).toHaveURL(/\/\?ai=effort$/);
    await expectSending(page, "Who puts more effort into this chat?", {
      cancel: true,
    });
  });

  test("closes with its close button and with Escape", async ({ page }) => {
    const y = await atAskAi(page);
    const flow = page.getByTestId("ai-flow");
    const question = page.getByRole("link", {
      name: "Is the other person into me?",
    });

    await question.click();
    await expect(flow.locator("#ai-choose")).toBeVisible();
    await page.getByTestId("ai-flow-close").click();
    await expect(flow).toHaveCount(0);
    await expect(page).toHaveURL(/\/$/);
    await expect.poll(() => scrollY(page)).toBe(y);

    await question.click();
    await expect(flow.locator("#ai-choose")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(flow).toHaveCount(0);
    await expect(page).toHaveURL(/\/$/);
    await expect.poll(() => scrollY(page)).toBe(y);
  });

  test("opens again after a reload, and closes to the results", async ({
    page,
  }) => {
    await atAskAi(page);
    await page
      .getByRole("link", { name: "Who puts more effort into this chat?" })
      .click();
    await expect(page.getByTestId("ai-flow")).toBeVisible();

    await page.reload();
    await expectSending(page, "Who puts more effort into this chat?");
    await page.getByTestId("ai-flow-close").click();
    await expect(page.getByTestId("ai-flow")).toHaveCount(0);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("#ask-ai")).toBeVisible();
  });

  test("sends a new subscriber back to the AI page, where the preview is", async ({
    page,
  }) => {
    await stubCallable(page, "analyzeChatAi", PREVIEW);

    await atAskAi(page);
    await page
      .getByRole("link", { name: "Who puts more effort into this chat?" })
      .click();
    const flow = page.getByTestId("ai-flow");
    await expect(
      flow.locator("#ai-report").getByText("Weekend plans", { exact: true }),
    ).toBeVisible({ timeout: 15000 });

    const subscribe = flow.locator('#ai-report a[href*="/subscribe"]').first();
    await expect(subscribe).toHaveAttribute(
      "href",
      /from=(%2F|\/)tools(%2F|\/)ai-chat-analyzer/,
    );
  });

  test("sends the question after the countdown and shows the answer @mobile", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await atAskAi(page);
    await page
      .getByRole("link", { name: "Who puts more effort into this chat?" })
      .click();

    const flow = page.getByTestId("ai-flow");
    await expectSending(page, "Who puts more effort into this chat?");
    expect(calls).toHaveLength(0);
    await expect(flow.getByText("Both of you, in turns.")).toBeVisible({
      timeout: 15000,
    });
    expect(calls).toHaveLength(1);
    expect(JSON.parse(calls[0].postData()).data.ask.question).toBe(
      "Who puts more effort into this chat?",
    );
  });

  test("sends nothing when cancelled or closed during the countdown", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await atAskAi(page);
    const question = page.getByRole("link", {
      name: "Who puts more effort into this chat?",
    });

    await question.click();
    await expectSending(page, "Who puts more effort into this chat?", {
      cancel: true,
    });
    await expectAsked(page, "Who puts more effort into this chat?");
    const cancelled = (await gaEvents(page)).filter(
      (e) => e.name === "ai_analysis_cancelled",
    );
    expect(cancelled).toHaveLength(1);
    expect(cancelled[0].params).toMatchObject({
      ai_question: "effort",
      origin: "results",
    });
    expect(cancelled[0].params.seconds_left).toBeGreaterThan(0);

    await page.getByTestId("ai-flow-close").click();
    await question.click();
    await expectSending(page, "Who puts more effort into this chat?");
    await page.getByTestId("ai-flow-close").click();

    // Past the countdown: nothing went out.
    await page.waitForTimeout(6000);
    expect(calls).toHaveLength(0);
  });

  test("asks who you are first when the question needs it, then counts down @mobile", async ({
    page,
  }) => {
    await stubCallable(page, "analyzeChatAi", PREVIEW);
    // "Which one is you?" was skipped after the upload (fixtures.js).
    await atAskAi(page);
    await page
      .getByRole("link", { name: "Is the other person into me?" })
      .click();

    const flow = page.getByTestId("ai-flow");
    await expect(flow.locator("#ai-choose")).toBeVisible();
    await expect(flow.locator("#ai-send")).toHaveCount(0);
    // Asked on the card, under the question and above its greyed-out
    // button, all on the first screen; not again further down.
    const who = flow.getByTestId("ai-card-me");
    const button = flow.locator("#ai-cloud .mode-card__btn");
    await expect(button).toBeDisabled();
    await expect(who.locator(".chip").first()).toBeInViewport();
    await expect(
      who.getByText(
        "Pick which one is you first, so the AI knows who's asking.",
      ),
    ).toBeInViewport();
    await expect(button).toBeInViewport();
    const order = await flow.evaluate((root) =>
      [
        "#ai-cloud .mode-card__asked",
        "[data-testid=ai-card-me]",
        "#ai-cloud .mode-card__btn",
      ].map(
        (selector) => root.querySelector(selector).getBoundingClientRect().top,
      ),
    );
    expect(order).toEqual([...order].sort((a, b) => a - b));
    await expect(
      flow.locator("#ai-ask").getByText("Which one is you?"),
    ).toHaveCount(0);

    await who.locator(".chip").first().click();
    await expectSending(page, "Is the other person into me?");
  });

  test("counts down no more once they change the question or add context", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await atAskAi(page);
    const into = page.getByRole("link", {
      name: "Is the other person into me?",
    });
    const flow = page.getByTestId("ai-flow");
    const person = flow.getByTestId("ai-card-me").locator(".chip").first();

    // Another question picked while it waits for who they are: one that
    // doesn't need it, so nothing is waiting any more, but nothing counts.
    await into.click();
    await flow
      .locator("#ai-ask .chip", {
        hasText: "Who puts more effort into this chat?",
      })
      .click();
    await expect(flow.locator("#ai-choose")).toBeVisible();
    await expect(flow.locator("#ai-send")).toHaveCount(0);
    await page.getByTestId("ai-flow-close").click();

    // Context typed before saying who they are
    await into.click();
    await flow.locator("#ai-background").fill("We met last summer.");
    await person.click();
    await expect(flow.locator("#ai-send")).toHaveCount(0);
    await expect(flow.locator("#ai-background")).toHaveValue(
      "We met last summer.",
    );

    // Past the countdown: nothing went out.
    await page.waitForTimeout(6000);
    expect(calls).toHaveLength(0);
  });
});
