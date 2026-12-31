/**
 * A browser holding a page from before a deploy (GitHub Pages lets it keep
 * the HTML for 10 minutes; an open tab keeps it for as long as it is open)
 * asks for scripts under names the new build does not have. On 8 Dec 2026
 * that left the home page drawn but dead: the entry script 404ed, and with
 * it everything that could have noticed.
 *
 * On 11 Dec 2026 the same happened to the translations: the page asked for
 * its build's messages, got a 404 and showed every text as its key.
 *
 * The deploy now keeps the previous builds' scripts and translations for a week
 * (scripts/keep-previous-assets.js, tested with jest). These tests are for
 * when that is not enough: the page has to load itself again, once.
 *
 * Not the shared `test` fixture: its goto waits for a page to hydrate, and
 * one of these pages never does.
 */
const { test, expect } = require("@playwright/test");
const {
  activeSubscription,
  blockThirdParty,
  expectAnalysis,
  stubCallable,
} = require("./fixtures");

const RELOAD_PARAM = "_reload";

/**
 * Serves the HTML the way a browser that kept a page from the previous deploy
 * has it: naming scripts and styles the server does not have. `stale(url)`
 * says which document requests get it; the rest get today's HTML. Returns the
 * document URLs the page asked for.
 */
async function servePreviousDeploy(page, stale) {
  const documents = [];
  await page.route("**/*", async (route) => {
    const request = route.request();
    if (request.resourceType() !== "document") return route.fallback();
    const url = new URL(request.url());
    documents.push(url.pathname + url.search);
    if (!stale(url)) return route.fallback();
    const response = await route.fetch();
    const html = await response.text();
    return route.fulfill({
      response,
      body: html.replaceAll("/_nuxt/", "/_nuxt/previous-deploy/"),
    });
  });
  return documents;
}

const isHydrated = (page) =>
  page.evaluate(() => document.documentElement.dataset.hydrated === "true");

const reloaded = (documents) =>
  documents.some((doc) => doc.includes(`${RELOAD_PARAM}=`));

/**
 * Answers the translations (/_i18n/<hash>/<locale>/messages.json) with a 404
 * while `gone(documents)` says so, the way the server answers a page from an
 * earlier build once a deploy took that build's translations away. Returns
 * the document URLs the page asked for.
 */
async function loseTranslations(page, gone) {
  const documents = [];
  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (request.resourceType() === "document") {
      documents.push(url.pathname + url.search);
    } else if (url.pathname.startsWith("/_i18n/") && gone(documents)) {
      return route.fulfill({ status: 404, body: "" });
    }
    return route.fallback();
  });
  return documents;
}

// What a page without its translations shows instead of its texts.
const TRANSLATION_KEY = /homeLanding\.|toolDropzone\.|seo\./;

test.describe("a page from before a deploy", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem("i18n_redirected", "en");
    });
    await blockThirdParty(page);
  });

  test("loads itself again when its scripts are gone, and works @ios", async ({
    page,
  }) => {
    const documents = await servePreviousDeploy(
      page,
      (url) => !url.searchParams.has(RELOAD_PARAM),
    );

    await page.goto("/");
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );

    expect(documents).toHaveLength(2);
    expect(documents[0]).toBe("/");
    expect(documents[1]).toMatch(new RegExp(`^/\\?${RELOAD_PARAM}=\\d+$`));
    // The cache-busting query is gone again before anything could keep it.
    expect(new URL(page.url()).search).toBe("");
    // And the page works: the sample chat analyses.
    await page
      .locator("#dropzone-slot .file-handler")
      .getByRole("button", { name: "See a sample chat" })
      .click();
    await expectAnalysis(page);
  });

  test("still logs in from a link when it has to load again", async ({
    page,
  }) => {
    const documents = await servePreviousDeploy(
      page,
      (url) => !url.searchParams.has(RELOAD_PARAM),
    );
    await stubCallable(page, "verifySubscription", activeSubscription());

    await page.goto("/subscribe/?token=sub_test123&email=a@example.com");
    await expect(
      page.getByRole("heading", { name: /your subscription is active/i }),
    ).toBeVisible();
    expect(documents).toHaveLength(2);
    expect(new URL(page.url()).search).toBe("");
  });

  test("tries that only once @ios", async ({ page }) => {
    // Even the fresh HTML names missing scripts: a broken deploy.
    const documents = await servePreviousDeploy(page, () => true);

    await page.goto("/");
    await expect.poll(() => documents.length).toBe(2);
    await page.waitForLoadState("load");
    // Long enough for a third load to have started, were there one.
    await page.waitForTimeout(3000);

    expect(documents).toHaveLength(2);
    expect(await isHydrated(page)).toBe(false);
  });

  test("a missing background Sentry script leaves the page usable @ios", async ({
    page,
  }) => {
    const documents = await servePreviousDeploy(page, () => false);
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    let blocked = false;
    await page.route("**/_nuxt/*.js", async (route) => {
      if (blocked) return route.fallback();
      const response = await route.fetch();
      // Find the SDK by its global, independent of the build's chunk names.
      if ((await response.text()).includes("__SENTRY__")) {
        blocked = true;
        return route.fulfill({ status: 404, body: "" });
      }
      return route.fulfill({ response });
    });

    await page.goto("/");
    await expect.poll(() => blocked).toBe(true);
    // This route also reports errors to Sentry. It must load without it.
    await page.locator('footer a[href="/tools/ai-chat-analyzer/"]').click();
    await expect(page).toHaveURL(/\/tools\/ai-chat-analyzer\/$/);
    await expect(
      page.getByRole("button", { name: "See a sample chat" }),
    ).toBeVisible();
    expect(documents).toEqual(["/"]);
    expect(errors).toEqual([]);
  });

  test("loads a page again whose route script went missing after it started @ios", async ({
    page,
  }) => {
    let failing = false;
    const documents = [];
    await page.route("**/*", async (route) => {
      const request = route.request();
      if (request.resourceType() === "document") {
        const url = new URL(request.url());
        documents.push(url.pathname + url.search);
        failing = false;
        return route.fallback();
      }
      if (failing && new URL(request.url()).pathname.startsWith("/_nuxt/")) {
        return route.fulfill({ status: 404, body: "" });
      }
      return route.fallback();
    });

    await page.goto("/");
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );
    // A new deploy replaced every script the page has not loaded yet.
    failing = true;
    // Off-screen in the footer, so its page's script was not prefetched.
    await page.evaluate(() => {
      window
        .useNuxtApp()
        .$router.push("/impressum/")
        .catch(() => {});
    });

    await expect.poll(() => documents.length).toBe(2);
    expect(documents[1]).toMatch(
      new RegExp(`^/impressum/\\?${RELOAD_PARAM}=\\d+$`),
    );
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );
    await expect(page).toHaveURL(/\/impressum\/$/);
  });

  test("keeps an analysed chat when a link's page script fails to prefetch @ios", async ({
    page,
  }) => {
    let failing = false;
    const documents = [];
    await page.route("**/*", async (route) => {
      const request = route.request();
      if (request.resourceType() === "document") {
        const url = new URL(request.url());
        documents.push(url.pathname + url.search);
        return route.fallback();
      }
      if (failing && new URL(request.url()).pathname.startsWith("/_nuxt/")) {
        return route.fulfill({ status: 404, body: "" });
      }
      return route.fallback();
    });

    await page.goto("/");
    // This test starts with a working analysis. Wait for the sample button's
    // handler before simulating a deploy that breaks the later prefetch.
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );
    await page
      .locator("#dropzone-slot .file-handler")
      .getByRole("button", { name: "See a sample chat" })
      .click();
    await expectAnalysis(page);
    // A deploy replaced every script the page has not loaded yet, and a link
    // scrolled into view prefetches its page, the way NuxtLink does. A page
    // no link on / points to, so an idle prefetch can't have loaded it first.
    failing = true;
    const prefetchFailed = await page.evaluate(async () => {
      const nuxtApp = window.useNuxtApp();
      const path = "/wrapped/subscription/canceled/";
      nuxtApp.callHook("link:prefetch", path);
      const { matched } = nuxtApp.$router.resolve(path);
      try {
        await matched[0].components.default();
        return false;
      } catch {
        return true;
      }
    });
    expect(prefetchFailed).toBe(true);
    // Long enough for a reload to have started, were there one.
    await page.waitForTimeout(3000);

    expect(documents).toEqual(["/"]);
    await expectAnalysis(page);
  });

  test("loads itself again when its translations are gone, and shows texts, not keys @ios", async ({
    page,
  }) => {
    // Gone until the page asks for itself under a URL no cache has seen:
    // that brings today's HTML, which names translations the server has.
    const documents = await loseTranslations(page, (docs) => !reloaded(docs));

    await page.goto("/");
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );

    expect(documents).toHaveLength(2);
    expect(documents[1]).toMatch(new RegExp(`^/\\?${RELOAD_PARAM}=\\d+$`));
    expect(new URL(page.url()).search).toBe("");
    await expect(page).not.toHaveTitle(TRANSLATION_KEY);
    await expect(page.locator("main")).not.toContainText(TRANSLATION_KEY);
    await expect(
      page
        .locator("#dropzone-slot .file-handler")
        .getByRole("button", { name: "See a sample chat" }),
    ).toBeVisible();
  });

  test("tries that only once when the translations stay gone @ios", async ({
    page,
  }) => {
    const documents = await loseTranslations(page, () => true);

    await page.goto("/");
    await expect.poll(() => documents.length).toBe(2);
    // Neither a loop of reloads nor a page of keys: the texts the page came
    // with stay on screen.
    await page.waitForTimeout(3000);

    expect(documents).toHaveLength(2);
    await expect(page.locator("main")).not.toContainText(TRANSLATION_KEY);
    await expect(page.locator("footer")).not.toContainText(/footer\./);
  });

  test("waits out a connection that drops, without a reload or keys @ios", async ({
    page,
  }) => {
    let online = false;
    let asked = 0;
    const documents = [];
    page.on("request", (request) => {
      if (request.resourceType() === "document") documents.push(request.url());
    });
    await page.route("**/_i18n/**", (route) => {
      asked++;
      return online ? route.fallback() : route.abort("connectionreset");
    });

    await page.goto("/");
    // The app's own tries, and at least two of the recovery's.
    await expect.poll(() => asked).toBeGreaterThan(3);
    await expect(page.locator("main")).not.toContainText(TRANSLATION_KEY);
    await expect(page.locator("footer")).not.toContainText(/footer\./);
    expect(await isHydrated(page)).toBe(false);

    online = true;
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );
    expect(documents).toHaveLength(1);
    await expect(page.locator("main")).not.toContainText(TRANSLATION_KEY);
    await page
      .locator("#dropzone-slot .file-handler")
      .getByRole("button", { name: "See a sample chat" })
      .click();
    await expectAnalysis(page);
  });

  test("loads a page again whose new language's translations are gone", async ({
    page,
  }) => {
    let deployed = false;
    const documents = await loseTranslations(
      page,
      (docs) => deployed && !reloaded(docs),
    );

    await page.goto("/");
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );
    // A deploy took the translations away while the page was open, and the
    // visitor switches to a language the page has not loaded yet.
    deployed = true;
    await page.evaluate(() => {
      window
        .useNuxtApp()
        .$router.push("/de/")
        .catch(() => {});
    });

    await expect.poll(() => documents.length).toBe(2);
    expect(documents[1]).toMatch(new RegExp(`^/de/\\?${RELOAD_PARAM}=\\d+$`));
    await page.waitForFunction(
      () => document.documentElement.dataset.hydrated === "true",
    );
    await expect(page).toHaveURL(/\/de\/$/);
    await expect(page.locator("main")).not.toContainText(TRANSLATION_KEY);
  });
});
