<template>
  <div class="rating">
    <p v-if="sent" class="rating__thanks" role="status">
      {{ t("toolsAi.ratingThanks") }}
    </p>
    <template v-else>
      <p class="rating__q">{{ t("toolsAi.ratingQuestion") }}</p>
      <div class="rating__row">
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
          :class="{ 'chip--on': down }"
          :aria-label="t('toolsAi.ratingDown')"
          :aria-expanded="down"
          @click="down = true"
        >
          👎
        </button>
      </div>
      <div v-if="down" class="rating__row">
        <button
          v-for="reason in REASONS"
          :key="reason"
          type="button"
          class="chip"
          @click="send('down', reason)"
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

/** Under a reading on the analyzer (not a share link): did it land? */
const props = defineProps<{ report: AiReport }>();
const { t } = useI18n();

const REASONS = ["generic", "wrong", "nothing_new", "too_short"] as const;
const down = ref(false);
const sent = ref(false);

function send(rating: "up" | "down", reason?: string) {
  if (sent.value) return;
  sent.value = true;
  analyticsTools.aiReadingRated({
    rating,
    reason,
    preview: !!props.report.locked,
    ranOn: props.report.ranOn,
    question: props.report.asked?.preset ?? "none",
  });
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

  &--on {
    background: #1d1d1f;
    border-color: #1d1d1f;
    color: #fff;
  }
}
</style>
