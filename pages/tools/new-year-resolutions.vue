<template>
  <div class="landing-page">
    <!-- A deep dive for the end of the year: the upload in the hero, then the
         AI page with the New Year's question already picked
         (utils/ai/questions.js, SEASONAL_QUESTIONS). -->
    <ChatHero
      privacy="ai"
      :breadcrumbs="breadcrumbs"
      :title="t('situationNewYear.heroTitle', { year: comingYear })"
      :subtitle="t('situationNewYear.heroSubtitle')"
      :note="t('situationNewYear.heroNote')"
    >
      <div
        id="dropzone-slot"
        @change.capture="acted = true"
        @drop.capture="acted = true"
        @click.capture="acted = true"
      >
        <ToolDropzone
          tool-type="ai"
          title="uploadFlow.titles.newYear"
          @analyzed="onAnalyzed"
        />
      </div>
      <div v-if="chatReady" class="upload__next">
        <LandingButton :to="aiPath" @click="trackContinue">
          {{ t("situationNewYear.continueButton") }}
        </LandingButton>
      </div>
      <ClientOnly>
        <LibraryOffer
          class="upload__offer"
          to="/tools/ai-chat-analyzer"
          :query="{ ask: 'newyear' }"
          source="landing_new_year"
        />
      </ClientOnly>
      <p class="upload__guide">
        <NuxtLink :to="exportGuidePath">
          {{ t("situationNewYear.exportGuide") }} →
        </NuxtLink>
      </p>
    </ChatHero>

    <!-- What the AI looks for in the chat, and the question each one leaves
         for the reader to think about. Each check is something a chat
         export really shows. -->
    <LandingSection
      theme="white"
      :eyebrow="t('situationNewYear.checksEyebrow')"
      :title="t('situationNewYear.checksTitle')"
      :text="t('situationNewYear.checksText')"
    >
      <ol class="checks">
        <li v-for="check in checks" :key="check.title" class="check">
          <AppIcon :name="check.icon" size="28" class="check__icon" />
          <h3 class="check__title">{{ check.title }}</h3>
          <p class="check__text">{{ check.text }}</p>
          <p class="check__ask">
            <span class="check__label mono-label">
              {{ t("situationNewYear.asksYou") }}
            </span>
            {{ check.ask }}
          </p>
        </li>
      </ol>
    </LandingSection>

    <LandingSection
      theme="light"
      :eyebrow="t('situationNewYear.exampleEyebrow')"
      :title="t('situationNewYear.exampleTitle')"
      :text="t('situationNewYear.exampleText')"
    >
      <figure class="example">
        <AiReport :report="exampleReport" />
        <figcaption class="example__caption mono-label">
          {{ t("situationNewYear.exampleBadge") }}
        </figcaption>
      </figure>
    </LandingSection>

    <LandingSection
      theme="dark"
      :eyebrow="t('situationSameFight.privacyEyebrow')"
      :title="t('situationSameFight.privacyTitle')"
      :text="t('situationSameFight.privacyText')"
    >
      <LandingCards :items="pillars" />
    </LandingSection>

    <LandingSection theme="white" :title="t('situationNewYear.faqTitle')">
      <LandingFaq :items="faq" />
    </LandingSection>

    <LandingCta
      :title="t('situationNewYear.ctaTitle')"
      :cta-text="t('situationNewYear.ctaButton')"
      cta-to="#dropzone-slot"
      :note="t('situationNewYear.ctaNote')"
      @click="onCtaClick"
    />
  </div>
</template>

<script>
import { SUBSCRIPTION_PRICE, formatPrice } from "~/utils/pricing";
import { analyticsTools } from "~/composables/useAnalytics";
import AiReport from "~/components/ai/AiReport.vue";
import ChatHero from "~/components/landing/ChatHero.vue";
import ToolDropzone from "~/components/tools/ToolDropzone.vue";
import { scrollToDropzone } from "~/composables/useToolPage";

const SOURCE = "landing_new_year";

/**
 * What the AI checks, in the order the prompt names them
 * (toolsAi.prompt_newyear), each with the question it leaves the reader.
 * Grounded in relationship research and year-end review practice: answering
 * a reach-out ("turning toward" a bid, Gottman), meeting good news warmly
 * (active-constructive responding, Gable & Reis), who starts, plans that
 * never happened, recurring friction, thanks and support, best moments.
 */
const CHECKS = [
  "mdi-message-reply-text-outline",
  "mdi-party-popper",
  "mdi-message-arrow-right-outline",
  "mdi-calendar-check",
  "mdi-repeat",
  "mdi-heart-outline",
  "mdi-star-shooting-outline",
];

export default {
  components: { AiReport, ChatHero, ToolDropzone },
  setup() {
    const { t, locale } = useI18n();
    const localePath = useLocalePath();
    /** The year the resolutions are for: next year until it has begun. */
    const comingYear = useState("new-year-coming-year", () => {
      const now = new Date();
      return now.getMonth() === 0 ? now.getFullYear() : now.getFullYear() + 1;
    });

    useSeoMeta({
      title: () => t("situationNewYear.seoTitle", { year: comingYear.value }),
      description: () => t("situationNewYear.seoDescription"),
      ogTitle: () => t("situationNewYear.ogTitle", { year: comingYear.value }),
      ogDescription: () => t("situationNewYear.ogDescription"),
      ogType: "website",
      ogUrl: () =>
        `https://whatsanalyze.com${localePath("/tools/new-year-resolutions")}`,
    });

    const checks = computed(() =>
      CHECKS.map((icon, i) => ({
        icon,
        title: t(`situationNewYear.check${i + 1}Title`),
        text: t(`situationNewYear.check${i + 1}Text`),
        ask: t(`situationNewYear.check${i + 1}Ask`),
      })),
    );

    // The real report component with made-up insights, asked the very
    // question the page hands over, in the AI page's own words.
    const exampleReport = computed(() => ({
      kind: "ai",
      version: 1,
      question: t("toolsAi.ask_newyear"),
      ranOn: "cloud",
      coverage: null,
      insights: {
        answer: t("situationNewYear.exampleAnswer"),
        vibe: t("situationNewYear.exampleVibe"),
        summary: t("situationNewYear.exampleSummary"),
        people: [],
        dynamics: [],
        // Mia's, Sam's, then two together (AiAnswer groups them).
        resolutions: ["Mia", "Sam", "together", "together"].map((who, i) => ({
          who,
          title: t(`situationNewYear.exampleResolution${i + 1}Title`),
          description: t(`situationNewYear.exampleResolution${i + 1}Text`),
        })),
        topics: [],
        highlights: [],
      },
    }));

    const pillars = computed(() =>
      ["mdi-cellphone-lock", "mdi-chart-box-outline", "mdi-incognito"].map(
        (icon, i) => ({
          icon,
          // Kept on this device, as everywhere; then this page's own two:
          // no on-device reading and no free preview for this question.
          title: t(
            `${i ? "situationNewYear" : "situationSameFight"}.privacy${i + 1}Title`,
          ),
          text: t(
            `${i ? "situationNewYear" : "situationSameFight"}.privacy${i + 1}Text`,
          ),
        }),
      ),
    );

    const faq = computed(() =>
      [1, 2, 3, 4, 5].map((i) => ({
        q: t(`situationNewYear.faq${i}Q`),
        a: t(`situationNewYear.faq${i}A`, {
          price: formatPrice(SUBSCRIPTION_PRICE, locale.value),
        }),
      })),
    );

    useToolSchema({ faqItems: faq });

    const aiPath = computed(() =>
      localePath({
        path: "/tools/ai-chat-analyzer",
        query: { ask: "newyear" },
      }),
    );
    const acted = ref(false);
    const chatReady = ref(false);

    return {
      t,
      comingYear,
      breadcrumbs: useToolBreadcrumbs("situationNewYear.navLabel"),
      exportGuidePath: computed(() =>
        localePath("how-to-export-your-whatsapp-chat"),
      ),
      aiPath,
      acted,
      chatReady,
      // The AI page picks the parsed chat up from shared state, with the
      // New Year's question already picked.
      onAnalyzed: () => {
        chatReady.value = true;
        if (acted.value) navigateTo(aiPath.value);
      },
      trackContinue: () => analyticsTools.ctaClick(SOURCE, "ai"),
      onCtaClick: () => {
        scrollToDropzone();
        analyticsTools.ctaClick(SOURCE, "scroll_to_dropzone");
      },
      checks,
      exampleReport,
      pillars,
      faq,
    };
  },
};
</script>

<style lang="scss" scoped>
.upload__next {
  margin-top: 1.5rem;
  text-align: center;
}

.upload__offer {
  margin-top: 1.2rem;
  text-align: center;
}

.upload__guide {
  margin-top: 1.2rem;
  text-align: center;
  font-size: 0.95rem;

  a {
    color: $c-blue-accent-light;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}

// Seven checks: as many across as fit, never a card squeezed narrow.
.checks {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
  gap: 1.2rem;
  max-width: 1100px;
  margin: clamp(2rem, 5vw, 3rem) auto 0;
  padding: 0;
  list-style: none;
  text-align: left;
}

.check {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.4rem;
  border-radius: 18px;
  background: #fff;
  box-shadow: 0 4px 22px rgba(0, 0, 0, 0.05);
}

.check__icon {
  color: #21a68d;
}

.check__title {
  margin: 0.2rem 0 0;
  font-size: 1.1rem;
}

.check__text {
  margin: 0;
  color: rgba(29, 29, 31, 0.72);
  line-height: 1.5;
}

.check__ask {
  margin: auto 0 0;
  padding-top: 0.8rem;
  border-top: 1px solid rgba(33, 166, 141, 0.2);
  font-style: italic;
  line-height: 1.45;
  color: #1d1d1f;
}

.check__label {
  display: block;
  margin-bottom: 0.25rem;
  font-style: normal;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #157a67;
}

.example {
  max-width: 720px;
  margin: clamp(2.2rem, 5vw, 3.6rem) auto 0;
  text-align: left;

  :deep(.report-disclaimer) {
    display: none;
  }
}

.example__caption {
  margin-top: 1.4rem;
  text-align: center;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(29, 29, 31, 0.55);
}
</style>
