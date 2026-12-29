import { storyOrigin } from "./storyOrigin";

describe("storyOrigin", () => {
  it("calls the sample the sample, not an own story", () => {
    expect(storyOrigin({ isShared: false, isSample: true })).toBe("sample");
  });

  it("calls the reader's own chat an own upload", () => {
    expect(storyOrigin({ isShared: false, isSample: false })).toBe(
      "own_upload",
    );
    expect(storyOrigin({})).toBe("own_upload");
  });

  it("calls a shared link shared, even with the sample still in the store", () => {
    expect(storyOrigin({ isShared: true, isSample: false })).toBe(
      "shared_link",
    );
    expect(storyOrigin({ isShared: true, isSample: true })).toBe("shared_link");
  });

  it("calls the page without a story empty, not an own story", () => {
    expect(storyOrigin({ isShared: false, isEmpty: true })).toBe("empty");
    expect(storyOrigin({ isSample: true, isEmpty: true })).toBe("empty");
  });

  it("calls a shared link still loading shared, not empty", () => {
    expect(storyOrigin({ isShared: true, isEmpty: true })).toBe("shared_link");
  });
});
