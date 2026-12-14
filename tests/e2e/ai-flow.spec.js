/**
 * A question picked on the analyzer's results opens the AI flow over them
 * (components/ai/AiFlow.vue): full screen on a phone, a dialog on bigger
 * screens. Back, the close button and Escape all return to the results,
 * where they were, without analyzing the chat again.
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
  await page.locator("#ask-ai").scrollIntoViewIfNeeded();
  await page.evaluate(() => window.scrollBy(0, -80));
  const y = await scrollY(page);
  expect(y).toBeGreaterThan(100);
  return y;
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

  test("opens again after a reload, and closes to the results", async ({
    page,
  }) => {
    await atAskAi(page);
    await page
      .getByRole("link", { name: "Who puts more effort into this chat?" })
      .click();
    await expect(page.getByTestId("ai-flow")).toBeVisible();

    await page.reload();
    await expectAsked(page, "Who puts more effort into this chat?");
    await page.getByTestId("ai-flow-close").click();
    await expect(page.getByTestId("ai-flow")).toHaveCount(0);
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("#ask-ai")).toBeVisible();
  });

  test("sends a new subscriber back to the AI page, where the preview is", async ({
    page,
  }) => {
    const item = (title) => ({ title, description: `${title} in detail` });
    await stubCallable(page, "analyzeChatAi", {
      insights: {
        answer: "",
        summary: "Two friends planning trips.",
        vibe: "Travel buddies",
        people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
        dynamics: [item("Quick replies")],
        topics: [item("Weekend plans")],
        highlights: ["The lost passport"],
      },
      locked: { people: 1, dynamics: 2, topics: 3, highlights: 2 },
    });

    await atAskAi(page);
    await page
      .getByRole("link", { name: "Who puts more effort into this chat?" })
      .click();
    const flow = page.getByTestId("ai-flow");
    await flow.getByRole("button", { name: "Get my free AI preview" }).click();
    await expect(
      flow.locator("#ai-report").getByText("Weekend plans", { exact: true }),
    ).toBeVisible();

    const subscribe = flow.locator('#ai-report a[href*="/subscribe"]').first();
    await expect(subscribe).toHaveAttribute(
      "href",
      /from=(%2F|\/)tools(%2F|\/)ai-chat-analyzer/,
    );
  });
});
