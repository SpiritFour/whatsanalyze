import { SUPPORTED_MESSENGERS } from "~/utils/messengers/supported";

export function useAnalyzerMessenger() {
  const route = useRoute();
  const router = useRouter();
  const localePath = useLocalePath();
  // Prerendering has no access to the visitor's query string.
  const mounted = ref(false);
  onMounted(() => {
    mounted.value = true;
  });
  const landingMessenger = computed(() =>
    SUPPORTED_MESSENGERS.find(
      (app) =>
        localePath(app.analyzer).replace(/\/$/, "") ===
        route.path.replace(/\/$/, ""),
    ),
  );
  const activeMessenger = computed({
    get: () => {
      const selected = mounted.value
        ? SUPPORTED_MESSENGERS.find((app) => app.id === route.query.messenger)
        : undefined;
      return selected?.id ?? landingMessenger.value?.id ?? "whatsapp";
    },
    set: (id) => {
      void router.replace({
        path: route.path,
        query: {
          ...route.query,
          messenger: id === landingMessenger.value?.id ? undefined : id,
        },
        hash: route.hash,
      });
    },
  });

  return { activeMessenger, landingMessenger };
}
