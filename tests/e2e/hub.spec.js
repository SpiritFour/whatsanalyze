/**
 * The hub (pages/chats.vue): every chat saved on this device and everything
 * done with it, reached from the header. Playwright gives every test a fresh
 * browser context, so each one starts with no saved chats.
 */
const fs = require("fs");
const {
  EXAMPLE_CHAT,
  analyzeChat,
  expect,
  gaEvents,
  stubCallable,
  test,
} = require("./fixtures");

const insights = {
  summary: "Two friends planning trips.",
  vibe: "Travel buddies",
  people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
  dynamics: [],
  topics: [],
  highlights: [],
};

const card = (page) => page.getByTestId("hub-chat-card");
const chat = (page) => page.getByTestId("hub-chat");
const everything = (page) => page.getByTestId("hub-everything");

test.describe("the hub", () => {
  test("an uploaded chat is in the hub, with its first upload", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.getByTestId("header-your-chats")).toHaveCount(0);
    await analyzeChat(page);

    // The header link appears once a chat is saved.
    await page.getByTestId("header-your-chats").click();
    await page.waitForURL((url) => url.pathname.includes("/chats"));
    await expect(
      page.getByRole("heading", { name: "Your chats", level: 1 }),
    ).toBeVisible();
    await expect(page.locator("head meta[name=robots]")).toHaveAttribute(
      "content",
      "noindex",
    );
    await expect(card(page)).toHaveCount(1);
    await expect(card(page)).toContainText("Jane Doe");
    await expect(card(page)).toContainText("messages");
    await expect(card(page)).toContainText("First upload");

    await card(page).click();
    await expect(page).toHaveURL(/[?&]chat=/);
    await expect(chat(page).getByRole("heading", { level: 2 })).toContainText(
      "Jane Doe",
    );
    await expect(everything(page)).toContainText("Everything so far");
    await expect(everything(page).locator("[data-kind=upload]")).toContainText(
      "First upload",
    );
    // Only the tools that exist.
    await expect(chat(page).locator(".hub-chat__tile")).toHaveCount(4);

    // Counted, without anything of the chat in it.
    const events = (await gaEvents(page)).filter((e) =>
      e.name.startsWith("hub_"),
    );
    expect(events).toMatchObject([
      { name: "hub_opened", params: { saved_chats: 1 } },
      { name: "hub_chat_opened", params: { chat_type: "pair" } },
    ]);
    expect(events).toHaveLength(2);

    // A tile opens this chat in its tool, without a new upload.
    await page.getByTestId("hub-tool-stats").click();
    await page.waitForURL((url) => url.pathname.includes("/results"));
    await expect(
      page
        .locator("#results")
        .getByRole("heading", { name: "Chat Timeline", exact: true }),
    ).toBeVisible();
  });

  test("what is kept on this device, and forgetting it, is in the hub and not in the header", async ({
    page,
  }) => {
    await page.goto("/");
    await analyzeChat(page);
    await expect(page.getByTestId("header-your-chats")).toBeVisible();
    await expect(page.locator(".site-header").getByRole("button")).toHaveCount(
      0,
    );
    // The way to Pro is words only; its icon is for those who have it.
    await expect(
      page.locator(".site-header__nav--support a[href*=subscribe]"),
    ).toBeVisible();
    await expect(
      page.locator(".site-header__nav--support a[href*=subscribe] svg"),
    ).toHaveCount(0);
    await page.getByTestId("header-your-chats").click();

    // For all chats, from the list...
    const panel = page.getByRole("dialog");
    await page.getByTestId("hub-saved").click();
    await expect(panel).toContainText("Forget everything");
    await expect(
      panel.getByRole("button", { name: "Forget this chat" }),
    ).toHaveCount(0);
    await panel.getByRole("button", { name: "Close" }).click();
    await expect(panel).toHaveCount(0);

    // ...and for one, from its page.
    await card(page).click();
    await page.getByTestId("hub-chat-saved").click();
    await expect(panel).toContainText("Jane Doe");
    await panel.getByRole("button", { name: "Forget this chat" }).click();
    await expect(page.getByTestId("hub-empty")).toBeVisible();
    await expect(page.getByTestId("header-your-chats")).toHaveCount(0);
  });

  test("a reading is listed, opens again where it was made, and a question goes to its coach", async ({
    page,
  }) => {
    const runs = await stubCallable(page, "analyzeChatAi", {
      insights,
      locked: { people: 1, dynamics: 0, topics: 0, highlights: 0 },
    });
    await page.goto("/tools/ai-chat-analyzer/");
    await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
    await page.getByRole("button", { name: "Get my free AI preview" }).click();
    await expect(page.locator("#ai-report")).toContainText("Travel buddies");

    // In the hub: counted on the chat's card, and listed on its page.
    await page.goto("/chats/");
    await expect(card(page)).toContainText("1 reading");
    await card(page).click();
    const reading = everything(page).locator("[data-kind=reading]");
    await expect(reading).toContainText("General reading");
    await expect(reading).toContainText("Cloud preview");

    // It opens again where it was made, without running again.
    await reading.click();
    await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
    await expect(page.locator("#ai-report")).toContainText("Travel buddies");
    expect(new URL(page.url()).searchParams.get("reading")).toBeTruthy();
    await page.goBack();

    // "Ask your chat" goes on in the coach of the reading the chat already
    // has: the reading is back on screen and the question is in the coach's box.
    await chat(page).getByLabel("Your question").fill("Who plans more?");
    await chat(page).getByRole("button", { name: "Ask", exact: true }).click();
    await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
    await expect(page.locator("#ai-report")).toContainText("Travel buddies");
    await expect(page.locator(".coach textarea")).toHaveValue(
      "Who plans more?",
    );
    // The question is never in the address, and nothing ran again.
    expect(page.url()).not.toContain("plans");
    expect(runs.length).toBe(1);
    expect(
      (await gaEvents(page)).filter((e) => e.name === "hub_item_opened"),
    ).toMatchObject([
      { params: { mode: "reading", origin: "timeline" } },
      { params: { mode: "question", origin: "ask" } },
    ]);
  });

  test("without saved chats: one line and the upload box, which saves into the hub", async ({
    page,
  }) => {
    await page.goto("/chats/");
    const empty = page.getByTestId("hub-empty");
    await expect(empty).toContainText("No chats are saved on this device yet");
    await expect(page.getByTestId("header-your-chats")).toHaveCount(0);

    await empty.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
    await expect(page).toHaveURL(/[?&]chat=/);
    await expect(everything(page)).toContainText("First upload");
    await expect(page.getByTestId("header-your-chats")).toBeVisible();
  });

  test("a newer export dropped in the hub is offered as an update, and a wrong file is named", async ({
    page,
  }) => {
    const text = fs.readFileSync(EXAMPLE_CHAT, "utf8");
    const lines = text.trimEnd().split("\n");
    const file = (content, name = "WhatsApp Chat with Jane Doe.txt") => ({
      name,
      mimeType: "text/plain",
      buffer: Buffer.from(content),
    });
    await page.goto("/chats/");
    const input = page.locator("input.hidden-file-input");
    await input.setInputFiles(file(lines.slice(0, -5).join("\n")));
    await expect(everything(page)).toContainText("First upload");

    await page.goto("/chats/");
    await page.getByTestId("hub-add").click();
    await input.setInputFiles({
      name: "photo.png",
      mimeType: "image/png",
      buffer: Buffer.from("\x89PNG\r\n\x1a\n", "latin1"),
    });
    await expect(page.getByTestId("upload-problem")).toHaveAttribute(
      "data-kind",
      "photo",
    );

    await input.setInputFiles(file(text));
    await page.getByRole("button", { name: /^Update / }).click();
    await expect(everything(page)).toContainText("New export");
    await page.goto("/chats/");
    await expect(card(page)).toHaveCount(1);
  });

  test("on a phone: from the menu to the last reading, and the list or one chat @mobile @phone-only", async ({
    page,
  }) => {
    await stubCallable(page, "analyzeChatAi", {
      insights,
      locked: { people: 1, dynamics: 0, topics: 0, highlights: 0 },
    });
    await page.goto("/tools/ai-chat-analyzer/");
    await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
    await page.getByRole("button", { name: "Get my free AI preview" }).click();
    await expect(page.locator("#ai-report")).toContainText("Travel buddies");

    // Menu, "Your chats", Continue: back at the reading.
    await page.goto("/");
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await page.getByRole("link", { name: "Your chats" }).click();
    await page.waitForURL((url) => url.pathname.includes("/chats"));
    const leftOff = page.getByTestId("hub-left-off");
    await expect(leftOff).toContainText("Reading");
    await leftOff.getByRole("button", { name: "Continue" }).click();
    await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
    await expect(page.locator("#ai-report")).toContainText("Travel buddies");

    // The list alone, then the chat alone.
    await page.goto("/chats/");
    await expect(card(page)).toBeVisible();
    await expect(chat(page)).toBeHidden();
    await card(page).click();
    await expect(chat(page)).toBeVisible();
    await expect(card(page)).toBeHidden();
    await expect(page.getByTestId("hub-chat-saved")).toBeVisible();
    await expect(everything(page)).toContainText("First upload");
    // Nothing wider than the screen.
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);

    await chat(page).getByRole("link", { name: "Your chats" }).click();
    await expect(card(page)).toBeVisible();
  });
});
