<template>
  <div class="landing-page">
    <!-- The transcripts are made in the PDF tool, so the box hands the chat on
         to it. The sample chat has no voice notes, so it isn't offered. -->
    <ChatHero
      :breadcrumbs="breadcrumbs"
      :title="t('voicePage.title')"
      :subtitle="t('voicePage.heroSubtitle')"
    >
      <PdfUpload
        title="uploadFlow.titles.voice"
        cta="uploadFlow.ctas.voice"
        :offer-sample="false"
      />
      <template #side>
        <VoicePreview />
      </template>
    </ChatHero>

    <LandingSection
      theme="light"
      :title="t('voicePage.stepsTitle')"
      :text="t('voicePage.description')"
    >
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
import ChatHero from "~/components/landing/ChatHero.vue";
import VoicePreview from "~/components/landing/VoicePreview.vue";
import PdfUpload from "~/components/tools/PdfUpload.vue";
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
