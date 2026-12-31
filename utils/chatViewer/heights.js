/**
 * The heights of a long list's rows: estimated until a row was on screen,
 * then measured. A Fenwick tree, so "how far down is row n" and "which row is
 * at this height" stay quick at 40,000 rows while heights keep changing.
 */
export class RowHeights {
  constructor(count, estimate) {
    this.count = count;
    this.heights = new Float64Array(count);
    this.tree = new Float64Array(count + 1);
    for (let i = 0; i < count; i++) {
      this.heights[i] = estimate(i);
      this.tree[i + 1] += this.heights[i];
      const parent = i + 1 + ((i + 1) & -(i + 1));
      if (parent <= count) this.tree[parent] += this.tree[i + 1];
    }
    this.top = 1;
    while (this.top * 2 <= count) this.top *= 2;
  }

  /** The height of all rows before this one. */
  offset(row) {
    let sum = 0;
    for (let i = Math.min(row, this.count); i > 0; i -= i & -i) {
      sum += this.tree[i];
    }
    return sum;
  }

  get total() {
    return this.offset(this.count);
  }

  set(row, height) {
    const change = height - this.heights[row];
    if (!change) return;
    this.heights[row] = height;
    for (let i = row + 1; i <= this.count; i += i & -i) this.tree[i] += change;
  }

  /** The row at this many pixels from the top, clamped to the list. */
  rowAt(y) {
    let row = 0;
    let left = y;
    for (let step = this.top; step > 0; step >>= 1) {
      if (row + step <= this.count && this.tree[row + step] <= left) {
        row += step;
        left -= this.tree[row];
      }
    }
    return Math.max(0, Math.min(row, this.count - 1));
  }
}
