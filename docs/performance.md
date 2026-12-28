# Page speed rules

Landing and guide pages are prerendered HTML that paints before any script
runs. Keep the script that loads with them small, and keep the page still.

## Rules

- **One UI system: Tailwind and plain HTML.** No component library. Icons are
  `<AppIcon>` (inline SVG from `utils/mdiPaths.js`), dialogs `<UiDialog>`
  (native `<dialog>`).
- **Heavy code loads on use, not with the page.** Firebase (only through
  `$firebase.callFunction` / `$firebase.addDoc`), Sentry (after the page is
  ready), jszip, moment and the chat parsers (when a chat is parsed). Don't
  import them at the top of a page, layout, plugin or a component on `/`.
- **Static sections don't hydrate.** Text, images and links use
  `<LazyX hydrate-never />`; a section that reacts to state uses
  `hydrate-on-visible`.
- **A failed lazy import fails its own action, not the page.** After a deploy
  old chunks are gone. Call `ignoreChunkError(error)` from
  `plugins/chunk-error-reload.client.js` in the import's catch; only a
  navigation or render reloads the page (`tests/e2e/stale-deploy.spec.js`).
- **Results don't move the page.** Loading states lie over the space they
  replace; nothing above the results grows when they appear
  (`tests/e2e/results-layout-shift.spec.js`, total shift < 0.05).

## Measuring

- Compressed JS a page loads: count the `/_nuxt/*.js` files its HTML names,
  gzipped, on a fresh `pnpm build:e2e`. Put before/after in the PR.
- Lighthouse's lab score depends on the machine; compare runs from the same
  machine and day. Real users' Core Web Vitals come from the PageSpeed
  Insights API (key in the private repo's secrets).
