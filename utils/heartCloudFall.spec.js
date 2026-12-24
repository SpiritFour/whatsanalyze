import { FALL_MS, fallSchedule, poseAt } from "./heartCloudFall";

const word = (y, filler = false) => ({ text: "hi", y, filler });

describe("the word cloud's fall", () => {
  it("fills the heart from the bottom up, the small copies last", () => {
    const [low, high, filler] = fallSchedule(
      [word(380), word(20), word(380, true)],
      400,
    );
    expect(low.delay).toBeLessThan(high.delay);
    expect(filler.delay).toBeGreaterThan(low.delay);
  });

  it("is over in under three seconds, however many words there are", () => {
    const words = Array.from({ length: 600 }, (_, i) => word(i % 400, i > 80));
    for (const { delay } of fallSchedule(words, 400)) {
      expect(delay + FALL_MS).toBeLessThan(3000);
    }
  });

  it("starts above its place and ends exactly on it", () => {
    expect(poseAt(0, word(200), 400).drop).toBeGreaterThan(100);
    for (const filler of [false, true]) {
      const { drop, scale, alpha } = poseAt(FALL_MS, word(200, filler), 400);
      expect(drop).toBeCloseTo(0);
      expect(scale).toBeCloseTo(1);
      expect(alpha).toBe(1);
    }
  });
});
