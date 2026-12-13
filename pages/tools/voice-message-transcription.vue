<template>
  <div class="landing-page">
    <LandingHero
      :breadcrumbs="breadcrumbs"
      :title="t('voicePage.title')"
      :subtitle="t('voicePage.description')"
      :cta-text="t('voicePage.cta')"
      :cta-to="pdfTool"
    />

    <LandingSection theme="light" :title="t('voicePage.stepsTitle')">
      <LandingSteps :steps="steps" />
      <NuxtLink :to="localePath('/how-to-export-your-facebook-messenger-chat')">
        {{ t("homeLanding.howToExport", { messenger: "Messenger" }) }} →
      </NuxtLink>
      <NuxtLink :to="localePath('/how-to-export-your-instagram-chat')">
        {{ t("homeLanding.howToExport", { messenger: "Instagram" }) }} →
      </NuxtLink>
    </LandingSection>

    <LandingSection
      theme="white"
      :title="t('voicePage.privacyTitle')"
      :text="t('voicePage.privacy')"
    >
      <p>
        {{
          t("voiceTranscript.downloadNote", { size: TRANSCRIPTION_DOWNLOAD_MB })
        }}
      </p>
    </LandingSection>
  </div>
</template>

<script setup>
import {
  useBreadcrumbSchema,
  useToolBreadcrumbs,
} from "~/composables/useToolPage";
import { TRANSCRIPTION_DOWNLOAD_MB } from "~/utils/transcribe/voiceTranscripts";

const { t } = useI18n();
const localePath = useLocalePath();
const { baseUrl } = useRuntimeConfig().public;
const route = "/tools/voice-message-transcription";
const breadcrumbs = useToolBreadcrumbs("voicePage.pdfLink");
const pdfTool = computed(
  () => `${localePath("/tools/whatsapp-to-pdf")}#dropzone-slot`,
);
const steps = computed(() =>
  ["export", "transcribe", "review"].map((action) => ({
    title: t(`voicePage.steps.${action}.title`),
    text: t(`voicePage.steps.${action}.text`),
  })),
);

useSeoMeta({
  title: () => t("voicePage.title"),
  description: () => t("voicePage.description"),
  ogTitle: () => t("voicePage.title"),
  ogDescription: () => t("voicePage.description"),
  ogUrl: () => new URL(localePath(route), baseUrl).href,
});

useBreadcrumbSchema(
  computed(() =>
    breadcrumbs.value.map(({ label, to }) => ({
      name: label,
      url: new URL(to || localePath(route), baseUrl).href,
    })),
  ),
);
</script>
