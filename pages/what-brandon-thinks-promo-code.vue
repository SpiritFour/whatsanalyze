<template>
  <div class="landing-page">
    <LandingHero
      align="left"
      :breadcrumbs="breadcrumbs"
      :title="t('brandonPromo.heroTitle')"
      :subtitle="t('brandonPromo.heroSubtitle', prices)"
      :note="t('brandonPromo.heroNote')"
    >
      <!-- People searching for a code want to see the saving, so the offer
           is drawn as the voucher they came looking for. It is the regular
           first-month price, applied by Checkout: no code to enter. -->
      <div class="deal" data-testid="promo-deal">
        <div class="deal__top">
          <span class="deal__label mono-label">
            <AppIcon name="mdi-ticket-percent-outline" size="16" />
            {{ t("brandonPromo.dealLabel") }}
          </span>
          <p class="deal__title">{{ t("brandonPromo.dealTitle") }}</p>
          <div class="deal__price">
            <span class="deal__amount">{{ prices.intro }}</span>
            <span class="deal__side">
              <s class="deal__was">{{ prices.price }}</s>
              <span class="deal__off">
                {{ t("brandonPromo.dealOff", prices) }}
              </span>
            </span>
          </div>
          <p class="deal__terms">{{ t("brandonPromo.dealTerms", prices) }}</p>
        </div>
        <div class="deal__bottom">
          <LandingButton :to="subscribePath" @click="trackSubscribe">
            {{ t("brandonPromo.dealButton", prices) }}
          </LandingButton>
          <p class="deal__pdf">{{ t("brandonPromo.dealPdf", prices) }}</p>
          <a
            href="#dropzone-slot"
            class="deal__free"
            @click.prevent="onFreeClick"
          >
            {{ t("brandonPromo.heroCta") }}
            <AppIcon name="mdi-arrow-right" size="16" />
          </a>
        </div>
      </div>
    </LandingHero>

    <LandingSection
      theme="light"
      :eyebrow="t('brandonPromo.optionsEyebrow')"
      :title="t('brandonPromo.optionsTitle')"
      :text="t('brandonPromo.optionsText')"
    >
      <LandingCards :items="options" />
      <CompetitorSources
        :lead="sourceLead"
        :site="BRANDON_SITE"
        :pages="['faq', 'referrals']"
      />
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
          <AppIcon name="mdi-arrow-right" size="16" />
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
import CompetitorSources from "~/components/landing/CompetitorSources.vue";
import { BRANDON_CHECKED, BRANDON_SITE } from "~/config/competitors";
import { scrollToDropzone } from "~/composables/useToolPage";

// Each click on this page is told apart from the alternative page's.
const TOOL = "brandon_promo";

export default {
  components: { ToolDropzone, CompetitorSources },
  setup() {
    const { t, locale, localeProperties } = useI18n();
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
        to: "#dropzone-slot",
        linkText: t("brandonPromo.option1Link"),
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

    // The same dated source line as the alternative page.
    const sourceLead = computed(() =>
      t("brandonAlt.sourceLead", {
        date: new Intl.DateTimeFormat(localeProperties.value.language, {
          dateStyle: "long",
          timeZone: "UTC",
        }).format(new Date(`${BRANDON_CHECKED}T00:00:00Z`)),
      }),
    );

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
      sourceLead,
      BRANDON_SITE,
      acted,
      chatReady,
      trackSubscribe: () => analyticsTools.ctaClick(TOOL, "subscribe"),
      trackAi: () => analyticsTools.ctaClick(TOOL, "ai"),
      // The analyzer page picks the parsed chat up from shared state.
      onAnalyzed: () => {
        chatReady.value = true;
        if (acted.value) navigateTo(aiPath.value);
      },
      onFreeClick: () => {
        scrollToDropzone();
        analyticsTools.ctaClick(TOOL, "scroll_to_dropzone");
      },
    };
  },
};
</script>

<style lang="scss" scoped>
// A ticket: the offer on top, a perforated tear line with notches cut
// into both edges, the action below. The notches take the hero's colour.
$deal-cut: 14px;

.deal {
  max-width: 400px;
  margin: 2rem auto 0;
  border: 1px solid rgba(33, 166, 141, 0.45);
  border-radius: 20px;
  background: linear-gradient(160deg, #15302b 0%, #121c1f 70%);
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.4);
  text-align: center;
}

.deal__top {
  padding: 1.6rem 1.5rem 1.3rem;
}

.deal__bottom {
  position: relative;
  padding: 1.4rem 1.5rem 1.3rem;
  border-top: 2px dashed rgba(33, 166, 141, 0.4);

  &::before,
  &::after {
    content: "";
    position: absolute;
    top: -$deal-cut - 1px;
    width: $deal-cut * 2;
    height: $deal-cut * 2;
    border-radius: 50%;
    background: $wa-surface-dark;
    border: 1px solid rgba(33, 166, 141, 0.45);
  }

  &::before {
    left: -$deal-cut - 1px;
    clip-path: inset(0 0 0 50%);
  }

  &::after {
    right: -$deal-cut - 1px;
    clip-path: inset(0 50% 0 0);
  }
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
  margin: 0.9rem 0 0.4rem;
  font-size: 1rem;
  font-weight: 600;
  opacity: 0.9;
}

.deal__price {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.8rem;
}

.deal__amount {
  font-size: clamp(3rem, 9vw, 3.8rem);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.02em;
}

// The old price and the badge stack beside the new one, so the row stays
// one line on a phone.
.deal__side {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.3rem;
}

.deal__was {
  font-size: 1.05rem;
  color: rgba(245, 245, 247, 0.7);
}

.deal__off {
  padding: 0.15rem 0.5rem;
  border-radius: 6px;
  background: #21a68d;
  color: #fff;
  font-weight: 700;
  font-size: 0.9rem;
}

.deal__terms {
  margin: 0.9rem 0 0;
  font-size: 0.88rem;
  opacity: 0.7;
}

.deal__pdf {
  margin: 1rem 0 0;
  font-size: 0.85rem;
  opacity: 0.7;
}

.deal__free {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 0.7rem;
  color: #5fd3bc;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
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
