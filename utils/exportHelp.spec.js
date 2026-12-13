import {
  defaultPlatform,
  EXPORT_HELP_GUIDES,
  exportHelpGuide,
} from "./messengers/exportHelp";
import { SUPPORTED_MESSENGERS } from "./messengers/supported";
import { eachLocale } from "~/tests/eachLocale";
import { messages } from "./translations";

// The export help in the upload box (components/ExportHelpDialog.vue).
// "@" and "|" mean something to vue-i18n, and so do braces.
const SAFE = /^[^@|{}]+$/;

describe("the upload box's export help", () => {
  // That every language has every key and step is utils/translations.spec.js.
  it("has the steps the guides need, safe for vue-i18n in every language", () => {
    const { guides } = messages.en.toolDropzone.exportHelp;
    for (const [guide, counts] of Object.entries(EXPORT_HELP_GUIDES)) {
      for (const [platform, count] of Object.entries(counts)) {
        expect([guide, platform, guides[guide][platform].length]).toEqual([
          guide,
          platform,
          count,
        ]);
      }
    }
    eachLocale(({ toolDropzone: { exportHelp, selectFile } }) => {
      const { guides, platforms, title, ...texts } = exportHelp;
      expect(title).toContain("{messenger}");
      for (const text of [
        ...Object.values(texts),
        ...Object.values(platforms),
        ...Object.values(guides).flatMap((g) => Object.values(g).flat()),
      ]) {
        expect(text).toMatch(SAFE);
      }
      // Where a tip or step says to tap Select Chat File, it is the box's
      // own label.
      expect(exportHelp.tipIphone).toContain(selectFile);
      expect(guides.signal.iphone[4]).toContain(selectFile);
      expect(guides.line.phone[3]).toContain(selectFile);
    });
  });

  it("has steps for every app the site opens", () => {
    for (const { id } of SUPPORTED_MESSENGERS) {
      if (id === "whatsapp") continue; // the illustrated guide
      expect(exportHelpGuide(id)).not.toBeNull();
    }
  });

  it("opens on the visitor's platform where the guide has one", () => {
    const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)";
    const android = "Mozilla/5.0 (Linux; Android 15; Pixel 9)";
    const mac = "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0)";
    expect(defaultPlatform(["iphone", "android"], iphone)).toBe("iphone");
    expect(defaultPlatform(["iphone", "android"], android)).toBe("android");
    expect(defaultPlatform(["iphone", "android"], mac)).toBe("iphone");
    expect(defaultPlatform(["phone", "computer"], iphone)).toBe("phone");
    expect(defaultPlatform(["phone", "computer"], mac)).toBe("computer");
    expect(defaultPlatform(["computer"], android)).toBe("computer");
  });
});
