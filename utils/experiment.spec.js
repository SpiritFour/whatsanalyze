import { experiment, validExperimentLabel } from "./experiment";

const weights = { control: 0.2, guided: 0.3, direct: 0.5 };
beforeEach(() => {
  const values = new Map();
  global.window = {
    localStorage: {
      setItem: (key, value) => values.set(key, value),
      getItem: (key) => values.get(key),
    },
  };
});
afterEach(() => delete global.window);

it("uses cumulative weights and never draws disabled choices", () => {
  for (const [draw, expected] of [
    [0, "control"],
    [0.2, "guided"],
    [0.499, "guided"],
    [0.5, "direct"],
    [0.999, "direct"],
  ]) {
    const group = experiment("weighted", { ...weights, disabled: 0 });
    group.forget();
    window.localStorage.setItem("whatsanalyze_experiment_weighted", "{bad");
    expect(group.assign(null, () => draw)).toEqual({
      arm: expected,
      assigned: true,
    });
  }
});

it("isolates experiments and persists the assignment across loads", () => {
  const a = experiment("upload_v1", weights);
  const b = experiment("upload_v2", weights);
  a.assign(null, () => 0);
  expect(b.assign(null, () => 0.9).arm).toBe("direct");
  a.forget();
  expect(experiment("upload_v1", weights).assign(null, () => 0.9)).toEqual({
    arm: "control",
    assigned: false,
  });
});

it("doesn't allocate on the server", () => {
  delete global.window;
  expect(experiment("server", weights).assign()).toEqual({
    arm: null,
    assigned: false,
  });
});

it("doesn't report QA and legacy groups", () => {
  const group = experiment("old", weights, { excluded: ["before"] });
  expect(group.included(group.assign("before").arm)).toBe(false);
  expect(group.included("direct")).toBe(true);
});

it.each([{}, { a: -1, b: 2 }, { a: NaN }, { a: 0.99 }, { "personal text": 1 }])(
  "rejects invalid weights or labels %j",
  (w) => {
    expect(() => experiment("test", w)).toThrow();
  },
);
it("restricts IDs and goals to short labels", () => {
  expect(() => experiment("a/b", weights)).toThrow();
  expect(validExperimentLabel("email@example.com")).toBe(false);
  expect(validExperimentLabel("x".repeat(41))).toBe(false);
  expect(validExperimentLabel("upload_complete")).toBe(true);
});
