<template>
  <div class="landing-page">
    <LandingHero
      :eyebrow="t('toolsHub.heroEyebrow')"
      :title="t('toolsHub.heroTitle')"
      :subtitle="t('toolsHub.heroSubtitle')"
    >
      <div class="tools-directory">
        <ToolRow
          :title="t('toolsHub.situationsGroupTitle')"
          icon="mdi-chat-processing-outline"
          color="#fb923c"
          :tools="situationTools"
        />
        <ToolRow
          :title="t('toolsHub.analyticsGroupTitle')"
          icon="mdi-chart-box-outline"
          color="#21a68d"
          :tools="analyticsTools"
        />
        <ToolRow
          :title="t('toolsHub.courtGroupTitle')"
          icon="mdi-shield-check-outline"
          color="#818cf8"
          :tools="courtTools"
          court
        />
      </div>
    </LandingHero>

    <!-- Section 2: Why Client-Side Tools? (Pillars) -->
    <LandingSection
      theme="white"
      :eyebrow="t('toolsHub.sectionPillarsEyebrow')"
      :title="t('toolsHub.sectionPillarsTitle')"
      :text="t('toolsHub.sectionPillarsText')"
    >
      <LandingCards :items="pillars" />
    </LandingSection>

    <!-- Section 3: 3 Steps to Use -->
    <LandingSection
      theme="light"
      :eyebrow="t('toolsHub.sectionStepsEyebrow')"
      :title="t('toolsHub.sectionStepsTitle')"
    >
      <LandingSteps :steps="steps" />
      <p class="landing-page__guide-link">
        <NuxtLink :to="localePath('how-to-export-your-whatsapp-chat')">
          {{ t("toolsHub.guideLink") }} →
        </NuxtLink>
      </p>
    </LandingSection>

    <!-- Section 4: Bottom CTA -->
    <LandingCta
      :title="t('toolsHub.ctaTitle')"
      :cta-text="t('toolsHub.ctaButton')"
      :cta-to="localePath('/')"
      :note="t('toolsHub.ctaNote')"
      :disclaimer="t('toolsHub.disclaimer')"
      @click="trackBottomCta"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import ToolRow from "~/components/tools/ToolRow.vue";
import { analyticsTools as tracker } from "~/composables/useAnalytics";

const { t } = useI18n();
const localePath = useLocalePath();

function trackBottomCta() {
  tracker.ctaClick("tools_hub", "full_analyzer");
}
// SEO Metadata
useSeoMeta({
  title: () => t("toolsHub.seoTitle"),
  description: () => t("toolsHub.seoDescription"),
  ogTitle: () => t("toolsHub.ogTitle"),
  ogDescription: () => t("toolsHub.ogDescription"),
  ogType: "website",
  ogUrl: "https://whatsanalyze.com/tools",
});

// JSON-LD ItemList Schema
useHead(() => ({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: t("toolsHub.seoTitle"),
        description: t("toolsHub.seoDescription"),
        url: "https://whatsanalyze.com/tools",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: [
            {
              "@type": "SoftwareApplication",
              position: 1,
              name: t("toolsHub.toolInactivityTitle"),
              url: "https://whatsanalyze.com/tools/inactivity",
              applicationCategory: "UtilitiesApplication",
            },
            {
              "@type": "SoftwareApplication",
              position: 2,
              name: t("toolsHub.toolCourtTitle"),
              url: "https://whatsanalyze.com/tools/court-evidence",
              applicationCategory: "UtilitiesApplication",
            },
            {
              "@type": "SoftwareApplication",
              position: 3,
              name: t("toolsHub.toolRelationshipTitle"),
              url: "https://whatsanalyze.com/tools/proof-of-relationship",
              applicationCategory: "UtilitiesApplication",
            },
            {
              "@type": "SoftwareApplication",
              position: 4,
              name: t("toolsHub.toolCounterTitle"),
              url: "https://whatsanalyze.com/tools/message-counter",
              applicationCategory: "UtilitiesApplication",
            },
            {
              "@type": "SoftwareApplication",
              position: 5,
              name: t("toolsHub.toolVocabularyTitle"),
              url: "https://whatsanalyze.com/tools/word-counter",
              applicationCategory: "UtilitiesApplication",
            },
            {
              "@type": "SoftwareApplication",
              position: 6,
              name: t("toolsHub.toolHeatmapTitle"),
              url: "https://whatsanalyze.com/tools/chat-heatmap",
              applicationCategory: "UtilitiesApplication",
            },
            {
              "@type": "SoftwareApplication",
              position: 7,
              name: t("toolsHub.toolPdfTitle"),
              url: "https://whatsanalyze.com/tools/whatsapp-to-pdf",
              applicationCategory: "UtilitiesApplication",
            },
            {
              "@type": "SoftwareApplication",
              position: 8,
              name: t("toolsHub.toolViewerTitle"),
              url: "https://whatsanalyze.com/tools/chat-viewer",
              applicationCategory: "UtilitiesApplication",
            },
          ],
        },
      }),
    },
  ],
}));

// Same catalogue as the header dropdown and the footer.
const { situationTools, analyticsTools, courtTools } = useToolsNav();

const pillars = computed(() => [
  {
    icon: "mdi-cellphone-lock",
    title: t("toolsHub.pillar1Title"),
    text: t("toolsHub.pillar1Text"),
  },
  {
    icon: "mdi-lightning-bolt-outline",
    title: t("toolsHub.pillar2Title"),
    text: t("toolsHub.pillar2Text"),
  },
  {
    icon: "mdi-lock-open-outline",
    title: t("toolsHub.pillar3Title"),
    text: t("toolsHub.pillar3Text"),
  },
]);

const steps = computed(() => [
  {
    title: t("toolsHub.step1Title"),
    text: t("toolsHub.step1Text"),
  },
  {
    title: t("toolsHub.step2Title"),
    text: t("toolsHub.step2Text"),
  },
  {
    title: t("toolsHub.step3Title"),
    text: t("toolsHub.step3Text"),
  },
]);
</script>
<style lang="scss" scoped>
:deep(.landing-hero) {
  padding: clamp(1.8rem, 4vw, 2.8rem) 1.5rem clamp(2rem, 4vw, 3rem);
}
:deep(.landing-hero__inner) {
  max-width: 1180px;
}
:deep(.landing-hero__eyebrow) {
  font-size: 0.85rem;
  margin-bottom: 0.6rem;
  letter-spacing: 0.06em;
}
:deep(.landing-hero__title) {
  font-size: clamp(1.8rem, 3.6vw, 2.75rem);
  line-height: 1.15;
  max-width: 26ch;
}
:deep(.landing-hero__subtitle) {
  font-size: clamp(0.95rem, 1.4vw, 1.1rem);
  line-height: 1.45;
  margin: 0.65rem auto 0;
  max-width: 42rem;
}
:deep(.landing-hero__visual) {
  margin-top: clamp(1.4rem, 2.5vw, 2rem);
}

.tools-directory {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  width: 100%;
}

@media (max-width: 700px) {
  :deep(.landing-hero) {
    padding-block: 1rem 1.5rem;
  }
  :deep(.landing-hero__eyebrow) {
    margin-bottom: 0.3rem;
  }
  :deep(.landing-hero__subtitle) {
    margin-top: 0.4rem;
  }
  :deep(.landing-hero__visual) {
    margin-top: 1rem;
  }
  .tools-directory {
    gap: 1.25rem;
  }
}

.landing-page__guide-link {
  margin-top: 2rem;
  text-align: center;

  a {
    color: $c-blue-accent-dark;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
