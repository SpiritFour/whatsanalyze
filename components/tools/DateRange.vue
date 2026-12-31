<template>
  <!-- From one day to another of a chat, both included. Empty is open: from
       the first day, to the last. -->
  <div class="date-range">
    <div class="date-range__dates">
      <input
        v-model="from"
        type="date"
        :name="`${name}-from`"
        :min="days.first"
        :max="to || days.last"
        :aria-label="t('pdfTool.dateFrom')"
      />
      <span aria-hidden="true">–</span>
      <input
        v-model="to"
        type="date"
        :name="`${name}-to`"
        :min="from || days.first"
        :max="days.last"
        :aria-label="t('pdfTool.dateTo')"
      />
    </div>
    <!-- The usual choices without typing a date -->
    <div v-if="ranges.length > 1" class="date-range__shortcuts">
      <button
        v-for="range in ranges"
        :key="range.months"
        type="button"
        class="date-range__shortcut"
        :class="{ 'is-selected': isRange(range.months) }"
        :aria-pressed="isRange(range.months)"
        @click="setRange(range.months)"
      >
        {{ t(range.label) }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { rangeStart } from "~/utils/chatDays";

const props = defineProps({
  // the chat's first and last day (utils/chatDays.js)
  days: { type: Object, required: true },
  // the inputs' names: "chat" gives chat-from and chat-to
  name: { type: String, required: true },
});
const from = defineModel("from", { type: String, default: "" });
const to = defineModel("to", { type: String, default: "" });
const { t } = useI18n();

// The last month, three months or year of the chat
const RANGES = [
  { months: 0, label: "pdfTool.dateReset" },
  { months: 1, label: "pdfTool.dateLastMonth" },
  { months: 3, label: "pdfTool.dateLast3Months" },
  { months: 12, label: "pdfTool.dateLastYear" },
];
// Only the ones shorter than the chat: "last year" of a five-day chat is
// the whole chat, and would light up next to "All days".
const ranges = computed(() =>
  RANGES.filter(
    (range) =>
      !range.months || rangeStart(range.months, props.days) > props.days.first,
  ),
);

function setRange(months) {
  from.value = rangeStart(months, props.days);
  to.value = "";
}

function isRange(months) {
  return to.value === "" && from.value === rangeStart(months, props.days);
}
</script>

<style lang="scss" scoped>
.date-range {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.date-range__dates {
  display: flex;
  align-items: center;
  gap: 0.4rem;

  input {
    flex: 1;
    min-width: 0;
    padding: 0.4rem 0.5rem;
    border: 1px solid $wa-border;
    border-radius: $wa-radius-md;
    background: $wa-surface-white;
    color: $wa-ink;
    font: inherit;
    font-size: 0.85rem;
  }
}

.date-range__shortcuts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin-top: 0.15rem;
}

.date-range__shortcut {
  padding: 0.25rem 0.65rem;
  border: 1px solid $wa-border;
  border-radius: 999px;
  background: $wa-surface-white;
  color: $wa-ink;
  font-size: 0.8rem;
  cursor: pointer;

  &.is-selected {
    border-color: $wa-accent;
    background: $wa-accent;
    color: #ffffff;
  }
}
</style>
