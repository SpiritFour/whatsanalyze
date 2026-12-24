import {
  CONTROL_SHARE,
  PICTURE_TEST,
  arrivalRef,
  assignPictureArm,
  forgetPictureArm,
  getsPicture,
  readShareRef,
  refParam,
  rememberArrival,
  rememberPickedArm,
  shareRef,
  storedPictureArm,
} from "./pictureTest";

/** A Storage, kept in a Map. */
const fakeStorage = () => {
  const map = new Map();
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, value) => map.set(key, String(value)),
    removeItem: (key) => map.delete(key),
    map,
  };
};

beforeEach(() => {
  global.window = {
    localStorage: fakeStorage(),
    sessionStorage: fakeStorage(),
  };
  forgetPictureArm();
});

afterAll(() => {
  delete global.window;
});

describe("the picture test's groups", () => {
  it("splits new readers half and half", () => {
    expect(CONTROL_SHARE).toBe(0.5);
    expect(assignPictureArm({ random: () => 0.49 })).toEqual({
      arm: "control",
      assigned: true,
    });
    forgetPictureArm();
    window.localStorage.map.clear();
    expect(assignPictureArm({ random: () => 0.5 })).toEqual({
      arm: "ai",
      assigned: true,
    });
  });

  it("keeps a reader in their group, on this device", () => {
    assignPictureArm({ random: () => 0.1 });
    forgetPictureArm();
    // A later story, a new page: the stored group, not a new draw
    expect(assignPictureArm({ random: () => 0.9 })).toEqual({
      arm: "control",
      assigned: false,
    });
    const saved = JSON.parse(
      window.localStorage.getItem("whatsanalyze_wrapped_test"),
    );
    expect(saved).toMatchObject({ test: PICTURE_TEST, arm: "control" });
  });

  it("draws again once the test has a new name", () => {
    window.localStorage.setItem(
      "whatsanalyze_wrapped_test",
      JSON.stringify({ test: "an_earlier_test", arm: "control" }),
    );
    expect(storedPictureArm()).toBeNull();
    expect(assignPictureArm({ random: () => 0.9 }).arm).toBe("ai");
  });

  it("keeps a team member's pick when the test has a new name", () => {
    window.localStorage.setItem(
      "whatsanalyze_wrapped_test",
      JSON.stringify({ test: "an_earlier_test", arm: "qa_control" }),
    );
    expect(storedPictureArm()).toBe("qa_control");
  });

  it("keeps the picture for who answered the question before the test", () => {
    expect(assignPictureArm({ answeredBefore: true, random: () => 0 })).toEqual(
      { arm: "before", assigned: true },
    );
    expect(getsPicture("before")).toBe(true);
  });

  it("lets a team member pick a group, apart from the comparison", () => {
    // Picked from any page's query, and kept for the story
    rememberPickedArm("?picture_test=control");
    forgetPictureArm();
    expect(assignPictureArm({ random: () => 0.9 })).toEqual({
      arm: "qa_control",
      assigned: false,
    });
    // A later pick replaces it, even over a drawn group
    rememberPickedArm("?utm_source=x&picture_test=ai");
    forgetPictureArm();
    expect(assignPictureArm({ random: () => 0 }).arm).toBe("qa_ai");
    // Anything else is no pick, and draws nothing
    forgetPictureArm();
    window.localStorage.map.clear();
    rememberPickedArm("?picture_test=everyone");
    rememberPickedArm("");
    expect(storedPictureArm()).toBeNull();
  });

  it("gives the picture to every group but the control groups", () => {
    expect(getsPicture("ai")).toBe(true);
    expect(getsPicture("qa_ai")).toBe(true);
    expect(getsPicture("control")).toBe(false);
    expect(getsPicture("qa_control")).toBe(false);
  });

  it("stays in one group for the tab where storage is blocked", () => {
    global.window = {};
    forgetPictureArm();
    const first = assignPictureArm({ random: () => 0.2 }).arm;
    expect(assignPictureArm({ random: () => 0.8 }).arm).toBe(first);
  });
});

describe("the shared link's tag", () => {
  it("names the sharer's group and what went out", () => {
    expect(shareRef("ai", "picture")).toBe("wp2_ai_picture");
    expect(shareRef("control", "plain")).toBe("wp2_control_plain");
    expect(refParam("ai", "link")).toBe("&ref=wp2_ai_link");
  });

  it("is left off outside the test", () => {
    expect(refParam(null, "plain")).toBe("");
    expect(refParam(undefined, "picture")).toBe("");
    expect(refParam("someone", "picture")).toBe("");
  });

  it("is read back only when it is one of ours", () => {
    expect(
      readShareRef("?utm_source=wrapped_share&ref=wp2_control_plain"),
    ).toBe("wp2_control_plain");
    expect(readShareRef("?ref=wp2_qa_ai_link")).toBe("wp2_qa_ai_link");
    expect(readShareRef("?ref=newsletter")).toBeNull();
    expect(readShareRef("?ref=wp2_ai_picture%20me%40example.com")).toBeNull();
    expect(readShareRef("")).toBeNull();
  });

  it("still reads the first round's links, as that round's", () => {
    expect(readShareRef("?ref=wp_ai_link")).toBe("wp_ai_link");
    expect(readShareRef("?ref=wp3_ai_link")).toBeNull();
  });

  it("is kept for the visit that came in on it", () => {
    expect(arrivalRef()).toBeNull();
    rememberArrival("?ref=wp2_ai_picture");
    // A later page without it keeps the first one
    rememberArrival("?messenger=telegram");
    expect(arrivalRef()).toBe("wp2_ai_picture");
    rememberArrival("?ref=nonsense");
    expect(arrivalRef()).toBe("wp2_ai_picture");
  });
});
