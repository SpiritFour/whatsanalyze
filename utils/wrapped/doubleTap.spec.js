import { DOUBLE_TAP_MS, doubleTapGuard } from "./doubleTap";

/**
 * Tapping fast through the Wrapped story on an iPhone made Safari zoom in,
 * and the story stood cut off at the sides. The second of two quick taps is
 * cancelled; the first, slow ones and form fields are left alone.
 */

function touchEnd(timeStamp, { field = false, touches = 0 } = {}) {
  return {
    timeStamp,
    cancelable: true,
    touches: { length: touches },
    target: { closest: (selector) => (field && selector ? {} : null) },
    prevented: false,
    preventDefault() {
      this.prevented = true;
    },
  };
}

test("the second of two quick taps is cancelled, so Safari doesn't zoom", () => {
  const guard = doubleTapGuard();
  const first = touchEnd(1000);
  const second = touchEnd(1000 + DOUBLE_TAP_MS - 50);
  guard(first);
  guard(second);
  expect(first.prevented).toBe(false);
  expect(second.prevented).toBe(true);
});

test("taps further apart are left alone", () => {
  const guard = doubleTapGuard();
  const taps = [1000, 1500, 2100].map((t) => touchEnd(t));
  taps.forEach(guard);
  expect(taps.map((t) => t.prevented)).toEqual([false, false, false]);
});

test("a run of quick taps cancels every one after the first", () => {
  const guard = doubleTapGuard();
  const taps = [1000, 1200, 1400, 1600].map((t) => touchEnd(t));
  taps.forEach(guard);
  expect(taps.map((t) => t.prevented)).toEqual([false, true, true, true]);
});

test("a quick second tap on a checkbox still ticks it", () => {
  const guard = doubleTapGuard();
  guard(touchEnd(1000));
  const onField = touchEnd(1100, { field: true });
  guard(onField);
  expect(onField.prevented).toBe(false);
});

test("lifting one finger of a pinch is not a tap", () => {
  const guard = doubleTapGuard();
  guard(touchEnd(1000));
  const pinch = touchEnd(1100, { touches: 1 });
  guard(pinch);
  expect(pinch.prevented).toBe(false);
});
