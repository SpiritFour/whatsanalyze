import {
  FILLER_SHARE,
  assignPreviewArm,
  forgetPreviewArm,
  namesLocks,
  storedPreviewArm,
} from "./previewTest";

const fakeStorage = () => {
  const map = new Map();
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
  };
};

beforeEach(() => {
  global.window = { localStorage: fakeStorage() };
  forgetPreviewArm();
});
afterAll(() => {
  delete global.window;
});

describe("the preview test's groups", () => {
  it("splits new visitors half and half", () => {
    expect(FILLER_SHARE).toBe(0.5);
    expect(assignPreviewArm({ random: () => 0.2 })).toEqual({
      arm: "filler",
      assigned: true,
    });
    forgetPreviewArm();
    global.window.localStorage = fakeStorage();
    expect(assignPreviewArm({ random: () => 0.7 }).arm).toBe("named");
  });

  it("keeps a visitor's group on the device", () => {
    assignPreviewArm({ random: () => 0.7 });
    forgetPreviewArm();
    expect(storedPreviewArm()).toBe("named");
    expect(assignPreviewArm({ random: () => 0.1 })).toEqual({
      arm: "named",
      assigned: false,
    });
  });

  it("lets a team member pick one, apart from the comparison", () => {
    expect(assignPreviewArm({ search: "?preview_test=filler" }).arm).toBe(
      "qa_filler",
    );
    expect(namesLocks("qa_named")).toBe(true);
    expect(namesLocks("named")).toBe(true);
    expect(namesLocks("filler")).toBe(false);
    expect(namesLocks(null)).toBe(false);
  });
});
