const path = require("node:path");
const {
  activeSubscription,
  expect,
  gaEvents,
  stubCallable,
  test,
} = require("./fixtures");
const {
  fullAfter,
  previewAfter,
} = require("../fixtures/ai-reading-proof.json");

/**
 * The full reading shows its proof (the cited messages, the page's own
 * numbers) and what to do next; the preview names what it locks, for half
 * of the visitors. The model's answers are a reading of the sample chat,
 * made in advance; its message IDs point into that chat.
 */
const CHAT = path.join(__dirname, "../../static/sample/chat.txt");
// Set SHOTS=dir to keep screenshots of each step, for the PR.
const shots = process.env.SHOTS;
const shot = async (target, name) => {
  if (shots) await target.screenshot({ path: path.join(shots, `${name}.png`) });
};

async function read(page, button) {
  await page.locator("input.hidden-file-input").setInputFiles(CHAT);
  await page.getByRole("button", { name: button }).click();
  await expect(page.locator("#ai-report .report-disclaimer")).toBeVisible();
}

test("the full reading quotes the chat, draws its numbers and says what to do @mobile", async ({
  page,
}, info) => {
  const tag = info.project.name;
  await stubCallable(page, "getCheckoutSession", {
    mode: "subscription",
    payment_status: "paid",
    subscription: "sub_test123",
    customer_details: { email: "test@example.com" },
  });
  await stubCallable(page, "verifySubscription", activeSubscription());
  await stubCallable(page, "getAiAllowance", { remaining: 5, limit: 10 });
  const calls = await stubCallable(page, "analyzeChatAi", fullAfter);
  await page.goto(
    `/subscribe?session_id=cs_test_subscription&from=${encodeURIComponent("/tools/ai-chat-analyzer/")}`,
  );
  await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
  await read(page, "Get my AI report");

  // Sent: lines with message IDs, and the counted facts.
  const sent = calls[0].postDataJSON().data;
  expect(sent.digest.transcript).toMatch(/^\[m\d+\] /);
  expect(sent.facts).toMatch(/Who starts conversations/);

  const report = page.locator("#ai-report .report");
  // The answer's reasons, each with the real messages it rests on.
  const answer = report.locator(".report-answer");
  await expect(answer.getByText("Why we think so")).toBeVisible();
  await expect(answer.locator(".report-why > li")).toHaveCount(2);
  await expect(
    answer.getByRole("button", { name: /Open the message from Leo/ }).first(),
  ).toContainText("I do think about you");
  await shot(answer, `${tag}-answer`);

  // A dynamic with the page's own badge: messages a week, as a line.
  const weekly = report.locator(".report-grid .report-card", {
    hasText: "Messages a week",
  });
  await expect(weekly.locator(".badge svg")).toHaveCount(1);
  await shot(weekly.first(), `${tag}-badge-weekly`);
  // Each message is quoted once in the whole reading.
  const ids = await report
    .locator("button.quote")
    .evaluateAll((quotes) => quotes.map((q) => q.textContent));
  expect(new Set(ids).size).toBe(ids.length);
  await shot(
    report.locator(".report-card", { hasText: "Typical reply" }).first(),
    `${tag}-badge-reply`,
  );

  // Exactly three next steps. Watch's number is the reply-time card's,
  // already drawn above: one line here, not the badge again.
  const steps = report.locator(".report-steps");
  await expect(steps.locator(".step")).toHaveCount(3);
  await expect(steps.locator(".badge-line")).toContainText("Leo");
  await expect(steps.locator(".badge")).toHaveCount(0);
  await shot(steps, `${tag}-steps`);
  await expect(report.locator(".report-disclaimer")).toHaveText(
    "The AI sees patterns in what you wrote, not what happened offline. Tap any quote to check it yourself.",
  );

  // A quote opens the chat at that message.
  await answer.locator("button.quote").first().click();
  const dialog = page.locator(".coach__chat");
  await expect(dialog).toBeVisible();
  await shot(page, `${tag}-quote-open`);
  await dialog.getByRole("button", { name: "Close" }).click();

  // "Ask the coach" puts the question in the coach's box.
  await steps.getByTestId("reading-ask-coach").click();
  await expect(page.locator(".coach__input")).toHaveValue(
    fullAfter.insights.nextSteps.ask.replace(/Person B/g, "Leo"),
  );

  await steps.getByTestId("reading-remind").click();
  await expect(
    steps.getByText("Noted. Reminders are coming soon."),
  ).toBeVisible();

  const events = (await gaEvents(page)).map((e) => e.name);
  expect(events).toEqual(
    expect.arrayContaining([
      "ai_reading_quote_open",
      "ai_reading_coach_step",
      "ai_reading_remind",
    ]),
  );
  if (shots)
    await report.screenshot({ path: path.join(shots, `${tag}-full.png`) });
});

test("the cloud card says when the preview reads only part of the chat @mobile", async ({
  page,
}, info) => {
  await page.goto("/tools/ai-chat-analyzer/");
  const card = page.locator(".mode-card--featured");
  const partial = card.getByText("The preview reads part of this chat");

  // A short chat fits in the preview: no line.
  await page
    .locator("input.hidden-file-input")
    .setInputFiles(path.join(__dirname, "../fixtures/chat_example.txt"));
  await expect(card).toBeVisible();
  await expect(partial).toHaveCount(0);

  // The sample chat is longer than the preview reads.
  await page.goto("/tools/ai-chat-analyzer/");
  await page.locator("input.hidden-file-input").setInputFiles(CHAT);
  await expect(partial).toHaveText(
    "The preview reads part of this chat. The full reading reads all of it.",
  );
  await shot(card, `${info.project.name}-cloud-card-long`);
});

for (const arm of ["named", "filler"]) {
  test(`the preview's locked cards, ${arm} @mobile`, async ({ page }, info) => {
    await page.addInitScript(
      (picked) =>
        localStorage.setItem(
          "whatsanalyze_ai_preview_test",
          JSON.stringify({ test: "ai_preview_named_1", arm: picked }),
        ),
      arm,
    );
    const calls = await stubCallable(page, "analyzeChatAi", previewAfter);
    await page.goto("/tools/ai-chat-analyzer/");
    await read(page, "Get my free AI preview");
    const report = page.locator("#ai-report .report");

    // The page says which numbers changed, so the server can pick the sample.
    expect(calls[0].postDataJSON().data.notable).toContain("weekly");

    // No reasons or steps in a preview, whatever the arm; one sample of
    // proof: the kept card's badge that moved most (messages a week; reply
    // time moved more, but its card is locked), and no quote.
    await expect(report.locator(".report-why")).toHaveCount(0);
    await expect(report.locator(".quote")).toHaveCount(0);
    await expect(report.locator(".report-steps")).toHaveCount(0);
    await expect(report.locator(".badge")).toHaveCount(1);
    await expect(report.locator(".badge")).toContainText("Messages a week");
    // The bottom box lists what Pro adds, in both arms.
    const pro = report.locator(".report-locked__pro li");
    await expect(pro).toHaveCount(5);
    await expect(pro.nth(2)).toHaveText("Reply help: what to write back");
    await shot(
      report.locator(".report-locked"),
      `${info.project.name}-locked-box-${arm}`,
    );
    const named = report.getByText("A shared future");
    const person = report.locator(".report-card--locked .person-role");
    if (arm === "named") {
      await expect(named).toBeVisible();
      await expect(person).toHaveText("The practical planner");
      // Locked cards say so in a line at the bottom, never a centred icon;
      // moments have no titles, so no filler bullets either.
      await expect(report.locator(".report-locked__icon")).toHaveCount(0);
      await expect(
        report.locator(".report-lockline", { hasText: "more moment" }),
      ).toHaveText(/1 more moment\s*·\s*1 message quoted/);
      await expect(
        report.getByText("Something only the full report shows"),
      ).toHaveCount(0);
      await expect(report.getByText("Why: 2 points")).toBeVisible();
      await expect(
        report.getByText("1 to try · 1 to ask the coach · 1 to watch"),
      ).toBeVisible();
    } else {
      await expect(named).toHaveCount(0);
      await expect(person).toHaveCount(0);
      await expect(report.getByText(/Why: \d points/)).toHaveCount(0);
    }
    if (shots) {
      await report.screenshot({
        path: path.join(shots, `${info.project.name}-preview-${arm}.png`),
      });
    }

    // The group goes with the view and with the subscribe click.
    await report.locator(".report-card--locked").first().click();
    const events = await gaEvents(page);
    expect(events.find((e) => e.name === "ai_report_viewed")?.params.arm).toBe(
      arm,
    );
    expect(
      events.find(
        (e) => e.name === "tool_cta_click" && e.params.cta_type === "subscribe",
      )?.params.arm,
    ).toBe(arm);
  });
}
