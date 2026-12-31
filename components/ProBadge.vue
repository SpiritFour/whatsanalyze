<!--
  "Pro" on something only subscribers can use, said before the tap. Shown
  without a subscription only: whoever has Pro shouldn't think they must pay
  again.
-->
<template>
  <span v-if="shown" class="pro-badge" data-testid="pro-badge">Pro</span>
</template>

<script setup lang="ts">
import { useSubscriptionStore } from "~/stores/subscription";

const { isSubscriptionValid } = storeToRefs(useSubscriptionStore());
// After mount only, as in SiteHeader.vue: the subscription is restored in
// the browser, so the prerendered page can't know it.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
const shown = computed(() => mounted.value && !isSubscriptionValid.value);
</script>

<style scoped lang="scss">
.pro-badge {
  display: inline-block;
  padding: 0.2em 0.6em;
  border-radius: 100px;
  background: #ffd166;
  color: #1d1d1f;
  font-size: 0.72rem;
  font-weight: 700;
  line-height: 1.2;
  vertical-align: 0.1em;
  white-space: nowrap;
}
</style>
