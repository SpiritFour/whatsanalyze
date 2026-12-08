/**
 * OpenAI's image generation, streamed: rough versions of the picture arrive
 * while it is drawn (`partial_images`), then the finished one. The AI SDK's
 * generateImage only returns the end result, so this calls the API itself.
 * No Firebase here, so the tests can import it.
 */

export interface ImageStreamRequest {
  apiKey: string;
  model: string;
  prompt: string;
  size: string;
  quality: string;
  /** How many rough versions to send before the finished one, 0-3. */
  partialImages: number;
  signal?: AbortSignal;
}

export interface ImageStreamResult {
  /** The finished JPEG, base64. */
  b64: string;
  inputTokens?: number;
  outputTokens?: number;
}

/** An error OpenAI answered with, its code kept so a refusal can be told apart. */
export class OpenAiImageError extends Error {
  readonly code: string | null;
  readonly status: number;

  constructor(message: string, code: string | null, status: number) {
    super(message);
    this.code = code;
    this.status = status;
  }
}

/**
 * The server-sent events in what has arrived so far: complete events, and
 * what is left over until the rest of the last one arrives.
 */
export function splitEvents(buffer: string): { events: any[]; rest: string } {
  const parts = buffer.replace(/\r\n/g, "\n").split("\n\n");
  const rest = parts.pop() ?? "";
  const events: any[] = [];
  for (const part of parts) {
    const data = part
      .split("\n")
      .filter((line) => line.startsWith("data:"))
      .map((line) => line.slice(5).trimStart())
      .join("\n");
    if (!data || data === "[DONE]") continue;
    try {
      events.push(JSON.parse(data));
    } catch {
      // Not JSON: nothing this reads.
    }
  }
  return { events, rest };
}

export async function streamImage(
  request: ImageStreamRequest,
  onPartial: (_b64: string, _index: number) => void,
  fetchImpl: typeof fetch = fetch,
): Promise<ImageStreamResult> {
  const response = await fetchImpl(
    "https://api.openai.com/v1/images/generations",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${request.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: request.model,
        prompt: request.prompt,
        size: request.size,
        quality: request.quality,
        n: 1,
        output_format: "jpeg",
        // Small enough to travel inside an encrypted share link.
        output_compression: 70,
        background: "opaque",
        stream: true,
        partial_images: request.partialImages,
      }),
      signal: request.signal,
    },
  );
  if (!response.ok || !response.body) {
    const body: any = await response.json().catch(() => null);
    throw new OpenAiImageError(
      body?.error?.message ?? `OpenAI answered ${response.status}`,
      body?.error?.code ?? null,
      response.status,
    );
  }

  const decoder = new TextDecoder();
  const reader = response.body.getReader();
  let buffer = "";
  for (;;) {
    const { value, done } = await reader.read();
    buffer += decoder.decode(value, { stream: !done });
    const { events, rest } = splitEvents(done ? `${buffer}\n\n` : buffer);
    buffer = rest;
    for (const event of events) {
      if (event.type === "image_generation.partial_image" && event.b64_json) {
        onPartial(event.b64_json, event.partial_image_index ?? 0);
      } else if (
        event.type === "image_generation.completed" &&
        event.b64_json
      ) {
        await reader.cancel().catch(() => {});
        return {
          b64: event.b64_json,
          inputTokens: event.usage?.input_tokens,
          outputTokens: event.usage?.output_tokens,
        };
      } else if (event.type === "error" || event.error) {
        const error = event.error ?? event;
        throw new OpenAiImageError(
          error.message ?? "Image generation failed",
          error.code ?? null,
          200,
        );
      }
    }
    if (done) break;
  }
  throw new OpenAiImageError(
    "The image stream ended without an image",
    null,
    200,
  );
}
