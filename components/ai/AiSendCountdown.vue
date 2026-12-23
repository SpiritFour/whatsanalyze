<template>
  <!-- "Sending to the AI in 5 s" over a bar running empty. Whoever shows it
       counts, sends, and offers the way out: the AI analyzer, Wrapped's AI
       cards. -->
  <p class="ai-countdown__title">{{ t("toolsAi.autoSend", { n: left }) }}</p>
  <div class="ai-countdown__bar" aria-hidden="true">
    <span :style="{ animationDuration: `${seconds}s` }" />
  </div>
</template>

<script setup lang="ts">
defineProps<{ left: number; seconds: number }>();
const { t } = useI18n();
</script>

<style scoped lang="scss">
.ai-countdown__title {
  margin: 0;
  font-size: 1.15rem;
}

.ai-countdown__bar {
  height: 6px;
  border-radius: 3px;
  background: rgba(33, 166, 141, 0.15);
  overflow: hidden;

  span {
    display: block;
    height: 100%;
    background: #21a68d;
    transform-origin: left;
    animation: ai-countdown linear forwards;
  }
}

@keyframes ai-countdown {
  from {
    transform: scaleX(1);
  }
  to {
    transform: scaleX(0);
  }
}
</style>
