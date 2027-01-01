/**
 * Word and emoji cloud layout, without a charting library.
 *
 * The most frequent word goes in the middle; every other one walks out along
 * a spiral (stretched to the cloud's shape) until its box touches nothing
 * placed before it. Font size follows frequency on a square-root scale, so a
 * word used ten times as often is not ten times as tall. Some words stand
 * on end, as in the clouds people know. A word that fits nowhere is tried a
 * little smaller, then left out.
 *
 * Deterministic and synchronous: the same words in the same box always give
 * the same picture, at once. No animation, no timers, nothing to wait for
 * before a PDF or share image can be taken.
 *
 * `measure(text, size)` returns { width, ascent, descent } in px; the
 * component passes canvas measureText, tests a stub.
 */

const SPIRAL_STEPS = 1800;
const SHRINK = [1, 0.85, 0.7, 0.55];

function overlaps(a, b, gap) {
  return (
    a.x < b.x + b.w + gap &&
    b.x < a.x + a.w + gap &&
    a.y < b.y + b.h + gap &&
    b.y < a.y + a.h + gap
  );
}

export function layoutCloud(
  words,
  {
    width,
    height,
    minFont = 10,
    maxFont = 60,
    measure,
    rotateEvery = 0,
    gap = 2,
    maxWords = 150,
  },
) {
  if (!width || !height || !words?.length) return [];
  const sorted = [...words]
    .filter((word) => word.text && word.value > 0)
    .sort((a, b) => b.value - a.value)
    .slice(0, maxWords);
  if (!sorted.length) return [];

  const most = sorted[0].value;
  const least = sorted[sorted.length - 1].value;
  const span = most - least || 1;
  const cx = width / 2;
  const cy = height / 2;
  const stretch = width / height;
  const placed = [];

  sorted.forEach((word, index) => {
    const weight = (word.value - least) / span;
    // Long words stand on end now and then, never the few biggest.
    const rotated = rotateEvery > 0 && index > 2 && index % rotateEvery === 0;
    let base = minFont + (maxFont - minFont) * Math.sqrt(weight);

    for (const factor of SHRINK) {
      const size = Math.max(6, base * factor);
      const metrics = measure(word.text, size);
      const textWidth = metrics.width;
      const textHeight = metrics.ascent + metrics.descent;
      const w = rotated ? textHeight : textWidth;
      const h = rotated ? textWidth : textHeight;
      if (w > width || h > height) continue;

      for (let step = 0; step < SPIRAL_STEPS; step++) {
        const angle = step * 0.32;
        const radius = 1.6 * angle;
        const x = cx + radius * Math.cos(angle) * stretch - w / 2;
        const y = cy + radius * Math.sin(angle) - h / 2;
        if (x < 0 || y < 0 || x + w > width || y + h > height) {
          // Spiralled past every edge: there is no room left for this size.
          if (radius * Math.min(1, stretch) > Math.max(width, height)) break;
          continue;
        }
        const box = { x, y, w, h };
        if (placed.some((other) => overlaps(box, other, gap))) continue;
        placed.push({
          ...box,
          text: word.text,
          value: word.value,
          size,
          rotated,
          ascent: metrics.ascent,
          descent: metrics.descent,
          textWidth,
        });
        return;
      }
    }
  });

  return placed;
}

// The series hues (utils/colors.js), adjusted for small text on each surface.
const lightCard = [
  "#0f6b5a",
  "#b74712",
  "#175fb4",
  "#936000",
  "#237427",
  "#ae316c",
  "#4a3aa7",
  "#ba3339",
];
const darkCard = [
  "#70dfc4",
  "#ffa573",
  "#88bfff",
  "#ffc655",
  "#88d884",
  "#ff9aca",
  "#b7aaff",
  "#ff9394",
];

// Key by text so skipping a word in a smaller box never recolours the rest.
export function wordColor(text, dark = false) {
  const palette = dark ? darkCard : lightCard;
  let hash = 0;
  for (let i = 0; i < text.length; i++) {
    hash = (31 * hash + text.charCodeAt(i)) >>> 0;
  }
  return palette[hash % palette.length];
}
