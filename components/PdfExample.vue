<template>
  <div>
    <div class="pb-5 pt-10 text-[2.8125rem] font-bold leading-[1.1556]">
      {{ $t("examplePDF") }}
    </div>
    <img
      :src="img"
      alt=""
      width="2430"
      height="1132"
      loading="lazy"
      class="block h-auto w-full rounded-token"
    />
  </div>
</template>
<script>
import img from "@/assets/img/whatsapp-to-pdf-example.webp";

export default {
  name: "PdfExample",
  data() {
    return {
      img,
    };
  },
};
</script>

<style scoped></style>
