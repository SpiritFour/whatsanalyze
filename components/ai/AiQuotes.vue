<template>
  <!-- The messages a point rests on, as the chat has them. Live, a tap
       opens the chat there. -->
  <div v-if="shown.length" class="quotes">
    <component
      :is="live ? 'button' : 'div'"
      v-for="q in shown"
      :key="q.id"
      :type="live ? 'button' : undefined"
      class="quote"
      :class="{ 'quote--other': me && q.author !== me }"
      :aria-label="
        live
          ? t('toolsAi.coachCite', { name: q.author, date: q.date })
          : undefined
      "
      @click="live && emit('open', q.id)"
    >
      <span class="quote__text" dir="auto">“{{ q.text }}”</span>
      <small>{{ q.author.split(/\s+/)[0] }} · {{ q.date }}</small>
    </component>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { ReadingQuote } from "~/utils/ai/report";

const props = defineProps<{
  ids?: string[] | null;
  quotes?: Record<string, ReadingQuote> | null;
  /** The reader's real name: their messages get the accent, others' orange. */
  me?: string | null;
  /** The chat is here: a quote opens it. */
  live?: boolean;
}>();
const emit = defineEmits<{ open: [string] }>();
const { t, locale } = useI18n();

/** At most two, and only messages the reading kept (cited and sent). */
const shown = computed(() =>
  (props.ids ?? [])
    .filter((id) => props.quotes?.[id])
    .slice(0, 2)
    .map((id) => {
      const q = props.quotes![id];
      return {
        id,
        author: q.author,
        text: q.text,
        date: new Date(q.t).toLocaleDateString(locale.value, {
          day: "numeric",
          month: "short",
          year: "numeric",
        }),
      };
    }),
);
</script>

<style scoped lang="scss">
.quotes {
  display: grid;
  gap: 0.4rem;
  margin-top: 0.6rem;
}
.quote {
  // Name and date on their own line under the quote: the quote gets the width.
  display: grid;
  gap: 0.15rem;
  padding: 0.4rem 0.7rem;
  border: 0;
  border-inline-start: 4px solid #21a68d;
  background: #f5f5f7;
  border-radius: 0;
  border-start-end-radius: 10px;
  border-end-end-radius: 10px;
  font: inherit;
  font-size: 0.9rem;
  color: #1d1d1f;
  text-align: start;

  &--other {
    border-inline-start-color: #ffa35c;
  }

  small {
    font-family:
      ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 0.68rem;
    color: rgba(29, 29, 31, 0.45);
    white-space: nowrap;
  }
}
button.quote {
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: #e7f6f2;
  }
}
.quote__text {
  overflow-wrap: anywhere;
}
</style>
