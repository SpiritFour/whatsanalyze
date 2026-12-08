<template>
  <div class="landing-page">
    <LandingHero
      align="left"
      :breadcrumbs="breadcrumbs"
      :title="t('brandonAlt.heroTitle')"
      :subtitle="t('brandonAlt.heroSubtitle')"
      :cta-text="t('brandonAlt.heroCta')"
      cta-to="#dropzone-slot"
      :note="t('brandonAlt.heroNote')"
      @click="onCtaClick"
    >
      <!-- What the AI gives you, shown with the real report cards rather than
           described: the competitor pages all lead with a picture of theirs. -->
      <figure class="preview">
        <div class="preview__back">
          <LandingStatsMock
            :days-label="t('days')"
            :messages-label="t('messages')"
            :people-label="t('people')"
            :example-label="t('exampleDataLabel')"
          />
        </div>
        <div class="preview__front">
          <AiReport :report="exampleReport" />
        </div>
        <figcaption class="preview__caption mono-label">
          {{ t("brandonAlt.exampleBadge") }}
        </figcaption>
      </figure>
    </LandingHero>

    <!-- Upload right here rather than on the next page. A chat restored from
         earlier in this visit only offers the button, so coming back to this
         page does not bounce anyone straight to the analyzer. -->
    <LandingSection theme="white" :title="t('brandonAlt.ctaTitle')">
      <div
        id="dropzone-slot"
        @change.capture="acted = true"
        @drop.capture="acted = true"
        @click.capture="acted = true"
      >
        <ToolDropzone tool-type="ai" @analyzed="onAnalyzed" />
      </div>
      <div v-if="chatReady" class="upload__next">
        <LandingButton :to="aiPath" @click="trackCta">
          {{ t("brandonAlt.ctaButton") }}
        </LandingButton>
      </div>
    </LandingSection>

    <LandingSection
      theme="light"
      :eyebrow="t('brandonAlt.compareEyebrow')"
      :title="t('brandonAlt.compareTitle')"
      :text="t('brandonAlt.compareText')"
    >
      <div class="compare">
        <table class="compare__table">
          <thead>
            <tr>
              <th scope="col"></th>
              <th scope="col">WhatsAnalyze</th>
              <th scope="col">What Brandon Thinks</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td>
                <v-icon size="18" class="compare__mark">
                  mdi-check-circle-outline
                </v-icon>
                {{ row.us }}
              </td>
              <td>
                <v-icon size="18" class="compare__mark">mdi-close</v-icon>
                {{ row.them }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <CompetitorSources
        :lead="sourceLead"
        :site="COMPETITOR_SITE"
        :pages="['faq', 'membership', 'privacy', 'terms']"
      />
    </LandingSection>

    <!-- What people bring here besides the brand name (Search Console, since
         the page went live on 2026-10-15): whether it is safe (about 8.5k
         impressions), whether it is free (5k), Ask Brandon (3.9k), codes
         (2.7k) and the price. Each answer is what What Brandon Thinks says
         on its own pages, linked under it, next to what we say about us. -->
    <LandingSection
      id="safe"
      theme="white"
      :eyebrow="t('brandonAlt.safeEyebrow')"
      :title="t('brandonAlt.safeTitle')"
      :text="t('brandonAlt.safeText')"
    >
      <div class="sides">
        <div v-for="side in safeSides" :key="side.title" class="side">
          <h3 class="side__title">{{ side.title }}</h3>
          <ul class="side__list">
            <li v-for="line in side.lines" :key="line">{{ line }}</li>
          </ul>
        </div>
      </div>
      <CompetitorSources
        :lead="sourceLead"
        :site="COMPETITOR_SITE"
        :pages="['privacy', 'faq']"
      />
    </LandingSection>

    <LandingSection
      id="price"
      theme="light"
      :eyebrow="t('brandonAlt.priceEyebrow')"
      :title="t('brandonAlt.priceTitle')"
    >
      <LandingCards :items="priceCards" />
      <CompetitorSources
        :lead="sourceLead"
        :site="COMPETITOR_SITE"
        :pages="['faq', 'membership', 'ultimate', 'referrals', 'terms']"
      />
    </LandingSection>

    <LandingSection
      id="ask-brandon"
      theme="white"
      :eyebrow="t('brandonAlt.coachEyebrow')"
      :title="t('brandonAlt.coachTitle')"
      :text="t('brandonAlt.coachText')"
    >
      <div class="sides">
        <div v-for="side in coachSides" :key="side.title" class="side">
          <h3 class="side__title">{{ side.title }}</h3>
          <ul class="side__list">
            <li v-for="line in side.lines" :key="line">{{ line }}</li>
          </ul>
        </div>
      </div>
      <CompetitorSources
        :lead="sourceLead"
        :site="COMPETITOR_SITE"
        :pages="['membership', 'faq']"
      />
    </LandingSection>

    <LandingSection
      theme="dark"
      :eyebrow="t('brandonAlt.privacyEyebrow')"
      :title="t('brandonAlt.privacyTitle')"
      :text="t('brandonAlt.privacyText')"
    >
      <LandingCards :items="pillars" />
    </LandingSection>

    <LandingSection theme="white" :title="t('brandonAlt.faqTitle')">
      <LandingFaq :items="faq" />
    </LandingSection>

    <LandingCta
      :title="t('brandonAlt.ctaTitle')"
      :cta-text="t('brandonAlt.ctaButton')"
      cta-to="#dropzone-slot"
      :note="t('brandonAlt.ctaNote')"
      :disclaimer="t('brandonAlt.disclaimer')"
      @click="onCtaClick"
    />
  </div>
</template>

<script>
import { SUBSCRIPTION_PRICE, formatPrice } from "~/utils/pricing";
import { analyticsTools } from "~/composables/useAnalytics";
import AiReport from "~/components/ai/AiReport.vue";
import ToolDropzone from "~/components/tools/ToolDropzone.vue";
import { scrollToDropzone } from "~/composables/useToolPage";
import CompetitorSources from "~/components/landing/CompetitorSources.vue";

const COMPETITOR_SITE = "whatbrandonthinks.com";
// The day the claims about What Brandon Thinks were last read on its own
// pages (privacy policy updated 2026-12-05, terms 2026-11-11). Only move it
// after reading them again.
const COMPETITOR_CHECKED = "2026-12-08";

export default {
  components: { AiReport, ToolDropzone, CompetitorSources },
  setup() {
    const { t, locale, localeProperties } = useI18n();
    const localePath = useLocalePath();

    useSeoMeta({
      title: () => t("brandonAlt.seoTitle"),
      description: () => t("brandonAlt.seoDescription"),
      ogTitle: () => t("brandonAlt.seoTitle"),
      ogDescription: () => t("brandonAlt.seoDescription"),
    });

    const rows = computed(() =>
      [1, 2, 3, 4, 5, 6].map((i) => ({
        label: t(`brandonAlt.row${i}Label`),
        us: t(`brandonAlt.row${i}Us`, {
          price: formatPrice(SUBSCRIPTION_PRICE, locale.value),
        }),
        them: t(`brandonAlt.row${i}Them`),
      })),
    );

    const exampleReport = computed(() => ({
      kind: "ai",
      version: 1,
      question: t("brandonAlt.exampleQuestion"),
      ranOn: "local",
      coverage: null,
      insights: {
        answer: t("brandonAlt.exampleAnswer"),
        vibe: t("brandonAlt.exampleVibe"),
        summary: t("brandonAlt.exampleSummary"),
        people: [],
        dynamics: [],
        topics: [],
        highlights: [],
      },
    }));

    const pillars = computed(() =>
      [1, 2, 3].map((i) => ({
        icon: ["mdi-cellphone-lock", "mdi-incognito", "mdi-delete-clock"][
          i - 1
        ],
        title: t(`brandonAlt.pillar${i}Title`),
        text: t(`brandonAlt.pillar${i}Text`),
      })),
    );

    const faq = computed(() =>
      [1, 2, 3, 4].map((i) => ({
        q: t(`brandonAlt.faq${i}Q`),
        a: t(`brandonAlt.faq${i}A`, {
          price: formatPrice(SUBSCRIPTION_PRICE, locale.value),
        }),
      })),
    );

    useToolSchema({ faqItems: faq });

    const price = computed(() => formatPrice(SUBSCRIPTION_PRICE, locale.value));
    const sourceLead = computed(() =>
      t("brandonAlt.sourceLead", {
        // UTC on both ends, or a reader west of Greenwich is told the day
        // before.
        date: new Intl.DateTimeFormat(localeProperties.value.language, {
          dateStyle: "long",
          timeZone: "UTC",
        }).format(new Date(`${COMPETITOR_CHECKED}T00:00:00Z`)),
      }),
    );
    const lines = (prefix, count) =>
      Array.from({ length: count }, (_, i) =>
        t(`brandonAlt.${prefix}${i + 1}`),
      );
    const safeSides = computed(() => [
      { title: t("brandonAlt.safeThemTitle"), lines: lines("safeThem", 6) },
      { title: t("brandonAlt.safeUsTitle"), lines: lines("safeUs", 4) },
    ]);
    const coachSides = computed(() => [
      { title: t("brandonAlt.coachThemTitle"), lines: lines("coachThem", 3) },
      { title: t("brandonAlt.coachUsTitle"), lines: lines("coachUs", 3) },
    ]);
    const priceCards = computed(() =>
      [1, 2, 3].map((i) => ({
        icon: [
          "mdi-tag-outline",
          "mdi-gift-outline",
          "mdi-ticket-percent-outline",
        ][i - 1],
        title: t(`brandonAlt.priceCard${i}Title`),
        text: t(`brandonAlt.priceCard${i}Text`, { price: price.value }),
      })),
    );

    const aiPath = computed(() => localePath("/tools/ai-chat-analyzer"));
    const trackCta = () =>
      analyticsTools.ctaClick("brandon_alternative", "other");
    const acted = ref(false);
    const chatReady = ref(false);

    return {
      t,
      breadcrumbs: computed(() => [
        { label: "WhatsAnalyze", to: localePath("/") },
        { label: t("brandonAlt.navLabel") },
      ]),
      aiPath,
      acted,
      chatReady,
      // The analyzer page picks the parsed chat up from shared state.
      onAnalyzed: () => {
        chatReady.value = true;
        if (acted.value) navigateTo(aiPath.value);
      },
      onCtaClick: () => {
        scrollToDropzone();
        analyticsTools.ctaClick("brandon_alternative", "scroll_to_dropzone");
      },
      rows,
      COMPETITOR_SITE,
      sourceLead,
      safeSides,
      coachSides,
      priceCards,
      exampleReport,
      pillars,
      faq,
      trackCta,
    };
  },
};
</script>

<style lang="scss" scoped>
.preview {
  position: relative;
  max-width: 560px;
  margin: 2.5rem auto 0;
  padding-bottom: 2rem;
}

.preview__back {
  transform: rotate(2deg);
}

.preview__front {
  position: relative;
  width: 88%;
  margin-top: -5rem;
  transform: rotate(-1.5deg);

  :deep(.report-card) {
    box-shadow: 0 24px 50px rgba(0, 0, 0, 0.45);
  }

  // The example needs no "this is AI, double-check it" note; the caption
  // already says it is made up.
  :deep(.report-disclaimer) {
    display: none;
  }
}

.preview__caption {
  margin-top: 1.4rem;
  text-align: center;
  font-size: 0.72rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: rgba(245, 245, 247, 0.5);
}

@media (min-width: 1000px) {
  .preview {
    margin-top: 0;
  }

  .preview__front {
    margin-left: -1rem;
  }
}

.compare {
  overflow-x: auto;
  margin-top: 2rem;
}

.compare__table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;

  th,
  td {
    padding: 0.85rem 0.6rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);
    vertical-align: top;
  }

  thead th {
    font-weight: 700;
  }

  tbody th {
    font-weight: 600;
  }

  // Our column reads as one highlighted card running down the table.
  thead th:nth-child(2),
  td:nth-child(2) {
    background: rgba(33, 166, 141, 0.08);
    color: $c-blue-accent-dark;
    font-weight: 600;
    padding-inline: 1rem;
  }

  thead th:nth-child(2) {
    border-radius: 14px 14px 0 0;
    color: $c-blue-accent-dark;
  }

  tbody tr:last-child td:nth-child(2) {
    border-radius: 0 0 14px 14px;
  }

  td:nth-child(3) {
    color: rgba(29, 29, 31, 0.6);
  }
}

.compare__mark {
  margin: -0.15em 0.35rem 0 0;
  opacity: 0.85;
}

#dropzone-slot {
  margin-top: 2.5rem;
}

.upload__next {
  margin-top: 1.5rem;
  text-align: center;
}

// Two columns side by side: what What Brandon Thinks says, what we do.
.sides {
  display: grid;
  gap: 1.25rem;
  margin-top: 2rem;
  text-align: left;

  @media (min-width: 800px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.side {
  padding: 1.4rem 1.5rem;
  border-radius: 14px;
  background: rgba(0, 0, 0, 0.03);

  // Ours, as in the table above.
  &:nth-child(2) {
    background: rgba(33, 166, 141, 0.08);
  }
}

.side__title {
  margin-bottom: 0.75rem;
  font-size: 1.15rem;
  font-weight: 700;
}

.side__list {
  margin: 0;
  padding-left: 1.2rem;

  li + li {
    margin-top: 0.55rem;
  }
}
</style>
