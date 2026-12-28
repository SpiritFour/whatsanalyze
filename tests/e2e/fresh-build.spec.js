/**
 * After a deploy, a visitor who has been here before gets the new version:
 * through the service worker (nuxt.config.js, pwa.workbox) and in a page that
 * was already open (plugins/fresh-build.client.js), without losing what they
 * were doing and without reloading in a loop.
 */
const fs = require("fs");
const http = require("http");
const path = require("path");
const base = require("@playwright/test");
const {
  blockThirdParty,
  EXAMPLE_CHAT,
  expect,
  expectAnalysis,
  test,
} = require("./fixtures");

const DIST = path.resolve(__dirname, "../../dist");
const NEXT = { id: "next-build", timestamp: Date.now() + 60_000 };

/** The page as the next build has it. */
const nextBuild = (html) =>
  html
    .replace(/buildId:"[^"]+"/, `buildId:"${NEXT.id}"`)
    .replace(/builtAt:[^,}]+/, `builtAt:${NEXT.timestamp}`)
    .replace("<body", '<body data-build="next"');

const isNext = (page) =>
  page.evaluate(() => document.body.dataset.build === "next");

/**
 * A site that can be deployed to while a page is open. `site.live` is the
 * build latest.json names, `site.html` whether pages are the new ones: a CDN
 * edge can have the first without the second.
 */
async function deployable(page) {
  const site = { live: false, html: false, documents: [], checks: 0 };
  await page.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.pathname === "/_nuxt/builds/latest.json") {
      site.checks++;
      return site.live ? route.fulfill({ json: NEXT }) : route.fallback();
    }
    const isDocument = request.resourceType() === "document";
    if (isDocument) site.documents.push(url.pathname);
    if (!site.html || url.hostname !== "localhost") return route.fallback();
    if (!isDocument && !url.pathname.endsWith("/")) return route.fallback();
    const response = await route.fetch();
    // Let the page finish its own requests first: WebKit reports one that a
    // reload cuts off as an error on the page.
    if (!isDocument) await page.waitForTimeout(500);
    return route.fulfill({
      response,
      body: nextBuild(await response.text()),
    });
  });
  site.deploy = () => (site.live = site.html = true);
  return site;
}

/** Leave the tab for a while and come back to it. */
const comeBack = async (page) => {
  await page.evaluate(() => {
    const show = (hidden) => {
      Object.defineProperty(document, "hidden", {
        value: hidden,
        configurable: true,
      });
      document.dispatchEvent(new Event("visibilitychange"));
    };
    const now = Date.now;
    show(true);
    Date.now = () => now() + 5 * 60_000;
    show(false);
  });
};

// Long enough for a reload to have started, were there one.
const settle = (page) => page.waitForTimeout(2000);

const footerLink = (page, href) => page.locator(`footer a[href="${href}"]`);

test.describe("a page from an earlier build", () => {
  test("reloads once when it was just opened @ios", async ({ page }) => {
    const site = await deployable(page);
    site.deploy();
    site.html = false;
    // The browser's cached copy first, the server's from then on.
    page.once("domcontentloaded", () => (site.html = true));

    await page.goto("/");
    await expect.poll(() => isNext(page).catch(() => false)).toBe(true);
    await settle(page);

    expect(site.documents).toEqual(["/", "/"]);
  });

  test("reloads when someone comes back to it unused @ios", async ({
    page,
  }) => {
    const site = await deployable(page);
    await page.goto("/");
    await expect.poll(() => site.checks).toBe(1);

    site.deploy();
    await comeBack(page);

    await expect.poll(() => isNext(page).catch(() => false)).toBe(true);
    expect(site.documents).toEqual(["/", "/"]);
  });

  test("reloads when Safari's back brings it back as it was @ios", async ({
    page,
  }) => {
    const site = await deployable(page);
    await page.goto("/");
    await expect.poll(() => site.checks).toBe(1);

    site.deploy();
    await page.evaluate(() => {
      const now = Date.now;
      Date.now = () => now() + 5 * 60_000;
      window.dispatchEvent(
        new PageTransitionEvent("pageshow", { persisted: true }),
      );
    });

    await expect.poll(() => isNext(page).catch(() => false)).toBe(true);
  });

  test("doesn't reload while the server still has the old page @ios", async ({
    page,
  }) => {
    const site = await deployable(page);
    site.live = true; // but not the HTML

    await page.goto("/");
    await expect.poll(() => site.checks).toBe(1);
    await comeBack(page);
    await expect.poll(() => site.checks).toBe(2);
    await settle(page);
    expect(site.documents).toEqual(["/"]);

    // And links go on working, from the page's own scripts.
    await footerLink(page, "/impressum/").click();
    await expect(page).toHaveURL(/\/impressum\/$/);
    expect(site.documents).toEqual(["/"]);
  });

  test("tries a build only once, even if the reload brings the old page @ios", async ({
    page,
  }) => {
    const site = await deployable(page);
    // What the page fetches is new; what it is loaded with stays old.
    await page.route("**/", async (route) => {
      if (route.request().resourceType() === "document") {
        site.html = false;
        await route.fallback();
      } else {
        site.html = true;
        await route.fallback();
      }
    });
    site.live = true;

    await page.goto("/");
    await expect.poll(() => site.documents.length).toBe(2);
    await expect.poll(() => site.checks).toBe(2);
    await comeBack(page);
    await expect.poll(() => site.checks).toBe(3);
    await settle(page);

    expect(site.documents).toEqual(["/", "/"]);
  });

  test("keeps an uploaded chat, now and on the next link @ios", async ({
    page,
  }) => {
    const site = await deployable(page);
    await page.goto("/");
    await page.locator("#uploadmytextfile").first().setInputFiles(EXAMPLE_CHAT);
    await expectAnalysis(page);

    site.deploy();
    await comeBack(page);
    await expect.poll(() => site.checks).toBe(2);
    await settle(page);
    expect(site.documents).toEqual(["/"]);
    await expectAnalysis(page);

    await footerLink(page, "/tools/ai-chat-analyzer/").click();
    await expect(page).toHaveURL(/\/tools\/ai-chat-analyzer\//);
    await settle(page);
    expect(site.documents).toEqual(["/"]);
  });

  test("keeps an open dialog @ios", async ({ page }) => {
    const site = await deployable(page);
    await page.goto("/");
    await expect.poll(() => site.checks).toBe(1);
    // Opened by the page itself, so not by a click that would count too.
    await page.evaluate(() => {
      const dialog = document.createElement("dialog");
      document.body.append(dialog);
      dialog.showModal();
    });

    site.deploy();
    await comeBack(page);
    await expect.poll(() => site.checks).toBe(2);
    await settle(page);
    expect(site.documents).toEqual(["/"]);
  });

  for (const address of ["/subscribe/", "/results/", "/?session_id=cs_test"]) {
    test(`never reloads ${address}`, async ({ page }) => {
      const site = await deployable(page);
      await page.goto(address);
      await expect.poll(() => site.checks).toBe(1);

      site.deploy();
      await comeBack(page);
      await expect.poll(() => site.checks).toBe(2);
      await settle(page);
      expect(site.documents).toHaveLength(1);
    });
  }

  test("loads the new build with the next link when it is being read @ios", async ({
    page,
  }) => {
    const site = await deployable(page);
    await page.goto("/");
    await expect.poll(() => site.checks).toBe(1);

    site.deploy();
    await comeBack(page);
    // Reading on before the check has answered.
    await page.evaluate(() => window.dispatchEvent(new Event("wheel")));
    await expect.poll(() => site.checks).toBe(2);
    await settle(page);
    expect(site.documents).toEqual(["/"]);

    await footerLink(page, "/impressum/").click();
    await expect(page).toHaveURL(/\/impressum\/$/);
    await expect.poll(() => isNext(page).catch(() => false)).toBe(true);
    expect(site.documents).toEqual(["/", "/impressum/"]);
  });
});

// Not the shared `test` fixture: WebKit reports every request that fails while
// the server is away as an error on the page.
base.test.describe("with the service worker installed", () => {
  base.test.use({ serviceWorkers: "allow" });

  const TYPES = {
    ".css": "text/css",
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript",
    ".json": "application/json",
    ".svg": "image/svg+xml",
  };

  /** The built site with GitHub Pages' headers, on a server that can go away. */
  async function hostSite() {
    const site = { deployed: false };
    const server = http.createServer((request, response) => {
      const { pathname } = new URL(request.url, "http://localhost");
      const file = path.join(
        DIST,
        pathname.endsWith("/") ? `${pathname}index.html` : pathname,
      );
      if (!fs.existsSync(file)) return response.writeHead(404).end();
      if (fs.statSync(file).isDirectory()) {
        return response.writeHead(301, { location: `${pathname}/` }).end();
      }
      const type = TYPES[path.extname(file)] ?? "application/octet-stream";
      let body = fs.readFileSync(file);
      if (site.deployed && file.endsWith(".html")) {
        body = nextBuild(body.toString());
      }
      response.writeHead(200, {
        "content-type": type,
        "cache-control": "max-age=600",
      });
      response.end(body);
    });
    const port = 4310 + base.test.info().parallelIndex;
    await new Promise((resolve, reject) => {
      server.once("error", reject);
      server.listen(port, resolve);
    });
    site.url = `http://localhost:${port}`;
    site.stop = () => {
      server.closeAllConnections();
      return new Promise((resolve) => server.close(resolve));
    };
    return site;
  }

  base.test(
    "a new deploy shows on the first visit, and the home page still opens offline @ios",
    async ({ page }) => {
      await blockThirdParty(page);
      // Up before it is left: WebKit counts scripts cut off by leaving as
      // failed, and the page then reloads itself (config/stale-asset-reload.js).
      const open = async (url) => {
        await page.goto(url);
        await page.waitForFunction(
          () => document.documentElement.dataset.hydrated === "true",
        );
      };
      const site = await hostSite();
      try {
        await open(`${site.url}/`);
        await page.waitForFunction(
          () => navigator.serviceWorker.controller !== null,
          null,
          { timeout: 30_000 },
        );
        await open(`${site.url}/about/`);

        site.deployed = true;
        // latest.json still names the old build here, so this is the worker's
        // doing, for a precached page and for one the browser has cached.
        for (const address of ["/", "/about/", "/about"]) {
          await open(site.url + address);
          expect(await isNext(page), address).toBe(true);
        }
      } finally {
        await site.stop();
      }
      await open(`${site.url}/`);
      await expect(page.locator("#dropzone-slot")).toBeVisible();
      // Never visited: from the precache.
      await open(`${site.url}/pwa-results/`);
      await expect(page).toHaveURL(/\/pwa-results\/$/);
    },
  );
});
