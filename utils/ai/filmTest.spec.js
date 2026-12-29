import vm from "node:vm";
import {
  CONTROL_SHARE,
  FILM_ARM_KEY,
  FILM_TEST,
  drawFilmArm,
  filmScript,
} from "./filmTest";

/** A page as the draw sees it. `saved`: what the device kept. */
const page = ({
  search = "",
  hash = "",
  saved,
  blocked,
  random = 0.9,
} = {}) => {
  const attributes = {};
  const store = saved ? { [FILM_ARM_KEY]: JSON.stringify(saved) } : {};
  const refuse = () => {
    throw new Error("blocked");
  };
  const at = {
    attributes,
    kept: () => JSON.parse(store[FILM_ARM_KEY] ?? "null"),
    globals: {
      URLSearchParams,
      Math: { random: () => random },
      location: { search, hash },
      document: {
        documentElement: {
          getAttribute: (name) => attributes[name] ?? null,
          setAttribute: (name, value) => (attributes[name] = value),
        },
      },
      localStorage: blocked
        ? { getItem: refuse, setItem: refuse }
        : {
            getItem: (key) => store[key] ?? null,
            setItem: (key, value) => (store[key] = value),
          },
    },
  };
  at.globals.window = at.globals;
  return at;
};

/** Runs the head's script: it only has the page, nothing of this file. */
const open = (at) => vm.runInNewContext(filmScript(), at.globals);

describe("the film test's groups", () => {
  it("splits new visitors half and half, and keeps the group", () => {
    expect(CONTROL_SHARE).toBe(0.5);
    for (const [random, arm] of [
      [0.49, "control"],
      [0.5, "film"],
    ]) {
      const at = page({ random });
      expect(open(at)).toBe(arm);
      expect(at.attributes["data-film-arm"]).toBe(arm);
      expect(at.kept()).toEqual({ test: FILM_TEST, arm });
    }
    expect(
      open(page({ saved: { test: FILM_TEST, arm: "control" }, random: 0.9 })),
    ).toBe("control");
  });

  it("draws again for another test, or when what was kept is unreadable", () => {
    for (const saved of [
      { test: "ai_film_0", arm: "control" },
      { test: FILM_TEST, arm: "nonsense" },
      "nonsense",
    ])
      expect(open(page({ saved, random: 0.9 }))).toBe("film");
  });

  it("shows the film to whoever opens a link to it, outside the test", () => {
    const at = page({
      hash: "#ai-video",
      saved: { test: FILM_TEST, arm: "control" },
    });
    expect(open(at)).toBe("link");
    expect(at.kept().arm).toBe("link");
    expect(open(page({ hash: "#ai-examples", random: 0.1 }))).toBe("control");
  });

  it("lets a team member pick a group, outside the test", () => {
    expect(open(page({ search: "?film_test=control" }))).toBe("qa_control");
    expect(open(page({ search: "?film_test=film&x=1" }))).toBe("qa_film");
    expect(open(page({ search: "?film_test=x", random: 0.1 }))).toBe("control");
  });

  it("stays in one group on a page where storage is blocked", () => {
    const at = page({ blocked: true, random: 0.1 });
    expect(open(at)).toBe("control");
    at.globals.Math.random = () => 0.9;
    expect(open(at)).toBe("control");
  });

  it("draws the same way from the page's own code", () => {
    expect(filmScript()).toContain(String(drawFilmArm));
  });
});
