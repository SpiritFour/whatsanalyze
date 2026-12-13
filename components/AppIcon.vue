<template>
  <!-- An @mdi/js icon by name (`mdi-cog`), drawn from utils/mdiPaths.js.
       Sized like text: `size` sets the font-size, the icon is 1em square. -->
  <svg
    class="app-icon"
    viewBox="0 0 24 24"
    aria-hidden="true"
    :style="{ fontSize: /^\d+$/.test(size) ? `${size}px` : size, color }"
  >
    <path :d="mdiPaths[name]" />
  </svg>
</template>

<script setup>
import { mdiPaths } from "~/utils/mdiPaths";

defineProps({
  name: { type: String, required: true },
  size: { type: [Number, String], default: undefined },
  color: { type: String, default: undefined },
});
</script>

<style>
/* :where() so a caller's class can still size or move the icon. */
:where(.app-icon) {
  display: inline-block;
  flex-shrink: 0;
  font-size: 1.5em;
  width: 1em;
  height: 1em;
  vertical-align: middle;
  fill: currentColor;
}
</style>
