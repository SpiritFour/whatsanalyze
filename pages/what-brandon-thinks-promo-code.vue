<template>
  <div class="landing-page">
    <LandingHero
      align="left"
      :breadcrumbs="breadcrumbs"
      :title="t('brandonPromo.heroTitle')"
      :subtitle="t('brandonPromo.heroSubtitle', prices)"
      :cta-text="t('brandonPromo.heroCta')"
      cta-to="#dropzone-slot"
      :note="t('brandonPromo.heroNote')"
      @click="onCtaClick"
    >
      <!-- People searching for a code want to see the saving, so the offer
           is drawn as the voucher they came looking for. It is the regular
           first-month price, applied by Checkout: no code to enter. -->
      <div class="deal" data-testid="promo-deal">
        <span class="deal__label mono-label">
          <v-icon size="16">mdi-ticket-percent-outline</v-icon>
          {{ t("brandonPromo.dealLabel") }}
        </span>
        <p class="deal__title">{{ t("brandonPromo.dealTitle") }}</p>
        <div class="deal__price">
          <span class="deal__amount">{{ prices.intro }}</span>
          <s class="deal__was">{{ prices.price }}</s>
          <span class="deal__off">
            {{ t("brandonPromo.dealOff", prices) }}
          </span>
        </div>
        <p class="deal__terms">{{ t("brandonPromo.dealTerms", prices) }}</p>
        <LandingButton :to="subscribePath" @click="trackSubscribe">
          {{ t("brandonPromo.dealButton", prices) }}
        </LandingButton>
        <p class="deal__pdf">{{ t("brandonPromo.dealPdf", prices) }}</p>
      </div>
    </LandingHero>

    <LandingSection
      theme="light"
      :eyebrow="t('brandonPromo.optionsEyebrow')"
      :title="t('brandonPromo.optionsTitle')"
      :text="t('brandonPromo.optionsText')"
    >
      <LandingCards :items="options" />
      <p class="source">{{ t("brandonPromo.source") }}</p>
    </LandingSection>

    <LandingSection theme="white" :title="t('brandonPromo.uploadTitle')">
      <div
        id="dropzone-slot"
        @change.capture="acted = true"
        @drop.capture="acted = true"
        @click.capture="acted = true"
      >
        <ToolDropzone tool-type="ai" @analyzed="onAnalyzed" />
      </div>
      <div v-if="chatReady" class="upload__next">
        <LandingButton :to="aiPath" @click="trackAi">
          {{ t("brandonAlt.ctaButton") }}
        </LandingButton>
      </div>
    </LandingSection>

    <LandingSection theme="white" :title="t('brandonPromo.faqTitle')">
      <LandingFaq :items="faq" />
      <p class="compare-link">
        <NuxtLink :to="altPath">
          {{ t("brandonPromo.compareLink") }}
          <v-icon size="16">mdi-arrow-right</v-icon>
        </NuxtLink>
      </p>
    </LandingSection>

    <LandingCta
      :title="t('brandonPromo.ctaTitle', prices)"
      :cta-text="t('brandonPromo.dealButton', prices)"
      :cta-to="subscribePath"
      :note="t('brandonPromo.ctaNote')"
      :disclaimer="t('brandonAlt.disclaimer')"
      @click="trackSubscribe"
    />
  </div>
</template>

<script>
import {
  INTRO_DISCOUNT_PERCENT,
  INTRO_PRICE,
  ONE_TIME_LIST_PRICE,
  ONE_TIME_PRICE,
  SUBSCRIPTION_PRICE,
  formatPrice,
} from "~/utils/pricing";
import { analyticsTools } from "~/composables/useAnalytics";
import ToolDropzone from "~/components/tools/ToolDropzone.vue";
import { scrollToDropzone } from "~/composables/useToolPage";

// Each click on this page is told apart from the alternative page's.
const TOOL = "brandon_promo";

export default {
  components: { ToolDropzone },
  setup() {
    const { t, locale } = useI18n();
    const localePath = useLocalePath();

    // Every amount comes from utils/pricing.ts, so the voucher can never
    // quote a price Checkout then contradicts.
    const prices = computed(() => ({
      intro: formatPrice(INTRO_PRICE, locale.value),
      price: formatPrice(SUBSCRIPTION_PRICE, locale.value),
      percent: INTRO_DISCOUNT_PERCENT,
      pdf: formatPrice(ONE_TIME_PRICE, locale.value),
      pdfList: formatPrice(ONE_TIME_LIST_PRICE, locale.value),
      year: new Date().getFullYear(),
    }));

    useSeoMeta({
      title: () => t("brandonPromo.seoTitle", prices.value),
      description: () => t("brandonPromo.seoDescription", prices.value),
      ogTitle: () => t("brandonPromo.seoTitle", prices.value),
      ogDescription: () => t("brandonPromo.seoDescription", prices.value),
    });

    const subscribePath = computed(() => localePath("/subscribe"));
    const aiPath = computed(() => localePath("/tools/ai-chat-analyzer"));
    const altPath = computed(() =>
      localePath("/what-brandon-thinks-alternative"),
    );

    const options = computed(() => [
      {
        icon: "mdi-cellphone-lock",
        title: t("brandonPromo.option1Title"),
        text: t("brandonPromo.option1Text"),
      },
      {
        icon: "mdi-ticket-percent-outline",
        title: t("brandonPromo.option2Title", prices.value),
        text: t("brandonPromo.option2Text", prices.value),
        to: subscribePath.value,
        linkText: t("brandonPromo.option2Link"),
      },
      {
        icon: "mdi-eye-outline",
        title: t("brandonPromo.option3Title"),
        text: t("brandonPromo.option3Text"),
      },
      {
        icon: "mdi-account-multiple-plus-outline",
        title: t("brandonPromo.option4Title"),
        text: t("brandonPromo.option4Text"),
      },
    ]);

    const faq = computed(() =>
      [1, 2, 3, 4].map((i) => ({
        q: t(`brandonPromo.faq${i}Q`),
        a: t(`brandonPromo.faq${i}A`, prices.value),
      })),
    );

    useToolSchema({ faqItems: faq });

    const acted = ref(false);
    const chatReady = ref(false);

    return {
      t,
      prices,
      breadcrumbs: computed(() => [
        { label: "WhatsAnalyze", to: localePath("/") },
        { label: t("brandonPromo.navLabel") },
      ]),
      subscribePath,
      aiPath,
      altPath,
      options,
      faq,
      acted,
      chatReady,
      trackSubscribe: () => analyticsTools.ctaClick(TOOL, "subscribe"),
      trackAi: () => analyticsTools.ctaClick(TOOL, "ai"),
      // The analyzer page picks the parsed chat up from shared state.
      onAnalyzed: () => {
        chatReady.value = true;
        if (acted.value) navigateTo(aiPath.value);
      },
      onCtaClick: () => {
        scrollToDropzone();
        analyticsTools.ctaClick(TOOL, "scroll_to_dropzone");
      },
    };
  },
};
</script>

<style lang="scss" scoped>
// A voucher: dashed edge, the price large, the old one struck through.
.deal {
  max-width: 420px;
  margin: 2.5rem auto 0;
  padding: 1.8rem 1.6rem 1.5rem;
  border: 2px dashed rgba(33, 166, 141, 0.7);
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.06);
  text-align: center;
}

.deal__label {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  background: rgba(33, 166, 141, 0.18);
  color: #5fd3bc;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.deal__title {
  margin: 1rem 0 0.3rem;
  font-size: 1.05rem;
  font-weight: 600;
}

.deal__price {
  display: flex;
  align-items: baseline;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.deal__amount {
  font-size: clamp(2.8rem, 8vw, 3.6rem);
  font-weight: 800;
  line-height: 1;
}

.deal__was {
  font-size: 1.3rem;
  opacity: 0.55;
}

.deal__off {
  padding: 0.2rem 0.55rem;
  border-radius: 8px;
  background: #21a68d;
  color: #fff;
  font-weight: 700;
  font-size: 0.95rem;
}

.deal__terms {
  margin: 0.8rem 0 1.3rem;
  font-size: 0.9rem;
  opacity: 0.75;
}

.deal__pdf {
  margin-top: 1.1rem;
  font-size: 0.85rem;
  opacity: 0.7;
}

@media (min-width: 1000px) {
  .deal {
    margin-top: 0;
  }
}

#dropzone-slot {
  margin-top: 2.5rem;
}

.upload__next {
  margin-top: 1.5rem;
  text-align: center;
}

.source {
  margin-top: 1.5rem;
  font-size: 0.85rem;
  opacity: 0.7;
}

.compare-link {
  max-width: 46rem;
  margin: 1.5rem auto 0;
  text-align: left;
  font-weight: 600;

  a {
    color: $c-blue-accent-dark;
    text-decoration: none;
  }
}
</style>
