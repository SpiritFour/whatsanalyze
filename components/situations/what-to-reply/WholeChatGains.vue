<!--
  What the whole chat adds to a reply, in the paste box's "upload the whole
  chat instead?" question, right above its yes.
-->
<template>
  <ul class="whole-chat">
    <li v-for="i in 3" :key="i">
      <AppIcon name="mdi-check" size="18" color="#21a68d" />
      {{ t(`situationWhatToReply.wholeChat${i}`) }}
    </li>
  </ul>
</template>

<script setup lang="ts">
const { t } = useI18n();
</script>

<style lang="scss" scoped>
.whole-chat {
  display: grid;
  gap: 0.35rem;
  margin: 0;
  padding: 0;
  list-style: none;
  line-height: 1.4;
  text-align: start;
  color: #1d1d1f;

  li {
    display: flex;
    gap: 0.4rem;
  }

  :deep(svg) {
    flex: none;
    margin-top: 0.1rem;
  }
}
</style>
