/**
 * The screenshots behind the export guide on /wrapped. Step texts live in
 * the wrapped locales under exportGuide.iosSteps / androidSteps, in the same
 * order and the same number as the entries here.
 */
/** @typedef {"iOS" | "Android"} GuideSystem */

/**
 * Where the 👇 lands: its top-left corner, as a share of the phone frame.
 * @typedef {{ top?: string, left?: string } | null} GuidePointer
 */

/** @typedef {{ img: string, pointer: GuidePointer }} GuideScreen */

/** @type {GuideSystem[]} */
export const GUIDE_SYSTEMS = ["iOS", "Android"];

/**
 * Pointers put the fingertip on the thing to tap. The tip sits 8.6% of the
 * frame's width right of and 7.9% of its height below the hand's corner, so
 * each value is the target's position on the frame minus that (a little
 * higher for a label, so the hand does not cover the word).
 * @type {Record<GuideSystem, GuideScreen[]>}
 */
export const GUIDE_SCREENS = {
  iOS: [
    // The chat in the list
    {
      img: "/img/instructions/iOS/Frame1.png",
      pointer: { top: "17.3%", left: "21.2%" },
    },
    // The chat name in the header
    {
      img: "/img/instructions/iOS/Frame2.png",
      pointer: { top: "0.2%", left: "32.6%" },
    },
    // "Export chat"
    {
      img: "/img/instructions/iOS/Frame3.png",
      pointer: { top: "76.1%", left: "15%" },
    },
    // "Without media"
    {
      img: "/img/instructions/iOS/Frame4.png",
      pointer: { top: "81.1%", left: "15%" },
    },
    // "Save to Files"
    {
      img: "/img/instructions/iOS/Frame5.png",
      pointer: { top: "44%", left: "52%" },
    },
    // "On My iPhone"
    {
      img: "/img/instructions/iOS/Frame6.png",
      pointer: { top: "36.9%", left: "23.8%" },
    },
    // The upload box
    {
      img: "/img/instructions/iOS/Frame7.png",
      pointer: { top: "60.7%", left: "42%" },
    },
  ],
  // Android/1.png (the "install app" prompt) belongs to no step.
  Android: [
    // ⋮
    {
      img: "/img/instructions/Android/2.png",
      pointer: { top: "6.9%", left: "79.1%" },
    },
    // "More"
    {
      img: "/img/instructions/Android/3.png",
      pointer: { top: "31.9%", left: "47.4%" },
    },
    // "Export chat"
    {
      img: "/img/instructions/Android/4.png",
      pointer: { top: "21.7%", left: "53.4%" },
    },
    // "Without media"
    {
      img: "/img/instructions/Android/5.png",
      pointer: { top: "44.9%", left: "21.4%" },
    },
    // Drive, "Save to Drive"
    {
      img: "/img/instructions/Android/6.png",
      pointer: { top: "60.9%", left: "30%" },
    },
  ],
};
