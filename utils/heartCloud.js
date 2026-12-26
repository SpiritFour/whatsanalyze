/**
 * The word cloud's heart: words packed inside a heart silhouette, at random
 * angles, with the gaps between them filled by smaller copies.
 *
 * Collision is tested on a grid of small cells rather than on boxes, so a
 * tilted word only claims the cells its letters cover and the next word can
 * tuck into the corners around it. Cells outside the heart start out taken.
 *
 * "Random" comes from a generator seeded by the words themselves: the same
 * chat always gives the same picture, so the slide and its share image agree,
 * and nothing has to be re-rolled on a resize.
 *
 * `rasterize(text, size, angle)` returns { cols, rows, mask } — the cells
 * (`cell` px each) a word covers when drawn centred in a cols × rows box,
 * mask[row * cols + col] = 1 where ink is. The component renders the word on
 * a canvas; tests pass a stub.
 */

/**
 * On a Wrapped slide and its share card: the see-through panel their cards
 * are made of (--s-card and --s-line of the violet theme in
 * components/wrapped/StoryContainer.vue), with words light enough for it.
 */
export const GLASS = {
  background: ["rgba(255, 255, 255, 0.14)", "rgba(255, 255, 255, 0.14)"],
  line: "rgba(255, 255, 255, 0.18)",
  words: ["#ffffff", "#d6ff3f", "#ffc9f0", "#9beeff", "#ffe27a"],
};

/** Share of the heart the words' ink would fill at the first size tried. */
const FIRST_FILL = 0.48;
/** Each further try is this much smaller, and there are this many at most. */
const STEP_DOWN = 0.93;
const MAX_STEPS = 24;
/** A very long word is capped at this share of the heart's width. */
const MAX_WORD_WIDTH = 0.8;
/** Room between the words and the heart's edge, in px. */
const EDGE = 3;
/** Filler sprites drawn per cloud, and how many are tried at each cell. */
const FILLER_POOL = 90;
const FILLER_TRIES = 14;
/** Tilts stay within ±60° so no word has to be read upside down. */
const MAX_TILT = Math.PI / 3;

/** mulberry32: small, fast, good enough for placing words. */
export function seededRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** FNV-1a over the words and their counts. */
export function hashWords(words) {
  let hash = 0x811c9dc5;
  for (const { text, value } of words) {
    const key = `${text}:${value};`;
    for (let i = 0; i < key.length; i++) {
      hash ^= key.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
  }
  return hash >>> 0;
}

/**
 * The heart of a like button (Instagram's proportions, 48 × 41.7 units): big
 * round lobes, gently curved sides and a small soft tip. The right half as
 * cubic Béziers, from the notch clockwise to the bottom, x from the axis and
 * y from the top; the left half mirrors it.
 */
const HEART_START = [0, 5.6];
const HEART_CURVES = [
  [2.7, 1.8, 6.1, 0, 10.6, 0],
  [18, 0, 24, 6.5, 24, 14.5],
  [24, 21.9, 18.7, 26.5, 13.4, 30.9],
  [12.7, 31.4, 12.1, 32, 11.4, 32.6],
  [10.7, 33.2, 10.1, 33.8, 9.4, 34.4],
  [4.4, 39, 2.6, 40.6, 1.6, 41.2],
  [1.1, 41.5, 0.5, 41.7, 0, 41.7],
];

function rightHalf(perCurve) {
  const points = [{ x: HEART_START[0], y: HEART_START[1] }];
  for (const [x1, y1, x2, y2, x3, y3] of HEART_CURVES) {
    const { x: x0, y: y0 } = points.at(-1);
    for (let i = 1; i <= perCurve; i++) {
      const t = i / perCurve;
      const u = 1 - t;
      const at = (a, b, c, d) =>
        u ** 3 * a + 3 * u * u * t * b + 3 * u * t * t * c + t ** 3 * d;
      points.push({ x: at(x0, x1, x2, x3), y: at(y0, y1, y2, y3) });
    }
  }
  return points;
}

/**
 * The heart's outline as a polygon, fitted to the box with `padding` px on
 * every side.
 */
export function heartPolygon(width, height, { padding = 0 } = {}) {
  const right = rightHalf(24);
  // The notch and the bottom lie on the axis, so only one half has them.
  const left = right
    .slice(1, -1)
    .reverse()
    .map(({ x, y }) => ({ x: -x, y }));
  const raw = [...right, ...left];
  const xs = raw.map((p) => p.x);
  const ys = raw.map((p) => p.y);
  const [minX, maxX] = [Math.min(...xs), Math.max(...xs)];
  const [minY, maxY] = [Math.min(...ys), Math.max(...ys)];
  const scale = Math.min(
    (width - padding * 2) / (maxX - minX),
    (height - padding * 2) / (maxY - minY),
  );
  const offsetX = (width - (maxX - minX) * scale) / 2 - minX * scale;
  const offsetY = (height - (maxY - minY) * scale) / 2 - minY * scale;
  return raw.map((p) => ({
    x: p.x * scale + offsetX,
    y: p.y * scale + offsetY,
  }));
}

/** 1 for every cell whose centre lies outside the polygon (scanline fill). */
export function outsideMask(polygon, cols, rows, cell) {
  const grid = new Uint8Array(cols * rows).fill(1);
  for (let row = 0; row < rows; row++) {
    const y = (row + 0.5) * cell;
    const crossings = [];
    for (let i = 0; i < polygon.length; i++) {
      const a = polygon[i];
      const b = polygon[(i + 1) % polygon.length];
      if (a.y <= y !== b.y <= y) {
        crossings.push(a.x + ((y - a.y) / (b.y - a.y)) * (b.x - a.x));
      }
    }
    crossings.sort((p, q) => p - q);
    for (let k = 0; k + 1 < crossings.length; k += 2) {
      const from = Math.max(0, Math.ceil(crossings[k] / cell - 0.5));
      const to = Math.min(cols - 1, Math.floor(crossings[k + 1] / cell - 0.5));
      for (let col = from; col <= to; col++) grid[row * cols + col] = 0;
    }
  }
  return grid;
}

/** The sprite grown by `gap` cells on every side, so words keep apart. */
function dilate({ cols, rows, mask }, gap) {
  if (!gap) return { cols, rows, mask };
  const outCols = cols + gap * 2;
  const outRows = rows + gap * 2;
  const out = new Uint8Array(outCols * outRows);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (!mask[row * cols + col]) continue;
      for (let dy = 0; dy <= gap * 2; dy++) {
        for (let dx = 0; dx <= gap * 2; dx++) {
          out[(row + dy) * outCols + col + dx] = 1;
        }
      }
    }
  }
  return { cols: outCols, rows: outRows, mask: out };
}

/** The set cells of a sprite as offsets, for a fast fit test. */
function inkCells(sprite) {
  const cells = [];
  for (let row = 0; row < sprite.rows; row++) {
    for (let col = 0; col < sprite.cols; col++) {
      if (sprite.mask[row * sprite.cols + col]) cells.push(row, col);
    }
  }
  return cells;
}

function fits(grid, cols, rows, ink, left, top) {
  for (let i = 0; i < ink.length; i += 2) {
    const row = top + ink[i];
    const col = left + ink[i + 1];
    if (row < 0 || col < 0 || row >= rows || col >= cols) return false;
    if (grid[row * cols + col]) return false;
  }
  return true;
}

function claim(grid, cols, rows, ink, left, top) {
  for (let i = 0; i < ink.length; i += 2) {
    const row = top + ink[i];
    const col = left + ink[i + 1];
    if (row < 0 || col < 0 || row >= rows || col >= cols) continue;
    grid[row * cols + col] = 1;
  }
}

/**
 * Lay the cloud out. Returns { heart, words }: the heart polygon (px) and the
 * placed words, each { text, value, size, angle, x, y, color, filler } with
 * x/y the word's centre in px, width/height the box around it as tilted and
 * angle in radians. Fillers are the small
 * copies that fill the gaps; they come after the ranked words.
 */
export function layoutHeartCloud(words, options) {
  const steps = heartCloudSteps(words, options);
  let step = steps.next();
  while (!step.done) step = steps.next();
  return step.value;
}

/**
 * layoutHeartCloud() a word at a time: yields between words, so a page can
 * spread the work over several frames, and returns the layout.
 */
export function* heartCloudSteps(
  words,
  {
    width,
    height,
    rasterize,
    cell = 2,
    gap = 1,
    maxWords = 80,
    maxFillers = 600,
    palette = GLASS.words,
  },
) {
  const heart = heartPolygon(width, height);
  if (!width || !height || !words?.length) return { heart, words: [] };

  const ranked = [...words]
    .filter((word) => word.text && word.value > 0)
    .sort((a, b) => b.value - a.value)
    .slice(0, maxWords);
  if (!ranked.length) return { heart, words: [] };

  const heartWidth =
    Math.max(...heart.map((p) => p.x)) - Math.min(...heart.map((p) => p.x));
  // The size below which a ranked word is hard to read.
  const legible = Math.max(8, heartWidth * 0.022);

  const cols = Math.ceil(width / cell);
  const rows = Math.ceil(height / cell);
  const outside = outsideMask(
    heartPolygon(width, height, { padding: EDGE }),
    cols,
    rows,
    cell,
  );

  // The heart's visual middle: the centroid of its free cells, which sits in
  // the wide upper half where the biggest words have room.
  let sumX = 0;
  let sumY = 0;
  const free = [];
  for (let at = 0; at < outside.length; at++) {
    if (outside[at]) continue;
    sumX += at % cols;
    sumY += Math.floor(at / cols);
    free.push(at);
  }
  if (!free.length) return { heart, words: [] };
  const centreCol = sumX / free.length;
  const centreRow = sumY / free.length;
  // Every other free cell, by distance from the middle: where the ranked
  // words look for room. Checking them all, rather than walking a spiral,
  // finds the narrow gaps a spiral steps over.
  const nearestFirst = free
    .filter((at) => (at % cols) % 2 === 0 && Math.floor(at / cols) % 2 === 0)
    .map((at) => ({
      at,
      distance: Math.hypot(
        (at % cols) - centreCol,
        Math.floor(at / cols) - centreRow,
      ),
    }))
    .sort((p, q) => p.distance - q.distance)
    .map(({ at }) => at);

  const spriteFor = (text, size, angle) => {
    const sprite = rasterize(text, size, angle);
    return { ...sprite, ink: inkCells(sprite) };
  };

  let grid;
  let random;
  let placed;
  const put = (word, size, angle, sprite, left, top, filler) => {
    // Only the word already there keeps its distance: growing both would
    // double the gap.
    claim(
      grid,
      cols,
      rows,
      inkCells(dilate(sprite, gap)),
      left - gap,
      top - gap,
    );
    placed.push({
      text: word.text,
      value: word.value,
      size,
      angle,
      x: (left + sprite.cols / 2) * cell,
      y: (top + sprite.rows / 2) * cell,
      width: sprite.cols * cell,
      height: sprite.rows * cell,
      color: palette[Math.floor(random() * palette.length)],
      filler,
    });
  };
  const tilt = () => (random() * 2 - 1) * MAX_TILT;

  // A word's size follows its count alone: the area it covers grows with how
  // often it was used (so the height with the square root), and words used
  // equally often are equally big. Only the scale all of them share changes.
  const most = ranked[0].value;
  const weight = (word) => Math.sqrt(word.value / most);

  // How wide and how inky each word is per px of font size, measured once.
  const PROBE = 24;
  let inkAtOne = 0;
  const widest = new Map();
  for (const word of ranked) {
    yield;
    const sprite = spriteFor(word.text, PROBE, 0);
    inkAtOne +=
      (sprite.ink.length / 2) * cell * cell * (weight(word) / PROBE) ** 2;
    widest.set(
      word,
      (heartWidth * MAX_WORD_WIDTH * PROBE) / (sprite.cols * cell),
    );
  }
  if (!inkAtOne) return { heart, words: [] };
  const sizeOf = (word, scale) =>
    Math.min(Math.max(legible, scale * weight(word)), widest.get(word));

  // Biggest first, each at the free spot nearest the middle where it fits.
  // Returns false at the first word without room, unless `partial`.
  const placeRanked = function* (scale, partial) {
    grid = outside.slice();
    random = seededRandom(hashWords(ranked));
    placed = [];
    for (const [index, word] of ranked.entries()) {
      yield;
      const size = sizeOf(word, scale);
      // The top word stays level, so the cloud's headline reads at a glance.
      const angles = index === 0 ? [0] : [tilt(), tilt(), 0];
      const found = angles.some((angle) => {
        const sprite = spriteFor(word.text, size, angle);
        if (!sprite.ink.length) return false;
        const halfCols = Math.floor(sprite.cols / 2);
        const halfRows = Math.floor(sprite.rows / 2);
        for (const at of nearestFirst) {
          if (grid[at]) continue;
          const left = (at % cols) - halfCols;
          const top = Math.floor(at / cols) - halfRows;
          if (fits(grid, cols, rows, sprite.ink, left, top)) {
            put(word, size, angle, sprite, left, top, false);
            return true;
          }
        }
        return false;
      });
      if (!found && !partial) return false;
    }
    return true;
  };
  // As big as the heart allows: start a little too big and step down until
  // every word has room. Few words come out large, many come out small.
  let scale = Math.sqrt((free.length * cell * cell * FIRST_FILL) / inkAtOne);
  for (let step = 0; step < MAX_STEPS; step++) {
    if (yield* placeRanked(scale, step === MAX_STEPS - 1)) break;
    scale *= STEP_DOWN;
  }

  // The gaps: small copies of the same words. A pool of them is drawn once
  // (rasterizing is the slow part on a canvas), then every cell still free,
  // in shuffled order, gets the first few of the pool that fit there.
  // They stay under the smallest ranked word, so no copy looks like a count.
  const smallest = Math.min(...placed.map((word) => word.size));
  const fillHigh = Math.min(smallest * 0.9, heartWidth * 0.045);
  const fillLow = Math.min(fillHigh, Math.max(5, heartWidth * 0.014));
  const pool = [];
  for (let i = 0; i < FILLER_POOL && placed.length; i++) {
    yield;
    const word = placed[Math.floor(random() * placed.length)];
    const size = fillLow + random() * (fillHigh - fillLow);
    const angle = tilt();
    const sprite = spriteFor(word.text, size, angle);
    if (sprite.ink.length) pool.push({ word, size, angle, sprite });
  }
  // Smallest last, so the bigger fillers get the first pick of the room.
  pool.sort((p, q) => q.size - p.size);
  const open = free.filter((at) => !grid[at]);
  for (let i = open.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [open[i], open[j]] = [open[j], open[i]];
  }
  let fillers = 0;
  for (const at of open) {
    if (fillers >= maxFillers || !pool.length) break;
    if (grid[at]) continue;
    yield;
    // A few of the pool from big to small, each a random pick of its band.
    for (let k = 0; k < FILLER_TRIES; k++) {
      const pick = Math.floor(((k + random()) / FILLER_TRIES) * pool.length);
      const { word, size, angle, sprite } = pool[pick];
      const left = (at % cols) - Math.floor(sprite.cols / 2);
      const top = Math.floor(at / cols) - Math.floor(sprite.rows / 2);
      if (fits(grid, cols, rows, sprite.ink, left, top)) {
        put(word, size, angle, sprite, left, top, true);
        fillers++;
        break;
      }
    }
  }

  return { heart, words: placed };
}
