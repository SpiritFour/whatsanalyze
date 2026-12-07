/** Localized content for a messenger's analyzer or export guide. */
export function useMessengerContent(path: string) {
  const { locale } = useI18n();
  return useAsyncData(
    () => "messenger-content-" + path + "-" + locale.value,
    async () => {
      const pages = queryCollection("pages");
      const localizedPath =
        locale.value === "en" ? path : "/" + locale.value + path;
      return (
        (await pages.path(localizedPath).first()) ??
        (localizedPath === path
          ? null
          : queryCollection("pages").path(path).first())
      );
    },
  );
}
