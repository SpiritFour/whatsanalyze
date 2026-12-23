/**
 * A question picked on the analyzer's results opens the AI flow over them
 * (components/ai/AiFlow.vue): full screen on a phone, a dialog on bigger
 * screens. Back, the close button and Escape all return to the results,
 * where they were, without analyzing the chat again. In the flow the
 * question waits for an explicit processing choice.
 */
const {
  analyzeChat,
  expect,
  expectAsked,
  stubCallable,
  test,
} = require("./fixtures");

const scrollY = (page) => page.evaluate(() => window.scrollY);

/** The results, scrolled to the Ask AI card, and how far down that is. */
const atAskAi = async (page) => {
  await page.goto("/");
  await analyzeChat(page);
  // The results keep following "#results" for a few seconds after an
  // upload (scrollToSettled) until the visitor scrolls, taps or types. The
  // scrolls below are a script's, so take the page back like a visitor does.
  await page.keyboard.press("Shift");
  await page.locator("#ask-ai").scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, -80));
  // Every question in view, so a click doesn't scroll first.
  await page.locator(".ask-ai__chips").scrollIntoViewIfNeeded();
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
    await expectAsked(page, "Who puts more effort into this chat?");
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

  test("waits for a fresh choice after reload and reopening @ios", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await atAskAi(page);
    await page
      .getByRole("link", { name: "Who puts more effort into this chat?" })
      .click();
    await expect(page.getByTestId("ai-flow")).toBeVisible();

    await page.reload();
    const flow = page.getByTestId("ai-flow");
    await expectAsked(page, "Who puts more effort into this chat?");
    // Advance beyond the former countdown without making a processing choice.
    await page.waitForTimeout(5500);
    expect(calls).toHaveLength(0);

    await flow.getByTestId("ai-flow-close").click();
    await expect(flow).toHaveCount(0);
    await expect(page).toHaveURL(/\/$/);
    await page
      .getByRole("link", { name: "Who puts more effort into this chat?" })
      .click();
    await expectAsked(page, "Who puts more effort into this chat?");
    await page.waitForTimeout(5500);
    expect(calls).toHaveLength(0);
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
    await flow.locator("#ai-cloud .mode-card__btn").first().click();
    await expect(
      flow.locator("#ai-report").getByText("Weekend plans", { exact: true }),
    ).toBeVisible({ timeout: 15000 });

    const subscribe = flow.locator('#ai-report a[href*="/subscribe"]').first();
    await expect(subscribe).toHaveAttribute(
      "href",
      /from=(%2F|\/)tools(%2F|\/)ai-chat-analyzer/,
    );
  });

  test("sends exactly once after choosing cloud AI @mobile", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await atAskAi(page);
    await page
      .getByRole("link", { name: "Who puts more effort into this chat?" })
      .click();

    const flow = page.getByTestId("ai-flow");
    await expectAsked(page, "Who puts more effort into this chat?");
    expect(calls).toHaveLength(0);
    await flow.locator("#ai-cloud .mode-card__btn").first().click();
    await expect(flow.getByText("Both of you, in turns.")).toBeVisible({
      timeout: 15000,
    });
    expect(calls).toHaveLength(1);
    expect(JSON.parse(calls[0].postData()).data.ask.question).toBe(
      "Who puts more effort into this chat?",
    );
  });

  test("selecting a participant still requires a processing choice @mobile", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await atAskAi(page);
    await page
      .getByRole("link", { name: "Is the other person into me?" })
      .click();

    const flow = page.getByTestId("ai-flow");
    await expect(flow.locator("#ai-choose")).toBeVisible();
    const cloud = flow.locator("#ai-cloud .mode-card__btn").first();
    await expect(cloud).toBeDisabled();
    await flow.locator("#ai-ask .chip").first().click();
    await expect(cloud).toBeEnabled();
    await expect(flow.locator(".private-mode__toggle")).toBeVisible();
    await page.waitForTimeout(5500);
    expect(calls).toHaveLength(0);
    await cloud.click();
    await expect(flow.getByText("Both of you, in turns.")).toBeVisible();
    expect(calls).toHaveLength(1);
  });

  test("does not send after changing the question or adding context", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await atAskAi(page);
    const into = page.getByRole("link", {
      name: "Is the other person into me?",
    });
    const flow = page.getByTestId("ai-flow");
    const person = flow.locator("#ai-ask .chip").first();

    // Switching to a question that needs no participant still must not send.
    await into.click();
    await flow
      .locator("#ai-ask .chip", {
        hasText: "Who puts more effort into this chat?",
      })
      .click();
    await expect(flow.locator("#ai-choose")).toBeVisible();
    await page.getByTestId("ai-flow-close").click();

    // Context typed before saying who they are
    await into.click();
    await flow.locator("#ai-background").fill("We met last summer.");
    await person.click();
    await expect(flow.locator("#ai-background")).toHaveValue(
      "We met last summer.",
    );

    // Longer than the former countdown: nothing went out.
    await page.waitForTimeout(6000);
    expect(calls).toHaveLength(0);
  });
});
