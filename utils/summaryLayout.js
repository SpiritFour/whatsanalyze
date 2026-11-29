/**
 * Re-pack the downloaded results summary into something shaped like a picture.
 *
 * On a phone the results are one column of cards, so a straight capture of
 * the page is a strip a few hundred pixels wide and many thousands tall. The
 * page is still captured once, as it is laid out, and then each card is cut
 * out of that capture and laid into columns on a new canvas, as many columns
 * as it takes to come close to TARGET_RATIO. Cards are cut, never redrawn, so
 * the charts stay exactly as sharp as they were on screen.
 */

/** Width over height the packed image aims for. */
export const TARGET_RATIO = 16 / 9;

/** Space around and between the cards in the packed image, in CSS pixels. */
const GAP = 24;

/** Most columns tried. Past this the cards would be too small to read. */
const MAX_COLUMNS = 8;

/** iOS Safari refuses to draw on a canvas with more pixels than this. */
const MAX_CANVAS_AREA = 16777216;

/**
 * The cards in `elements` and below them, in reading order. Grids and `display: contents`
 * wrappers are opened up, so that each card is placed on its own rather than
 * a whole row of them as one block. A grid marked
 * `data-summary-keep-together` stays one block.
 */
function collectCards(elements) {
  const cards = [];
  const visit = (element) => {
    const view = element.ownerDocument.defaultView;
    const style = view.getComputedStyle(element);
    if (style.display === "none" || style.visibility === "hidden") return;
    const keepTogether = element.hasAttribute("data-summary-keep-together");
    if (
      style.display === "contents" ||
      (style.display.includes("grid") && !keepTogether)
    ) {
      Array.from(element.children).forEach(visit);
      return;
    }
    const rect = element.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    cards.push(element);
  };
  elements.forEach(visit);
  return cards;
}

/**
 * Where everything sits in the cloned page html2canvas is about to draw, in
 * CSS pixels from the top left corner of `root`. Measured on the clone, not
 * the live page: html2canvas leaves the ignored elements out of its clone,
 * and everything below them moves up.
 *
 * The first child of `root` is the title row; only its title is kept, and it
 * goes across the top of the packed image.
 */
export function measureSummary(root) {
  if (!root) return null;
  const origin = root.getBoundingClientRect();
  const box = (element) => {
    const rect = element.getBoundingClientRect();
    return {
      x: rect.left - origin.left,
      y: rect.top - origin.top,
      width: rect.width,
      height: rect.height,
    };
  };

  const [titleRow, ...rest] = Array.from(root.children);
  const title = titleRow?.firstElementChild || titleRow;

  return {
    title: title ? box(title) : null,
    cards: collectCards(rest).map(box),
  };
}

/**
 * Shortest-column-first placement of cards that share one width. Returns the
 * position of each card and the height of the tallest column.
 */
function packColumns(cards, columns, columnWidth) {
  const heights = new Array(columns).fill(0);
  const placed = cards.map((card) => {
    const column = heights.indexOf(Math.min(...heights));
    const scale = columnWidth / card.width;
    const height = card.height * scale;
    const position = {
      x: column * (columnWidth + GAP),
      y: heights[column],
      width: columnWidth,
      height,
    };
    heights[column] += height + GAP;
    return position;
  });
  return { placed, height: Math.max(0, ...heights) - GAP };
}

/**
 * The layout of the packed image: how many columns, where each card goes and
 * how big the whole thing is, all in CSS pixels. Picks the column count whose
 * shape is closest to TARGET_RATIO.
 */
export function planLayout(summary, targetRatio = TARGET_RATIO) {
  const cards = summary?.cards || [];
  if (!cards.length) return null;

  const columnWidth = Math.max(...cards.map((card) => card.width));
  const titleHeight = summary.title ? summary.title.height + GAP : 0;

  let best = null;
  for (
    let columns = 1;
    columns <= Math.min(MAX_COLUMNS, cards.length);
    columns++
  ) {
    const { placed, height } = packColumns(cards, columns, columnWidth);
    const width = columns * columnWidth + (columns - 1) * GAP + 2 * GAP;
    const totalHeight = titleHeight + height + 2 * GAP;
    const miss = Math.abs(Math.log(width / totalHeight / targetRatio));
    if (!best || miss < best.miss) {
      best = { columns, placed, width, height: totalHeight, miss };
    }
  }

  return {
    columns: best.columns,
    width: best.width,
    height: best.height,
    title: summary.title
      ? {
          x: GAP,
          y: GAP,
          width: summary.title.width,
          height: summary.title.height,
        }
      : null,
    cards: best.placed.map((card) => ({
      ...card,
      x: card.x + GAP,
      y: card.y + GAP + titleHeight,
    })),
  };
}

/**
 * Draw the packed image from the straight capture. `scale` is the scale the
 * capture was taken at: its pixels per CSS pixel.
 */
export function composeSummary(capture, summary, scale = 1) {
  const layout = planLayout(summary);
  if (!layout || layout.columns < 2) return capture;

  // Keep the canvas drawable on iOS; a smaller image beats a blank one.
  let outScale = scale;
  const area = layout.width * layout.height * outScale * outScale;
  if (area > MAX_CANVAS_AREA) outScale *= Math.sqrt(MAX_CANVAS_AREA / area);

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(layout.width * outScale);
  canvas.height = Math.round(layout.height * outScale);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.imageSmoothingQuality = "high";

  const copy = (from, to) =>
    ctx.drawImage(
      capture,
      from.x * scale,
      from.y * scale,
      from.width * scale,
      from.height * scale,
      to.x * outScale,
      to.y * outScale,
      to.width * outScale,
      to.height * outScale,
    );

  if (summary.title && layout.title) copy(summary.title, layout.title);
  summary.cards.forEach((card, index) => copy(card, layout.cards[index]));

  return canvas;
}
