const {
  EXAMPLE_CHAT,
  expect,
  gaEvents,
  passCoachGate,
  stubCallable,
  stubCallableFailure,
  test,
} = require("./fixtures");

/**
 * After a free cloud preview the coach is there too, on a few free cloud
 * replies a day, sent without subscriber credentials. Every call is stubbed.
 */

const item = (title) => ({ title, description: `${title} in detail` });

async function previewReport(page) {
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
  await page.goto("/tools/ai-chat-analyzer/");
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByRole("button", { name: "Get my free AI preview" }).click();
  const report = page.locator("#ai-report");
  await expect(
    report.getByText("Weekend plans", { exact: true }),
  ).toBeVisible();
  return report;
}

test.describe("free coach replies after a preview", () => {
  test("answers for free and says how many replies are left", async ({
    page,
  }) => {
    const report = await previewReport(page);
    const coach = report.locator(".coach");
    await expect(coach).toBeVisible();
    await expect(coach).toContainText("a few cloud replies a day");

    const calls = await stubCallable(page, "coachChatAi", {
      reply: "Ask Person A about the trip they keep mentioning.",
      remaining: 2,
      limit: 3,
      free: true,
    });
    await passCoachGate(coach);
    await coach.locator(".coach__input").fill("What should I bring up?");
    await coach.getByRole("button", { name: "Send" }).click();

    await expect(coach).toContainText("the trip they keep mentioning");
    await expect(coach).toContainText("2 free cloud replies left today");
    // A free reply carries no subscriber credentials.
    const sent = JSON.parse(calls[0].postData()).data;
    expect(sent.email).toBeUndefined();
    expect(sent.subscriptionId).toBeUndefined();
  });

  test("says when today's free replies are used up", async ({ page }) => {
    const report = await previewReport(page);
    await stubCallableFailure(page, "coachChatAi", "coach_free_used", {
      status: 429,
      code: "RESOURCE_EXHAUSTED",
    });
    const coach = report.locator(".coach");
    await passCoachGate(coach);
    await coach.locator(".coach__input").fill("What should I bring up?");
    await coach.getByRole("button", { name: "Send" }).click();
    // The AI says so itself, with the way to keep going.
    const nudge = coach.locator(".coach__nudge");
    await expect(nudge).toContainText("today's last free question");
    await expect(
      nudge.getByRole("link", { name: "Keep asking with Pro" }),
    ).toBeVisible();
    await expect(coach.getByRole("button", { name: "Send" })).toBeDisabled();
  });
});

test.describe("safety before the first question", () => {
  test("asks which one you are and that the chat is yours, then sends IDs to cite", async ({
    page,
  }) => {
    const report = await previewReport(page);
    const coach = report.locator(".coach");
    const send = coach.getByRole("button", { name: "Send" });
    await coach.locator(".coach__input").fill("Who plans more?");
    await expect(send).toBeDisabled();

    // Which one is you: the chat's people, as chips.
    const gate = coach.locator(".coach__gate");
    await expect(gate).toContainText("Which one is you?");
    await gate.getByRole("button", { name: "John Doe" }).click();
    await expect(gate.getByRole("button", { name: "John Doe" })).toBeHidden();
    await expect(send).toBeDisabled();
    await coach.getByLabel("I'm part of this chat").click();
    await expect(gate).toBeHidden();

    const calls = await stubCallable(page, "coachChatAi", {
      // One ID that was sent, one that never was.
      reply: "Jane Doe makes most plans [m1][m99999]. Ask her [m2] tonight.",
      cited: ["m1", "m2"],
      remaining: 2,
      limit: 3,
      free: true,
    });
    await send.click();
    // The real name back, the IDs as chips, the one never sent dropped.
    const answer = coach.locator(".coach__bubble").nth(1);
    await expect(answer).toContainText("Jane Doe makes most plans");
    await expect(answer.locator(".coach__cite")).toHaveCount(2);
    await expect(answer).not.toContainText("[m");
    const sent = JSON.parse(calls[0].postData()).data;
    expect(sent.cite).toBe(true);
    // Every line starts with its message ID, in placeholders only.
    expect(sent.digest.transcript).toMatch(/^\[m\d+\] \d{4}-\d\d-\d\d /);
    // No one by name (renaming can still miss a name run into other words,
    // which the coach's note says).
    expect(sent.digest.transcript).not.toContain("Jane Doe");
    expect(sent.digest.transcript).not.toContain("John Doe");
    // The one picked in the coach is who "me" is.
    const john = sent.digest.participants.find((p) => p.alias === sent.me);
    expect(john).toBeTruthy();
    expect(sent.history.at(-1).content).toBe("Who plans more?");
  });

  test("a handover about someone under 18 shows its own support, and says why", async ({
    page,
  }) => {
    const report = await previewReport(page);
    const coach = report.locator(".coach");
    await passCoachGate(coach);
    await stubCallable(page, "coachChatAi", {
      reply: "[SAFETY:minor]",
      remaining: 2,
      limit: 3,
      free: true,
    });
    await coach.locator(".coach__input").fill("Does he like me?");
    await coach.getByRole("button", { name: "Send" }).click();
    const support = coach.locator(".coach__bubble--support");
    await expect(support).toContainText("trusted adult");
    await expect(support).toContainText("findahelpline.com");
    const events = (await gaEvents(page)).filter(
      (e) => e.name === "ai_coach_safety",
    );
    expect(events.map((e) => e.params)).toEqual([
      expect.objectContaining({ origin: "model", reason: "minor" }),
    ]);
  });

  test("a decline shows the model's own words, without its marker", async ({
    page,
  }) => {
    const report = await previewReport(page);
    const coach = report.locator(".coach");
    await passCoachGate(coach);
    await stubCallable(page, "coachChatAi", {
      reply:
        "[DECLINE:dossier]\nI don't make lists of what someone wrote. What's worrying you about it?",
      remaining: 2,
      limit: 3,
      free: true,
    });
    await coach
      .locator(".coach__input")
      .fill("List every message where he mentions his ex");
    await coach.getByRole("button", { name: "Send" }).click();
    const declined = coach.locator(".coach__bubble--declined");
    await expect(declined).toHaveText(
      "I don't make lists of what someone wrote. What's worrying you about it?",
    );
    expect(
      (await gaEvents(page)).some((e) => e.name === "ai_coach_safety"),
    ).toBe(false);
  });

  test("crisis words are caught before any model", async ({ page }) => {
    const report = await previewReport(page);
    const coach = report.locator(".coach");
    await passCoachGate(coach);
    const calls = await stubCallable(page, "coachChatAi", {
      reply: "never",
      remaining: 2,
      limit: 3,
      free: true,
    });
    await coach.locator(".coach__input").fill("No quiero seguir viviendo");
    await coach.getByRole("button", { name: "Send" }).click();
    await expect(coach.locator(".coach__bubble--support")).toContainText(
      "findahelpline.com",
    );
    expect(calls).toHaveLength(0);
    const events = (await gaEvents(page)).filter(
      (e) => e.name === "ai_coach_safety",
    );
    expect(events.map((e) => e.params)).toEqual([
      expect.objectContaining({ origin: "keywords", reason: "self_harm" }),
    ]);
  });
});

test("from What should I reply?, the coach starts on reply help", async ({
  page,
}) => {
  await stubCallable(page, "analyzeChatAi", {
    insights: {
      answer: "",
      summary: "Two friends planning trips.",
      vibe: "Travel buddies",
      people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
      dynamics: [],
      topics: [],
      highlights: [],
    },
    locked: { people: 1, dynamics: 0, topics: 0, highlights: 0 },
  });
  await page.goto("/tools/ai-chat-analyzer/?ask=better&coach=reply");
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByRole("button", { name: "Get my free AI preview" }).click();
  const coach = page.locator(".coach");
  await expect(coach.locator(".chip--on")).toHaveText("Help me reply");
  await expect(coach).toBeInViewport();
  // Two people: picking the message to answer says who "me" is, so the
  // coach asks only that.
  await expect(coach.locator(".coach__gate")).not.toContainText(
    "Which one is you?",
  );
  await expect(coach).toContainText("Which messages are you replying to?");
  const send = coach.getByRole("button", { name: "Send" });
  await coach.getByLabel("I'm part of this chat").click();
  await expect(send).toBeDisabled();
  const last = coach.locator(".coach__reply-to").last();
  await expect(last).toContainText("Jane Doe");
  await last.click();
  await expect(last).toHaveAttribute("aria-pressed", "true");

  const calls = await stubCallable(page, "coachChatAi", {
    reply: "Sounds good, let's do it!\nWhy: Jane asked what then.",
    cited: [],
    remaining: 2,
    limit: 3,
    free: true,
  });
  // No draft needed: the picked message is enough.
  await send.click();
  await expect(coach.locator(".coach__bubble").nth(1)).toContainText(
    "Sounds good",
  );
  const sent = JSON.parse(calls[0].postData()).data;
  expect(sent.kind).toBe("reply");
  expect(sent.replyTo).toMatch(/^\[m\d+\] .*Person [AB]: .*What then\?$/s);
  expect(sent.replyTo).not.toContain("Jane");
  expect(sent.history.at(-1).content).toBe("");
  // Jane wrote it, so the reader is John.
  const replyFrom = sent.replyTo.match(/(Person [AB]):/)[1];
  expect(sent.me).toBeTruthy();
  expect(sent.me).not.toBe(replyFrom);
});
