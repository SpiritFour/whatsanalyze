<template>
  <!-- One analyzer, two views of the same chat: what is counted on the
       device, and what the AI reads in it. Over the results, and over the
       sample on the home page. The panels are the caller's:
       `<prefix>-panel-<id>`, labelled by `<prefix>-tab-<id>`. -->
  <div
    class="results-tabs"
    role="tablist"
    :aria-label="t('resultsTabs.label')"
    @keydown.left.prevent="other"
    @keydown.right.prevent="other"
  >
    <button
      v-for="item in TABS"
      :id="`${prefix}-tab-${item.id}`"
      :key="item.id"
      type="button"
      role="tab"
      class="results-tabs__tab"
      :aria-selected="modelValue === item.id"
      :aria-controls="`${prefix}-panel-${item.id}`"
      :tabindex="modelValue === item.id ? 0 : -1"
      :data-testid="`${prefix}-tab-${item.id}`"
      @click="open(item.id)"
    >
      <AppIcon :name="item.icon" size="20" />
      {{ t(`resultsTabs.${item.id}`) }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { nextTick } from "vue";

export type ResultsTab = "statistics" | "ai";

const props = defineProps<{ modelValue: ResultsTab; prefix: string }>();
const emit = defineEmits<{ "update:modelValue": [ResultsTab] }>();
const { t } = useI18n();

const TABS: { id: ResultsTab; icon: string }[] = [
  { id: "statistics", icon: "mdi-chart-box-outline" },
  { id: "ai", icon: "mdi-creation-outline" },
];

function open(id: ResultsTab) {
  if (id !== props.modelValue) emit("update:modelValue", id);
}

/** The arrow keys: the other tab, with the focus on it. */
function other() {
  const id = props.modelValue === "ai" ? "statistics" : "ai";
  open(id);
  void nextTick(() =>
    document.getElementById(`${props.prefix}-tab-${id}`)?.focus(),
  );
}
</script>

<style scoped lang="scss">
.results-tabs {
  display: flex;
  gap: 0.25rem;
  max-width: 30rem;
  margin: 0 auto 1.75rem;
  padding: 0.25rem;
  border-radius: 100px;
  background: rgba(29, 29, 31, 0.07);

  &__tab {
    flex: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.45rem;
    min-height: 44px;
    padding: 0.4rem 0.8rem;
    border-radius: 100px;
    color: rgba(29, 29, 31, 0.72);
    font-weight: 600;
    line-height: 1.2;
    cursor: pointer;

    &[aria-selected="true"] {
      background: #fff;
      color: #1d1d1f;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
  }
}
</style>
