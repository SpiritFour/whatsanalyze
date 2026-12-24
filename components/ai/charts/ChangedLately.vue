<template>
  <ChartCard :title="t('toolsAi.changedTitle')" :sub="t('toolsAi.changedSub')">
    <dl class="changed">
      <div v-for="row in rows" :key="row.label">
        <dt>{{ row.label }}</dt>
        <dd>
          <template v-if="row.now === row.before">
            {{ t("toolsAi.changedSame") }}
          </template>
          <template v-else>
            {{ row.before }}
            <span class="changed__arrow" aria-hidden="true">→</span>
          </template>
          {{ " " }}<b :class="{ less: row.less }">{{ row.now }}</b>
        </dd>
      </div>
    </dl>
  </ChartCard>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { ReadingFacts } from "~/utils/ai/report";
import { localDuration } from "~/utils/ai/readingFacts";
import ChartCard from "~/components/ai/charts/ChartCard.vue";

/** The last three months against the time before, from the page's count. */
const props = defineProps<{ facts: ReadingFacts }>();
const { t, locale } = useI18n();

const first = (name: string) => name.split(/\s+/)[0];
const n = (value: number) => value.toLocaleString(locale.value);

const rows = computed(() => {
  const { people, reply, weekly, starts, charts } = props.facts;
  const out = people.slice(0, 2).flatMap((name) => {
    const { earlier, recent } = reply[name] ?? {};
    return earlier && recent
      ? [
          {
            label: t("toolsAi.changedReply", { name: first(name) }),
            before: localDuration(earlier, locale.value),
            now: localDuration(recent, locale.value),
            less: recent > earlier,
          },
        ]
      : [];
  });
  if (weekly.earlier !== null && (weekly.earlier || weekly.recent))
    out.push({
      label: t(`toolsAi.pace_${weekly.step ?? "week"}`),
      before: n(weekly.earlier),
      now: n(weekly.recent),
      less: weekly.recent < weekly.earlier,
    });
  const laughs = charts?.laughs;
  if (laughs && (laughs.earlier || laughs.recent))
    out.push({
      label: t("toolsAi.changedLaughs"),
      before: n(laughs.earlier),
      now: n(laughs.recent),
      less: laughs.recent < laughs.earlier,
    });
  if (starts.earlier && starts.recent)
    out.push({
      label: t("toolsAi.changedStarts", { name: first(people[0]) }),
      before: `${starts.earlier[people[0]]}%`,
      now: `${starts.recent[people[0]]}%`,
      less: false,
    });
  return out;
});
</script>

<style scoped lang="scss">
.changed {
  margin: 0.7rem 0 0;

  div {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 0.8rem;
    padding: 0.6rem 0;
    border-top: 1px solid rgba(29, 29, 31, 0.12);
  }
  dt {
    font-size: 0.95rem;
  }
  dd {
    margin: 0;
    white-space: nowrap;
    color: rgba(29, 29, 31, 0.62);
    font-variant-numeric: tabular-nums;
  }
  &__arrow {
    display: inline-block;
  }
  b {
    font-size: 1.2rem;
    color: #147a67;

    &.less {
      color: #c2570a;
    }
  }
}
:global([dir="rtl"] .changed__arrow) {
  transform: scaleX(-1);
}
</style>
