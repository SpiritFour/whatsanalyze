<template>
  <div class="rating">
    <p
      v-if="sent && (rated === 'up' || reasoned)"
      class="rating__thanks"
      role="status"
    >
      {{ t("toolsAi.ratingThanks") }}
    </p>
    <template v-else>
      <p class="rating__q">{{ t("toolsAi.ratingQuestion") }}</p>
      <div v-if="!sent" class="rating__row">
        <button
          type="button"
          class="chip"
          :aria-label="t('toolsAi.ratingUp')"
          @click="send('up')"
        >
          👍
        </button>
        <button
          type="button"
          class="chip"
          :aria-label="t('toolsAi.ratingDown')"
          @click="send('down')"
        >
          👎
        </button>
      </div>
      <div v-else class="rating__row">
        <button
          v-for="reason in REASONS"
          :key="reason"
          type="button"
          class="chip"
          @click="sendReason(reason)"
        >
          {{ t(`toolsAi.ratingReason_${reason}`) }}
        </button>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import type { AiReport } from "~/utils/ai/report";
import { analyticsTools } from "~/composables/useAnalytics";

/**
 * Under a reading on the analyzer (not a share link): did it land? Once per
 * reading: a saved one keeps its vote (`rated`), so a reopened reading is
 * asked only until it is rated.
 */
const props = defineProps<{ report: AiReport; reopened: boolean }>();
const emit = defineEmits<{ rated: ["up" | "down"] }>();
const { t } = useI18n();

const REASONS = ["generic", "wrong", "nothing_new", "too_short"] as const;
const sent = ref(false);
const rated = ref<"up" | "down" | null>(null);
const reasoned = ref(false);
const context = () => ({
  preview: !!props.report.locked,
  ranOn: props.report.ranOn,
  question: props.report.asked?.preset ?? "none",
  reopened: props.reopened,
});

// The thumb is sent at once, so a 👎 counts even if no reason is picked.
function send(rating: "up" | "down") {
  if (sent.value) return;
  sent.value = true;
  rated.value = rating;
  analyticsTools.aiReadingRated({ rating, ...context() });
  emit("rated", rating);
}

function sendReason(reason: string) {
  if (reasoned.value) return;
  reasoned.value = true;
  analyticsTools.aiReadingRatedReason({ reason, ...context() });
}
</script>

<style scoped lang="scss">
.rating {
  display: grid;
  gap: 0.6rem;
  justify-items: start;
}
.rating__q,
.rating__thanks {
  font-weight: 600;
  color: #1d1d1f;
}
.rating__row {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.chip {
  min-height: 44px;
  border: 1px solid rgba(29, 29, 31, 0.18);
  border-radius: 100px;
  padding: 0.45rem 0.9rem;
  font-size: 0.9rem;
  color: #1d1d1f;
  background: #fff;
  cursor: pointer;
}
</style>
