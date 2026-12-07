import { SUPPORTED_MESSENGERS } from "~/utils/messengers/supported";

export function useAnalyzerMessenger() {
  const route = useRoute();
  const localePath = useLocalePath();
  const selection = useState<{ path: string; id: string } | null>(
    "analyzer-messenger-selection",
    () => null,
  );
  const landingMessenger = computed(() =>
    SUPPORTED_MESSENGERS.find(
      (app) =>
        localePath(app.analyzer).replace(/\/$/, "") ===
        route.path.replace(/\/$/, ""),
    ),
  );
  const activeMessenger = computed({
    get: () =>
      (selection.value?.path === route.path ? selection.value.id : undefined) ??
      landingMessenger.value?.id ??
      "whatsapp",
    set: (id) => {
      selection.value = { path: route.path, id };
    },
  });

  const landingPath = route.path;
  function resetSelection() {
    if (selection.value?.path === landingPath) selection.value = null;
  }

  return { activeMessenger, landingMessenger, resetSelection };
}
