<template>
  <div class="contents">
    <ChartsCard
      v-for="card in cards"
      :key="card.id"
      :title="card.title"
      :subtitle="card.kicker"
    >
      <Share :id="`highlight-${card.id}`" :title="card.title">
        <HighlightsBody :card="card" />
        <!-- On the page the button below says it. -->
        <p
          v-if="card.more"
          class="wa-scope m-0 mt-5 text-sm text-wa-ink-faint"
          :class="{
            'only-visible-to-html2canvas': card.showAll && !picture,
          }"
        >
          {{ card.more }}
        </p>
      </Share>
      <HighlightsMore
        v-if="card.showAll && !picture"
        :card="card"
        :chat="chat"
        data-html2canvas-ignore
        remove-height-in-html2-canvas
      />
    </ChartsCard>
  </div>
</template>

<script>
import { buildSocialCards, socialStatsFor } from "~/utils/social/cardData";

/**
 * The per-person highlights on the results page: who talks more, who is up
 * late, the emoji podium and the words only one person uses. Each sits in the
 * same card frame as every chart and shares through the same button.
 */
export default {
  name: "HighlightsSection",
  props: {
    chat: { type: Object, required: true },
    // The overview duplicates ChartsTextStats above it on the results page.
    exclude: { type: Array, default: () => [] },
    /** Drawn for a picture (the PDF), where nothing can be tapped. */
    picture: { type: Boolean, default: false },
  },
  computed: {
    cards() {
      return buildSocialCards(socialStatsFor(this.chat), {
        t: this.$t.bind(this),
        locale: this.$i18n.locale,
      }).filter((card) => !this.exclude.includes(card.id));
    },
  },
};
</script>
