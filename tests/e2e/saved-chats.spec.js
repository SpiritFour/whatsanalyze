/**
 * Saved chats (docs/saved-chats.md): every upload is kept on the device, a
 * returning visitor opens it again from "Your chats" or any tool, and it can
 * be forgotten from anywhere. Playwright gives every test a fresh browser
 * context, so each one starts with no saved chats.
 */
const fs = require("fs");
const {
  EXAMPLE_CHAT,
  activeSubscription,
  analyzeChat,
  expect,
  expectAnalysis,
  gaEvents,
  passCoachGate,
  stubCallable,
  test,
  zipExport,
  savedMe,
} = require("./fixtures");

const status = (page) => page.locator(".library-status");
const yourChats = (page) => page.locator(".library-chats");

test.describe("saved chats", () => {
  test("keeps an upload, opens it again in a tool, and forgets it everywhere", async ({
    page,
    context,
  }) => {
    await page.goto("/");
    await analyzeChat(page);
    await expect(status(page)).toContainText("Saved on this device");

    // A reload brings it back, and the visitor sees it among their chats.
    await page.reload();
    await expectAnalysis(page);
    await expect(yourChats(page)).toContainText("Your chats");
    await expect(yourChats(page).locator("li")).toHaveCount(1);
    await expect(yourChats(page)).toContainText("Jane Doe");

    // Another tab: no chat open there, so the tool offers the saved one.
    const tool = await context.newPage();
    await tool.goto("/tools/inactivity");
    const picker = tool.locator(".library-chats");
    await expect(picker).toContainText("Your chats");
    await picker.getByRole("button", { name: "Open" }).click();
    await expect(tool.locator(".hero-metric-card")).toBeVisible();
    await expect(
      tool.getByText(/messages • no new upload needed/),
    ).toBeVisible();
    await expect(status(tool)).toContainText("Saved on this device");

    // Forget it from the chip's panel: gone here, and from the list in the
    // first tab, which hears about it over the BroadcastChannel.
    await status(tool)
      .getByRole("button", { name: "Saved on this device" })
      .click();
    const panel = tool.getByRole("dialog");
    await expect(panel).toContainText("Anyone who uses this browser");
    await panel.getByRole("button", { name: "Forget this chat" }).click();
    await tool.waitForLoadState("load");
    await expect(tool.locator(".hero-metric-card")).toHaveCount(0);
    await expect(tool.locator(".library-chats")).toHaveCount(0);
    await expect(yourChats(page)).toHaveCount(0);
  });

  test("a saved chat's row: Open up front, Continue and Forget behind “···”", async ({
    page,
    context,
  }) => {
    await page.goto("/tools/inactivity");
    await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
    await expect(status(page)).toContainText("Saved on this device");

    const home = await context.newPage();
    await home.goto("/");
    const row = yourChats(home).locator("li");
    await expect(row).toHaveCount(1);
    await expect(row.getByRole("button", { name: "Open" })).toBeVisible();
    // Only "Open" is on the row; the rest waits in the menu.
    await expect(row.getByRole("button", { name: "Forget" })).toHaveCount(0);

    const more = row.getByRole("button", { name: "More options" });
    await more.click();
    await expect(more).toHaveAttribute("aria-expanded", "true");
    const menu = row.getByRole("menu");
    await expect(
      menu.getByRole("menuitem", { name: /^Continue in / }),
    ).toBeVisible();
    // Escape closes it, a click opens it again.
    await home.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);
    await more.click();
    await row.getByRole("menuitem", { name: "Forget" }).click();
    await expect(row).toContainText("on this device?");
    await row.getByRole("button", { name: "Forget" }).click();
    await expect(yourChats(home)).toHaveCount(0);
  });

  test("“Don't keep” leaves the chat for this tab only", async ({ page }) => {
    await page.goto("/");
    await analyzeChat(page);
    await status(page).getByRole("button", { name: "Don't keep" }).click();
    await expect(status(page)).toContainText("Not kept on this device");
    await expect(
      status(page).getByRole("button", { name: "Keep it" }),
    ).toBeVisible();

    // Still there after a reload, as an unsaved chat always was, but not
    // among the saved ones.
    await page.reload();
    await expectAnalysis(page);
    await expect(status(page)).toContainText("Not kept on this device");
    await expect(yourChats(page)).toHaveCount(0);
  });

  test("never keeps the sample chat", async ({ page }) => {
    await page.goto("/tools/inactivity");
    await page.getByTestId("upload-sample").first().click();
    await expect(page.locator(".hero-metric-card")).toBeVisible();
    await expect(status(page)).toHaveCount(0);

    await page.goto("/");
    await expectAnalysis(page);
    await expect(status(page)).toHaveCount(0);
    await expect(yourChats(page)).toHaveCount(0);
  });

  test("says so when the browser refuses storage, and keeps the chat for the tab", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      IDBFactory.prototype.open = () => {
        throw new DOMException("The operation is insecure.", "SecurityError");
      };
    });
    await page.goto("/");
    await analyzeChat(page);
    await expect(status(page)).toContainText("Not kept on this device");
    await expect(status(page)).toContainText("private window");

    await page.reload();
    await expectAnalysis(page);
  });

  test("recognizes the same chat in another export instead of saving it twice", async ({
    page,
  }) => {
    await page.goto("/");
    await analyzeChat(page);
    await expect(status(page)).toContainText("Saved on this device");
    // The same chat again, now as a zip with a photo in it.
    await page.locator("#uploadmytextfile").setInputFiles(await zipExport());
    await expectAnalysis(page);
    await expect(status(page)).toContainText("Saved on this device");

    await page.reload();
    await expect(yourChats(page).locator("li")).toHaveCount(1);
  });

  test("reads the chat, not another chat attached to it", async ({ page }) => {
    // iOS names the chat _chat.txt; a .txt sent in the chat is media.
    const JSZip = require("jszip");
    const zip = new JSZip();
    zip.file(
      "00000042-WhatsApp Chat - Someone Else.txt",
      "[1/2/21, 09:00:00] Someone Else: a different chat\n[1/2/21, 09:01:00] Another Person: entirely",
    );
    zip.file("_chat.txt", fs.readFileSync(EXAMPLE_CHAT));
    await page.goto("/");
    await page.locator("#uploadmytextfile").setInputFiles({
      name: "WhatsApp Chat - Jane Doe.zip",
      mimeType: "application/zip",
      buffer: await zip.generateAsync({ type: "nodebuffer" }),
    });
    await expectAnalysis(page);
    await expect(
      page.locator("#download-graphs").getByText("536", { exact: true }),
    ).toBeVisible();
    // The save finishes just after the charts are painted.
    await expect(status(page)).toContainText("Saved on this device");

    await page.reload();
    await expect(yourChats(page)).toContainText("Jane Doe");
    await expect(yourChats(page)).not.toContainText("Someone Else");
  });

  test("restores a backup dropped on the upload box", async ({ page }) => {
    await page.goto("/");
    await analyzeChat(page);
    await expect(status(page)).toContainText("Saved on this device");

    await status(page)
      .getByRole("button", { name: "Saved on this device" })
      .click();
    const panel = page.getByRole("dialog");
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      panel.getByRole("button", { name: "Download backup" }).click(),
    ]);
    expect(download.suggestedFilename()).toMatch(
      /^whatsanalyze-backup-\d{4}-\d\d-\d\d\.json\.gz$/,
    );
    const backup = await download.path();

    // Forget everything, which starts the page over with nothing saved.
    await panel.getByRole("button", { name: "Forget everything" }).click();
    // The reloaded page's load, not the one this page already had.
    const reloaded = page.waitForEvent("load");
    await panel.getByRole("button", { name: "Forget everything" }).click();
    await reloaded;
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );
    await expect(yourChats(page)).toHaveCount(0);
    expect(
      await page.evaluate(async () =>
        (await indexedDB.databases()).map((db) => db.name),
      ),
    ).not.toContain("whatsanalyze_library");

    await page.locator("#uploadmytextfile").setInputFiles({
      name: download.suggestedFilename(),
      mimeType: "application/gzip",
      buffer: fs.readFileSync(backup),
    });
    await expect(
      page.getByText("Chats restored from the backup: 1"),
    ).toBeVisible();
    await expect(yourChats(page)).toContainText("Jane Doe");
  });

  test("opens a saved chat's Wrapped without spending the day's free analysis", async ({
    page,
  }) => {
    const today = new Date().toLocaleDateString("sv"); // YYYY-MM-DD
    await page.goto("/wrapped");
    await page.locator("#dropzone-file").setInputFiles(EXAMPLE_CHAT);
    await page.waitForURL(/wrapped\/results/);
    await expect(status(page)).toContainText("Saved on this device");
    expect(
      await page.evaluate(() => localStorage.getItem("uploadAccess")),
    ).toContain(today);

    // Today's free analysis is used, but this chat was unwrapped already.
    await page.goto("/wrapped");
    const picker = page.locator(".library-chats");
    await picker.getByRole("button", { name: "Open" }).click();
    await page.waitForURL(/wrapped\/results/);
    await expect(page.locator(".wrapped-scope")).toBeVisible();
    await expect(
      page.getByText("Your free analysis for today is used up"),
    ).toHaveCount(0);
  });
});

test.describe("continue where you left off", () => {
  const item = (title) => ({ title, description: `${title} in detail` });
  const insights = {
    answer: "",
    summary: "Two friends planning trips.",
    vibe: "Travel buddies",
    people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
    dynamics: [item("Quick replies")],
    topics: [item("Weekend plans")],
    highlights: ["The lost passport"],
  };

  test("remembers which participant is “me”", async ({ page }) => {
    await page.goto("/tools/ai-chat-analyzer/");
    await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
    await expect(status(page)).toContainText("Saved on this device");
    const me = page.locator(".ask__chips").first().locator(".chip").first();
    await me.click();
    await expect(me).toHaveClass(/chip--on/);
    // Stored with the saved chat before the reload.
    await expect.poll(() => savedMe(page)).toBe(await me.textContent());

    await page.reload();
    await expect(page.locator("#ai-choose")).toBeVisible();
    await expect(
      page.locator(".ask__chips").first().locator(".chip--on"),
    ).toHaveText(await me.textContent());
  });

  test("tracks whether the preview and the full reading are seen and read to the end", async ({
    page,
    context,
  }) => {
    const seen = async () =>
      (await gaEvents(page))
        .filter((e) => e.name.startsWith("ai_report_"))
        .map((e) => ({ name: e.name, ...e.params }));
    await stubCallable(page, "analyzeChatAi", {
      insights,
      locked: { people: 1, dynamics: 2, topics: 3, highlights: 2 },
    });
    await page.goto("/tools/ai-chat-analyzer/");
    await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
    await page.getByRole("button", { name: "Get my free AI preview" }).click();
    const report = page.locator("#ai-report");
    await expect(report.locator(".report-card--locked")).toHaveCount(7);
    await expect.poll(seen).toMatchObject([
      {
        name: "ai_report_viewed",
        ai_mode: "preview",
        preview: true,
        after_upgrade: false,
        sections_locked: 8,
      },
    ]);
    await report.locator(".report-disclaimer").scrollIntoViewIfNeeded();
    await expect
      .poll(async () => (await seen()).map((e) => e.name))
      .toEqual(["ai_report_viewed", "ai_report_read_to_end"]);

    // Checkout restores the preview; only a new Cloud choice starts the full reading.
    await stubCallable(page, "getCheckoutSession", {
      mode: "subscription",
      payment_status: "paid",
      subscription: "sub_test123",
      customer_details: { email: "test@example.com" },
    });
    await stubCallable(page, "verifySubscription", activeSubscription());
    await stubCallable(page, "getAiAllowance", { remaining: 5, limit: 10 });
    const cloud = await stubCallable(page, "analyzeChatAi", {
      insights,
      remaining: 4,
      limit: 10,
    });
    await page.goto(
      `/subscribe?session_id=cs_test_subscription&from=${encodeURIComponent("/tools/ai-chat-analyzer/")}`,
    );
    await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
    const fullReport = report.getByTestId("ai-full-report-cloud");
    await expect(fullReport).toBeVisible();
    await expect(report.locator(".report-card--locked")).toHaveCount(7);
    await report.locator(".report-disclaimer").scrollIntoViewIfNeeded();
    await page.waitForTimeout(2000); // past READ_TO_END_MS
    expect(cloud).toHaveLength(0);
    expect(await seen()).toEqual([]);
    await expect(page.getByText("Did this feel true?")).toHaveCount(0);

    await fullReport.click();
    await expect(report.locator(".library-readings__item")).toHaveCount(2);
    expect(cloud).toHaveLength(1);
    await report.locator(".report-disclaimer").scrollIntoViewIfNeeded();
    const full = { ai_mode: "cloud", preview: false, after_upgrade: true };
    await expect
      .poll(async () => (await seen()).filter((e) => e.after_upgrade))
      .toMatchObject([
        { name: "ai_report_viewed", ...full, sections_locked: 0 },
        { name: "ai_report_read_to_end", ...full },
      ]);
    await expect(page.getByText("Did this feel true?")).toBeVisible();

    // Reopened later: seen before, so neither tracked nor asked again.
    const later = await context.newPage();
    await stubCallable(later, "getAiAllowance", { remaining: 4, limit: 10 });
    await stubCallable(later, "verifySubscription", activeSubscription());
    const reopened = await stubCallable(later, "analyzeChatAi", { insights });
    await later.goto("/tools/ai-chat-analyzer/");
    await later
      .locator(".library-chats")
      .getByRole("button", { name: "Open", exact: true })
      .click();
    const again = later.locator("#ai-report");
    await expect(again.locator(".library-readings__item")).toHaveCount(2);
    await again.locator(".report-disclaimer").scrollIntoViewIfNeeded();
    await later.waitForTimeout(2000); // past READ_TO_END_MS
    // Events do reach this tab's dataLayer, just not these.
    expect((await gaEvents(later)).length).toBeGreaterThan(0);
    expect(
      (await gaEvents(later)).filter((e) => e.name.startsWith("ai_report_")),
    ).toEqual([]);
    await expect(later.getByText("Did this feel true?")).toHaveCount(0);
    expect(reopened).toHaveLength(0);
  });

  test("keeps every reading and the coach conversation with the saved chat", async ({
    page,
    context,
  }) => {
    const preview = await stubCallable(page, "analyzeChatAi", {
      insights,
      locked: { people: 1, dynamics: 2, topics: 3, highlights: 2 },
    });
    await page.goto("/tools/ai-chat-analyzer/");
    await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
    await page.getByRole("button", { name: "Get my free AI preview" }).click();
    const report = page.locator("#ai-report");
    await expect(report.locator(".report-card--locked")).toHaveCount(7);

    // Subscribing restores the preview, but a fresh choice runs the full report.
    await stubCallable(page, "getCheckoutSession", {
      mode: "subscription",
      payment_status: "paid",
      subscription: "sub_test123",
      customer_details: { email: "test@example.com" },
    });
    await stubCallable(page, "verifySubscription", activeSubscription());
    await stubCallable(page, "getAiAllowance", { remaining: 5, limit: 10 });
    const full = await stubCallable(page, "analyzeChatAi", {
      insights: { ...insights, topics: [item("Weekend plans"), item("Food")] },
      remaining: 4,
      limit: 10,
    });
    await page.goto(
      `/subscribe?session_id=cs_test_subscription&from=${encodeURIComponent("/tools/ai-chat-analyzer/")}`,
    );
    await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
    const fullReport = report.getByTestId("ai-full-report-cloud");
    await expect(fullReport).toBeVisible();
    await expect(report.locator(".report-card--locked")).toHaveCount(7);
    expect(full).toHaveLength(0);

    await fullReport.click();
    await expect(report.getByText("Food", { exact: true })).toBeVisible();
    const readings = report.locator(".library-readings__item");
    await expect(readings).toHaveCount(2);
    await expect(readings.first()).toContainText("Cloud");
    await expect(readings.nth(1)).toContainText("Cloud preview");

    // A coach exchange, kept with the reading it followed.
    await stubCallable(page, "coachChatAi", {
      reply: "Bring up the lost passport.",
      remaining: 3,
      limit: 10,
    });
    await passCoachGate(report.locator(".coach"));
    await report.locator(".coach__input").fill("What should I bring up?");
    await report.getByRole("button", { name: "Send", exact: true }).click();
    await expect(report.getByText("Bring up the lost passport.")).toBeVisible();

    // Another tab, another day: open the saved chat and it's all there,
    // without running anything again.
    const later = await context.newPage();
    await stubCallable(later, "getAiAllowance", { remaining: 3, limit: 10 });
    await stubCallable(later, "verifySubscription", activeSubscription());
    const rerun = await stubCallable(later, "analyzeChatAi", { insights });
    await later.goto("/tools/ai-chat-analyzer/");
    await later
      .locator(".library-chats")
      .getByRole("button", { name: "Open", exact: true })
      .click();
    const again = later.locator("#ai-report");
    await expect(again.getByText("Food", { exact: true })).toBeVisible();
    await expect(again.getByText("What should I bring up?")).toBeVisible();
    await expect(again.locator(".library-readings__item")).toHaveCount(2);

    // The earlier reading, the preview, is one click away.
    await again.locator(".library-readings__item").nth(1).click();
    await expect(again.locator(".report-card--locked")).toHaveCount(7);
    expect(preview.length).toBe(1);
    expect(full.length).toBe(1);
    expect(rerun.length).toBe(0);
  });
});
