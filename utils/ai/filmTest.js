/**
 * The film test: does the short film on the English AI page
 * (components/ai/AiFilm.vue) make more visitors upload a chat? Split like
 * Wrapped's picture test (utils/wrapped/pictureTest.js): once per device,
 * half and half.
 *
 * - `film`: the film is below the upload box;
 * - `control`: the page without it.
 *
 * Left out of the comparison, and always with the film unless picked
 * otherwise: whoever opens a shared link to it (`#ai-video`, group `link`),
 * and a team member's pick, `?film_test=film|control` (`qa_film`,
 * `qa_control`).
 *
 * To end the test, set CONTROL_SHARE to 0 and change FILM_TEST: groups kept
 * under the old name are then drawn again.
 */

export const FILM_TEST = "ai_film_1";
/** The share of new visitors who get the page without the film. */
export const CONTROL_SHARE = 0.5;
export const FILM_ARM_KEY = "whatsanalyze_ai_film_test";

/** @typedef {"film" | "control" | "link" | "qa_film" | "qa_control"} FilmArm */

/**
 * The visitor's group: drawn on their first visit, kept on the device, and
 * put on `<html data-film-arm>`, which hides the film from `control`.
 *
 * Its source also runs as an inline script in the page's head (filmScript),
 * so that the group is known before the first paint and nothing jumps.
 * It must not use anything from outside itself, and takes the window as
 * `page`: Nuxt's server build, where the script comes from, turns a bare
 * `document` or `location` into `undefined`.
 *
 * @param {Window} page
 * @param {string} test
 * @param {string} key
 * @param {number} controlShare
 * @returns {FilmArm}
 */
export function drawFilmArm(page, test, key, controlShare) {
  const root = page.document.documentElement;
  const picked = new URLSearchParams(page.location.search).get("film_test");
  let arm;
  if (picked === "film" || picked === "control") arm = "qa_" + picked;
  else if (page.location.hash === "#ai-video") arm = "link";
  // Drawn earlier on this page: also holds where storage is blocked.
  else arm = root.getAttribute("data-film-arm");
  try {
    if (!arm) {
      const saved = JSON.parse(page.localStorage.getItem(key) || "null");
      const arms = ["film", "control", "link", "qa_film", "qa_control"];
      if (saved && saved.test === test && arms.includes(saved.arm))
        arm = saved.arm;
    }
  } catch {
    // Blocked or unreadable: drawn below.
  }
  if (!arm) arm = Math.random() < controlShare ? "control" : "film";
  root.setAttribute("data-film-arm", arm);
  try {
    page.localStorage.setItem(key, JSON.stringify({ test, arm }));
  } catch {
    // Kept for this page only.
  }
  return arm;
}

/** The group on this device, from the page's own code. */
export const filmArm = () =>
  drawFilmArm(window, FILM_TEST, FILM_ARM_KEY, CONTROL_SHARE);

/** The same draw as an inline script for the page's head. */
export const filmScript = () =>
  `(${drawFilmArm})(window,${JSON.stringify(FILM_TEST)},${JSON.stringify(FILM_ARM_KEY)},${CONTROL_SHARE})`;
