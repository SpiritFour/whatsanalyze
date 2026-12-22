<template>
  <ChartCard
    v-slot="{ width }"
    :title="t('toolsAi.moodTitle')"
    :sub="t('toolsAi.moodSub')"
  >
    <ChartCaption :text="caption" :locked="locked" :written="written" />
    <svg
      class="chart"
      :viewBox="`0 0 ${width} ${HEIGHT}`"
      :width="width"
      :height="HEIGHT"
      role="img"
      :aria-label="summary"
    >
      <line
        x1="0"
        :x2="width"
        :y1="BASE"
        :y2="BASE"
        stroke="rgba(29,29,31,.12)"
      />
      <template v-for="(bar, i) in bars(width)" :key="i">
        <rect
          v-for="part in bar.parts"
          :key="part.fill"
          :x="bar.x"
          :y="part.y"
          :width="bar.w"
          :height="part.h"
          rx="2"
          :fill="part.fill"
        />
        <text
          v-if="bar.label"
          :x="Math.min(width - 13, Math.max(13, bar.x + bar.w / 2))"
          :y="HEIGHT - 6"
          text-anchor="middle"
          fill="rgba(29,29,31,.62)"
        >
          {{ bar.label }}
        </text>
      </template>
    </svg>
    <div class="legend">
      <span v-for="k in KINDS" :key="k.key" :style="{ '--dot': k.fill }">{{
        t(k.label)
      }}</span>
    </div>
  </ChartCard>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { ChartFacts } from "~/utils/ai/report";
import ChartCard from "~/components/ai/charts/ChartCard.vue";
import ChartCaption from "~/components/ai/charts/ChartCaption.vue";

/** Laughs, warm words and sorrys by month, counted from the chat's words. */
const props = defineProps<{
  mood: NonNullable<ChartFacts["mood"]>;
  caption?: string;
  locked?: boolean;
  written: Record<string, string>;
}>();
const { t, locale } = useI18n();

const KINDS = [
  { key: "laugh", fill: "#c98f00", label: "toolsAi.moodLaughs" },
  { key: "warm", fill: "#e2557f", label: "toolsAi.moodWarm" },
  { key: "sorry", fill: "#2a78d6", label: "toolsAi.moodSorrys" },
] as const;
const HEIGHT = 180;
const BASE = HEIGHT - 22;
const TOP = 10;

const summary = computed(() =>
  KINDS.map(
    (k) =>
      `${t(k.label)}: ${props.mood.reduce((sum, bar) => sum + bar[k.key], 0)}`,
  ).join(", "),
);

function bars(width: number) {
  const step = width / props.mood.length;
  const w = Math.max(3, Math.min(38, step - 5));
  const max = Math.max(1, ...props.mood.map((b) => b.laugh + b.warm + b.sorry));
  // Every label that fits, at about 30 pixels each.
  const every = Math.ceil(30 / step);
  return props.mood.map((bar, i) => {
    let y = BASE;
    const parts = KINDS.filter((k) => bar[k.key]).map((k) => {
      const h = (bar[k.key] * (BASE - TOP)) / max;
      y -= h;
      return { fill: k.fill, y: y + 1, h: Math.max(1.5, h - 2) };
    });
    return {
      x: i * step + (step - w) / 2,
      w,
      parts,
      label:
        i % every === 0
          ? new Date(`${bar.from}-15T12:00`).toLocaleDateString(locale.value, {
              month: "short",
            })
          : "",
    };
  });
}
</script>

<style scoped lang="scss">
.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem 1rem;
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: rgba(29, 29, 31, 0.62);

  span::before {
    content: "";
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 3px;
    background: var(--dot);
    margin-inline-end: 0.35rem;
  }
}
</style>
