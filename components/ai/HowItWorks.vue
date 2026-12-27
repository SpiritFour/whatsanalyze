<template>
  <!-- Why the AI doesn't get the chat itself: on the AI page and on the home
       page, below the export guide. -->
  <LandingSection
    theme="white"
    :eyebrow="t('toolsAi.howEyebrow')"
    :title="t('toolsAi.howTitle')"
    :text="t('toolsAi.howText')"
    data-testid="ai-how"
  >
    <LandingCards :items="cards" />
  </LandingSection>
</template>

<script setup lang="ts">
import { computed } from "vue";

const { t } = useI18n();

const cards = computed(() => [
  {
    icon: "mdi-shield-lock-outline",
    title: t("toolsAi.how1Title"),
    text: t("toolsAi.how1Text"),
  },
  {
    icon: "mdi-creation-outline",
    title: t("toolsAi.how2Title"),
    text: t("toolsAi.how2Text"),
  },
  {
    icon: "mdi-account-multiple-outline",
    title: t("toolsAi.how3Title"),
    text: t("toolsAi.how3Text"),
  },
]);
</script>
