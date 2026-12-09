import * as Sentry from "@sentry/nuxt";

const config = useRuntimeConfig();

// Share links carry their decryption key in the URL, and Sentry copies the
// page URL into the request, breadcrumbs, spans and trace data. Rather than
// chase every field, redact it across the whole event: the old Wrapped
// "?key=…&iv=…", and the fragments of today's links, Wrapped's
// "#s=<id>.<iv>.<key>" and /s/'s "#<token>". Short anchors such as
// "#google-analytics" stay readable.
const scrubEvent = (event) =>
  JSON.parse(
    JSON.stringify(event)
      .replace(/\b(key|iv)=[^&#\s"]*/g, "$1=[redacted]")
      .replace(/#[\w\-.=%]{20,}/g, "#[redacted]"),
  );

Sentry.init({
  dsn: "https://48bdeb273a134a8095aef20174fdadcb@o824314.ingest.sentry.io/5810773",
  enabled: !config.public.local,
  integrations: [Sentry.browserTracingIntegration()],
  // 100% exhausted the monthly span quota by mid-month (Dec 2026).
  tracesSampleRate: 0.1,
  beforeSendTransaction: scrubEvent,
  beforeSend(rawEvent) {
    const event = scrubEvent(rawEvent);
    if (!config.public.local && event.exception) {
      Sentry.showReportDialog({ eventId: event.event_id });
    }
    return event;
  },
});
