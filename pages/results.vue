<template>
  <!-- A saved chat's results on a page of their own: /results?chat=<id> can
       be reloaded, bookmarked and come back to (docs/saved-chats.md, "The
       results page"). Rendered in the browser only: it shows nothing but
       what this device keeps. Without ?chat= it is the chat this tab has
       open, which is how Stripe sends a buyer back. -->
  <div class="results-page">
    <ClientOnly>
      <OneTimePurchaseReturn
        :chat="chat"
        :chat-pending="state === 'opening'"
        checkout-source="results_pdf"
      />

      <div class="results-page__shell">
        <NuxtLink
          :to="hub.chatLink(record?.id ?? null)"
          class="results-page__back"
          data-testid="results-back"
        >
          <AppIcon name="mdi-chevron-left" size="20" />
          {{ t("library.yourChats") }}
        </NuxtLink>

        <section
          v-if="state === 'missing'"
          class="results-page__missing"
          data-testid="results-missing"
        >
          <p>{{ t("hub.resultsMissing") }}</p>
          <LandingButton :to="localePath('/chats')">
            {{ t("hub.addTitle") }}
          </LandingButton>
        </section>

        <template v-else>
          <header class="results-page__head">
            <h1 class="results-page__name">
              {{ record ? labels.name(record) : t("homeLanding.resultsTitle") }}
            </h1>
            <p v-if="record" class="results-page__meta">
              {{
                t("hub.messages", { count: hub.count(record.counts.messages) })
              }}{{ range && ` · ${range}` }}
            </p>
            <LibraryStatus
              v-if="opened"
              class="results-page__status"
              :messages="opened.messages"
              :source="opened.source"
              :source-name="opened.sourceName"
              surface="results"
            />
          </header>

          <div id="results" class="results-page__results">
            <div
              v-if="preparing"
              class="results-page__loading"
              role="status"
              data-testid="results-loading"
            >
              <span class="results-page__spinner" aria-hidden="true"></span>
              <span>{{ t("preparingAnalysis") }}</span>
            </div>
            <LazyChartsResults
              v-if="chat && opened"
              :class="{ invisible: preparing }"
              :attachments="opened.attachments"
              :chat="chat"
              :source="opened.source"
              :source-name="opened.sourceName ?? undefined"
              :messenger="opened.messenger"
              :is-valid-subscription="isSubscriptionValid"
              @rendered="preparing = false"
              @another-chat="navigateTo(localePath('/chats'))"
            />
          </div>
        </template>
      </div>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  watch,
} from "vue";
import { storeToRefs } from "pinia";
import OneTimePurchaseReturn from "~/components/ChatVisualization/OneTimePurchaseReturn.vue";
import { analyticsChat } from "~/composables/useAnalytics";
import type {
  ChatAttachment,
  ChatMessage,
  ChatSource,
  Messenger,
  SharedChatState,
} from "~/composables/useChatTool";
import { useHub } from "~/composables/useHub";
import {
  useLibrary,
  useSavedChatLabels,
  type SavedChat,
} from "~/composables/useLibrary";
import { useSubscriptionStore } from "~/stores/subscription";
import { loadChatSession, saveChatSession } from "~/utils/chatSession";
import { chatMessenger } from "~/utils/messengers/supported";
import { nextPaint } from "~/utils/nextPaint";

/** What is on screen: a saved chat, or the tab's copy of one just forgotten. */
interface Shown {
  messages: ChatMessage[];
  attachments: ChatAttachment[];
  source: ChatSource | null;
  sourceName: string | null;
  messenger?: Messenger;
  chat?: SavedChat;
}

const { t } = useI18n();
const localePath = useLocalePath();
const route = useRoute();
const library = useLibrary();
const labels = useSavedChatLabels();
const hub = useHub();
const { isSubscriptionValid } = storeToRefs(useSubscriptionStore());
// By key, like useLibrary: composables/useChatTool.ts brings the parser.
const sharedChat = useState<SharedChatState | null>("shared_chat_data");

useHead({
  title: () => t("homeLanding.resultsTitle"),
  meta: [{ name: "robots", content: "noindex" }],
});

const state = ref<"opening" | "open" | "missing">("opening");
/** The charts are still being laid out, seconds on a long chat. */
const preparing = ref(true);
const opened = shallowRef<Shown | null>(null);
// The chart maths' own class (utils/transformChatData.js), untyped.
const chat = shallowRef<any>(null);

const wanted = computed(() =>
  typeof route.query.chat === "string" ? route.query.chat : null,
);
/** The saved chat's record as it is now: the reader may just have said who they are. */
const record = computed(
  () => library.chatById(opened.value?.chat?.id) ?? opened.value?.chat ?? null,
);
const range = computed(() => (record.value ? labels.range(record.value) : ""));

async function find(): Promise<Shown | null> {
  await library.load();
  const id = wanted.value;
  // Opened by its address: a reload of the tab's own chat isn't counted again.
  if (id && id !== library.activeId.value) {
    return library.chatById(id)
      ? library.open(id, { source: "results" })
      : null;
  }
  const active = await library.restoreActive();
  if (active || id) return active;
  // "Don't keep" and then a purchase: only the tab's copy is left.
  const session = loadChatSession();
  if (!session?.messages?.length || session.sample) return null;
  return {
    messages: session.messages,
    attachments: session.attachments ?? [],
    source: session.source ?? null,
    sourceName: session.sourceName ?? null,
    messenger: session.messenger,
  };
}

// Another chat's address while one is still opening: the last one wins.
let run = 0;
async function show() {
  const mine = ++run;
  state.value = "opening";
  preparing.value = true;
  const found = await find();
  if (mine !== run) return;
  if (!found) {
    opened.value = null;
    chat.value = null;
    state.value = "missing";
    return;
  }
  // The placeholder first, painted: the chart maths holds the page.
  await nextPaint();
  const [{ Chat }, { withKeptMedia }] = await Promise.all([
    import("~/utils/transformChatData"),
    import("~/composables/useKeptMedia"),
  ]);
  const full = await withKeptMedia(found);
  if (mine !== run) return;
  const built = new Chat(full.messages);
  built.messenger = full.messenger;
  built.me = full.chat?.me ?? null;
  opened.value = full;
  chat.value = built;
  state.value = "open";
  // What a tool opened from here goes on with, and a full page load restores.
  sharedChat.value = {
    messages: full.messages,
    attachments: full.attachments,
    sourceName: full.sourceName ?? undefined,
    source: full.source ?? undefined,
    messenger: full.messenger,
  };
  saveChatSession(full);
  analyticsChat.chatAnalyzed(
    built.numPersonsInChat,
    built.numPersonsInChat > 2,
    chatMessenger(full),
  );
}

const router = useRouter();
let leave = () => {};
onMounted(async () => {
  // The prerendered page mounts before the address's ?chat= is on the route.
  await router.isReady();
  void show();
  // Another chat's address; not when Stripe's parameters are taken out of it.
  leave = watch(wanted, (id) => {
    if (id) void show();
  });
});
onBeforeUnmount(() => {
  run += 1;
  leave();
});
</script>

<style lang="scss" scoped>
.results-page {
  min-height: 100vh;
  background: $wa-surface-light;
  color: $wa-ink;
}

.results-page__shell {
  max-width: $wa-shell-width;
  margin: 0 auto;
  padding: 0.5rem 1rem 3rem;

  @media (min-width: 960px) {
    padding: 1.25rem 1.5rem 4rem;
  }
}

.results-page__back {
  display: inline-flex;
  align-items: center;
  gap: 0.15rem;
  min-height: 44px;
  color: $wa-accent-dark;
  font-weight: 700;
  text-decoration: none;
}

.results-page__head {
  margin-bottom: 1.25rem;
  text-align: center;
}

.results-page__name {
  font-size: clamp(1.7rem, 5vw, 2.4rem);
  font-weight: 700;
  line-height: 1.15;
  overflow-wrap: anywhere;
}

.results-page__meta {
  margin-top: 0.3rem;
  font-size: 0.9rem;
  color: $wa-ink-muted;
}

.results-page__status {
  margin-top: 0.5rem;
}

// A screen tall, so the footer stays out of view until the results push it.
.results-page__results {
  position: relative;
  min-height: 100vh;
  scroll-margin-top: calc(var(--wa-header-height) + 1rem);
}

// Over the results rather than above them, so they don't jump up when it goes.
.results-page__loading {
  position: absolute;
  inset-inline: 0;
  top: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 4rem 1rem;
  font-weight: 600;
}

.results-page__spinner {
  width: 1.5rem;
  height: 1.5rem;
  border: 3px solid $wa-border;
  border-top-color: $wa-accent;
  border-radius: 50%;
  animation: results-spin 0.8s linear infinite;
}

@keyframes results-spin {
  to {
    transform: rotate(360deg);
  }
}

.results-page__missing {
  display: grid;
  justify-items: center;
  gap: 1.25rem;
  max-width: 32rem;
  margin: 3rem auto;
  text-align: center;
}
</style>
