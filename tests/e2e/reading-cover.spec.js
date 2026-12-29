const fs = require("fs");
const path = require("path");
const {
  EXAMPLE_CHAT,
  activeSubscription,
  expect,
  stubCallable,
  test,
} = require("./fixtures");

/**
 * The reading opens with its share picture as a cover
 * (components/ai/AiCover.vue). While it is drawn, a cover made from the
 * reading stands in, the same size, so nothing jumps when it fades in. A
 * free preview gets that cover locked; the sample gets its picture made in
 * advance.
 */

const insights = {
  answer: "They plan more than they travel.",
  summary: "Person A and Person B plan trips.",
  vibe: "Travel buddies",
  people: [
    { name: "Person A", role: "planner", style: "Long messages" },
    { name: "Person B", role: "joker", style: "Short replies" },
  ],
  dynamics: [{ title: "Quick replies", description: "Within minutes." }],
  topics: [{ title: "Weekend plans", description: "Every Friday." }],
  highlights: ["Person B lost the passport"],
};

const PICTURE = fs
  .readFileSync(path.join(__dirname, "../../static/sample/ai/picture.jpg"))
  .toString("base64");

/** createShareImage, answered only once `release` is called. */
async function heldPicture(page) {
  let release;
  const held = new Promise((resolve) => (release = resolve));
  await page.route("**/createShareImage", async (route) => {
    if (route.request().method() === "OPTIONS") {
      await route.fulfill({
        status: 204,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-headers": "*",
        },
      });
      return;
    }
    await held;
    const result = {
      image: PICTURE,
      mediaType: "image/jpeg",
      caption: null,
      style: "explainer",
      remaining: 2,
      limit: 3,
    };
    await route.fulfill({
      contentType: "text/event-stream",
      headers: { "access-control-allow-origin": "*" },
      body: `data: ${JSON.stringify({ result })}\n\n`,
    });
  });
  return () => release();
}

test("a Pro reading opens with its picture, without a jump @mobile", async ({
  page,
}) => {
  await stubCallable(page, "getCheckoutSession", {
    mode: "subscription",
    payment_status: "paid",
    subscription: "sub_test123",
    customer_details: { email: "test@example.com" },
  });
  await stubCallable(page, "verifySubscription", activeSubscription());
  await stubCallable(page, "getAiAllowance", { remaining: 5, limit: 10 });
  await stubCallable(page, "analyzeChatAi", {
    insights,
    remaining: 4,
    limit: 10,
  });
  const release = await heldPicture(page);
  await page.goto(
    `/subscribe?session_id=cs_test_subscription&from=${encodeURIComponent("/tools/ai-chat-analyzer/")}`,
  );
  await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByRole("button", { name: "Get my AI report" }).click();

  // First the cover made from the reading, above what the chat is about.
  const cover = page.locator("#ai-report .cover");
  await expect(cover.getByText("Your picture is on its way…")).toBeVisible();
  await expect(cover.getByText("Travel buddies")).toBeVisible();
  // Measured in one go: the page may still be scrolling to the reading.
  const gap = () =>
    page.evaluate(
      () =>
        document
          .querySelector("#ai-report .report-summary")
          .getBoundingClientRect().top -
        document.querySelector("#ai-report .cover").getBoundingClientRect().top,
    );
  const before = await gap();
  expect(before).toBeGreaterThan(0);

  release();
  const picture = cover.getByRole("img", {
    name: "An illustration of the chat: Travel buddies",
  });
  await expect(picture).toBeVisible();
  await expect(cover.getByText("Your picture is on its way…")).toHaveCount(0);
  // Same height: what is under it stays where it was.
  expect(await gap()).toBe(before);

  // Tapped, it opens whole.
  await cover.getByRole("button", { name: "See it whole" }).click();
  await expect(page.locator("dialog[open] img")).toBeVisible();
  // How it's drawn, under the whole picture.
  await expect(
    page.locator("dialog[open]").getByText(/^OpenAI draws it from/),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  // The share icon on its corner; the Share block stays at the end.
  await expect(cover.getByRole("button", { name: "Share" })).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Pass this reading on" }),
  ).toBeVisible();
});

test("the picture arriving off screen says so, and brings the reader back up", async ({
  page,
}) => {
  await stubCallable(page, "getCheckoutSession", {
    mode: "subscription",
    payment_status: "paid",
    subscription: "sub_test123",
    customer_details: { email: "test@example.com" },
  });
  await stubCallable(page, "verifySubscription", activeSubscription());
  await stubCallable(page, "getAiAllowance", { remaining: 5, limit: 10 });
  await stubCallable(page, "analyzeChatAi", {
    insights,
    remaining: 4,
    limit: 10,
  });
  const release = await heldPicture(page);
  await page.goto(
    `/subscribe?session_id=cs_test_subscription&from=${encodeURIComponent("/tools/ai-chat-analyzer/")}`,
  );
  await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByRole("button", { name: "Get my AI report" }).click();
  const cover = page.locator("#ai-report .cover");
  await expect(cover.getByText("Your picture is on its way…")).toBeVisible();

  await page
    .getByRole("region", { name: "Pass this reading on" })
    .scrollIntoViewIfNeeded();
  release();
  const toast = page.getByRole("button", { name: "Your picture is ready" });
  await expect(toast).toBeVisible();
  await toast.click();
  await expect(toast).toHaveCount(0);
  await expect(cover).toBeInViewport();
});

test("a free preview shows the cover locked, without drawing", async ({
  page,
}) => {
  const drawn = await stubCallable(page, "createShareImage", {});
  await stubCallable(page, "analyzeChatAi", {
    insights,
    locked: { people: 1, dynamics: 0, topics: 0, highlights: 0 },
  });
  await page.goto("/tools/ai-chat-analyzer/");
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByRole("button", { name: "Get my free AI preview" }).click();

  const cover = page.locator("#ai-report .cover");
  await expect(cover.getByText("Travel buddies")).toBeVisible();
  await expect(
    cover.getByRole("link", { name: "Your picture comes with Pro" }),
  ).toHaveAttribute("href", /subscribe/);
  await expect(cover.getByRole("img")).toHaveCount(0);
  expect(drawn).toHaveLength(0);
});

test("the sample's reading opens with its picture made in advance", async ({
  page,
}) => {
  const drawn = await stubCallable(page, "createShareImage", {});
  await page.clock.install();
  await page.goto("/tools/ai-chat-analyzer/");
  await page.getByRole("button", { name: "See a sample chat" }).click();
  await page.getByRole("button", { name: "Show the AI reading" }).click();
  await page.clock.fastForward(10_000);

  const cover = page.locator("#ai-report .cover");
  await expect(cover.getByRole("img")).toBeVisible();
  expect(drawn).toHaveLength(0);
});

/** A subscriber back from checkout, with a reading of `chat` on the way. */
async function subscriber(page, chat = EXAMPLE_CHAT) {
  await stubCallable(page, "getCheckoutSession", {
    mode: "subscription",
    payment_status: "paid",
    subscription: "sub_test123",
    customer_details: { email: "test@example.com" },
  });
  await stubCallable(page, "verifySubscription", activeSubscription());
  await stubCallable(page, "getAiAllowance", { remaining: 5, limit: 10 });
  await stubCallable(page, "analyzeChatAi", {
    insights,
    remaining: 4,
    limit: 10,
  });
  await page.goto(
    `/subscribe?session_id=cs_test_subscription&from=${encodeURIComponent("/tools/ai-chat-analyzer/")}`,
  );
  await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
  await page.locator("input.hidden-file-input").setInputFiles(chat);
}

test("the day's pictures used up: the cover says so, with nothing to tap", async ({
  page,
}) => {
  // A streamed call fails inside its stream, as the function does.
  await page.route("**/createShareImage", (route) =>
    route.request().method() === "OPTIONS"
      ? route.fulfill({
          status: 204,
          headers: {
            "access-control-allow-origin": "*",
            "access-control-allow-headers": "*",
          },
        })
      : route.fulfill({
          contentType: "text/event-stream",
          headers: { "access-control-allow-origin": "*" },
          body: `data: ${JSON.stringify({
            error: {
              status: "RESOURCE_EXHAUSTED",
              message: "image_daily_limit",
            },
          })}\n\n`,
        }),
  );
  await subscriber(page);
  await page.getByRole("button", { name: "Get my AI report" }).click();
  const cover = page.locator("#ai-report .cover");
  await expect(
    cover.getByText("You've drawn today's pictures. More tomorrow."),
  ).toBeVisible();
  await expect(cover.getByRole("button", { name: "Try again" })).toHaveCount(0);
});

test("in a group chat, the share card offers only the link", async ({
  page,
}) => {
  await heldPicture(page);
  await subscriber(
    page,
    path.join(__dirname, "../fixtures/wrapped_group_ios.txt"),
  );
  await page.getByRole("button", { name: "Get my AI report" }).click();
  const card = page.getByRole("region", { name: "Pass this reading on" });
  await expect(
    card.getByRole("button", { name: /Copy link|Share link/ }),
  ).toBeVisible();
  await expect(card.getByRole("button", { name: /^Send/ })).toHaveCount(0);
  await expect(card.getByText(/^Share the link with anyone/)).toBeVisible();
});
