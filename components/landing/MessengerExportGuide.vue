<template>
  <div>
    <LandingHero
      :breadcrumbs="breadcrumbs"
      :title="title"
      :subtitle="page?.description || ''"
      :cta-text="t('exportGuidePage.heroCta')"
      cta-to="#dropzone-slot"
      :note="checkedNote"
      @click="track('hero_dropzone')"
    />

    <Content :page="page" />

    <LandingSection
      theme="white"
      :eyebrow="t('exportGuidePage.nextEyebrow')"
      :title="t('exportGuidePage.nextTitle')"
      :text="isSignal ? t('signalPages.nextText') : ''"
    >
      <div id="dropzone-slot" class="messenger-guide__dropzone">
        <ToolDropzone
          tool-type="export_guide"
          :messenger="app.id"
          :drop-title="
            isSignal
              ? t('signalPages.dropTitle')
              : t('messengerLanding.upload', { messenger: app.name })
          "
          :drop-subtitle="app.formats"
          :multiple="app.exportSteps === 'meta'"
          @analyzed="chatReady = true"
        />
      </div>
      <LandingCards
        class="messenger-guide__cards"
        :items="nextSteps"
        @select="track($event.cta)"
      />
    </LandingSection>

    <LandingCta
      :title="t('exportGuidePage.ctaTitle')"
      :cta-text="t('exportGuidePage.ctaButton')"
      cta-to="#dropzone-slot"
      :note="isSignal ? t('signalPages.ctaNote') : ''"
      @click="toDropzone"
    />
  </div>
</template>

<script setup>
import ToolDropzone from "~/components/tools/ToolDropzone.vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { useMessengerContent } from "~/composables/useMessengerContent";
import { useNextStepCards } from "~/composables/useNextStepCards";
import {
  scrollToDropzone,
  useBreadcrumbSchema,
} from "~/composables/useToolPage";
import { getSupportedMessenger } from "~/utils/messengers/supported";

const props = defineProps({
  messenger: { type: String, required: true },
  seoKey: { type: String, default: "" },
  checked: { type: String, default: "" },
});
const app = getSupportedMessenger(props.messenger);
const isSignal = app.id === "signal";
const { t, localeProperties } = useI18n();
const localePath = useLocalePath();
const { baseUrl } = useRuntimeConfig().public;
const { data: page } = await useMessengerContent(app.guide);

const title = computed(
  () =>
    page.value?.title || t("homeLanding.howToExport", { messenger: app.name }),
);
const seoTitle = () =>
  props.seoKey ? t("seo." + props.seoKey + "Title") : title.value;
const seoDescription = () =>
  props.seoKey
    ? t("seo." + props.seoKey + "Description")
    : page.value?.description;
const pageUrl = computed(() => new URL(localePath(app.guide), baseUrl).href);

useSeoMeta({
  title: seoTitle,
  description: seoDescription,
  ogTitle: seoTitle,
  ogDescription: seoDescription,
  ogSiteName: "WhatsAnalyze",
  ogUrl: pageUrl,
});
const breadcrumbs = computed(() => [
  { label: "WhatsAnalyze", to: localePath("/") },
  { label: title.value },
]);
useBreadcrumbSchema(
  computed(() => [
    { name: "WhatsAnalyze", url: new URL(localePath("/"), baseUrl).href },
    { name: title.value, url: pageUrl.value },
  ]),
);
useHead(() => ({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Article",
        headline: title.value,
        description: seoDescription(),
        inLanguage: localeProperties.value.language,
        ...(props.checked ? { dateModified: props.checked } : {}),
        author: { "@type": "Organization", name: "WhatsAnalyze", url: baseUrl },
        mainEntityOfPage: pageUrl.value,
      }),
    },
  ],
}));

const checkedNote = computed(() =>
  props.checked
    ? t("signalPages.checkedNote", {
        date: new Intl.DateTimeFormat(localeProperties.value.language, {
          dateStyle: "long",
          timeZone: "UTC",
        }).format(new Date(props.checked + "T00:00:00Z")),
      })
    : "",
);
const { chatReady, nextSteps } = useNextStepCards(app.id);
const analyticsName = app.id.replaceAll("-", "_") + "_guide";
const track = (cta) => analyticsTools.ctaClick(analyticsName, cta);
function toDropzone() {
  scrollToDropzone();
  track("scroll_to_dropzone");
}
</script>

<style lang="scss" scoped>
.messenger-guide__dropzone {
  max-width: 44rem;
  margin: 0 auto;
}

.messenger-guide__cards {
  margin-top: 3rem;
}
</style>
