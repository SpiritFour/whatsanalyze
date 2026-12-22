<template>
  <!-- The answer to the reader's question, and why -->
  <div class="report-card report-answer" v-bind="written">
    <span v-if="report.question" class="mono-label report-answer__q">
      {{ report.question }}
    </span>
    <p>{{ report.insights.answer }}</p>
    <!-- Why: the full reading's reasons, each with the messages behind it -->
    <template v-if="why.length">
      <span class="report-sub mono-label">{{ t("toolsAi.whyTitle") }}</span>
      <ul class="report-why">
        <li v-for="(w, i) in why" :key="i">
          {{ w.point }}
          <AiQuotes
            :ids="w.cites"
            :quotes="report.quotes"
            :me="me"
            :live="live"
            @open="emit('quote', $event)"
          />
        </li>
      </ul>
    </template>
    <slot v-else />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { AiReport } from "~/utils/ai/report";

const props = defineProps<{
  report: AiReport;
  live?: boolean;
  me?: string | null;
  /** The language and direction the AI wrote in. */
  written: Record<string, string>;
}>();
const emit = defineEmits<{ quote: [string] }>();
const { t } = useI18n();

/** A reading from before reasons shows without them. */
const why = computed(() => props.report.insights.answerWhy ?? []);
</script>

<style scoped lang="scss">
.report-answer {
  border: 2px solid rgba(33, 166, 141, 0.45);

  &__q {
    font-size: 0.78rem;
    color: #157a67;
  }

  p {
    margin-top: 0.4rem;
    font-size: 1.05rem;
    line-height: 1.5;
  }
}
.report-sub {
  display: block;
  margin-top: 0.9rem;
  font-size: 0.72rem !important;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(29, 29, 31, 0.68);
}
.report-why {
  margin-top: 0.4rem;
  padding-inline-start: 1.2rem;
  display: grid;
  gap: 0.6rem;
}
</style>
