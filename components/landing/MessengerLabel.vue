<template>
  <i18n-t :keypath="label" tag="span" scope="global">
    <template #messenger>
      <span class="messenger-label__name">{{ name }}</span>
    </template>
    <template #year>{{ year }}</template>
  </i18n-t>
</template>

<script setup>
defineProps({
  label: { type: String, required: true },
  name: { type: String, required: true },
  year: { type: Number, default: undefined },
});
</script>

<style scoped>
.messenger-label__name {
  color: var(--messenger-text, inherit);
}
</style>
