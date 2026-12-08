<template>
  <section class="pic" aria-labelledby="pic-title">
    <h3 id="pic-title" class="pic__title">{{ t("toolsAi.imageTitle") }}</h3>
    <p>{{ t("toolsAi.imageText") }}</p>

    <template v-if="!picture">
      <UiButton :loading="busy" @click="create">
        {{ busy ? t("toolsAi.imageCreating") : t("toolsAi.imageButton") }}
      </UiButton>
      <p v-if="busy" class="pic__hint" role="status">
        {{ t("toolsAi.imageWait") }}
      </p>
    </template>

    <template v-else>
      <img
        class="pic__image"
        :src="picture"
        :alt="t('toolsAi.imageAlt', { vibe: report.insights.vibe })"
        width="1080"
        height="1620"
      />
      <div class="pic__actions">
        <UiButton :loading="sharing" @click="share">
          {{
            canShareFiles ? t("toolsAi.imageShare") : t("toolsAi.imageDownload")
          }}
        </UiButton>
        <UiButton
          v-if="allowance && allowance.remaining > 0"
          variant="ghost"
          :disabled="busy"
          @click="create"
        >
          {{ t("toolsAi.imageAgain") }}
        </UiButton>
      </div>
      <p v-if="copied" class="pic__done" role="status">
        {{ t("toolsAi.imageLinkCopied") }}
      </p>
    </template>

    <p v-if="allowance" class="pic__hint">
      {{
        t("toolsAi.imageLeft", {
          left: allowance.remaining,
          limit: allowance.limit,
        })
      }}
    </p>
    <p v-if="errorKey" class="pic__error" role="alert">{{ t(errorKey) }}</p>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from "vue";
import * as Sentry from "@sentry/nuxt";
import type { AiLanguage, ChatInsights } from "~/functions/src/ai/insights";
import type { AiReport } from "~/utils/ai/report";
import { analyticsTools } from "~/composables/useAnalytics";
import { callableErrorCode } from "~/utils/ai/cloudErrors";
import {
  publishSharePictureInCloud,
  shareImageInCloud,
  type CloudAllowance,
} from "~/utils/ai/cloudModel";
import {
  captionShareImage,
  dataUrlToFile,
  imageCardFor,
} from "~/utils/ai/shareImage";
import { buildShareLinkUrl } from "~/utils/social/shareLink";
import { storeSharedAnalysis } from "~/utils/social/shareLinkStore";

/**
 * "Make a picture of this chat", for Pro: an illustration of the chat's cast
 * by their roles, captioned with the reading's vibe, to share with the link
 * to the reading. The picture also rides in that link, so whoever opens it
 * sees it on top of the reading (AiReport.vue).
 */
const props = defineProps<{
  /** The reading with the real names back in: what the link carries. */
  report: AiReport;
  /** The same reading as the model wrote it, still in placeholders. */
  placeholders: ChatInsights;
  credentials: () => { email: string; subscriptionId: string };
  /** The reader's language, for the funny line under the picture. */
  language: AiLanguage;
}>();
const emit = defineEmits<{ created: [picture: string] }>();
const { t } = useI18n();
const localePath = useLocalePath();

const busy = ref(false);
const sharing = ref(false);
const copied = ref(false);
const picture = ref<string | null>(null);
const allowance = ref<CloudAllowance | null>(null);
const errorKey = ref<string | null>(null);
const canShareFiles = ref(false);
/** One link per picture: sharing twice doesn't store the reading twice. */
let link: string | null = null;
/** Pictures made of this reading: each next one is drawn in the next style. */
let variant = 0;
/** The style of the picture on screen, for its file name. */
let style = "";
/** Its funny line, for the link preview's description. */
let caption: string | null = null;
const { sharePictureBase } = useRuntimeConfig().public;

onMounted(() => {
  canShareFiles.value =
    typeof navigator !== "undefined" &&
    !!navigator.canShare?.({
      files: [new File([""], "x.jpg", { type: "image/jpeg" })],
    });
});

const ERRORS: Record<string, string> = {
  image_daily_limit: "toolsAi.imageErrorLimit",
  image_refused: "toolsAi.imageErrorRefused",
  not_subscribed: "toolsAi.imageErrorPro",
};

async function create() {
  const card = imageCardFor(props.placeholders);
  if (!card || busy.value) return;
  busy.value = true;
  errorKey.value = null;
  copied.value = false;
  try {
    const result = await shareImageInCloud(
      useNuxtApp().$functions,
      props.credentials(),
      { card, language: props.language, variant },
    );
    variant += 1;
    style = result.style;
    caption = result.caption;
    allowance.value = result.allowance;
    picture.value = await captionShareImage(
      `data:${result.mediaType};base64,${result.image}`,
      {
        title: props.report.insights.vibe,
        kicker: t("toolsAi.imageKicker"),
        caption: result.caption,
        footer: "whatsanalyze.com",
      },
    );
    link = null;
    emit("created", picture.value);
    analyticsTools.aiImageCreated(card.people.length);
  } catch (error: any) {
    const code = callableErrorCode(error?.message);
    errorKey.value = ERRORS[code] ?? "toolsAi.imageError";
    if (!ERRORS[code]) Sentry.captureException(error);
  } finally {
    busy.value = false;
  }
}

/**
 * The link to the reading, with the picture in it. Where a picture page is
 * set up, the link goes through it, so chats show the picture as the link's
 * preview; the reading's key stays after the `#`, which no server sees.
 */
async function makeLink(url: string) {
  const target = `${window.location.origin}${localePath("/s")}`;
  const token = await storeSharedAnalysis({ ...props.report, image: url });
  if (sharePictureBase) {
    try {
      const id = await publishSharePictureInCloud(
        useNuxtApp().$functions,
        props.credentials(),
        {
          image: url.slice(url.indexOf(",") + 1),
          target,
          title: props.report.insights.vibe,
          caption,
        },
      );
      return `${String(sharePictureBase).replace(/\/$/, "")}/p/${id}#${token}`;
    } catch (error) {
      // Still a working link, only without the preview.
      console.warn("Could not publish the share picture", error);
      Sentry.captureException(error);
    }
  }
  return buildShareLinkUrl(window.location.origin, localePath("/s"), token);
}

async function share() {
  if (!picture.value || sharing.value) return;
  sharing.value = true;
  errorKey.value = null;
  try {
    const file = await dataUrlToFile(
      picture.value,
      style ? `whatsanalyze-chat-${style}.jpg` : "whatsanalyze-chat.jpg",
    );
    if (!link) link = await makeLink(picture.value);
    const text = t("toolsAi.imageShareText", { link });
    if (canShareFiles.value) {
      await navigator.share({ files: [file], text });
      analyticsTools.aiImageShared("native");
    } else {
      // No share sheet with files (most desktops): the picture as a
      // download, the link on the clipboard.
      const a = document.createElement("a");
      a.href = URL.createObjectURL(file);
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
      await navigator.clipboard?.writeText(text).then(
        () => (copied.value = true),
        () => {},
      );
      analyticsTools.aiImageShared("download");
    }
  } catch (error: any) {
    // Closing the share sheet isn't a failure.
    if (error?.name !== "AbortError") {
      console.error("Could not share the picture", error);
      Sentry.captureException(error);
      errorKey.value = "toolsAi.imageError";
    }
  } finally {
    sharing.value = false;
  }
}
</script>

<style scoped lang="scss">
.pic {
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

.pic__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
}

.pic__image {
  width: 100%;
  max-width: 22rem;
  height: auto;
  border-radius: 14px;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.18);
}

.pic__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;
}

.pic__hint {
  font-size: 0.85rem;
  color: rgba(29, 29, 31, 0.6);
}

.pic__done {
  color: #127a67;
  font-weight: 600;
}

.pic__error {
  color: #d93b3b;
  font-size: 0.9rem;
}
</style>
