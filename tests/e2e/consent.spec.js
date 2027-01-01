/**
 * The analytics banner: nothing of Google's before a yes, GA after it,
 * nothing after a no, and the answer kept and changeable.
 *
 * GA never loads in the local build the suite runs against, so these tests
 * turn the plugin on (`__waAnalyticsTest`) and answer gtag.js themselves with
 * a stand-in that only does what matters here: it writes the _ga cookies the
 * real one would. No request leaves the machine.
 */
const {
  CONSENT_KEY,
  analyzeChat,
  expect,
  gaEvents,
  test,
} = require("./fixtures");

test.use({ consent: null });

const GOOGLE = /googletagmanager\.com|google-analytics\.com/;

/** What gtag.js does as far as these tests can see: set its cookies. */
const FAKE_GTAG = `
  window.__fakeGtagLoads = (window.__fakeGtagLoads || 0) + 1;
  document.cookie = "_ga=GA1.1.1234567890.1700000000; path=/";
  document.cookie = "_ga_XYC2EWGZZ3=GS2.1.s1700000123$o1$g0; path=/";
`;

/**
 * Turn GA on for the local build and record every request that would have
 * gone to Google. Registered after the fixture's blocking routes, so these
 * win.
 */
const watchGoogle = async (page) => {
  const requests = [];
  page.on("request", (request) => {
    if (GOOGLE.test(request.url())) requests.push(request.url());
  });
  await page.addInitScript(() => {
    window.__waAnalyticsTest = true;
  });
  await page.route("**://www.googletagmanager.com/**", (route) =>
    route.fulfill({
      contentType: "text/javascript",
      headers: { "access-control-allow-origin": "*" },
      body: FAKE_GTAG,
    }),
  );
  return requests;
};

const gaCookies = async (page) =>
  (await page.context().cookies())
    .map((cookie) => cookie.name)
    .filter((name) => /^_ga/.test(name));

const storedChoice = (page) =>
  page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? "null")?.analytics,
    CONSENT_KEY,
  );

/** Every gtag command the page queued, as arrays. */
const gtagCalls = (page) =>
  page.evaluate(() =>
    (window.dataLayer || []).map((call) => JSON.parse(JSON.stringify(call))),
  );

const banner = (page) => page.getByTestId("consent-banner");

test.describe("before an answer", () => {
  test("asks, with no and yes side by side and the same size", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(banner(page)).toBeVisible();
    await expect(banner(page)).toContainText("Google Analytics");
    await expect(
      banner(page).getByRole("link", { name: "Privacy policy" }),
    ).toHaveAttribute("href", /\/impressum\/?#google-analytics$/);

    const reject = await page.getByTestId("consent-reject").boundingBox();
    const accept = await page.getByTestId("consent-accept").boundingBox();
    expect(reject.width).toBeCloseTo(accept.width, 0);
    expect(reject.height).toBeCloseTo(accept.height, 0);
    expect(reject.y).toBeCloseTo(accept.y, 0);
  });

  test("loads nothing from Google and queues nothing to send later", async ({
    page,
  }) => {
    const google = await watchGoogle(page);
    await page.goto("/");
    await expect(banner(page)).toBeVisible();

    // Things that track events, while the question is still open.
    await analyzeChat(page);

    expect(google).toEqual([]);
    expect(await gaCookies(page)).toEqual([]);
    expect(await gaEvents(page)).toEqual([]);
    expect(await page.evaluate(() => typeof window.gtag)).toBe("undefined");

    // A yes now loads GA, without the events from before it.
    await page.getByTestId("consent-accept").click();
    await expect.poll(() => google.length).toBeGreaterThan(0);
    expect(await gaEvents(page)).toEqual([]);
  });
});

test.describe("accepting", () => {
  test("loads GA in Consent Mode, with the page's content group", async ({
    page,
  }) => {
    const google = await watchGoogle(page);
    await page.goto("/");
    await page.getByTestId("consent-accept").click();

    await expect(banner(page)).toBeHidden();
    await expect
      .poll(() => google)
      .toContainEqual(
        expect.stringContaining("googletagmanager.com/gtag/js?id=G-XYC2EWGZZ3"),
      );
    await expect.poll(() => gaCookies(page)).toEqual(["_ga", "_ga_XYC2EWGZZ3"]);
    expect(await storedChoice(page)).toBe("granted");

    // Denied by default, as the first thing gtag.js reads; then analytics
    // only, never the ad signals; then the config that sends the page_view.
    const calls = await gtagCalls(page);
    expect(calls[0]).toEqual({
      0: "consent",
      1: "default",
      2: {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied",
      },
    });
    expect(calls[1]).toEqual({
      0: "consent",
      1: "update",
      2: {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "granted",
      },
    });
    expect(calls).toContainEqual({
      0: "config",
      1: "G-XYC2EWGZZ3",
      2: { content_group: "/", clean_path: "/" },
    });

    // And from here on, events are queued for it.
    await analyzeChat(page);
    expect((await gaEvents(page)).map((event) => event.name)).toContain(
      "chat_analyzed",
    );
  });

  test("is remembered: after a reload GA loads without asking", async ({
    page,
  }) => {
    const google = await watchGoogle(page);
    await page.goto("/");
    await page.getByTestId("consent-accept").click();
    await expect.poll(() => google.length).toBeGreaterThan(0);

    google.length = 0;
    await page.reload();
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );
    await expect.poll(() => google.length).toBeGreaterThan(0);
    // Give a banner that should not come the time it would have taken.
    await page.waitForTimeout(500);
    await expect(banner(page)).toHaveCount(0);
  });
});

test.describe("rejecting", () => {
  test("loads nothing, now or after a reload", async ({ page }) => {
    const google = await watchGoogle(page);
    await page.goto("/");
    await page.getByTestId("consent-reject").click();
    await expect(banner(page)).toBeHidden();
    expect(await storedChoice(page)).toBe("denied");

    await analyzeChat(page);
    await page.reload();
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );
    await page.waitForTimeout(500);
    await expect(banner(page)).toHaveCount(0);

    expect(google).toEqual([]);
    expect(await gaCookies(page)).toEqual([]);
    expect(await gaEvents(page)).toEqual([]);
    expect(await storedChoice(page)).toBe("denied");
  });

  test("removes the _ga cookies of a visit from before the banner", async ({
    page,
  }) => {
    await watchGoogle(page);
    await page.context().addCookies([
      {
        name: "_ga",
        value: "GA1.1.1234567890.1700000000",
        url: "http://localhost:4173",
      },
    ]);
    await page.goto("/");
    await page.getByTestId("consent-reject").click();
    await expect.poll(() => gaCookies(page)).toEqual([]);
  });
});

test.describe("cookie settings in the footer", () => {
  test("withdrawing consent also stops analytics in another open tab", async ({
    page,
  }) => {
    await watchGoogle(page);
    await page.goto("/");
    await page.getByTestId("consent-accept").click();
    await expect.poll(() => gaCookies(page)).toHaveLength(2);

    const other = await page.context().newPage();
    await watchGoogle(other);
    await other.goto("/impressum/");
    await other.waitForFunction(() => window.__fakeGtagLoads === 1);
    await other.getByTestId("consent-settings-policy").click();
    await other.getByTestId("consent-reject").click();

    await expect
      .poll(() => page.evaluate(() => window["ga-disable-G-XYC2EWGZZ3"]))
      .toBe(true);
    await page.getByTestId("consent-settings").click();
    await expect(banner(page)).toContainText("Currently: rejected.");
    expect(await gaCookies(page)).toEqual([]);
    await other.close();
  });

  test("bring the banner back, and a no takes the yes back", async ({
    page,
  }) => {
    const google = await watchGoogle(page);
    await page.goto("/");
    await page.getByTestId("consent-accept").click();
    await expect.poll(() => gaCookies(page)).toHaveLength(2);

    await page.getByTestId("consent-settings").click();
    await expect(banner(page)).toBeVisible();
    await expect(banner(page)).toBeFocused();
    await expect(banner(page)).toContainText("Currently: accepted.");

    await page.getByTestId("consent-reject").click();
    await expect(banner(page)).toBeHidden();
    expect(await storedChoice(page)).toBe("denied");
    await expect.poll(() => gaCookies(page)).toEqual([]);
    // gtag.js can't be unloaded: GA's own opt-out switch stops it, after a
    // last consent update that denies analytics.
    expect(await page.evaluate(() => window["ga-disable-G-XYC2EWGZZ3"])).toBe(
      true,
    );
    const calls = await gtagCalls(page);
    expect(calls.at(-1)).toEqual({
      0: "consent",
      1: "update",
      2: expect.objectContaining({ analytics_storage: "denied" }),
    });

    // Nothing is queued after the no.
    const before = calls.length;
    await analyzeChat(page);
    expect((await gtagCalls(page)).length).toBe(before);

    // And the next visit loads nothing.
    google.length = 0;
    await page.reload();
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );
    await page.waitForTimeout(500);
    expect(google).toEqual([]);
  });

  test("share the answer between Wrapped and the privacy page", async ({
    page,
  }) => {
    await page.goto("/wrapped/");
    await page.getByTestId("consent-reject").click();
    await expect(banner(page)).toBeHidden();

    await page.getByTestId("consent-settings").click();
    await expect(banner(page)).toBeFocused();
    await expect(banner(page)).toContainText("Currently: rejected.");
    await page.getByTestId("consent-accept").click();
    expect(await storedChoice(page)).toBe("granted");

    // The privacy policy has a way back to it of its own.
    await page.goto("/impressum/");
    await expect(banner(page)).toHaveCount(0);
    await page.getByTestId("consent-settings-policy").click();
    await expect(banner(page)).toContainText("Currently: accepted.");
  });

  test("are on a page with only the legal links too", async ({ page }) => {
    await page.goto("/cancel/");
    await page.getByTestId("consent-reject").click();
    await expect(page.locator(".site-footer__top")).toHaveCount(0);

    await page.getByTestId("consent-settings").click();
    await expect(banner(page)).toBeFocused();
    await expect(banner(page)).toContainText("Currently: rejected.");
  });
});

test.describe("on a phone", () => {
  // The home page's upload buttons sit just above the bottom of a phone's
  // screen; a banner taller than this would cover them.
  test("stays a short bar along the bottom @mobile", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "a corner card on wide screens");
    await page.goto("/");
    await expect(banner(page)).toBeVisible();
    const viewport = page.viewportSize();
    const box = await banner(page).boundingBox();
    expect(box.height).toBeLessThanOrEqual(170);
    expect(box.y + box.height).toBeLessThanOrEqual(viewport.height);
    expect(box.y + box.height).toBeGreaterThan(viewport.height - 20);
  });
});

test.describe("in other languages", () => {
  test("speaks the visitor's language", async ({ page }) => {
    await page.goto("/de/");
    await expect(page.getByTestId("consent-reject")).toHaveText("Ablehnen");
    await expect(page.getByTestId("consent-accept")).toHaveText("Akzeptieren");
    await expect(page.getByTestId("consent-settings")).toHaveText(
      "Datenschutz-Einstellungen",
    );
  });
});
