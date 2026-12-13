import { hasRtl, visualOrder } from "./bidi";

describe("visualOrder", () => {
  it("leaves left-to-right text alone", () => {
    expect(visualOrder("Hello (world) 123", false)).toBe("Hello (world) 123");
    expect(hasRtl("おはよう")).toBe(false);
  });

  it("reverses a Hebrew line", () => {
    expect(visualOrder("שלום עולם", true)).toBe("םלוע םולש");
  });

  it("keeps numbers and Latin words in their own order", () => {
    expect(visualOrder("שלום 123", true)).toBe("123 םולש");
    expect(visualOrder("נתראה ב-WhatsApp מחר", true)).toBe(
      "רחמ WhatsApp-ב הארתנ",
    );
    expect(visualOrder("hello שלום world", false)).toBe("hello םולש world");
  });

  it("mirrors brackets inside right-to-left text", () => {
    expect(visualOrder("(שלום)", true)).toBe("(םולש)");
  });

  it("keeps points on their letters", () => {
    expect(visualOrder("שָׁלוֹם", true)).toBe("םוֹלשָׁ");
  });
});
