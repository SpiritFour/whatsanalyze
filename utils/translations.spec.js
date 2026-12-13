import fs from "node:fs";
import path from "node:path";
import { messages } from "./translations";

/**
 * Every language has every key the English has, and no other, with the same
 * placeholders. One check for all of the site's texts, instead of a "has
 * every line in <language>" test per feature.
 */
const flatten = (value, prefix = "") =>
  value && typeof value === "object"
    ? Object.entries(value).flatMap(([key, inner]) =>
        flatten(inner, prefix ? `${prefix}.${key}` : key),
      )
    : [[prefix, value]];

const placeholders = (text) =>
  (String(text).match(/\{\w+\}/g) ?? []).sort().join(" ");

/** What differs from the English, as readable lines (empty when nothing). */
function differences(english, other) {
  const ours = flatten(english);
  const theirs = new Map(flatten(other));
  const known = new Set(ours.map(([key]) => key));
  const problems = [...theirs.keys()]
    .filter((key) => !known.has(key))
    .map((key) => `${key} is not in the English`);
  for (const [key, text] of ours) {
    if (!theirs.has(key)) {
      problems.push(`missing ${key}`);
      continue;
    }
    const mine = theirs.get(key);
    if (typeof text !== "string") continue;
    if (typeof mine !== "string" || !mine.trim()) {
      problems.push(`empty ${key}`);
    } else if (placeholders(mine) !== placeholders(text)) {
      problems.push(
        `${key} has {${placeholders(mine)}}, English {${placeholders(text)}}`,
      );
    } else if (/[|@]/.test(mine) && !/[|@]/.test(text)) {
      // vue-i18n reads "|" as plural forms and "@" as a linked message.
      problems.push(`${key} has a "|" or "@" the English hasn't`);
    }
  }
  return problems;
}

const WRAPPED = path.resolve(__dirname, "../i18n/locales/wrapped");
const wrapped = Object.fromEntries(
  fs
    .readdirSync(WRAPPED)
    .filter((file) => file.endsWith(".json"))
    .map((file) => [
      file.replace(/\.json$/, ""),
      JSON.parse(fs.readFileSync(path.join(WRAPPED, file), "utf8")),
    ]),
);

describe("translations", () => {
  it("cover the same 11 languages on the site and in Wrapped", () => {
    expect(Object.keys(messages)).toHaveLength(11);
    expect(Object.keys(wrapped).sort()).toEqual(Object.keys(messages).sort());
  });

  it("have every key the English has, with its placeholders", () => {
    const problems = Object.fromEntries(
      Object.keys(messages).map((locale) => [
        locale,
        differences(messages.en, messages[locale]),
      ]),
    );
    expect(problems).toEqual(
      Object.fromEntries(Object.keys(messages).map((l) => [l, []])),
    );
  });

  it("have every key the English has in Wrapped, with its placeholders", () => {
    const problems = Object.fromEntries(
      Object.keys(wrapped).map((locale) => [
        locale,
        differences(wrapped.en, wrapped[locale]),
      ]),
    );
    expect(problems).toEqual(
      Object.fromEntries(Object.keys(wrapped).map((l) => [l, []])),
    );
  });
});
