import { onNuxtReady } from "#imports";
import { useSubscriptionStore } from "~/stores/subscription";

// Only sessions issued with a refund link need a background check. Keep the
// login for the Stripe portal even if the refunded period lost paid access.
export default defineNuxtPlugin((app) => {
  const account = useSubscriptionStore();
  let checking = false;
  async function refresh() {
    const current = account.subscription;
    if (!current?.checkRefund || checking || account.isLoading) return;
    checking = true;
    try {
      const { data } = await app.$firebase.callFunction("verifySubscription", {
        email: current.email,
        subscriptionId: current.subscriptionId,
      });
      if (current !== account.subscription) return;
      if (data.message === "refunded") {
        current.refunded = true;
        account.isVerified = false;
      } else if (data.isValid && current.refunded) {
        account.setSubscription({
          ...current,
          refunded: false,
          expiresAt: data.expiresAt,
          plan: data.plan,
        });
      }
    } catch {
      // Keep cached access on a lost connection and recheck on return.
    } finally {
      checking = false;
    }
  }
  onNuxtReady(refresh);
  window.addEventListener("focus", refresh);
});
