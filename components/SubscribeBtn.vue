<template>
  <!--
    Goes to the subscription page rather than straight to Stripe. Checkout
    started here used to return to whatever page it was launched from, which
    is the pricing table the subscriber just paid to get rid of.
  -->
  <UiButton
    :to="subscribeLink"
    :variant="variant"
    block
    class="mt-3"
    @click="analyticsEcommerce.pricingCtaClick(source)"
  >
    {{ $t("chooseSubscription") }}
  </UiButton>
</template>

<script setup>
import { analyticsEcommerce } from "~/composables/useAnalytics";

defineProps({
  // the pricing table features the subscription, so it gets the primary look
  variant: { type: String, default: "secondary" },
  // where the click came from, for pricing_cta_click
  source: { type: String, default: "subscribe_btn" },
});

// Localized (the German and French pages used to send their visitors to the
// English /subscribe) and carrying this page, to come back to after paying.
const subscribeLink = useSubscribeLink();
</script>
