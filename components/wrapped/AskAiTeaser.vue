<template>
  <div class="mt-5 w-full border-t border-white/15 pt-4">
    <!-- The visitor's own story: their chat is the tab's saved chat, which
         the AI page opens by itself, so it goes straight to the year. -->
    <template v-if="own">
      <NuxtLink
        :to="yearPath"
        class="story-btn story-btn--ghost story-btn--small w-full no-underline"
        data-testid="ai-year"
        @click="analyticsTools.ctaClick('wrapped', 'ai')"
      >
        ✨ {{ t("wrappedAi.button") }}
      </NuxtLink>
      <p class="mt-2 text-xs text-slate-200/70">
        {{ t("wrappedAi.note") }}
      </p>
    </template>
    <template v-else>
      <NuxtLink
        :to="localePath('/tools/ai-chat-analyzer')"
        class="text-sm font-semibold text-emerald-200 no-underline hover:text-emerald-100"
        @click="analyticsTools.ctaClick('wrapped', 'ai')"
      >
        {{ t("askAiCard.title") }} &rarr;
      </NuxtLink>
      <p class="mt-1 text-xs text-slate-200/70">
        {{ t("wrappedAiTeaser.text") }}
      </p>
    </template>
  </div>
</template>

<script lang="ts" setup>
import { computed } from "vue";
import { useI18n } from "vue-i18n";
import { messengerQuery } from "~/utils/messengers/supported";
import { analyticsTools } from "~/composables/useAnalytics";

// AskAiCard, cut down to one line. Its preset chips do not fit under the share
// buttons on the 320x560 card. Somebody else's story keeps the plain link: the
// AI page asks for their own export. The visitor's own story was saved on this
// device as the tab's active chat, so the AI page restores it and only needs
// the question (?ask=year, read in pages/tools/ai-chat-analyzer.vue).
const props = defineProps<{ own?: boolean }>();
const own = computed(() => props.own);

const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const yearPath = computed(() =>
  localePath({
    path: "/tools/ai-chat-analyzer",
    query: {
      ask: "year",
      source: "wrapped",
      ...messengerQuery(route.query.messenger),
    },
  }),
);
</script>
