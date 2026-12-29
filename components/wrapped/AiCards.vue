<template>
  <!-- What Pro adds to a Wrapped: the AI's cards, how to get them and what
       the AI sees, as text a search engine can read. -->
  <section
    id="ai-cards"
    class="container card scroll-mt-24 py-8"
    data-testid="wrapped-ai-cards"
  >
    <div class="text-center mb-10">
      <p class="text-sm uppercase tracking-widest text-green-400 font-semibold">
        WhatsAnalyze Pro
      </p>
      <h2 class="text-3xl md:text-5xl font-extrabold mt-2">
        {{ t("home.aiCards.title", { n: AI_CARD_COUNT }) }}
      </h2>
      <p class="mx-auto mt-6 max-w-3xl text-base md:text-lg text-gray-300">
        {{ t("home.aiCards.intro", { n: AI_CARD_COUNT }) }}
      </p>
    </div>

    <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <li
        v-for="{ kind } in AI_CARDS"
        :key="kind"
        class="flex items-start gap-4 rounded-2xl border border-gray-800 bg-gray-900/40 p-4"
      >
        <span class="text-3xl leading-none" aria-hidden="true">{{
          AI_CARD_EMOJIS[kind]
        }}</span>
        <div>
          <h3 class="text-lg font-semibold">
            {{ aiCardTitle(kind, year, t) }}
          </h3>
          <p class="mt-1 text-sm leading-relaxed text-gray-400">
            {{ t(`home.aiCards.cards.${kind}`) }}
          </p>
        </div>
      </li>
    </ul>

    <div class="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div v-for="part in ['how', 'privacy']" :key="part">
        <h3 class="text-xl font-semibold">
          {{ t(`home.aiCards.${part}Title`) }}
        </h3>
        <p class="mt-2 text-sm md:text-base leading-relaxed text-gray-400">
          {{ t(`home.aiCards.${part}`, { n: AI_CARD_COUNT }) }}
        </p>
      </div>
    </div>

    <div
      ref="actions"
      class="ai-cards__actions mt-10"
      data-testid="wrapped-ai-cards-actions"
    >
      <template v-if="subscribed">
        <p class="font-semibold text-green-400">
          ✓ {{ t("home.aiCards.included") }}
        </p>
        <button type="button" class="ai-cards__btn" @click="create">
          {{ t("uploadFlow.ctas.wrapped") }}
        </button>
      </template>
      <template v-else>
        <CheckoutConsent
          ref="consentBox"
          kind="subscription"
          source="wrapped_ai_cards"
          class="ai-cards__consent"
        />
        <button
          type="button"
          class="ai-cards__btn"
          data-testid="wrapped-ai-cards-buy"
          :disabled="isStarting"
          @click="buy"
        >
          {{
            isStarting
              ? t("home.subscriptionAd.pro.loading")
              : t("home.aiCards.buy")
          }}
        </button>
        <p class="text-sm text-gray-400">{{ proPriceLine(t, locale) }}</p>
        <p v-if="failed" class="text-sm text-red-300" role="alert">
          {{ t("home.subscriptionAd.errors.general") }}
        </p>
        <button
          type="button"
          class="ai-cards__btn ai-cards__btn--second"
          @click="create"
        >
          {{ t("home.aiCards.cta") }}
        </button>
        <NuxtLink
          :to="localePath('/subscribe')"
          class="inline-flex min-h-[44px] items-center text-sm text-gray-300 underline underline-offset-4 hover:text-white"
          data-testid="wrapped-ai-cards-pro"
          @click="analyticsTools.ctaClick('wrapped_ai_cards', 'subscribe')"
        >
          {{ t("home.aiCards.pro") }} →
        </NuxtLink>
      </template>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import CheckoutConsent from "~/components/CheckoutConsent.vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { useSubscriptionStore } from "~/stores/subscription";
import { proPriceLine } from "~/utils/pricing";
import {
  fetchWrappedCheckoutUrl,
  goToCheckout,
  onBackFromCheckout,
  warmCheckout,
} from "~/utils/subscription";
import {
  AI_CARDS,
  AI_CARD_COUNT,
  AI_CARD_EMOJIS,
  aiCardTitle,
} from "~/utils/wrapped/aiCards";
import { getTargetYear } from "~/utils/wrapped/dateUtils";

const emit = defineEmits<{
  /** Their own Wrapped: the page opens its upload. */
  create: [];
}>();

const { t, locale } = useI18n();
const localePath = useLocalePath();
const year = getTargetYear();

// The page is prerendered without a login: read it once this is running.
const mounted = ref(false);
const store = useSubscriptionStore();
const subscribed = computed(() => mounted.value && store.isSubscriptionValid);

const create = () => {
  analyticsTools.ctaClick("wrapped_ai_cards", "upload");
  emit("create");
};

const isStarting = ref(false);
const failed = ref(false);
const consentBox = ref<InstanceType<typeof CheckoutConsent> | null>(null);
/** Straight to Stripe's page; paid, Wrapped's own page welcomes them. */
const buy = async () => {
  if (isStarting.value) return;
  const consent = consentBox.value?.read();
  if (!consent) return;
  isStarting.value = true;
  failed.value = false;
  try {
    await goToCheckout({
      checkoutType: "subscription",
      source: "wrapped_ai_cards",
      consent,
      fetchUrl: fetchWrappedCheckoutUrl,
    });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    failed.value = true;
    isStarting.value = false;
  }
};

const actions = ref<HTMLElement | null>(null);
let seen: IntersectionObserver | undefined;
let forgetBack = () => {};
onMounted(() => {
  mounted.value = true;
  forgetBack = onBackFromCheckout(() => (isStarting.value = false));
  // The price is on screen: the checkout can wake up.
  seen = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    seen?.disconnect();
    if (!subscribed.value) warmCheckout();
  });
  if (actions.value) seen.observe(actions.value);
});
onBeforeUnmount(() => {
  seen?.disconnect();
  forgetBack();
});
</script>

<style lang="scss" scoped>
.ai-cards__actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  text-align: center;
}

.ai-cards__consent {
  max-width: 22rem;
}

.ai-cards__btn {
  width: 100%;
  max-width: 22rem;
  padding: 0.9rem 1.6rem;
  border: 1.5px solid #21a68d;
  border-radius: 999px;
  background: #21a68d;
  color: #ffffff;
  font-size: 1.1rem;
  font-weight: 700;
  cursor: pointer;

  &:hover {
    filter: brightness(1.08);
  }

  &:disabled {
    cursor: progress;
    opacity: 0.7;
  }
}

.ai-cards__btn--second {
  margin-top: 0.5rem;
  background: transparent;
  color: #5fe0c6;
}
</style>
