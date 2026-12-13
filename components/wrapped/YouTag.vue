<template>
  <!-- Marks the reader among the people of their own story. -->
  <span class="you-tag" data-testid="you-tag">{{
    t("results.story.you")
  }}</span>
</template>

<script lang="ts" setup>
const { t } = useI18n();
</script>

<style scoped>
.you-tag {
  display: inline-block;
  margin-inline-start: 0.4em;
  padding: 0.05em 0.45em;
  border-radius: 9999px;
  background: #d6ff3f;
  color: #0b2230;
  font-size: 0.6em;
  font-weight: 800;
  line-height: 1.4;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  vertical-align: 0.2em;
  white-space: nowrap;
}
</style>
