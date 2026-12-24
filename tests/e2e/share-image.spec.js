const {
  EXAMPLE_CHAT,
  activeSubscription,
  expect,
  gaEvents,
  stubCallable,
  stubCallableFailure,
  stubShareStore,
  stubStreamingCallable,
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

/**
 * A worst case of what the image model can send back: bigger than asked
 * for, and full of noise, which JPEG can hardly compress.
 */
const illustration = (page) =>
  page.evaluate(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 2048;
    canvas.height = 3072;
    const ctx = canvas.getContext("2d");
    const noise = ctx.createImageData(2048, 3072);
    for (let i = 0; i < noise.data.length; i += 4) {
      noise.data[i] = Math.random() * 255;
      noise.data[i + 1] = Math.random() * 255;
      noise.data[i + 2] = Math.random() * 255;
      noise.data[i + 3] = 255;
    }
    ctx.putImageData(noise, 0, 0);
    return canvas.toDataURL("image/jpeg", 0.95).split(",")[1];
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

  // Streamed: a rough version first, then the finished picture.
  const image = await illustration(page);
  const calls = await stubStreamingCallable(
    page,
    "createShareImage",
    {
      image,
      mediaType: "image/jpeg",
      caption: "Twelve plans, zero trips, one lost passport.",
      style: "explainer",
      remaining: 2,
      limit: 3,
    },
    [{ partial: image.slice(0, 2000), index: 0 }],
  );
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByRole("button", { name: "Get my AI report" }).click();

  // Drawn as soon as the reading is there: no tap, no scrolling.
  await expect.poll(() => calls.length).toBe(1);
  const card = page.getByRole("region", { name: "Pass this reading on" });
  await card.scrollIntoViewIfNeeded();
  // The card is the reading's cover, on top; down here it is the link as it
  // arrives, a sent bubble with the picture as its preview (decorative).
  const picture = page.locator("#ai-report .cover").getByRole("img", {
    name: "An illustration of the chat: Travel buddies",
  });
  await expect(picture).toBeAttached();
  await expect(card.getByRole("img")).toHaveCount(0);
  await expect(card.locator(".share__bubble img")).toBeVisible();
  await expect(card.locator(".share__bubble")).toContainText("Travel buddies");
  // Before anyone shares, the card says who draws it and that, once shared,
  // the card is the link's public preview for 30 days.
  await expect(
    card.getByText(
      /Anyone with the link sees the picture and its line for 30 days/,
    ),
  ).toBeVisible();
  // What the link shows: the picture and where it's from.
  await expect(card.getByText("Our chat, according to AI")).toBeVisible();
  await expect(card.getByRole("button", { name: /another style/ })).toHaveCount(
    0,
  );

  // Whatever the model sent, the picture is the same size and light enough
  // to ride inside the share link.
  const { width, height, bytes } = await picture.evaluate(async (img) => {
    const blob = await (await fetch(img.src)).blob();
    return {
      width: img.naturalWidth,
      height: img.naturalHeight,
      bytes: blob.size,
    };
  });
  expect([width, height]).toEqual([1080, 1620]);
  expect(bytes).toBeLessThanOrEqual(350_000);

  // Only placeholders and roles went to the cloud, never a name or the chat.
  expect(calls).toHaveLength(1);
  const sent = calls[0].postDataJSON().data;
  expect(sent.language).toBe("en");
  // The first picture of a reading: the first style.
  expect(sent.variant).toBe(0);
  expect(sent.card).toEqual({
    vibe: "Travel buddies",
    summary: "Person A and Person B plan trips.",
    people: [
      { alias: "Person A", role: "planner" },
      { alias: "Person B", role: "joker" },
    ],
    topics: ["Weekend plans"],
    highlight: "Person B lost the passport",
  });
  expect(JSON.stringify(sent.card)).not.toMatch(/Jane|John/);

  // One button on every device: the link, with the card as its preview.
  // Desktop Chrome has no share sheet here, so it copies.
  // Made public for the link's preview: the card and where the page sends
  // people, never the reading.
  const published = await stubCallable(page, "publishSharePicture", {
    id: "AAAAAAAAAAAAAAAAAAAAAA",
  });
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await card.getByRole("button", { name: "Copy link" }).click();
  await expect(
    card.getByText(
      "Link copied. Paste it in a chat and the card shows as its preview.",
    ),
  ).toBeVisible();
  // Uploaded only after the tap.
  expect(published).toHaveLength(1);
  const sentPicture = published[0].postDataJSON().data;
  expect(sentPicture.title).toBe("Travel buddies");
  expect(sentPicture.caption).toBe(
    "Twelve plans, zero trips, one lost passport.",
  );
  // The preview says what the link is, then the funny line.
  expect(sentPicture.description).toBe(
    "An AI read our chat: who's who, how we talk and what about. Tap for the full analysis. Twelve plans, zero trips, one lost passport.",
  );
  expect(sentPicture.target).toMatch(/\/s\/?$/);
  // The JPEG itself, base64, without the data URL's prefix.
  expect(sentPicture.image.startsWith("/9j/")).toBe(true);
  // A smaller copy for the preview: WhatsApp skips big preview images.
  expect((sentPicture.image.length * 3) / 4).toBeLessThanOrEqual(150_000);
  const previewSize = await page.evaluate(async (b64) => {
    const img = new Image();
    img.src = `data:image/jpeg;base64,${b64}`;
    await img.decode();
    return [img.naturalWidth, img.naturalHeight];
  }, sentPicture.image);
  expect(previewSize).toEqual([720, 1080]);
  expect(JSON.stringify(sentPicture)).not.toMatch(/Jane|John|Person A/);
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toMatch(
    /^https:\/\/whatsanalyze-share-dev\.web\.app\/p\/[A-Za-z0-9_-]{22}#[A-Za-z0-9_-]{80}$/,
  );
  // The card's id is made in the browser, so the link is known before the
  // tap (iOS opens a share sheet only straight from it).
  expect(copied).toContain(`/p/${sentPicture.id}#`);
  await expect.poll(() => docs.size).toBe(1);
  expect(JSON.stringify([...docs.values()])).not.toContain("Travel buddies");

  const events = (await gaEvents(page)).filter((e) =>
    e.name.startsWith("ai_image_"),
  );
  expect(events[0].params).toMatchObject({ trigger: "auto", people: 2 });
  expect(events.map((e) => e.name)).toEqual([
    "ai_image_created",
    "ai_image_shared",
  ]);
  expect(events[1].params).toMatchObject({ method: "clipboard" });

  // The other person opens the reading the link leads to, card included.
  await stubShareStore(otherPerson.context(), docs);
  await otherPerson.goto(`/s#${copied.split("#")[1]}`);
  await expect(
    otherPerson.getByRole("img", {
      name: "An illustration of the chat: Travel buddies",
    }),
  ).toBeVisible();
  // There the whole card, title and funny line included: no cover crop.
  await expect(otherPerson.locator(".cover")).toHaveCount(0);
});

test("the picture card is still there after a reload", async ({ page }) => {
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
  // The card is drawn straight away; here the drawing never finishes.
  await stubCallableFailure(page, "createShareImage", "image_failed", {
    status: 503,
    code: "UNAVAILABLE",
  });
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByRole("button", { name: "Get my AI report" }).click();
  const card = page.getByRole("region", { name: "Pass this reading on" });
  await expect(card).toBeAttached();
  // The cover says so, with "Try again"; the link still works.
  const cover = page.locator("#ai-report .cover");
  await expect(cover.getByText("The picture couldn't be drawn.")).toBeVisible();
  await expect(cover.getByRole("button", { name: "Try again" })).toBeVisible();
  await expect(card.getByRole("button", { name: "Copy link" })).toBeEnabled();

  // Reloaded before any card was made: the reading comes back from
  // where it was kept, and so does the block to share it.
  await page.reload();
  await expect(card).toBeAttached();
});

test("a picture once made is kept with the reading, not drawn again", async ({
  page,
}) => {
  await stubShareStore(page.context());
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
  const calls = await stubStreamingCallable(page, "createShareImage", {
    image: await illustration(page),
    mediaType: "image/jpeg",
    caption: "Twelve plans, zero trips, one lost passport.",
    style: "explainer",
    remaining: 2,
    limit: 3,
  });
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByRole("button", { name: "Get my AI report" }).click();
  const card = page.getByRole("region", { name: "Pass this reading on" });
  await card.scrollIntoViewIfNeeded();
  // The card is the reading's cover, on top; down here it is the link as it
  // arrives, a sent bubble with the picture as its preview (decorative).
  const picture = page.locator("#ai-report .cover").getByRole("img", {
    name: "An illustration of the chat: Travel buddies",
  });
  await expect(picture).toBeAttached();
  await expect(card.getByRole("img")).toHaveCount(0);
  await expect(card.locator(".share__bubble img")).toBeVisible();
  await expect(card.locator(".share__bubble")).toContainText("Travel buddies");

  await page.reload();
  await expect(picture).toBeAttached();
  expect(calls).toHaveLength(1);

  // The chat's row in "Your chats" shows its card.
  await page.goto("/");
  await expect(page.locator(".library-chats li img")).toHaveAttribute(
    "src",
    /^data:image\/jpeg;base64,/,
  );
});
