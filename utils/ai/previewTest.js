/**
 * The AI preview test: do locked cards that name what they hold (their real
 * titles and how many messages they quote) bring more subscribe clicks than
 * blurred filler? Split like Wrapped's picture test
 * (utils/wrapped/pictureTest.js): once per device, half and half.
 *
 * It ended when the preview's charts opened (December 2026): they come with
 * readable titles, so everyone is in `named`.
 *
 * - `named`: locked cards show their titles and counts;
 * - `filler`: blurred filler, as before.
 *
 * A team member can pick one with `?preview_test=named|filler` (kept as
 * `qa_named`, `qa_filler`, left out of the comparison). To end the test,
 * set FILLER_SHARE to 0 and change PREVIEW_TEST.
 */

export const PREVIEW_TEST = "ai_preview_charts_1";
/** The share of new visitors who keep the filler. */
export const FILLER_SHARE = 0;

const ARM_KEY = "whatsanalyze_ai_preview_test";
const ARMS = ["named", "filler", "qa_named", "qa_filler"];

/** Where storage is blocked (private mode): stable for the tab at least. */
let memo = null;

const storage = () => {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
};

/** The group this device is in, if it has been drawn for this test. */
export function storedPreviewArm() {
  if (memo) return memo;
  try {
    const saved = JSON.parse(storage()?.getItem(ARM_KEY) ?? "null");
    if (saved?.test === PREVIEW_TEST && ARMS.includes(saved.arm)) {
      memo = saved.arm;
      return memo;
    }
  } catch {
    // Unreadable: drawn again.
  }
  return null;
}

function keep(arm) {
  if (arm === memo) return { arm, assigned: false };
  memo = arm;
  try {
    storage()?.setItem(
      ARM_KEY,
      JSON.stringify({ test: PREVIEW_TEST, arm, at: new Date().toISOString() }),
    );
  } catch {
    // Kept for this tab only.
  }
  return { arm, assigned: true };
}

/**
 * The visitor's group, drawn on their first preview and kept on the device.
 * `search`: the page's query, for a team member's pick.
 *
 * @returns {{ arm: string, assigned: boolean }}
 */
export function assignPreviewArm({ search = "", random = Math.random } = {}) {
  const picked = new URLSearchParams(search).get("preview_test");
  if (picked === "named" || picked === "filler") return keep(`qa_${picked}`);
  const stored = storedPreviewArm();
  if (stored) return { arm: stored, assigned: false };
  return keep(random() < FILLER_SHARE ? "filler" : "named");
}

/** Whether this group's locked cards name what they hold. */
export const namesLocks = (arm) => arm === "named" || arm === "qa_named";

/** For tests: forget the tab's group. */
export function forgetPreviewArm() {
  memo = null;
}
