<template>
  <div class="board">
    <div class="board__head">
      <strong :style="{ '--dot': PERSON_COLORS[0] }">{{ names[0] }}</strong>
      <strong>{{ t("toolsAi.balanceTitle") }}</strong>
      <strong class="board__other" :style="{ '--dot': PERSON_COLORS[1] }">{{
        names[1]
      }}</strong>
    </div>
    <ChartCaption :text="caption" :locked="locked" :written="written" />
    <div v-for="row in rows" :key="row.key" class="board__row">
      <div class="board__label">
        <b>{{ row.now }}%</b>
        <span>{{ t(`toolsAi.balance_${row.key}`) }}</span>
        <b>{{ 100 - row.now }}%</b>
      </div>
      <div class="board__bar" aria-hidden="true">
        <i :style="{ width: `${row.now}%`, background: PERSON_COLORS[0] }" />
        <i :style="{ flex: 1, background: PERSON_COLORS[1] }" />
        <span
          v-if="row.before !== null"
          class="board__before"
          :style="{ insetInlineStart: `calc(${row.before}% - 1.5px)` }"
        />
      </div>
    </div>
    <p v-if="note" class="board__note">{{ note }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { ChartFacts } from "~/utils/ai/report";
import { PERSON_COLORS } from "~/utils/ai/chartFacts";
import ChartCaption from "~/components/ai/charts/ChartCaption.vue";

/** Who carries what between two people, lately, with a mark for before. */
const props = defineProps<{
  rows: NonNullable<ChartFacts["balance"]>;
  people: string[];
  caption?: string;
  locked?: boolean;
  written: Record<string, string>;
}>();
const { t, locale } = useI18n();

const names = computed(() => props.people.map((name) => name.split(/\s+/)[0]));
const note = computed(() => {
  const whole = props.rows.filter((r) => r.whole);
  return [
    props.rows.some((r) => r.before !== null) && t("toolsAi.balanceNote"),
    whole.length &&
      t("toolsAi.balanceWhole", {
        rows: new Intl.ListFormat(locale.value, { type: "conjunction" }).format(
          whole.map((r) => t(`toolsAi.balance_${r.key}`)),
        ),
      }),
  ]
    .filter(Boolean)
    .join(" ");
});
</script>

<style scoped lang="scss">
.board {
  background: #fff;
  border-radius: 16px;
  padding: 1.2rem 1.4rem;
  box-shadow: 0 4px 22px rgba(0, 0, 0, 0.05);
  color: #1d1d1f;
  min-width: 0;

  @media (max-width: 599px) {
    padding: 1rem;
  }

  &__head,
  &__label {
    display: flex;
    justify-content: space-between;
    gap: 0.5rem;
  }
  &__head {
    text-align: center;

    strong[style] {
      white-space: nowrap;
    }
  }
  &__head strong[style]::before {
    content: "";
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--dot);
    margin-inline-end: 0.35rem;
  }
  &__row {
    margin-top: 0.8rem;
  }
  &__label {
    font-size: 0.9rem;
  }
  &__bar {
    position: relative;
    display: flex;
    gap: 2px;
    height: 12px;
    margin-top: 0.25rem;

    i:first-child {
      border-start-start-radius: 6px;
      border-end-start-radius: 6px;
    }
    i:nth-child(2) {
      border-start-end-radius: 6px;
      border-end-end-radius: 6px;
    }
  }
  &__before {
    position: absolute;
    top: -3px;
    bottom: -3px;
    width: 3px;
    border-radius: 2px;
    background: #1d1d1f;
    box-shadow: 0 0 0 1px #fff;
  }
  &__note {
    margin: 0.7rem 0 0;
    font-size: 0.82rem;
    line-height: 1.5;
    color: rgba(29, 29, 31, 0.62);
  }
}
</style>
