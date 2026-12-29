/**
 * One analyzer: the landing pages show what the AI makes of a chat before
 * there is one (components/ai/AiExamples.vue), and the results have the
 * statistics and the AI side by side in two tabs (components/charts/
 * Results.vue).
 */
const {
  EXAMPLE_CHAT,
  analyzeChat,
  expect,
  gaEvents,
  stubCallable,
  test,
} = require("./fixtures");

const PREVIEW = {
  insights: {
    answer: "Both of you, in turns.",
    summary: "Two friends planning trips.",
    vibe: "Travel buddies",
    people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
    dynamics: [{ title: "Quick replies", description: "In minutes" }],
    topics: [],
    highlights: [],
  },
  locked: { people: 1, dynamics: 2, topics: 3, highlights: 2 },
};

/** Uploads through the flow an example's button opened. */
const uploadInFlow = async (page) => {
  const flow = page.getByTestId("upload-flow");
  await flow.getByTestId("upload-flow-skip").click();
  const [chooser] = await Promise.all([
    page.waitForEvent("filechooser"),
    flow.getByTestId("upload-flow-select").click(),
  ]);
  await chooser.setFiles(EXAMPLE_CHAT);
};

for (const route of ["/", "/tools/ai-chat-analyzer/"]) {
  test(`${route} shows AI examples to explore @mobile`, async ({ page }) => {
    const aiCalls = await stubCallable(page, "analyzeChatAi", {});
    await page.goto(route);
    const example = page.getByTestId("ai-example");
    await page.locator("#ai-examples").scrollIntoViewIfNeeded();
    await expect(example.locator(".vibe-pill")).toBeVisible();
    await expect(example).toContainText("Emma asks");
    await expect(example.locator("svg.chart").first()).toBeVisible();
    const cut = await example.boundingBox();

    // Another question: another answer, on top, in the same place.
    const answer = example.locator(".report-answer");
    await expect(answer).toContainText("the chat shows real feeling from Leo");
    await page.getByTestId("ai-example-better").click();
    await expect(answer).toContainText("Say so the moment a plan wobbles");
    const top =
      (await answer.boundingBox()).y - (await example.boundingBox()).y;
    expect(top).toBeLessThan(150);
    expect((await example.boundingBox()).height).toBeCloseTo(cut.height, 0);

    await page.getByTestId("ai-example-open").click();
    await expect(example).toContainText("you could have texted");
    // Asking on, answered in advance.
    const ask = page.getByTestId("ai-example-ask");
    await ask
      .getByRole("button", { name: "Why do our plans keep falling through?" })
      .click();
    await expect(ask).toContainText("work keeps winning");
    expect((await example.boundingBox()).height).toBeGreaterThan(cut.height);

    const { scroll, client } = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    expect(scroll).toBeLessThanOrEqual(client);
    expect(aiCalls).toHaveLength(0);
    const clicks = (await gaEvents(page)).filter(
      ({ name, params }) =>
        name === "tool_cta_click" && params.tool_name === "ai_examples",
    );
    expect(clicks.map(({ params }) => [params.cta_type, params.from])).toEqual([
      ["example", "better"],
      ["example_open", "better"],
      ["example", "ask_plans"],
    ]);
  });
}

test("on a phone the questions are a carousel: a swipe picks the next one @mobile @phone-only", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("#ai-examples").scrollIntoViewIfNeeded();
  const example = page.getByTestId("ai-example");
  await expect(example.locator(".vibe-pill")).toBeVisible();
  const chips = page.locator(".ai-examples__chips");
  const dots = page.locator(".ai-examples__dots span");
  await expect(dots).toHaveCount(6);
  await expect(dots.nth(0)).toHaveClass(/on/);

  await chips.evaluate((el) => el.scrollBy({ left: el.clientWidth * 0.8 }));
  await expect(page.getByTestId("ai-example-effort")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(dots.nth(1)).toHaveClass(/on/);
  await expect(example).toContainText("Who puts more effort into this chat?");

  // The last one can be reached too.
  await chips.evaluate((el) => el.scrollTo({ left: el.scrollWidth }));
  await expect(page.getByTestId("ai-example-gift")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(dots.nth(5)).toHaveClass(/on/);
});

test("the home page has the sample's statistics in the other tab @mobile @ios", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("#ai-examples").scrollIntoViewIfNeeded();
  await expect(page.locator("#ai-examples .vibe-pill")).toBeVisible();
  await expect(page.getByTestId("sample-tab-ai")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  const before = (await page.getByTestId("ai-example").boundingBox()).height;
  await page.getByTestId("sample-tab-ai").press("ArrowLeft");
  await expect(page.getByTestId("sample-tab-statistics")).toBeFocused();

  const charts = page.getByTestId("sample-charts");
  await expect(charts).toHaveAttribute("aria-busy", "false");
  await expect(charts).toContainText("Emma");
  expect((await charts.boundingBox()).height).toBeCloseTo(before, 0);
  await page.getByTestId("sample-charts-open").click();
  await expect(charts.locator("#wordcloud canvas").first()).toBeVisible();
  // To look at: nothing to download, and no tabs inside the tab.
  await expect(charts.getByRole("button")).toHaveCount(0);
  await expect(charts.getByRole("tab")).toHaveCount(0);
  const { scroll, client } = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  expect(scroll).toBeLessThanOrEqual(client);

  // Their own chat from here: its statistics.
  await page.getByTestId("sample-charts-own").click();
  await uploadInFlow(page);
  await expect(page.getByTestId("results-tab-statistics")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  const events = await gaEvents(page);
  expect(events.some(({ name }) => name === "tool_sample_loaded")).toBe(false);
  expect(
    events
      .filter(({ params }) => params.tool_name === "ai_examples")
      .map(({ params }) => [params.cta_type, params.from]),
  ).toEqual([
    ["tab_statistics", undefined],
    ["example_open", "statistics"],
    ["own_chat", "statistics"],
  ]);
});

for (const route of ["/", "/tools/ai-chat-analyzer/"]) {
  test(`${route} says how the AI works without the chat @mobile`, async ({
    page,
  }) => {
    await page.goto(route);
    const how = page.getByTestId("ai-how");
    await how.scrollIntoViewIfNeeded();
    await expect(
      how.getByRole("heading", {
        name: "AI insights without handing over your chat",
      }),
    ).toBeVisible();
    await expect(how).toContainText("Anonymized on your device");
  });
}

/**
 * The film below the upload box is a test (utils/ai/filmTest.js): half of the
 * visitors get it, half don't.
 */
const inFilmGroup = (page, arm) =>
  page.addInitScript((arm) => {
    localStorage.setItem(
      "whatsanalyze_ai_film_test",
      JSON.stringify({ test: "ai_film_1", arm }),
    );
  }, arm);

const sentParams = async (page, event, names) =>
  (await gaEvents(page))
    .filter(({ name }) => name === event)
    .map(({ params }) => names.map((name) => params[name]));

test("half of the visitors see the film, in English only @mobile", async ({
  page,
}) => {
  const steps = () =>
    sentParams(page, "tool_video", ["tool_name", "step", "arm"]);
  await inFilmGroup(page, "film");
  await page.goto("/tools/ai-chat-analyzer/");
  const film = page.locator("#ai-video");
  const video = film.locator("video");
  // Nothing of the film loads before someone presses play.
  await expect(video).toHaveAttribute("preload", "none");
  await expect(film.locator("figcaption")).toContainText("AI-generated video");
  for (const [name, type] of [
    ["src", "video/mp4"],
    ["poster", "image/webp"],
  ]) {
    const file = await page.request.head(await video.getAttribute(name));
    expect(file.headers()["content-type"]).toBe(type);
  }
  expect(await steps()).toEqual([]);

  await video.scrollIntoViewIfNeeded();
  await expect.poll(steps).toEqual([["ai", "view", "film"]]);
  // Playing again after a pause is still one view.
  for (const event of ["play", "play", "ended"])
    await video.dispatchEvent(event);
  await expect.poll(steps).toEqual([
    ["ai", "view", "film"],
    ["ai", "play", "film"],
    ["ai", "end", "film"],
  ]);
  const { scroll, client } = await page.evaluate(() => ({
    scroll: document.documentElement.scrollWidth,
    client: document.documentElement.clientWidth,
  }));
  expect(scroll).toBeLessThanOrEqual(client);

  // The voice and the captions are English.
  await page.goto("/de/tools/ai-chat-analyzer/");
  await expect(page.locator("#ai-examples")).toBeVisible();
  await expect(film).toHaveCount(0);
  expect(await sentParams(page, "ai_film_test", ["arm"])).toEqual([]);
});

for (const arm of ["film", "control"]) {
  test(`the ${arm} group is counted at the same spot, and nothing jumps @mobile`, async ({
    page,
  }) => {
    await inFilmGroup(page, arm);
    // On a short screen, the spot below the upload box is out of sight.
    const { width } = page.viewportSize();
    await page.setViewportSize({ width, height: 400 });
    await page.addInitScript(() => {
      window.__shift = 0;
      if (!PerformanceObserver.supportedEntryTypes?.includes("layout-shift"))
        return;
      new PerformanceObserver((list) => {
        for (const { value } of list.getEntries()) window.__shift += value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto("/tools/ai-chat-analyzer/");
    const steps = () =>
      sentParams(page, "ai_film_test", ["test", "arm", "step"]);
    await expect.poll(steps).toEqual([["ai_film_1", arm, "visit"]]);

    await page.locator(".film-spot").scrollIntoViewIfNeeded();
    await expect.poll(steps).toEqual([
      ["ai_film_1", arm, "visit"],
      ["ai_film_1", arm, "reached"],
    ]);
    await expect(page.locator("#ai-video")).toBeVisible({
      visible: arm === "film",
    });
    await page.locator("#ai-examples").scrollIntoViewIfNeeded();
    await expect(page.locator("#ai-examples")).toBeInViewport();
    expect(await page.evaluate(() => window.__shift)).toBeLessThan(0.01);
    // The film's own events come from who can see it only.
    if (arm === "control")
      expect(await sentParams(page, "tool_video", ["step"])).toEqual([]);
  });
}

test("a link to the film always shows it, outside the test @mobile", async ({
  page,
}) => {
  await page.goto("/tools/ai-chat-analyzer/?film_test=control");
  await expect(page.locator("#ai-examples")).toBeVisible();
  await expect(page.locator("#ai-video")).toBeHidden();

  // Also for someone whose group is the page without it.
  await page.goto("/tools/ai-chat-analyzer/#ai-video");
  await page.reload();
  await expect(page.locator("#ai-video video")).toBeInViewport();
  await expect
    .poll(() => sentParams(page, "ai_film_test", ["arm", "step"]))
    .toEqual([
      ["link", "visit"],
      ["link", "reached"],
    ]);
});

test("coming from another page of ours, the group holds too", async ({
  page,
}) => {
  await inFilmGroup(page, "control");
  await page.goto("/tools/");
  await page.locator('main a[href*="/tools/ai-chat-analyzer"]').first().click();
  await page.waitForURL(/ai-chat-analyzer/);
  await expect(page.locator("#ai-examples")).toBeVisible();
  await expect(page.locator("#ai-video")).toBeHidden();
  await expect
    .poll(() => sentParams(page, "ai_film_test", ["arm", "step"]))
    .toContainEqual(["control", "visit"]);
});

test("how it works is below the sample, for the tab open there @mobile", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#ai-examples + [data-testid=ai-how]")).toHaveCount(
    1,
  );
  await page.locator("#ai-examples").scrollIntoViewIfNeeded();
  await expect(page.locator("#ai-examples .vibe-pill")).toBeVisible();
  await page.getByTestId("sample-tab-statistics").click();
  const how = page.locator("#ai-examples + [data-testid=statistics-how]");
  await expect(how).toContainText(
    "Chat statistics without uploading your chat",
  );
  await expect(page.getByTestId("ai-how")).toHaveCount(0);

  await how.getByTestId("how-own").click();
  await uploadInFlow(page);
  await expect(page.getByTestId("results-tab-statistics")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  expect(
    (await gaEvents(page)).some(
      ({ name, params }) =>
        name === "tool_cta_click" &&
        params.cta_type === "own_chat" &&
        params.from === "how_statistics",
    ),
  ).toBe(true);
});

test("the AI's how it works asks the example's question of their own chat", async ({
  page,
}) => {
  await stubCallable(page, "analyzeChatAi", PREVIEW);
  await page.goto("/");
  await page.locator("#ai-examples").scrollIntoViewIfNeeded();
  await expect(page.locator("#ai-examples .vibe-pill")).toBeVisible();
  await page.getByTestId("ai-example-better").click();
  await page.getByTestId("ai-how").getByTestId("how-own").click();
  await uploadInFlow(page);
  await expect(page.getByTestId("results-tab-ai")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.locator("#ai-cloud")).toContainText(
    "How could we communicate better?",
  );
});

test("an example's question goes to the visitor's own chat, in the AI tab", async ({
  page,
}) => {
  const aiCalls = await stubCallable(page, "analyzeChatAi", PREVIEW);
  await page.goto("/");
  await page.locator("#ai-examples").scrollIntoViewIfNeeded();
  await expect(page.locator("#ai-examples .vibe-pill")).toBeVisible();
  await page.getByTestId("ai-example-effort").click();
  await page.getByTestId("ai-example-own").click();
  await uploadInFlow(page);

  await expect(page.getByTestId("results-tab-ai")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  const card = page.locator("#ai-cloud");
  await expect(card).toContainText("Who puts more effort into this chat?");
  // Nothing goes to the cloud on its own.
  await page.waitForTimeout(6_000);
  expect(aiCalls).toHaveLength(0);
  await card.getByRole("button", { name: "Get my free AI preview" }).click();
  await expect(page.locator("#ai-report")).toContainText(
    "Both of you, in turns.",
  );
  const started = (await gaEvents(page)).find(
    ({ name }) => name === "ai_analysis_started",
  );
  expect(started.params).toMatchObject({
    origin: "results_tab",
    ai_question: "effort",
  });
});

test("the AI page's example asks its question of the uploaded chat", async ({
  page,
}) => {
  await page.goto("/tools/ai-chat-analyzer/");
  await page.locator("#ai-examples").scrollIntoViewIfNeeded();
  await expect(page.locator("#ai-examples .vibe-pill")).toBeVisible();
  await page.getByTestId("ai-example-better").click();
  await page.getByTestId("ai-example-own").click();
  await uploadInFlow(page);
  await expect(page.locator("#ai-cloud")).toContainText(
    "How could we communicate better?",
  );
  await expect(page.locator("#ai-examples")).toHaveCount(0);
});

test("the results have the statistics and the AI in two tabs @mobile", async ({
  page,
}) => {
  await stubCallable(page, "analyzeChatAi", PREVIEW);
  await page.goto("/");
  await analyzeChat(page);
  const statistics = page.getByTestId("results-tab-statistics");
  const ai = page.getByTestId("results-tab-ai");
  await expect(statistics).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#ask-ai")).toBeVisible();

  await ai.click();
  await expect(page.locator("#ai-choose")).toBeVisible();
  await expect(page.locator("#download-graphs")).toBeHidden();
  // What is typed stays while looking at the statistics.
  await page.locator("#ai-background").fill("We moved in together");
  await statistics.click();
  await expect(page.locator("#ask-ai")).toBeVisible();
  await expect(page.locator("#ai-choose")).toBeHidden();
  await statistics.press("ArrowRight");
  await expect(ai).toBeFocused();
  await expect(page.locator("#ai-background")).toHaveValue(
    "We moved in together",
  );

  await page.getByRole("button", { name: "Get my free AI preview" }).click();
  await expect(page.locator("#ai-report")).toContainText(
    "Two friends planning trips.",
  );
  await page
    .getByRole("button", { name: "See all statistics and charts" })
    .click();
  await expect(page.locator("#download-graphs")).toBeVisible();
});

test("a reading from the flow over the results is in the AI tab too", async ({
  page,
}) => {
  await stubCallable(page, "analyzeChatAi", PREVIEW);
  await page.goto("/");
  await analyzeChat(page);
  await page.getByTestId("results-tab-ai").click();
  await expect(page.locator("#ai-choose")).toBeVisible();
  await page.getByTestId("results-tab-statistics").click();

  await page
    .getByRole("link", { name: "Who puts more effort into this chat?" })
    .click();
  const flow = page.getByTestId("ai-flow");
  await expect(flow.locator("#ai-report")).toBeVisible({ timeout: 20_000 });
  await page.getByTestId("ai-flow-close").click();
  await page.getByTestId("results-tab-ai").click();
  await expect(page.locator("#results-panel-ai #ai-report")).toContainText(
    "Two friends planning trips.",
  );
});
