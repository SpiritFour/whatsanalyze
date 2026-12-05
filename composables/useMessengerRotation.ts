import { onBeforeUnmount, onMounted, ref } from "vue";
import { SUPPORTED_MESSENGERS } from "~/utils/messengers/supported";

/** How long each app's name stays in the hero title. */
export const MESSENGER_ROTATION_MS = 3200;

/**
 * Which supported app the home page's title names right now. The
 * prerendered page names the first (WhatsApp); once mounted it moves on to
 * the next every few seconds, while the tab is visible. Someone who asked
 * their system for less motion keeps the first.
 */
export function useMessengerRotation() {
  const active = ref(0);
  let timer: ReturnType<typeof setInterval> | undefined;

  onMounted(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    timer = setInterval(() => {
      if (document.visibilityState !== "visible") return;
      active.value = (active.value + 1) % SUPPORTED_MESSENGERS.length;
    }, MESSENGER_ROTATION_MS);
  });
  onBeforeUnmount(() => clearInterval(timer));

  return { active, messengers: SUPPORTED_MESSENGERS };
}
