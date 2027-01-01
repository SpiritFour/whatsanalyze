/**
 * Withdrawing from a contract: the link on every page, the form behind it
 * with its second step, and the texts it belongs to.
 */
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

const fillIn = async (page, { purchase = "ultra" } = {}) => {
  await page.locator('input[name="name"]').fill("Mia Muster");
  await page.locator('input[name="email"]').fill("mia@example.test");
  await page.locator(`input[name="purchase"][value="${purchase}"]`).check();
};

test.describe("withdrawing from a contract", () => {
  test("is one link away on every page @mobile", async ({ page }) => {
    for (const [path, label, target] of [
      ["/", "Withdraw from contract here", "/withdrawal/"],
      ["/subscribe/", "Withdraw from contract here", "/withdrawal/"],
      ["/wrapped/", "Withdraw from contract here", "/withdrawal/"],
      [
        "/tools/whatsapp-to-pdf/",
        "Withdraw from contract here",
        "/withdrawal/",
      ],
      ["/de/impressum/", "Vertrag widerrufen", "/de/withdrawal/"],
      ["/de/", "Vertrag widerrufen", "/de/withdrawal/"],
    ]) {
      await page.goto(path);
      const link = page.locator("[data-withdraw-link]");
      await expect(link).toHaveText(label);
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", target);
    }
    await page.locator("[data-withdraw-link]").click();
    await expect(page).toHaveURL(/\/de\/withdrawal\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      "Vertrag widerrufen",
    );
  });

  test("stands out from the other footer links and is easy to tap @mobile", async ({
    page,
  }) => {
    await page.goto("/");
    const link = page.locator("[data-withdraw-link]");
    await expect(link).toHaveCSS("font-weight", "700");
    await expect(link).toHaveCSS("text-decoration-line", "underline");
    const plain = page.locator(".site-footer__link").first();
    await expect(plain).toHaveCSS("text-decoration-line", "none");
    const color = (el) => getComputedStyle(el).color;
    expect(await link.evaluate(color)).not.toBe(await plain.evaluate(color));
    expect((await link.boundingBox()).height).toBeGreaterThanOrEqual(44);

    // Cancelling comes first (cancel.spec.js).
    await page.locator("[data-cancel-link]").focus();
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS("outline-style", "solid");
  });

  test("sends it on the second step only, and shows when it arrived @mobile", async ({
    page,
  }) => {
    const sent = await stubCallable(page, "submitWithdrawal", {
      receivedAt: RECEIVED,
    });
    await page.goto("/de/withdrawal/");
    await fillIn(page);
    await page.locator('input[name="reference"]').fill("sub_1");
    await page.getByRole("button", { name: "Weiter" }).click();

    const review = page.locator("[data-withdrawal-review]");
    await expect(review).toContainText(
      "Hiermit widerrufe ich meinen Vertrag über WhatsAnalyze Ultra (Abo).",
    );
    for (const text of ["Mia Muster", "mia@example.test", "sub_1"]) {
      await expect(review).toContainText(text);
    }
    expect(sent).toHaveLength(0);

    // Back to the form with everything still in it, and forward again.
    await review.getByRole("button", { name: "Etwas ändern" }).click();
    await expect(page.locator('input[name="name"]')).toHaveValue("Mia Muster");
    await page.locator('input[name="name"]').fill("Mia Beispiel");
    await page.getByRole("button", { name: "Weiter" }).click();
    await review.getByRole("button", { name: "Widerruf bestätigen" }).click();

    const done = page.locator("[data-withdrawal-done]");
    await expect(done).toContainText("Dein Widerruf ist eingegangen");
    await expect(done).toContainText("2. Januar 2027");
    await expect(done).toContainText("14:04");
    await expect(done).toContainText("mia@example.test");
    expect(sent.map((call) => call.postDataJSON().data)).toEqual([
      {
        name: "Mia Beispiel",
        email: "mia@example.test",
        purchase: "ultra",
        reference: "sub_1",
        locale: "de",
      },
    ]);

    // Nothing of it in the address, nor in analytics.
    expect(page.url()).toMatch(/\/de\/withdrawal\/$/);
    const events = await gaEvents(page);
    expect(
      events
        .filter((e) => e.name === "withdrawal_form")
        .map((e) => e.params.step),
    ).toEqual(["review", "review", "sent"]);
    expect(JSON.stringify(events)).not.toMatch(/Mia|example\.test|sub_1/);
  });

  test("asks for name, email and purchase, and for nothing else", async ({
    page,
  }) => {
    await page.goto("/withdrawal/");
    const next = page.getByRole("button", { name: "Continue" });
    await next.click();
    await expect(page.locator("[data-withdrawal-form]")).toBeVisible();
    const required = await page
      .locator("[data-withdrawal-form] input:required")
      .evaluateAll((inputs) => [...new Set(inputs.map((i) => i.name))]);
    expect(required).toEqual(["name", "email", "purchase"]);

    await fillIn(page, { purchase: "pdf" });
    // Said, but no obstacle.
    await expect(page.locator("[data-withdrawal-form]")).toContainText(
      "the right of withdrawal ended with that",
    );
    await page.locator('input[name="email"]').fill("mia@example");
    await next.click();
    await expect(page.locator("[data-withdrawal-form]")).toBeVisible();
    await page.locator('input[name="email"]').fill("mia@example.test");
    await next.click();
    await expect(page.locator("[data-withdrawal-review]")).toBeVisible();
  });

  test("gives our address when it can't be sent, and can be tried again", async ({
    page,
  }) => {
    await stubCallableFailure(page, "submitWithdrawal", "down");
    await page.goto("/withdrawal/");
    await fillIn(page);
    await page.getByRole("button", { name: "Continue" }).click();
    const confirm = page.getByRole("button", { name: "Confirm withdrawal" });
    await confirm.click();

    const error = page.getByRole("alert");
    await expect(error).toContainText("That didn't work");
    const link = error.getByRole("link", { name: "info@whatsanalyze.com" });
    const href = decodeURIComponent(await link.getAttribute("href"));
    expect(href).toContain("I hereby withdraw from my contract");
    expect(href).toContain("Mia Muster");
    await expect(page.locator("[data-withdrawal-done]")).toHaveCount(0);

    await stubCallable(page, "submitWithdrawal", { receivedAt: RECEIVED });
    await confirm.click();
    await expect(page.locator("[data-withdrawal-done]")).toBeVisible();
  });

  test("leads to cancelling for whoever only wants to stop paying", async ({
    page,
  }) => {
    await page.goto("/de/withdrawal/");
    const note = page.locator(".withdrawal__note").first();
    await expect(note).toContainText("nur die nächste Zahlung stoppen");
    await note.getByRole("link", { name: "Verträge hier kündigen" }).click();
    await expect(page).toHaveURL(/\/de\/cancel\/$/);
  });

  test("knows a subscriber's email, plan and ID", async ({ page }) => {
    await page.addInitScript(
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
    await page.goto("/subscribe/");
    await page.locator("[data-sub-withdraw]").click();
    await expect(page).toHaveURL(/\/withdrawal\/$/);
    await expect(page.locator('input[name="email"]')).toHaveValue(
      "alex@example.test",
    );
    await expect(page.locator('input[name="reference"]')).toHaveValue(
      "sub_ultra",
    );
    await expect(page.locator('input[value="ultra"]')).toBeChecked();
    await expect(page.locator('input[name="name"]')).toHaveValue("");
  });

  test("fits a phone in every language, right to left too @phone-only @mobile", async ({
    page,
  }) => {
    const labels = new Set();
    for (const locale of localeCodes) {
      await page.goto(`${locale === "en" ? "" : `/${locale}`}/withdrawal/`);
      labels.add(await page.locator("[data-withdraw-link]").textContent());
      await fillIn(page);
      await page
        .locator('[data-withdrawal-form] button[type="submit"]')
        .click();
      const review = page.locator("[data-withdrawal-review]");
      await expect(review).toContainText("WhatsAnalyze Ultra");
      expect(
        await page.evaluate(
          () =>
            document.documentElement.scrollWidth -
            document.documentElement.clientWidth,
        ),
        locale,
      ).toBeLessThanOrEqual(0);
      await expect(review).not.toContainText(/withdrawal\.\w|[{}]/);
    }
    expect(labels.size).toBe(localeCodes.length);
  });
});

test.describe("the terms for what is sold", () => {
  test("has the withdrawal information, the form and German law", async ({
    page,
  }) => {
    await page.goto("/impressum/#widerruf");
    const section = page.locator("#widerruf");
    await expect(section).toBeInViewport();
    for (const text of [
      "binnen vierzehn Tagen ohne Angabe von Gründen",
      "Muster-Widerrufsformular",
      "erlischt das Widerrufsrecht, sobald wir mit der Bereitstellung",
      "You have the right to withdraw from this contract within 14 days",
      "Model withdrawal form",
    ]) {
      await expect(section).toContainText(text);
    }
    await expect(
      section.getByRole("link", { name: "Vertrag widerrufen" }),
    ).toHaveAttribute("href", "/de/withdrawal/");

    const terms = page.locator("#kaeufe");
    await expect(terms).toContainText("Es gilt deutsches Recht.");
    await expect(terms).toContainText("German law applies.");
    const imprint = page.locator(".impressum");
    await expect(imprint).not.toContainText("Netherlands");
    for (const hash of ["#kaeufe", "#widerruf"]) {
      await expect(
        page.locator(`.impressum__toc a[href="${hash}"]`),
      ).toBeVisible();
    }
  });

  test("the privacy policy covers what the form asks for", async ({ page }) => {
    await page.goto("/impressum/#widerrufsformular");
    await expect(page.locator("#widerrufsformular")).toBeInViewport();
    await expect(page.locator("#widerrufsformular + p")).toContainText(
      "Wenn Sie einen Vertrag widerrufen, verarbeiten wir Ihren Namen",
    );
    await expect(page.locator("#widerrufsformular + p")).toContainText(
      "erstatten wir die Zahlung automatisch",
    );
    await expect(page.locator("#widerrufsformular + p + p")).toContainText(
      "zeitlich begrenzten Link",
    );
    // As long as withdrawalExpiry (functions/src/withdrawal) keeps them.
    await expect(page.locator("#widerrufsformular + p + p + p")).toContainText(
      "sechs Jahre ab dem Ende des Kalenderjahres",
    );
    // The purchase confirmations and both mails of a withdrawal are named.
    for (const mail of [
      "Abo-Bestätigung",
      "Bestätigung eines PDF-Kaufs",
      "Eingangsbestätigung eines Widerrufs",
      "Mitteilung über den Widerruf an unser Postfach",
    ]) {
      await expect(page.locator("#e-mail + p")).toContainText(mail);
    }
  });
});
