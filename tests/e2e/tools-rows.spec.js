const { test, expect } = require("./fixtures");

test("each tool row reaches its last card and returns @mobile @ios", async ({
  page,
  isMobile,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  if (isMobile) await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/fr/tools/");
  const groups = page.locator(".tools-group");
  await expect(groups).toHaveCount(3);
  for (const group of await groups.all()) {
    await group.scrollIntoViewIfNeeded();
    const cards = group.locator(".tool-card");
    const count = await cards.count();
    const columns = isMobile ? 1 : Math.min(count, 4);
    expect(
      await cards.evaluateAll(
        (links) => new Set(links.map((a) => a.offsetTop)).size,
      ),
    ).toBe(1);
    const buttons = group.getByRole("button");
    if (count === columns) {
      await expect(buttons).toHaveCount(0);
      continue;
    }
    const previous = group.getByRole("button", { name: /Outil précédent/ });
    const next = group.getByRole("button", { name: /Outil suivant/ });
    await expect(previous).toBeDisabled();
    for (let i = columns; i < count; i++) {
      await next.click();
      await expect(cards.nth(i)).toBeInViewport({ ratio: 0.99 });
    }
    await expect(next).toBeDisabled();
    await previous.focus();
    for (let i = count - columns - 1; i >= 0; i--) {
      await page.keyboard.press("Enter");
      await expect(cards.nth(i)).toBeInViewport({ ratio: 0.99 });
    }
    await expect(previous).toBeDisabled();
    await expect(previous).toBeFocused();

    // Tabbing through the links scrolls the row as well.
    await cards.first().focus();
    for (let i = 1; i < count; i++) {
      await page.keyboard.press("Tab");
      await expect(cards.nth(i)).toBeFocused();
      await expect(cards.nth(i)).toBeInViewport({ ratio: 0.99 });
    }
  }
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(page.viewportSize().width);
});
