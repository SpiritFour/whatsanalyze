import { useSubscriptionStore } from "~/stores/subscription";

// A subscriber whose month was renewed must not meet a paywall, let alone pay
// twice. At the start of a visit, and when a tab left open is looked at again.
export default defineNuxtPlugin((nuxtApp) => {
  const store = useSubscriptionStore();
  nuxtApp.hook("app:suspense:resolve", () => void store.refreshIfExpired());
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") void store.refreshIfExpired();
  });
});
