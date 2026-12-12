import { experiment } from "../experiment";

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
 * Every link a reader shares carries `ref=wp_<group>_<what>` (what: the
 * picture, the plain card, or the story link alone), and a visitor who
 * arrives with one keeps it for the visit, so their own Wrapped, if they make
 * one, counts for the share that brought them.
 *
 * To end the test, set CONTROL_SHARE to 0 and change PICTURE_TEST: groups
 * kept under the old name are then drawn again.
 */

export const PICTURE_TEST = "wrapped_picture_1";
/** The share of new readers who get no picture. */
export const CONTROL_SHARE = 0.5;

export const PICTURE_WEIGHTS = {
  control: CONTROL_SHARE,
  ai: 1 - CONTROL_SHARE,
};
export const PICTURE_STORAGE = {
  key: "whatsanalyze_wrapped_test",
  excluded: ["before", "qa_ai", "qa_control"],
};
const groups = experiment(PICTURE_TEST, PICTURE_WEIGHTS, PICTURE_STORAGE);
const ARRIVAL_KEY = "whatsanalyze_wrapped_ref";

/** @typedef {"ai" | "control" | "before" | "qa_ai" | "qa_control"} PictureArm */
/** @typedef {"picture" | "plain" | "link"} ShareKind */

const ARMS = [...Object.keys(PICTURE_WEIGHTS), ...PICTURE_STORAGE.excluded];
const KINDS = ["picture", "plain", "link"];
const REF = new RegExp(`^wp_(${ARMS.join("|")})_(${KINDS.join("|")})$`);

const storage = (kind) => {
  try {
    return typeof window === "undefined" ? null : window[kind];
  } catch {
    return null;
  }
};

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
  if (picked) groups.keep(picked);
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
  arm && ARMS.includes(arm) && KINDS.includes(kind) ? `wp_${arm}_${kind}` : "";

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
