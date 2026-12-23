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

    <div class="mt-10 text-center">
      <LandingButton
        to="#top"
        @click="
          analyticsTools.ctaClick('wrapped_ai_cards', 'scroll_to_dropzone')
        "
      >
        {{ t("home.aiCards.cta") }}
      </LandingButton>
      <p class="mt-4 text-sm text-gray-400">
        Pro: {{ proPriceLine(t, locale) }}
      </p>
      <NuxtLink
        :to="localePath('/subscribe')"
        class="mt-1 inline-flex min-h-[44px] items-center font-semibold text-green-400 underline underline-offset-4 hover:text-green-300"
        data-testid="wrapped-ai-cards-pro"
        @click="analyticsTools.ctaClick('wrapped_ai_cards', 'subscribe')"
      >
        {{ t("home.aiCards.pro") }} →
      </NuxtLink>
    </div>
  </section>
</template>

<script lang="ts" setup>
import LandingButton from "~/components/landing/LandingButton.vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { proPriceLine } from "~/utils/pricing";
import {
  AI_CARDS,
  AI_CARD_COUNT,
  AI_CARD_EMOJIS,
  aiCardTitle,
} from "~/utils/wrapped/aiCards";
import { getTargetYear } from "~/utils/wrapped/dateUtils";

const { t, locale } = useI18n();
const localePath = useLocalePath();
const year = getTargetYear();
</script>
