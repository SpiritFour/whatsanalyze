import {
  bidiLevels,
  hasRtl,
  loadBidi,
  reversed,
  stretches,
  visualParts,
} from "./bidi";

/** The line as it is drawn, for letters that don't join. */
const drawn = (text, rtl) =>
  visualParts(text, rtl)
    .map((part) => (part.rtl ? reversed(part.text) : part.text))
    .join("");

beforeAll(() => loadBidi());

describe("the order text is drawn in", () => {
  it("leaves left-to-right text alone", () => {
    expect(hasRtl("Grüße, 東京 123")).toBe(false);
    expect(bidiLevels("Hello (world)", false)).toBeNull();
    expect(drawn("Hello (world) 123", false)).toBe("Hello (world) 123");
  });

  it("reverses Hebrew, numbers and Latin words staying as they are", () => {
    expect(drawn("שלום עולם", true)).toBe("םלוע םולש");
    expect(drawn("יש 12 ילדים", true)).toBe("םידלי 12 שי");
    expect(drawn("קניתי iPhone חדש", true)).toBe("שדח iPhone יתינק");
    expect(drawn("נתראה ב-WhatsApp מחר", true)).toBe("רחמ WhatsApp-ב הארתנ");
    expect(drawn("hello שלום world", false)).toBe("hello םולש world");
  });

  it("puts the punctuation of a right-to-left line at its left end", () => {
    expect(drawn("שלום!", true)).toBe("!םולש");
    expect(drawn("שלום!", false)).toBe("םולש!");
  });

  it("mirrors brackets, and keeps a point on its letter", () => {
    expect(drawn("(שלום)", true)).toBe("(םולש)");
    expect(drawn("שָׁלוֹם", true)).toBe("םוֹלשָׁ");
  });

  it("keeps what belongs together in Arabic lines", () => {
    // A comma between two English words belongs to them, not to the line.
    expect(drawn("אא hello, world בב", true)).toBe("בב hello, world אא");
    // Numbers in Arabic: a date's slashes stay, a range's dash turns.
    const parts = (text) => visualParts(text, true).map((part) => part.text);
    expect(parts("يوم 12/05/2021")).toEqual(["12/05/2021", "يوم "]);
    expect(parts("من 10-12 غدا")).toEqual([" غدا", "12", "-", "10", "من "]);
    expect(parts("رابط https://a.example/b?c=1 هنا")).toEqual([
      " هنا",
      "https://a.example/b?c=1",
      "رابط ",
    ]);
  });

  it("follows WhatsApp's marks around a name", () => {
    // An isolate (U+2068…U+2069) keeps a phone number's plus in front.
    const line = "مرحبا \u2068+49 151\u2069 نعم";
    expect(visualParts(line, true).map((part) => part.text)).toContain(
      "+49 151",
    );
  });
});

describe("stretches", () => {
  it("cuts where the direction changes, in reading order", () => {
    const text = "نعم ok نعم";
    const cut = stretches(bidiLevels(text, true), 0, text.length);
    expect(cut.map(([from, to]) => text.slice(from, to))).toEqual([
      "نعم ",
      "ok",
      " نعم",
    ]);
  });
});
