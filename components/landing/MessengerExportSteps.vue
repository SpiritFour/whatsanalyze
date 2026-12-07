<template>
  <LandingSteps
    :steps="steps"
    :style="{
      '--landing-step-accent': `color-mix(in srgb, ${messenger.color} 48%, #13232b)`,
    }"
  />
  <p v-if="messenger.id === 'facebook-messenger'" class="export-note">
    {{ t("messengerLanding.encryptedNote") }}
  </p>
</template>

<script setup>
const { messenger } = defineProps({
  messenger: { type: Object, required: true },
});
const { t } = useI18n();
const steps = computed(() =>
  [0, 1, 2].map((index) => ({
    title: t(`messengerLanding.stepTitles.${index}`),
    text: t(
      `messengerLanding.steps.${messenger.exportSteps ?? messenger.id}.${index}`,
      { messenger: messenger.exportProfile ?? messenger.name },
    ),
  })),
);
</script>

<style scoped>
.export-note {
  max-width: 44rem;
  margin: 1.5rem auto 0;
}
</style>
