import {
  defaultPlatform,
  EXPORT_HELP_GUIDES,
  exportHelpGuide,
} from "./messengers/exportHelp";
import { SUPPORTED_MESSENGERS } from "./messengers/supported";
import { messages } from "./translations";

// The export help in the upload box (components/ExportHelpDialog.vue).
const KEYS = [
  "open",
  "title",
  "intro",
  "introOther",
  "remember",
  "cantFind",
  "tipIphone",
  "tipUnzipped",
  "tipAndroid",
  "tipComputer",
  "afterError",
  "close",
];
// "@" and "|" mean something to vue-i18n, and so do braces.
const SAFE = /^[^@|{}]+$/;

describe("the upload box's export help", () => {
  it.each(Object.keys(messages))("is written in %s", (locale) => {
    const { exportHelp, selectFile } = messages[locale].toolDropzone;
    for (const key of KEYS) {
      expect(typeof exportHelp[key]).toBe("string");
      if (key !== "title") expect(exportHelp[key]).toMatch(SAFE);
    }
    expect(exportHelp.title).toContain("{messenger}");
    // The iPhone tip names the button the visitor has to tap.
    expect(exportHelp.tipIphone).toContain(selectFile);
  });

  it.each(Object.keys(messages))(
    "has every app's steps, step for step, in %s",
    (locale) => {
      const { exportHelp, selectFile } = messages[locale].toolDropzone;
      const { guides, platforms } = exportHelp;
      for (const [guide, counts] of Object.entries(EXPORT_HELP_GUIDES)) {
        for (const [platform, count] of Object.entries(counts)) {
          const steps = guides[guide][platform];
          expect(steps).toHaveLength(count);
          for (const step of steps) expect(step).toMatch(SAFE);
          if (platform !== "any") expect(platforms[platform]).toMatch(SAFE);
        }
      }
      // Where a step says to tap Select Chat File, it is the box's own label.
      expect(guides.signal.iphone[4]).toContain(selectFile);
      expect(guides.line.phone[3]).toContain(selectFile);
    },
  );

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
