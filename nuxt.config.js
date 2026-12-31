import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import {
  localeCodes,
  localizedPages,
  retiredRedirects,
  siteBaseUrl,
} from "./config/routes.js";
import { staleAssetReloadScript } from "./config/stale-asset-reload.js";
import { i18nMessagesHash } from "./config/i18n-messages-hash.js";

/** Whether a built script is the PDF's text shaper: it loads HarfBuzz's wasm. */
const loadsHarfBuzz = (url) => {
  if (!url.endsWith(".js")) return false;
  try {
    return /harfbuzz\.[\w-]+\.wasm/.test(
      fs.readFileSync(resolve("./dist", url), "utf8"),
    );
  } catch {
    return false;
  }
};

const local = process.env.NUXT_ENV_LOCAL !== undefined;
const runWithFunctions = process.env.NUXT_ENV_WITH_FUNCTIONS !== undefined;
const baseUrl = siteBaseUrl;
const localizedRoutes = localeCodes
  .filter((locale) => locale !== "en")
  .flatMap((locale) => localizedPages.map((page) => `/${locale}/${page}`));

export default defineNuxtConfig({
  compatibilityDate: "2026-03-01",
  srcDir: ".",
  // Prerendered, so every page ships real HTML and paints before its JS has
  // run. Without this the hero was invisible until the whole bundle had
  // hydrated: 16 s to the largest paint on a phone.
  ssr: true,

  dir: {
    public: "static",
  },

  alias: {
    // HarfBuzz's Emscripten factory, which the package's exports leave out:
    // its entry module awaits at the top level, which costs every page its
    // chunk merging (utils/pdf/shaper.ts).
    "#harfbuzz": resolve("./node_modules/harfbuzzjs/dist/harfbuzz.js"),
  },
  ignore:[".delta"],

  hooks: {
    // Nuxt puts a <link rel="prefetch"> in the document head for every
    // dynamic chunk and every image those chunks reference — here 30 images
    // and 8 scripts, ~1.5 MB, all requested before the page had painted. On
    // a phone that is the entire downlink, and the first paint sat waiting
    // for the pipe to clear. Those routes load when they are navigated to.
    "build:manifest"(manifest) {
      for (const entry of Object.values(manifest)) {
        entry.prefetch = false;
        // The model workers are only started once someone asks for them, but
        // the manifest marks every worker for <link rel="modulepreload">: the
        // AI page sent all its visitors WebLLM's worker (6.1 MB, 2.2 MB
        // gzipped), and 36 pages the voice worker's.
        if (/(^|\/)(llm|voice)\.worker-/.test(entry.file)) {
          entry.preload = false;
        }
      }
    },
    // The PDF exporter needs the whole Twemoji set as a single asset. Built
    // here rather than in the npm scripts so every entry point (dev, generate,
    // build, e2e) gets it without anyone having to remember.
    "build:before": () => {
      execFileSync(
        process.execPath,
        [resolve("./scripts/build-twemoji-sprite.mjs")],
        { stdio: "inherit" },
      );
    },
  },

  experimental: {
    // A chunk that fails to download -- a mobile connection dropping it, or a
    // deploy having replaced it -- reloads the page straight away, by
    // plugins/chunk-error-reload.client.js. Nuxt's own `automatic` only did
    // that during route navigation, and ours fail on first paint and on lazy
    // components too. Its `automatic-immediate` did, but also reloaded every
    // open page within the hour after each deploy, the moment it saw a new
    // build: halfway through an on-device model download or an analysed chat.
    // `manual` leaves both to the plugin.
    emitRouteChunkError: "manual",
    // That hourly look for a new build only fed the reload above.
    // plugins/fresh-build.client.js looks instead, and reloads only a page
    // nobody has used.
    checkOutdatedBuildInterval: false,
    // Safari before 16.4 has no import maps, so chunks importing a bare "#entry" fail there.
    entryImportMap: false,
  },

  nitro: {
    preset: "static",
    output: {
      publicDir: resolve("./dist"),
    },
    watch: [
      "components/**",
      "composables/**",
      "content/**",
      "layouts/**",
      "middleware/**",
      "modules/**",
      "pages/**",
      "plugins/**",
      "utils/**",
    ],
    prerender: {
      // /sitemap.xml and /robots.txt are server routes; prerendering writes them
      // into dist instead of letting the SPA shell answer for them.
      // The retired paths have no page of their own, so they are only written
      // into dist if the prerenderer is told to visit them.
      routes: [
        ...localizedRoutes,
        ...Object.keys(retiredRedirects),
        "/sitemap.xml",
        "/robots.txt",
      ],
    },
    hooks: {
      // h3 writes each redirect stub as a bare meta refresh. GitHub Pages
      // serves that with a 200, so nothing in it told a search engine where
      // the page went for good. The canonical does, which is what moves last
      // December's rankings for /whatsapp-wrapped-year-review over to /wrapped.
      "prerender:generate"(route) {
        const to = retiredRedirects[route.route];
        if (!to) return;
        route.contents =
          "<!DOCTYPE html><html><head>" +
          `<link rel="canonical" href="${baseUrl}${to}">` +
          `<meta http-equiv="refresh" content="0; url=${to}">` +
          "</head></html>";
      },
    },
  },

  // Retired URLs, prerendered as redirect stubs so they survive on GitHub
  // Pages. See retiredPages in config/routes.js for why firebase.json cannot
  // carry these.
  routeRules: Object.fromEntries(
    Object.entries(retiredRedirects).map(([from, to]) => [
      from,
      { redirect: { to, statusCode: 301 } },
    ])
  ),

  app: {
    head: {
      title: "WhatsAnalyze - The WhatsApp Chat Analyzer",
      htmlAttrs: {
        lang: "en",
      },
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "msvalidate.01",
          content: "E04DE33CC93C0FF892248C9E70A9A918",
        },
        // Search Console ownership. It used to verify through the GA snippet,
        // which stopped counting once GA was loaded after hydration.
        {
          name: "google-site-verification",
          content: "Gaakq2LQGLFwM3Owtab9R1xYBbT50f8k-i0GkTPFjMk",
        },
        // Without an og:title and og:description of its own, a link pasted
        // into WhatsApp fell back to the page <title> and showed no text at
        // all underneath it. Pages that want their own set these again.
        {
          property: "og:title",
          content: "WhatsAnalyze - The WhatsApp Chat Analyzer",
        },
        {
          property: "og:description",
          content:
            "Drop in a WhatsApp export and see who talks most, when you write and what you write about. Everything runs in your browser.",
        },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        {
          property: "og:image",
          // ?v=2 because link scrapers cache a preview against its exact URL.
          // WhatsApp and Telegram have been handing out the old image for as
          // long as they have known this path, and would go on doing so after
          // the file behind it changed. The query is enough to make it a new
          // URL to them; static hosting ignores it and serves the same file.
          content: `${baseUrl}/sharePreview.png?v=2`,
        },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
      ],
      link: [
        { rel: "icon", href: "/favicon.ico?v=2", sizes: "16x16 32x32 48x48" },
        { rel: "icon", href: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
        { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
        // Without it Chrome finds no manifest, offers no installation, and
        // WhatsAnalyze never appears in Android's share sheet
        // (manifest.share_target below).
        { rel: "manifest", href: "/manifest.webmanifest" },
      ],
      // Ahead of every script: reloads the page once if its scripts are gone
      // from the server (config/stale-asset-reload.js).
      script: [
        {
          innerHTML: staleAssetReloadScript,
          tagPosition: "head",
          tagPriority: "critical",
        },
      ],
    },
  },

  runtimeConfig: {
    public: {
      local,
      baseUrl,
      // Tells a later build from an earlier one (plugins/fresh-build.client.js).
      builtAt: Date.now(),
      // The commit, which is also the release deployment-live.yml uploads the
      // source maps to: Sentry finds an event's source maps by this name.
      sentryRelease: process.env.GITHUB_SHA,
      // One project per environment. Firestore and the functions have to come
      // from the same project: the functions charge in the Stripe mode of the
      // project they run in, so a local build paying in test mode must not
      // write its shared chats into the database real customers read from.
      // `whatsanalyze-wrapped` is the dev project -- its id is frozen from when
      // Wrapped was a separate product, only the display name says dev.
      firebase: local
        ? {
            apiKey: "AIzaSyCCX536nN4oTAXj49M_M1ZShD3ekLdjkBo",
            authDomain: "whatsanalyze-wrapped.firebaseapp.com",
            projectId: "whatsanalyze-wrapped",
            storageBucket: "whatsanalyze-wrapped.firebasestorage.app",
            messagingSenderId: "761196645139",
            appId: "1:761196645139:web:88191b29876feb404ae8e6",
            functionsEmulatorPort: runWithFunctions ? 5001 : null,
          }
        : {
            apiKey: "AIzaSyBWNP0Ckw94E7tyoZZozAOZ6JSQRH2lzFU",
            authDomain: "whatsanalyze-80665.firebaseapp.com",
            projectId: "whatsanalyze-80665",
            storageBucket: "whatsanalyze-80665.appspot.com",
            messagingSenderId: "116352567232",
            appId: "1:116352567232:web:b44bef99e5a4fc6c962a25",
            functionsEmulatorPort: runWithFunctions ? 5001 : null,
          },
      // Full subscription price. The reduced first month is a coupon applied
      // server-side (INTRO_COUPON_ID), not a separate price: Checkout ignores
      // the Trial Offer configured on the product.
      stripePriceId: local
        ? "price_1UGehh74KJ57kF2woEzDq1UR"
        : "price_1UGedRL4rDqbYflomrrqwaYy",
      // Ultra (ULTRA_PRICE_ID in functions/.env.*). Empty: Ultra isn't offered.
      stripeUltraPriceId: local
        ? "price_1UmEci74KJ57kF2wv9vxSOQJ"
        : "price_1UmGgdL4rDqbYfloxQmBQxT2",
      // Both plans paid once a year (PRO_YEARLY_PRICE_ID and
      // ULTRA_YEARLY_PRICE_ID in functions/.env.*): Empty: /subscribe offers no yearly choice.
      stripeYearlyPriceId: local ? "price_1Uqths74KJ57kF2whqHng5MJ" : "price_1UqtfIL4rDqbYflo6EOOjEMo",
      stripeUltraYearlyPriceId: local ? "price_1Uqtht74KJ57kF2wcFQQLGZC" : "price_1UqtdeL4rDqbYfloycXdjoG0",
      // Where a share picture's page lives, so a link to a reading can show
      // the picture as its preview (functions/src/ai/sharePicture.ts). The
      // site itself is static and can't serve one per link (firebase.share.json).
      sharePictureBase: local
        ? "https://whatsanalyze-share-dev.web.app"
        : "https://share.whatsanalyze.com",
      // Wrapped's AI slides for Pro (utils/wrapped/aiSlides.ts) and the last
      // slide on one screen. `false` brings the earlier last slide back.
      wrappedAi: true,
      // "Play it through" in the AI coach (components/ai/AiCoach.vue), for
      // Ultra. `false`: nobody sees it. A merge puts the site live before the
      // functions, so turn it on in a PR of its own, once the functions that
      // know it are deployed (coachChatAi's kind "play").
      coachPlay: false,
      stripeOneTimePriceId: local
        ? "price_1UEjOz74KJ57kF2wXRhOyf05"
        : "price_1UEjQ4L4rDqbYflo33cJS7RR",
    },
  },

  css: ["~/assets/reset.css", "~/assets/tailwind.css", "~/assets/variables.scss"],

  modules: [
    "@pinia/nuxt",
    "pinia-plugin-persistedstate/nuxt",
    "@nuxtjs/tailwindcss",
    "@nuxt/content",
    "@nuxtjs/i18n",
    "@vite-pwa/nuxt",
    "@nuxt/scripts",
    "@sentry/nuxt/module",
  ],

  // Nuxt 4.6 resolves PostCSS plugins as ESM. Use Tailwind 3's file entry
  // because the module's default directory import skips CSS nesting.
  postcss: {
    plugins: {
      "tailwindcss/nesting": false,
      "tailwindcss/nesting/index.js": {},
    },
  },

  tailwindcss: {
    // assets/tailwind.css is in `css` above, after the reset.
    cssPath: false,
    configPath: "tailwind.config.mjs",
    exposeConfig: false,
    viewer: false,
  },

  pinia: {
    storesDirs: ["./stores/**"],
  },

  i18n: {
    baseUrl,
    // The messages' URL changes with any text (config/i18n-messages-hash.js),
    // so a cached copy from before a deploy is never read by the new pages.
    serverRoutePrefix: `/_i18n/${i18nMessagesHash(resolve("."))}`,
    defaultLocale: "en",
    strategy: "prefix_except_default",
    // GitHub Pages serves each prerendered page/index.html at page/ and 301s
    // the bare page. Without this, i18n's own router treats the slash-less
    // form as canonical and corrects every landing on page/ back to page,
    // which GitHub Pages then 301s back to page/ — an infinite redirect
    // bounce (visible in Sentry as chart/DOM races mid-bounce, and in Search
    // Console as canonicals pointing at a redirect). This makes the slash
    // form canonical everywhere instead of patching the symptom in one place.
    trailingSlash: true,
    locales: [
      { code: "en", language: "en-US", name: "English", file: "en.js" },
      { code: "de", language: "de-DE", name: "Deutsch", file: "de.js" },
      { code: "es", language: "es-ES", name: "Español", file: "es.js" },
      { code: "fr", language: "fr-FR", name: "Français", file: "fr.js" },
      { code: "pt", language: "pt-PT", name: "Português", file: "pt.js" },
      { code: "it", language: "it-IT", name: "Italiano", file: "it.js" },
      { code: "ja", language: "ja-JP", name: "日本語", file: "ja.js" },
      { code: "ko", language: "ko-KR", name: "한국어", file: "ko.js" },
      // Taiwan and Hong Kong read the same traditional characters.
      { code: "zh-hant", language: "zh-Hant", name: "繁體中文", file: "zh-hant.js" },
      { code: "hi", language: "hi-IN", name: "हिन्दी", file: "hi.js" },
      { code: "he", language: "he-IL", name: "עברית", file: "he.js", dir: "rtl" },
    ],
    detectBrowserLanguage: {
      alwaysRedirect: false,
      fallbackLocale: "en",
      redirectOn: "root",
      useCookie: true,
      cookieCrossOrigin: false,
      cookieKey: "i18n_redirected",
      cookieSecure: false,
    },
    vueI18n: "./i18n.config.js",
  },

  pwa: {
    // A new deploy's worker takes over as soon as it is installed (the two
    // workbox flags below), and the next page load is the new version. The
    // module's own plugin also reloaded every open page at that moment;
    // plugins/pwa.client.js registers the worker without that.
    registerType: "autoUpdate",
    client: { registerPlugin: false },
    manifest: {
      name: "WhatsAnalyze - The WhatsApp Chat Analyzer",
      short_name: "WhatsAnalyze",
      id: "/",
      start_url: "/",
      scope: "/",
      display: "standalone",
      background_color: "#21a68d",
      theme_color: "#000000",
      lang: "en",
      // Chrome installs an app only with a 192 px and a 512 px PNG icon; with
      // the favicon alone there was no installation and so no share target.
      icons: [192, 512].flatMap((size) => [
        {
          src: `/icon-${size}.png?v=2`,
          sizes: `${size}x${size}`,
          type: "image/png",
          purpose: "any",
        },
        {
          src: `/icon-maskable-${size}.png`,
          sizes: `${size}x${size}`,
          type: "image/png",
          purpose: "maskable",
        },
      ]),
      share_target: {
        action: "/pwa-results/?share-target=1",
        method: "POST",
        enctype: "multipart/form-data",
        params: {
          title: "name",
          text: "description",
          url: "link",
          files: [
            {
              name: "file",
              accept: ["*/*"],
            },
          ],
        },
      },
    },
    workbox: {
      importScripts: ["custom-sw.js"],
      skipWaiting: true,
      clientsClaim: true,
      // What a new visitor's worker downloads up front, right after the page
      // has loaded: what the installed app needs offline. That is its start
      // page, the page a chat shared into it opens (manifest.share_target),
      // and the app's scripts and styles. It used to be every page in all six
      // languages, ~670 files and 26 MB, downloading alongside whatever the
      // visitor had come for. Every other page is cached once it is visited
      // (runtimeCaching below).
      // (@vite-pwa/nuxt adds every page's _payload.json and _nuxt/builds/ to
      // these; manifestTransforms keeps only the two pages' payloads.)
      globPatterns: [
        "_nuxt/**/*.{js,css}",
        "whatsanalyze.svg",
        "index.html",
        "pwa-results/index.html",
      ],
      // Runtimes of features a visitor opts into, too big to download for
      // everyone: the on-device AI model's (WebLLM, 6 MB), the voice
      // transcription's (transformers.js and ONNX Runtime's 26 MB wasm), the
      // PDF writer's (1.3 MB) and the SQLite that @nuxt/content only needs
      // when a page's data did not come with it. (And the PDF's text shaper:
      // manifestTransforms below.)
      globIgnores: [
        "**/llm.worker-*.js",
        "**/voice.worker-*.js",
        "**/writer.worker-*.js",
        "**/sqlite3*",
      ],
      // Every URL on the site ends in a slash (see i18n.trailingSlash), and
      // every page is prerendered to page/index.html. Workbox resolves page/
      // to page/index.html on its own (directoryIndex), so precache the files
      // under their real names: the module's default transform renames them
      // to the slash-less "page", which no request ever matches.
      manifestTransforms: [
        // The PDF's text shaper for Thai and Hindi (utils/pdf/shaper.ts,
        // HarfBuzz): only those chats need it. Its chunk is named by its hash
        // like every other, so it is found by the wasm it loads, which no
        // other chunk names. (The wasm itself is not a precached type.)
        (entries) => ({
          manifest: entries.filter(({ url }) => !loadsHarfBuzz(url)),
          warnings: [],
        }),
        (entries) => ({
          manifest: entries.filter(
            ({ url }) =>
              !url.endsWith("_payload.json") ||
              url === "_payload.json" ||
              url === "pwa-results/_payload.json",
          ),
          warnings: [],
        }),
      ],
      // The two precached pages are for offline only. Matched to their
      // addresses, they answered "/" before the network was asked: every
      // returning visitor saw the previous deploy's home page once.
      directoryIndex: null,
      // No SPA fallback: the default "/" answered each navigation that missed
      // the precache with the home page, and the router followed it there.
      navigateFallback: null,
      runtimeCaching: [
        {
          // Pages: from the network, so they are the live deploy's, and
          // a page visited before still opens offline, as do the two
          // precached ones. Not kept longer than
          // the deploy keeps the scripts they name (scripts/keep-previous-assets.js).
          urlPattern: ({ request, sameOrigin }) =>
            sameOrigin && request.mode === "navigate",
          handler: "NetworkFirst",
          options: {
            cacheName: "pages",
            networkTimeoutSeconds: 5,
            plugins: [
              {
                // Past the browser's own cache, which may keep a page for 10
                // minutes. Unchanged, the server answers 304 without a body.
                // (Workbox leaves `fetchOptions` out for page loads.)
                requestWillFetch: async ({ request }) =>
                  new Request(request, { cache: "no-cache" }),
                handlerDidError: async ({ request }) =>
                  caches.match(new URL("index.html", request.url).href, {
                    ignoreSearch: true,
                  }),
              },
            ],
            expiration: { maxEntries: 40, maxAgeSeconds: 7 * 24 * 60 * 60 },
          },
        },
        {
          // Their data and translations, the same way.
          urlPattern: ({ url, sameOrigin }) =>
            sameOrigin &&
            (url.pathname.endsWith("/_payload.json") ||
              url.pathname.startsWith("/_i18n/")),
          handler: "NetworkFirst",
          options: {
            cacheName: "page-data",
            networkTimeoutSeconds: 5,
            expiration: { maxEntries: 80, maxAgeSeconds: 7 * 24 * 60 * 60 },
          },
        },
        {
          // Scripts and styles the precache left out. Named after their
          // content, so a cached copy is never stale. Not the big runtimes:
          // those features keep their own caches.
          urlPattern: ({ url, sameOrigin }) =>
            sameOrigin &&
            url.pathname.startsWith("/_nuxt/") &&
            !url.pathname.startsWith("/_nuxt/builds/") &&
            !/\/(llm|voice)\.worker-|\.wasm$/.test(url.pathname),
          handler: "CacheFirst",
          options: {
            cacheName: "assets",
            expiration: { maxEntries: 200, maxAgeSeconds: 30 * 24 * 60 * 60 },
          },
        },
      ],
    },
    devOptions: {
      enabled: false,
    },
  },

  // Google Analytics is bootstrapped in plugins/google-analytics.client.ts
  // rather than @nuxt/scripts' registry, whose `config` call takes no params.

  sourcemap: {
    client: "hidden",
  },

  vite: {
    server: {
      watch: {
        ignored: ["**/.delta/**", "**/dist/**"],
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/assets/_theme-variables.scss" as *;',
        },
      },
    },
  },

  devServer: {
    host: "localhost",
    // Nuxt makes its own certificate for localhost.
    https: local,
  },
});
