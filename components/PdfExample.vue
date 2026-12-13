<template>
  <div>
    <div class="pb-5 pt-10 text-[2.8125rem] font-bold leading-[1.1556]">
      {{ $t("examplePDF") }}
    </div>
    <img :src="img" alt="" loading="lazy" class="block w-full" />
  </div>
</template>
<script>
import img from "@/assets/img/whatsapp export pdf.png";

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
