const { test, expect } = require("./fixtures");

test("tool rows preview the next card and let the keyboard reach both ends @mobile @ios", async ({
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
    const columns = isMobile ? 1 : Math.min(count, 5);
    expect(
      await cards.evaluateAll(
        (links) => new Set(links.map((a) => a.offsetTop)).size,
      ),
    ).toBe(1);
    const title = await group.locator("h2").boundingBox();
    expect((await cards.first().boundingBox()).x).toBeCloseTo(title.x);
    await expect(cards.nth(columns - 1)).toBeInViewport({ ratio: 0.99 });
    const buttons = group.getByRole("button");
    if (count === columns) {
      await expect(buttons).toHaveCount(0);
      continue;
    }

    const preview = cards.nth(columns);
    await expect(preview).toBeInViewport({ ratio: 0.15 });
    await expect(preview).not.toBeInViewport({ ratio: 0.8 });
    const previous = group.getByRole("button", { name: /Outil précédent/ });
    const next = group.getByRole("button", { name: /Outil suivant/ });
    await expect(previous).toBeHidden();
    await expect(next).toHaveCSS("opacity", "0");
    await expect(next).toHaveCSS("pointer-events", "none");

    await cards.first().focus();
    await page.keyboard.press("Shift+Tab");
    await expect(next).toBeFocused();
    await expect(next).toHaveCSS("opacity", "1");
    await expect(next).toHaveCSS("outline-style", "solid");
    for (let i = columns; i < count; i++) {
      await page.keyboard.press("Enter");
      await expect(cards.nth(i)).toBeInViewport({ ratio: 0.99 });
    }
    await expect(next).toBeHidden();
    await expect(cards.last()).toBeFocused();
    await expect(cards.last()).toHaveCSS("outline-style", "solid");
    await previous.focus();
    for (let i = count - columns - 1; i >= 0; i--) {
      await page.keyboard.press("Enter");
      await expect(cards.nth(i)).toBeInViewport({ ratio: 0.99 });
    }
    await expect(previous).toBeHidden();
    await expect(cards.first()).toBeFocused();
    await expect(cards.first()).toHaveCSS("outline-style", "solid");

    // Tabbing through the links scrolls the row as well.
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

test("hover reveals only available directions at the card edges", async ({
  page,
}) => {
  await page.goto("/tools/");
  const row = page.locator(".tools-group__row").nth(1);
  const cards = row.locator(".tool-card");
  const next = row.getByRole("button", { name: /Next tool/ });
  const previous = row.getByRole("button", { name: /Previous tool/ });
  await expect(cards.last()).toHaveAttribute("href", "/tools/chat-viewer/");
  await row.scrollIntoViewIfNeeded();
  await expect(next).toHaveCSS("pointer-events", "none");
  await cards.first().hover();
  await expect(next).toHaveCSS("opacity", "1");
  await expect(previous).toBeHidden();
  const box = await row.boundingBox();
  const arrow = await next.boundingBox();
  expect(arrow.y + arrow.height / 2).toBeCloseTo(box.y + box.height / 2, 0);
  expect(Math.abs(arrow.x + arrow.width / 2 - box.x - box.width)).toBeLessThan(
    4,
  );
  await next.click();
  await expect(cards.last()).toBeInViewport({ ratio: 0.99 });
  await expect(next).toBeHidden();
  await expect(previous).toHaveCSS("opacity", "1");
  await previous.click();
  await expect(cards.first()).toBeInViewport({ ratio: 0.99 });
  await expect(previous).toBeHidden();
  await page.mouse.move(0, 0);
  await expect(next).toHaveCSS("pointer-events", "none");
  await expect(next).toHaveCSS("opacity", "0");
});

test("a swipe scrolls the cards without revealing buttons @mobile @phone-only", async ({
  page,
}) => {
  await page.goto("/tools/");
  const row = page.locator(".tools-group__row").nth(1);
  await row.evaluate((el) => el.scrollIntoView({ block: "center" }));
  const box = await row.boundingBox();
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, x) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints:
        type === "touchEnd" ? [] : [{ x, y: box.y + box.height / 2 }],
    });
  const start = box.x + box.width - 4;
  await touch("touchStart", start);
  for (let i = 1; i <= 8; i++) await touch("touchMove", start - i * 30);
  await touch("touchEnd");
  await expect(row.locator(".tool-card").first()).not.toBeInViewport();
  await expect(row.getByRole("button", { name: /Previous tool/ })).toHaveCSS(
    "pointer-events",
    "none",
  );
  await expect(row.getByRole("button", { name: /Previous tool/ })).toHaveCSS(
    "opacity",
    "0",
  );
});
