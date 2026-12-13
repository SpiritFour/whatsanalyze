// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  OpenAiImageError,
  splitEvents,
  streamImage,
} from "../src/ai/openaiImageStream.ts";

const REQUEST = {
  apiKey: "sk-test",
  model: "gpt-image-2",
  prompt: "a picture",
  size: "1024x1536",
  quality: "low",
  partialImages: 2,
};

/** A fake OpenAI answering with these server-sent events, cut into pieces. */
const fakeFetch = (events, { pieceSize = 7, status = 200, json } = {}) => {
  const calls = [];
  const impl = async (url, init) => {
    calls.push({ url, body: JSON.parse(init.body) });
    if (status !== 200) {
      return new Response(JSON.stringify(json), { status });
    }
    const text = events
      .map((e) => `event: ${e.type}\ndata: ${JSON.stringify(e)}\n\n`)
      .join("");
    const bytes = new TextEncoder().encode(text);
    const body = new ReadableStream({
      start(controller) {
        for (let i = 0; i < bytes.length; i += pieceSize) {
          controller.enqueue(bytes.slice(i, i + pieceSize));
        }
        controller.close();
      },
    });
    return new Response(body, { status: 200 });
  };
  return { impl, calls };
};

test("rough versions arrive first, then the finished picture with its usage", async () => {
  const { impl, calls } = fakeFetch([
    {
      type: "image_generation.partial_image",
      b64_json: "AAA",
      partial_image_index: 0,
    },
    {
      type: "image_generation.partial_image",
      b64_json: "BBB",
      partial_image_index: 1,
    },
    {
      type: "image_generation.completed",
      b64_json: "CCC",
      usage: { input_tokens: 300, output_tokens: 1200 },
    },
  ]);
  const partials = [];
  const result = await streamImage(
    REQUEST,
    (b64, index) => partials.push([b64, index]),
    impl,
  );
  assert.deepEqual(partials, [
    ["AAA", 0],
    ["BBB", 1],
  ]);
  assert.deepEqual(result, {
    b64: "CCC",
    inputTokens: 300,
    outputTokens: 1200,
  });
  assert.equal(calls[0].body.stream, true);
  assert.equal(calls[0].body.partial_images, 2);
  assert.equal(calls[0].body.quality, "low");
  assert.equal(calls[0].body.output_format, "jpeg");
});

test("a refusal keeps OpenAI's code", async () => {
  const { impl } = fakeFetch([], {
    status: 400,
    json: {
      error: {
        message: "Rejected by the safety system",
        code: "moderation_blocked",
      },
    },
  });
  await assert.rejects(
    streamImage(REQUEST, () => {}, impl),
    (error) => {
      assert.ok(error instanceof OpenAiImageError);
      assert.equal(error.code, "moderation_blocked");
      return true;
    },
  );
});

test("an error in the stream, or no picture at all, fails", async () => {
  const failing = fakeFetch([
    { type: "error", error: { message: "boom", code: "server_error" } },
  ]);
  await assert.rejects(
    streamImage(REQUEST, () => {}, failing.impl),
    /boom/,
  );
  const empty = fakeFetch([
    { type: "image_generation.partial_image", b64_json: "AAA" },
  ]);
  await assert.rejects(
    streamImage(REQUEST, () => {}, empty.impl),
    /ended without an image/,
  );
});

test("events split across reads are put back together", () => {
  const first = splitEvents('data: {"a":1}\n\ndata: {"b"');
  assert.deepEqual(first.events, [{ a: 1 }]);
  const second = splitEvents(`${first.rest}:2}\n\n`);
  assert.deepEqual(second.events, [{ b: 2 }]);
  assert.equal(second.rest, "");
});
