/**
 * The Wrapped story under real touch input: the list from #635 that used to
 * be walked by hand in the simulator (fast taps, swipes, long press, pinch,
 * double tap while zoomed in).
 *
 * The touches go through Chrome DevTools' Input.dispatchTouchEvent, so the
 * page gets real touchstart/touchmove/touchend and the pointer events the
 * browser derives from them, not synthetic events made in the page.
 *
 * Chromium does not zoom on a double tap the way iOS Safari does, so these
 * tests check what stops the zoom there: the second quick tap's `touchend`
 * is cancelled (utils/wrapped/doubleTap.js), and nothing else is.
 *
 * The zoom itself is not scripted in iOS Safari: safaridriver's touch
 * actions reach the page as touch events but don't step the story or zoom,
 * as a real finger does (tried in #650). Safari's zoom is checked by hand
 * with the iOS Simulator tool (docs/ios-validation.md).
 */
const { expect, test } = require("./fixtures");

/**
 * Every `touchend` the page saw, and whether the story tried to cancel it.
 * Tried, not managed: Chromium makes the end of a pan uncancelable, where
 * iOS Safari lets the cancel through and cuts the pan short (#635).
 */
const recordTouchEnds = (page) =>
  page.addInitScript(() => {
    window.__touchEnds = [];
    const preventDefault = TouchEvent.prototype.preventDefault;
    TouchEvent.prototype.preventDefault = function () {
      this.__cancelTried = true;
      return preventDefault.call(this);
    };
    // Bubble phase on the window: after the story's own handler has run.
    window.addEventListener("touchend", (event) => {
      window.__touchEnds.push({
        cancelled: Boolean(event.__cancelTried),
        fingersLeft: event.touches.length,
      });
    });
  });

const touchEnds = (page) => page.evaluate(() => window.__touchEnds);
const clearTouchEnds = (page) => page.evaluate(() => (window.__touchEnds = []));

/** Fingers on the screen through DevTools, as a phone would report them. */
async function fingers(page) {
  const cdp = await page.context().newCDPSession(page);
  const send = (type, points) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: points.map(([x, y], id) => ({ x, y, id })),
    });
  const move = async (from, to, steps = 6) => {
    for (let i = 1; i <= steps; i += 1) {
      await send(
        "touchMove",
        from.map(([x, y], f) => [
          x + ((to[f][0] - x) * i) / steps,
          y + ((to[f][1] - y) * i) / steps,
        ]),
      );
    }
  };
  return {
    cdp,
    async tap([x, y]) {
      await send("touchStart", [[x, y]]);
      await send("touchEnd", []);
    },
    /** One or more fingers down at `from`, moved to `to`, lifted. */
    async drag(from, to, { holdMs = 0 } = {}) {
      await send("touchStart", from);
      if (holdMs) await page.waitForTimeout(holdMs);
      await move(from, to);
      await send("touchEnd", []);
    },
  };
}

async function openSample(page) {
  await recordTouchEnds(page);
  await page.goto("/wrapped/");
  await page.getByTestId("wrapped-sample").click();
  await page.waitForURL(/wrapped\/results/);
  await expect(page.locator(".cover-names")).toHaveText("Emma & Leo");
  const box = await page.locator(".story-progress + div").boundingBox();
  const at = (fx) => [box.x + box.width * fx, box.y + box.height / 2];
  return {
    right: at(0.8),
    middle: at(0.5),
    nearLeftEdge: [box.x + 4, box.y + box.height / 2],
  };
}

/** Slides done: the progress bars that are full. */
const filled = (page) =>
  page
    .locator(".story-progress__fill")
    .evaluateAll(
      (fills) =>
        fills.filter((fill) => fill.style.transform === "scaleX(1)").length,
    );

/** How far the current slide's bar is (0 to 1). */
const progress = (page) =>
  page
    .locator(".story-progress__fill")
    .evaluateAll((fills) =>
      Math.max(
        ...fills
          .map((fill) =>
            Number(/scaleX\(([\d.]+)\)/.exec(fill.style.transform)?.[1] ?? 0),
          )
          .filter((v) => v < 1),
        0,
      ),
    );

const pageScroll = (page) =>
  page.evaluate(() => ({
    x: window.scrollX,
    y: window.scrollY,
    zoom: window.visualViewport?.scale ?? 1,
  }));

test.describe("the Wrapped story under touch", () => {
  test("six fast taps move six slides, and only the quick repeats are held back from zooming @mobile", async ({
    page,
  }) => {
    const { right } = await openSample(page);
    const touch = await fingers(page);
    const before = await filled(page);

    for (let i = 0; i < 6; i += 1) await touch.tap(right);

    await expect.poll(() => filled(page)).toBe(before + 6);
    const ends = await touchEnds(page);
    expect(ends.map((end) => end.cancelled)).toEqual([
      false,
      true,
      true,
      true,
      true,
      true,
    ]);
    expect(await pageScroll(page)).toEqual({ x: 0, y: 0, zoom: 1 });
  });

  test("a sideways swipe neither steps nor moves the page, from the middle or the edge @mobile", async ({
    page,
  }) => {
    const { middle, nearLeftEdge } = await openSample(page);
    const touch = await fingers(page);
    const before = await filled(page);

    for (const [from, dx] of [
      [middle, -150],
      [middle, 150],
      [nearLeftEdge, 150],
    ]) {
      await touch.drag([from], [[from[0] + dx, from[1]]]);
    }

    await page.waitForTimeout(300);
    expect(await filled(page)).toBe(before);
    expect(await pageScroll(page)).toEqual({ x: 0, y: 0, zoom: 1 });
    // A swipe is never cancelled: that would cut a pan short.
    expect((await touchEnds(page)).some((end) => end.cancelled)).toBe(false);
  });

  test("a tap right after a swipe still counts, once @mobile", async ({
    page,
  }) => {
    const { middle, right } = await openSample(page);
    const touch = await fingers(page);
    const before = await filled(page);

    await touch.drag([middle], [[middle[0] - 150, middle[1]]]);
    await touch.tap(right);

    await expect.poll(() => filled(page)).toBe(before + 1);
    await page.waitForTimeout(300);
    expect(await filled(page)).toBe(before + 1);
    expect((await touchEnds(page)).map((end) => end.cancelled)).toEqual([
      false,
      false,
    ]);
  });

  test("a long press pauses the story, and dragging after it does not step @mobile", async ({
    page,
  }) => {
    const { right } = await openSample(page);
    const touch = await fingers(page);
    const before = await filled(page);

    const send = (type, points) =>
      touch.cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: points.map(([x, y], id) => ({ x, y, id })),
      });
    await send("touchStart", [right]);
    await page.waitForTimeout(300);
    const held = await progress(page);
    await page.waitForTimeout(900);
    // Paused: the bar did not move on while the finger was down.
    expect(await progress(page)).toBeLessThan(held + 0.05);
    await send("touchMove", [[right[0] - 60, right[1]]]);
    await send("touchEnd", []);

    await page.waitForTimeout(300);
    expect(await filled(page)).toBe(before);
    expect((await touchEnds(page)).some((end) => end.cancelled)).toBe(false);
  });

  test("a pinch and the quick pans after it are never cut short @mobile", async ({
    page,
  }) => {
    const { middle } = await openSample(page);
    const touch = await fingers(page);
    const [x, y] = middle;

    // Two fingers apart, lifted together: not a tap.
    await touch.drag(
      [
        [x - 20, y],
        [x + 20, y],
      ],
      [
        [x - 100, y],
        [x + 100, y],
      ],
    );
    // #635: a too-broad guard cancelled the second of two quick pans.
    await touch.drag([[x, y]], [[x - 120, y]]);
    await touch.drag([[x, y]], [[x - 120, y]]);

    expect((await touchEnds(page)).some((end) => end.cancelled)).toBe(false);
  });

  test("zoomed in, a double tap is left to zoom back out @mobile", async ({
    page,
  }) => {
    const { middle } = await openSample(page);
    const touch = await fingers(page);

    // Headless Chromium does not zoom on a pinch, so the page is told it is
    // zoomed in, through the same value Safari reports (visualViewport).
    await page.evaluate(() =>
      Object.defineProperty(window.visualViewport, "scale", {
        configurable: true,
        get: () => 2,
      }),
    );
    await clearTouchEnds(page);

    await touch.tap(middle);
    await touch.tap(middle);

    const ends = await touchEnds(page);
    expect(ends).toHaveLength(2);
    expect(ends.some((end) => end.cancelled)).toBe(false);
  });
});
