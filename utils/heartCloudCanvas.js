import { chartFontFamily } from "~/utils/chartTheme";
import { GLASS, heartCloudSteps, layoutHeartCloud } from "~/utils/heartCloud";

/**
 * Draws the heart word cloud (layout in utils/heartCloud.js) on a canvas, in
 * the font of the page and its charts. Shared by the Wrapped slide
 * (components/charts/HeartCloudCanvas.vue) and the Wrapped share image
 * (utils/wrapped/shareCard.ts), so both show the same picture.
 */

/** Ink cells are this many px a side: fine enough to tuck words together. */
const CELL = 2;

/** The heart's own width to height; a box of this shape has no empty bands. */
export const HEART_RATIO = 480 / 417;

const fontAt = (size) => `800 ${size}px ${chartFontFamily}`;

/**
 * A word's ink as grid cells. Drawn at one px a cell, so the canvas does the
 * sampling and there is a quarter of the pixels to read back, and always on
 * the same canvas: resizing it for every word costs more than the drawing.
 */
function rasterizer() {
  const scratch = document.createElement("canvas");
  scratch.width = 256;
  scratch.height = 256;
  const ctx = scratch.getContext("2d", { willReadFrequently: true });
  // Widths grow with the font size, so each word is measured once.
  const PROBE = 100;
  const widths = new Map();
  const widthOf = (text) => {
    let width = widths.get(text);
    if (width === undefined) {
      ctx.font = fontAt(PROBE);
      width = ctx.measureText(text).width / PROBE;
      widths.set(text, width);
    }
    return width;
  };
  return (text, size, angle) => {
    const textWidth = widthOf(text) * size;
    const textHeight = size * 1.25;
    const cos = Math.abs(Math.cos(angle));
    const sin = Math.abs(Math.sin(angle));
    // An even number of cells, so the sprite's centre is the word's.
    const span = (px) => Math.ceil(px / (CELL * 2)) * 2 + 2;
    const cols = span(textWidth * cos + textHeight * sin);
    const rows = span(textWidth * sin + textHeight * cos);
    if (cols > scratch.width || rows > scratch.height) {
      scratch.width = Math.max(cols, scratch.width);
      scratch.height = Math.max(rows, scratch.height);
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cols, rows);
    ctx.font = fontAt(size);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.translate(cols / 2, rows / 2);
    ctx.rotate(angle);
    ctx.scale(1 / CELL, 1 / CELL);
    ctx.fillText(text, 0, 0);
    const { data } = ctx.getImageData(0, 0, cols, rows);
    const mask = new Uint8Array(cols * rows);
    for (let at = 0; at < mask.length; at++) {
      if (data[at * 4 + 3] > 12) mask[at] = 1;
    }
    return { cols, rows, mask };
  };
}

/** The empty heart. It is the whole picture: what is around it stays clear. */
export function paintHeart(ctx, heart, width, height, look = GLASS) {
  const background = ctx.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, look.background[0]);
  background.addColorStop(1, look.background[1]);
  ctx.beginPath();
  heart.forEach(({ x, y }, i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
  ctx.fillStyle = background;
  ctx.fill();
  if (look.line) {
    // Clipped to the heart, which reaches the canvas's edge: the inner half
    // of a 2 px stroke is a 1 px border all the way round.
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = look.line;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }
}

/** One placed word; the pose is where it is on its way (heartCloudFall.js). */
export function paintWord(ctx, word, { drop = 0, scale = 1, alpha = 1 } = {}) {
  ctx.save();
  ctx.font = fontAt(word.size);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.globalAlpha = alpha;
  ctx.fillStyle = word.color;
  ctx.translate(word.x, word.y - drop);
  ctx.rotate(word.angle);
  ctx.scale(scale, scale);
  ctx.fillText(word.text, 0, 0);
  ctx.restore();
}

/**
 * The words as ready-made pictures on one canvas, so moving them is copying
 * pixels: drawing tilted text anew at a new size every frame is what a phone
 * can't keep up with. Returns paint(ctx, word, pose), as paintWord().
 */
export function wordSprites(words, scale) {
  const GAP = 2;
  const sheetWidth = Math.max(1024, ...words.map((w) => w.width + GAP));
  const places = new Map();
  let x = 0;
  let y = 0;
  let shelf = 0;
  for (const word of [...words].sort((a, b) => b.height - a.height)) {
    if (x + word.width > sheetWidth) {
      x = 0;
      y += shelf + GAP;
      shelf = 0;
    }
    places.set(word, { x, y });
    x += word.width + GAP;
    shelf = Math.max(shelf, word.height);
  }
  const sheet = document.createElement("canvas");
  sheet.width = Math.ceil(sheetWidth * scale);
  sheet.height = Math.ceil((y + shelf) * scale);
  const sheetCtx = sheet.getContext("2d");
  sheetCtx.setTransform(scale, 0, 0, scale, 0, 0);
  for (const [word, at] of places) {
    paintWord(sheetCtx, {
      ...word,
      x: at.x + word.width / 2,
      y: at.y + word.height / 2,
    });
  }
  return (ctx, word, { drop = 0, scale: grow = 1, alpha = 1 } = {}) => {
    const at = places.get(word);
    const { width, height } = word;
    if (grow <= 0) return;
    ctx.globalAlpha = alpha;
    ctx.drawImage(
      sheet,
      at.x * scale,
      at.y * scale,
      width * scale,
      height * scale,
      word.x - (width * grow) / 2,
      word.y - drop - (height * grow) / 2,
      width * grow,
      height * grow,
    );
    ctx.globalAlpha = 1;
  };
}

/** The last layout and what it was made from, for `reuse`. */
let last = null;

const sameWords = (a, b) =>
  a.length === b.length &&
  a.every((word, i) => word.text === b[i].text && word.value === b[i].value);

/**
 * The finished cloud, width × height from the origin. Returns its layout.
 * `reuse`: the layout just made for the same words will do, scaled to this
 * size. Finding a place for every word is the slow part.
 */
export function drawHeartCloud(
  ctx,
  words,
  { width, height, maxWords, look = GLASS, reuse = false },
) {
  if (reuse && last?.look === look && sameWords(last.words, words)) {
    ctx.save();
    ctx.scale(width / last.width, height / last.height);
    paintCloud(ctx, last.layout, last.width, last.height, look);
    ctx.restore();
    return last.layout;
  }
  const layout = layoutHeartCloud(
    words,
    layoutOptions({ width, height, maxWords, look }),
  );
  if (layout.words.length) last = { words, look, width, height, layout };
  paintCloud(ctx, layout, width, height, look);
  return layout;
}

const layoutOptions = ({ width, height, maxWords, look }) => ({
  width,
  height,
  cell: CELL,
  maxWords,
  palette: look.words,
  rasterize: rasterizer(),
});

/** Work this long, in ms, then let the page draw a frame. */
const SLICE_MS = 6;
export const nextTask = () => new Promise((resolve) => setTimeout(resolve));

/**
 * drawHeartCloud() without holding up the page, for a cloud that has an
 * entrance to make. Resolves to its layout, or to null once `stopped()`.
 */
export async function drawHeartCloudInSlices(
  ctx,
  words,
  { width, height, maxWords, look = GLASS, stopped },
) {
  const steps = heartCloudSteps(
    words,
    layoutOptions({ width, height, maxWords, look }),
  );
  let until = performance.now() + SLICE_MS;
  let step = steps.next();
  while (!step.done) {
    if (performance.now() > until) {
      await nextTask();
      if (stopped()) return null;
      until = performance.now() + SLICE_MS;
    }
    step = steps.next();
  }
  const layout = step.value;
  if (layout.words.length) last = { words, look, width, height, layout };
  await nextTask();
  if (stopped()) return null;
  paintCloud(ctx, layout, width, height, look);
  return layout;
}

function paintCloud(ctx, { heart, words }, width, height, look) {
  paintHeart(ctx, heart, width, height, look);
  for (const word of words) paintWord(ctx, word);
}
