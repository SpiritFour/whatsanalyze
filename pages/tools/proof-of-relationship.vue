<template>
  <div class="landing-page">
    <ChatHero
      :breadcrumbs="breadcrumbs"
      :title="t('relationshipProof.heroTitle')"
      :subtitle="t('relationshipProof.heroSubtitle')"
      :note="t('relationshipProof.heroNote')"
    >
      <div id="dropzone-slot">
        <ToolDropzone
          tool-type="court"
          @analyzed="courtPdf?.onChatAnalyzed($event)"
          @reset="courtPdf?.reset()"
        />
      </div>
      <template #side>
        <LandingDocMock :caption="t('courtEvidence.exampleBadge')" />
      </template>
    </ChatHero>

    <CourtPdfSection
      ref="courtPdf"
      :title="t('relationshipProof.uploadTitle')"
      checkout-source="proof_of_relationship_pdf"
    />

    <!-- The court page covers the document itself in more depth. -->
    <LandingSection
      theme="white"
      :title="t('relationshipProof.lawyersTitle')"
      :text="t('relationshipProof.lawyersText')"
    >
      <p class="landing-page__guide-link">
        <NuxtLink :to="courtPath">
          {{ t("relationshipProof.lawyersLink") }} →
        </NuxtLink>
      </p>
    </LandingSection>

    <LandingSection
      theme="light"
      :eyebrow="t('relationshipProof.statsEyebrow')"
      :title="t('relationshipProof.statsTitle')"
      :text="t('relationshipProof.statsText')"
    >
      <LandingCards :items="stats" />
    </LandingSection>

    <LandingSection
      theme="dark"
      :eyebrow="t('relationshipProof.casesEyebrow')"
      :title="t('relationshipProof.casesTitle')"
      :text="t('relationshipProof.casesText')"
    >
      <LandingCards :items="useCases" />
    </LandingSection>

    <LandingSection
      theme="white"
      :eyebrow="t('relationshipProof.privacyEyebrow')"
      :title="t('relationshipProof.privacyTitle')"
      :text="t('relationshipProof.privacyText')"
    />

    <LandingSection theme="light" :title="t('relationshipProof.stepsTitle')">
      <LandingSteps :steps="steps" />
      <p class="landing-page__guide-link">
        <NuxtLink :to="exportGuidePath">
          {{ t("relationshipProof.stepsGuideLink") }} →
        </NuxtLink>
      </p>
    </LandingSection>

    <LandingSection theme="white" :title="t('relationshipProof.faqTitle')">
      <LandingFaq :items="faq" />
    </LandingSection>

    <LandingCta
      :title="t('relationshipProof.ctaTitle')"
      :cta-text="t('relationshipProof.ctaButton')"
      cta-to="#dropzone-slot"
      :note="t('relationshipProof.ctaNote')"
      :disclaimer="t('relationshipProof.disclaimer')"
      @click="trackBottomCta"
    />
  </div>
</template>

<script>
import { ONE_TIME_PRICE, formatPrice } from "~/utils/pricing";
import { analyticsTools } from "~/composables/useAnalytics";
import ChatHero from "~/components/landing/ChatHero.vue";
import CourtPdfSection from "~/components/tools/CourtPdfSection.vue";
import ToolDropzone from "~/components/tools/ToolDropzone.vue";

export default {
  components: { ChatHero, CourtPdfSection, ToolDropzone },
  setup() {
    const { t, locale } = useI18n();
    const localePath = useLocalePath();

    function trackBottomCta() {
      scrollToDropzone();
      analyticsTools.ctaClick("proof_of_relationship", "scroll_to_dropzone");
    }
    useSeoMeta({
      title: () => t("relationshipProof.seoTitle"),
      description: () => t("relationshipProof.seoDescription"),
      ogTitle: () => t("relationshipProof.seoTitle"),
      ogDescription: () => t("relationshipProof.seoDescription"),
    });

    // The cost question closes both PDF pages, quoting the real one-time
    // price rather than "a one-time purchase" — /tools/proof-of-relationship
    // had no cost question at all, so a visa applicant could not find out
    // that the download is paid.
    const faq = computed(() => [
      ...[1, 2, 3, 4, 5].map((i) => ({
        q: t(`relationshipProof.faq${i}Q`),
        a: t(`relationshipProof.faq${i}A`),
      })),
      {
        q: t("relationshipProof.faqCostQ"),
        a: t("relationshipProof.faqCostA", {
          price: formatPrice(ONE_TIME_PRICE, locale.value),
        }),
      },
    ]);

    useToolSchema({ faqItems: faq });

    const stats = computed(() =>
      [1, 2, 3, 4].map((i) => ({
        icon: [
          "mdi-chart-timeline-variant",
          "mdi-calendar-range",
          "mdi-account-multiple-outline",
          "mdi-message-text-outline",
        ][i - 1],
        title: t(`relationshipProof.stat${i}Title`),
        text: t(`relationshipProof.stat${i}Text`),
      })),
    );

    const useCases = computed(() =>
      [1, 2, 3, 4].map((i) => ({
        icon: [
          "mdi-ring",
          "mdi-home-heart",
          "mdi-passport",
          "mdi-certificate-outline",
        ][i - 1],
        title: t(`relationshipProof.case${i}Title`),
        text: t(`relationshipProof.case${i}Text`),
        to: i === 4 ? localePath("/tools/court-evidence") : undefined,
        linkText: i === 4 ? t("relationshipProof.caseLinkText") : undefined,
      })),
    );

    const steps = computed(() =>
      [1, 2, 3].map((i) => ({
        title: t(`relationshipProof.step${i}Title`),
        text: t(`relationshipProof.step${i}Text`),
      })),
    );
    // The last crumb is the tool's name from the shared catalogue
    // (composables/useSiteNav.ts), the same string the /tools index, the footer
    // and the header use. Each page used to name itself differently here.
    const breadcrumbs = useToolBreadcrumbs("toolsHub.toolRelationshipTitle");

    return {
      t,
      breadcrumbs,
      courtPath: computed(() => localePath("/tools/court-evidence")),
      exportGuidePath: computed(() =>
        localePath("how-to-export-your-whatsapp-chat"),
      ),
      stats,
      useCases,
      steps,
      faq,
      courtPdf: ref(null),
      trackBottomCta,
    };
  },
};
</script>

<style lang="scss" scoped>
.landing-page__guide-link {
  margin-top: 2rem;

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
