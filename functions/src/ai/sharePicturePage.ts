/**
 * The page behind a share picture's link, and what is checked before a
 * picture is kept. No Firebase here, so the tests can import it.
 *
 * A link is `<base>/p/<id>#<key>`. The part after `#` never reaches a server:
 * it is the key to the encrypted reading. Link previews (WhatsApp, iMessage,
 * Slack) only see `<base>/p/<id>`, so that page carries the picture as its
 * og:image, and sends a person on to the reading with the key they hold.
 */

/** 16 random bytes, base64url: unguessable, so only the link finds it. */
export const PICTURE_ID = /^[A-Za-z0-9_-]{22}$/;

/**
 * The most a kept picture may be: the browser's preview copy (720x1080,
 * 150 KB, utils/ai/shareImage.ts) and some. WhatsApp skips preview images
 * much above 300 KB.
 */
export const MAX_PICTURE_BYTES = 250_000;

/** How long a picture is kept before it is deleted. */
export const PICTURE_DAYS = 30;

export const isJpeg = (bytes: Uint8Array) =>
  bytes.length > 3 &&
  bytes[0] === 0xff &&
  bytes[1] === 0xd8 &&
  bytes[2] === 0xff;

const escapeHtml = (text: string) =>
  text.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ]!,
  );

/**
 * Where the page sends a person: the reading page of one of our own sites,
 * never anywhere else, so a kept picture can't be made into a redirect.
 */
export function readingTarget(target: string, allowedOrigins: string[]) {
  let url: URL;
  try {
    url = new URL(target);
  } catch {
    return null;
  }
  const origin = url.origin;
  const allowed = allowedOrigins.some(
    (allowedOrigin) =>
      origin === allowedOrigin ||
      // The dev site's PR previews: whatsanalyze-80665--pr611-….web.app
      (allowedOrigin.endsWith(".web.app") &&
        origin.startsWith(allowedOrigin.replace(/\.web\.app$/, "--")) &&
        origin.endsWith(".web.app")),
  );
  if (
    !allowed ||
    !/^\/(?:[a-z]{2}(?:-[a-z]{2,4})?\/)?s\/?$/i.test(url.pathname)
  )
    return null;
  return `${origin}${url.pathname}`;
}

export function renderPicturePage({
  pictureUrl,
  title,
  description,
  target,
}: {
  pictureUrl: string;
  title: string;
  description: string;
  target: string;
}) {
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  // JSON, then made safe for a <script>: no way out of the string.
  const go = JSON.stringify(target).replace(/</g, "\\u003c");
  const image = escapeHtml(pictureUrl);
  // None for a picture that is gone: an empty og:image only confuses previews.
  const imageTags = pictureUrl
    ? `<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="720">
<meta property="og:image:height" content="1080">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${image}">
`
    : "";
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${t}</title>
<meta property="og:type" content="website">
<meta property="og:site_name" content="WhatsAnalyze">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
${imageTags}<script>location.replace(${go} + location.hash);</script>
</head>
<body style="font-family:system-ui,sans-serif;text-align:center;padding:2rem">
${pictureUrl ? `<p><img src="${escapeHtml(pictureUrl)}" alt="${t}" width="270" height="405"></p>\n` : ""}<p><a id="go" href="${escapeHtml(target)}">${t}</a></p>
<script>document.getElementById("go").href = ${go} + location.hash;</script>
</body>
</html>`;
}
