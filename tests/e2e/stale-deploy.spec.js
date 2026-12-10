/**
 * A browser holding a page from before a deploy (GitHub Pages lets it keep
 * the HTML for 10 minutes; an open tab keeps it for as long as it is open)
 * asks for scripts under names the new build does not have. On 8 Dec 2026
 * that left the home page drawn but dead: the entry script 404ed, and with
 * it everything that could have noticed.
 *
 * The deploy now keeps the previous builds' scripts for a week
 * (scripts/keep-previous-assets.js, tested with jest). These tests are for
 * when that is not enough: the page has to load itself again, once.
 *
 * Not the shared `test` fixture: its goto waits for a page to hydrate, and
 * one of these pages never does.
 */
const { test, expect } = require("@playwright/test");
const { blockThirdParty, expectAnalysis } = require("./fixtures");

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
      .getByRole("button", { name: "Or see a sample chat first" })
      .click();
    await expectAnalysis(page);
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
});
