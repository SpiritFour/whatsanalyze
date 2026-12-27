<template>
  <ChartCard :title="t('toolsAi.scalesTitle')" :sub="t('toolsAi.scalesSub')">
    <div class="scales">
      <div v-for="scale in shown" :key="scale.key">
        <div class="scales__ends">
          <span>{{ t(`toolsAi.scale_${scale.key}_from`) }}</span>
          <span>{{ t(`toolsAi.scale_${scale.key}_to`) }}</span>
        </div>
        <div class="scales__line">
          <span
            v-for="(at, i) in scale.at"
            :key="i"
            class="scales__dot"
            role="img"
            :aria-label="`${people[i]}: ${Math.round(at)}/100`"
            :style="{
              insetInlineStart: `calc(${at}% - 11px)`,
              background: PERSON_COLORS[i],
            }"
            >{{ firstLetter(people[i]) }}</span
          >
        </div>
      </div>
    </div>
  </ChartCard>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { ChartFacts } from "~/utils/ai/report";
import { PERSON_COLORS } from "~/utils/ai/chartFacts";
import { firstLetter } from "~/utils/initials";
import ChartCard from "~/components/ai/charts/ChartCard.vue";

/**
 * How the two text, side by side. Reply pace and emoji are counted; how
 * straight and how planned they are is the AI's read.
 */
const props = defineProps<{
  people: string[];
  scales: NonNullable<ChartFacts["scales"]>;
  read: { name: string; direct?: number | null; planner?: number | null }[];
}>();
const { t } = useI18n();

const shown = computed(() => {
  const read = (key: "direct" | "planner") =>
    props.people.map((name) => props.read.find((p) => p.name === name)?.[key]);
  const counted = (values: Record<string, number | null>) =>
    props.people.map((name) => values[name]);
  return [
    { key: "direct", at: read("direct") },
    { key: "reply", at: counted(props.scales.reply) },
    { key: "planner", at: read("planner") },
    { key: "emoji", at: counted(props.scales.emoji) },
  ].filter((s): s is { key: string; at: number[] } =>
    s.at.every((v) => typeof v === "number"),
  );
});
</script>

<style scoped lang="scss">
.scales {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: 0.9rem 2.4rem;
  margin-top: 0.8rem;

  &__ends {
    display: flex;
    justify-content: space-between;
    gap: 0.5rem;
    font-size: 0.88rem;
    color: rgba(29, 29, 31, 0.62);
  }
  &__line {
    position: relative;
    height: 22px;
    margin: 0.25rem 11px 0;

    &::before {
      content: "";
      position: absolute;
      inset: 10px -11px auto;
      height: 3px;
      border-radius: 2px;
      background: rgba(29, 29, 31, 0.12);
    }
  }
  &__dot {
    position: absolute;
    top: 0;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    line-height: 22px;
    text-align: center;
    box-shadow: 0 0 0 2px #fff;
  }
}
</style>
