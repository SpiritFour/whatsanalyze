// Memory also covers browsers where accessing localStorage itself throws.
// Never store a user's assignment on the server.
const memory = new Map();

export const validExperimentLabel = (label) =>
  typeof label === "string" && /^[a-z][a-z0-9_]{0,39}$/.test(label);

/** A versioned, browser-local assignment. Only weighted arms enter reports.
 * Extra arms preserve earlier participants or a product-specific QA override.
 */
export function experiment(
  test,
  weights,
  { key = `whatsanalyze_experiment_${test}`, excluded = [] } = {},
) {
  const entries = Object.entries(weights);
  if (
    !validExperimentLabel(test) ||
    !entries.length ||
    entries.some(
      ([name, weight]) =>
        !validExperimentLabel(name) ||
        excluded.includes(name) ||
        !Number.isFinite(weight) ||
        weight < 0,
    ) ||
    Math.abs(entries.reduce((sum, [, w]) => sum + w, 0) - 1) > 1e-9
  ) {
    throw new Error(
      "Use snake_case experiment labels and non-negative weights summing to one",
    );
  }
  const included = (arm) => Object.hasOwn(weights, arm) && weights[arm] > 0;
  function stored() {
    if (typeof window === "undefined") return null;
    let saved = memory.get(key);
    if (!saved) {
      try {
        saved = JSON.parse(window.localStorage.getItem(key));
      } catch {
        return null;
      }
    }
    return saved?.test === test &&
      typeof saved.arm === "string" &&
      (included(saved.arm) || excluded.includes(saved.arm))
      ? saved.arm
      : null;
  }

  function keep(arm) {
    if (typeof window === "undefined") return;
    if (!included(arm) && !excluded.includes(arm))
      throw new Error("Unknown variant");
    const saved = { test, arm, at: new Date().toISOString() };
    memory.set(key, saved);
    try {
      window.localStorage.setItem(key, JSON.stringify(saved));
    } catch {
      // The in-memory assignment lasts for this page.
    }
  }

  function assign(initial = null, random = Math.random) {
    const previous = stored();
    if (previous || typeof window === "undefined")
      return { arm: previous, assigned: false };
    let arm = initial;
    if (!arm) {
      const draw = random();
      let upper = 0;
      for (const [name, weight] of entries) {
        if (!weight) continue;
        upper += weight;
        arm = name;
        if (draw < upper) break;
      }
    }
    keep(arm);
    return { arm, assigned: true };
  }
  return { stored, keep, assign, included, forget: () => memory.delete(key) };
}
