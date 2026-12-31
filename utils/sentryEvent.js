// What plugins/sentry.client.js does to an event before it leaves the browser.

// Current share links carry a key in the fragment, older ones in the query.
// Sentry copies the page URL into the request, breadcrumbs, spans and trace
// data. Rather than chase every field, redact it across the whole event.
// The same for a login link's values: the browser's own page-load timing keeps
// the address as it was first opened, and the router's spans a field for each
// query parameter ("query.token").
export const scrubEvent = (event) =>
  JSON.parse(
    JSON.stringify(event)
      .replace(
        /\b(key|iv|email|token|subscription_id|session_id)=[^&#\s"\\]*/g,
        "$1=[redacted]",
      )
      .replace(
        /"((?:query\.)?(?:email|token|subscription_id|session_id))":"(?:[^"\\]|\\.)*"/g,
        '"$1":"[redacted]"',
      )
      .replace(/#[\w\-.=%]{20,}/g, "#[redacted]"),
  );

// The code we inline into a page (config/stale-asset-reload.js) ends around
// line 52. The scripts the Google apps run inside it report lines from about
// 180 up, at the same positions on every page and in every release.
const LAST_INLINE_LINE = 150;

function isInjectedFrame(frame, host) {
  if (!(frame?.lineno > LAST_INLINE_LINE)) return false;
  let url;
  try {
    url = new URL(frame.filename);
  } catch {
    return false;
  }
  // Any page of ours, not just the current one: after an in-app navigation
  // the frames still name the page the visitor landed on.
  return (
    /^https?:$/.test(url.protocol) &&
    url.host === host &&
    !url.pathname.startsWith("/_nuxt/") &&
    !/\.m?js$/.test(url.pathname)
  );
}

const isInjectedMessage = ({ type, value }) =>
  type === "RangeError"
    ? /^Maximum call stack size exceeded\.?$/.test(value)
    : // A minified class name as the whole message: "Ma", "Na", "ra".
      type === "Error" && /^[A-Za-z]{1,2}$/.test(value);

/**
 * Whether an error comes from a script that the Google app or Chrome on iOS
 * runs inside our page. Everything has to fit: browser, message, uncaught,
 * and every single stack frame. One frame from our bundles, one that can't be
 * placed, or no frames at all, and the error is reported.
 */
export function isInjectedScriptError(event, { userAgent, host }) {
  if (!/\b(GSA|CriOS)\//.test(userAgent) || /Android/.test(userAgent)) {
    return false;
  }
  const errors = event.exception?.values ?? [];
  return (
    errors.length > 0 &&
    errors.every((error) => {
      const frames = error.stacktrace?.frames ?? [];
      return (
        error.mechanism?.handled === false &&
        isInjectedMessage(error) &&
        frames.length > 0 &&
        frames.every((frame) => isInjectedFrame(frame, host))
      );
    })
  );
}
