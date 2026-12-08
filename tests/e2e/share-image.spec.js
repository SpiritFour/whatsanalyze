const {
  EXAMPLE_CHAT,
  activeSubscription,
  expect,
  gaEvents,
  stubCallable,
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

  // Drawn as soon as the card comes into view, without a tap.
  const card = page.getByRole("region", {
    name: "Turn this chat into a picture",
  });
  await card.scrollIntoViewIfNeeded();
  const picture = card.getByRole("img", {
    name: "An illustration of the chat: Travel buddies",
  });
  await expect(picture).toBeVisible();
  await expect(card.getByText("2 of 3 pictures left today")).toBeVisible();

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

  // No share sheet with files here: a download, and the link copied.
  // Made public for the link's preview: the finished picture and where the
  // page sends people, never the reading.
  const published = await stubCallable(page, "publishSharePicture", {
    id: "AAAAAAAAAAAAAAAAAAAAAA",
  });
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    card
      .getByRole("button", { name: "Download the picture and copy the link" })
      .click(),
  ]);
  expect(download.suggestedFilename()).toBe("whatsanalyze-chat-explainer.jpg");
  // Uploaded only after the tap, alongside the download.
  await expect.poll(() => published.length).toBe(1);
  const sentPicture = published[0].postDataJSON().data;
  expect(sentPicture.title).toBe("Travel buddies");
  expect(sentPicture.caption).toBe(
    "Twelve plans, zero trips, one lost passport.",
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
  await expect(card.getByText(/link to the reading is copied/)).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toMatch(
    /https:\/\/us-central1-whatsanalyze-wrapped\.cloudfunctions\.net\/sharePicture\/p\/[A-Za-z0-9_-]{22}#[A-Za-z0-9_-]{80}$/,
  );
  // The picture's id is made in the browser, so the link is known before
  // the tap (iOS opens a share sheet only straight from it).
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
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByRole("button", { name: "Get my AI report" }).click();
  const card = page.getByRole("region", {
    name: "Turn this chat into a picture",
  });
  await expect(card).toBeAttached();

  // Reloaded before any picture was made: the reading comes back from
  // where it was kept, and so does the card to make one.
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
  const card = page.getByRole("region", {
    name: "Turn this chat into a picture",
  });
  await card.scrollIntoViewIfNeeded();
  const picture = card.getByRole("img", {
    name: "An illustration of the chat: Travel buddies",
  });
  await expect(picture).toBeVisible();

  await page.reload();
  await card.scrollIntoViewIfNeeded();
  await expect(picture).toBeVisible();
  expect(calls).toHaveLength(1);
});
