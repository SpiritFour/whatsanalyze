import { withoutPatternSource } from "./withoutPatternSource";

test("keeps names out of a failed pattern's message", () => {
  const message = "cloud:Invalid regular expression: /Anna 💘|Tom/iu: ";
  expect(withoutPatternSource(`${message}Regular expression too large`)).toBe(
    "cloud:Invalid regular expression: Regular expression too large",
  );
  // Cut short before the pattern's end, as aiFailed does.
  expect(withoutPatternSource("Invalid regular expression: /Anna 💘|To")).toBe(
    "Invalid regular expression: ",
  );
  expect(withoutPatternSource("cloud:internal [0]")).toBe("cloud:internal [0]");
});
