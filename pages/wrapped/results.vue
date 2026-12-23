<template>
  <!-- Only in the browser: the story lives in this tab's storage, so the
       prerendered page can only be the empty state, and hydrating over it on
       a phone reload left its styling behind (the story shifted and cut off). -->
  <ClientOnly>
    <div
      v-if="shareErrorMessage"
      class="mx-auto mt-6 max-w-lg rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-center text-sm text-rose-100"
    >
      {{ shareErrorMessage }}
    </div>
    <div
      v-else-if="shareLoading"
      class="mx-auto mt-6 max-w-lg rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3 text-center text-sm text-emerald-100"
    >
      {{ t("results.status.loadingSharedStory") }}
    </div>

    <!-- The visitor's own chat, saved on this device: say so, with the way
       out (a shared story is someone else's, and isn't saved here; the
       sample is nobody's). -->
    <LibraryStatus
      v-if="result && !shareLoading && !isSharedStory && !isSample"
      :chat-id="activeId"
      surface="wrapped"
      class="mb-4"
    />

    <WrappedStoryCarousel
      v-if="result"
      :slides="slides"
      :duration="6500"
      :start-at="startAt"
    />

    <!-- Without an analysis the carousel used to play all eleven slides empty —
       an emoji card with two quote marks and nothing between them, a dangling
       "from". Say so, with the way to the upload, and show what it makes. -->
    <div v-else-if="isEmpty" class="no-story" data-testid="wrapped-empty">
      <div class="no-story__copy">
        <h1 class="no-story__title">{{ t("results.status.emptyTitle") }}</h1>
        <!-- Paid for the AI slides, but this tab has no story any more. -->
        <p v-if="paidWithoutStory" class="no-story__text" role="status">
          {{ t("results.story.ai.saved") }}
        </p>
        <p v-else class="no-story__text">{{ t("results.status.emptyText") }}</p>
        <LandingButton
          :to="localePath(wrappedLandingLocation(route.query.messenger))"
        >
          {{ t("results.status.emptyCta") }}
        </LandingButton>
        <button
          type="button"
          class="no-story__sample"
          :disabled="isLoading"
          @click="loadSample('button')"
        >
          <AppIcon name="mdi-play-circle-outline" size="18" />
          {{ t("uploadFlow.sampleWrapped") }}
        </button>
        <p v-if="sampleFailed" class="no-story__error" role="alert">
          {{ t("upload.sampleFailed") }}
        </p>
      </div>
      <WrappedStoryPreview @open="loadSample('cards')" />
    </div>
  </ClientOnly>
</template>

<script lang="ts" setup>
import { computed, onMounted, provide, reactive, ref, watch } from "vue";
import { storeToRefs } from "pinia";
import { wrappedLandingLocation } from "~/utils/messengers/supported";
import { useStatsStore } from "~/stores/wrapped/stats";
import { useUserDataStore } from "~/stores/wrapped/userDataStore";
import { hasShareInfo, parseShareInfo } from "~/utils/wrapped/sharing/param";
import { useI18n } from "vue-i18n";
import { useLibrary } from "~/composables/useLibrary";
import { useWrappedSample } from "~/composables/useWrappedSample";
import { STORY_CONTEXT, type StorySlide } from "~/utils/wrapped/story";
import {
  readPictureConsent,
  rememberPictureConsent,
  startWrappedPicture,
  type StoryOnDevice,
} from "~/utils/wrapped/picture";
import {
  PICTURE_TEST,
  arrivalRef,
  assignPictureArm,
  getsPicture,
} from "~/utils/wrapped/pictureTest";
import Cover from "~/components/wrapped/Stories/Cover.vue";
import FirstMessages from "~/components/wrapped/Stories/FirstMessages.vue";
import Total from "~/components/wrapped/Stories/Total.vue";
import Guess from "~/components/wrapped/Stories/Guess.vue";
import Clock from "~/components/wrapped/Stories/Clock.vue";
import Podium from "~/components/wrapped/Stories/Podium.vue";
import TextingAge from "~/components/wrapped/Stories/TextingAge.vue";
import Records from "~/components/wrapped/Stories/Records.vue";
import Roles from "~/components/wrapped/Stories/Roles.vue";
import Words from "~/components/wrapped/Stories/Words.vue";
import Rhythm from "~/components/wrapped/Stories/Rhythm.vue";
import Funniest from "~/components/wrapped/Stories/Funniest.vue";
import SoftSide from "~/components/wrapped/Stories/SoftSide.vue";
import LeftOnRead from "~/components/wrapped/Stories/LeftOnRead.vue";
import Chemistry from "~/components/wrapped/Stories/Chemistry.vue";
import Stuff from "~/components/wrapped/Stories/Stuff.vue";
import AiAwards from "~/components/wrapped/Stories/AiAwards.vue";
import AiChapters from "~/components/wrapped/Stories/AiChapters.vue";
import AiForecast from "~/components/wrapped/Stories/AiForecast.vue";
import Finale from "~/components/wrapped/Stories/Finale.vue";
import { useSubscriptionStore } from "~/stores/subscription";
import {
  aiSlidesState,
  makeSlides,
  openStorySlides,
  prepareSample,
  rememberSlidesPurchase,
  slidesPurchase,
} from "~/utils/wrapped/aiSlides";
import {
  analyticsEcommerce,
  analyticsWrapped,
} from "~/composables/useAnalytics";

definePageMeta({
  layout: "wrapped",
});

const route = useRoute();
const router = useRouter();

const statsStore = useStatsStore();
const { result, isLoading, isSample, me } = storeToRefs(statsStore);
const { loadSample, sampleFailed } = useWrappedSample();
const userDataStore = useUserDataStore();
const library = useLibrary();
const { activeId } = library;

const { t } = useI18n();
const localePath = useLocalePath();

useSeoMeta({
  title: () => t("wrappedSeo.resultsTitle"),
  description: () => t("wrappedSeo.resultsDescription"),
  // Someone's own story, from their own upload: nothing for a search engine.
  // The sitemap leaves it out already (config/routes.js).
  robots: "noindex, follow",
});

const shareLoading = ref(false);
const shareErrorKey = ref<string | null>(null);
const shareErrorMessage = computed(() =>
  shareErrorKey.value ? t(shareErrorKey.value) : "",
);

// Off on the live site for now (nuxt.config.js).
const { wrappedAi } = useRuntimeConfig().public;
const aiOffered = computed(
  () => !!wrappedAi && !isSharedStory.value && !isSample.value,
);

// Nothing to tell a story about: no analysis in the store, and no share link
// still on its way in.
const isEmpty = computed(
  () => !result.value && !shareLoading.value && !shareErrorKey.value,
);

const isSharedStory = computed(
  () => !!buildSearchFromHash() || !!route.query.key,
);

/** The share link's id and key, which live in the URL fragment. */
const buildSearchFromHash = () =>
  hasShareInfo(route.hash) ? route.hash : null;

/**
 * Links shared before the key moved to the fragment carry it in the query,
 * where analytics and error reporting would record it. Move it over before
 * anything reads the URL.
 */
const moveLegacyKeyToHash = () => {
  const { uuid, iv, key, ...rest } = route.query;
  if (
    typeof uuid !== "string" ||
    typeof iv !== "string" ||
    typeof key !== "string"
  ) {
    return false;
  }
  router.replace({
    query: rest,
    // Raw values: the router percent-encodes the hash itself, and encoding
    // them here too would double it.
    hash: `#uuid=${uuid}&iv=${iv}&key=${key}`,
  });
  return true;
};

provide(STORY_CONTEXT, {
  isShared: isSharedStory,
  isSample: computed(() => isSample.value),
  guesses: reactive({}),
  // Declared below, with the picture it asks about; read once a slide mounts.
  get picture() {
    return picture;
  },
  get pictureArm() {
    return ownArm;
  },
  get ai() {
    return ai;
  },
  get me() {
    return reader;
  },
});

/**
 * The story, built from what this chat has to tell. A slide whose numbers
 * are missing is left out instead of shown empty: a chat without emoji gets
 * no podium, a note-to-self no "who texts more", and a story shared before
 * the 2026 numbers existed plays the slides it has data for.
 */
const slides = computed<StorySlide[]>(() => {
  const data = result.value;
  if (!data) return [];
  const highlights = data.getHighlights ?? null;
  const people = highlights?.people ?? [];
  const emojis = data.getMostUsedEmojis?.globalTop5Emojis ?? [];
  const months = Object.values(data.getNumberOfMessagesPerMonth ?? {});
  const list: StorySlide[] = [{ name: "Cover", component: Cover }];
  const add = (name: string, component: StorySlide["component"], extra = {}) =>
    list.push({ name, component, ...extra });

  if (Object.keys(data.getFirstMessages ?? {}).length) {
    add("FirstMessages", FirstMessages);
  }
  if (highlights) {
    add("Total", Total);
    if (people.length > 1 && people[0].messages > people[1].messages) {
      add("GuessTalker", Guess, { props: { kind: "talker" } });
    }
    add("Clock", Clock);
  }
  if (emojis.length >= 3 && emojis[0].count > emojis[1].count) {
    add("GuessEmoji", Guess, { props: { kind: "emoji" } });
  }
  if (emojis.length) add("Podium", Podium);
  if (highlights) {
    // Who's funnier, then the joke: only when the laughs have a clear winner.
    const laughs = people
      .map((person) => person.laughsCaused ?? 0)
      .sort((a, b) => b - a);
    if (people.length > 1 && laughs[0] >= 5 && laughs[0] > laughs[1]) {
      add("GuessFunny", Guess, { props: { kind: "funny" } });
    }
    if (highlights.funniest) {
      add("Funniest", Funniest, { duration: 8000 });
    }
    if (people.some((person) => person.age !== null)) {
      // The slides with a card to share get the time to reach for it.
      add("TextingAge", TextingAge, { duration: 12000 });
    }
    const said = people.reduce(
      (sum, person) =>
        sum + Object.values(person.phrases ?? {}).reduce((a, b) => a + b, 0),
      0,
    );
    if (said >= 5) add("SoftSide", SoftSide, { duration: 9000 });
    add("Records", Records, { duration: 9000 });
    if (people.filter((person) => person.medianReplyMin !== null).length > 1) {
      add("GuessReplier", Guess, { props: { kind: "replier" } });
    }
    if (highlights.burst || highlights.waited) {
      add("LeftOnRead", LeftOnRead, { duration: 9000 });
    }
    if (highlights.chemistry) {
      add("Chemistry", Chemistry, { duration: 12000 });
    }
    if (people.some((person) => person.role)) {
      add("Roles", Roles, { duration: 12000 });
    }
    if (people.some((person) => person.words3.length)) {
      add("Words", Words, { duration: 8000 });
    }
    const stuff = highlights.stuff;
    if (stuff) {
      const sent = Object.entries(stuff)
        .filter(([kind]) => kind !== "deleted" && kind !== "edited")
        .reduce((sum, [, count]) => sum + count, 0);
      if (sent >= 5 || stuff.deleted > 0) {
        add("Stuff", Stuff, { duration: 8000 });
      }
    }
  }
  if (months.some((perMonth) => Object.keys(perMonth).length)) {
    add("Rhythm", Rhythm, { duration: 8000 });
  }
  // The AI's slides, or what they are and cost, after everything that is
  // free. Only on the reader's own story.
  if (highlights && aiOffered.value) {
    const ready = aiSlidesState.value === "ready";
    add("AiAwards", AiAwards, { duration: 14000 });
    if (ready) {
      add("AiChapters", AiChapters, { duration: 14000 });
      add("AiForecast", AiForecast, { duration: 12000 });
    }
  }
  add("Finale", Finale);
  return list;
});

const loadSharedStory = async () => {
  // The replace re-triggers the watcher with the key in the hash.
  if (moveLegacyKeyToHash()) {
    shareLoading.value = true;
    return;
  }
  const queryString = buildSearchFromHash();
  if (!queryString) {
    shareErrorKey.value = null;
    shareLoading.value = false;
    return;
  }

  shareLoading.value = true;
  shareErrorKey.value = null;

  try {
    const shareInfo = parseShareInfo(queryString);
    const loadedData = await userDataStore.loadData(shareInfo);
    result.value = loadedData;
    // Whatever was open in this tab before, this is somebody's real chat,
    // and the reader isn't known to be anyone in it.
    isSample.value = false;
    me.value = null;
  } catch (error) {
    console.error("Failed to load shared story", error);
    shareErrorKey.value = "results.status.decryptError";
  } finally {
    shareLoading.value = false;
  }
};

watch(
  () => route.fullPath,
  () => {
    loadSharedStory();
  },
  { immediate: true },
);

// The illustrated picture of the reader's own story (utils/wrapped/picture.ts).
// Asked once, on the first slide; on yes it is drawn while they watch, so it
// is usually ready by the finale. Never for someone else's story or the
// sample.
const { $functions } = useNuxtApp();
const { locale } = useI18n();
const pictureConsent = ref<boolean | null>(null);
const ownStory = computed(
  () => !!result.value && !isSharedStory.value && !isSample.value,
);
// The picture test (utils/wrapped/pictureTest.js): half of the readers of
// their own story get the question and the picture, half the plain card.
const pictureArm = ref<string | null>(null);
const ownArm = computed(() => (ownStory.value ? pictureArm.value : null));
// After a reload the upload's messages are gone from memory; the chat is
// saved on this device as the tab's active one, unless the reader said
// "Don't keep". The picture reads it only if it is this story's chat, and
// is kept with it once drawn, so a reload shows it again instead of
// drawing another.
const onDevice: StoryOnDevice = {
  chat: async () => (await library.restoreActive())?.messages ?? null,
  picture: (messages, key) => library.sharePicture(messages, key),
  keep: (messages, key, picture) =>
    void library.keepSharePicture(messages, key, picture),
};
const drawPicture = () => {
  const highlights = result.value?.getHighlights;
  const arm = ownArm.value;
  if (import.meta.client && arm && getsPicture(arm) && highlights) {
    void startWrappedPicture($functions, highlights, locale.value, onDevice);
  }
};
watch(
  result,
  () => {
    if (!import.meta.client || !ownStory.value) return;
    pictureConsent.value = readPictureConsent();
    // Drawn on the first own story; who answered the question before the
    // test keeps the picture.
    const { arm, assigned } = assignPictureArm({
      answeredBefore: pictureConsent.value !== null,
    });
    pictureArm.value = arm;
    analyticsWrapped.pictureTest(PICTURE_TEST, arm, assigned);
    if (pictureConsent.value) drawPicture();
  },
  { immediate: true },
);
const picture = {
  ask: computed(
    () =>
      !!ownArm.value &&
      getsPicture(ownArm.value) &&
      pictureConsent.value === null,
  ),
  answer: (granted: boolean) => {
    pictureConsent.value = granted;
    rememberPictureConsent(granted);
    if (granted) drawPicture();
  },
};

// The AI slides (utils/wrapped/aiSlides.ts), for Pro or bought once.
const subscriptionStore = useSubscriptionStore();
const { isSubscriptionValid } = storeToRefs(subscriptionStore);
const highlightsNow = () => result.value?.getHighlights ?? null;
const runSlides = (bought = false) => {
  const highlights = highlightsNow();
  if (!highlights || !ownStory.value) return;
  const { getEmail: email, getSubscriptionId: subscriptionId } =
    subscriptionStore;
  // Just paid for: use that, even with a login.
  const login =
    !bought && isSubscriptionValid.value && email && subscriptionId
      ? { email, subscriptionId }
      : null;
  void makeSlides(
    $functions,
    highlights,
    locale.value,
    login,
    onDevice.chat,
    bought,
  );
};
const ai = {
  subscribed: computed(() => isSubscriptionValid.value),
  purchased: () => !!slidesPurchase(highlightsNow()),
  make: () => runSlides(),
  prepare: async () => {
    const highlights = highlightsNow();
    return !!highlights && !!(await prepareSample(highlights, onDevice.chat));
  },
};
if (import.meta.client) {
  watch(
    result,
    () => {
      const highlights = highlightsNow();
      if (highlights && ownStory.value) openStorySlides(highlights);
    },
    { immediate: true },
  );
}
// Back from Stripe, paid or not: on to the slide the checkout began on.
// Watched, not read once: this prerendered page starts without its query,
// which comes back only after hydration.
const startAt = ref("");
const paid = ref(false);
const paidWithoutStory = computed(() => paid.value && isEmpty.value);
if (import.meta.client) {
  watch(
    () => [route.query.wrapped_session, route.query.wrapped_ai],
    ([session, back]) => {
      if (typeof session === "string" && session) {
        // The query can come back once more while the page hydrates.
        if (paid.value) return;
        startAt.value = "AiAwards";
        paid.value = true;
        rememberSlidesPurchase(session);
        runSlides(true);
      } else if (back === "back") {
        startAt.value = "AiAwards";
        analyticsEcommerce.checkoutCancelled("wrapped_ai");
      } else {
        return;
      }
      // Not left in the address: a reload would run it again, and the session
      // is the proof of payment.
      const query = { ...route.query };
      delete query.wrapped_session;
      delete query.wrapped_ai;
      router.replace({ query, hash: route.hash });
    },
    { immediate: true },
  );
}

// Who the reader is, as they answered "Which one is you?" in the upload box,
// so the slides can mark them as "you". Never on a shared story or the
// sample: the reader isn't anyone in those.
const reader = {
  name: computed(() => (ownStory.value ? me.value : null)),
};

onMounted(() => {
  // `arrivalRef`: the tag of the shared link this visit came in on, kept
  // as the app started (plugins/wrapped-share-ref.client.js). Sent only
  // with a shared story: a new Wrapped is counted at its upload.
  // A legacy link may still be on its way from the query to the hash.
  analyticsWrapped.resultsViewed(
    !!(buildSearchFromHash() || route.query.key),
    ownArm.value,
    arrivalRef(),
  );
});
</script>

<style scoped>
.no-story {
  display: grid;
  gap: 2.5rem;
  max-width: 62rem;
  margin: 0 auto;
  padding: 1.5rem 0 3rem;
  text-align: center;
}

.no-story__copy {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.no-story__title {
  margin: 0;
  color: #f5f5f7;
  font-size: clamp(1.9rem, 4vw, 3rem);
  font-weight: 700;
  line-height: 1.1;
}

.no-story__text {
  max-width: 28rem;
  margin: 0.75rem 0 1.5rem;
  color: rgba(245, 245, 247, 0.7);
}

.no-story__sample {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.75rem;
  padding: 0.6rem 1rem;
  border: none;
  background: none;
  color: #60d8bd;
  font-weight: 600;
  cursor: pointer;
}

.no-story__sample:disabled {
  opacity: 0.5;
}

.no-story__error {
  color: #ffb4a8;
}

@media (min-width: 900px) {
  .no-story {
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 3rem 0 4rem;
    text-align: start;
  }

  .no-story__copy {
    align-items: flex-start;
  }

  .no-story__sample {
    padding-inline-start: 0;
  }
}
</style>
