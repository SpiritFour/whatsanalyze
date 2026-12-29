<template>
  <section class="about-surface">
    <div class="mx-auto max-w-[1000px] px-5 py-10">
      <div
        class="m-10 text-center text-base tracking-[0.03125em] md:mx-auto md:w-10/12"
        v-html="$t('aboutPoints')"
      ></div>
      <div class="m-10 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
        <div v-for="person in persons" :key="person.name" class="text-center">
          <img
            :src="person.image"
            :alt="person.name"
            loading="lazy"
            class="mx-auto block h-[120px] w-[120px] rounded-full object-cover"
          />
          <div class="text-2xl font-bold">{{ person.name }}</div>
          <div
            v-for="d in person.description"
            :key="d"
            class="text-base tracking-[0.03125em]"
          >
            {{ d }}
          </div>
        </div>
      </div>
      <div class="grid grid-cols-4 items-center gap-6 md:mx-10">
        <img
          v-for="university in universities"
          :key="university"
          :src="university"
          alt=""
          loading="lazy"
          class="mx-auto block w-full max-w-[100px]"
        />
      </div>
    </div>
  </section>
</template>

<script>
import adrianImage from "~/assets/img/us/Adrian_WA.jpg";
import moritzImage from "~/assets/img/us/Moritz_WA.jpeg";
import paulImage from "~/assets/img/us/Paul_WA.jpg";
import sebastianImage from "~/assets/img/us/Sebastian_WA.jpg";
import osloLogo from "~/assets/img/uni/Oslo_Logo.png";
import otagoLogo from "~/assets/img/uni/Otago_Logo.png";
import stockholmLogo from "~/assets/img/uni/Stockholm_Logo.png";
import tumLogo from "~/assets/img/uni/TUM_Logo.png";

export default {
  name: "About",
  data() {
    return {
      universities: [tumLogo, osloLogo, otagoLogo, stockholmLogo],
      persons: [
        {
          image: sebastianImage,
          name: "Sebastian Fellner",
          description: ["Computer Science MSc", "AI Enthusiast"],
        },
        {
          image: paulImage,
          name: "Paul Kehnel",
          description: ["Computer Science  MSc", "Bicycle Dude"],
        },
        {
          image: adrianImage,
          name: "Adrian Ruef",
          description: ["Information Systems BSc", "The Product Enthusiast"],
        },
        {
          image: moritzImage,
          name: "Moritz Wolf",
          description: ["Robotics MSc", "Outdoor Specialist"],
        },
      ],
    };
  },
};
</script>

<style lang="scss" scoped>
// Sits on the same light surface as every other section, under the dark hero,
// so /about no longer reads as an untouched white page inside dark chrome.
.about-surface {
  background: $wa-surface-light;
  color: $wa-ink;
}
</style>
