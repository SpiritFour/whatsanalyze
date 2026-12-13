import { DOUBLE_TAP_MS, doubleTapGuard } from "./doubleTap";

/**
 * Tapping fast through the Wrapped story on an iPhone made Safari zoom in,
 * and the story stood cut off at the sides. The second of two quick taps is
 * cancelled; swipes, pans, pinches, slow taps and form fields never are.
 */

const point = (x, y) => ({ clientX: x, clientY: y });

/** One touch, from `from` to `to`, ending at `at` after `ms`. */
function touch(guard, { at, ms = 80, from = [200, 400], to = from }) {
  guard.start({
    timeStamp: at - ms,
    touches: [point(...from)],
  });
  const end = {
    timeStamp: at,
    cancelable: true,
    touches: [],
    changedTouches: [point(...to)],
    target: { closest: () => null },
    prevented: false,
    preventDefault() {
      this.prevented = true;
    },
  };
  guard.end(end);
  return end;
}

afterEach(() => {
  delete globalThis.visualViewport;
});

test("the second of two quick taps is cancelled, so Safari doesn't zoom", () => {
  const guard = doubleTapGuard();
  const first = touch(guard, { at: 1000 });
  const second = touch(guard, { at: 1000 + DOUBLE_TAP_MS - 50 });
  expect(first.prevented).toBe(false);
  expect(second.prevented).toBe(true);
});

test("a run of quick taps cancels every one after the first", () => {
  const guard = doubleTapGuard();
  const taps = [1000, 1200, 1400, 1600].map((at) => touch(guard, { at }));
  expect(taps.map((t) => t.prevented)).toEqual([false, true, true, true]);
});

test("taps further apart are left alone", () => {
  const guard = doubleTapGuard();
  const taps = [1000, 1500, 2100].map((at) => touch(guard, { at }));
  expect(taps.map((t) => t.prevented)).toEqual([false, false, false]);
});

test("a swipe right after a tap is never cancelled, nor a tap after it", () => {
  const guard = doubleTapGuard();
  touch(guard, { at: 1000 });
  const swipe = touch(guard, {
    at: 1200,
    ms: 150,
    from: [330, 400],
    to: [60, 405],
  });
  const tap = touch(guard, { at: 1400 });
  expect(swipe.prevented).toBe(false);
  expect(tap.prevented).toBe(false);
});

test("quick pans one after another are never cut short", () => {
  const guard = doubleTapGuard();
  const pans = [1000, 1250, 1500].map((at) =>
    touch(guard, { at, ms: 120, from: [300, 400], to: [120, 400] }),
  );
  expect(pans.map((p) => p.prevented)).toEqual([false, false, false]);
});

test("a long press is not a tap", () => {
  const guard = doubleTapGuard();
  touch(guard, { at: 1000 });
  const held = touch(guard, { at: 1300, ms: 600 });
  expect(held.prevented).toBe(false);
});

test("zoomed in, a double tap zooms back out", () => {
  globalThis.visualViewport = { scale: 2 };
  const guard = doubleTapGuard();
  touch(guard, { at: 1000 });
  const second = touch(guard, { at: 1200 });
  expect(second.prevented).toBe(false);
});

test("a quick second tap on a checkbox still ticks it", () => {
  const guard = doubleTapGuard();
  touch(guard, { at: 1000 });
  guard.start({ timeStamp: 1050, touches: [point(200, 400)] });
  const onField = {
    timeStamp: 1100,
    cancelable: true,
    touches: [],
    changedTouches: [point(200, 400)],
    target: { closest: () => ({}) },
    prevented: false,
    preventDefault() {
      this.prevented = true;
    },
  };
  guard.end(onField);
  expect(onField.prevented).toBe(false);
});

test("lifting the fingers of a pinch is not a tap", () => {
  const guard = doubleTapGuard();
  touch(guard, { at: 1000 });
  guard.start({
    timeStamp: 1050,
    touches: [point(150, 400), point(250, 400)],
  });
  const firstFinger = {
    timeStamp: 1150,
    cancelable: true,
    touches: [point(250, 400)],
    changedTouches: [point(150, 400)],
    target: { closest: () => null },
    prevented: false,
    preventDefault() {
      this.prevented = true;
    },
  };
  guard.end(firstFinger);
  const secondFinger = {
    ...firstFinger,
    timeStamp: 1180,
    touches: [],
    changedTouches: [point(250, 400)],
    prevented: false,
  };
  guard.end(secondFinger);
  expect(firstFinger.prevented).toBe(false);
  expect(secondFinger.prevented).toBe(false);
});
