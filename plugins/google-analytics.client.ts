import { useScript } from "#imports";
import {
  contentGroupFor,
  GA_MEASUREMENT_ID,
  setCameViaShare,
  setContentGroup,
  setFirstLanding,
  setInternalTraffic,
} from "~/composables/useAnalytics";
import { useSubscriptionStore } from "~/stores/subscription";

/**
 * Loads GA4 and tags page views and events with the product they belong to
 * (GA4 Content group: wrapped / tools / analyzer), so every report can be
 * split by it. The landing page's group rides on the one `config` that sends
 * its page_view; a later `config` call would reset it, which is why this
 * owns the bootstrap instead of @nuxt/scripts' registry.
 */
export default defineNuxtPlugin(() => {
  if (useRuntimeConfig().public.local) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer?.push(arguments);
  };
  window.gtag("js", new Date());
  // `?internal=1` marks this device as ours for good, `?internal=0` undoes it.
  const internal = new URLSearchParams(window.location.search).get("internal");
  setInternalTraffic(internal === null ? undefined : internal === "1");
  // A tester who logged in here before is never counted, whatever the address.
  if (useSubscriptionStore().isTester) setInternalTraffic(true);
  setFirstLanding(window.location.pathname);
  setCameViaShare(window.location);
  const initialPath = contentGroupFor(window.location.pathname);
  window.gtag("config", GA_MEASUREMENT_ID, {
    content_group: initialPath,
    clean_path: initialPath,
  });

  useScript(
    `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`,
    {
      trigger: "onNuxtReady",
    },
  );

  // Before the navigation commits, so the page_view that follows carries it.
  useRouter().beforeResolve((to, from) => {
    if (to.path !== from.path) setContentGroup(to.path);
  });
});
