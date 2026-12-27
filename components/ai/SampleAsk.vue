<template>
  <!-- "Ask your chat" in an example: the sample's questions, answered in
       advance. The real one (AiCoach) needs the chat; this shows what it
       is like without loading one. -->
  <div class="ask" data-testid="ai-example-ask">
    <h3 class="ask__title">{{ t("toolsAi.coachTitle") }}</h3>
    <p>{{ t("toolsAi.coachSampleIntro") }}</p>
    <template v-for="turn in turns" :key="turn.id">
      <button
        type="button"
        class="ask__question"
        :aria-expanded="shown.has(turn.id)"
        v-bind="written"
        @click="toggle(turn.id)"
      >
        {{ turn.prompt }}
      </button>
      <p
        v-if="shown.has(turn.id)"
        class="ask__answer"
        role="status"
        v-bind="written"
      >
        {{ turn.reply }}
      </p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { SampleCoachTurn } from "~/utils/ai/sample";

defineProps<{
  turns: SampleCoachTurn[];
  /** The language and direction the AI wrote in. */
  written: Record<string, string>;
}>();
const emit = defineEmits<{ asked: [string] }>();
const { t } = useI18n();
const shown = ref(new Set<string>());

function toggle(id: string) {
  if (shown.value.delete(id)) return;
  shown.value.add(id);
  emit("asked", id);
}
</script>

<style scoped lang="scss">
.ask {
  display: grid;
  gap: 0.6rem;
  color: #1d1d1f;

  &__title {
    margin-top: 0.5rem;
    font-size: 1.2rem;
    font-weight: 700;
  }

  &__question {
    text-align: start;
    border: 1px solid rgba(29, 29, 31, 0.18);
    border-radius: 14px;
    padding: 0.7rem 0.9rem;
    background: #fff;
    cursor: pointer;
  }

  &__answer {
    padding: 0.9rem 1.1rem;
    border-radius: 16px;
    background: #e7f6f2;
    line-height: 1.5;
  }
}
</style>
