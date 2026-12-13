import fs from "node:fs";
import os from "node:os";
import { join } from "node:path";
import { i18nMessagesHash, MESSAGE_SOURCES } from "./i18n-messages-hash.js";

// A copy of the message sources' layout with one file in each folder.
function fixture() {
  const root = fs.mkdtempSync(join(os.tmpdir(), "i18n-hash-"));
  for (const dir of MESSAGE_SOURCES) {
    fs.mkdirSync(join(root, dir), { recursive: true });
    fs.writeFileSync(join(root, dir, "en.js"), `export default { a: "A" };`);
  }
  fs.mkdirSync(join(root, "i18n/locales/wrapped"), { recursive: true });
  fs.writeFileSync(join(root, "i18n/locales/wrapped/en.json"), `{"w":"W"}`);
  return root;
}

describe("the translation messages' URL hash", () => {
  it("is the same for the same texts", () => {
    expect(i18nMessagesHash(fixture())).toBe(i18nMessagesHash(fixture()));
  });

  it.each([
    "utils/translations/en.js",
    "utils/messengers/landing/en.js",
    "i18n/locales/wrapped/en.json",
  ])("changes when %s changes", (file) => {
    const root = fixture();
    const before = i18nMessagesHash(root);
    fs.appendFileSync(join(root, file), " ");
    expect(i18nMessagesHash(root)).not.toBe(before);
  });

  it("changes with the extra input (Vuetify's version)", () => {
    const root = fixture();
    expect(i18nMessagesHash(root, "3.10.0")).not.toBe(
      i18nMessagesHash(root, "3.10.1"),
    );
  });

  it("covers the folders the locale files import from", () => {
    const imports = fs
      .readdirSync("i18n/locales")
      .filter((name) => name.endsWith(".js"))
      .flatMap((name) =>
        [
          ...fs
            .readFileSync(join("i18n/locales", name), "utf8")
            .matchAll(/from "(\.[^"]+)"/g),
        ].map((match) => join("i18n/locales", match[1])),
      );
    for (const path of imports) {
      expect(MESSAGE_SOURCES.some((dir) => path.startsWith(dir))).toBe(true);
    }
  });
});
