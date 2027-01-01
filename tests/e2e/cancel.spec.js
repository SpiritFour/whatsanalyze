/**
 * Cancelling a subscription without a login: the link on every page, the one
 * page behind it, and what must not be on it.
 */
const fs = require("fs");
const {
  activeSubscription,
  expect,
  gaEvents,
  stubCallable,
  stubCallableFailure,
  test,
} = require("./fixtures");
const { localeCodes } = require("../../config/routes.js");

const RECEIVED = "2027-01-02T13:04:05.000Z";

const fillIn = async (page, { contract = "ultra" } = {}) => {
  await page.locator(`input[name="contract"][value="${contract}"]`).check();
  await page.locator('input[name="name"]').fill("Mia Muster");
  await page.locator('input[name="email"]').fill("mia@example.test");
};
const confirmButton = (page) => page.locator("[data-cancel-form] button");

const logIn = (page) =>
  page.addInitScript(
    (subscription) =>
      localStorage.setItem(
        "subscription",
        JSON.stringify({ subscription, isVerified: true }),
      ),
    activeSubscription({
      email: "alex@example.test",
      subscriptionId: "sub_ultra",
      plan: "ultra",
    }),
  );

test.describe("cancelling a subscription", () => {
  test("is one link away on every page, without a login @mobile", async ({
    page,
  }) => {
    for (const [path, label, target] of [
      ["/", "Cancel contracts here", "/cancel/"],
      ["/subscribe/", "Cancel contracts here", "/cancel/"],
      ["/wrapped/", "Cancel contracts here", "/cancel/"],
      ["/withdrawal/", "Cancel contracts here", "/cancel/"],
      ["/cancel/", "Cancel contracts here", "/cancel/"],
      ["/de/impressum/", "Verträge hier kündigen", "/de/cancel/"],
      ["/de/", "Verträge hier kündigen", "/de/cancel/"],
    ]) {
      await page.goto(path);
      const link = page.locator("[data-cancel-link]");
      await expect(link).toHaveText(label);
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", target);
    }
    await page.locator("[data-cancel-link]").click();
    await expect(page).toHaveURL(/\/de\/cancel\/$/);
    // Straight to the page with the button, nothing in between.
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Vertrag kündigen",
    );
    await expect(confirmButton(page)).toHaveText("jetzt kündigen");
  });

  test("can't be tapped by mistake for withdrawing @mobile", async ({
    page,
  }) => {
    await page.goto("/de/");
    const [cancel, withdraw] = ["cancel", "withdraw"].map((name) =>
      page.locator(`[data-${name}-link]`),
    );
    for (const link of [cancel, withdraw]) {
      await expect(link).toHaveCSS("font-weight", "700");
      await expect(link).toHaveCSS("text-decoration-line", "underline");
      expect((await link.boundingBox()).height).toBeGreaterThanOrEqual(44);
    }
    const [a, b] = [await cancel.boundingBox(), await withdraw.boundingBox()];
    const gap = Math.max(b.x - (a.x + a.width), b.y - (a.y + a.height));
    // Nearly a finger's width of nothing between the two.
    expect(gap).toBeGreaterThanOrEqual(40);
  });

  test("takes one page and one tap, and leaves something to keep @mobile", async ({
    page,
  }) => {
    const sent = await stubCallable(page, "submitCancellation", {
      receivedAt: RECEIVED,
    });
    await page.goto("/de/cancel/");
    await fillIn(page);
    await page.locator('input[name="reference"]').fill("sub_1");
    await confirmButton(page).click();

    const done = page.locator("[data-cancel-done]");
    for (const text of [
      "Deine Kündigung ist eingegangen",
      "2. Januar 2027",
      "14:04",
      "Hiermit kündige ich meinen Vertrag über WhatsAnalyze Ultra ordentlich.",
      "Mia Muster",
      "mia@example.test",
      "sub_1",
      "zum nächstmöglichen Zeitpunkt",
      "„jetzt kündigen“",
    ]) {
      await expect(done).toContainText(text);
    }
    await expect(page.locator("[data-cancel-form]")).toHaveCount(0);
    expect(sent.map((call) => call.postDataJSON().data)).toEqual([
      {
        kind: "ordinary",
        reason: "",
        name: "Mia Muster",
        email: "mia@example.test",
        contract: "ultra",
        reference: "sub_1",
        endDate: "",
        locale: "de",
      },
    ]);

    const [download] = await Promise.all([
      page.waitForEvent("download"),
      done.getByRole("button", { name: "Kündigung speichern" }).click(),
    ]);
    expect(download.suggestedFilename()).toBe("whatsanalyze-2027-01-02.txt");
    const file = fs.readFileSync(await download.path(), "utf8");
    for (const text of [
      "Hiermit kündige ich meinen Vertrag über WhatsAnalyze Ultra ordentlich.",
      "Name: Mia Muster",
      "Vertragsende: zum nächstmöglichen Zeitpunkt",
      "2. Januar 2027 um 14:04",
      "Abgegeben mit der Schaltfläche „jetzt kündigen“",
    ]) {
      expect(file).toContain(text);
    }

    // Nothing of it in the address, nor in analytics.
    expect(page.url()).toMatch(/\/de\/cancel\/$/);
    const events = await gaEvents(page);
    expect(
      events
        .filter((e) => e.name === "cancellation_form")
        .map(({ params: { step, mode } }) => [step, mode]),
    ).toEqual([["sent", "ordinary"]]);
    expect(JSON.stringify(events)).not.toMatch(/Mia|example\.test|sub_1/);
  });

  test("asks for a reason only for good cause, and for a day only if wanted", async ({
    page,
  }) => {
    const sent = await stubCallable(page, "submitCancellation", {
      receivedAt: RECEIVED,
    });
    await page.goto("/cancel/");
    const names = (selector) =>
      page
        .locator(`[data-cancel-form] :is(input, textarea)${selector}`)
        .evaluateAll((fields) => [...new Set(fields.map((f) => f.name))]);
    // The fields the law names, and no others.
    expect(await names("")).toEqual([
      "contract",
      "reference",
      "name",
      "email",
      "kind",
      "end",
    ]);
    expect(await names(":required")).toEqual(["contract", "name", "email"]);
    await expect(page.locator('input[value="ordinary"]')).toBeChecked();
    await expect(page.locator('input[value="earliest"]')).toBeChecked();

    await confirmButton(page).click();
    await fillIn(page, { contract: "pro" });
    await page.locator('input[value="good_cause"]').check();
    await confirmButton(page).click();
    await page.locator("textarea").fill("It never worked");
    await page.locator('input[value="date"]').check();
    await confirmButton(page).click();
    await page.locator('input[name="endDate"]').fill("2020-01-01");
    await confirmButton(page).click();
    // Each time something was missing or in the past.
    expect(sent).toHaveLength(0);

    await page.locator('input[name="endDate"]').fill("2099-03-31");
    await confirmButton(page).click();
    const done = page.locator("[data-cancel-done]");
    for (const text of ["for good cause", "It never worked", "March 31, 2099"])
      await expect(done).toContainText(text);
    expect(sent[0].postDataJSON().data).toMatchObject({
      kind: "good_cause",
      reason: "It never worked",
      endDate: "2099-03-31",
      contract: "pro",
      reference: "",
    });
  });

  test("Enter in a field cancels nothing", async ({ page }) => {
    const sent = await stubCallable(page, "submitCancellation", {
      receivedAt: RECEIVED,
    });
    await page.goto("/cancel/");
    await fillIn(page);
    for (const name of ["name", "email", "reference"]) {
      await page.locator(`input[name="${name}"]`).press("Enter");
    }
    await expect(page.locator("[data-cancel-form]")).toBeVisible();
    expect(sent).toHaveLength(0);
    expect(page.url()).toMatch(/\/cancel\/$/);
  });

  test("offers nothing but cancelling, not even to a subscriber @mobile", async ({
    page,
  }) => {
    await logIn(page);
    await page.goto("/cancel/");
    // What the device knows is filled in.
    await expect(page.locator('input[name="email"]')).toHaveValue(
      "alex@example.test",
    );
    await expect(page.locator('input[name="reference"]')).toHaveValue(
      "sub_ultra",
    );
    await expect(page.locator('input[value="ultra"]')).toBeChecked();
    await expect(page.locator('input[name="name"]')).toHaveValue("");

    const nothingElse = async () => {
      await expect(page.getByTestId("wrapped-banner")).toHaveCount(0);
      await expect(page.locator('a[href*="/subscribe"]')).toHaveCount(0);
      await expect(page.locator("main")).not.toContainText(
        /manage|portal|pause|discount|stay|offer|withdraw/i,
      );
      const links = await page
        .locator("a:visible")
        .evaluateAll((all) => all.map((a) => a.getAttribute("href")));
      expect([...new Set(links)].sort()).toEqual([
        "/",
        "/cancel/",
        "/impressum/",
        "/withdrawal/",
      ]);
    };
    await nothingElse();
    await expect(page.locator("main button")).toHaveCount(1);

    await stubCallable(page, "submitCancellation", { receivedAt: RECEIVED });
    await page.locator('input[name="name"]').fill("Alex");
    await confirmButton(page).click();
    await expect(page.locator("[data-cancel-done]")).toBeVisible();
    await nothingElse();

    // The rest of the site is back on the next page.
    await page.locator(".site-header__brand").click();
    await expect(page.locator(".site-footer__top")).toBeVisible();
    await expect(page.getByTestId("header-subscription-active")).toBeVisible();
  });

  test("gives our address when it can't be sent, and can be tried again", async ({
    page,
  }) => {
    await stubCallableFailure(page, "submitCancellation", "down");
    await page.goto("/cancel/");
    await fillIn(page);
    await confirmButton(page).click();

    const error = page.getByRole("alert");
    await expect(error).toContainText("That didn't work");
    const link = error.getByRole("link", { name: "info@whatsanalyze.com" });
    const href = decodeURIComponent(await link.getAttribute("href"));
    expect(href).toContain("I hereby cancel my contract");
    expect(href).toContain("Mia Muster");
    await expect(page.locator("[data-cancel-done]")).toHaveCount(0);

    await stubCallable(page, "submitCancellation", { receivedAt: RECEIVED });
    await confirmButton(page).click();
    await expect(page.locator("[data-cancel-done]")).toBeVisible();
  });

  test("fits a phone in every language, right to left too @phone-only @mobile", async ({
    page,
  }) => {
    await stubCallable(page, "submitCancellation", { receivedAt: RECEIVED });
    const labels = new Set();
    for (const locale of localeCodes) {
      await page.goto(`${locale === "en" ? "" : `/${locale}`}/cancel/`);
      const link = await page.locator("[data-cancel-link]").textContent();
      labels.add(link);
      expect(link).not.toBe(
        await page.locator("[data-withdraw-link]").textContent(),
      );
      const fits = async () =>
        expect(
          await page.evaluate(
            () =>
              document.documentElement.scrollWidth -
              document.documentElement.clientWidth,
          ),
          locale,
        ).toBeLessThanOrEqual(0);
      await page.locator('input[value="good_cause"]').check();
      await page.locator("textarea").fill("x".repeat(80));
      await page.locator('input[value="date"]').check();
      await page.locator('input[name="endDate"]').fill("2099-03-31");
      await fits();
      const button = (await confirmButton(page).textContent()).trim();
      await fillIn(page);
      await confirmButton(page).click();
      const done = page.locator("[data-cancel-done]");
      await expect(done).toContainText("WhatsAnalyze Ultra");
      // The record names the button by what it says.
      await expect(done).toContainText(button);
      await expect(done).not.toContainText(/cancellation\.\w|[{}]/);
      await fits();
    }
    expect(labels.size).toBe(localeCodes.length);
  });
});

test.describe("the link in the confirmation of a cancellation", () => {
  const TOKEN = `c1.${"ab".repeat(32)}`;
  const card = (page) => page.locator("[data-cancel-confirm]");

  test("does nothing until the button is tapped, and the token stays out of GA4 @ios @mobile", async ({
    page,
  }) => {
    const sent = await stubCallable(page, "confirmCancellation", {
      endsAt: "2027-01-20T10:00:00.000Z",
    });
    await page.goto(`/de/cancel-confirm/?token=${TOKEN}`);
    const button = card(page).getByRole("button");
    await expect(button).toHaveText("Ja, ich habe gekündigt");
    await expect(page.locator("main button")).toHaveCount(1);
    await expect(card(page)).toContainText("läuft es unverändert weiter");
    expect(page.url()).toMatch(/\/de\/cancel-confirm\/$/);
    expect(sent).toHaveLength(0);

    await button.click();
    await expect(card(page)).toContainText("endet am 20. Januar 2027");
    await expect(button).toHaveCount(0);
    expect(sent.map((call) => call.postDataJSON().data)).toEqual([
      { token: TOKEN },
    ]);
    const seen = await page.evaluate(() =>
      JSON.stringify((window.dataLayer || []).map((call) => Array.from(call))),
    );
    expect(seen).not.toContain(TOKEN);
  });

  test("keeps the token after a reload and when the language is changed", async ({
    page,
  }) => {
    const sent = await stubCallable(page, "confirmCancellation", {
      endsAt: "2027-01-20T10:00:00.000Z",
    });
    await page.goto(`/cancel-confirm/?token=${TOKEN}`);
    const button = card(page).getByRole("button");
    await expect(button).toHaveText("Yes, I cancelled");
    // Not in the @ios test: WebKit calls the requests a reload ends errors.
    await page.reload();
    await expect(button).toBeVisible();
    expect(sent).toHaveLength(0);
    await page.getByLabel("Select language").selectOption("de");
    await card(page)
      .getByRole("button", { name: "Ja, ich habe gekündigt" })
      .click();
    await expect(card(page)).toContainText("20. Januar 2027");
    expect(sent[0].postDataJSON().data).toEqual({ token: TOKEN });
  });

  test("leads back to the form when it can't be used", async ({ page }) => {
    await page.goto("/cancel-confirm/");
    await expect(card(page)).toContainText("send the form again");
    await expect(card(page).getByRole("link")).toHaveAttribute(
      "href",
      "/cancel/",
    );
    await expect(card(page).getByRole("button")).toHaveCount(0);

    await stubCallableFailure(page, "confirmCancellation", "down");
    await page.goto(`/cancel-confirm/?token=${TOKEN}`);
    await card(page).getByRole("button").click();
    await expect(page.getByRole("alert")).toContainText("Try again");

    await page.unroute("**/confirmCancellation");
    await page.route("**/confirmCancellation", (route) =>
      route.fulfill({
        status: 400,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-headers": "*",
        },
        json: {
          error: { status: "FAILED_PRECONDITION", message: "expired_link" },
        },
      }),
    );
    await card(page).getByRole("button").click();
    await expect(card(page)).toContainText("send the form again");
    await expect(card(page).getByRole("button")).toHaveCount(0);
  });

  test("fits a phone in every language @phone-only @mobile", async ({
    page,
  }) => {
    const buttons = new Set();
    for (const locale of localeCodes) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      await page.goto(`${prefix}/cancel-confirm/?token=${TOKEN}`);
      await expect(card(page)).not.toContainText(/cancellation\.\w|[{}]/);
      buttons.add(await card(page).getByRole("button").textContent());
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        ),
        locale,
      ).toBeLessThanOrEqual(0);
    }
    expect(buttons.size).toBe(localeCodes.length);
  });
});

test("the terms name both ways to cancel, the privacy policy the form", async ({
  page,
}) => {
  await page.goto("/impressum/#kaeufe");
  const terms = page.locator("#kaeufe");
  await expect(
    terms.getByRole("link", { name: "Verträge hier kündigen" }),
  ).toHaveAttribute("href", "/de/cancel/");
  await expect(
    terms.getByRole("link", { name: "Cancel contracts here" }),
  ).toHaveAttribute("href", "/cancel/");
  await expect(
    terms.getByRole("link", { name: "Abo verwalten" }),
  ).toHaveAttribute("href", "/de/subscribe/");

  const privacy = page.locator("#kuendigungsformular");
  await expect(privacy.locator("+ p")).toContainText(
    "Wenn Sie einen Vertrag über unser Formular kündigen",
  );
  await expect(privacy.locator("+ p + p")).toContainText("begrenzten Link");
  // As long as withdrawalExpiry (functions/src/withdrawal) keeps them.
  await expect(privacy.locator("+ p + p + p")).toContainText(
    "sechs Jahre ab dem Ende des Kalenderjahres",
  );
});

test.describe("the link in the mail about a withdrawal", () => {
  const TOKEN = `w.w1.${"ab".repeat(32)}`;
  const card = (page) => page.locator("[data-cancel-confirm]");

  test("asks before it refunds, and says what happened @mobile", async ({
    page,
  }) => {
    for (const [refunded, text] of [
      [true, "Wir haben dir alles erstattet"],
      // Something changed, or Stripe holds it: no refund is claimed.
      [false, "Wir prüfen deinen Kauf"],
    ]) {
      const cancelled = await stubCallable(page, "confirmCancellation", {});
      const sent = await stubCallable(page, "confirmWithdrawal", { refunded });
      await page.goto(`/de/cancel-confirm/?token=${TOKEN}`);
      await expect(page.locator("h1")).toHaveText(
        "Kommt der Widerruf von dir?",
      );
      const button = card(page).getByRole("button");
      await expect(button).toHaveText("Ja, ich habe widerrufen");
      expect(page.url()).toMatch(/\/de\/cancel-confirm\/$/);
      expect(sent).toHaveLength(0);
      await button.click();
      await expect(card(page)).toContainText(text);
      await expect(button).toHaveCount(0);
      expect(sent[0].postDataJSON().data).toEqual({ token: TOKEN });
      expect(cancelled).toHaveLength(0);
      await page.unroute("**/confirmWithdrawal");
    }
  });

  test("leads back to the withdrawal form when it can't be used", async ({
    page,
  }) => {
    await page.route("**/confirmWithdrawal", (route) =>
      route.fulfill({
        status: 400,
        headers: {
          "access-control-allow-origin": "*",
          "access-control-allow-headers": "*",
        },
        json: {
          error: { status: "FAILED_PRECONDITION", message: "expired_link" },
        },
      }),
    );
    await page.goto(`/cancel-confirm/?token=${TOKEN}`);
    await card(page).getByRole("button").click();
    await expect(card(page).getByRole("link")).toHaveAttribute(
      "href",
      "/withdrawal/",
    );
  });

  test("fits a phone in every language @phone-only @mobile", async ({
    page,
  }) => {
    const buttons = new Set();
    for (const locale of localeCodes) {
      const prefix = locale === "en" ? "" : `/${locale}`;
      await page.goto(`${prefix}/cancel-confirm/?token=${TOKEN}`);
      await expect(page.locator("main")).not.toContainText(
        /withdrawal\.\w|[{}]/,
      );
      buttons.add(await card(page).getByRole("button").textContent());
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        ),
        locale,
      ).toBeLessThanOrEqual(0);
    }
    expect(buttons.size).toBe(localeCodes.length);
  });
});
