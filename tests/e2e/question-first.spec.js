/**
 * "Question first" (utils/questionFirst.js), a preview behind
 * ?question_first=new: who the chat is with and what to find out before the
 * export steps, one graphic and the AI button after the upload, and the
 * questions on the price page. Off, everything is as today.
 */
const path = require("path");
const {
  activeSubscription,
  analyzeChat,
  expect,
  expectSending,
  gaEvents,
  preparePage,
  stubCallable,
  stubCallableFailure,
  test,
} = require("./fixtures");

// Emma and Leo, made up, a year of messages: uploaded as anyone's own chat.
const CHAT = path.resolve(__dirname, "../../static/sample/chat.txt");
const GROUP = path.resolve(__dirname, "../fixtures/wrapped_group_ios.txt");
const ON = "/?question_first=new";

const box = (page) => page.locator("#dropzone-slot .chat-upload");
const flow = (page) => page.getByTestId("upload-flow");
const card = (page) => page.getByTestId("my-question");
const option = (page, name) => flow(page).getByRole("button", { name });

/** From the box to the upload step's file, with these picks on the way. */
const upload = async (page, who, questions, file = CHAT) => {
  await box(page).getByTestId("upload-try-now").click();
  await option(page, who).click();
  for (const question of questions) await option(page, question).click();
  if (questions.length) await flow(page).getByTestId("ask-continue").click();
  await flow(page)
    .locator('.upload-flow__app[data-messenger="whatsapp"]')
    .click();
  await flow(page).getByTestId("upload-flow-have-file").click();
  await analyzeChat(page, file);
};

const PREVIEW = {
  insights: {
    answer: "Yes, though it shows less.",
    summary: "Two people, a year in.",
    vibe: "Warm",
    people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
    dynamics: [{ title: "Quick replies", description: "Often." }],
    topics: [{ title: "Weekend plans", description: "Always." }],
    highlights: ["Lisbon"],
  },
  locked: { people: 1, dynamics: 2, topics: 3, highlights: 2 },
};
const asked = (call) => JSON.parse(call.postData()).data.ask.question;

test.describe("question first", () => {
  test("is off without its link, and ?question_first=control turns it off", async ({
    page,
  }) => {
    for (const url of ["/", ON, "/?question_first=control"]) {
      await page.goto(url);
      await expect(box(page)).toContainText(
        url === ON
          ? "Want to understand someone better?"
          : "See your WhatsApp chat stats",
      );
    }
    await box(page).getByTestId("upload-try-now").click();
    await expect(flow(page)).toContainText("Where is your chat from?");
    await expect(flow(page)).toContainText("1 of 3");
    await page.getByTestId("upload-flow-close").click();

    // The results and their countdown, as today.
    await analyzeChat(page, CHAT);
    await expect(card(page)).toHaveCount(0);
    await page
      .getByRole("link", { name: "Who puts more effort into this chat?" })
      .click();
    await expectSending(page, "Who puts more effort into this chat?", {
      cancel: true,
    });
    await page.goto("/subscribe");
    await expect(page.getByTestId("my-questions")).toHaveCount(0);
  });

  test("asks who and what, then sends the first question on a tap @mobile", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await page.goto(ON);
    await box(page).getByTestId("upload-try-now").click();
    await expect(flow(page)).toContainText("Who is this chat with?");
    await expect(flow(page)).toContainText("1 of 5");
    await option(page, "My crush").click();

    // Up to three, and an own one only once it is typed.
    const next = flow(page).getByTestId("ask-continue");
    await expect(next).toBeDisabled();
    await option(page, "Are they into me?").click();
    await option(page, "Ask your own question").click();
    await expect(next).toBeDisabled();
    await flow(page).locator("textarea").fill("Does the pigeon matter?");
    await option(page, "Are they losing interest?").click();
    await expect(option(page, "How can I communicate better?")).toBeDisabled();
    await next.click();
    await expect(flow(page)).toContainText("Where is your chat from?");
    await expect(flow(page)).toContainText("3 of 5");

    await flow(page)
      .locator('.upload-flow__app[data-messenger="whatsapp"]')
      .click();
    await flow(page).getByTestId("upload-flow-have-file").click();
    await analyzeChat(page, CHAT);

    // One graphic, for the first question; nothing sent yet.
    await expect(card(page)).toContainText("Are they into me?");
    await expect(page.getByTestId("my-question-chart")).toHaveAttribute(
      "data-chart",
      "starts",
    );
    await expect(card(page).locator("canvas")).toHaveCount(1);
    await expect(page.locator("#ask-ai")).toHaveCount(0);
    expect(calls).toHaveLength(0);

    await page.getByTestId("my-question-ask").click();
    const ai = page.getByTestId("ai-flow");
    await expect(ai).toContainText("Yes, though it shows less.");
    expect(calls).toHaveLength(1);
    expect(asked(calls[0])).toBe("Are they into me?");

    // Back on the results it is answered, and opening it again sends nothing.
    await page.getByTestId("ai-flow-close").click();
    await expect(page.getByTestId("my-question-ask")).toHaveText(
      "See my answer",
    );
    await page.getByTestId("my-question-ask").click();
    await expect(ai).toContainText("Yes, though it shows less.");
    expect(calls).toHaveLength(1);
    await page.getByTestId("ai-flow-close").click();

    // The price page: one answered, two open.
    await card(page)
      .getByRole("link", { name: "Does the pigeon matter?" })
      .click();
    const mine = page.getByTestId("my-questions");
    await expect(mine.locator("li")).toHaveText([
      /Are they into me\?\s*✓ Answered/,
      /Does the pigeon matter\?\s*Open/,
      /Are they losing interest\?\s*Open/,
    ]);
    await expect(mine).toContainText("Your next free answer is tomorrow.");
  });

  test("one question a day is free, also on coming back, by the other's name @mobile", async ({
    page,
    context,
  }) => {
    test.slow();
    await page.keepWhoAreYou();
    await page.clock.setFixedTime(new Date("2027-01-10T12:00:00Z"));
    const sent = [];
    const answer = async (tab) =>
      sent.push(await stubCallable(tab, "analyzeChatAi", PREVIEW));
    await answer(page);
    await page.goto(ON);
    await upload(page, "My crush", [
      "Are they into me?",
      "Are they losing interest?",
      "How can I communicate better?",
    ]);
    // Neutral until we know which of the two the reader is.
    await expect(card(page)).toContainText("Are they into me?");
    await page
      .getByTestId("who-are-you")
      .getByRole("button", { name: "Emma" })
      .click();
    await expect(card(page)).toContainText("Is Leo into me?");
    const row = (tab, name) => card(tab).getByRole("link", { name });
    await expect(
      card(page).getByRole("button", { name: "Is Leo losing interest?" }),
    ).toContainText("Free today");

    const ask = async (tab, link) => {
      await link.click();
      await expect(tab.getByTestId("ai-flow")).toContainText(
        "Yes, though it shows less.",
      );
      await tab.getByTestId("ai-flow-close").click();
    };
    await ask(page, page.getByTestId("my-question-ask"));
    await expect(row(page, "Is Leo losing interest?")).toContainText(
      "Free tomorrow",
    );
    const note = (tab) => tab.getByTestId("my-question-free");
    await expect(note(page)).toHaveText(
      "Your next free answer is tomorrow. With Pro you can ask now.",
    );
    // The answered one only opens, and no other can be sent.
    await expect(card(page)).not.toContainText("Asking sends");
    await row(page, "Is Leo losing interest?").click();
    const mine = page.getByTestId("my-questions");
    await expect(mine.locator("li")).toHaveText([
      /Is Leo into me\?\s*✓ Answered/,
      /Is Leo losing interest\?\s*Open/,
      /How can I communicate better\?\s*Open/,
    ]);
    const events = JSON.stringify(await gaEvents(page));
    expect(events).not.toMatch(/Leo|losing interest/);
    await page.close();

    // Another day, another tab: the questions are kept with the saved chat.
    const second = await context.newPage();
    await preparePage(second);
    await second.clock.setFixedTime(new Date("2027-01-11T12:00:00Z"));
    await answer(second);
    await second.goto("/");
    await second
      .locator(".library-chats")
      .getByRole("button", { name: "Open" })
      .click();
    await expect(card(second)).toContainText("Is Leo into me?");
    await expect(second.getByTestId("my-question-ask")).toHaveText(
      "See my answer",
    );
    await expect(note(second)).toHaveText(
      "One answer is free today, and one more tomorrow.",
    );
    // A tap on the list says first that it uses today's free answer.
    const interest = card(second).getByRole("button", {
      name: "Is Leo losing interest?",
    });
    const confirm = second.getByTestId("my-question-confirm");
    await interest.click();
    await expect(confirm).toContainText(
      "Asking uses today's free answer. The next one is free tomorrow.",
    );
    await confirm.getByRole("button", { name: "Not now" }).click();
    await expect(confirm).toHaveCount(0);
    expect(sent[1]).toHaveLength(0);
    await interest.click();
    await ask(
      second,
      confirm.getByRole("link", { name: "Ask this question now" }),
    );
    await expect(row(second, "Is Leo losing interest?")).toContainText(
      "See answer",
    );
    await expect(row(second, "How can I communicate better?")).toContainText(
      "Free tomorrow",
    );
    expect(sent.map((calls) => calls.map(asked))).toEqual([
      ["Are they into me?"],
      ["Are they losing interest?"],
    ]);
    for (const call of sent.flat())
      expect(call.postData()).not.toMatch(/\bLeo\b/);
  });

  test("after three free questions the next one needs Pro @mobile", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await page.goto("/?question_first=pro");
    await upload(page, "A friend", [
      "Are they annoyed with me?",
      "Is this friendship one-sided?",
    ]);
    await expect(page.getByTestId("my-question-ask")).toHaveCount(0);
    await expect(page.getByTestId("my-question-free")).toHaveText(
      "You've used your 3 free answers, the next one needs Pro.",
    );
    await expect(card(page).getByRole("listitem")).toContainText("With Pro");
    // Nor by another way to the AI, on the saved chat.
    await expect(page.getByText("Saved on this device").first()).toBeVisible();
    await page.evaluate(() => {
      const url = new URL(location.href);
      url.searchParams.set("ai", "effort");
      location.href = url;
    });
    await expect(page.locator("#ai-cloud")).toContainText(
      "You've used your 3 free answers",
    );
    await expect(
      page.locator("#ai-cloud").getByRole("button").first(),
    ).toBeDisabled();
    expect(calls).toHaveLength(0);
    await page.getByTestId("ai-flow-close").click();
    await page.getByTestId("my-question-pro").click();
    await expect(page.getByTestId("my-questions")).toContainText(
      "You've used your 3 free answers, the next one needs Pro.",
    );
  });

  test("the field under the answer follows the same one a day @mobile", async ({
    page,
    context,
  }) => {
    await page.clock.setFixedTime(new Date("2027-01-10T12:00:00Z"));
    await stubCallable(page, "analyzeChatAi", PREVIEW);
    await page.goto(ON);
    await upload(page, "My crush", ["Are they into me?"]);
    await expect(page.getByTestId("my-question-ask")).toHaveText(
      "Get today's free answer",
    );
    await page.getByTestId("my-question-ask").click();
    const coach = (tab) => tab.getByTestId("ai-flow").locator(".coach");
    // Today's was just used: nothing to send, and the field says why.
    await expect(coach(page)).toContainText(
      "Your next free answer is tomorrow.",
    );
    await expect(coach(page)).not.toContainText("a few cloud replies");
    await expect(page.getByTestId("coach-send")).toHaveCount(0);
    await expect(page.getByText("Saved on this device").first()).toBeAttached();
    await page.close();

    // The next day the field takes one, and then the card has none left.
    const next = await context.newPage();
    await preparePage(next);
    await next.clock.setFixedTime(new Date("2027-01-11T12:00:00Z"));
    const sent = await stubCallable(next, "coachChatAi", {
      reply: "Person A, clearly.",
      cited: [],
      remaining: 2,
      limit: 3,
      free: true,
    });
    await next.goto("/");
    await next
      .locator(".library-chats")
      .getByRole("button", { name: "Open" })
      .click();
    await next.getByTestId("my-question-ask").click();
    await expect(coach(next)).toContainText("Asking uses today's free answer.");
    await coach(next).getByRole("button", { name: "Emma" }).click();
    // Gone once ticked, which check() takes for a failure.
    await coach(next).getByRole("checkbox").click();
    await coach(next).locator("textarea").fill("Who is funnier?");
    await next.getByTestId("coach-send").click();
    await expect(coach(next)).toContainText("clearly.");
    await expect(coach(next)).toContainText(
      "Your last free answer is tomorrow.",
    );
    await expect(next.getByTestId("coach-send")).toHaveCount(0);
    expect(sent).toHaveLength(1);
  });

  test("from the sample without picked questions, on to the file @mobile", async ({
    page,
  }) => {
    await page.goto(ON);
    await page.getByRole("button", { name: "See a sample chat" }).click();
    await page
      .locator("#ask-ai")
      .getByRole("link", { name: "Is the other person into me?" })
      .click();
    await expect(page.locator("#ai-report")).toBeVisible({ timeout: 20000 });
    await page.getByTestId("ai-flow").locator("#sample-yours button").click();
    await expect(flow(page)).toContainText("5 of 5");
    await expect(flow(page).getByTestId("upload-flow-select")).toBeVisible();

    // Nobody said who it is about: back asks that, not a crush's questions.
    const back = flow(page).getByRole("button", { name: "Back" });
    for (const at of ["4 of 5", "3 of 5", "1 of 5"]) {
      await back.click();
      await expect(flow(page)).toContainText(at);
    }
    // Closed without a word, the next start is at the beginning.
    await page.getByTestId("upload-flow-close").click();
    await box(page).getByTestId("upload-try-now").click();
    await expect(flow(page)).toContainText("Who is this chat with?");
  });

  test("on Android the export starts in WhatsApp, in German too @mobile", async ({
    page,
  }) => {
    await page.addInitScript(() =>
      Object.defineProperty(navigator, "userAgent", {
        get: () => "Mozilla/5.0 (Linux; Android 15; Pixel 9) Chrome/140",
      }),
    );
    await page.goto("/de/?question_first=new");
    await expect(box(page)).toContainText(
      "Willst du jemanden besser verstehen?",
    );
    await box(page).getByTestId("upload-try-now").click();
    await option(page, "Mein Schwarm").click();
    await option(page, "Steht die andere Person auf mich?").click();
    await flow(page).getByTestId("ask-continue").click();
    await flow(page)
      .locator('.upload-flow__app[data-messenger="whatsapp"]')
      .click();
    const steps = flow(page).locator(".export-explainer__step");
    await expect(steps).toHaveCount(5);
    await expect(steps.first()).toContainText("Öffne WhatsApp");
    await expect(
      flow(page).getByTestId("export-install-optional"),
    ).toContainText("Optional");
  });

  test("turned away by the function, it says tomorrow", async ({ page }) => {
    await stubCallableFailure(page, "analyzeChatAi", "preview_used", {
      status: 429,
      code: "RESOURCE_EXHAUSTED",
    });
    await page.goto(ON);
    await upload(page, "My ex", ["Should I text them again?"]);
    await page.getByTestId("my-question-ask").click();
    await expect(page.locator("#ai-cloud")).toContainText(
      "You've used today's free preview.",
    );
    await page.getByTestId("ai-flow-close").click();
    await expect(page.getByTestId("my-question-pro")).toBeVisible();
    await expect(page.getByTestId("my-question-free")).toHaveText(
      "Your next free answer is tomorrow. With Pro you can ask now.",
    );
  });

  test("forgetting the chat forgets its questions", async ({ page }) => {
    await page.goto(ON);
    await upload(page, "My ex", ["Should I text them again?"]);
    await expect(card(page)).toBeVisible();
    await expect(page.getByText("Saved on this device").first()).toBeVisible();
    await page.goto("/");
    await page
      .locator(".library-chats")
      .locator(".library-chats__dots")
      .click();
    await page.locator(".library-chats__menu-forget").click();
    await page.locator(".library-chats__forget").click();
    await expect(page.locator(".library-chats li")).toHaveCount(0);
    // Forgetting the open chat reloads the page.
    await expect(async () =>
      expect(
        await page.evaluate(() =>
          sessionStorage.getItem("whatsanalyze_questions"),
        ),
      ).toBeNull(),
    ).toPass();
    await page.goto("/subscribe");
    await expect(page.getByTestId("my-questions")).toHaveCount(0);
  });

  test("tells analytics how many were picked, not which", async ({ page }) => {
    await page.goto(ON);
    await upload(page, "My ex", ["When did it start going wrong?"]);
    await expect(card(page)).toContainText("When did it start going wrong?");
    const events = await gaEvents(page);
    expect(
      events
        .filter((e) => e.params?.action === "questions")
        .map((e) => e.params),
    ).toEqual(
      [
        {
          action: "questions",
          messenger: "whatsapp",
          surface: "home",
          count: 1,
        },
      ].map((params) => expect.objectContaining(params)),
    );
    expect(JSON.stringify(events)).not.toMatch(/my ex|going wrong/i);
  });

  test("doesn't send again on a reload", async ({ page }) => {
    // An answer that never comes: the reload is in the middle of it.
    let calls = 0;
    await page.route("**/analyzeChatAi", (route) => {
      if (route.request().method() === "POST") calls += 1;
      else return route.abort();
    });
    await page.goto(ON);
    await upload(page, "My ex", ["Should I text them again?"]);
    await page.getByTestId("my-question-ask").click();
    await expect(page.locator("#ai-send")).toContainText(
      "Should I text them again?",
    );
    await page.reload();
    await expect(page.locator("#ai-cloud .mode-card__asked")).toContainText(
      "Should I text them again?",
    );
    await expect(page.locator("#ai-send")).toHaveCount(0);
    expect(calls).toBeLessThanOrEqual(1);
  });

  for (const [who, question, chart] of [
    ["My ex", "How do I get them back?", "messages"],
    ["A friend", "Are they annoyed with me?", "replies"],
    ["My partner", "How can I surprise them?", "messages"],
  ]) {
    test(`shows the ${chart} graphic for "${question}"`, async ({ page }) => {
      await page.goto(ON);
      await upload(page, who, [question]);
      await expect(card(page)).toContainText(question);
      const shown = page.getByTestId("my-question-chart");
      await expect(shown).toHaveAttribute("data-chart", chart);
      await expect(card(page).locator("canvas")).toBeVisible();
      await expect(page.getByTestId("my-question-ask")).toBeVisible();
    });
  }

  test("names everyone where the AI cut a placeholder to its letter", async ({
    page,
  }) => {
    await stubCallable(page, "analyzeChatAi", {
      ...PREVIEW,
      insights: {
        ...PREVIEW.insights,
        answer: "Person A writes most. So: A brings stories, B makes plans.",
        highlights: ["A parrot steals the scene"],
      },
    });
    await page.goto(ON);
    await upload(page, "A group chat", ["Who keeps the group alive?"], GROUP);
    await page.getByTestId("my-question-ask").click();
    const flow = page.getByTestId("ai-flow");
    await expect(flow).toContainText(
      "Tariq writes most. So: Tariq brings stories, Mia makes plans.",
    );
    await expect(flow).toContainText("A parrot steals the scene");
  });

  test("a group has questions and a graphic of its own @mobile", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await page.goto(ON);
    await upload(
      page,
      "A group chat",
      ["Who keeps the group alive?", "Is the group slowly going quiet?"],
      GROUP,
    );
    await expect(card(page)).toContainText("Who keeps the group alive?");
    await expect(page.getByTestId("my-question-chart")).toHaveAttribute(
      "data-chart",
      "people",
    );
    await expect(card(page).locator("canvas")).toBeInViewport({ ratio: 0.9 });
    await expect(card(page)).not.toContainText(/other person|you two/i);
    await page.getByTestId("my-question-ask").click();
    await expect(page.getByTestId("ai-flow")).toContainText(
      "Yes, though it shows less.",
    );
    expect(calls.map(asked)).toEqual(["Who keeps the group alive?"]);
    await page.getByTestId("ai-flow-close").click();
    await page.goto("/subscribe");
    await expect(page.getByTestId("my-questions").locator("li")).toHaveText([
      /Who keeps the group alive\?\s*✓ Answered/,
      /Is the group slowly going quiet\?\s*Open/,
    ]);
  });

  test("questions about one person are dropped for a group", async ({
    page,
  }) => {
    await page.goto(ON);
    await upload(page, "My crush", ["Are they into me?"], GROUP);
    await expect(card(page)).toHaveCount(0);
    const ask = page.locator("#ask-ai");
    await expect(
      ask.getByRole("link", { name: "Who puts more effort into this chat?" }),
    ).toBeVisible();
    await expect(ask).not.toContainText(/other person|relationship/i);
    await page.getByTestId("results-tab-ai").click();
    const chips = page.locator("#results-panel-ai #ai-ask");
    await expect(chips).toContainText("How could we communicate better?");
    await expect(chips).not.toContainText(/other person|relationship/i);
  });

  test("nothing in particular goes on without a question @mobile", async ({
    page,
  }) => {
    await page.goto(ON);
    await box(page).getByTestId("upload-try-now").click();
    // One way to skip: "To upload" comes once the questions are over.
    await expect(flow(page).getByTestId("upload-flow-skip")).toHaveCount(0);
    await option(page, "My crush").click();
    await expect(flow(page).getByTestId("upload-flow-skip")).toHaveCount(0);
    await option(page, "Are they into me?").click();
    await expect(option(page, "Nothing in particular")).toBeInViewport();
    await option(page, "Nothing in particular").click();
    await expect(flow(page)).toContainText("3 of 5");
    await flow(page).getByTestId("upload-flow-skip").click();
    await expect(flow(page).getByTestId("upload-flow-asked")).toHaveCount(0);
    await analyzeChat(page, CHAT);
    await expect(card(page)).toHaveCount(0);
    // The first graphic, then the one place to ask.
    const order = await page.evaluate(() =>
      document
        .querySelector("#download-graphs canvas")
        .compareDocumentPosition(document.querySelector("#ask-ai")),
    );
    expect(order).toBe(4); // DOCUMENT_POSITION_FOLLOWING
    await expect(page.locator("#ask-ai")).toHaveCount(1);
  });

  test("someone else can be said in a few words, or not @mobile", async ({
    page,
  }) => {
    await page.goto(ON);
    await box(page).getByTestId("upload-try-now").click();
    await option(page, "Someone else").click();
    const typed = flow(page).getByTestId("ask-who-other");
    await expect(typed).toBeInViewport({ ratio: 1 });
    await typed.fill(`<b>My boss</b>${"x".repeat(100)}`);
    expect(await typed.inputValue()).toHaveLength(60);
    await flow(page).getByTestId("ask-who-continue").click();
    await expect(
      option(page, "What do they really think of me?"),
    ).toBeVisible();
    await flow(page).getByRole("button", { name: "Back" }).click();
    await expect(typed).toHaveValue(/^<b>My boss/);
    await typed.fill("");
    await flow(page).getByTestId("ask-who-continue").click();
    await expect(
      option(page, "What do they really think of me?"),
    ).toBeVisible();
    expect(JSON.stringify(await gaEvents(page))).not.toContain("My boss");
  });

  test("picked questions are the only ones, with a way to ask another @mobile", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await page.goto(ON);
    await box(page).getByTestId("upload-try-now").click();
    await option(page, "My crush").click();
    await option(page, "Ask your own question").click();
    await flow(page).locator("textarea").fill("Does the pigeon matter?");
    await flow(page).getByTestId("ask-continue").click();
    await flow(page).getByTestId("upload-flow-skip").click();
    await analyzeChat(page, CHAT);
    await expect(page.getByTestId("my-question-chart")).toHaveAttribute(
      "data-chart",
      "messages",
    );
    await expect(card(page).locator("canvas")).toBeInViewport({ ratio: 0.9 });
    await expect(page.locator("#ask-ai")).toHaveCount(0);

    await page.getByTestId("my-question-another").click();
    const ai = page.getByTestId("ai-flow");
    await expect(ai.locator("#ai-ask textarea").first()).toHaveValue("");
    await expect(ai.locator("#ai-ask")).not.toContainText(
      "Is the other person into me?",
    );
    await ai.locator("#ai-ask textarea").first().fill("Who is funnier?");
    await ai.locator("#ai-cloud .mode-card__btn").first().click();
    await expect(ai).toContainText("Yes, though it shows less.");
    expect(calls.map(asked)).toEqual(["Who is funnier?"]);
    // The picked one is still open.
    await page.getByTestId("ai-flow-close").click();
    await expect(card(page)).not.toContainText("See my answer");
  });

  test("the sample answers the question it has a reading for", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await page.goto(ON);
    await box(page).getByTestId("upload-try-now").click();
    await option(page, "My crush").click();
    await option(page, "Are they into me?").click();
    await flow(page).getByTestId("ask-continue").click();
    await flow(page).getByTestId("upload-flow-skip").click();
    await flow(page).getByTestId("upload-sample").click();
    await page.getByTestId("my-question-ask").click();
    await expect(page.locator("#ai-report")).toBeVisible({ timeout: 20000 });
    expect(calls).toHaveLength(0);
  });

  test("the sample knows who you are, whichever question is tapped @mobile", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await page.goto(ON);
    await page.getByRole("button", { name: "See a sample chat" }).click();
    await page
      .locator("#ask-ai")
      .getByRole("link", { name: "Is the other person into me?" })
      .click();
    await expect(page.locator("#ai-report")).toBeVisible({ timeout: 20000 });
    expect(calls).toHaveLength(0);
  });

  test("a question that needs to know who you are asks at the button @mobile", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await page.goto(ON);
    // Without questions of their own, and "Which one is you?" skipped.
    await page.locator("#uploadmytextfile").setInputFiles(CHAT);
    await page
      .locator("#ask-ai")
      .getByRole("link", { name: "Is the other person into me?" })
      .click();
    const cloud = page.getByTestId("ai-flow").locator("#ai-cloud");
    const run = cloud.locator(".mode-card__btn").first();
    await expect(run).toBeDisabled();
    await cloud
      .getByTestId("ai-needs-me")
      .getByRole("button", { name: "Emma" })
      .click();
    await expect(run).toBeInViewport();
    await run.click();
    await expect(page.getByTestId("ai-flow")).toContainText(
      "Yes, though it shows less.",
    );
    expect(calls).toHaveLength(1);
  });

  test("an own question says in the sample that it needs an own chat, and takes it along @mobile", async ({
    page,
  }) => {
    await page.goto(ON);
    await box(page).getByTestId("upload-try-now").click();
    await option(page, "My crush").click();
    await option(page, "Ask your own question").click();
    await flow(page).locator("textarea").fill("Does the pigeon matter?");
    await flow(page).getByTestId("ask-continue").click();
    await flow(page)
      .locator('.upload-flow__app[data-messenger="whatsapp"]')
      .click();
    await flow(page).getByTestId("upload-flow-steps-sample").click();
    await expect(card(page)).toContainText("This question needs your own chat");
    await expect(page.getByTestId("my-question-ask")).toHaveCount(0);

    // Something it can answer, one tap away.
    await page
      .getByTestId("my-question-sample")
      .getByRole("link", { name: "How could we communicate better?" })
      .click();
    await expect(page.locator("#ai-report")).toBeVisible({ timeout: 20000 });
    await page.getByTestId("ai-flow").locator("#sample-yours button").click();

    // On to the file, with the question.
    await expect(flow(page)).toContainText("5 of 5");
    await expect(page).toHaveURL(/upload=file/);
    await expect(page.getByTestId("ai-flow")).toHaveCount(0);
    await expect(flow(page).getByTestId("upload-flow-asked")).toContainText(
      "Does the pigeon matter?",
    );
    await page.locator("#uploadmytextfile").setInputFiles(CHAT);
    await expect(card(page)).toContainText("Does the pigeon matter?");
    await expect(page.getByTestId("my-question-ask")).toBeVisible();
    await expect(page).not.toHaveURL(/upload=/);
  });

  test("the browser's Back goes one step back, and the picks stay @mobile", async ({
    page,
  }) => {
    await page.goto("/subscribe");
    await page.goto(ON);
    await box(page).getByTestId("upload-try-now").click();
    await option(page, "My crush").click();
    await option(page, "Are they into me?").click();
    await flow(page).getByTestId("ask-continue").click();
    await expect(flow(page)).toContainText("3 of 5");

    await page.goBack();
    await expect(flow(page)).toContainText("2 of 5");
    await expect(option(page, "Are they into me?")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await page.goBack();
    await expect(flow(page)).toContainText("1 of 5");
    await page.goBack();
    await expect(flow(page)).toHaveCount(0);
    await expect(box(page)).toBeVisible();

    // Closed, reloaded and off the site: on from where it was.
    await box(page).getByTestId("upload-try-now").click();
    await option(page, "My crush").click();
    await flow(page).getByTestId("ask-continue").click();
    await expect(flow(page)).toContainText("3 of 5");
    await page.reload();
    await expect(flow(page)).toContainText("3 of 5");
    await page.getByTestId("upload-flow-close").click();
    await expect(flow(page)).toHaveCount(0);
    await expect(page).not.toHaveURL(/upload=/);
    await page.goto("/subscribe");
    await page.goto("/");
    await box(page).getByTestId("upload-try-now").click();
    await expect(flow(page)).toContainText("3 of 5");
    await flow(page).getByRole("button", { name: "Back" }).click();
    await expect(option(page, "Are they into me?")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  test("the file step says what the AI gets", async ({ page }) => {
    await page.goto(ON);
    await box(page).getByTestId("upload-try-now").click();
    await option(page, "Family").click();
    await option(page, "Nothing in particular").click();
    await flow(page).getByTestId("upload-flow-skip").click();
    await expect(flow(page)).toContainText(
      "Only if you ask the AI is text from the chat sent. For a short chat that is the whole text",
    );
    await expect(flow(page)).toContainText("Other names in messages stay in.");
    await expect(flow(page)).not.toContainText("Nothing is uploaded");
  });

  test("Pro asks the next question from the same card", async ({ page }) => {
    await page.addInitScript(
      (subscription) =>
        localStorage.setItem(
          "subscription",
          JSON.stringify({ subscription, isVerified: true }),
        ),
      {
        email: "subscriber@example.com",
        subscriptionId: "sub_test_subscriber",
        expiresAt: activeSubscription().expiresAt,
      },
    );
    await stubCallable(page, "getAiAllowance", { remaining: 9, limit: 10 });
    await stubCallable(page, "verifySubscription", activeSubscription());
    const calls = await stubCallable(page, "analyzeChatAi", {
      insights: PREVIEW.insights,
    });
    await page.goto(ON);
    await upload(page, "Family", [
      "Where do we misunderstand each other?",
      "How can I get closer to them?",
    ]);
    await page.getByTestId("my-question-ask").click();
    const report = page.locator("#ai-report");
    await expect(report).toContainText("Yes, though it shows less.");
    await page.getByTestId("ai-flow-close").click();
    await card(page)
      .getByRole("link", { name: "How can I get closer to them?" })
      .click();
    await expect.poll(() => calls.length).toBe(2);
    expect(calls.map(asked)).toEqual([
      "Where do we misunderstand each other?",
      "How can I get closer to them?",
    ]);
  });

  test("someone else: the new list, also after question 20 was picked @mobile", async ({
    page,
  }) => {
    await page.goto(ON);
    // As an earlier version left it in the tab: "20" had a typed topic.
    await page.evaluate(() => {
      sessionStorage.setItem(
        "whatsanalyze_questions_draft",
        JSON.stringify({
          who: "other",
          picked: ["20", "21"],
          topic: "moving",
          own: "",
          app: "whatsapp",
          step: 0,
        }),
      );
      sessionStorage.setItem(
        "whatsanalyze_questions",
        JSON.stringify({
          questions: [
            {
              id: "20",
              text: "What do they think about moving?",
              topic: "moving",
            },
          ],
          chat: null,
        }),
      );
    });
    await page.goto("/subscribe");
    await expect(page.getByTestId("my-questions").locator("li")).toContainText(
      "What do they think about moving?",
    );
    await page.goto("/");
    await box(page).getByTestId("upload-try-now").click();
    await expect(
      flow(page).getByTestId("ask-what").locator(".upload-flow__app-name"),
    ).toHaveText([
      "What do they really think of me?",
      "Where do we misunderstand each other?",
      "Is there anything I should be worried about?",
      "Ask your own question",
    ]);
    await expect(flow(page).locator('[aria-pressed="true"]')).toHaveText(
      /What do they really think of me\?\s*1/,
    );
    // The saved one still opens with its chat.
    await page.getByTestId("upload-flow-close").click();
    await analyzeChat(page, CHAT);
    await expect(card(page)).toContainText("What do they think about moving?");
  });
});
