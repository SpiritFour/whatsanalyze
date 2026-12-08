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
    people,
    topics: insights.topics
      .slice(0, MAX_IMAGE_TOPICS)
      .map((topic) => cut(topic.title, 80)),
    highlight: insights.highlights[0] ? cut(insights.highlights[0], 300) : null,
  };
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

/**
 * The finished picture: the illustration, the reading's vibe as a title over
 * its calm top, a small kicker above it, and the site's address at the foot.
 * A JPEG data URL, small enough to ride inside the share link.
 */
export async function captionShareImage(
  illustration: string,
  { title, kicker, footer }: { title: string; kicker: string; footer: string },
): Promise<string> {
  const image = await loadImage(illustration);
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const ctx = canvas.getContext("2d")!;
  const { width, height } = canvas;
  ctx.drawImage(image, 0, 0, width, height);

  const pad = Math.round(width * 0.07);
  const shade = ctx.createLinearGradient(0, 0, 0, height * 0.36);
  shade.addColorStop(0, "rgba(0, 0, 0, 0.62)");
  shade.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, width, height * 0.36);

  ctx.fillStyle = "#fff";
  ctx.textBaseline = "top";
  ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
  ctx.shadowBlur = 12;

  const kickerSize = Math.round(width * 0.03);
  ctx.font = `600 ${kickerSize}px system-ui, -apple-system, sans-serif`;
  ctx.fillText(kicker.toUpperCase(), pad, pad);

  const titleSize = Math.round(width * 0.085);
  ctx.font = `800 ${titleSize}px system-ui, -apple-system, sans-serif`;
  wrap(ctx, title, width - 2 * pad, 2).forEach((line, i) =>
    ctx.fillText(line, pad, pad + kickerSize * 1.8 + i * titleSize * 1.12),
  );

  const footerSize = Math.round(width * 0.028);
  ctx.font = `600 ${footerSize}px system-ui, -apple-system, sans-serif`;
  const footerWidth = ctx.measureText(footer).width + footerSize * 1.6;
  const footerHeight = footerSize * 2;
  const footerX = (width - footerWidth) / 2;
  const footerY = height - pad - footerHeight;
  ctx.shadowBlur = 0;
  ctx.fillStyle = "rgba(0, 0, 0, 0.55)";
  ctx.beginPath();
  ctx.roundRect(footerX, footerY, footerWidth, footerHeight, footerHeight / 2);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.fillText(footer, width / 2, footerY + footerHeight / 2);

  return canvas.toDataURL("image/jpeg", 0.82);
}

export async function dataUrlToFile(dataUrl: string, name: string) {
  const blob = await (await fetch(dataUrl)).blob();
  return new File([blob], name, { type: blob.type || "image/jpeg" });
}
