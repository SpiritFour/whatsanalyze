import { onNuxtReady } from "#imports";
import { captureException, setSentryLoader } from "~/utils/sentry";
import { ignoreChunkError } from "./chunk-error-reload.client";

// Sentry loads once the page has painted (or at the first error before
// that), so it stays out of the JS the first paint waits for.
export default defineNuxtPlugin((nuxtApp) => {
  // The standalone refund form carries private purchase and review details.
  if (/\/refund\/?$/.test(location.pathname)) return;
  const config = useRuntimeConfig();

  // Current share links carry a key in the fragment, older ones in the query.
  // Sentry copies the page URL into the request, breadcrumbs, spans and trace
  // data. Rather than chase every field, redact it across the whole event.
  const scrubEvent = (event) =>
    JSON.parse(
      JSON.stringify(event)
        .replace(/\b(key|iv)=[^&#\s"]*/g, "$1=[redacted]")
        .replace(/#[\w\-.=%]{20,}/g, "#[redacted]"),
    );

  let sentry;
  const load = () =>
    (sentry ??= import("@sentry/nuxt")
      .then((Sentry) => {
        Sentry.init({
          dsn: "https://48bdeb273a134a8095aef20174fdadcb@o824314.ingest.sentry.io/5810773",
          enabled: !config.public.local,
          integrations: [
            Sentry.browserTracingIntegration({
              router: nuxtApp.$router,
              routeLabel: "path",
            }),
          ],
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
        return Sentry;
      })
      .catch((error) => {
        // Losing background error reporting must never reload a working page.
        ignoreChunkError(error);
        return null;
      }));
  setSentryLoader(load);

  // What @sentry/nuxt's own client plugin reported: Vue and Nuxt errors,
  // without the 3xx/4xx Nuxt errors (a missing page is not a bug).
  nuxtApp.hook("vue:error", captureException);
  nuxtApp.hook("app:error", (error) => {
    const status = error?.statusCode;
    if (status >= 300 && status < 500) return;
    captureException(error);
  });
  onNuxtReady(load);
});
