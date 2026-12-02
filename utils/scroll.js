export function scrollTo(selector, { offset = 0 } = {}) {
  const element = document.querySelector(selector);
  if (!element) return;

  window.scrollTo({
    top: element.getBoundingClientRect().top + window.scrollY - offset,
    behavior: "smooth",
  });
}

/** The follow-up of the last scrollToSettled, so a new one replaces it. */
let stopFollowing = null;

/**
 * Scroll there now, and keep it there while the page settles. The charts
 * above the target are still being laid out and keep pushing it down, so one
 * scroll on its own lands short — on a phone by whole screens, which put a
 * buyer back from checkout far above the PDF they paid for. Waiting for the
 * layout instead looks like the click did nothing. The moment the visitor
 * scrolls, taps or types themselves, the page is theirs again.
 */
export function scrollToSettled(selector, options = {}) {
  const { offset = 0, duration = 3000 } = options;
  stopFollowing?.();
  scrollTo(selector, { offset });

  const userEvents = ["wheel", "touchstart", "keydown", "mousedown"];
  const stop = () => {
    clearInterval(timer);
    userEvents.forEach((type) => window.removeEventListener(type, stop));
    if (stopFollowing === stop) stopFollowing = null;
  };
  const startedAt = Date.now();
  const timer = setInterval(() => {
    const element = document.querySelector(selector);
    if (!element || Date.now() - startedAt > duration) {
      stop();
      return;
    }
    // Still off target: the layout moved it, or the smooth scroll is under
    // way, which this only points at the new position.
    if (Math.abs(element.getBoundingClientRect().top - offset) > 24) {
      scrollTo(selector, { offset });
    }
  }, 400);
  userEvents.forEach((type) =>
    window.addEventListener(type, stop, { passive: true }),
  );
  stopFollowing = stop;
}
