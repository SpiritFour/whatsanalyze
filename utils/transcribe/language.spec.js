import {
  downmix,
  pickLanguage,
  remainingSeconds,
  resample,
} from "~/utils/transcribe/language";

describe("pickLanguage", () => {
  const ids = { "<|en|>": 1, "<|de|>": 2, "<|es|>": 3 };

  it("takes the language token scored highest", () => {
    expect(pickLanguage([9, 0.1, 0.5, 0.3], ids)).toBe("de");
    expect(pickLanguage([0, 0.1, 0.2, 0.9], ids)).toBe("es");
  });

  it("ignores tokens that are not languages", () => {
    // index 0 is not a language token, however high it scores
    expect(pickLanguage([99, 0.4, 0.1, 0.1], ids)).toBe("en");
  });

  it("has no answer without languages", () => {
    expect(pickLanguage([1, 2], {})).toBeNull();
  });
});

describe("downmix", () => {
  it("keeps mono as it is", () => {
    const mono = new Float32Array([0.1, 0.2]);
    expect(downmix([mono])).toBe(mono);
  });

  it("averages channels", () => {
    const mixed = downmix([
      new Float32Array([1, 0, 0.5]),
      new Float32Array([0, 0, 0.5]),
    ]);
    expect(Array.from(mixed)).toEqual([0.5, 0, 0.5]);
  });
});

describe("resample", () => {
  it("leaves 16 kHz alone", () => {
    const samples = new Float32Array(10);
    expect(resample(samples, 16000)).toBe(samples);
  });

  it("keeps the length in time", () => {
    const second = new Float32Array(48000);
    expect(resample(second, 48000).length).toBe(16000);
    expect(resample(new Float32Array(8000), 8000).length).toBe(16000);
  });

  it("interpolates between samples", () => {
    const up = resample(new Float32Array([0, 1]), 1, 2);
    expect(Array.from(up)).toEqual([0, 0.5, 1, 1]);
  });
});

describe("remainingSeconds", () => {
  it("has no estimate before the first message", () => {
    expect(remainingSeconds(0, 0, 120)).toBeNull();
  });

  it("goes by the pace so far", () => {
    // 10 s of work for 40 s of audio: 120 s of audio left takes 30 s
    expect(remainingSeconds(10, 40, 120)).toBe(30);
  });
});
