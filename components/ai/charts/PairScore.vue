<template>
  <ChartCard :title="t('toolsAi.scoreTitle')" :sub="t('toolsAi.scoreSub')">
    <div class="score">
      <svg
        viewBox="0 0 92 92"
        width="92"
        height="92"
        role="img"
        :aria-label="t('toolsAi.scoreLabel', { n: score.total })"
      >
        <circle
          cx="46"
          cy="46"
          :r="R"
          fill="none"
          stroke="rgba(29,29,31,.12)"
          stroke-width="8"
        />
        <circle
          cx="46"
          cy="46"
          :r="R"
          fill="none"
          stroke="#21a68d"
          stroke-width="8"
          stroke-linecap="round"
          :stroke-dasharray="`${(LENGTH * score.total) / 100} ${LENGTH}`"
          transform="rotate(-90 46 46)"
        />
        <text x="46" y="54" text-anchor="middle" fill="#1d1d1f">
          {{ score.total }}
        </text>
      </svg>
      <div class="score__parts">
        <div v-for="part in parts" :key="part.label" class="score__part">
          <span>{{ part.label }}</span>
          <span class="score__track" aria-hidden="true">
            <i :style="{ width: `${part.score}%` }" />
          </span>
          <b>{{ part.score }}</b>
          <span v-if="part.why" class="score__why">{{ part.why }}</span>
        </div>
      </div>
    </div>
  </ChartCard>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { ChartFacts } from "~/utils/ai/report";
import ChartCard from "~/components/ai/charts/ChartCard.vue";

/** How two people go together by how they text (chartFacts.js pairScore). */
const props = defineProps<{
  charts: ChartFacts;
  people: string[];
  /** A free preview: the balance row it names may be cut (BalanceBoard). */
  locked?: boolean;
}>();
const { t } = useI18n();

const R = 38;
const LENGTH = 2 * Math.PI * R;
const score = computed(() => props.charts.score!);

/** Each part with the count behind it. */
const parts = computed(() => {
  const { warmth, repair, balance } = score.value;
  const row = props.charts.balance?.find((r) => r.key === balance?.row);
  return [
    {
      label: t("toolsAi.scoreWarmth"),
      score: warmth.score,
      why: t("toolsAi.scoreWarmthWhy", { n: warmth.pct }),
    },
    repair && {
      label: t("toolsAi.scoreRepair"),
      score: repair.score,
      why: t("toolsAi.scoreRepairWhy", { n: repair.n, total: repair.total }),
    },
    balance &&
      row && {
        label: t("toolsAi.scoreBalance"),
        score: balance.score,
        why: props.locked
          ? ""
          : `${t(`toolsAi.balance_${row.key}`)}: ${
              props.people[row.now >= 50 ? 0 : 1].split(/\s+/)[0]
            } ${Math.max(row.now, 100 - row.now)}%`,
      },
  ].filter((part) => !!part);
});
</script>

<style scoped lang="scss">
.score {
  display: flex;
  gap: 1rem;
  align-items: center;
  margin-top: 0.7rem;

  svg {
    flex: none;

    text {
      font:
        700 24px Roboto,
        Arial,
        sans-serif;
    }
  }
  &__parts {
    flex: 1;
    display: grid;
    gap: 0.45rem;
    min-width: 0;
  }
  &__part {
    display: grid;
    grid-template-columns: minmax(4.4rem, auto) 1fr 1.8rem;
    gap: 0.15rem 0.5rem;
    align-items: center;
    font-size: 0.88rem;
    line-height: 1.4;

    b {
      text-align: end;
    }
  }
  &__track {
    height: 8px;
    border-radius: 4px;
    background: rgba(29, 29, 31, 0.12);

    i {
      display: block;
      height: 100%;
      border-radius: 4px;
      background: #21a68d;
    }
  }
  &__why {
    grid-column: 1 / -1;
    color: rgba(29, 29, 31, 0.62);
  }
}
</style>
