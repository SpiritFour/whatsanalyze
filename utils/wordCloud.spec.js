import { layoutCloud, wordColor } from "./wordCloud";

// Every character 0.6 em wide, the line one em tall: enough to lay out by.
const measure = (text, size) => ({
  width: text.length * size * 0.6,
  ascent: size * 0.8,
  descent: size * 0.2,
});

const words = Array.from({ length: 80 }, (_, i) => ({
  text: `word${i}`,
  value: 200 - i * 2,
}));

const options = {
  width: 600,
  height: 300,
  minFont: 8,
  maxFont: 34,
  measure,
  rotateEvery: 4,
};

describe("word cloud layout", () => {
  it("places the most frequent word in the middle, biggest", () => {
    const [first, ...rest] = layoutCloud(words, options);
    expect(first.text).toBe("word0");
    expect(first.x + first.w / 2).toBeCloseTo(300, 0);
    expect(first.y + first.h / 2).toBeCloseTo(150, 0);
    expect(rest.every((word) => word.size <= first.size)).toBe(true);
  });

  it("never overlaps two words or leaves the box", () => {
    const placed = layoutCloud(words, options);
    expect(placed.length).toBeGreaterThan(40);
    for (const word of placed) {
      expect(word.x).toBeGreaterThanOrEqual(0);
      expect(word.y).toBeGreaterThanOrEqual(0);
      expect(word.x + word.w).toBeLessThanOrEqual(600);
      expect(word.y + word.h).toBeLessThanOrEqual(300);
    }
    for (let i = 0; i < placed.length; i++) {
      for (let j = i + 1; j < placed.length; j++) {
        const [a, b] = [placed[i], placed[j]];
        const apart =
          a.x + a.w <= b.x ||
          b.x + b.w <= a.x ||
          a.y + a.h <= b.y ||
          b.y + b.h <= a.y;
        expect(apart).toBe(true);
      }
    }
  });

  it("stands some words on end, and is the same every time", () => {
    const a = layoutCloud(words, options);
    expect(a.some((word) => word.rotated)).toBe(true);
    expect(layoutCloud(words, options)).toEqual(a);
  });

  it("copes with nothing to show", () => {
    expect(layoutCloud([], options)).toEqual([]);
    expect(layoutCloud(words, { ...options, width: 0 })).toEqual([]);
  });
});

describe("word colours", () => {
  it("separates equal counts and keeps each hue when the order changes", () => {
    const texts = ["coffee", "mañana", "明日", "tomorrow", "morgen"];
    const colors = texts.map((text) => wordColor(text));
    expect(new Set(colors).size).toBeGreaterThan(2);
    expect(texts.reverse().map((text) => wordColor(text))).toEqual(
      colors.reverse(),
    );
  });

  it.each([
    [false, "#f5f5f7"],
    [true, "#1c1c1e"],
  ])("keeps small text readable on dark=%s cards", (dark, background) => {
    const luminance = (hex) => {
      const [r, g, b] = hex
        .slice(1)
        .match(/../g)
        .map((part) => {
          const c = parseInt(part, 16) / 255;
          return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
        });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    for (const letter of "abcdefghijklmnopqrstuvwxyz") {
      const a = luminance(wordColor(letter, dark));
      const b = luminance(background);
      expect(
        (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05),
      ).toBeGreaterThanOrEqual(4.5);
    }
  });
});
