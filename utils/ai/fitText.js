/**
 * Text on a canvas: what the share pictures print their title and caption
 * with. Plain JavaScript so jest can test it.
 */

/**
 * Words onto at most `maxLines` lines of `width`, the last one cut short.
 * @param {CanvasRenderingContext2D} ctx
 * @param {string} text
 * @param {number} width
 * @param {number} maxLines
 * @returns {string[]}
 */
export function wrap(ctx, text, width, maxLines) {
  const lines = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width <= width || !line) {
      line = next;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = `${lines[maxLines - 1].replace(/\s+\S*$/, "")}…`;
  }
  return lines;
}

/**
 * The largest of `sizes` (in pixels) at which `text` fits in `maxLines`, and
 * its lines: a long caption gets smaller before it gets cut. Only at the
 * smallest size is it cut, with "…". Leaves `ctx.font` at the size chosen.
 * @param {CanvasRenderingContext2D} ctx
 * @param {string} text
 * @param {number} width
 * @param {number} maxLines
 * @param {(size: number) => string} fontFor
 * @param {number[]} sizes largest first
 * @returns {{ size: number, lines: string[] }}
 */
export function fitText(ctx, text, width, maxLines, fontFor, sizes) {
  for (const size of sizes) {
    ctx.font = fontFor(size);
    const lines = wrap(ctx, text, width, Infinity);
    if (lines.length <= maxLines) return { size, lines };
  }
  const size = sizes[sizes.length - 1];
  ctx.font = fontFor(size);
  return { size, lines: wrap(ctx, text, width, maxLines) };
}
