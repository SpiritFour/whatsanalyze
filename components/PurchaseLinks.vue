<template>
  <!-- What a buyer can read before paying, one next to every buy button.
       A new tab: the chat loaded on this page would be gone otherwise. -->
  <div class="purchase-links" data-purchase-links>
    <NuxtLink
      v-for="{ hash, label } in links"
      :key="hash"
      :to="localePath({ path: '/impressum', hash })"
      target="_blank"
      >{{ $t(`checkoutConsent.${label}`) }}</NuxtLink
    >
  </div>
</template>

<script setup lang="ts">
const localePath = useLocalePath();

const links = [
  { hash: "#widerruf", label: "withdrawalInfo" },
  { hash: "#kaeufe", label: "terms" },
];
</script>

<style lang="scss" scoped>
// Text color comes from around it: it's on white cards and on Wrapped's dark.
.purchase-links {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  font-size: 0.72rem;
  line-height: 1.45;

  a {
    // Easier to hit on a phone, without taking more room.
    margin-block: -0.3rem;
    padding-block: 0.3rem;
    color: inherit;
    opacity: 0.8;
    text-decoration: underline;
    text-underline-offset: 2px;
  }
}
</style>
