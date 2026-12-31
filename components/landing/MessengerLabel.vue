<template>
  <!-- Keyed, so a new language replaces the line: the name and the year change
       places between languages, and Vue cannot reorder text nodes the
       browser's page translation has replaced. -->
  <i18n-t
    :key="`${$i18n.locale}-${label}`"
    :keypath="label"
    tag="span"
    scope="global"
  >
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
