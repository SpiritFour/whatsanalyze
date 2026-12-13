<template>
  <!-- "Your chats": a returning visitor's saved chats, inside the upload
       box (components/upload/ChatUploadBox.vue). Rendered in the browser
       only (the box wraps it in <ClientOnly>), so the prerendered page
       search engines read stays the same. -->
  <section
    v-if="ready && listed.length"
    class="library-chats"
    :class="{ 'library-chats--box': inBox }"
    :aria-labelledby="titleId"
  >
    <header class="library-chats__head">
      <h2 :id="titleId" class="library-chats__title">
        {{ t("library.yourChats") }}
      </h2>
      <button type="button" class="library-chats__chip" @click="openPanel()">
        <AppIcon name="mdi-lock-outline" size="14" />
        {{ t("library.saved") }}
      </button>
    </header>

    <ul class="library-chats__list">
      <li v-for="chat in shown" :key="chat.id" class="library-chats__item">
        <template v-if="confirming !== chat.id">
          <!-- The card of its latest AI reading when one was made, else the
               people's initials -->
          <img
            v-if="pictures[chat.id]"
            class="library-chats__picture"
            :src="pictures[chat.id]!"
            alt=""
            width="1080"
            height="1620"
            loading="lazy"
          />
          <span
            v-else
            class="library-chats__avatar"
            :class="{
              'library-chats__avatar--group': chat.participants.length > 2,
            }"
            aria-hidden="true"
            >{{ initials(chat) }}</span
          >
          <div class="library-chats__info">
            <strong class="library-chats__name">{{ name(chat) }}</strong>
            <span class="library-chats__meta">
              {{ [range(chat), openedAgo(chat)].filter(Boolean).join(" · ") }}
            </span>
          </div>
          <button
            type="button"
            class="library-chats__open"
            :disabled="busy !== null"
            @click="open(chat)"
          >
            {{ t("library.open") }}
          </button>
          <div class="library-chats__more-menu">
            <button
              type="button"
              class="library-chats__dots"
              :aria-label="t('library.more')"
              :aria-expanded="menuFor === chat.id"
              @click.stop="menuFor = menuFor === chat.id ? null : chat.id"
            >
              <AppIcon name="mdi-dots-horizontal" size="20" />
            </button>
            <div
              v-if="menuFor === chat.id"
              class="library-chats__menu"
              role="menu"
              @click.stop
            >
              <button
                v-if="continueIn(chat)"
                type="button"
                role="menuitem"
                :disabled="busy !== null"
                @click="open(chat, continueIn(chat)!.path)"
              >
                {{ t("library.continueIn", { tool: continueIn(chat)!.title }) }}
              </button>
              <button
                type="button"
                role="menuitem"
                class="library-chats__menu-forget"
                @click="
                  menuFor = null;
                  confirming = chat.id;
                "
              >
                {{ t("library.forget") }}
              </button>
            </div>
          </div>
        </template>
        <div v-else class="library-chats__confirm" role="group">
          <span>{{ t("library.forgetConfirm", { name: name(chat) }) }}</span>
          <button
            type="button"
            class="library-chats__forget"
            @click="forget(chat)"
          >
            {{ t("library.forget") }}
          </button>
          <button
            type="button"
            class="library-chats__link"
            @click="confirming = null"
          >
            {{ t("library.cancel") }}
          </button>
        </div>
      </li>
    </ul>

    <button
      v-if="listed.length > LIMIT && !showAll"
      type="button"
      class="library-chats__link library-chats__more"
      @click="showAll = true"
    >
      {{ t("library.showAll", { count: listed.length }) }}
    </button>
  </section>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from "vue";
import { cleanPath } from "~/utils/cleanPath";
import {
  useLibrary,
  useSavedChatLabels,
  type OpenedChat,
  type SavedChat,
} from "~/composables/useLibrary";

const props = withDefaults(
  defineProps<{
    /** Inside the white upload box, rather than on the dark hero. */
    inBox?: boolean;
    /** Where it was opened from, for analytics (library.open). */
    source?: string;
    /** A chat to leave out: the one already on screen. */
    exclude?: string | null;
  }>(),
  { inBox: false, source: "home_list", exclude: null },
);

const emit = defineEmits<{ open: [chat: OpenedChat] }>();
const titleId = useId();

/** Rows shown before "Show all". */
const LIMIT = 3;

const { t } = useI18n();
const localePath = useLocalePath();
const library = useLibrary();
const { chats, ready, openPanel } = library;
const { name, range, openedAgo } = useSavedChatLabels();
const { allTools } = useToolsNav();
const sharedChat = useSharedChat();

const route = useRoute();
const here = computed(() => cleanPath(route.path));

const listed = computed(() =>
  chats.value.filter((chat) => chat.id !== props.exclude),
);
const showAll = ref(false);
const shown = computed(() =>
  showAll.value ? listed.value : listed.value.slice(0, LIMIT),
);
const confirming = ref<string | null>(null);

// The "···" menu of one row: a click anywhere else or Escape closes it.
const menuFor = ref<string | null>(null);
const closeMenu = () => (menuFor.value = null);
const closeOnEscape = (event: KeyboardEvent) => {
  if (event.key === "Escape") closeMenu();
};
onMounted(() => {
  document.addEventListener("click", closeMenu);
  document.addEventListener("keydown", closeOnEscape);
});
onBeforeUnmount(() => {
  document.removeEventListener("click", closeMenu);
  document.removeEventListener("keydown", closeOnEscape);
});

/** Up to two letters for a row: the first two people's, or the name's. */
function initials(chat: SavedChat) {
  const words = chat.participants.length
    ? chat.participants.slice(0, 2)
    : name(chat).split(/\s+/).slice(0, 2);
  return words
    .map((word) => [...word.trim()][0] ?? "")
    .join("")
    .toUpperCase();
}

/** Each shown chat's newest share card, looked up once per chat. */
const pictures = ref<Record<string, string | null>>({});
watch(
  shown,
  (list) => {
    for (const chat of list) {
      if (chat.id in pictures.value) continue;
      pictures.value[chat.id] = null;
      void library.latestSharePicture(chat.id).then((image) => {
        if (image) pictures.value[chat.id] = image;
      });
    }
  },
  { immediate: true },
);
const busy = ref<string | null>(null);

/** Where "Continue" leads: the tool this chat was last used in, if any. */
function continueIn(chat: SavedChat) {
  if (!chat.lastTool || chat.lastTool === "/") return null;
  // "Open" already opens it on this page.
  if (chat.lastTool === here.value) return null;
  if (chat.lastTool === "/wrapped/") {
    return { path: "/wrapped", title: "Wrapped" };
  }
  const tool = allTools.value.find(
    (item) => cleanPath(item.to) === chat.lastTool,
  );
  return tool ? { path: chat.lastTool, title: tool.title } : null;
}

/**
 * Open a saved chat: its results here, or the tool it was last used in,
 * which picks it up from memory without a new upload.
 */
async function open(chat: SavedChat, path?: string) {
  busy.value = chat.id;
  try {
    const opened = await library.open(chat.id, { source: props.source });
    if (!opened) return;
    if (!path) {
      emit("open", opened);
      return;
    }
    sharedChat.value = library.toShared(opened);
    await navigateTo(localePath(path));
  } finally {
    busy.value = null;
  }
}

async function forget(chat: SavedChat) {
  confirming.value = null;
  const { wasOpen } = await library.forget(chat.id);
  // It was on screen too: start this page over without it.
  if (wasOpen) window.location.reload();
}
</script>

<style lang="scss" scoped>
// Inside the upload box, under the drop area: a grey panel of short rows, so
// it reads as its own part and "Select Chat File" stays the one green button.
.library-chats {
  margin: 1.2rem -0.25rem 0;
  padding: 0.7rem 0.8rem 0.35rem;
  border-radius: 14px;
  background: #f3f5f5;
  color: $wa-ink;
  text-align: left;
}

.library-chats__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem;
  margin-bottom: 0.15rem;
}

.library-chats__title {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: $wa-ink-muted;
}

.library-chats__chip {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  padding: 0.15rem 0.4rem;
  border-radius: $wa-radius-pill;
  color: $wa-ink-muted;
  font-size: 0.75rem;
  font-weight: 500;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    color: $wa-ink;
    background: rgba(29, 29, 31, 0.06);
  }
}

.library-chats__list {
  list-style: none;
  margin: 0;
  padding: 0;
}

.library-chats__item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.55rem 0;

  & + & {
    border-top: 1px solid rgba(29, 29, 31, 0.07);
  }
}

.library-chats__avatar,
.library-chats__picture {
  flex: none;
  width: 2.15rem;
  height: 2.15rem;
  border-radius: 50%;
}

.library-chats__avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #dfe9e6;
  color: #1f6f5f;
  font-size: 0.78rem;
  font-weight: 700;

  &--group {
    background: #e8e4f3;
    color: #5b4a9e;
  }
}

.library-chats__picture {
  object-fit: cover;
  object-position: top;
}

.library-chats__info {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1 1 auto;
}

.library-chats__name,
.library-chats__meta {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.library-chats__name {
  font-size: 0.92rem;
  font-weight: 650;
}

.library-chats__meta {
  font-size: 0.78rem;
  color: $wa-ink-muted;
}

.library-chats__open {
  flex: none;
  padding: 0.35rem 0.85rem;
  border-radius: $wa-radius-pill;
  border: 1.5px solid rgba(21, 122, 103, 0.35);
  color: $wa-accent-dark;
  font-size: 0.85rem;
  font-weight: 700;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: rgba(33, 166, 141, 0.1);
    border-color: $wa-accent;
  }

  &:disabled {
    opacity: 0.5;
    cursor: progress;
  }
}

.library-chats__more-menu {
  position: relative;
  flex: none;
}

.library-chats__dots {
  display: flex;
  padding: 0.25rem;
  border-radius: 50%;
  color: $wa-ink-faint;
  cursor: pointer;

  &:hover,
  &:focus-visible,
  &[aria-expanded="true"] {
    color: $wa-ink;
    background: rgba(29, 29, 31, 0.06);
  }
}

.library-chats__menu {
  position: absolute;
  right: 0;
  top: calc(100% + 4px);
  z-index: 5;
  min-width: 11rem;
  padding: 0.3rem;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.18);
  border: 1px solid rgba(29, 29, 31, 0.08);

  button {
    display: block;
    width: 100%;
    padding: 0.5rem 0.7rem;
    border-radius: 8px;
    text-align: start;
    font-size: 0.88rem;
    font-weight: 600;
    color: $wa-ink;
    cursor: pointer;

    &:hover,
    &:focus-visible {
      background: #f3f5f5;
    }
  }

  .library-chats__menu-forget {
    color: #b91c1c;
  }
}

.library-chats__confirm {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem 0.9rem;
  flex: 1 1 100%;
  font-size: 0.9rem;
}

.library-chats__forget {
  padding: 0.4rem 1rem;
  border-radius: $wa-radius-pill;
  background: #b91c1c;
  color: $wa-surface-white;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

.library-chats__link {
  color: $wa-accent-dark;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    text-decoration: underline;
  }
}

.library-chats__more {
  display: block;
  margin: 0.2rem auto 0.3rem;
}
</style>
