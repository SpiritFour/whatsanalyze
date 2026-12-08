import type { ChatInsights } from "~/functions/src/ai/insights";
import {
  MAX_IMAGE_PEOPLE,
  MAX_IMAGE_TOPICS,
  type ImageCard,
} from "~/functions/src/ai/shareImagePrompt";

/**
 * The share picture of an AI reading, on the browser's side: what is sent to
 * draw it, and the caption put on it afterwards.
 *
 * The card is built from the reading as the model wrote it, still in
 * placeholders ("Person A"), before the real names were put back: the cloud
 * never learns who anyone is. The caption is drawn here, so it is always in
 * the reader's language and spelled right, which image models aren't.
 */

const cut = (text: string, max: number) =>
  text.length > max ? `${text.slice(0, max - 1)}…` : text;

/** Null when the reading has nothing to draw (no participants). */
export function imageCardFor(insights: ChatInsights): ImageCard | null {
  const people = insights.people
    .filter((p) => /^Person [A-Z]{1,2}$/.test(p.name) && p.role)
    .slice(0, MAX_IMAGE_PEOPLE)
    .map((p) => ({ alias: p.name, role: cut(p.role, 60) }));
  if (!people.length || !insights.vibe) return null;
  return {
    vibe: cut(insights.vibe, 60),
    summary: insights.summary ? cut(insights.summary, 600) : null,
    people,
    topics: insights.topics
      .slice(0, MAX_IMAGE_TOPICS)
      .map((topic) => cut(topic.title, 80)),
    highlight: insights.highlights[0] ? cut(insights.highlights[0], 300) : null,
  };
}

const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * The card for a reading kept from before cards were saved with it: real
 * names back to placeholders. Text that still names someone afterwards is
 * left out, so no name ever reaches the cloud.
 */
export function imageCardFromNamed(
  insights: ChatInsights,
  participants: string[],
): ImageCard | null {
  const alias = (i: number) =>
    `Person ${i < 26 ? "" : String.fromCharCode(64 + Math.floor(i / 26))}${String.fromCharCode(65 + (i % 26))}`;
  // Full names first, then first names, longest first, as whole words.
  const swaps = insights.people
    .flatMap((p, i) => [
      [p.name, alias(i)],
      [p.name.split(/\s+/)[0], alias(i)],
    ])
    .filter(([name]) => name.length >= 2)
    .sort((a, b) => b[0].length - a[0].length);
  const tokens = [...participants, ...insights.people.map((p) => p.name)]
    .flatMap((name) => name.split(/\s+/))
    .filter((token) => token.length >= 3);
  const named = (text: string) =>
    tokens.some((t) =>
      new RegExp(`(^|[^\\p{L}])${escape(t)}($|[^\\p{L}])`, "iu").test(text),
    );
  const swap = (text: string | null | undefined) => {
    if (!text) return null;
    let out = text;
    for (const [name, a] of swaps)
      out = out.replace(
        new RegExp(`(^|[^\\p{L}])${escape(name)}(?=$|[^\\p{L}])`, "gu"),
        `$1${a}`,
      );
    return named(out) ? null : out;
  };
  const vibe = swap(insights.vibe);
  if (!vibe) return null;
  return imageCardFor({
    ...insights,
    vibe,
    summary: swap(insights.summary) ?? "",
    people: insights.people.map((p, i) => ({
      ...p,
      name: alias(i),
      role: swap(p.role) ?? "",
    })),
    topics: insights.topics.flatMap((topic) => {
      const title = swap(topic.title);
      return title ? [{ ...topic, title }] : [];
    }),
    highlights: insights.highlights.flatMap((h) => swap(h) ?? []),
  });
}

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });

/** Words onto at most `maxLines` lines of `width`, the last one cut short. */
function wrap(
  ctx: CanvasRenderingContext2D,
  text: string,
  width: number,
  maxLines: number,
): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width <= width || !line) {
      line = next;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = `${lines[maxLines - 1].replace(/\s+\S*$/, "")}…`;
  }
  return lines;
}

/** The finished picture's size: portrait, what stories and share sheets show. */
export const PICTURE_WIDTH = 1080;
export const PICTURE_HEIGHT = 1620;
/**
 * The most a finished picture may weigh. It rides inside the encrypted share
 * link, whose whole document has to stay under a megabyte after base64 and
 * encryption, and a picture this size still looks sharp on a phone.
 */
export const PICTURE_MAX_BYTES = 350_000;

const FONT = "system-ui, -apple-system, 'Segoe UI', sans-serif";

/** A data URL's size in bytes, without decoding it. */
const dataUrlBytes = (url: string) =>
  Math.floor(((url.length - url.indexOf(",") - 1) * 3) / 4);

/** The lowest quality first that fits, from sharp down to good enough. */
function encodeWithin(canvas: HTMLCanvasElement, maxBytes: number) {
  let url = "";
  for (const quality of [0.86, 0.8, 0.72, 0.64, 0.56, 0.48]) {
    url = canvas.toDataURL("image/jpeg", quality);
    if (dataUrlBytes(url) <= maxBytes) return url;
  }
  return url;
}

/**
 * The finished picture: the illustration at a fixed size whatever the model
 * sent, the reading's vibe as a title over its calm top, a small kicker above
 * it, the funny line (if there is one) over its calm bottom, and the site's
 * address at the foot. A JPEG data URL under PICTURE_MAX_BYTES.
 */
export async function captionShareImage(
  illustration: string,
  {
    title,
    kicker,
    caption,
    footer,
  }: { title: string; kicker: string; caption?: string | null; footer: string },
): Promise<string> {
  const image = await loadImage(illustration);
  const canvas = document.createElement("canvas");
  canvas.width = PICTURE_WIDTH;
  canvas.height = PICTURE_HEIGHT;
  const ctx = canvas.getContext("2d")!;
  const width = PICTURE_WIDTH;
  const height = PICTURE_HEIGHT;
  // Cover: fill the frame, cropping evenly if the model sent another ratio.
  const scale = Math.max(
    width / image.naturalWidth,
    height / image.naturalHeight,
  );
  const drawnWidth = image.naturalWidth * scale;
  const drawnHeight = image.naturalHeight * scale;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(
    image,
    (width - drawnWidth) / 2,
    (height - drawnHeight) / 2,
    drawnWidth,
    drawnHeight,
  );

  const pad = Math.round(width * 0.07);
  // Dark navy from the brand, fading into the picture, behind each text.
  const top = ctx.createLinearGradient(0, 0, 0, height * 0.34);
  top.addColorStop(0, "rgba(2, 46, 64, 0.78)");
  top.addColorStop(1, "rgba(2, 46, 64, 0)");
  ctx.fillStyle = top;
  ctx.fillRect(0, 0, width, height * 0.34);

  ctx.fillStyle = "#fff";
  ctx.textBaseline = "top";
  ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
  ctx.shadowBlur = 12;

  const kickerSize = Math.round(width * 0.03);
  ctx.font = `700 ${kickerSize}px ${FONT}`;
  ctx.fillStyle = "#b3f94f";
  ctx.fillText(kicker.toUpperCase(), pad, pad);

  const titleSize = Math.round(width * 0.085);
  ctx.font = `800 ${titleSize}px ${FONT}`;
  ctx.fillStyle = "#fff";
  wrap(ctx, title, width - 2 * pad, 2).forEach((line, i) =>
    ctx.fillText(line, pad, pad + kickerSize * 1.8 + i * titleSize * 1.12),
  );

  const footerSize = Math.round(width * 0.026);
  const footerHeight = footerSize * 2;
  const footerY = height - pad * 0.8 - footerHeight;

  if (caption) {
    const captionSize = Math.round(width * 0.05);
    ctx.font = `700 ${captionSize}px ${FONT}`;
    const lines = wrap(ctx, caption, width - 2 * pad, 3);
    const lineHeight = captionSize * 1.22;
    const blockTop = footerY - footerSize * 1.2 - lines.length * lineHeight;
    const bottom = ctx.createLinearGradient(
      0,
      blockTop - height * 0.12,
      0,
      height,
    );
    bottom.addColorStop(0, "rgba(2, 46, 64, 0)");
    bottom.addColorStop(0.45, "rgba(2, 46, 64, 0.72)");
    bottom.addColorStop(1, "rgba(2, 46, 64, 0.9)");
    ctx.shadowBlur = 0;
    ctx.fillStyle = bottom;
    ctx.fillRect(0, blockTop - height * 0.12, width, height);
    ctx.shadowBlur = 10;
    ctx.fillStyle = "#fff";
    ctx.textAlign = "center";
    lines.forEach((line, i) =>
      ctx.fillText(line, width / 2, blockTop + i * lineHeight),
    );
    ctx.textAlign = "left";
  }

  ctx.font = `600 ${footerSize}px ${FONT}`;
  const footerWidth = ctx.measureText(footer).width + footerSize * 1.6;
  const footerX = (width - footerWidth) / 2;
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#21a68d";
  ctx.beginPath();
  ctx.roundRect(footerX, footerY, footerWidth, footerHeight, footerHeight / 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.fillText(footer, width / 2, footerY + footerHeight / 2);

  return encodeWithin(canvas, PICTURE_MAX_BYTES);
}

/**
 * The copy made public for the link's preview: smaller than the picture, as
 * link previews show it small anyway and WhatsApp skips preview images much
 * above 300 KB. The full picture stays inside the encrypted reading.
 */
export const PREVIEW_WIDTH = 720;
export const PREVIEW_HEIGHT = 1080;
export const PREVIEW_MAX_BYTES = 150_000;

export async function previewCopy(picture: string): Promise<string> {
  const image = await loadImage(picture);
  const canvas = document.createElement("canvas");
  canvas.width = PREVIEW_WIDTH;
  canvas.height = PREVIEW_HEIGHT;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, 0, 0, PREVIEW_WIDTH, PREVIEW_HEIGHT);
  return encodeWithin(canvas, PREVIEW_MAX_BYTES);
}

export async function dataUrlToFile(dataUrl: string, name: string) {
  const blob = await (await fetch(dataUrl)).blob();
  return new File([blob], name, { type: blob.type || "image/jpeg" });
}
