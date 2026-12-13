/**
 * iOS Safari zooms in when the page is tapped twice quickly, and the story
 * is tapped through quickly all the time. `touch-action: manipulation` on
 * the story's frame does not stop it there (iOS 26), so after a few fast
 * taps the story stood zoomed in and cut off at the sides until the reader
 * pinched back out.
 *
 * Cancelling the second quick tap's `touchend` stops the zoom. The story
 * still steps on: it does so on `pointerup`, which comes before `touchend`.
 *
 * Only taps: a touch that moved, lasted long or had a second finger is a
 * swipe, a pan or a pinch, and its end is never cancelled. Cancelling those
 * cut a pan short, so moving around a zoomed-in story stuttered. Nothing is
 * cancelled while the story is zoomed in either, so a double tap zooms it
 * back out. Form fields are left alone: a quick second tap on a checkbox
 * still ticks it.
 */

/** Two taps closer than this are one double tap to Safari. */
export const DOUBLE_TAP_MS = 350;
/** A tap moves less than this (px) and lasts less than TAP_MAX_MS. */
export const TAP_SLOP = 12;
export const TAP_MAX_MS = 450;

const FIELDS = "input, select, textarea, label";

const zoomedIn = () => (globalThis.visualViewport?.scale ?? 1) > 1.01;

/** `touchstart` and `touchend` handlers that cancel the second quick tap. */
export function doubleTapGuard(ms = DOUBLE_TAP_MS) {
  let began = null;
  let lastTap = -Infinity;
  return {
    start(event) {
      const touches = event.touches;
      began =
        touches?.length === 1
          ? {
              x: touches[0].clientX,
              y: touches[0].clientY,
              at: event.timeStamp,
            }
          : null;
    },
    end(event) {
      const start = began;
      began = null;
      const lifted = event.changedTouches?.[0];
      const tap =
        !event.touches?.length &&
        start &&
        lifted &&
        Math.abs(lifted.clientX - start.x) <= TAP_SLOP &&
        Math.abs(lifted.clientY - start.y) <= TAP_SLOP &&
        event.timeStamp - start.at < TAP_MAX_MS;
      if (!tap) {
        lastTap = -Infinity;
        return;
      }
      const quick = event.timeStamp - lastTap < ms;
      lastTap = event.timeStamp;
      if (!quick || zoomedIn()) return;
      if (event.target?.closest?.(FIELDS)) return;
      if (event.cancelable) event.preventDefault();
    },
  };
}
