<template>
  <!-- The AI's line about a chart. In a free preview it was cut on the
       server: blurred filler stands in for it. -->
  <p v-if="text" class="caption" v-bind="written">{{ text }}</p>
  <p v-else-if="locked" class="caption caption--locked" aria-hidden="true">
    What stands out here, in one line of the full report.
  </p>
</template>

<script setup lang="ts">
defineProps<{
  text?: string;
  locked?: boolean;
  /** The language and direction the AI wrote in. */
  written: Record<string, string>;
}>();
</script>

<style scoped>
.caption {
  margin: 0.4rem 0 0;
  line-height: 1.5;
}
.caption--locked {
  filter: blur(5px);
  user-select: none;
}
</style>
