import { inkFor, isDarkSurface, surfaceBehind } from "./chartTheme";

// A canvas inside nested elements, each with a computed background colour.
function canvasIn(...backgrounds) {
  let parent = null;
  for (const bg of backgrounds) {
    parent = { nodeType: 1, bg, parentElement: parent };
  }
  return { nodeType: 1, bg: "rgba(0, 0, 0, 0)", parentElement: parent };
}

describe("chart ink follows the surface behind the canvas", () => {
  beforeAll(() => {
    global.window = {
      getComputedStyle: (node) => ({ backgroundColor: node.bg }),
    };
  });
  afterAll(() => {
    delete global.window;
  });

  it("tells a dark card from a light one", () => {
    expect(isDarkSurface({ r: 34, g: 34, b: 34, a: 1 })).toBe(true);
    expect(isDarkSurface({ r: 13, g: 20, b: 24, a: 1 })).toBe(true);
    expect(isDarkSurface({ r: 255, g: 255, b: 255, a: 1 })).toBe(false);
    expect(isDarkSurface({ r: 245, g: 245, b: 247, a: 1 })).toBe(false);
    expect(isDarkSurface(null)).toBe(false);
  });

  it("keeps the light ink on the site's own white card", () => {
    const canvas = canvasIn("rgb(255, 255, 255)", "rgba(0, 0, 0, 0)");
    expect(inkFor(canvas).dark).toBe(false);
  });

  it("switches to light ink when an extension darkens the card", () => {
    const canvas = canvasIn("rgb(34, 34, 34)", "rgba(0, 0, 0, 0)");
    const ink = inkFor(canvas);
    expect(ink.dark).toBe(true);
    // Hairlines between doughnut segments and around radar points take the card's colour.
    expect(ink.surface).toBe("rgb(34, 34, 34)");
  });

  it("skips see-through layers and stops at the first opaque one", () => {
    const canvas = canvasIn("rgb(17, 17, 17)", "rgba(255, 255, 255, 0.1)");
    expect(surfaceBehind(canvas)).toMatchObject({ r: 17, g: 17, b: 17 });
  });

  it("falls back to light ink with nothing painted behind it", () => {
    expect(inkFor(canvasIn("rgba(0, 0, 0, 0)")).dark).toBe(false);
    expect(inkFor(null).dark).toBe(false);
  });
});
