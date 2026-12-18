<!--
  What the whole chat adds to a reply: shown in the paste box's "upload the
  whole chat instead?" question, and as a call to upload under the example's
  suggested reply (its own title, its button in the slot). An empty title
  leaves the title out.
-->
<template>
  <div class="whole-chat">
    <p v-if="title !== ''" class="whole-chat__title">
      <AppIcon name="mdi-creation-outline" size="18" color="#21a68d" />
      {{ title ?? t("situationWhatToReply.wholeChatTitle") }}
    </p>
    <ul class="whole-chat__list">
      <li v-for="i in 3" :key="i">
        <AppIcon name="mdi-check" size="18" color="#21a68d" />
        {{ t(`situationWhatToReply.wholeChat${i}`) }}
      </li>
    </ul>
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{ title?: string }>();
const { t } = useI18n();
</script>

<style lang="scss" scoped>
.whole-chat {
  text-align: start;
  color: #1d1d1f;
}

.whole-chat__title {
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.35rem;
  font-weight: 700;
}

.whole-chat__list {
  display: grid;
  gap: 0.35rem;
  margin: 0;
  padding: 0;
  list-style: none;
  line-height: 1.4;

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
