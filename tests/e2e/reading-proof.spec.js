const fs = require("node:fs");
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

  // First the answer, in one line and whole, and asking on; then the rest.
  await expect(answer).toContainText("Yes, he still cares");
  const order = await report.evaluate((el) =>
    [".report-answer", ".coach", ".report-summary", ".chart-card"].map(
      (part) => el.querySelector(part).getBoundingClientRect().top,
    ),
  );
  expect(order).toEqual([...order].sort((a, b) => a - b));

  // The charts, drawn from the page's own count of the chat.
  const story = report.locator(".chart-card", { hasText: "Your story so far" });
  await expect(story.getByRole("button")).toHaveCount(5);
  await expect(story).toContainText("Pizza & ramen");
  // The first moment's messages are open; a tap on another shows its own.
  const messages = story.getByTestId("story-chat");
  await expect(messages).toContainText("get ramen sometime");
  await story.getByRole("button", { name: /A missed dinner/ }).click();
  await expect(messages).toHaveCount(1);
  await expect(messages).toContainText("you could have texted");
  await expect(messages).toContainText("I didn't see the time");
  // So does a tap on its dot in the chart.
  await story.getByTestId("story-dot").nth(1).click();
  await expect(messages).toContainText("I made you a key");
  await shot(story, `${tag}-story`);
  await expect(
    report.locator(".chart-card", { hasText: "month by month" }),
  ).toContainText("The laughs fade after spring");
  await expect(
    report.locator(".chart-card", { hasText: "You two" }),
  ).toContainText("Asks questions: Emma 73%");
  await expect(
    report.locator(".report-card", { hasText: "Avoidant" }),
  ).toContainText("pulls back when it gets serious");
  await expect(report.locator(".scales__dot")).toHaveCount(8);
  await expect(report.locator(".board")).toContainText(
    "Lately Emma asks most of the questions.",
  );
  await expect(
    report.locator(".chart-card", { hasText: "What changed lately" }),
  ).toContainText(/Messages a week\s*46\s*→\s*19/);
  // The board shows the numbers, so the cards don't draw them again.
  await expect(report.locator(".report-grid .badge")).toHaveCount(0);
  await expect(report.locator(".coach")).toHaveCount(1);
  // Each message is quoted once in the whole reading.
  const ids = await report
    .locator("button.quote")
    .evaluateAll((quotes) => quotes.map((q) => q.textContent));
  expect(new Set(ids).size).toBe(ids.length);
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

test("the preview opens every chart and locks the AI's words @mobile", async ({
  page,
}, info) => {
  const calls = await stubCallable(page, "analyzeChatAi", previewAfter);
  await page.goto("/tools/ai-chat-analyzer/");
  await read(page, "Get my free AI preview");
  const report = page.locator("#ai-report .report");
  // What "watch" rests on still goes along.
  expect(calls[0].postDataJSON().data.notable).toContain("weekly");

  // Every chart, with the page's own numbers.
  for (const chart of [
    "Your story so far",
    "month by month",
    "You two",
    "Texting styles",
    "What changed lately",
  ]) {
    await expect(
      report.locator(".chart-card", { hasText: chart }),
    ).toBeVisible();
  }
  // The balance chart opens in the same steps; what is cut is in no other
  // place either.
  const board = report.locator(".board");
  await expect(board.locator(".board__row")).toHaveCount(5);
  await expect(board.locator(".board__bar--cut")).toHaveCount(3);
  await expect(board).toContainText("Asks questions");
  await expect(board).not.toContainText("Says sorry");
  await expect(board).not.toContainText("Laughs");
  await expect(report).not.toContainText("73%");
  await expect(report.locator(".scales__dot")).toHaveCount(8);

  // The first two moments open their messages, the next one says what
  // happened, the last two not even that.
  const story = report.locator(".chart-card", { hasText: "Your story so far" });
  await expect(story.getByRole("button")).toHaveCount(2);
  await expect(story.getByTestId("story-chat")).toHaveCount(1);
  await expect(story).toContainText("A missed dinner");
  await expect(story).not.toContainText("you could have texted");
  await expect(story.locator("ol > li")).toHaveCount(5);
  await expect(story).not.toContainText("The trip to Lisbon");
  await expect(story).not.toContainText("A question still open");

  // The answer is whole; its reasons, the quotes and the steps are Pro's.
  await expect(report.locator(".report-answer")).toContainText(
    "There are signs that Leo still cares",
  );
  await expect(report.getByText("Why: 2 points")).toBeVisible();
  await expect(report.locator(".report-why")).toHaveCount(0);
  await expect(report.locator(".report-steps")).toHaveCount(0);
  await expect(
    report.getByText("1 to try · 1 to ask the coach · 1 to watch"),
  ).toBeVisible();

  // After their own chat: the next one, never the sample's "Your turn".
  await expect(page.getByTestId("another-chat")).toBeVisible();
  await expect(page.locator("#sample-yours")).toHaveCount(0);

  // The first card of each kind is whole, with its quote.
  await expect(report.getByText("Messages a week fell from 46")).toBeVisible();
  await expect(report.getByText("asks for change rather than")).toBeVisible();
  await expect(report.locator(".quote")).toHaveCount(2);
  // The next ones say what they hold, the last dynamic nothing.
  await expect(report.getByText("A shared future")).toBeVisible();
  await expect(report.getByText("follow-through don’t always")).toBeVisible();
  await expect(report.getByText("Reply times are the clearest")).toHaveCount(0);
  await expect(report.locator(".report-card--locked .person-role")).toHaveText([
    "The connection-seeker",
    "The practical planner",
  ]);
  await expect(
    report.locator(".report-lockline", { hasText: "more moment" }),
  ).toHaveText(/2 more moments\s*·\s*2 messages quoted/);
  const pro = report.locator(".report-locked__pro li");
  await expect(pro).toHaveCount(5);
  if (shots) {
    await report.screenshot({
      path: path.join(shots, `${info.project.name}-preview.png`),
    });
  }

  // The way to Pro right after the first chart, counted with the group.
  await report.locator(".report-unlock a").click();
  const events = await gaEvents(page);
  expect(events.find((e) => e.name === "ai_report_viewed")?.params.arm).toBe(
    "named",
  );
  expect(
    events.find(
      (e) => e.name === "tool_cta_click" && e.params.cta_type === "subscribe",
    )?.params.arm,
  ).toBe("named");
});

const SPARSE = path.join(__dirname, "../fixtures/sparse-chat.txt");

/** A Pro reading of `chat`, answered by the function with `insights`. */
async function readAsPro(page, chat, insights) {
  await stubCallable(page, "getCheckoutSession", {
    mode: "subscription",
    payment_status: "paid",
    subscription: "sub_test123",
    customer_details: { email: "test@example.com" },
  });
  await stubCallable(page, "verifySubscription", activeSubscription());
  await stubCallable(page, "getAiAllowance", { remaining: 5, limit: 10 });
  await stubCallable(page, "analyzeChatAi", { ...fullAfter, insights });
  await page.goto(
    `/subscribe?session_id=cs_test_subscription&from=${encodeURIComponent("/tools/ai-chat-analyzer/")}`,
  );
  await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
  await page.locator("input.hidden-file-input").setInputFiles(chat);
  await page.getByRole("button", { name: "Get my AI report" }).click();
  await expect(page.locator("#ai-report .report-disclaimer")).toBeVisible();
  return page.locator("#ai-report .report");
}

/** Every label of the chart is inside its picture. */
async function expectLabelsInside(chart) {
  const cut = await chart.locator("svg.chart").evaluate((svg) => {
    const box = svg.getBoundingClientRect();
    return [...svg.querySelectorAll("text")]
      .map((text) => [text.textContent.trim(), text.getBoundingClientRect()])
      .filter(([, r]) => r.left < box.left - 0.5 || r.right > box.right + 0.5)
      .map(([label]) => label);
  });
  expect(cut).toEqual([]);
}

test("a few messages over four years: the story by the quarter, nothing cut off @mobile", async ({
  page,
}, info) => {
  const moment = (title, cite, date, tense = false) => ({
    title,
    cite,
    date,
    tense,
  });
  const report = await readAsPro(page, SPARSE, {
    ...fullAfter.insights,
    timeline: {
      periods: [
        { title: "Climbing buddies", from: "2022-01-15", to: "2022-07-02" },
        { title: "Two cities", from: "2022-11-12", to: "2024-04-13" },
        { title: "Close again", from: "2024-04-14", to: "2026-05-02" },
      ],
      moments: [
        moment("Tom moves away", "m9", "2022-06-19", true),
        moment("The visit at last", "m35", "2024-04-13"),
        moment("The Alps", "m52", "2025-07-18"),
      ],
    },
  });
  const story = report.locator(".chart-card", { hasText: "Your story so far" });
  await expect(story).toContainText("Messages a quarter");
  await expect(story).not.toContainText("Messages a week");
  await expect(story).toContainText("Two cities");
  await expect(story).toContainText("Apr 2024");
  await expectLabelsInside(story);
  await story.getByRole("button", { name: /The visit at last/ }).click();
  await expect(story.getByTestId("story-chat")).toContainText("arriving 15:40");
  // Nothing drawn from too few messages: only four in the last three months.
  await expect(report.getByText("What changed lately")).toHaveCount(0);
  // So the cards that speak of a number draw it, in the same unit, and
  // "watch" says it in one line.
  await expect(report.locator(".report-grid .badge")).toHaveCount(2);
  await expect(
    report.locator(".report-grid .badge", { hasText: "Messages a quarter" }),
  ).toHaveCount(1);
  await expect(
    report.locator(".report-grid .badge", { hasText: "Typical reply" }),
  ).toHaveCount(1);
  await expect(report.locator(".report-steps .badge-line")).toHaveCount(1);
  // They are the whole chat's: no then and now from four messages.
  for (const badge of await report.locator(".badge, .badge-line").all())
    await expect(badge).not.toContainText("→");
  await expect(report.getByText("You two", { exact: true })).toHaveCount(0);
  await expect(report.locator(".board")).toHaveCount(0);
  await expect(report.getByText("month by month")).toHaveCount(0);
  if (shots)
    await report.screenshot({
      path: path.join(shots, `${info.project.name}-sparse.png`),
    });
});

test("an answer from the functions before the charts still reads as a whole @mobile", async ({
  page,
}, info) => {
  // As the live functions answer until they are deployed after the site.
  const {
    answerShort: _short,
    timeline: _timeline,
    captions: _captions,
    ...old
  } = fullAfter.insights;
  const report = await readAsPro(page, SPARSE, {
    ...old,
    people: old.people.map(({ name, role, style }) => ({ name, role, style })),
  });
  // The whole answer opens it, without a short one.
  await expect(report.locator(".report-answer")).toHaveCount(1);
  await expect(report.locator(".report-answer__short")).toHaveCount(0);
  await expect(report.locator(".report-card").first()).toHaveClass(
    /report-answer/,
  );
  // The line is a chart of its own, not a story with nothing told in it.
  await expect(report.getByText("Your story so far")).toHaveCount(0);
  await expect(report.getByText("tap a moment")).toHaveCount(0);
  const line = report
    .locator(".chart-card", { hasText: "Messages a quarter" })
    .first();
  await expectLabelsInside(line);
  // No room left above it for chapters there aren't.
  const height = await line
    .locator("svg.chart")
    .evaluate((svg) => svg.getBoundingClientRect().height);
  expect(height).toBeLessThan(150);
  await expect(report.locator(".person-attachment")).toHaveCount(0);
  await expect(report).not.toContainText("undefined");
  if (shots)
    await report.screenshot({
      path: path.join(shots, `${info.project.name}-old-schema.png`),
    });
});

test("too quiet lately, but a long chat: the board stays, and the cards draw what it doesn't show", async ({
  page,
}) => {
  // The sample chat, then four months of silence and two messages.
  const chat = fs.readFileSync(CHAT, "utf8").trim();
  const report = await readAsPro(
    page,
    {
      name: "chat.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(
        `${chat}\n3/1/27, 12:00 - Emma: how are you these days?\n3/1/27, 12:20 - Leo: good! you?\n`,
      ),
    },
    fullAfter.insights,
  );
  await expect(report.locator(".board")).toBeVisible();
  await expect(report.getByText("What changed lately")).toHaveCount(0);
  await expect(
    report.locator(".report-grid .badge", { hasText: "Typical reply" }),
  ).not.toContainText("→");
  // The fall in messages is the one then and now that two messages can show.
  await expect(
    report.locator(".report-grid .badge", { hasText: "Messages a" }),
  ).toContainText(/\d+\s*→\s*1/);
});

test("switching to a saved reading without quotes does not crash the story", async ({
  page,
}) => {
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  // As kept from before previews opened their first moments.
  const old = structuredClone(previewAfter);
  for (const m of old.insights.timeline.moments) m.cite = "";
  await stubCallable(page, "analyzeChatAi", old);
  await page.goto("/tools/ai-chat-analyzer/");
  await read(page, "Get my free AI preview");

  await stubCallable(page, "getCheckoutSession", {
    mode: "subscription",
    payment_status: "paid",
    subscription: "sub_test123",
    customer_details: { email: "test@example.com" },
  });
  await stubCallable(page, "verifySubscription", activeSubscription());
  await stubCallable(page, "getAiAllowance", { remaining: 5, limit: 10 });
  await stubCallable(page, "analyzeChatAi", fullAfter);
  await page.goto(
    `/subscribe?session_id=cs_test_subscription&from=${encodeURIComponent("/tools/ai-chat-analyzer/")}`,
  );
  await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
  const report = page.locator("#ai-report");
  const readings = report.locator(".library-readings__item");
  await expect(readings).toHaveCount(2);
  await expect(report.getByTestId("story-chat")).toBeVisible();

  await readings.nth(1).click();
  await expect(report.getByTestId("story-chat")).toHaveCount(0);
  expect(errors.filter((e) => e.includes("messages"))).toEqual([]);
});
