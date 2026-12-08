const {
  EXAMPLE_CHAT,
  expect,
  gaEvents,
  passCoachGate,
  stubCallable,
  test,
} = require("./fixtures");

/**
 * "Ask your chat" after a free preview: suggested questions, the on-device
 * search, cited answers whose chips open the chat, what was read and sent,
 * and the nudge after the last free question. Every callable is stubbed;
 * the chats are made up.
 */

const item = (title) => ({ title, description: `${title} in detail` });
const PREVIEW = {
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
};

async function preview(page, file = EXAMPLE_CHAT) {
  await stubCallable(page, "analyzeChatAi", PREVIEW);
  await page.goto("/tools/ai-chat-analyzer/");
  await page.locator("input.hidden-file-input").setInputFiles(file);
  await page.getByRole("button", { name: "Get my free AI preview" }).click();
  const coach = page.locator("#ai-report .coach");
  await expect(coach).toBeVisible();
  return coach;
}

const events = async (page, name) =>
  (await gaEvents(page)).filter((e) => e.name === name).map((e) => e.params);

/**
 * A chat far bigger than a free question's budget: two people, two years
 * of small talk, and one conversation about booking Lisbon, long ago.
 */
function bigChat() {
  const pad = (n) => String(n).padStart(2, "0");
  const lines = [];
  const at = (d) =>
    `${d.getMonth() + 1}/${d.getDate()}/${String(d.getFullYear()).slice(2)}, ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const filler =
    "talked about the usual things today, work was long and the weather was grey again";
  for (let day = 0; day < 700; day++) {
    const d = new Date(2024, 0, 1, 18, 0);
    d.setDate(d.getDate() + day);
    if (day === 200) {
      lines.push(`${at(d)} - Mia Berg: Lisbon in July?? flights are 89€`);
      d.setMinutes(5);
      lines.push(`${at(d)} - Noah Fisher: yes!! book the Lisbon flights`);
      d.setMinutes(9);
      lines.push(`${at(d)} - Mia Berg: booked, you owe me 104€`);
      continue;
    }
    for (let k = 0; k < 3; k++) {
      d.setMinutes(k * 7);
      const who = k % 2 ? "Noah Fisher" : "Mia Berg";
      lines.push(`${at(d)} - ${who}: day ${day}, ${filler} (${k})`);
    }
  }
  return {
    name: "WhatsApp Chat with Noah Fisher.txt",
    mimeType: "text/plain",
    buffer: Buffer.from(lines.join("\n")),
  };
}

test("suggests what to ask, and asks it @mobile @ios", async ({ page }) => {
  const coach = await preview(page);
  await expect(coach.locator(".coach__title")).toHaveText("Ask your chat");
  const suggestions = coach.locator(".coach__suggest");
  // Three general ones (the reading had no preset), one from its topics.
  await expect(suggestions).toHaveCount(4);
  await expect(suggestions.last()).toHaveText(
    "What did we say about “Weekend plans”?",
  );

  await passCoachGate(coach);
  const calls = await stubCallable(page, "coachChatAi", {
    reply: "Mostly trips [m3].",
    remaining: 2,
    limit: 3,
    free: true,
  });
  await suggestions.first().click();
  await expect(coach.locator(".coach__bubble--me")).toHaveText(
    "What do we talk about most?",
  );
  await expect(coach).toContainText("Mostly trips");
  expect(calls).toHaveLength(1);
  // Asked, so no longer offered.
  await expect(suggestions).toHaveCount(3);
  expect(await events(page, "ai_coach_suggestion_click")).toEqual([
    expect.objectContaining({ ai_mode: "cloud", suggestion: "none_1" }),
  ]);
});

test("follows the question the reading answered", async ({ page }) => {
  await stubCallable(page, "analyzeChatAi", PREVIEW);
  await page.goto("/tools/ai-chat-analyzer/?ask=effort");
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByRole("button", { name: "Get my free AI preview" }).click();
  const suggestions = page.locator("#ai-report .coach__suggest");
  await expect(suggestions.first()).toHaveText(
    "Who suggests plans more often?",
  );
  await expect(suggestions).toHaveCount(4);
});

test("a cited answer: chips with names and dates that open the chat there @mobile @ios", async ({
  page,
}) => {
  const coach = await preview(page);
  await passCoachGate(coach);
  await stubCallable(page, "coachChatAi", {
    reply: "You suggested Thalkirchen [m5], and Person A agreed [m6][m99999].",
    remaining: 2,
    limit: 3,
    free: true,
  });
  await coach.locator(".coach__input").fill("Where did we meet?");
  await coach.getByRole("button", { name: "Send" }).click();

  const chips = coach.locator(".coach__cite");
  await expect(chips).toHaveCount(2);
  // Who wrote it and when, by real name: "Jane · Sep 15, 2019".
  await expect(chips.first()).toHaveText(
    /^(Jane|John) · \w{3} \d{1,2}, 20\d\d$/,
  );
  await expect(coach.locator(".coach__bubble").last()).not.toContainText("[m");

  // The chat at that message.
  await chips.first().click();
  const view = page.locator(".coach__chat");
  await expect(view).toBeVisible();
  const focused = await view
    .locator(".chat-preview")
    .evaluate(
      (host) =>
        host.shadowRoot.querySelector(".cv-msg.cv-focus")?.textContent ?? "",
    );
  expect(focused.length).toBeGreaterThan(0);
  await view.getByRole("button", { name: "Close" }).click();
  await expect(view).toBeHidden();

  // The chat fits a free question whole: all of it is read.
  await expect(coach.locator(".coach__read")).toContainText(
    /Read [\d,]+ messages from \d+ conversations/,
  );
  await coach.getByRole("button", { name: "see what was sent" }).click();
  await expect(coach.locator(".coach__sent")).toContainText("went to OpenAI");
  await expect(coach.locator(".coach__sent")).toContainText(
    "renaming can miss nicknames",
  );
  await expect(coach.locator(".coach__sent pre").first()).toHaveText(
    "Where did we meet?",
  );

  expect(await events(page, "ai_coach_citation_open")).toHaveLength(1);
  expect(await events(page, "ai_coach_answer")).toEqual([
    expect.objectContaining({
      ai_mode: "cloud",
      outcome: "answer",
      question_scope: "whole",
      messages_cited: "2-3",
      citations_dropped: "1",
    }),
  ]);
  // Nothing of the answer or the question goes to analytics.
  expect(JSON.stringify(await gaEvents(page))).not.toContain("Thalkirchen");
});

test("a specific question in a big chat gets the conversation it is about", async ({
  page,
}) => {
  const coach = await preview(page, bigChat());
  await passCoachGate(coach, "Mia Berg");
  const calls = await stubCallable(page, "coachChatAi", {
    reply: "In July [m1].",
    remaining: 2,
    limit: 3,
    free: true,
  });
  await coach.locator(".coach__input").fill("When did we book Lisbon?");
  await coach.getByRole("button", { name: "Send" }).click();
  await expect(coach).toContainText("In July");

  const sent = JSON.parse(calls[0].postData()).data;
  // The sample alone is far from the Lisbon talk; the search found it…
  expect(sent.excerpts).toContain("booked, you owe me 104€");
  expect(sent.excerpts).toMatch(/^\[m\d+\] 2024-07-19 18:0\d Person [AB]: /m);
  // …within one free question's budget, with the counted facts.
  expect(
    sent.digest.transcript.length + sent.excerpts.length,
  ).toBeLessThanOrEqual(100_000);
  expect(sent.facts).toMatch(/text messages from 2024-01-01/);
  expect(sent.excerpts).not.toMatch(/Mia|Noah/);
  const [answer] = await events(page, "ai_coach_answer");
  expect(answer.question_scope).toBe("specific");

  // A question about the whole chat keeps the sample and adds nothing.
  const later = await stubCallable(page, "coachChatAi", {
    reply: "You both do.",
    remaining: 1,
    limit: 3,
    free: true,
  });
  await coach.locator(".coach__input").fill("Who tries harder?");
  await coach.getByRole("button", { name: "Send" }).click();
  await expect(coach).toContainText("You both do.");
  const second = JSON.parse(later[0].postData()).data;
  // (The callable SDK sends an omitted field as null.)
  expect(second.excerpts ?? null).toBeNull();
  // The sample is the same as before, so the cloud's cache applies.
  expect(second.digest.transcript).toBe(sent.digest.transcript);
});

test("after the last free question the AI nudges to Pro", async ({ page }) => {
  const coach = await preview(page);
  await passCoachGate(coach);
  await stubCallable(page, "coachChatAi", {
    reply: "Ask about the passport.",
    remaining: 0,
    limit: 3,
    free: true,
  });
  await coach.locator(".coach__input").fill("What should I bring up?");
  await coach.getByRole("button", { name: "Send" }).click();
  const nudge = coach.locator(".coach__nudge");
  await expect(nudge).toContainText("today's last free question");
  await expect(coach.locator(".coach__suggest")).toHaveCount(0);
  const cta = nudge.getByRole("link", { name: "Keep asking with Pro" });
  await expect(cta).toHaveAttribute("href", /\/subscribe\/?\?from=/);
  await cta.click();
  await expect(page).toHaveURL(/\/subscribe/);
  expect(await events(page, "pricing_cta_click")).toEqual([
    expect.objectContaining({ source: "coach" }),
  ]);
});
