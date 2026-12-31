const {
  EXAMPLE_CHAT,
  analyzeChat,
  expect,
  expectSending,
  gaEvents,
  stubCallable,
  stubCallableFailure,
  test,
} = require("./fixtures");

/**
 * Where an AI run used to end before a report: the on-device model on a
 * device that couldn't run it, and the cloud preview's limits worded as an
 * outage. The model never runs here. WebGPU is faked on the page, for the
 * check made before the model is offered, and the worker that would run it
 * is swapped for one that fails the way WebLLM does on real devices.
 */

const GB = 2 ** 30;

/**
 * A WebGPU whose adapter answers as told: a capable laptop by default, or a
 * driver that won't start a device.
 */
const fakeGpu = (page, { deviceError = null } = {}) =>
  page.addInitScript((deviceError) => {
    const adapter = {
      limits: {
        maxBufferSize: 4 * 2 ** 30,
        maxStorageBufferBindingSize: 2 * 2 ** 30,
        maxComputeWorkgroupStorageSize: 32768,
        maxStorageBuffersPerShaderStage: 10,
        maxComputeInvocationsPerWorkgroup: 1024,
      },
      features: new Set(["shader-f16"]),
      info: { vendor: "test", architecture: "", device: "", description: "" },
      requestDevice: async () => {
        if (deviceError) throw new DOMException(deviceError, "OperationError");
        return { destroy() {} };
      },
    };
    Object.defineProperty(navigator, "gpu", {
      configurable: true,
      value: { requestAdapter: async () => adapter },
    });
  }, deviceError);

/** How much the browser says it may still store for the site. */
const freeStorage = (page, bytes) =>
  page.addInitScript((bytes) => {
    navigator.storage.estimate = async () => ({
      quota: bytes + 2 ** 20,
      usage: 2 ** 20,
    });
  }, bytes);

/** The model's worker, replaced by one that fails every request with `message`. */
const failingWorker = (page, message) =>
  page.route("**/llm.worker*.js", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      body: `self.onmessage = () => self.postMessage(${JSON.stringify({
        type: "error",
        message,
      })});`,
    }),
  );

/**
 * The model's worker, replaced by one the test drives: it relays whatever
 * the test sends on the "fake-llm" BroadcastChannel to the page, as WebLLM's
 * worker would post it. Once the test has sent "ready", every request is
 * answered at once with "{}", which the reading fills from its templates.
 * `failFirst` fails the first request with that message, and the worker
 * says it deleted the cached model, as llm.worker.ts does for a broken one.
 */
const drivenWorker = async (page, { failFirst = null } = {}) => {
  let spawned = 0;
  await page.route("**/llm.worker*.js", (route) => {
    spawned += 1;
    const fail = spawned === 1 ? failFirst : null;
    return route.fulfill({
      contentType: "text/javascript",
      body: `
        const channel = new BroadcastChannel("fake-llm");
        let loaded = false;
        let waiting = false;
        const answer = () => {
          self.postMessage({ type: "ready" });
          self.postMessage({ type: "done", content: "{}", finish: "stop" });
        };
        channel.onmessage = ({ data }) => {
          self.postMessage(data);
          if (data.type === "ready") {
            loaded = true;
            if (waiting) {
              waiting = false;
              self.postMessage({ type: "done", content: "{}", finish: "stop" });
            }
          }
        };
        self.onmessage = () => {
          if (${JSON.stringify(fail)}) {
            return self.postMessage({
              type: "error",
              message: ${JSON.stringify(fail)},
              cacheCleared: true,
            });
          }
          if (loaded) return answer();
          waiting = true;
          channel.postMessage("requested");
        };
      `,
    });
  });
  return { spawned: () => spawned };
};

/** Resolves once the driven worker has a request waiting for the model. */
const modelRequested = (page) =>
  page.evaluate(
    () =>
      new Promise((resolve) => {
        const channel = new BroadcastChannel("fake-llm");
        channel.onmessage = ({ data }) => data === "requested" && resolve();
      }),
  );

/** Messages for the driven worker to post, as WebLLM's would. */
const sendToWorker = (page, messages) =>
  page.evaluate((messages) => {
    const channel = new BroadcastChannel("fake-llm");
    for (const message of messages) channel.postMessage(message);
  }, messages);

/** What WebLLM 0.2.89 reports while it loads (tvmjs fetchTensorCache). */
const fetching = (i, elapsed) => ({
  type: "progress",
  progress: i / 22,
  elapsed,
  text: `Fetching param cache[${i}/22]: ${i * 32}MB fetched. ${Math.floor((i * 100) / 22)}% completed, ${elapsed} secs elapsed.`,
});
const loadingBack = (i, elapsed) => ({
  type: "progress",
  progress: i / 22,
  elapsed,
  text: `Loading model from cache[${i}/22]: ${i * 32}MB loaded. ${Math.floor((i * 100) / 22)}% completed, ${elapsed} secs elapsed.`,
});

/** What our own download (utils/ai/modelDownload.js) reports, in bytes. */
const downloading = (mb, totalMb, elapsed) => ({
  type: "progress",
  progress: mb / totalMb,
  elapsed,
  text: "Downloading",
  loaded: mb * 1e6,
  total: totalMb * 1e6,
});

/**
 * A model in WebLLM's cache, as a visit before this one left it: its
 * tensor-cache.json and every shard it lists (a byte each will do).
 */
const seedCachedModel = (page, id) =>
  page.evaluate(async (id) => {
    const base = `https://huggingface.co/mlc-ai/${id}/resolve/main/`;
    const cache = await caches.open("webllm/model");
    const records = [0, 1, 2].map((i) => ({
      dataPath: `params_shard_${i}.bin`,
      nbytes: 1,
    }));
    await cache.put(
      `${base}tensor-cache.json`,
      new Response(JSON.stringify({ records })),
    );
    for (const r of records) {
      await cache.put(`${base}${r.dataPath}`, new Response("x"));
    }
  }, id);

const PREVIEW = {
  insights: {
    answer: "",
    summary: "Two friends planning trips.",
    vibe: "Travel buddies",
    people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
    dynamics: [{ title: "Quick replies", description: "Within minutes." }],
    topics: [{ title: "Weekend plans", description: "Every Friday." }],
    highlights: ["The lost passport"],
  },
  locked: { people: 1, dynamics: 0, topics: 0, highlights: 0 },
};

const openWithChat = async (page) => {
  await page.goto("/tools/ai-chat-analyzer/");
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await expect(page.locator("#ai-choose")).toBeVisible();
};

const cards = (page) => page.locator("#ai-choose .mode-card");

/** On-device is private mode, one line under the cloud card: open it. */
const privateMode = (page) =>
  page.getByRole("button", { name: /^Private mode/ });
const openPrivateMode = async (page) => {
  await privateMode(page).click();
  await expect(privateMode(page)).toHaveAttribute("aria-expanded", "true");
};

test.describe("AI chat analyzer: getting to a report", () => {
  test("keeps on-device as private mode, one tap under the cloud @mobile", async ({
    page,
  }) => {
    await fakeGpu(page);
    await freeStorage(page, 50 * GB);
    await openWithChat(page);

    // The cloud preview is the way in; on-device is a line below it.
    await expect(
      page.getByRole("button", { name: "Get my free AI preview" }),
    ).toBeVisible();
    await expect(privateMode(page)).toHaveAttribute("aria-expanded", "false");
    await expect(privateMode(page)).toContainText(
      /Runs on this device, about (0\.7|1\.1) GB download/,
    );
    await expect(
      page.getByRole("button", { name: "Analyze on this device" }),
    ).toBeHidden();

    await openPrivateMode(page);
    await expect(
      page.getByRole("button", { name: "Analyze on this device" }),
    ).toBeVisible();
    await expect(cards(page).last()).toContainText(
      "Nothing leaves your device",
    );
    expect(
      (await gaEvents(page)).filter(
        (e) =>
          e.name === "tool_cta_click" && e.params.cta_type === "private_mode",
      ),
    ).toHaveLength(1);

    // And closed again.
    await privateMode(page).click();
    await expect(
      page.getByRole("button", { name: "Analyze on this device" }),
    ).toBeHidden();
  });

  test("points a GPU whose driver won't start straight to the cloud", async ({
    page,
  }) => {
    await fakeGpu(page, {
      deviceError:
        "D3D12 create command queue failed with DXGI_ERROR_DEVICE_REMOVED (0x887A0005)",
    });
    await openWithChat(page);

    await expect(privateMode(page)).toContainText("not available here");
    await openPrivateMode(page);
    await expect(
      page.getByText("Your graphics driver wouldn't start the on-device AI."),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Analyze on this device" }),
    ).toHaveCount(0);
  });

  test("doesn't offer a download there is no room for", async ({ page }) => {
    await fakeGpu(page);
    await freeStorage(page, 0.5 * GB);
    await openWithChat(page);

    await openPrivateMode(page);
    await expect(
      page.getByText(
        "The on-device AI needs about 1.1 GB of free storage, and this device doesn't have that right now.",
      ),
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Analyze on this device" }),
    ).toHaveCount(0);
  });

  test("offers the cloud preview when the on-device AI fails, and runs it", async ({
    page,
  }) => {
    await fakeGpu(page);
    await freeStorage(page, 50 * GB);
    await failingWorker(
      page,
      "Failed to execute 'mapAsync' on 'GPUBuffer': Buffer was unmapped before mapping was resolved.",
    );
    const aiCalls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await openWithChat(page);

    // The cloud card comes first; on-device is private mode below it.
    const local = cards(page).last();
    await openPrivateMode(page);
    await expect(local).toContainText(
      "A large one-time download: about 1.1 GB",
    );
    await page.getByRole("button", { name: "Analyze on this device" }).click();

    await expect(
      page.getByText("The on-device AI ran out of memory."),
    ).toBeVisible();
    // "Try again" now means the 1B model, which needs half the memory.
    await expect(local).toContainText(
      "A large one-time download: about 0.7 GB",
    );
    await expect(local).toContainText("Built with Llama");

    // What the cloud means for the chat is said, and nothing went there yet.
    await expect(local).toContainText(
      "messages from your chat leave your device and go to our cloud AI (Anthropic or OpenAI)",
    );
    expect(aiCalls).toHaveLength(0);
    // Already on a computer: trying again here, not "use a computer".
    await expect(
      local.getByRole("button", { name: "Try again on this device" }),
    ).toBeVisible();
    await expect(page.getByTestId("ai-on-computer")).toHaveCount(0);

    await page
      .getByRole("button", { name: "Try the free cloud preview instead" })
      .click();
    await expect(
      page.locator("#ai-report").getByText("Weekend plans", { exact: true }),
    ).toBeVisible();
    expect(aiCalls).toHaveLength(1);
    expect(JSON.parse(aiCalls[0].postData()).data.email).toBeUndefined();
  });

  test("shows the download once, then preparing, then reading", async ({
    page,
  }) => {
    await fakeGpu(page);
    await freeStorage(page, 50 * GB);
    await drivenWorker(page);
    await openWithChat(page);

    const progress = page.locator(".ai-progress");
    const requested = modelRequested(page);
    await openPrivateMode(page);
    await page.getByRole("button", { name: "Analyze on this device" }).click();
    await requested;
    await expect(progress.locator(".ai-stages")).toHaveText(
      /Downloading\s*Preparing\s*Reading/,
    );

    // Our download reports bytes against the whole from the start.
    await sendToWorker(page, [downloading(100, 1059, 10)]);
    await expect(progress).toContainText(
      "Downloading the AI model (only once): 100 of 1,059 MB",
    );
    await expect(progress).toContainText("Estimating time left");
    await expect(progress.locator('[aria-current="step"]')).toHaveText(
      "Downloading",
    );
    // The time left goes by the last seconds' speed: 300 MB in about 3.5 s,
    // 659 MB to go.
    await page.waitForTimeout(3500);
    await sendToWorker(page, [downloading(400, 1059, 14)]);
    await expect(progress).toContainText("400 of 1,059 MB");
    await expect(progress).toContainText("About 10 seconds left");

    // WebLLM then reads every shard back from the cache, counting from 0
    // again: that used to read "Downloading 49 of 1,083 MB", 13 minutes left.
    await sendToWorker(page, [
      downloading(1059, 1059, 20),
      {
        type: "progress",
        progress: 0,
        elapsed: 0,
        text: "Start to fetch params",
      },
      loadingBack(1, 1),
    ]);
    await expect(progress).toContainText(
      "Preparing the AI on your device, nothing more to download",
    );
    await expect(progress).not.toContainText("MB");
    await expect(progress).not.toContainText("left");
    await expect(progress.locator('[aria-current="step"]')).toHaveText(
      "Preparing",
    );
    await expect(progress.locator(".ai-stages__item--done")).toHaveText(
      "Downloading",
    );

    await sendToWorker(page, [
      loadingBack(22, 70),
      {
        type: "progress",
        progress: 1,
        elapsed: 75,
        text: "Finish loading on WebGPU - test",
      },
      { type: "ready" },
    ]);
    await expect(
      page.locator("#ai-report").getByText("ANALYZED ON YOUR DEVICE"),
    ).toBeVisible();
  });

  test("explains a run that took the page down, and offers a computer on a phone @mobile @phone-only", async ({
    page,
  }) => {
    await fakeGpu(page);
    await freeStorage(page, 50 * GB);
    // What iOS leaves behind when it kills the page while the model runs.
    await page.addInitScript(() => {
      localStorage.setItem(
        "whatsanalyze_ai_running",
        JSON.stringify({
          model: "Llama-3.2-1B-Instruct-q4f16_1-MLC",
          phase: "read",
        }),
      );
      sessionStorage.setItem("ai-chose-local", "effort");
      navigator.share = async (data) => {
        window.__shared = data;
      };
    });
    const aiCalls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await openWithChat(page);

    await expect(
      page.getByText("this device ran out of memory running the on-device AI"),
    ).toBeInViewport();
    await expect(
      page.getByRole("button", { name: "Try the free cloud preview instead" }),
    ).toBeInViewport();

    // The question they had picked, for whichever way they go on.
    await expect(page.locator("#ai-cloud .mode-card__asked")).toContainText(
      "Who puts more effort into this chat?",
    );

    const computer = page.getByTestId("ai-on-computer");
    await expect(computer).toContainText("load your chat again");
    await computer
      .getByRole("button", { name: "Send the link to my computer" })
      .click();
    // The address alone: nothing of the chat, no email, no subscription.
    expect(await page.evaluate(() => window.__shared)).toEqual({
      url: expect.stringMatching(
        /^https:\/\/[^/?#]+\/tools\/ai-chat-analyzer\/?$/,
      ),
    });
    expect(aiCalls).toHaveLength(0);
  });

  test("never counts down to the cloud after the on-device AI was picked, not even after a reload", async ({
    page,
  }) => {
    await fakeGpu(page);
    await freeStorage(page, 50 * GB);
    await drivenWorker(page);
    const aiCalls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await page.goto("/");
    await analyzeChat(page);
    await page
      .getByRole("link", { name: "Who puts more effort into this chat?" })
      .click();
    await expectSending(page, "Who puts more effort into this chat?", {
      cancel: true,
    });
    await openPrivateMode(page);
    const requested = modelRequested(page);
    await page.getByRole("button", { name: "Analyze on this device" }).click();
    await requested;

    await page.reload();
    const flow = page.getByTestId("ai-flow");
    await expect(flow.locator("#ai-choose")).toBeVisible();
    // Past the countdown.
    await page.waitForTimeout(6000);
    await expect(flow.locator("#ai-send")).toHaveCount(0);
    expect(aiCalls).toHaveLength(0);
  });

  test("downloads a model again whose cached copy is broken", async ({
    page,
  }) => {
    await fakeGpu(page);
    await freeStorage(page, 50 * GB);
    const worker = await drivenWorker(page, {
      failFirst:
        "Tensor-cache record range [0, 4194304) exceeds shard size 1048576",
    });
    await page.goto("/tools/ai-chat-analyzer/");
    await seedCachedModel(page, "Qwen3.5-2B-q4f16_1-MLC");
    await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
    await expect(page.locator("#ai-choose")).toBeVisible();

    const progress = page.locator(".ai-progress");
    // Downloaded before: nothing to download, as far as the page knows.
    await expect(privateMode(page)).toContainText("already downloaded");
    await openPrivateMode(page);
    await expect(cards(page).last()).toContainText(
      "Already downloaded on this device",
    );
    const requested = modelRequested(page);
    await page.getByRole("button", { name: "Analyze on this device" }).click();
    await requested;
    expect(worker.spawned()).toBe(2);
    await sendToWorker(page, [fetching(5, 10)]);
    await expect(progress).toContainText(
      "Downloading the AI model (only once): 246 of 1,083 MB",
    );
    await expect(progress.locator(".ai-stages")).toHaveText(
      /Downloading\s*Preparing\s*Reading/,
    );
    await sendToWorker(page, [fetching(22, 40), { type: "ready" }]);
    await expect(
      page.locator("#ai-report").getByText("ANALYZED ON YOUR DEVICE"),
    ).toBeVisible();
    await expect(page.getByText("The on-device AI couldn't run")).toHaveCount(
      0,
    );
  });

  test("doesn't take a download cut off for a device out of memory", async ({
    page,
  }) => {
    await fakeGpu(page);
    await freeStorage(page, 50 * GB);
    // The browser was closed mid-download last time.
    await page.addInitScript(() =>
      localStorage.setItem(
        "whatsanalyze_ai_running",
        JSON.stringify({ model: "Qwen3.5-2B-q4f16_1-MLC", phase: "download" }),
      ),
    );
    await openWithChat(page);

    await expect(cards(page).last()).toContainText(
      "A large one-time download: about 1.1 GB",
    );
    await expect(page.getByText("ran out of memory")).toHaveCount(0);
    expect(
      await page.evaluate(() => localStorage.getItem("whatsanalyze_ai_small")),
    ).toBeNull();
  });

  test("doesn't blame a browser with WebGPU for a device without an adapter @ios", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "gpu", {
        configurable: true,
        value: { requestAdapter: async () => null },
      });
    });
    await openWithChat(page);

    await expect(privateMode(page)).toContainText("not available here");
    await openPrivateMode(page);
    await expect(
      page.getByText("This device can't run the on-device AI right now."),
    ).toBeVisible();
    await expect(page.getByText("doesn't support WebGPU")).toHaveCount(0);
  });

  test("offers the cloud instead of a download on mobile data @mobile", async ({
    page,
  }) => {
    await fakeGpu(page);
    await freeStorage(page, 50 * GB);
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "connection", {
        configurable: true,
        value: { type: "cellular" },
      });
    });
    const aiCalls = await stubCallable(page, "analyzeChatAi", PREVIEW);
    await openWithChat(page);

    await openPrivateMode(page);
    await page.getByRole("button", { name: "Analyze on this device" }).click();
    await page
      .getByRole("button", { name: "Use the cloud AI instead" })
      .click();

    await expect(
      page.locator("#ai-report").getByText("Weekend plans", { exact: true }),
    ).toBeVisible();
    expect(aiCalls).toHaveLength(1);
  });

  test("asks once whether the reading felt true, and why not @mobile", async ({
    page,
  }) => {
    await stubCallable(page, "analyzeChatAi", PREVIEW);
    await openWithChat(page);
    await page.getByRole("button", { name: "Get my free AI preview" }).click();

    await page.getByRole("button", { name: "No, it didn't" }).click();
    // The 👎 counts before any reason is picked
    await expect
      .poll(async () =>
        (await gaEvents(page)).filter((e) => e.name === "ai_reading_rated"),
      )
      .toHaveLength(1);
    await page.getByRole("button", { name: "Too generic" }).click();
    await expect(page.getByText("Thanks for telling us.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Too generic" })).toHaveCount(
      0,
    );

    const rated = (await gaEvents(page)).filter(
      (e) => e.name === "ai_reading_rated",
    );
    expect(rated).toHaveLength(1);
    expect(rated[0].params).toMatchObject({
      rating: "down",
      preview: true,
      ran_on: "cloud",
      reopened: false,
    });
    const reasons = (await gaEvents(page)).filter(
      (e) => e.name === "ai_reading_rated_reason",
    );
    expect(reasons).toHaveLength(1);
    expect(reasons[0].params).toMatchObject({
      reason: "generic",
      preview: true,
    });
  });

  test("asks about a saved reading until it is rated, also after a reload @mobile", async ({
    page,
  }, info) => {
    await stubCallable(page, "analyzeChatAi", PREVIEW);
    await openWithChat(page);
    await page.getByRole("button", { name: "Get my free AI preview" }).click();
    const up = page.getByRole("button", { name: "Yes, it felt true" });
    await expect(up).toBeVisible();

    // Not rated: the reopened reading still asks.
    await page.reload();
    await expect(
      page.locator("#ai-report").getByText("Weekend plans", { exact: true }),
    ).toBeVisible();
    await expect(up).toBeVisible();
    if (process.env.SHOTS)
      await page.locator("#ai-report").screenshot({
        path: `${process.env.SHOTS}/${info.project.name}-reopened-unrated.png`,
      });
    await up.click();
    await expect(page.getByText("Thanks for telling us.")).toBeVisible();
    const rated = (await gaEvents(page)).filter(
      (e) => e.name === "ai_reading_rated",
    );
    expect(rated).toHaveLength(1);
    expect(rated[0].params).toMatchObject({ rating: "up", reopened: true });

    // Rated, reopened: no thumbs, never a second vote.
    await page.reload();
    await expect(
      page.locator("#ai-report").getByText("Weekend plans", { exact: true }),
    ).toBeVisible();
    await expect(up).toHaveCount(0);
    await expect(page.getByText("Did this feel true")).toHaveCount(0);
  });

  test("a reading rated fresh is not asked again after a reload @mobile", async ({
    page,
  }) => {
    await stubCallable(page, "analyzeChatAi", PREVIEW);
    await openWithChat(page);
    await page.getByRole("button", { name: "Get my free AI preview" }).click();
    await page.getByRole("button", { name: "No, it didn't" }).click();
    await expect(
      page.getByRole("button", { name: "Too generic" }),
    ).toBeVisible();

    // The vote is saved in the background; no one reloads within milliseconds.
    await page.waitForTimeout(1000);
    await page.reload();
    await expect(
      page.locator("#ai-report").getByText("Weekend plans", { exact: true }),
    ).toBeVisible();
    await expect(page.getByText("Did this feel true")).toHaveCount(0);
  });

  test("tells a visitor their free preview is used up, not that the cloud is down", async ({
    page,
  }) => {
    await stubCallableFailure(page, "analyzeChatAi", "preview_used", {
      status: 429,
      code: "RESOURCE_EXHAUSTED",
    });
    await openWithChat(page);

    await page.getByRole("button", { name: "Get my free AI preview" }).click();
    await expect(
      page.getByText("You've used today's free preview."),
    ).toBeVisible();
    await expect(page.getByText("The cloud AI is unavailable")).toHaveCount(0);
  });

  test("says when the day's free previews have all gone", async ({ page }) => {
    await stubCallableFailure(page, "analyzeChatAi", "preview_cap", {
      status: 429,
      code: "RESOURCE_EXHAUSTED",
    });
    await openWithChat(page);

    await page.getByRole("button", { name: "Get my free AI preview" }).click();
    await expect(
      page.getByText("All of today's free cloud previews have been used."),
    ).toBeVisible();
  });

  for (const code of ["preview_used", "preview_cap"]) {
    test(`offers the on-device AI when the cloud says ${code}`, async ({
      page,
    }) => {
      await fakeGpu(page);
      await freeStorage(page, 50 * GB);
      await stubCallableFailure(page, "analyzeChatAi", code, {
        status: 429,
        code: "RESOURCE_EXHAUSTED",
      });
      await openWithChat(page);

      // The anonymized cloud AI is the first choice, for everyone.
      await expect(cards(page).first()).toContainText("Anonymized cloud AI");
      await page
        .getByRole("button", { name: "Get my free AI preview" })
        .click();

      // Not a dead end: the device can still do it, or a subscription can.
      const fallback = page.locator(".ai-fallback");
      await expect(fallback).toContainText("run it on this device instead");
      await expect(
        fallback.getByRole("button", { name: "Analyze on this device" }),
      ).toBeEnabled();
      await expect(
        fallback.getByRole("link", { name: "Subscribe for the full report" }),
      ).toBeVisible();
    });
  }

  test("shows private mode's own reading of the sample, without a download, next to the cloud's @mobile", async ({
    page,
  }) => {
    // The sample's on-device readings were made by private mode's models
    // (static/sample/ai-local/): trying it downloads nothing and runs no
    // model, on mobile data too, and the cloud's reading is a tap away.
    await fakeGpu(page);
    await freeStorage(page, 50 * GB);
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "connection", {
        configurable: true,
        value: { type: "cellular" },
      });
    });
    const workers = [];
    await page.route("**/llm.worker*.js", (route) => {
      workers.push(route.request().url());
      return route.abort();
    });
    const fetched = [];
    await page.route("**/sample/ai*/**/*.json", (route) => {
      fetched.push(new URL(route.request().url()).pathname);
      return route.continue();
    });
    const aiCalls = await stubCallable(page, "analyzeChatAi", {});
    await page.clock.install();
    await page.goto("/tools/ai-chat-analyzer/");
    await page.getByTestId("upload-sample").first().click();
    await expect(page.locator("#ai-choose")).toBeVisible();

    await expect(privateMode(page)).toContainText("Sample ready, no download");
    await openPrivateMode(page);
    await expect(cards(page).last()).toContainText(
      "nothing to download to try it",
    );
    await page.getByRole("button", { name: "Analyze on this device" }).click();
    // No data warning: nothing downloads
    await expect(
      page.getByRole("button", { name: "Use the cloud AI instead" }),
    ).toBeHidden();
    await page.clock.fastForward(10_000);

    const report = page.locator("#ai-report");
    await expect(report).toContainText("ANALYZED ON YOUR DEVICE");
    // The model this device would run wrote it: Qwen on a computer, Llama
    // on a phone
    const local = fetched.find((path) => path.startsWith("/sample/ai-local/"));
    const kind = local.split("/")[3];
    expect(kind).toBe(
      test.info().project.name === "mobile" ? "mobile" : "desktop",
    );
    const file = JSON.parse(
      require("node:fs").readFileSync(`static${local}`, "utf8"),
    );
    await expect(report.locator(".sample-note")).toContainText(
      `private mode's model (${kind === "mobile" ? "Llama 3.2 1B" : "Qwen3.5 2B"})`,
    );
    await expect(report.locator(".report-summary p").first()).toContainText(
      file.readings.none.summary.slice(0, 40),
    );
    // Its coach offers the made-in-advance turns, not a text box
    await expect(report.getByText("Try one of these:")).toBeVisible();
    expect(workers).toEqual([]);
    expect(aiCalls).toHaveLength(0);
    expect(
      (await gaEvents(page))
        .filter((e) => e.name.startsWith("ai_analysis_"))
        .map((e) => [e.name, e.params.ai_mode]),
    ).toEqual([
      ["ai_analysis_started", "sample_local"],
      ["ai_analysis_finished", "sample_local"],
    ]);

    // The cloud's reading of the same question, one tap away, and back
    await page
      .getByRole("button", { name: "Compare with the cloud AI" })
      .click();
    await page.clock.fastForward(10_000);
    await expect(report).toContainText("ANALYZED BY CLOUD AI");
    await page
      .getByRole("button", { name: "Compare with private mode" })
      .click();
    await page.clock.fastForward(10_000);
    await expect(report).toContainText("ANALYZED ON YOUR DEVICE");
    expect(workers).toEqual([]);
    expect(aiCalls).toHaveLength(0);
  });
});
