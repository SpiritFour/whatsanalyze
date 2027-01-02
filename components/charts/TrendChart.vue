<template>
  <!-- One line per person over time (utils/chatTrends.js). -->
  <Line :data="data" :options="options" />
</template>

<script setup lang="ts">
import { computed } from "vue";
import { Line } from "vue-chartjs";
import "~/utils/chartSetup";
import { barOptions, lineOptions } from "~/utils/chartTheme";
import { formatDuration } from "~/utils/inactivity";

const props = defineProps<{
  trend: {
    unit: string;
    periods: Date[];
    people: { name: string; values: (number | null)[] }[];
  };
  /** The values are times in ms, not counts. */
  duration?: boolean;
  /** Each person's colour, as in the other charts. */
  colors: Record<string, string>;
}>();

const data = computed(() => ({
  labels: props.trend.periods,
  datasets: props.trend.people.map(({ name, values }) => ({
    label: name,
    data: values,
    borderColor: props.colors[name],
    backgroundColor: props.colors[name],
    fill: false,
    // Smooth, but never above or below what was counted.
    cubicInterpolationMode: "monotone" as const,
    // A month without a reply is no reply time, not a gap in the line.
    spanGaps: true,
  })),
}));

const MINUTE = 60_000;
/** Lines at round times: 5 minutes, 1 hour, not 1h 23m. */
const timeStep = computed(() => {
  const most = Math.max(
    ...props.trend.people.flatMap((p) => p.values.map((v) => v ?? 0)),
  );
  const steps = [1, 5, 15, 30, 60, 120, 180, 360].map((m) => m * MINUTE);
  return steps.find((step) => most / step <= 5) ?? steps[steps.length - 1];
});

const options = computed(() => {
  const base = lineOptions();
  const label = (value: number) =>
    props.duration ? formatDuration(value) : String(value);
  return {
    ...base,
    plugins: {
      // Two people: who is which has to be said.
      legend: barOptions().plugins.legend,
      tooltip: {
        ...base.plugins.tooltip,
        callbacks: {
          label: (item: any) => `${item.dataset.label}: ${label(item.raw)}`,
        },
      },
    },
    scales: {
      x: {
        ...base.scales.x,
        ticks: { ...base.scales.x.ticks, maxTicksLimit: 4 },
        time: {
          unit: props.trend.unit,
          tooltipFormat: props.trend.unit === "month" ? "MMM yyyy" : "PP",
        },
      },
      y: {
        ...base.scales.y,
        ticks: {
          ...base.scales.y.ticks,
          maxTicksLimit: 6,
          ...(props.duration ? { stepSize: timeStep.value } : {}),
          callback: (value: number | string) => label(Number(value)),
        },
      },
    },
  };
});
</script>
