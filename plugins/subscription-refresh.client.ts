import { useTrialStore } from "~/stores/trial";
import { useSubscriptionStore } from "~/stores/subscription";

// A subscriber whose month was renewed must not meet a paywall, let alone pay
// twice. At the start of a visit, and when a tab left open is looked at again.
export default defineNuxtPlugin((nuxtApp) => {
  const store = useSubscriptionStore();
  const trial = useTrialStore();
  nuxtApp.hook("app:mounted", () => void trial.submit("status"));
  window.addEventListener("pageshow", trial.tick);
  document.addEventListener("visibilitychange", trial.tick);
  nuxtApp.hook("app:suspense:resolve", () => void store.refreshIfExpired());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") void store.refreshIfExpired();
  });
});
