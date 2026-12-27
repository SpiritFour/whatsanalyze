<template>
  <div class="wa-scope">
    <!-- As tall as the share button the card frame floats in this corner, so
         every row below it has the full width. -->
    <p
      v-if="card.ranking.label"
      class="m-0 flex min-h-9 items-center text-sm text-wa-ink-faint"
      :class="{ 'pr-11': !chartsToLookAt }"
    >
      {{ card.ranking.label }}
    </p>

    <ol class="m-0 mt-2 flex list-none flex-col gap-5 p-0">
      <li
        v-for="(person, index) in card.ranking.people"
        :key="index"
        :class="{ 'only-visible-to-html2canvas': card.open && person.others }"
      >
        <div class="flex gap-3">
          <span
            class="w-5 shrink-0 text-base font-bold tabular-nums text-wa-ink-faint"
          >
            {{ person.rank }}
          </span>

          <div class="min-w-0 flex-1">
            <div class="flex items-baseline justify-between gap-4">
              <!-- Long names wrap: cut off with dots they'd look different in
                 the shared image, which html2canvas draws. -->
              <span
                class="min-w-0 flex-1 break-words text-start text-base font-bold text-wa-ink"
              >
                {{ person.name }}
              </span>
              <span
                dir="ltr"
                class="shrink-0 text-sm font-semibold tabular-nums text-wa-ink"
              >
                {{ person.percent }} · {{ person.value }}
              </span>
            </div>

            <div
              v-if="person.width !== null"
              class="mt-1.5 h-3 rounded-full"
              aria-hidden="true"
              :style="{
                width: `${person.width}%`,
                minWidth: '0.75rem',
                backgroundColor: person.color,
              }"
            ></div>

            <p
              class="m-0 mt-1.5 flex flex-wrap gap-x-4 text-sm text-wa-ink-faint"
            >
              <span v-for="detail in person.details" :key="detail.label">
                {{ detail.label }} {{ detail.value }}
              </span>
            </p>
          </div>
        </div>
      </li>
    </ol>
  </div>
</template>

<script>
/**
 * "Who talks more?" for a group: everyone, where Duel.vue has room for two.
 * With `card.open` the people "Others" stands for are listed below
 * (More.vue), so its row is left to the image.
 */
export default {
  name: "HighlightsRanking",
  // Room for the share button, where there is one (components/Share.vue).
  inject: { chartsToLookAt: { default: false } },
  props: {
    card: { type: Object, required: true },
  },
};
</script>
