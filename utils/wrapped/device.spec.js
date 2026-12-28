import { isMobileDevice } from "./device";

describe("isMobileDevice", () => {
  it("is true on an iPhone, an Android phone and an iPad", () => {
    expect(
      isMobileDevice({
        userAgent:
          "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15",
        platform: "iPhone",
        maxTouchPoints: 5,
      }),
    ).toBe(true);
    expect(
      isMobileDevice({
        userAgent:
          "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Mobile Safari/537.36",
        platform: "Linux armv81",
        maxTouchPoints: 5,
      }),
    ).toBe(true);
    // iPadOS asks for the desktop site and calls itself a Mac.
    expect(
      isMobileDevice({
        userAgent:
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15",
        platform: "MacIntel",
        maxTouchPoints: 5,
      }),
    ).toBe(true);
  });

  it("is false on a computer, a Mac included", () => {
    expect(
      isMobileDevice({
        userAgent:
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15",
        platform: "MacIntel",
        maxTouchPoints: 0,
      }),
    ).toBe(false);
    expect(
      isMobileDevice({
        userAgent:
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36",
        platform: "Win32",
        maxTouchPoints: 0,
      }),
    ).toBe(false);
    expect(isMobileDevice({})).toBe(false);
  });
});
