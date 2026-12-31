/**
 * "Play it through" in the AI coach: how someone in the chat is likely to
 * react to what the reader plans to say. For Ultra only, in the cloud only,
 * and off until nuxt.config.js turns `coachPlay` on. Every callable is
 * stubbed, so no answer here says anything about the prompt.
 */
const {
  EXAMPLE_CHAT,
  activeSubscription,
  expect,
  gaEvents,
  passCoachGate,
  stubCallable,
  stubCallableFailure,
  test,
  withCoachPlay,
} = require("./fixtures");

const PLAN = "I want to tell John tomorrow that I don't feel like a priority.";
const ANSWER =
  "Person A will probably say sorry quickly and suggest a new date [m5], but I can't know for sure. What is different this time: it isn't about one evening. You could say: “I miss us. Can we keep one evening a week?”";

const item = (title) => ({ title, description: `${title} in detail` });
const REPORT = {
  answer: "",
  summary: "Two friends planning trips.",
  vibe: "Travel buddies",
  people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
  dynamics: [item("Quick replies")],
  topics: [item("Weekend plans")],
  highlights: ["The lost passport"],
};
const LOCKED = { people: 1, dynamics: 2, topics: 3, highlights: 2 };

/** A login kept in this browser, as the last visit to /subscribe left it. */
const logIn = (page, plan) =>
  page.addInitScript(
    (subscription) =>
      localStorage.setItem(
        "subscription",
        JSON.stringify({ subscription, isVerified: true }),
      ),
    {
      email: "subscriber@example.com",
      subscriptionId: "sub_test_subscriber",
      expiresAt: activeSubscription().expiresAt,
      plan,
    },
  );

/** The AI page with a cloud reading of the made-up chat, and its coach. */
async function reading(page, plan) {
  if (plan) {
    await logIn(page, plan);
    await stubCallable(
      page,
      "verifySubscription",
      activeSubscription({ plan }),
    );
    await stubCallable(page, "getAiAllowance", { remaining: 9, limit: 10 });
  }
  await stubCallable(
    page,
    "analyzeChatAi",
    plan
      ? { insights: REPORT, remaining: 8, limit: 10 }
      : { insights: REPORT, locked: LOCKED },
  );
  await page.goto("/tools/ai-chat-analyzer/");
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page
    .getByRole("button", {
      name: plan ? "Get my AI report" : "Get my free AI preview",
    })
    .click();
  const coach = page.locator("#ai-report .coach");
  await expect(coach).toBeVisible();
  return coach;
}

const pick = (coach) =>
  coach.getByRole("radio", { name: "Play it through" }).click();
const gate = (coach) => coach.getByTestId("coach-play-gate");
const events = async (page, name) =>
  (await gaEvents(page)).filter((e) => e.name === name).map((e) => e.params);
const bodies = (calls) => calls.map((c) => JSON.parse(c.postData()).data);

test("is not there while the switch is off", async ({ page }) => {
  await withCoachPlay(page, false);
  const coach = await reading(page, "ultra");
  await expect(coach.getByRole("radio")).toHaveText([
    "Ask a question",
    "Help me reply",
  ]);
});

for (const plan of [undefined, "pro"]) {
  test(`${plan ?? "without a plan"}: shows what it is and the way to Ultra, and asks nothing${plan ? "" : " @mobile @ios"}`, async ({
    page,
  }) => {
    await withCoachPlay(page);
    const coach = await reading(page, plan);
    const calls = await stubCallable(page, "coachChatAi", {});
    await pick(coach);

    await expect(gate(coach)).toContainText(
      "Play a conversation through before you have it",
    );
    await expect(gate(coach)).toContainText("Part of Ultra");
    // Nothing to fill in for something they can't send.
    await expect(coach.locator(".coach__input")).toHaveCount(0);
    await expect(coach.locator(".coach__gate")).toHaveCount(0);

    // The other two are where they were.
    await coach.getByRole("radio", { name: "Ask a question" }).click();
    await expect(gate(coach)).toHaveCount(0);
    await expect(coach.locator(".coach__input")).toBeVisible();

    await pick(coach);
    await gate(coach).getByRole("link", { name: "Get Ultra" }).click();
    await page.waitForURL((url) => url.pathname.includes("/subscribe"));
    expect(calls).toHaveLength(0);
    // Once per reading, however often it is picked.
    expect(await events(page, "ai_coach_play_open")).toEqual([
      expect.objectContaining({ outcome: "gate" }),
    ]);
    expect(
      (await events(page, "tool_cta_click")).filter(
        (e) => e.from === "coach_play",
      ),
    ).toEqual([expect.objectContaining({ cta_type: "subscribe" })]);
  });
}

test("Ultra: a likely reaction with its messages, and how many are left @mobile @ios", async ({
  page,
}) => {
  await withCoachPlay(page);
  const coach = await reading(page, "ultra");
  const calls = await stubCallable(page, "coachChatAi", {
    reply: ANSWER,
    cited: ["m5"],
    remaining: 7,
    limit: 10,
    free: false,
    playsLeft: 2,
  });
  await pick(coach);
  await expect(gate(coach)).toHaveCount(0);
  await expect(coach).toContainText("It can't know for sure.");
  await expect(coach.locator(".coach__note")).toContainText(
    "our most capable AI model, a few times a day",
  );
  await passCoachGate(coach);
  await coach.locator(".coach__input").fill(PLAN);
  await coach.getByTestId("coach-send").click();

  const answer = coach.locator(".coach__bubble").last();
  await expect(answer).toContainText("will probably say sorry");
  // The real name, and the message it goes by as a chip.
  await expect(answer).not.toContainText("Person A");
  await expect(answer.locator(".coach__cite")).toHaveCount(1);
  await expect(coach.locator(".coach__note")).toContainText("Left today: 2.");

  const [sent] = bodies(calls);
  expect(sent).toMatchObject({
    kind: "play",
    cite: true,
    email: "subscriber@example.com",
    subscriptionId: "sub_test_subscriber",
  });
  // In placeholders, like every question.
  expect(sent.history.at(-1).content).toMatch(/^I want to tell Person [AB] /);
  expect(await events(page, "ai_coach_play_open")).toEqual([
    expect.objectContaining({ outcome: "open" }),
  ]);
  expect(await events(page, "ai_coach_message")).toEqual([
    expect.objectContaining({ coach_kind: "play", ai_mode: "cloud" }),
  ]);
});

for (const [code, text] of [
  ["play_daily_limit", "You've used all of today's play-throughs."],
  ["play_cap", "Today's play-throughs are used up for everyone."],
]) {
  test(`Ultra: says so when they are used up (${code}), and questions go on`, async ({
    page,
  }) => {
    await withCoachPlay(page);
    const coach = await reading(page, "ultra");
    await stubCallableFailure(page, "coachChatAi", code, {
      status: 429,
      code: "RESOURCE_EXHAUSTED",
    });
    await pick(coach);
    await passCoachGate(coach);
    await coach.locator(".coach__input").fill(PLAN);
    await coach.getByTestId("coach-send").click();
    await expect(coach.getByRole("alert")).toContainText(text);
    await expect(coach.locator(".coach__note")).toContainText(
      code === "play_cap" ? "a few times a day" : "Left today: 0.",
    );
    // What they wrote is still there to send tomorrow.
    await expect(coach.locator(".coach__input")).toHaveValue(PLAN);

    await coach.getByRole("radio", { name: "Ask a question" }).click();
    await expect(coach.getByRole("alert")).toHaveCount(0);
    await expect(coach.getByTestId("coach-send")).toBeEnabled();
  });
}

test("a browser that still has Ultra from an older login gets the way to Ultra", async ({
  page,
}) => {
  await withCoachPlay(page);
  const coach = await reading(page, "ultra");
  await stubCallableFailure(page, "coachChatAi", "ultra_only", {
    status: 403,
    code: "PERMISSION_DENIED",
  });
  await pick(coach);
  await passCoachGate(coach);
  await coach.locator(".coach__input").fill(PLAN);
  await coach.getByTestId("coach-send").click();
  await expect(gate(coach)).toBeVisible();
  await expect(coach.getByRole("alert")).toHaveCount(0);
  // What they wrote is still in the box of the other kinds.
  await coach.getByRole("radio", { name: "Ask a question" }).click();
  await expect(coach.locator(".coach__input")).toHaveValue(PLAN);
});

test("the sample chat keeps its two: no answer was made for this one", async ({
  page,
}) => {
  await withCoachPlay(page);
  // The shipped reading: it comes after a moment, without a call.
  await page.goto("/tools/ai-chat-analyzer/");
  await page.getByRole("button", { name: "See a sample chat" }).click();
  await page.getByRole("button", { name: "Show the AI reading" }).click();
  const coach = page.locator("#ai-report .coach");
  await expect(coach).toBeVisible({ timeout: 20_000 });
  await expect(coach.getByRole("radio")).toHaveText([
    "Ask a question",
    "Help me reply",
  ]);
});
