<template>
  <!-- One chart of a reading. The slot gets the width it has to draw in, so
       text and lines keep their size on every screen. -->
  <div class="chart-card">
    <strong>{{ title }}</strong>
    <span class="mono-label chart-card__sub">{{ sub }}</span>
    <div ref="body"><slot :width="width" /></div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

defineProps<{ title: string; sub: string }>();

const body = ref<HTMLElement | null>(null);
const width = ref(300);
let observer: ResizeObserver | null = null;
onMounted(() => {
  observer = new ResizeObserver(([entry]) => {
    // In a hidden tab there is no width: keep the last one.
    if (!entry.contentRect.width) return;
    width.value = Math.floor(entry.contentRect.width);
  });
  observer.observe(body.value!);
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped lang="scss">
.chart-card {
  background: #fff;
  border-radius: 16px;
  padding: 1.2rem 1.4rem;
  box-shadow: 0 4px 22px rgba(0, 0, 0, 0.05);
  color: #1d1d1f;
  min-width: 0;

  @media (max-width: 599px) {
    padding: 1rem;
  }

  &__sub {
    display: block;
    font-size: 0.72rem;
    color: rgba(29, 29, 31, 0.62);
  }
  :deep(svg.chart) {
    display: block;
    // Time runs left to right in every script, and so do the labels on it.
    direction: ltr;
    max-width: 100%;
    margin-top: 0.7rem;
    font:
      11px Roboto,
      Arial,
      sans-serif;
  }
}
</style>
