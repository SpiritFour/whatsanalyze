<template>
  <div class="landing-page">
    <ChatHero
      :breadcrumbs="breadcrumbs"
      :title="t('courtEvidence.heroTitle')"
      :subtitle="t('courtEvidence.heroSubtitle')"
      :note="t('courtEvidence.heroNote')"
    >
      <div id="dropzone-slot">
        <ToolDropzone
          tool-type="court"
          @analyzed="courtPdf?.onChatAnalyzed($event)"
          @reset="courtPdf?.reset()"
        />
      </div>
      <template #side>
        <!-- One file per language: the captions are part of the picture, the
             voice is English in all of them. -->
        <figure ref="videoFigure" class="court-video">
          <video
            :key="locale"
            controls
            playsinline
            preload="none"
            width="720"
            height="1280"
            :poster="`/video/court-evidence-${locale}.webp`"
            :src="`/video/court-evidence-${locale}.mp4`"
            :aria-label="t('courtEvidence.videoLabel')"
            @play.once="trackVideo('play')"
            @ended.once="trackVideo('end')"
          ></video>
          <figcaption>{{ t("courtEvidence.videoNote") }}</figcaption>
        </figure>
      </template>
    </ChatHero>

    <CourtPdfSection
      ref="courtPdf"
      :title="t('courtEvidence.uploadTitle')"
      checkout-source="court_evidence_pdf"
    />

    <LandingSection theme="white">
      <ul class="court-features">
        <li v-for="i in 5" :key="i">
          <AppIcon name="mdi-check-circle-outline" size="20" />
          {{ t(`courtEvidence.heroFeature${i}`) }}
        </li>
      </ul>
      <div class="court-sample">
        <LandingDocMock wide :caption="t('courtEvidence.exampleBadge')" />
      </div>
      <LandingCards :items="pillars" />
    </LandingSection>

    <LandingSection
      theme="light"
      :eyebrow="t('courtEvidence.docEyebrow')"
      :title="t('courtEvidence.docTitle')"
      :text="t('courtEvidence.docText')"
    >
      <LandingCards :items="docFeatures" />
    </LandingSection>

    <LandingSection
      theme="white"
      :title="t('voicePage.pdfLink')"
      :text="t('voicePage.courtNote')"
    >
      <p class="landing-page__guide-link">
        <NuxtLink :to="transcriptionPath">
          {{ t("voicePage.pdfLink") }} →
        </NuxtLink>
      </p>
    </LandingSection>

    <LandingSection
      theme="dark"
      :eyebrow="t('courtEvidence.casesEyebrow')"
      :title="t('courtEvidence.casesTitle')"
      :text="t('courtEvidence.casesText')"
    >
      <LandingCards :items="useCases" />
    </LandingSection>

    <LandingSection
      theme="white"
      :eyebrow="t('courtEvidence.privacyEyebrow')"
      :title="t('courtEvidence.privacyTitle')"
      :text="t('courtEvidence.privacyText')"
    />

    <LandingSection theme="light" :title="t('courtEvidence.stepsTitle')">
      <LandingSteps :steps="steps" />
      <p class="landing-page__guide-link">
        <NuxtLink :to="exportGuidePath">
          {{ t("courtEvidence.stepsGuideLink") }} →
        </NuxtLink>
      </p>
    </LandingSection>

    <LandingSection theme="white" :title="t('courtEvidence.quotesTitle')">
      <LandingQuotes :quotes="quotes" />
    </LandingSection>

    <LandingSection theme="light" :title="t('courtEvidence.faqTitle')">
      <LandingFaq :items="faq" />
    </LandingSection>

    <LandingCta
      :title="t('courtEvidence.ctaTitle')"
      :cta-text="t('courtEvidence.ctaButton')"
      cta-to="#dropzone-slot"
      :note="t('courtEvidence.ctaNote')"
      :disclaimer="t('courtEvidence.disclaimer')"
      @click="trackBottomCta"
    />
  </div>
</template>

<script>
import { onBeforeUnmount } from "vue";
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
      analyticsTools.ctaClick("court_evidence", "scroll_to_dropzone");
    }

    const trackVideo = (step) => analyticsTools.video("court_evidence", step);
    const videoFigure = ref(null);
    let videoSeen;
    onMounted(() => {
      if (!("IntersectionObserver" in window)) return;
      videoSeen = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          videoSeen.disconnect();
          trackVideo("view");
        },
        { threshold: 0.5 },
      );
      videoSeen.observe(videoFigure.value);
    });
    onBeforeUnmount(() => videoSeen?.disconnect());

    useSeoMeta({
      title: () => t("courtEvidence.seoTitle"),
      description: () => t("courtEvidence.seoDescription"),
      ogTitle: () => t("courtEvidence.seoTitle"),
      ogDescription: () => t("courtEvidence.seoDescription"),
    });

    // Beside the upload the poster is the largest thing on the first screen,
    // and without this it waits behind the scripts: seconds on a slow line.
    // On a phone it is below the box and can wait.
    useHead({
      link: [
        {
          rel: "preload",
          as: "image",
          type: "image/webp",
          href: () => `/video/court-evidence-${locale.value}.webp`,
          media: "(min-width: 1000px)",
          fetchpriority: "high",
        },
      ],
    });

    // The cost question closes both PDF pages, quoting the real one-time
    // price rather than "a one-time purchase" — /tools/proof-of-relationship
    // had no cost question at all, so a visa applicant could not find out
    // that the download is paid.
    const faq = computed(() => [
      ...[1, 2, 3, 4, 5].map((i) => ({
        q: t(`courtEvidence.faq${i}Q`),
        a: t(`courtEvidence.faq${i}A`),
      })),
      {
        q: t("courtEvidence.faqCostQ"),
        a: t("courtEvidence.faqCostA", {
          price: formatPrice(ONE_TIME_PRICE, locale.value),
        }),
      },
    ]);

    useToolSchema({ faqItems: faq });

    const pillars = computed(() =>
      [1, 2, 3].map((i) => ({
        icon: [
          "mdi-cellphone-lock",
          "mdi-format-list-numbered",
          "mdi-clock-fast",
        ][i - 1],
        title: t(`courtEvidence.pillar${i}Title`),
        text: t(`courtEvidence.pillar${i}Text`),
      })),
    );

    const docFeatures = computed(() =>
      [1, 2, 3, 4].map((i) => ({
        icon: [
          "mdi-sort-clock-ascending-outline",
          "mdi-account-clock-outline",
          "mdi-file-document-outline",
          "mdi-shield-check-outline",
        ][i - 1],
        title: t(`courtEvidence.docCard${i}Title`),
        text: t(`courtEvidence.docCard${i}Text`),
      })),
    );

    const useCases = computed(() =>
      [1, 2, 3, 4].map((i) => ({
        icon: [
          "mdi-shield-alert-outline",
          "mdi-scale-balance",
          "mdi-heart-outline",
          "mdi-briefcase-outline",
        ][i - 1],
        title: t(`courtEvidence.case${i}Title`),
        text: t(`courtEvidence.case${i}Text`),
        to: i === 3 ? localePath("/tools/proof-of-relationship") : undefined,
        linkText: i === 3 ? t("courtEvidence.caseLinkText") : undefined,
      })),
    );

    const steps = computed(() =>
      [1, 2, 3].map((i) => ({
        title: t(`courtEvidence.step${i}Title`),
        text: t(`courtEvidence.step${i}Text`),
      })),
    );

    const quotes = computed(() =>
      [1, 2].map((i) => ({
        text: t(`courtEvidence.quote${i}Text`),
        attribution: t(`courtEvidence.quote${i}Attribution`),
      })),
    );

    // The last crumb is the tool's name from the shared catalogue
    // (composables/useSiteNav.ts), the same string the /tools index, the footer
    // and the header use. Each page used to name itself differently here.
    const breadcrumbs = useToolBreadcrumbs("toolsHub.toolCourtTitle");

    return {
      t,
      locale,
      transcriptionPath: localePath("/tools/voice-message-transcription"),
      breadcrumbs,
      exportGuidePath: computed(() =>
        localePath("how-to-export-your-whatsapp-chat"),
      ),
      pillars,
      docFeatures,
      useCases,
      steps,
      quotes,
      faq,
      courtPdf: ref(null),
      trackBottomCta,
      trackVideo,
      videoFigure,
    };
  },
};
</script>

<style lang="scss" scoped>
// Beside the upload on a wide screen, below it on a phone. The width follows
// the screen's height there, so a short laptop shows the whole video.
.court-video {
  max-width: 320px;
  margin: 0 auto;
  text-align: center;

  video {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 9 / 16;
    border-radius: 18px;
    background: #000;
  }

  figcaption {
    margin-top: 0.75rem;
    font-size: 0.85rem;
    color: $wa-ink-invert-muted;
  }

  @media (min-width: 1000px) {
    max-width: clamp(250px, calc((100vh - 230px) * 9 / 16), 340px);
  }
}

// What the PDF has that a screenshot doesn't, above the document itself.
.court-features {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.6rem 1.25rem;
  margin: 0 0 1.5rem;
  padding: 0;
  list-style: none;
  font-weight: 600;

  li {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
  }

  :deep(svg) {
    flex: none;
    color: $c-blue-accent;
  }

  // One line, from the section's left edge to its right.
  @media (min-width: 1000px) {
    justify-content: space-between;
    padding: 0 0.5rem;
  }
}

// White paper needs something to lie on in a white section: the cards' grey.
.court-sample {
  padding: 1.5rem 1.25rem;
  border-radius: 20px;
  background: var(--landing-card-bg);

  @media (min-width: 1000px) {
    padding: 3rem clamp(2rem, 3.5vw, 3rem) 1.75rem;
  }
}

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
