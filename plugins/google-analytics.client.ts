import { watch } from "vue";
import { useScript } from "#imports";
import { useConsent } from "~/composables/useConsent";
import {
  contentGroupFor,
  GA_MEASUREMENT_ID,
  setCameViaShare,
  setContentGroup,
  setFirstLanding,
  setInternalTraffic,
} from "~/composables/useAnalytics";
import {
  CONSENT_DEFAULT,
  CONSENT_KEY,
  GRANTED,
  clearAnalyticsCookies,
  consentUpdate,
} from "~/utils/consent";
import { useSubscriptionStore } from "~/stores/subscription";

/* eslint-disable no-unused-vars -- ambient type declaration, not a real binding */
declare global {
  interface Window {
    /** Set by the e2e tests about consent, see below. */
    __waAnalyticsTest?: boolean;
  }
}
/* eslint-enable no-unused-vars */

/**
 * Loads GA4 once the visitor has agreed to it (components/ConsentBanner.vue),
 * and tags page views and events with the product they belong to (GA4
 * Content group: wrapped / tools / analyzer), so every report can be split by
 * it. The landing page's group rides on the one `config` that sends its
 * page_view; a later `config` call would reset it, which is why this owns the
 * bootstrap instead of @nuxt/scripts' registry.
 *
 * Without a yes nothing of Google's is requested: no gtag.js, no cookie, no
 * cookieless ping (which Consent Mode would send if gtag.js were loaded with
 * analytics_storage denied). A no after a yes, from the footer's settings,
 * cannot unload gtag.js, so it is switched off with GA's own opt-out flag and
 * its cookies are removed.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const consent = useConsent();
  consent.restore();
  // A withdrawal in another tab must also stop the already loaded tag here.
  // localStorage.clear() sends a storage event with a null key.
  window.addEventListener("storage", ({ key }) => {
    if (key === CONSENT_KEY || key === null) consent.restore();
  });

  // Local builds (dev, the dev site, the e2e suite) never report to the live
  // property. The e2e tests about consent set this flag to see what would be
  // loaded, and answer gtag.js themselves.
  if (useRuntimeConfig().public.local && !window.__waAnalyticsTest) return;

  const disableFlag = `ga-disable-${GA_MEASUREMENT_ID}`;
  let bootstrapped = false;
  // The page the visit started on, kept in memory only: a yes given a few
  // pages later still records where the visitor landed, and nothing is
  // stored on the device before that yes.
  const landingPath = window.location.pathname;
  // The same for the share link that brought the visitor in, and for
  // `?internal=1` (this device is ours for good) or `?internal=0` (undo it):
  // their parameters are gone a few pages later.
  const landing = {
    pathname: window.location.pathname,
    search: window.location.search,
    hash: window.location.hash,
  } as Location;
  const internal = new URLSearchParams(window.location.search).get("internal");

  const bootstrap = () => {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer?.push(arguments);
    };
    // Consent Mode v2: the default has to be the first command gtag.js reads.
    window.gtag("consent", "default", CONSENT_DEFAULT);
    window.gtag("consent", "update", consentUpdate(GRANTED));
    window.gtag("js", new Date());
    setInternalTraffic(internal === null ? undefined : internal === "1");
    // A tester who logged in here before is never counted, whatever the
    // address.
    if (useSubscriptionStore().isTester) setInternalTraffic(true);
    setFirstLanding(landingPath);
    setCameViaShare(landing);
    const initialPath = contentGroupFor(window.location.pathname);
    window.gtag("config", GA_MEASUREMENT_ID, {
      content_group: initialPath,
      clean_path: initialPath,
    });

    useScript(
      `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`,
      {
        // A yes given on the banner comes after the app is ready, and then
        // this loads straight away.
        trigger: "onNuxtReady",
      },
    );
  };

  const apply = (choice: string | null) => {
    if (choice === GRANTED) {
      (window as any)[disableFlag] = false;
      if (bootstrapped) {
        window.gtag?.("consent", "update", consentUpdate(GRANTED));
      } else {
        bootstrapped = true;
        // From the banner's watcher, outside the plugin's own setup:
        // useScript needs the Nuxt app.
        nuxtApp.runWithContext(bootstrap);
      }
      return;
    }

    if (bootstrapped) {
      (window as any)[disableFlag] = true;
      window.gtag?.("consent", "update", consentUpdate(choice));
    }
    // Also for a returning visitor who said no: the _ga cookies of a visit
    // from before this banner existed would otherwise stay, and so would the
    // first landing page and the share that brought them in, which
    // setFirstLanding and setCameViaShare keep for analytics.
    if (choice !== null || bootstrapped) {
      clearAnalyticsCookies();
      try {
        window.localStorage.removeItem("wa-first-landing");
        window.localStorage.removeItem("wa-came-via-share");
      } catch {
        // Storage blocked: there is nothing kept to remove.
      }
    }
  };

  apply(consent.choice.value);
  // Synchronously: an event tracked in the same tick as the yes must not
  // reach the dataLayer ahead of the consent default.
  watch(consent.choice, apply, { flush: "sync" });

  // Before the navigation commits, so the page_view that follows carries it.
  // Without consent setContentGroup does nothing.
  useRouter().beforeResolve((to, from) => {
    if (to.path !== from.path) setContentGroup(to.path);
  });
});
