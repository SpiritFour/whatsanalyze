import {
  VOICE_MODELS,
  detectVoiceDevice,
  voiceModelOrDefault,
  voicePlan,
  workPerAudioSecond,
} from "~/utils/transcribe/models";

describe("voicePlan", () => {
  it("runs base all on the CPU, 8 bit, as before there was a GPU path", () => {
    const plan = voicePlan("base", "wasm");
    expect(plan).toMatchObject({
      model: "base",
      device: "wasm",
      repo: "onnx-community/whisper-base",
      version: "whisper-base-q8",
      // what browsers that downloaded it before already have
      files: "whisper-base-q8",
      megabytes: 77,
    });
    expect(plan.options).toEqual({
      device: { encoder_model: "wasm", decoder_model_merged: "wasm" },
      dtype: { encoder_model: "q8", decoder_model_merged: "q8" },
    });
  });

  it("puts only the encoder on the GPU, with 4-bit weights", () => {
    const plan = voicePlan("base", "webgpu");
    expect(plan.options).toEqual({
      device: { encoder_model: "webgpu", decoder_model_merged: "wasm" },
      dtype: { encoder_model: "q4", decoder_model_merged: "q8" },
    });
    // other files than the CPU's, the same transcripts
    expect(plan.files).toBe("whisper-base-q8+webgpu-q4");
    expect(plan.version).toBe("whisper-base-q8");
    expect(plan.megabytes).toBe(73);
  });

  it("gives small its own version and size", () => {
    expect(voicePlan("small", "wasm")).toMatchObject({
      repo: "onnx-community/whisper-small",
      version: "whisper-small-q8",
      files: "whisper-small-q8",
      megabytes: 249,
    });
    expect(voicePlan("small", "webgpu")).toMatchObject({
      files: "whisper-small-q8+webgpu-q4",
      megabytes: 223,
    });
  });

  it("keeps every model's transcripts and files apart", () => {
    const plans = Object.keys(VOICE_MODELS).flatMap((model) =>
      ["wasm", "webgpu"].map((device) => voicePlan(model, device)),
    );
    const versions = new Set(plans.map((plan) => plan.version));
    expect(versions.size).toBe(Object.keys(VOICE_MODELS).length);
    expect(new Set(plans.map((plan) => plan.files)).size).toBe(plans.length);
  });

  it("falls back to base and the CPU for what it does not know", () => {
    expect(voiceModelOrDefault("large")).toBe("base");
    expect(voiceModelOrDefault("toString")).toBe("base");
    expect(voiceModelOrDefault("small")).toBe("small");
    expect(voicePlan("large", "metal")).toMatchObject({
      model: "base",
      device: "wasm",
    });
  });
});

describe("detectVoiceDevice", () => {
  const gpu = (adapter) => ({ requestAdapter: async () => adapter });

  it("uses WebGPU where there is an adapter", async () => {
    await expect(detectVoiceDevice(gpu({ features: new Set() }))).resolves.toBe(
      "webgpu",
    );
  });

  it("uses the CPU without WebGPU, an adapter or a real GPU", async () => {
    await expect(detectVoiceDevice(undefined)).resolves.toBe("wasm");
    await expect(detectVoiceDevice(gpu(null))).resolves.toBe("wasm");
    await expect(
      detectVoiceDevice(gpu({ info: { isFallbackAdapter: true } })),
    ).resolves.toBe("wasm");
    await expect(
      detectVoiceDevice(gpu({ isFallbackAdapter: true })),
    ).resolves.toBe("wasm");
    await expect(
      detectVoiceDevice({
        requestAdapter: async () => {
          throw new Error("blocked");
        },
      }),
    ).resolves.toBe("wasm");
  });
});

describe("workPerAudioSecond", () => {
  it("is quicker on a GPU, and slower for the more accurate model", () => {
    expect(workPerAudioSecond("base", "webgpu")).toBeLessThan(
      workPerAudioSecond("base", "wasm"),
    );
    expect(workPerAudioSecond("small", "wasm")).toBeGreaterThan(
      workPerAudioSecond("base", "wasm"),
    );
    expect(workPerAudioSecond("small", "webgpu")).toBeLessThan(
      workPerAudioSecond("small", "wasm"),
    );
  });
});
