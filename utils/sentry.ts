// The AI page is prefetched from the footer. Its reporting calls must not
// turn Sentry into a required page dependency. The client plugin supplies
// the same lazy loader it uses for Vue errors. The standalone AI harness
// has no plugin and reports nothing.
type Sdk = typeof import("@sentry/nuxt");
type Loader = () => Promise<Sdk | null>;
let load: Loader | undefined;

export function setSentryLoader(loader: Loader) {
  load = loader;
}

export function captureException(error: unknown) {
  void load?.().then((sdk) => sdk?.captureException(error));
}

export function captureMessage(...args: Parameters<Sdk["captureMessage"]>) {
  void load?.().then((sdk) => sdk?.captureMessage(...args));
}

export function addBreadcrumb(...args: Parameters<Sdk["addBreadcrumb"]>) {
  void load?.().then((sdk) => sdk?.addBreadcrumb(...args));
}
