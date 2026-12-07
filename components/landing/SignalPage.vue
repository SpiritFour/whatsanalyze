<template>
  <div>
    <LandingHero
      :breadcrumbs="breadcrumbs"
      :title="title"
      :subtitle="page?.description || ''"
      :cta-text="dropzoneInHero ? '' : t('exportGuidePage.heroCta')"
      cta-to="#dropzone-slot"
      :note="checkedNote"
      @click="track('hero_dropzone')"
    >
      <div
        v-if="dropzoneInHero"
        id="dropzone-slot"
        class="signal-page__hero-drop"
      >
        <p class="signal-page__privacy-note">
          {{ t("signalPages.nextText") }}
        </p>
        <ToolDropzone
          tool-type="export_guide"
          :drop-title="t('signalPages.dropTitle')"
          drop-subtitle="main.jsonl / .zip"
          @analyzed="chatReady = true"
        />
      </div>
    </LandingHero>

    <LandingSection
      v-if="dropzoneInHero"
      theme="white"
      :eyebrow="t('exportGuidePage.nextEyebrow')"
      :title="t('signalPages.nextTitle')"
    >
      <LandingCards :items="nextSteps" @select="track($event.cta)" />
    </LandingSection>

    <Content :page="page" />

    <!-- Everyone who read the steps is about to have the export, so the
         place to open it is right here. -->
    <LandingSection
      v-if="!dropzoneInHero"
      theme="white"
      :eyebrow="t('exportGuidePage.nextEyebrow')"
      :title="t('exportGuidePage.nextTitle')"
      :text="t('signalPages.nextText')"
    >
      <div id="dropzone-slot" class="signal-page__dropzone">
        <ToolDropzone
          tool-type="export_guide"
          :drop-title="t('signalPages.dropTitle')"
          drop-subtitle="main.jsonl / .zip"
          @analyzed="chatReady = true"
        />
      </div>
      <LandingCards
        class="signal-page__cards"
        :items="nextSteps"
        @select="track($event.cta)"
      />
    </LandingSection>

    <LandingCta
      :title="t('exportGuidePage.ctaTitle')"
      :cta-text="t('exportGuidePage.ctaButton')"
      cta-to="#dropzone-slot"
      :note="t('signalPages.ctaNote')"
      @click="toDropzone"
    />
  </div>
</template>

<script>
import ToolDropzone from "~/components/tools/ToolDropzone.vue";
import { useNextStepCards } from "~/composables/useNextStepCards";
import { analyticsTools } from "~/composables/useAnalytics";
import {
  scrollToDropzone,
  useBreadcrumbSchema,
} from "~/composables/useToolPage";

/**
 * A Signal page made of one content file (content/<path>.md, a copy per
 * language under content/<locale>/, English otherwise) around the upload
 * box: the export guide puts the box under the steps, the analyzer article
 * puts it in the hero.
 */
export default {
  name: "SignalPage",
  components: { ToolDropzone },
  props: {
    // The route and the content file, e.g. "/how-to-export-your-signal-chat".
    path: { type: String, required: true },
    // seo.<seoKey>Title and seo.<seoKey>Description.
    seoKey: { type: String, required: true },
    analyticsName: { type: String, required: true },
    dropzoneInHero: { type: Boolean, default: false },
    // The day the steps were checked against Signal's apps, if the page
    // has steps; the article's dateModified either way.
    checked: { type: String, required: true },
  },
  async setup(props) {
    const { t, locale, localeProperties } = useI18n();
    const localePath = useLocalePath();
    const { baseUrl } = useRuntimeConfig().public;

    // Awaited at the end: nothing restores the Nuxt instance after an await
    // outside <script setup>, and useSeoMeta below needs it.
    const content = useAsyncData(
      `content-${props.path}-${locale.value}`,
      async () =>
        (await queryCollection("pages")
          .path(
            locale.value === "en"
              ? props.path
              : `/${locale.value}${props.path}`,
          )
          .first()) ?? queryCollection("pages").path(props.path).first(),
    );
    const page = content.data;

    const seoTitle = () => t(`seo.${props.seoKey}Title`);
    const seoDescription = () => t(`seo.${props.seoKey}Description`);
    const title = computed(() => page.value?.title || seoTitle());
    const pageUrl = `${baseUrl}${localePath(props.path)}`;

    useSeoMeta({
      title: seoTitle,
      description: seoDescription,
      ogTitle: seoTitle,
      ogSiteName: "WhatsAnalyze",
      ogDescription: seoDescription,
      ogUrl: pageUrl,
    });
    useBreadcrumbSchema(
      computed(() => [
        { name: "WhatsAnalyze", url: `${baseUrl}${localePath("/")}` },
        { name: title.value, url: pageUrl },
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
            dateModified: `${props.checked}T00:00:00Z`,
            author: {
              "@type": "Organization",
              name: "WhatsAnalyze",
              url: `${baseUrl}/`,
            },
            mainEntityOfPage: pageUrl,
          }),
        },
      ],
    }));

    const checkedNote = computed(() =>
      props.dropzoneInHero
        ? ""
        : t("signalPages.checkedNote", {
            date: new Intl.DateTimeFormat(localeProperties.value.language, {
              dateStyle: "long",
              timeZone: "UTC",
            }).format(new Date(`${props.checked}T00:00:00Z`)),
          }),
    );

    const { chatReady, nextSteps } = useNextStepCards("signal");
    const breadcrumbs = computed(() => [
      { label: "WhatsAnalyze", to: localePath("/") },
      { label: title.value },
    ]);

    await content;

    const track = (cta) => analyticsTools.ctaClick(props.analyticsName, cta);
    return {
      t,
      page,
      title,
      breadcrumbs,
      checkedNote,
      chatReady,
      nextSteps,
      track,
      toDropzone: () => {
        scrollToDropzone();
        track("scroll_to_dropzone");
      },
    };
  },
};
</script>

<style lang="scss" scoped>
.signal-page__hero-drop {
  max-width: 40rem;
  margin: 0 auto;
}

.signal-page__privacy-note {
  margin-bottom: 0.75rem;
}

.signal-page__dropzone {
  max-width: 44rem;
  margin: 0 auto;
}

.signal-page__cards {
  margin-top: 3rem;
}
</style>
