const path = require("path");
const base = require("@playwright/test");

const EXAMPLE_CHAT = path.resolve(__dirname, "../fixtures/chat_example.txt");

/**
 * Analytics and remote config, which every page load reaches for and which no
 * test is about. Left alone they are a real round trip to Google on every
 * navigation — and one that answers 403 from localhost anyway.
 *
 * Stripe and the Firebase callables are not in here: those are the subject of
 * the payment tests, which stub them per test. Playwright matches the most
 * recently registered route first, so a test's stub always wins over this.
 */
const THIRD_PARTY = [
  "**://firebaseinstallations.googleapis.com/**",
  "**://firebaseremoteconfig.googleapis.com/**",
  "**://*.google-analytics.com/**",
  "**://www.googletagmanager.com/**",
  "**://firebase-settings.crashlytics.com/**",
];

/** Keep a page (or a whole context) off the third parties above. */
const blockThirdParty = async (target) => {
  for (const pattern of THIRD_PARTY) {
    await target.route(pattern, (route) => route.abort());
  }
};

/** Where the analytics banner keeps its answer (utils/consent.js). */
const CONSENT_KEY = "wa-analytics-consent";

/**
 * Set a page up the way every test expects; returns the uncaught exceptions
 * it throws, which every test checks for.
 *
 * `consent` answers the analytics banner before the page loads, so it never
 * sits over what a test clicks, and so the events the tests read off the
 * dataLayer are queued at all: without a yes nothing is. GA itself stays
 * blocked below either way. `null` leaves the question open, for the tests
 * about the banner (consent.spec.js).
 */
const preparePage = async (page, { consent = "granted" } = {}) => {
  await page.addInitScript(
    ({ consent, key }) => {
      // Without this the suite reads whatever language the browser asks for.
      localStorage.setItem("i18n_redirected", "en");
      // Wrapped's picture test (utils/wrapped/pictureTest.js) draws a group
      // at random: the suite reads the group that gets the picture, unless a
      // test puts the device in another one.
      if (!localStorage.getItem("whatsanalyze_wrapped_test")) {
        localStorage.setItem(
          "whatsanalyze_wrapped_test",
          JSON.stringify({ test: "wrapped_picture_2", arm: "ai" }),
        );
      }
      // The AI preview test (utils/ai/previewTest.js) the same way: it has
      // ended, and everyone is in "named".
      if (!localStorage.getItem("whatsanalyze_ai_preview_test")) {
        localStorage.setItem(
          "whatsanalyze_ai_preview_test",
          JSON.stringify({ test: "ai_preview_charts_1", arm: "named" }),
        );
      }
      // Only before the first answer: a test that changes it, then reloads,
      // must find its own.
      if (consent && !localStorage.getItem(key)) {
        localStorage.setItem(
          key,
          JSON.stringify({ analytics: consent, at: new Date().toISOString() }),
        );
      }
    },
    { consent, key: CONSENT_KEY },
  );
  // The context too, for the tests that open a second tab in it.
  await blockThirdParty(page.context());
  // "Which one is you?" opens after every upload of a chat with two or more
  // people. A test that isn't about it has it skipped as soon as it opens,
  // in every tab; a test about it calls page.keepWhoAreYou() first.
  if (!page.context().__whoAreYou) {
    page.context().__whoAreYou = true;
    await page.context().addInitScript(() => {
      new MutationObserver(() => {
        if (window.__keepWhoAreYou) return;
        document.querySelector("[data-testid=who-are-you-skip]")?.click();
      }).observe(document, { childList: true, subtree: true });
    });
  }
  page.keepWhoAreYou = async () => {
    await page.addInitScript(() => (window.__keepWhoAreYou = true));
    await page.evaluate(() => (window.__keepWhoAreYou = true)).catch(() => {});
  };

  // The pages are prerendered, so their markup is on screen and clickable
  // before Vue hydrates it, and anything a test does in that window reaches
  // no handler. Every test here means "once the page is up", so wait for
  // hydration rather than for the load event.
  const goto = page.goto.bind(page);
  page.goto = async (url, options) => {
    const response = await goto(url, options);
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );
    return response;
  };

  // An uncaught exception means the page is broken even when the thing the
  // test looked for happened to render.
  const runtimeErrors = [];
  page.on("pageerror", (error) => runtimeErrors.push(error.message));
  return runtimeErrors;
};

const test = base.test.extend({
  /** The analytics answer a test starts with: "granted", "denied" or null. */
  consent: ["granted", { option: true }],

  page: async ({ page, consent }, use) => {
    const runtimeErrors = await preparePage(page, { consent });
    await use(page);
    base.expect(runtimeErrors).toEqual([]);
  },

  /**
   * Someone else, on their own device: a browser context of its own, with
   * none of `page`'s storage, saved chats or free preview. For what the
   * other person in a chat sees when a link reaches them.
   */
  otherPerson: async ({ browser, baseURL }, use) => {
    const context = await browser.newContext({
      baseURL,
      serviceWorkers: "block",
    });
    const page = await context.newPage();
    const runtimeErrors = await preparePage(page);
    await use(page);
    await context.close();
    base.expect(runtimeErrors).toEqual([]);
  },
});

const { expect } = base;

const CORS_PREFLIGHT = {
  status: 204,
  headers: {
    "access-control-allow-origin": "*",
    "access-control-allow-headers": "content-type",
  },
};

/** The checkout function's wake-up call, sent while a price is on screen. */
const isWarmup = (request) => request.postDataJSON()?.data?.warmup === true;

/**
 * Answer a Firebase callable with a canned payload, preflight included.
 * Returns the calls it received, so a test can assert on what was sent —
 * and on what was never called. Calls `ignore` picks out are answered with
 * an empty result and left out of that list.
 */
const stubCallable = async (page, name, body, { ignore } = {}) => {
  const calls = [];
  await page.route(`**/${name}`, async (route) => {
    const request = route.request();
    if (request.method() === "OPTIONS") {
      await route.fulfill(CORS_PREFLIGHT);
      return;
    }

    const ignored = ignore?.(request);
    if (!ignored) calls.push(request);
    await route.fulfill({
      contentType: "application/json",
      headers: { "access-control-allow-origin": "*" },
      // Callables wrap their result in `data`, and so do these payloads.
      body: JSON.stringify({ data: ignored ? {} : body }),
    });
  });
  return calls;
};

/**
 * Answer a streaming Firebase callable (`httpsCallable(...).stream()`): each
 * of `chunks` as a message, then `body` as the result, as server-sent events.
 */
const stubStreamingCallable = async (page, name, body, chunks = []) => {
  const calls = [];
  await page.route(`**/${name}`, async (route) => {
    const request = route.request();
    if (request.method() === "OPTIONS") {
      await route.fulfill(CORS_PREFLIGHT);
      return;
    }

    calls.push(request);
    const events = [
      ...chunks.map((message) => ({ message })),
      { result: body },
    ];
    await route.fulfill({
      contentType: "text/event-stream",
      headers: { "access-control-allow-origin": "*" },
      body: events.map((e) => `data: ${JSON.stringify(e)}\n\n`).join(""),
    });
  });
  return calls;
};

/**
 * Answer a Firebase callable the way a failing backend does, so a test can
 * check what the customer is shown when it does. `status` and `code` are the
 * HTTP status and the HttpsError code, e.g. 429 and "RESOURCE_EXHAUSTED".
 */
const stubCallableFailure = async (
  page,
  name,
  message,
  { status = 500, code = "INTERNAL" } = {},
) => {
  await page.route(`**/${name}`, async (route) => {
    if (route.request().method() === "OPTIONS") {
      await route.fulfill(CORS_PREFLIGHT);
      return;
    }

    await route.fulfill({
      status,
      contentType: "application/json",
      headers: { "access-control-allow-origin": "*" },
      body: JSON.stringify({ error: { status: code, message } }),
    });
  });
};

/**
 * Firestore's share-link documents (utils/social/shareLinkStore.js), kept
 * here: the lite SDK writes and reads them as plain requests, answered from
 * `docs` so a link made on one page opens on another, in another context
 * too when it is given the same `docs`. Returns them by document name, so a
 * test can check what was written.
 */
const stubShareStore = async (target, docs = new Map()) => {
  const cors = { "access-control-allow-origin": "*" };
  await target.route("https://firestore.googleapis.com/**", async (route) => {
    const request = route.request();
    if (request.method() === "OPTIONS") {
      await route.fulfill({
        status: 204,
        headers: {
          ...cors,
          "access-control-allow-headers": "*",
          "access-control-allow-methods": "POST",
        },
      });
      return;
    }

    const url = request.url();
    const body = request.postDataJSON();
    const now = new Date().toISOString();
    if (url.includes("/documents:commit")) {
      for (const { update } of body.writes)
        docs.set(update.name, update.fields);
      await route.fulfill({
        headers: cors,
        json: {
          writeResults: body.writes.map(() => ({ updateTime: now })),
          commitTime: now,
        },
      });
    } else if (url.includes("/documents:batchGet")) {
      await route.fulfill({
        headers: cors,
        json: body.documents.map((name) =>
          docs.has(name)
            ? {
                found: {
                  name,
                  fields: docs.get(name),
                  createTime: now,
                  updateTime: now,
                },
                readTime: now,
              }
            : { missing: name, readTime: now },
        ),
      });
    } else {
      await route.abort();
    }
  });
  return docs;
};

/**
 * The GA4 events a page sent, as gtag queued them: `{ name, params }`. The
 * site's own gtag stub queues them while gtag.js, blocked here, never loads.
 */
const gaEvents = (page) =>
  page.evaluate(() =>
    (window.dataLayer || [])
      .map((call) => Array.from(call))
      .filter(([command]) => command === "event")
      .map(([, name, params]) => ({ name, params })),
  );

/** The Stripe Checkout page, served by us, so no test leaves the machine. */
const STRIPE_CHECKOUT = "https://checkout.stripe.test/c/pay/cs_test_session";

/**
 * Hand back a checkout URL we serve ourselves. Returns the calls, so a test
 * can check the price and mode the client asked to be charged.
 */
const stubStripeCheckout = async (page, url = STRIPE_CHECKOUT) => {
  const calls = await stubCallable(
    page,
    "createCheckoutSession",
    { url },
    { ignore: isWarmup },
  );
  await page.route("https://checkout.stripe.test/**", (route) =>
    route.fulfill({ contentType: "text/html", body: "Stripe Checkout Mock" }),
  );
  return calls;
};

/**
 * Tick the box above the PDF's buy button (components/CheckoutConsent.vue):
 * no PDF is sold without it. Subscriptions have none.
 */
const tickConsent = (page) =>
  page.locator('[data-checkout-consent="pdf"] input').check();

/** What Stripe reports for a checkout the buyer completed. */
const paidSession = {
  mode: "payment",
  payment_status: "paid",
  customer_details: { email: "buyer@example.com" },
};

/** An active subscription, as verifySubscription reports it. */
const activeSubscription = (overrides = {}) => ({
  isValid: true,
  customerName: "Alex Developer",
  expiresAt: new Date(Date.now() + 30 * 86400000).toISOString(),
  customerId: "cus_12345",
  ...overrides,
});

/**
 * Wait until a parsed chat is actually painted on screen.
 *
 * Found by its heading, the way a visitor or a screen reader finds it. The
 * PDF draws the same cards off screen, "Chat Timeline" included, hidden from
 * assistive tech (components/pdf/AnalyticsCapture.vue). Once drawn ahead of
 * time, when the download section came near the screen, they stay, also after
 * another chat is uploaded, and a text match finds both copies. Two analyses
 * on screen would still be two headings here.
 */
const expectAnalysis = async (page) => {
  const results = page.locator("#results");
  // The PDF renders another timeline off screen while it warms its charts.
  await expect(
    results.getByRole("heading", { name: "Chat Timeline", exact: true }),
  ).toBeVisible();
  // `toBeVisible` passes on a fully transparent element, so it says nothing
  // about whether the analysis was painted. A reveal animation that never
  // fires leaves the whole thing at opacity 0 and every assertion above
  // still green.
  //
  // Matched on the section rather than on `.landing-reveal`: a section that is
  // not waiting to animate carries no reveal class at all, and a selector that
  // only exists while the bug is possible cannot guard against it.
  await expect(results.locator(".landing-section__inner")).toHaveCSS(
    "opacity",
    "1",
  );
};

/** Upload a chat and wait until the analysis is on screen. */
const analyzeChat = async (page, file = EXAMPLE_CHAT) => {
  await page.locator("#uploadmytextfile").setInputFiles(file);
  await expectAnalysis(page);
};

/**
 * A chat export packed the way WhatsApp packs one when media is included.
 * `shape` picks between the two layouts the parser has to cope with: iOS
 * writes `_chat.txt`, Android names the file after the contact.
 */
const zipExport = async (shape = "ios") => {
  const JSZip = require("jszip");
  const fs = require("fs");
  const chat = fs.readFileSync(EXAMPLE_CHAT);
  const zip = new JSZip();

  if (shape === "ios") {
    zip.file("_chat.txt", chat);
    // A stored (non-DEFLATE) entry, which is what an already-compressed JPEG
    // ends up as and what used to throw "invalid block type" on inflate.
    zip.file("IMG-0001.jpg", Buffer.from([0xff, 0xd8, 0xff, 0xe0]));
  } else {
    // The longer name is a decoy: picking it would parse "decoy" as the chat
    // and leave the page with no messages at all.
    zip.file("WhatsApp Chat with Bob (2).txt", "decoy");
    zip.file("WhatsApp Chat with Bob.txt", chat);
  }

  return {
    name: `${shape}-export.zip`,
    mimeType: "application/zip",
    buffer: await zip.generateAsync({ type: "nodebuffer" }),
  };
};

/** A second export, so the paid chat and the new one are clearly different. */
const otherChatFile = () => {
  const lines = [
    "1/2/21, 09:00 - Messages and calls are end-to-end encrypted.",
  ];
  for (let i = 0; i < 40; i++) {
    const author = i % 2 ? "Alice Smith" : "Bob Jones";
    lines.push(
      `1/${2 + (i % 20)}/21, ${9 + (i % 10)}:15 - ${author}: message ${i} 🎉`,
    );
  }
  return {
    name: "other_chat.txt",
    mimeType: "text/plain",
    buffer: Buffer.from(lines.join("\n"), "utf-8"),
  };
};

/**
 * The coach asks who the reader is and that the chat is theirs before the
 * first question (components/ai/AiCoach.vue): answer both. `me` is one of
 * EXAMPLE_CHAT's people; leave it out when the page already knows.
 */
const passCoachGate = async (coach, me = "Jane Doe") => {
  if (me)
    await coach
      .locator(".coach__gate")
      .getByRole("button", { name: me })
      .click();
  // Ticking it confirms the gate, which then goes: click, not check().
  await coach.getByLabel("I'm part of this chat").click();
  await coach.locator(".coach__gate").waitFor({ state: "detached" });
};

/** The reader stored with the first saved chat on this device. */
const savedMe = (page) =>
  page.evaluate(
    () =>
      new Promise((resolve) => {
        const open = indexedDB.open("whatsanalyze_library");
        open.onerror = () => resolve(null);
        open.onsuccess = () => {
          const db = open.result;
          if (!db.objectStoreNames.contains("chats")) return resolve(null);
          const all = db.transaction("chats").objectStore("chats").getAll();
          all.onsuccess = () => resolve(all.result[0]?.me ?? null);
          all.onerror = () => resolve(null);
        };
      }),
  );

/**
 * On the AI page after a link picked the question: the question on the cloud
 * card, right above the button that answers it, and in view.
 */
const expectAsked = async (page, question) => {
  const asked = page.locator("#ai-cloud .mode-card__asked");
  await expect(asked).toContainText(question);
  await expect(asked).toBeInViewport();
  await expect(page.locator("#ai-cloud .mode-card__btn")).toBeInViewport();
};

/**
 * In the AI flow over the results, a picked question counts down to being
 * sent (pages/tools/ai-chat-analyzer.vue). `cancel` stops it, for the
 * choices instead.
 */
const expectSending = async (page, question, { cancel = false } = {}) => {
  const send = page.getByTestId("ai-flow").locator("#ai-send");
  await expect(send).toContainText(question);
  await expect(send).toContainText(/Sending to the AI in \d s/);
  if (cancel) {
    await send.getByRole("button", { name: "Cancel" }).click();
    await expect(send).toHaveCount(0);
  }
};

/**
 * The site with `wrappedAi` off (nuxt.config.js), the way back: Wrapped's
 * last slide with a button per way of sharing, and no AI slides. Goes with
 * the switch, once that is removed.
 */
const withoutWrappedAi = (page) =>
  page.route(/\/wrapped\//, async (route) => {
    if (route.request().resourceType() !== "document") return route.fallback();
    const response = await route.fetch();
    const body = await response.text();
    expect(body).toContain("wrappedAi:true");
    return route.fulfill({
      response,
      body: body.replace("wrappedAi:true", "wrappedAi:false"),
    });
  });

/**
 * The AI page with `coachPlay` on or off (nuxt.config.js), whichever it was
 * built with. Goes with the switch, once that is removed.
 */
const withCoachPlay = (page, on = true) =>
  page.route(/\/tools\/ai-chat-analyzer/, async (route) => {
    if (route.request().resourceType() !== "document") return route.fallback();
    const response = await route.fetch();
    const body = await response.text();
    const built = /coachPlay:(true|false)/;
    expect(body).toMatch(built);
    return route.fulfill({
      response,
      body: body.replace(built, `coachPlay:${on}`),
    });
  });

/**
 * Whether the New Year's question is in season today (utils/ai/questions.js:
 * 20 December to 15 January). The site decides when it is built, and the
 * tests run against a build from the same day.
 */
const newYearSeason = (date = new Date()) => {
  const day = (date.getMonth() + 1) * 100 + date.getDate();
  return day >= 1220 || day <= 115;
};

module.exports = {
  CONSENT_KEY,
  newYearSeason,
  withoutWrappedAi,
  withCoachPlay,
  preparePage,
  savedMe,
  expectAsked,
  expectSending,
  EXAMPLE_CHAT,
  isWarmup,
  passCoachGate,
  expectAnalysis,
  zipExport,
  STRIPE_CHECKOUT,
  activeSubscription,
  analyzeChat,
  blockThirdParty,
  expect,
  gaEvents,
  otherChatFile,
  paidSession,
  stubCallable,
  stubStreamingCallable,
  stubCallableFailure,
  stubShareStore,
  stubStripeCheckout,
  test,
  tickConsent,
};
