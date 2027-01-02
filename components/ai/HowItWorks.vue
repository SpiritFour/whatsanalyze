<template>
  <!-- What happens to the chat, for the AI or for the statistics: on the AI
       page, and on the home page below the sample, for the tab open there. -->
  <LandingSection
    theme="white"
    :eyebrow="t('toolsAi.howEyebrow')"
    :title="intro.title"
    :text="intro.text"
    :data-testid="statistics ? 'statistics-how' : 'ai-how'"
  >
    <LandingCards :items="cards" />
    <button
      v-if="cta"
      type="button"
      class="how__own"
      data-testid="how-own"
      @click="ownChat"
    >
      {{ t("toolsAi.sampleOwnChat") }}
    </button>
  </LandingSection>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { useQuestionFirst } from "~/composables/useQuestionFirst";
import { filePrivacy } from "~/utils/questionFirst";

const props = defineProps<{
  /** How the statistics work, rather than the AI. */
  statistics?: boolean;
  /** With a button to start with their own chat. */
  cta?: boolean;
}>();
const emit = defineEmits<{ ownChat: [] }>();
const { t } = useI18n();

/** "Question first" says how much the AI gets, not "a short excerpt". */
const questionFirst = useQuestionFirst();
const intro = computed(() => {
  if (props.statistics)
    return {
      title: t("homeLanding.statsHowTitle"),
      text: t("homeLanding.statsHowText"),
    };
  return questionFirst.on.value
    ? { title: t("questionFirst.howTitle"), text: filePrivacy(t) }
    : { title: t("toolsAi.howTitle"), text: t("toolsAi.howText") };
});

const cards = computed(() =>
  props.statistics
    ? [
        {
          icon: "mdi-shield-lock-outline",
          title: t("homeLanding.statsHow1Title"),
          text: t("homeLanding.statsHow1Text"),
        },
        {
          icon: "mdi-chart-box-outline",
          title: t("homeLanding.statsHow2Title"),
          text: t("homeLanding.statsHow2Text"),
        },
        {
          icon: "mdi-account-multiple-outline",
          title: t("homeLanding.statsHow3Title"),
          text: t("homeLanding.statsHow3Text"),
        },
      ]
    : [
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
      ],
);

function ownChat() {
  analyticsTools.ctaClick(
    "ai_examples",
    "own_chat",
    null,
    props.statistics ? "how_statistics" : "how_ai",
  );
  emit("ownChat");
}
</script>

<style scoped lang="scss">
// As under the sample (landing/SampleResults).
.how__own {
  min-height: 48px;
  margin-top: 2rem;
  padding: 0.8rem 2rem;
  border-radius: 100px;
  background: $c-blue-accent-dark;
  color: #fff;
  font-size: 1.05rem;
  font-weight: 600;
  cursor: pointer;
}
</style>
