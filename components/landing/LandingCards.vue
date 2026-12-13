<template>
  <div class="landing-cards">
    <template v-for="item in items">
      <NuxtLink
        v-if="item.to"
        :key="item.title"
        :to="item.to"
        class="landing-card landing-card--link"
        @click="$emit('select', item)"
      >
        <AppIcon
          v-if="item.icon"
          :name="item.icon"
          class="landing-card__icon"
          size="32"
        />
        <h3 class="landing-card__title">{{ item.title }}</h3>
        <p class="landing-card__text">{{ item.text }}</p>
        <span class="landing-card__more">
          {{ item.linkText || "Open" }}
          <AppIcon name="mdi-arrow-right" size="16" />
        </span>
      </NuxtLink>

      <div v-else :key="item.title" class="landing-card">
        <AppIcon
          v-if="item.icon"
          :name="item.icon"
          class="landing-card__icon"
          size="32"
        />
        <h3 class="landing-card__title">{{ item.title }}</h3>
        <p class="landing-card__text">{{ item.text }}</p>
        <span v-if="item.linkText" class="landing-card__status">
          {{ item.linkText }}
        </span>
      </div>
    </template>
  </div>
</template>

<script>
export default {
  name: "LandingCards",
  props: {
    // [{ icon, title, text, to?, linkText? }]
    items: { type: Array, required: true },
  },
  // A linked card was followed, with the item it came from, so a page can
  // tell which of its cards people pick.
  emits: ["select"],
};
</script>

<style lang="scss" scoped>
.landing-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
  gap: 1.2rem;
  margin-top: clamp(2.2rem, 5vw, 3.6rem);
  text-align: left;
}

.landing-card {
  background: var(--landing-card-bg, #ffffff);
  color: var(--landing-card-fg, #1d1d1f);
  border-radius: 20px;
  padding: 1.8rem 1.6rem;
  box-shadow: var(--landing-card-shadow, none);
  text-decoration: none;
  display: flex;
  flex-direction: column;
}
.landing-card--link {
  cursor: pointer;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.09);
  }
}

.landing-card__icon {
  color: $c-blue-accent;
  margin-bottom: 1rem;
}

.landing-card__title {
  font-size: 1.15rem;
  font-weight: 700;
  line-height: 1.3;
  margin: 0 0 0.6rem;
}

.landing-card__text {
  font-size: 1rem;
  line-height: 1.55;
  color: var(--landing-card-muted, rgba(29, 29, 31, 0.68));
  margin: 0;
}

.landing-card__more {
  margin-top: auto;
  padding-top: 1rem;
  font-weight: 600;
  color: $c-blue-accent;
  display: inline-flex;
  align-items: center;
  gap: 0.3em;
}

.landing-card__status {
  margin-top: auto;
  padding-top: 1rem;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--landing-card-muted, rgba(29, 29, 31, 0.45));
}
</style>
