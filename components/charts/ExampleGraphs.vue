<template>
  <div class="wa-scope grid gap-4 md:grid-cols-2 md:gap-6">
    <ChartsCard :title="$t('exampleGraphSubtitle1')">
      <div class="h-[260px]">
        <ChartsBarChart
          v-if="chat"
          :chartdata="chat"
          data-grouping="hourly"
          compact
        />
        <div
          v-else
          class="skeleton h-full animate-pulse rounded bg-black/[0.06]"
        ></div>
      </div>
    </ChartsCard>

    <ChartsCard :title="$t('exampleGraphSubtitle2')">
      <div class="mx-auto h-[260px] max-w-[260px]">
        <ChartsDonughtChart v-if="chat" :chartdata="chat" compact />
        <!--
          The cards, their titles and their heights are rendered whether or not
          the data has arrived. This component fetches its example chat in the
          browser, so `v-if="chat"` on the whole thing left the section empty
          for three seconds after its heading had painted -- a hole the page
          then jumped to fill. The skeleton occupies exactly what the chart
          will, so nothing moves when it does arrive.
        -->
        <div
          v-else
          class="skeleton h-full animate-pulse rounded bg-black/[0.06]"
        ></div>
      </div>
    </ChartsCard>
  </div>
</template>

<script>
import { recolorChartData } from "~/utils/colors";

export default {
  name: "ExampleGraphs",
  data() {
    return {
      chat: undefined,
    };
  },
  created() {
    if (import.meta.client) {
      fetch("/example-results.json")
        .then((response) => response.json())
        .then((results) => {
          // The two charts here only ask for these, so the page does without
          // the Chat class (and moment). The file was written with whatever
          // palette was current that day, so the colours are replaced with
          // today's on the way in.
          this.chat = {
            getHourlyData: async () => recolorChartData(results[3]),
            getShareOfSpeech: async () => recolorChartData(results[6]),
          };
        });
    }
  },
};
</script>
