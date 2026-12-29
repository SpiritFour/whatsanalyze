<template>
  <div class="cta mx-auto my-5 max-w-[1000px] p-4 pt-7 text-center">
    <div
      class="mb-7 text-[3.5625rem] font-bold leading-[1.12] tracking-[-0.0044em]"
    >
      {{ $t(title) }}
    </div>

    <img
      v-if="showImage"
      :src="chatImage"
      alt=""
      loading="lazy"
      class="mx-auto mb-8 mt-4 block w-full max-w-[250px]"
    />
    <span class="text-base tracking-[0.03125em]"> {{ $t(text) }}</span>
    <br />
    <UiButton :to="to || null" size="lg" class="mt-5" @click="clickHandler">
      {{ $t(buttonTxt) }}
    </UiButton>
  </div>
</template>

<script>
import { analyticsSite } from "~/composables/useAnalytics";
import chatImage from "~/assets/my-chat.jpg";
import { scrollTo } from "~/utils/scroll";

export default {
  props: {
    showImage: { default: false, type: Boolean },
    to: { default: "", type: String },
    buttonTxt: {
      default: function () {
        return "analyzeYourChat";
      },
      type: String,
    },
    text: {
      default: function () {
        return "analyzeYourChatLong";
      },
      type: String,
    },
    title: {
      default: function () {
        return "analyzeYourChatTitle";
      },
      type: String,
    },
  },
  data() {
    return {
      chatImage,
    };
  },
  methods: {
    clickHandler() {
      if (!this.to) {
        analyticsSite.jumpToUpload("cta");
        // Same selector as ExportExplainer: `.filehandler` matched nothing
        // once the upload box moved to BEM class names, so this CTA scrolled
        // nowhere.
        scrollTo("#dropzone-slot, .file-handler", { offset: 100 });
      }
    },
  },
};
</script>
