/**
 * "What we know so far" (components/library/LibraryHubChat.vue): what a
 * reading found is kept with the saved chat, shown in the hub with its
 * source, and sent along with the next cloud request, anonymized. A fact
 * removed there is not sent again. Every callable is stubbed; the chat is
 * made up (John Doe is "Person A", Jane Doe "Person B").
 */
const {
  EXAMPLE_CHAT,
  activeSubscription,
  expect,
  passCoachGate,
  stubCallable,
  stubCallableFailure,
  test,
} = require("./fixtures");

const reading = (dynamic, highlight) => ({
  insights: {
    answer: "",
    summary: "Person A and Person B plan trips.",
    vibe: "Travel buddies",
    people: [
      { name: "Person A", role: "planner", style: "Long messages" },
      { name: "Person B", role: "joker", style: "Short replies" },
    ],
    dynamics: [{ title: "Plans", description: dynamic }],
    topics: [{ title: "Weekend plans", description: "Every Friday." }],
    highlights: [highlight],
  },
  remaining: 4,
  limit: 10,
});

const sent = (calls) => calls.at(-1).postDataJSON().data;
const known = (page) => page.getByTestId("hub-known");
const CONSENT = "What earlier readings of this chat found is sent along";

test("a reading's findings are kept, shown in the hub, and sent with the next request unless removed", async ({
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
  // No picture: this is about the reading.
  await stubCallableFailure(page, "createShareImage", "image_failed");
  const first = await stubCallable(
    page,
    "analyzeChatAi",
    reading(
      "Person A suggests most of the plans.",
      "Person B lost the passport in Lisbon.",
    ),
  );
  await page.goto(
    `/subscribe?session_id=cs_test_subscription&from=${encodeURIComponent("/tools/ai-chat-analyzer/")}`,
  );
  await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);

  // A first reading has nothing to build on, and says nothing about it.
  await expect(page.locator("#ai-cloud")).toContainText(
    "replaced before sending",
  );
  await expect(page.locator("#ai-cloud")).not.toContainText(CONSENT);
  await page.getByRole("button", { name: "Get my AI report" }).click();
  await expect(page.locator("#ai-report")).toContainText("Travel buddies");
  expect(sent(first).ask?.known).toBeUndefined();
  await expect(page.getByTestId("reading-built-on")).toHaveCount(0);

  // In the hub: what it found, with real names and where it comes from.
  await page.goto("/chats/");
  await page.getByTestId("hub-chat-card").click();
  const facts = known(page).locator(".hub-chat__fact");
  await expect(known(page)).toContainText("What we know so far");
  await expect(facts).toHaveCount(2);
  await expect(facts.first()).toContainText(
    "John Doe suggests most of the plans.",
  );
  await expect(facts.first()).toContainText("From the reading on");
  await expect(facts.last()).toContainText(
    "Jane Doe lost the passport in Lisbon.",
  );

  // Manage: correct one, remove the other.
  await known(page).getByRole("button", { name: "Manage" }).click();
  const input = facts.first().getByLabel("Correct this finding");
  await input.fill("John Doe plans every trip.");
  await input.blur();
  await facts.last().getByRole("button", { name: "Remove" }).click();
  await expect(facts).toHaveCount(1);
  await known(page).getByRole("button", { name: "Done" }).click();
  await expect(facts).toHaveText(/John Doe plans every trip\./);

  // Still so after a reload: it is kept with the chat.
  await page.reload();
  await expect(facts).toHaveCount(1);
  await expect(known(page)).not.toContainText("passport");

  // The next reading: told before it is sent, and it carries the kept fact
  // in placeholders, without the removed one.
  const second = await stubCallable(
    page,
    "analyzeChatAi",
    reading(
      "Person B now writes first most mornings.",
      "Person A booked the flights to Oslo.",
    ),
  );
  await page.getByTestId("hub-chat").getByLabel("Your question").fill("Who?");
  await page
    .getByTestId("hub-chat")
    .getByRole("button", { name: "Ask", exact: true })
    .click();
  await page.waitForURL((url) => url.pathname.includes("/ai-chat-analyzer"));
  await expect(page.locator("#ai-cloud")).toContainText(CONSENT);
  await expect(page.locator(".sent-preview pre")).toContainText(
    "Person A plans every trip.",
  );
  await page.getByRole("button", { name: "Get my AI report" }).click();
  await expect(page.locator("#ai-report")).toContainText("Travel buddies");
  expect(second).toHaveLength(1);
  expect(sent(second).ask.known).toEqual(["Person A plans every trip."]);
  expect(JSON.stringify(sent(second))).not.toMatch(/passport|John Doe/);

  // The reading says what it built on.
  const builtOn = page.getByTestId("reading-built-on");
  await expect(builtOn).toContainText(
    "Built on 1 finding from earlier readings",
  );
  await builtOn.locator("summary").click();
  await expect(builtOn).toContainText("John Doe plans every trip.");

  // A question to the coach carries what is known now, this reading's too,
  // and still not the removed fact.
  const coach = page.locator("#ai-report .coach");
  await expect(coach).toContainText(CONSENT);
  await passCoachGate(coach);
  const asked = await stubCallable(page, "coachChatAi", {
    reply: "Mostly John Doe.",
    remaining: 3,
    limit: 10,
  });
  await coach.locator(".coach__suggest").first().click();
  await expect(coach).toContainText("Mostly");
  expect(sent(asked).known).toEqual(
    expect.arrayContaining([
      "Person A plans every trip.",
      "Person B now writes first most mornings.",
      "Person A booked the flights to Oslo.",
    ]),
  );
  expect(JSON.stringify(sent(asked).known)).not.toMatch(/passport|Doe/);

  // And the hub lists the new findings, the removed one still gone.
  await page.goto("/chats/");
  await page.getByTestId("hub-chat-card").click();
  await expect(facts).toHaveCount(3);
  await expect(known(page)).not.toContainText("passport");
});
