<template>
  <!-- Pass the reading on: send it to the other person (the slot,
       AiSendReading.vue), or share the link with anyone. For Pro, the link
       as it will arrive: a chat bubble with its preview. -->
  <section
    class="share"
    :class="{ 'share--bubble': card }"
    aria-labelledby="share-title"
  >
    <h3 id="share-title" class="share__title">
      {{ t("toolsAi.shareTitle") }}
    </h3>
    <p class="share__line">{{ line }}</p>

    <div v-if="card" class="share__chat">
      <div class="share__bubble">
        <div class="share__preview">
          <!-- The drawing only, at the link preview's ratio; until it is
               there, the cover's colours, so nothing jumps -->
          <img
            v-if="picture"
            :src="picture"
            alt=""
            class="share__picture"
            width="1080"
            height="565"
          />
          <span v-else class="share__picture share__picture--none" />
          <span class="share__site">
            <strong>{{ t("toolsAi.imageKicker") }}</strong>
            <span class="share__muted share__vibe">{{
              report.insights.vibe
            }}</span>
            <span class="share__muted share__small">whatsanalyze.com</span>
          </span>
        </div>
        <span class="share__meta" aria-hidden="true">
          {{ t("toolsAi.bubbleNow") }}
          <AppIcon name="mdi-check-all" size="16" color="#53bdeb" />
        </span>
      </div>
    </div>

    <div class="share__actions">
      <slot />
      <!-- One action on every device: the link. The card travels as its
           preview, not as a file. -->
      <UiButton
        :variant="sending ? 'secondary' : 'primary'"
        :loading="!prepared"
        :disabled="!prepared"
        @click="share"
      >
        {{ canNativeShare ? t("toolsAi.shareButton") : t("toolsAi.shareCopy") }}
      </UiButton>
      <p v-if="statusKey" class="share__done" role="status">
        {{ t(statusKey) }}
      </p>
      <p v-if="errorKey" class="share__error" role="alert">
        {{ t(errorKey) }}
      </p>
    </div>
    <p class="share__note">
      {{
        card ? t("toolsAi.sharePrivacyCard") : t("toolsAi.sharePrivacyPlain")
      }}
    </p>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, shallowRef, watch } from "vue";
import * as Sentry from "~/utils/sentry";
import type { AiLanguage } from "~/functions/src/ai/insights";
import {
  IMAGE_STYLES,
  type ImageCard,
} from "~/functions/src/ai/shareImagePrompt";
import type { KeptPicture } from "~/composables/useLibrary";
import type { AiReport } from "~/utils/ai/report";
import { analyticsChat, analyticsTools } from "~/composables/useAnalytics";
import { callableErrorCode } from "~/utils/ai/cloudErrors";
import {
  publishSharePictureInCloud,
  shareImageInCloud,
} from "~/utils/ai/cloudModel";
import { captionShareImage, previewCopy } from "~/utils/ai/shareImage";
import {
  ChatTooLargeError,
  buildShareLinkUrl,
  bytesToBase64Url,
} from "~/utils/social/shareLink";
import { prepareSharedAnalysis } from "~/utils/social/shareLinkStore";

/**
 * "Share this analysis": one block, one button, on every device. It shares
 * the encrypted link to the reading. For Pro, a card of the chat's cast is
 * drawn as soon as the reading is there; the link then carries it, and where
 * a picture page is set up, chats show it as the link's preview.
 */
const props = defineProps<{
  /** The reading with the real names back in: what the link carries. */
  report: AiReport;
  /** What the card is drawn from, in placeholders; null: no card (not Pro). */
  card: ImageCard | null;
  credentials: () => { email: string; subscriptionId: string };
  /** The reader's language, for the funny line on the card. */
  language: AiLanguage;
  /** A card already made of this reading: shown, not drawn again. */
  kept?: KeptPicture | null;
  /** Sending to the other person is offered too (the slot). */
  sending?: boolean;
  /** Who it would go to, once known. */
  sendTo?: string | null;
}>();
const emit = defineEmits<{
  created: [picture: KeptPicture];
  /** Drawing or not: the reading's cover stands in meanwhile. */
  drawing: [busy: boolean];
  /** Drawing failed: a retry may help, the day's are used up, or refused. */
  failed: [why: "retry" | "limit" | "refused" | null];
}>();
const { t } = useI18n();
const localePath = useLocalePath();

const busy = ref(false);
watch(busy, (now) => emit("drawing", now));
const picture = ref<string | null>(props.kept?.image ?? null);
/** The link's errors; the card's go to the cover (`failed`). */
const errorKey = ref<string | null>(null);
const statusKey = ref<string | null>(null);
const canNativeShare = ref(false);
/** The style of the card on screen. */
let style = props.kept?.style ?? "";
/** Cards made of this reading: each next one is drawn in the next style. */
let variant = IMAGE_STYLES.findIndex((s) => s.id === style) + 1;
/** Its funny line, for the link preview's description. */
let caption: string | null = props.kept?.caption ?? null;
const { sharePictureBase } = useRuntimeConfig().public;

const line = computed(() => {
  if (props.sending) {
    return props.sendTo
      ? t("toolsAi.passOnText", { name: props.sendTo })
      : t("toolsAi.passOnTextAnyone");
  }
  return props.card ? t("toolsAi.passOnLink") : t("toolsAi.shareTextPlain");
});

onMounted(() => {
  canNativeShare.value =
    typeof navigator !== "undefined" && Boolean(navigator.share);
  watch(
    picture,
    (image) => {
      prepare(image).catch((error) => {
        if (error instanceof ChatTooLargeError) {
          errorKey.value = "shareLinkTooLarge";
          return;
        }
        console.error("Could not prepare the share link", error);
        Sentry.captureException(error);
        errorKey.value = "shareLinkError";
      });
    },
    { immediate: true },
  );
  // Drawn straight away, so the card is usually there by the time the
  // reader has read the reading. Once per reading: a new reading mounts a
  // new block (its :key).
  if (props.card && !picture.value) void create("auto");
});

const FAILED = {
  image_daily_limit: "limit",
  image_refused: "refused",
} as const;

async function create(trigger: "auto" | "button") {
  const card = props.card;
  if (!card || busy.value) return;
  busy.value = true;
  emit("failed", null);
  try {
    const result = await shareImageInCloud(
      useNuxtApp().$functions,
      props.credentials(),
      { card, language: props.language, variant },
    );
    variant += 1;
    style = result.style;
    caption = result.caption;
    picture.value = await captionShareImage(
      `data:${result.mediaType};base64,${result.image}`,
      {
        title: props.report.insights.vibe,
        kicker: t("toolsAi.imageKicker"),
        caption: result.caption,
        footer: "whatsanalyze.com",
      },
    );
    emit("created", { image: picture.value, caption, style });
    analyticsTools.aiImageCreated(card.people.length, trigger);
  } catch (error: any) {
    const code = callableErrorCode(error?.message) as keyof typeof FAILED;
    emit("failed", FAILED[code] ?? "retry");
    if (!FAILED[code]) Sentry.captureException(error);
  } finally {
    busy.value = false;
  }
}

/**
 * The link, made before the tap: iOS opens the share sheet only straight
 * from it, with nothing awaited first. The encrypted reading and the public
 * card upload only once the reader actually shares (`upload`), once.
 *
 * With a card, and where a picture page is set up, the link goes through it,
 * so chats show the card as the link's preview; the reading's key stays
 * after the `#`, which no server sees.
 */
const prepared = shallowRef<{
  link: string;
  withCard: boolean;
  upload: () => Promise<unknown>;
} | null>(null);

async function prepare(image: string | null) {
  prepared.value = null;
  statusKey.value = null;
  const target = `${window.location.origin}${localePath("/s")}`;
  const reading = await prepareSharedAnalysis({
    ...props.report,
    imageCard: undefined,
    image,
  });
  let link = buildShareLinkUrl(
    window.location.origin,
    localePath("/s"),
    reading.token,
  );
  let publish = async () => {};
  if (image && sharePictureBase) {
    const id = bytesToBase64Url(crypto.getRandomValues(new Uint8Array(16)));
    const copy = await previewCopy(image);
    const about = t("toolsAi.sharePreviewAbout");
    link = `${String(sharePictureBase).replace(/\/$/, "")}/p/${id}#${reading.token}`;
    publish = () =>
      publishSharePictureInCloud(useNuxtApp().$functions, props.credentials(), {
        id,
        image: copy.slice(copy.indexOf(",") + 1),
        target,
        title: props.report.insights.vibe,
        caption,
        description: caption ? `${about} ${caption}` : about,
      }).then(
        () => {},
        // Still a working link: the page forwards to the reading without
        // a preview.
        (error) => {
          console.warn("Could not publish the share picture", error);
          Sentry.captureException(error);
        },
      );
  }
  if (picture.value !== image) return;
  let uploading: Promise<unknown> | null = null;
  prepared.value = {
    link,
    withCard: !!image,
    upload: () => (uploading ??= Promise.all([reading.upload(), publish()])),
  };
}

/** The link's upload failing leaves a link that opens nothing: say so. */
const uploaded = (ready: NonNullable<typeof prepared.value>) =>
  ready.upload().then(
    () => true,
    (error) => {
      console.error("Could not upload the shared reading", error);
      Sentry.captureException(error);
      statusKey.value = null;
      errorKey.value = "shareLinkError";
      return false;
    },
  );

async function copy(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  document.body.removeChild(area);
}

function shared(
  method: "native" | "clipboard",
  withCard: boolean,
  link: string,
) {
  analyticsChat.share(
    method === "native" ? "native_share" : "clipboard",
    "ai_report",
    link,
  );
  if (withCard) analyticsTools.aiImageShared(method);
}

/** The cover's share icon shares through here, and its "Try again" draws. */
defineExpose({ share, retry: () => create("button") });

/** No await before navigator.share or the clipboard: see `prepare`. */
function share() {
  const ready = prepared.value;
  if (!ready) return;
  if (errorKey.value?.startsWith("shareLink")) errorKey.value = null;
  statusKey.value = null;
  if (canNativeShare.value) {
    navigator.share({ text: t("toolsAi.shareMessage"), url: ready.link }).then(
      async () => {
        if (await uploaded(ready)) statusKey.value = "shareLinkShared";
        shared("native", ready.withCard, ready.link);
      },
      (error) => {
        // Closing the share sheet isn't a failure.
        if (error?.name === "AbortError") return;
        console.error("Could not share the link", error);
        Sentry.captureException(error);
        errorKey.value = "shareLinkError";
      },
    );
    return;
  }
  copy(ready.link).then(
    async () => {
      if (await uploaded(ready))
        statusKey.value = ready.withCard
          ? "toolsAi.shareCopiedCard"
          : "shareLinkCopied";
      shared("clipboard", ready.withCard, ready.link);
    },
    (error) => {
      console.error("Could not copy the link", error);
      Sentry.captureException(error);
      errorKey.value = "shareLinkError";
    },
  );
}
</script>

<style scoped lang="scss">
.share {
  display: grid;
  gap: 0.9rem;
  justify-items: start;
  padding: 1.4rem 1.3rem;
  border-radius: 18px;
  background: #fff;
  border: 1px solid rgba(33, 166, 141, 0.35);
  color: #1d1d1f;
  line-height: 1.5;

  p {
    margin: 0;
  }
}

.share__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
}

.share__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;
  width: 100%;

  > p {
    flex-basis: 100%;
  }
}

/* Pro: the link as it arrives in a chat. One column on a phone (title,
   line, bubble, buttons, note); from 720px the bubble gets its own column. */
.share--bubble {
  grid-template-areas: "title" "line" "chat" "actions" "note";
  justify-items: stretch;

  .share__title {
    grid-area: title;
  }
  .share__line {
    grid-area: line;
  }
  .share__chat {
    grid-area: chat;
  }
  .share__actions {
    grid-area: actions;
  }
  .share__note {
    grid-area: note;
  }

  @media (max-width: 719.98px) {
    .share__actions :deep(.wa-scope) {
      flex: 1 1 100%;
    }
  }

  @media (min-width: 720px) {
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto auto auto 1fr;
    grid-template-areas:
      "title chat"
      "line chat"
      "actions chat"
      "note chat";
    column-gap: 2rem;

    .share__chat {
      justify-content: center;
    }

    .share__note {
      align-self: end;
    }
  }
}

.share__chat {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 1.1rem;
  border-radius: 16px;
  // WhatsApp's chat wallpaper, faintly
  background: #efeae2 radial-gradient(rgba(0, 0, 0, 0.035) 1px, transparent 1px)
    0 0 / 14px 14px;
}

// A sent WhatsApp message with a link preview, roughly as it arrives
.share__bubble {
  position: relative;
  width: 100%;
  max-width: 340px;
  padding: 4px;
  border-radius: 12px 12px 2px 12px;
  background: #d9fdd3;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.13);
  line-height: 1.3;

  &::after {
    content: "";
    position: absolute;
    right: -6px;
    bottom: 0;
    border-left: 8px solid #d9fdd3;
    border-top: 10px solid transparent;
  }
}

.share__preview {
  display: grid;
  overflow: hidden;
  border-radius: 9px;
  background: rgba(0, 0, 0, 0.04);
}

.share__picture {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1.91 / 1;
  object-fit: cover;
  // The drawing, between the card's title and its caption
  object-position: 50% 58%;

  &--none {
    background: radial-gradient(
      120% 90% at 75% 30%,
      #60d8bd 0,
      #227373 45%,
      #022e40 100%
    );
  }
}

.share__site {
  display: grid;
  gap: 1px;
  padding: 0.55rem 0.7rem;
  font-size: 0.875rem;
  color: #111b21;
}

.share__vibe {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.share__small {
  font-size: 0.75rem;
}

.share__muted {
  color: rgba(29, 29, 31, 0.6);
}

.share__meta {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 3px;
  padding: 2px 4px 0 0;
  font-size: 0.7rem;
  color: rgba(29, 29, 31, 0.5);
}

.share__hint,
.share__note {
  font-size: 0.85rem;
  color: rgba(29, 29, 31, 0.6);
}

.share__done {
  color: #127a67;
  font-weight: 600;
}

.share__error {
  color: #d93b3b;
  font-size: 0.9rem;
}
</style>
