import { computed, inject, type InjectionKey } from "vue";

/**
 * The page a new subscriber is sent back to, for the components below one
 * that is shown somewhere else: the AI analyzer in the AI flow over the
 * results (components/ai/AiFlow.vue) sends them to the AI page, where the
 * free preview they subscribed for becomes the full reading.
 */
export const SUBSCRIBE_FROM: InjectionKey<string> = Symbol("subscribeFrom");

/**
 * The link to /subscribe, carrying the page it was followed from, so a new
 * subscriber is sent back there (pages/subscribe.vue). The path only: a
 * query string can hold anything, and on /s the fragment holds a share key.
 */
export function useSubscribeLink(from?: string) {
  const localePath = useLocalePath();
  const route = useRoute();
  const shownFor = from ?? inject(SUBSCRIBE_FROM, undefined);
  return computed(() =>
    localePath({ path: "/subscribe", query: { from: shownFor ?? route.path } }),
  );
}
