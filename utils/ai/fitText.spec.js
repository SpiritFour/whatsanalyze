import { fitText } from "./fitText";

/**
 * The caption printed on a share picture may be 110 characters long, which
 * at the largest size takes four lines where three fit. It gets smaller
 * before it gets cut: a line ending in "and a…" reads like a mistake.
 */

// A canvas stand-in: every character as wide as half its font size.
function fakeContext() {
  return {
    font: "",
    measureText(text) {
      const size = Number(/(\d+)px/.exec(this.font)[1]);
      return { width: text.length * size * 0.5 };
    },
  };
}

const sizes = [54, 50, 45, 42];
const font = (size) => `700 ${size}px sans-serif`;
const WIDTH = 928;

test("a short caption keeps the largest size", () => {
  const { size, lines } = fitText(
    fakeContext(),
    "Twelve plans, one pigeon, zero regrets.",
    WIDTH,
    3,
    font,
    sizes,
  );
  expect(size).toBe(54);
  expect(lines).toEqual(["Twelve plans, one pigeon, zero", "regrets."]);
});

test("a long caption gets smaller and is printed whole", () => {
  const caption =
    "We planned one Isar walk and somehow came home with workouts, cooking plans, and a sourdough starter.";
  const { size, lines } = fitText(
    fakeContext(),
    caption,
    WIDTH,
    3,
    font,
    sizes,
  );
  expect(size).toBeLessThan(54);
  expect(lines.length).toBeLessThanOrEqual(3);
  expect(lines.join(" ")).toBe(caption);
});

test("only past the smallest size is it cut, with an ellipsis", () => {
  const { size, lines } = fitText(
    fakeContext(),
    "word ".repeat(80).trim(),
    WIDTH,
    3,
    font,
    sizes,
  );
  expect(size).toBe(42);
  expect(lines).toHaveLength(3);
  expect(lines[2].endsWith("…")).toBe(true);
});
