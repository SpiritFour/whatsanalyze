<template>
  <div class="wa-scope mt-5">
    <button
      v-if="!open"
      type="button"
      class="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-solid border-[rgba(29,29,31,0.12)] bg-transparent px-4 text-sm font-semibold text-wa-ink transition-colors hover:border-wa-accent hover:text-wa-accent"
      @click="$emit('open')"
    >
      {{ card.showAll }}
    </button>
    <!-- Takes the focus the button had, so a keyboard reads on from here. -->
    <div v-else ref="rest" tabindex="-1" class="outline-none">
      <HighlightsBody :card="restCard" />
    </div>
  </div>
</template>

<script>
import HighlightsBody from "~/components/highlights/Body.vue";

/**
 * "Show all" under a highlight that lists the people of a big group: the
 * others, in the same rows, once tapped. Outside the card's image, which
 * counts them instead (Section.vue).
 */
export default {
  name: "HighlightsMore",
  components: { HighlightsBody },
  props: {
    card: { type: Object, required: true },
    open: { type: Boolean, default: false },
  },
  emits: ["open"],
  computed: {
    /** The same card, with the others in it. */
    restCard() {
      const people = this.card.rest;
      return this.card.ranking
        ? { ...this.card, ranking: { people } }
        : { ...this.card, people };
    },
  },
  watch: {
    async open(open) {
      await this.$nextTick();
      if (open) this.$refs.rest?.focus({ preventScroll: true });
    },
  },
};
</script>
