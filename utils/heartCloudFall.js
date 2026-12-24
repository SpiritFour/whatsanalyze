/**
 * How the word cloud's words arrive: the ranked words fall and fill the heart
 * from the bottom up, then the small copies pop into the gaps between them.
 */

/** How long one word takes to arrive. */
export const FALL_MS = 620;
/** The ranked words set off within this time, the small copies after it. */
const RANKED_SPREAD = 1100;
const FILLER_FROM = 1000;
const FILLER_SPREAD = 700;

/** [{ word, delay }]: when each word sets off, in ms, the lowest first. */
export function fallSchedule(words, height) {
  return words.map((word) => {
    const up = Math.min(Math.max(1 - word.y / height, 0), 1);
    return {
      word,
      delay: word.filler
        ? FILLER_FROM + up * FILLER_SPREAD
        : up * RANKED_SPREAD,
    };
  });
}

/** Runs past 1 a little before it settles there. */
function overshoot(t) {
  const back = 1.4;
  return 1 + (back + 1) * (t - 1) ** 3 + back * (t - 1) ** 2;
}

/** Where a word is `ms` after it set off: px above its place, scale, alpha. */
export function poseAt(ms, word, height) {
  const t = Math.min(Math.max(ms / FALL_MS, 0), 1);
  const alpha = Math.min(1, t * 4);
  if (word.filler) return { drop: 0, scale: Math.max(0, overshoot(t)), alpha };
  return {
    drop: (1 - overshoot(t)) * height * 0.45,
    scale: 0.6 + 0.4 * t,
    alpha,
  };
}
