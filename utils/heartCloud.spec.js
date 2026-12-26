import {
  GLASS,
  heartPolygon,
  layoutHeartCloud,
  outsideMask,
} from "./heartCloud";

const CELL = 2;

// Each word a bar, 0.6 em a letter and 0.7 em tall, turned with it: what a
// canvas would ink, minus the letter shapes.
const rasterize = (text, size, angle) => {
  const w = text.length * size * 0.6;
  const h = size * 0.7;
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const cols = Math.ceil((w * Math.abs(cos) + h * Math.abs(sin)) / CELL) + 1;
  const rows = Math.ceil((w * Math.abs(sin) + h * Math.abs(cos)) / CELL) + 1;
  const mask = new Uint8Array(cols * rows);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const x = (col + 0.5) * CELL - (cols * CELL) / 2;
      const y = (row + 0.5) * CELL - (rows * CELL) / 2;
      const along = x * cos + y * sin;
      const across = -x * sin + y * cos;
      if (Math.abs(along) <= w / 2 && Math.abs(across) <= h / 2) {
        mask[row * cols + col] = 1;
      }
    }
  }
  return { cols, rows, mask };
};

// Counts fall off the way words in a chat do: a few very common, a long tail.
const words = Array.from({ length: 90 }, (_, i) => ({
  text: `word${i}`,
  value: Math.round(1200 / (i + 1)),
}));

const options = { width: 520, height: 440, cell: CELL, rasterize };

describe("heart word cloud layout", () => {
  it("ranks up to 80 words, the most frequent biggest and level", () => {
    const { words: placed } = layoutHeartCloud(words, options);
    const ranked = placed.filter((word) => !word.filler);
    expect(ranked.length).toBeGreaterThan(40);
    expect(ranked.length).toBeLessThanOrEqual(80);
    expect(ranked[0].text).toBe("word0");
    expect(ranked[0].angle).toBe(0);
    expect(placed.every((word) => word.size <= ranked[0].size)).toBe(true);
    expect(ranked.some((word) => word.angle !== 0)).toBe(true);
  });

  it("sizes words by how often they were used, equal counts alike", () => {
    const counts = [40, 20, 20, 10, 10, 5];
    const { words: placed } = layoutHeartCloud(
      counts.map((value, i) => ({ text: `word${i}`, value })),
      options,
    );
    const ranked = placed.filter((word) => !word.filler);
    expect(ranked.map((word) => word.value)).toEqual(counts);
    for (const word of ranked) {
      // The area grows with the count: four times as often, twice as tall.
      expect(word.size / ranked[0].size).toBeCloseTo(
        Math.sqrt(word.value / 40),
        5,
      );
    }
    for (const filler of placed.filter((word) => word.filler)) {
      expect(filler.size).toBeLessThan(ranked.at(-1).size);
    }
  });

  it("makes the words bigger when there are fewer of them", () => {
    const topSize = (count) =>
      layoutHeartCloud(words.slice(0, count), options).words[0].size;
    expect(topSize(8)).toBeGreaterThan(topSize(60));
  });

  it("fills the gaps with smaller copies of the ranked words", () => {
    const { words: placed } = layoutHeartCloud(words, options);
    const ranked = placed.filter((word) => !word.filler);
    const fillers = placed.filter((word) => word.filler);
    const texts = new Set(ranked.map((word) => word.text));
    expect(fillers.length).toBeGreaterThan(5);
    for (const filler of fillers) {
      expect(texts.has(filler.text)).toBe(true);
      expect(filler.size).toBeLessThan(ranked[0].size / 3);
    }
  });

  it("keeps every word inside the heart, in its own colours", () => {
    const { heart, words: placed } = layoutHeartCloud(words, options);
    const cols = 260;
    const outside = outsideMask(heart, cols, 220, CELL);
    for (const word of placed) {
      const cell = Math.floor(word.y / CELL) * cols + Math.floor(word.x / CELL);
      expect(outside[cell]).toBe(0);
      expect(GLASS.words).toContain(word.color);
    }
  });

  it("is the same picture every time for the same chat", () => {
    expect(layoutHeartCloud(words, options)).toEqual(
      layoutHeartCloud(words, options),
    );
  });

  it("draws nothing without words or room", () => {
    expect(layoutHeartCloud([], options).words).toEqual([]);
    expect(layoutHeartCloud(words, { ...options, width: 0 }).words).toEqual([]);
  });

  it("ends in a soft tip, not in a sharp point", () => {
    const heart = heartPolygon(520, 452);
    const low = heart.filter((p) => p.y > 452 * 0.95).map((p) => p.x);
    expect(Math.max(...low) - Math.min(...low)).toBeGreaterThan(520 * 0.1);
  });

  it("fills the box with the heart, no padding around it", () => {
    const heart = heartPolygon(520, 452);
    const xs = heart.map((p) => p.x);
    const ys = heart.map((p) => p.y);
    expect(Math.min(...ys)).toBeLessThan(2);
    expect(Math.max(...ys)).toBeGreaterThan(449);
    expect(Math.min(...xs)).toBeLessThan(2);
    expect(Math.max(...xs)).toBeGreaterThan(518);
  });
});
