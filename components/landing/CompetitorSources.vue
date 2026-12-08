<template>
  <!-- Where a claim about another product comes from, and when it was read:
       its own pages, linked, so anyone can check them. -->
  <p class="competitor-sources">
    {{ lead }}
    <template v-for="(page, i) in pages" :key="page">
      <a
        :href="`https://${site}/${page}`"
        rel="nofollow noopener noreferrer"
        target="_blank"
        >{{ site }}/{{ page }}</a
      >{{ i < pages.length - 1 ? ", " : "" }}
    </template>
  </p>
</template>

<script>
export default {
  name: "CompetitorSources",
  props: {
    // "From What Brandon Thinks' own pages, read on 8 December 2026:"
    lead: { type: String, required: true },
    site: { type: String, required: true },
    pages: { type: Array, required: true },
  },
};
</script>

<style lang="scss" scoped>
.competitor-sources {
  margin-top: 1.5rem;
  font-size: 0.85rem;
  opacity: 0.7;

  a {
    color: inherit;
    text-decoration: underline;
    text-underline-offset: 2px;
  }
}
</style>
