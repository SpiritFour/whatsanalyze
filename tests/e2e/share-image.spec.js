const {
  EXAMPLE_CHAT,
  activeSubscription,
  expect,
  gaEvents,
  stubCallable,
  stubShareStore,
  test,
} = require("./fixtures");

/**
 * The Pro share picture (components/ai/AiShareImage.vue): an illustration
 * of the chat's cast, drawn in the cloud from the reading's roles and vibe,
 * captioned in the browser and shared with the link to the reading, which
 * carries the picture too.
 */

const item = (title) => ({ title, description: `About ${title}.` });
const insights = {
  answer: "",
  summary: "Person A and Person B plan trips.",
  vibe: "Travel buddies",
  people: [
    { name: "Person A", role: "planner", style: "Long messages" },
    { name: "Person B", role: "joker", style: "Short replies" },
  ],
  dynamics: [item("Quick replies")],
  topics: [item("Weekend plans")],
  highlights: ["Person B lost the passport"],
};

/** A plain portrait JPEG, as the image model sends one back. */
const illustration = (page) =>
  page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 1536;
    const ctx = canvas.getContext("2d");
    const sky = ctx.createLinearGradient(0, 0, 0, 1536);
    sky.addColorStop(0, "#7ec8e3");
    sky.addColorStop(1, "#f6d365");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1024, 1536);
    return canvas.toDataURL("image/jpeg", 0.7).split(",")[1];
  });

test("a subscriber makes a picture of the reading and shares it with the link", async ({
  page,
  otherPerson,
}) => {
  const docs = await stubShareStore(page.context());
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
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByRole("button", { name: "Get my AI report" }).click();

  const card = page.getByRole("region", {
    name: "Turn this chat into a picture",
  });
  await expect(card).toBeVisible();

  const calls = await stubCallable(page, "createShareImage", {
    image: await illustration(page),
    mediaType: "image/jpeg",
    remaining: 2,
    limit: 3,
  });
  await card.getByRole("button", { name: "Create the picture" }).click();
  const picture = card.getByRole("img", {
    name: "An illustration of the chat: Travel buddies",
  });
  await expect(picture).toBeVisible();
  await expect(card.getByText("2 of 3 pictures left today")).toBeVisible();

  // Only placeholders and roles went to the cloud, never a name or the chat.
  expect(calls).toHaveLength(1);
  const sent = calls[0].postDataJSON().data;
  expect(sent.card).toEqual({
    vibe: "Travel buddies",
    people: [
      { alias: "Person A", role: "planner" },
      { alias: "Person B", role: "joker" },
    ],
    topics: ["Weekend plans"],
    highlight: "Person B lost the passport",
  });
  expect(JSON.stringify(sent.card)).not.toMatch(/Jane|John/);

  // No share sheet with files here: a download, and the link copied.
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    card
      .getByRole("button", { name: "Download the picture and copy the link" })
      .click(),
  ]);
  expect(download.suggestedFilename()).toBe("whatsanalyze-chat.jpg");
  expect(docs.size).toBe(1);
  expect(JSON.stringify([...docs.values()])).not.toContain("Travel buddies");

  const events = (await gaEvents(page)).filter((e) =>
    e.name.startsWith("ai_image_"),
  );
  expect(events.map((e) => e.name)).toEqual([
    "ai_image_created",
    "ai_image_shared",
  ]);

  // The share link made below the picture carries it as well.
  await page
    .getByRole("button", { name: /Create link and (copy|share)/ })
    .click();
  const link = (
    await page.locator(".wa-scope .break-words").textContent()
  ).trim();
  await stubShareStore(otherPerson.context(), docs);
  await otherPerson.goto(link);
  await expect(
    otherPerson.getByRole("img", {
      name: "An illustration of the chat: Travel buddies",
    }),
  ).toBeVisible();
});
