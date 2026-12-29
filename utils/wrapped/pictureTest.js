/**
 * Wrapped's picture test: does the illustrated share picture
 * (utils/wrapped/picture.ts) bring more shares, more visits from the shared
 * links, and more people who then make a Wrapped of their own?
 *
 * Readers of their own story are split in two, once per device:
 * - `ai`: asked about the picture on the first slide, as before;
 * - `control`: not asked, no picture drawn; the finale shares the plain card.
 * Readers who already answered the question before the test keep the
 * picture (`before`), and a team member can pick a group for a check with
 * `?picture_test=ai|control` (`qa_ai`, `qa_control`). Both are left out of
 * the comparison.
 *
 * This is the second round, from the release that brought the AI cards and
 * the new last slide (both groups have them). The first round's links carry
 * `wp_` instead of `wp2_`: still read, so their visits count for that round.
 *
 * Every link a reader shares carries `ref=wp2_<group>_<what>` (what: the
 * picture, the plain card, or the story link alone), and a visitor who
 * arrives with one keeps it for the visit, so their own Wrapped, if they make
 * one, counts for the share that brought them.
 *
 * To end the test, set CONTROL_SHARE to 0 and change PICTURE_TEST: groups
 * kept under the old name are then drawn again, a team member's pick aside.
 */

export const PICTURE_TEST = "wrapped_picture_2";
/** The share of new readers who get no picture. */
export const CONTROL_SHARE = 0.5;

const ARM_KEY = "whatsanalyze_wrapped_test";
const ARRIVAL_KEY = "whatsanalyze_wrapped_ref";

/** @typedef {"ai" | "control" | "before" | "qa_ai" | "qa_control"} PictureArm */
/** @typedef {"picture" | "plain" | "link"} ShareKind */

const ARMS = ["ai", "control", "before", "qa_ai", "qa_control"];
const KINDS = ["picture", "plain", "link"];
const REF = new RegExp(`^wp2?_(${ARMS.join("|")})_(${KINDS.join("|")})$`);

/** Where storage is blocked (private mode): stable for the tab at least. */
let memo = null;

const storage = (kind) => {
  try {
    return typeof window === "undefined" ? null : window[kind];
  } catch {
    return null;
  }
};

/** The group this device is in, if it has been drawn for this test. */
export function storedPictureArm() {
  if (memo) return memo;
  try {
    const saved = JSON.parse(
      storage("localStorage")?.getItem(ARM_KEY) ?? "null",
    );
    const current =
      saved?.test === PICTURE_TEST || saved?.arm?.startsWith?.("qa_");
    if (current && ARMS.includes(saved.arm)) {
      memo = saved.arm;
      return memo;
    }
  } catch {
    // Unreadable: drawn again below.
  }
  return null;
}

/**
 * The reader's group, drawn on their first own story and kept on the
 * device (a team member's pick included, rememberPickedArm). `answeredBefore`:
 * the picture question was answered before the test began. Returns the
 * group and whether it was drawn just now.
 *
 * @param {{ answeredBefore?: boolean, random?: () => number }} [options]
 * @returns {{ arm: PictureArm, assigned: boolean }}
 */
export function assignPictureArm({
  answeredBefore = false,
  random = Math.random,
} = {}) {
  const stored = storedPictureArm();
  if (stored) return { arm: stored, assigned: false };
  if (answeredBefore) return keep("before");
  return keep(random() < CONTROL_SHARE ? "control" : "ai");
}

/** A team member's pick, `?picture_test=ai|control`, as its own group. */
function pickedArm(search) {
  const picked = new URLSearchParams(search).get("picture_test");
  return picked === "ai" || picked === "control" ? `qa_${picked}` : null;
}

/**
 * Keeps a team member's pick, `?picture_test=ai|control` on any page they
 * open (plugins/wrapped-share-ref.client.js). Draws nothing.
 */
export function rememberPickedArm(search = "") {
  const picked = pickedArm(search);
  if (picked) keep(picked);
}

function keep(arm) {
  if (arm === memo) return { arm, assigned: false };
  memo = arm;
  try {
    storage("localStorage")?.setItem(
      ARM_KEY,
      JSON.stringify({ test: PICTURE_TEST, arm, at: new Date().toISOString() }),
    );
  } catch {
    // Kept for this tab only.
  }
  return { arm, assigned: true };
}

/** Whether this group gets the picture question (and the picture). */
export const getsPicture = (arm) => arm !== "control" && arm !== "qa_control";

/**
 * The tag a shared link carries: the sharer's group and what was shared.
 *
 * @param {PictureArm | null | undefined} arm
 * @param {ShareKind} kind
 */
export const shareRef = (arm, kind) =>
  arm && ARMS.includes(arm) && KINDS.includes(kind) ? `wp2_${arm}_${kind}` : "";

/** `&ref=…` for a link's query, or nothing outside the test. */
export const refParam = (arm, kind) => {
  const ref = shareRef(arm, kind);
  return ref ? `&ref=${ref}` : "";
};

/** A shared link's tag, if the query has one of ours. */
export function readShareRef(search = "") {
  const ref = new URLSearchParams(search).get("ref");
  return ref && REF.test(ref) ? ref : null;
}

/**
 * Keeps the tag of the link a visitor came in on, for the rest of the visit
 * (this tab), so that what they do next counts for that share.
 */
export function rememberArrival(search = "") {
  const ref = readShareRef(search);
  if (!ref) return;
  try {
    storage("sessionStorage")?.setItem(ARRIVAL_KEY, ref);
  } catch {
    // Not kept: the visit still counts by its own page view.
  }
}

/** The tag of the shared link this visit came in on, if any. */
export function arrivalRef() {
  try {
    const ref = storage("sessionStorage")?.getItem(ARRIVAL_KEY) ?? null;
    return ref && REF.test(ref) ? ref : null;
  } catch {
    return null;
  }
}

/** For tests: forget the tab's group. */
export function forgetPictureArm() {
  memo = null;
}
