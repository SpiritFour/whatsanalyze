import fs from "node:fs";
import path from "node:path";
import { checkoutDevice, CHECKOUT_APPS } from "./checkoutDevice";

const IPHONE_SAFARI =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1";
const PIXEL_CHROME =
  "Mozilla/5.0 (Linux; Android 15; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36";
const ANDROID_TABLET =
  "Mozilla/5.0 (Linux; Android 14; SM-X710) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const MAC_SAFARI =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Safari/605.1.15";
const WINDOWS_CHROME =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const IPHONE_INSTAGRAM =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 Instagram 360.0.0.30.109 (iPhone15,2; iOS 18_5; en_US; en; scale=3.00; 1179x2556; 0)";
const ANDROID_FACEBOOK =
  "Mozilla/5.0 (Linux; Android 14; SM-S918B Build/UP1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/480.0.0.40.109;]";
const IPHONE_TIKTOK =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 musical_ly_37.5.0 JsSdk/2.0 NetType/WIFI Channel/App Store ByteLocale/en Region/US";
const ANDROID_WEBVIEW =
  "Mozilla/5.0 (Linux; Android 14; Pixel 7; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/131.0.0.0 Mobile Safari/537.36";

describe("checkoutDevice", () => {
  test.each([
    [IPHONE_SAFARI, 0, { device: "phone" }],
    [PIXEL_CHROME, 0, { device: "phone" }],
    [ANDROID_TABLET, 0, { device: "tablet" }],
    [MAC_SAFARI, 0, { device: "desktop" }],
    // an iPad since iPadOS 13 says it is a Mac, but has a touch screen
    [MAC_SAFARI, 5, { device: "tablet" }],
    [WINDOWS_CHROME, 0, { device: "desktop" }],
    [IPHONE_INSTAGRAM, 0, { device: "phone", app: "instagram" }],
    [ANDROID_FACEBOOK, 0, { device: "phone", app: "facebook" }],
    [IPHONE_TIKTOK, 0, { device: "phone", app: "tiktok" }],
    [ANDROID_WEBVIEW, 0, { device: "phone", app: "webview" }],
  ])("%s", (ua, touch, expected) => {
    expect(checkoutDevice(ua, touch)).toEqual(expected);
  });

  test("copes with no user agent", () => {
    expect(checkoutDevice()).toEqual({ device: "desktop" });
  });

  test("names only apps the checkout function accepts", () => {
    // functions/src/stripe/checkoutMetadata.ts drops anything else
    const server = fs.readFileSync(
      path.join(__dirname, "../functions/src/stripe/checkoutMetadata.ts"),
      "utf8",
    );
    for (const app of CHECKOUT_APPS) expect(server).toContain(`"${app}"`);
  });
});
