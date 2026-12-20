<template>
  <!-- A number the page counted, drawn next to the sentence about it -->
  <div v-if="kind === 'starts' && facts.starts.recent" class="badge">
    <div class="badge__top">
      <span>{{ t("toolsAi.badgeStarts") }}</span>
      <span class="badge__legend">
        <span
          v-for="(name, i) in facts.people"
          :key="name"
          :style="{ '--dot': COLORS[i] }"
          >{{ first(name) }}</span
        >
      </span>
    </div>
    <div v-for="row in startRows" :key="row.label" class="badge__split">
      <span>{{ row.label }}</span>
      <span class="badge__bar" aria-hidden="true">
        <i
          v-for="(name, i) in facts.people"
          :key="name"
          :style="{ width: `${row.shares[name] ?? 0}%`, background: COLORS[i] }"
        />
      </span>
      <span>{{ row.shares[facts.people[0]] ?? 0 }}%</span>
    </div>
  </div>

  <div v-else-if="kind === 'reply' && replyRows.length" class="badge">
    <div class="badge__top">
      <span>{{ t("toolsAi.badgeReply") }}</span>
    </div>
    <div v-for="row in replyRows" :key="row.name" class="badge__thennow">
      <span class="badge__who">{{ first(row.name) }}</span>
      <s v-if="row.earlier">{{ row.earlier }}</s>
      <span v-if="row.earlier" aria-hidden="true">→</span>
      <b>{{ row.recent }}</b>
    </div>
  </div>

  <div
    v-else-if="kind === 'weekly' && facts.weekly.series.length > 1"
    class="badge"
  >
    <div class="badge__top">
      <span>{{ t("toolsAi.badgeWeekly") }}</span>
      <span class="badge__thennow">
        <s v-if="facts.weekly.earlier !== null">{{
          n(facts.weekly.earlier)
        }}</s>
        <span v-if="facts.weekly.earlier !== null" aria-hidden="true">→</span>
        <b>{{ n(facts.weekly.recent) }}</b>
      </span>
    </div>
    <svg
      viewBox="0 0 100 26"
      width="100%"
      height="26"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path :d="`${line} L100 26 L0 26 Z`" fill="rgba(33,166,141,.12)" />
      <path
        :d="line"
        fill="none"
        stroke="#21a68d"
        stroke-width="2"
        vector-effect="non-scaling-stroke"
      />
    </svg>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { ReadingFacts } from "~/utils/ai/report";

/**
 * One of a reading's badges (insights.ts BADGES): who starts, reply time
 * then and now, or messages a week. Drawn from the page's own count
 * (utils/ai/readingFacts.js), never from what the model wrote.
 */
const props = defineProps<{
  kind: string;
  facts: ReadingFacts;
}>();
const { t, locale } = useI18n();

const COLORS = ["#21a68d", "#ffa35c", "#818cf8"];
const first = (name: string) => name.split(/\s+/)[0];
const n = (value: number) => value.toLocaleString(locale.value);

const startRows = computed(() => {
  const { earlier, recent } = props.facts.starts;
  return [
    ...(earlier ? [{ label: t("toolsAi.badgeEarlier"), shares: earlier }] : []),
    ...(recent
      ? [
          {
            label: earlier ? t("toolsAi.badgeRecent") : "",
            shares: recent,
          },
        ]
      : []),
  ];
});

/** "5 min", "3 h", "2 days", in the page's language. */
function duration(ms: number | null) {
  if (ms === null) return null;
  const min = ms / 60_000;
  const [value, unit] =
    min < 90
      ? [Math.max(1, Math.round(min)), "minute"]
      : min < 36 * 60
        ? [Math.round(min / 60), "hour"]
        : [Math.round(min / 1440), "day"];
  return new Intl.NumberFormat(locale.value, {
    style: "unit",
    unit,
    unitDisplay: "short",
  }).format(value);
}

/** The two most active people, then and now. */
const replyRows = computed(() =>
  props.facts.people
    .slice(0, 2)
    .map((name) => ({
      name,
      earlier: duration(props.facts.reply[name]?.earlier ?? null),
      recent: duration(props.facts.reply[name]?.recent ?? null),
    }))
    .filter((row) => row.recent),
);

const line = computed(() => {
  const series = props.facts.weekly.series;
  const max = Math.max(1, ...series);
  return series
    .map(
      (v, i) =>
        `${i ? "L" : "M"}${((i / (series.length - 1)) * 100).toFixed(1)} ${(
          24 -
          (v / max) * 22
        ).toFixed(1)}`,
    )
    .join(" ");
});
</script>

<style scoped lang="scss">
.badge {
  border: 1px solid rgba(29, 29, 31, 0.12);
  border-radius: 12px;
  padding: 0.5rem 0.7rem;
  display: grid;
  gap: 0.35rem;
  margin-top: 0.6rem;
  font-size: 0.8rem;

  &__top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 0.5rem;
    font-weight: 500;
  }
  &__legend {
    display: flex;
    gap: 0.6rem;
    font-size: 0.72rem;
    font-weight: 400;
    color: rgba(29, 29, 31, 0.68);

    span::before {
      content: "";
      display: inline-block;
      width: 7px;
      height: 7px;
      border-radius: 2px;
      background: var(--dot);
      margin-inline-end: 4px;
    }
  }
  &__split {
    display: grid;
    grid-template-columns: 6.5rem 1fr 2.2rem;
    gap: 0.4rem;
    align-items: center;
    font-size: 0.72rem;
    color: rgba(29, 29, 31, 0.68);
    font-variant-numeric: tabular-nums;
  }
  &__bar {
    display: flex;
    height: 7px;
    border-radius: 4px;
    overflow: hidden;
    background: rgba(29, 29, 31, 0.08);

    i {
      display: block;
    }
  }
  &__thennow {
    display: flex;
    gap: 0.4rem;
    align-items: baseline;
    font-variant-numeric: tabular-nums;

    s {
      text-decoration: none;
      color: rgba(29, 29, 31, 0.45);
    }
    b {
      font-size: 1rem;
      color: #1d1d1f;
    }
  }
  &__who {
    min-width: 3.5rem;
    color: rgba(29, 29, 31, 0.68);
  }
}
</style>
