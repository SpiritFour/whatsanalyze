<template>
  <WrappedStoryContainer
    theme="ink"
    :eyebrow="t('results.story.finale.eyebrow')"
    :title="t('results.story.finale.title', { year })"
  >
    <!-- The reader's picture, still being drawn: where the card will be,
         its rough versions as they come and how far along it is. -->
    <div
      v-if="pictureDrawing"
      class="finale-card finale-card--drawing story-pop"
      style="--i: 2"
      data-testid="picture-drawing"
      role="progressbar"
      :aria-valuenow="Math.round(pictureProgress * 100)"
      aria-valuemin="0"
      aria-valuemax="100"
      :aria-label="t('results.story.picture.drawing')"
    >
      <img
        v-if="picturePartial"
        :src="picturePartial"
        alt=""
        class="finale-card__partial"
      />
      <div class="finale-progress">
        <div
          class="finale-progress__fill"
          :style="{ width: `${Math.round(pictureProgress * 100)}%` }"
        />
      </div>
    </div>
    <!-- The card that gets posted, as it will look. -->
    <img
      v-else-if="card.previewUrl.value"
      :src="card.previewUrl.value"
      :alt="t('results.story.finale.cardAlt')"
      class="finale-card story-pop"
      style="--i: 2"
      data-testid="share-card"
    />
    <p v-if="pictureDrawing" class="finale-drawing story-in" style="--i: 3">
      🎨 {{ t("results.story.picture.drawing") }}
    </p>
    <!-- Asked for, but not drawn: say so, the classic card is shared -->
    <p
      v-else-if="pictureFailed"
      class="finale-drawing story-in"
      style="--i: 3"
      data-testid="picture-failed"
    >
      {{ t("results.story.picture.failed") }}
    </p>
    <p v-if="score" class="finale-score story-in" style="--i: 4">
      🎯 {{ score }}
    </p>

    <!-- Somebody else's story: why they would want one of their own. -->
    <p
      v-if="isRecipient"
      class="finale-turn story-in"
      style="--i: 4"
      data-testid="your-turn"
    >
      {{ t("results.story.finale.yourTurn") }}
    </p>

    <div class="flex w-full max-w-xs flex-col gap-2">
      <!-- Somebody else's story, or the sample: the next step is their own,
           and the only one. Forwarding someone else's card, saving it or
           asking the AI about a chat that isn't theirs is left out. -->
      <button
        v-if="isGuest"
        type="button"
        class="story-btn story-in"
        style="--i: 5"
        data-testid="make-yours"
        @click="handleMakeYours"
      >
        {{ t("results.story.finale.makeYours") }}
      </button>
      <!-- WhatsApp exports a chat only on the phone. -->
      <p
        v-if="isRecipient && onComputer"
        class="finale-link__note story-in"
        style="--i: 6"
        data-testid="phone-only"
      >
        {{ t("results.story.finale.phoneOnly") }}
      </p>

      <!-- The image: to a status, a story, a chat. -->
      <button
        v-if="card.ready.value && isOwn"
        type="button"
        class="story-btn story-in"
        :class="{ 'finale-waiting': pictureDrawing }"
        :style="
          pictureDrawing
            ? { '--fill': `${Math.round(pictureProgress * 100)}%` }
            : undefined
        "
        style="--i: 5"
        :disabled="card.busy.value || pictureDrawing"
        data-testid="share-image"
        @click="shareCard"
      >
        {{
          pictureDrawing
            ? t("results.story.picture.wait")
            : t("results.story.finale.shareImage")
        }}
      </button>
      <!-- Not waiting for the picture: the classic card, now. -->
      <button
        v-if="pictureDrawing && card.ready.value"
        type="button"
        class="story-btn story-btn--ghost story-btn--small story-in"
        style="--i: 5"
        data-testid="share-without-picture"
        @click="shareCard"
      >
        {{ t("results.story.picture.withoutPicture") }}
      </button>

      <!-- The whole story, guesses included, to the people who are in it:
           straight into WhatsApp, where the chat it is about lives. A real
           link, worked out before the tap, so a phone hands it to the app in
           one tap; the encrypted story uploads as WhatsApp opens. -->
      <template v-if="isOwn">
        <a
          v-if="whatsappHref"
          :href="whatsappHref"
          target="_blank"
          rel="noopener"
          class="story-btn finale-whatsapp story-in"
          style="--i: 6"
          data-testid="whatsapp-link"
          @click="handleWhatsapp"
        >
          <WhatsappGlyph />
          {{ t("results.story.finale.whatsapp") }}
        </a>
        <button
          v-else
          type="button"
          class="story-btn finale-whatsapp story-in"
          style="--i: 6"
          disabled
        >
          <WhatsappGlyph />
          {{ t("results.share.preparing") }}
        </button>
      </template>

      <div v-if="isOwn && card.ready.value" class="flex gap-2">
        <button
          type="button"
          class="story-btn story-btn--ghost story-btn--small story-in flex-1"
          style="--i: 7"
          data-testid="save-image"
          @click="card.save"
        >
          {{ t("results.story.finale.saveImage") }}
        </button>
        <button
          type="button"
          class="story-btn story-btn--ghost story-btn--small story-in flex-1"
          style="--i: 7"
          :disabled="!prepared"
          data-testid="copy-link"
          @click="handleCopy"
        >
          🔒 {{ t("results.story.finale.copyLink") }}
        </button>
      </div>
    </div>

    <!-- The story's link goes with the image unless unticked. Whoever sees
         the post can open the whole story, which the note says. -->
    <div
      v-if="card.ready.value && isOwn && prepared"
      class="finale-link story-in"
      style="--i: 8"
    >
      <label class="finale-toggle">
        <input
          v-model="withLink"
          type="checkbox"
          data-testid="share-with-link"
        />
        {{ t("results.story.finale.withLink") }}
      </label>
      <p v-if="withLink" class="finale-link__note">
        {{ t("results.story.finale.withLinkNote") }}
        <template v-if="onIOS">
          {{ t("results.story.finale.linkCopiedHint") }}
        </template>
      </p>
    </div>

    <label
      v-if="card.ready.value && isOwn"
      class="finale-toggle story-in"
      style="--i: 8"
    >
      <input v-model="hideNames" type="checkbox" />
      {{ t("results.story.finale.hideNames") }}
    </label>

    <p v-if="isSample" class="story-muted story-in text-sm" style="--i: 6">
      {{ t("results.story.finale.sampleNote") }}
    </p>

    <p v-if="statusText" class="finale-status" role="status">
      {{ statusText }}
    </p>
    <!-- On an iPhone the card went alone (shareImage): its link, in one
         tap more, to the same app or anywhere else. -->
    <button
      v-if="linkAfterCard"
      type="button"
      class="story-btn story-btn--small finale-after-card"
      data-testid="send-link-after-card"
      @click="sendLinkAfterCard"
    >
      {{ t("results.story.finale.sendLink") }}
    </button>
    <p
      v-if="shareErrorText"
      class="finale-status finale-status--error"
      role="alert"
    >
      {{ shareErrorText }}
      <button
        v-if="uploadFailed"
        type="button"
        class="finale-retry"
        @click="retryUpload"
      >
        {{ t("results.story.finale.retry") }}
      </button>
    </p>

    <button
      v-if="isOwn"
      type="button"
      class="finale-again story-in"
      style="--i: 9"
      @click="handleAnalyzeAnother"
    >
      {{ t("results.share.buttons.analyzeAnother") }}
    </button>

    <!-- After the story, never in front of it: the way on to the AI. -->
    <WrappedAskAiTeaser v-if="isOwn" />
  </WrappedStoryContainer>
</template>

<script lang="ts" setup>
import { computed, h, onMounted, ref, shallowRef } from "vue";
import { mdiWhatsapp } from "@mdi/js";
import { wrappedLandingLocation } from "~/utils/messengers/supported";
import { useStatsStore } from "~/stores/wrapped/stats";
import { useUserDataStore } from "~/stores/wrapped/userDataStore";
import { serializeShareInfo } from "~/utils/wrapped/sharing/param";
import type { PreparedShare } from "~/utils/wrapped/sharing/firestore";
import { analyticsWrapped } from "~/composables/useAnalytics";
import { useWrappedCard, useWrappedStory } from "~/composables/useWrappedStory";
import { useStoryContext } from "~/utils/wrapped/story";
import { isIOS } from "~/utils/wrapped/shareCard";
import { isMobileDevice } from "~/utils/wrapped/device";
import { arrivalRef, refParam } from "~/utils/wrapped/pictureTest";
import {
  wrappedPicturePartial,
  wrappedPictureProgress,
  wrappedPictureState,
} from "~/utils/wrapped/picture";

const statsStore = useStatsStore();
const userDataStore = useUserDataStore();
const { result, year, isGroup, hideNames, t } = useWrappedStory();
const card = useWrappedCard("summary");
const context = useStoryContext();
const localePath = useLocalePath();
const route = useRoute();

const runtimeConfig = useRuntimeConfig();

/** WhatsApp's mark, drawn in the button's own colour. */
const WhatsappGlyph = () =>
  h(
    "svg",
    {
      viewBox: "0 0 24 24",
      width: 18,
      height: 18,
      fill: "currentColor",
      "aria-hidden": "true",
    },
    [h("path", { d: mdiWhatsapp })],
  );

const isSample = computed(() => context?.isSample.value ?? false);
const isShared = computed(() => context?.isShared.value ?? false);
/** Not the visitor's own chat: what they want next is one of their own. */
const isGuest = computed(() => isSample.value || isShared.value);
const isOwn = computed(() => !isGuest.value);
/** Opened from someone's link: the sample is nobody's. */
const isRecipient = computed(() => isShared.value && !isSample.value);
/** The reader's group in the picture test, on their own story. */
const pictureArm = computed(() => context?.pictureArm?.value ?? null);
/** The reader's picture is still being drawn (utils/wrapped/picture.ts). */
const pictureDrawing = computed(
  () => isOwn.value && wrappedPictureState.value === "drawing",
);
const pictureFailed = computed(
  () => isOwn.value && wrappedPictureState.value === "failed",
);
const pictureProgress = computed(() => wrappedPictureProgress.value);
const picturePartial = computed(() => wrappedPicturePartial.value);

const score = computed(() => {
  const guesses = Object.values(context?.guesses ?? {});
  if (!guesses.length) return "";
  return t("results.story.finale.score", {
    right: guesses.filter((guess) => guess.right).length,
    total: guesses.length,
  });
});

/**
 * The story encrypted and its link worked out on this device, as soon as
 * the last slide is up. Nothing is uploaded until a link is sent.
 */
const prepared = shallowRef<PreparedShare | null>(null);
let upload: Promise<void> | null = null;
const uploadFailed = ref(false);
const shareMessageKey = ref<string | null>(null);
const shareErrorKey = ref<string | null>(null);

const statusText = computed(
  () =>
    (shareMessageKey.value ? t(shareMessageKey.value) : "") ||
    card.statusText.value,
);
const shareErrorText = computed(() =>
  shareErrorKey.value ? t(shareErrorKey.value) : "",
);

const resolveBaseUrl = () => {
  if (import.meta.client && typeof window !== "undefined") {
    return window.location.origin;
  }
  const configured = runtimeConfig.public.baseUrl ?? "";
  return configured.replace(/\/$/, "");
};

/**
 * The key goes in the fragment, which browsers never send anywhere: not to
 * our server, not in a Referer, not in the page URL analytics records. The
 * UTM tags stay in the query so the visit shows up as its own source.
 */
const buildShareUrl = (medium: "social" | "whatsapp" | "card") => {
  if (!prepared.value) return "";
  const base = resolveBaseUrl().replace(/\/$/, "");
  const path = localePath("/wrapped/results");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const fragment = serializeShareInfo(prepared.value.info);
  // With the share image, tagged like the card's own link was, so visits
  // per share stay comparable with the picture and without.
  const shared =
    medium === "card" ? (card.isPicture.value ? "picture" : "plain") : null;
  const content = shared ? `&utm_content=${shared}` : "";
  // The sharer's group in the picture test and what went out with the link
  // (utils/wrapped/pictureTest.js).
  const ref = refParam(pictureArm.value, shared ?? "link");
  return `${base}${normalizedPath}?utm_source=wrapped_share&utm_medium=${medium}${content}${ref}#${fragment}`;
};

const linkText = () =>
  t(
    isGroup.value
      ? "results.story.finale.linkTextGroup"
      : "results.story.finale.linkText",
  );

const whatsappHref = computed(() => {
  if (!prepared.value) return "";
  const message = `${linkText()}\n${buildShareUrl("whatsapp")}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
});

onMounted(async () => {
  if (!isOwn.value || !result.value) return;
  try {
    prepared.value = await userDataStore.prepareShare(result.value);
  } catch (error) {
    console.error("Could not prepare the story link", error);
    shareErrorKey.value = "results.share.messages.unableToPrepare";
  }
});

/** Uploads the prepared story, once; a failed upload can be tried again. */
const startUpload = () => {
  if (!prepared.value) {
    return Promise.reject(new Error("The story link is not ready."));
  }
  if (!upload) {
    uploadFailed.value = false;
    upload = userDataStore.uploadShare(prepared.value).catch((error) => {
      upload = null;
      uploadFailed.value = true;
      shareErrorKey.value = "results.story.finale.uploadFailed";
      throw error;
    });
  }
  return upload;
};

/**
 * The link is followed as tapped, to WhatsApp; the story uploads alongside.
 * Someone who opens the link before the upload is done waits a moment for
 * it (utils/wrapped/sharing/firestore.ts).
 */
const handleWhatsapp = () => {
  shareErrorKey.value = null;
  shareMessageKey.value = null;
  analyticsWrapped.storyShared(
    "whatsapp",
    pictureArm.value,
    buildShareUrl("whatsapp"),
  );
  startUpload().catch((error) =>
    console.error("Could not upload the shared story", error),
  );
};

/**
 * The story's link with the image, unless unticked (on by default). It
 * uploads as the share sheet opens, as for the WhatsApp button, so the
 * link works by the time anyone taps it.
 */
const withLink = ref(true);
const onIOS = ref(false);
/** A computer, where WhatsApp can't export a chat. */
const onComputer = ref(false);
onMounted(() => {
  onIOS.value = isIOS();
  onComputer.value = !isMobileDevice();
});
/** The story link that didn't go with the card just shared on an iPhone. */
const linkAfterCard = ref("");
const shareCard = async () => {
  shareErrorKey.value = null;
  shareMessageKey.value = null;
  linkAfterCard.value = "";
  const link =
    isOwn.value && withLink.value && prepared.value
      ? buildShareUrl("card")
      : "";
  if (link) {
    startUpload().catch((error) =>
      console.error("Could not upload the shared story", error),
    );
  }
  const outcome = await card.share(
    link ? { link, text: `${linkText()}\n${link}` } : undefined,
  );
  if (link && outcome === "shared" && isIOS()) linkAfterCard.value = link;
};

/**
 * The same link as the card's (copied in that tap too), with its message,
 * through the share sheet: WhatsApp, or wherever the card went. It is
 * counted as the card's link, so its visits count for that share.
 */
const sendLinkAfterCard = async () => {
  const link = linkAfterCard.value;
  if (!link) return;
  const text = `${linkText()}\n${link}`;
  try {
    if (typeof navigator.share === "function") {
      await navigator.share({ text });
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, "_blank");
    }
  } catch (error) {
    if ((error as Error)?.name !== "AbortError") {
      console.error("Could not share the story link", error);
    }
    return;
  }
  linkAfterCard.value = "";
  analyticsWrapped.storyShared("after_card", pictureArm.value, link);
};

/**
 * The clipboard API first. Some in-app browsers, the ones links from other
 * apps open in, refuse it; the older copy command still works there, inside
 * the same tap.
 */
const copyToClipboard = async (text: string) => {
  if (!import.meta.client) return;
  try {
    await navigator.clipboard.writeText(text);
    return;
  } catch (error) {
    console.warn("Clipboard API refused, copying the older way", error);
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  // Read-only, so iOS does not raise the keyboard for it.
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  textarea.setSelectionRange(0, text.length);
  const copied = document.execCommand("copy");
  document.body.removeChild(textarea);
  if (!copied) throw new Error("The browser refused to copy the link.");
};

/** Copied first, inside the tap, which Safari asks of the clipboard. */
const handleCopy = async () => {
  shareErrorKey.value = null;
  shareMessageKey.value = null;
  const url = buildShareUrl("social");
  if (!url) return;
  try {
    await copyToClipboard(url);
  } catch (error) {
    console.error("Could not copy the story link", error);
    shareErrorKey.value = "results.share.messages.unableToPrepare";
    return;
  }
  analyticsWrapped.storyShared("copy", pictureArm.value, url);
  try {
    await startUpload();
    shareMessageKey.value = "results.share.messages.linkCopied";
  } catch (error) {
    console.error("Could not upload the shared story", error);
  }
};

const retryUpload = async () => {
  shareErrorKey.value = null;
  try {
    await startUpload();
    shareMessageKey.value = "results.story.finale.uploaded";
  } catch (error) {
    console.error("Could not upload the shared story", error);
  }
};

/** Back to the Wrapped upload, not the analyzer's home page. */
const toWrappedUpload = async () => {
  statsStore.$reset();
  await navigateTo(localePath(wrappedLandingLocation(route.query.messenger)));
};

/**
 * "Make your own Wrapped", after somebody else's story or the sample. On
 * somebody else's, the upload opens over the story, at the export steps
 * (pages/wrapped/results.vue); closed, the story is still there.
 */
const handleMakeYours = async () => {
  analyticsWrapped.makeYours(
    isShared.value ? "shared" : "sample",
    arrivalRef(),
  );
  if (isRecipient.value && context?.makeYours) {
    context.makeYours();
    return;
  }
  await toWrappedUpload();
};

/** "Analyze another chat", after the visitor's own story. */
const handleAnalyzeAnother = async () => {
  analyticsWrapped.makeYours("own", arrivalRef());
  await toWrappedUpload();
};
</script>

<style scoped>
.finale-drawing {
  margin: 0 0 0.3rem;
  font-size: 0.85rem;
  opacity: 0.85;
}

.finale-card--drawing {
  position: relative;
  overflow: hidden;
  background: linear-gradient(
    110deg,
    rgb(255 255 255 / 0.06) 30%,
    rgb(255 255 255 / 0.16) 50%,
    rgb(255 255 255 / 0.06) 70%
  );
  background-size: 250% 100%;
  animation: finale-shimmer 1.6s linear infinite;
}

.finale-card__partial {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(2px);
  opacity: 0.85;
}

.finale-progress {
  position: absolute;
  left: 0.4rem;
  right: 0.4rem;
  bottom: 0.4rem;
  height: 0.3rem;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.25);
  overflow: hidden;
}

.finale-progress__fill {
  height: 100%;
  border-radius: inherit;
  background: #d6ff3f;
  transition: width 0.25s linear;
}

/* Waiting for the picture: dark, filling up in lime as it is drawn */
.wrapped-scope .story-btn.finale-waiting {
  color: #fff;
  background: linear-gradient(
    90deg,
    rgb(214 255 63 / 0.45) var(--fill, 0%),
    rgb(255 255 255 / 0.08) var(--fill, 0%)
  );
  border: 1px solid rgb(255 255 255 / 0.2);
  box-shadow: none;
}

@keyframes finale-shimmer {
  to {
    background-position: -150% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .finale-card--drawing {
    animation: none;
  }
}

.finale-card {
  width: 6rem;
  aspect-ratio: 9 / 16;
  object-fit: cover;
  margin: 0.1rem 0 0.3rem;
  border-radius: 0.8rem;
  box-shadow:
    0 18px 40px rgba(0, 0, 0, 0.55),
    0 0 0 1px rgba(255, 255, 255, 0.14);
  /* Its own property: the entrance animation ends on `transform: none`. */
  rotate: -3deg;
}

/* Room for a bigger card on the large desktop frame and on a tall phone. */
@media (min-width: 1024px), (max-width: 639px) and (min-height: 700px) {
  .finale-card {
    width: 8.5rem;
  }
}

.finale-score {
  margin: 0;
  font-size: 0.9rem;
  font-weight: 800;
}

.wrapped-scope .finale-whatsapp {
  background: #25d366;
  color: #062b17;
}

.finale-toggle {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--s-muted);
  cursor: pointer;
}

.finale-toggle input {
  accent-color: var(--s-accent);
}

.finale-link {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  max-width: 20rem;
  text-align: center;
}

.finale-link__note {
  margin: 0;
  font-size: 0.68rem;
  line-height: 1.35;
  color: var(--s-muted);
}

.finale-status {
  margin: 0;
  font-size: 0.75rem;
  font-weight: 700;
  color: #a7f3d0;
}

.finale-status--error {
  color: #fecdd3;
}

.wrapped-scope .finale-retry {
  margin-left: 0.3rem;
  color: inherit;
  font-weight: 800;
  text-decoration: underline;
  text-underline-offset: 2px;
  cursor: pointer;
}

.finale-turn {
  margin: 0 0 0.2rem;
  max-width: 20rem;
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.35;
}

.finale-after-card {
  margin-top: 0.1rem;
}

.finale-again {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--s-muted);
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}
</style>
