import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import {
  localeCodes,
  localizedPages,
  retiredRedirects,
  siteBaseUrl,
} from "./config/routes.js";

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
    // The default, `automatic`, only reloads when a chunk fails *during route
    // navigation*. Ours fail on first paint and on lazy components instead --
    // mobile networks and in-app webviews dropping a request for a chunk that
    // is present on the server -- and those fell through to the error page.
    // `automatic-immediate` reloads the current route straight away, guarded
    // by Nuxt against reloading the same path more than once per 10 seconds.
    emitRouteChunkError: "automatic-immediate",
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
        { rel: "icon", href: "/favicon.ico" },
        { rel: "apple-touch-icon", href: "/favicon.ico" },
      ],
    },
  },

  runtimeConfig: {
    sentryAuthToken: process.env.SENTRY_AUTH_TOKEN,
    public: {
      local,
      baseUrl,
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
      stripeOneTimePriceId: local
        ? "price_1UEjOz74KJ57kF2wXRhOyf05"
        : "price_1UEjQ4L4rDqbYflo33cJS7RR",
    },
  },

  css: ["~/assets/reset.css", "~/assets/vuetify.scss", "~/assets/variables.scss"],

  modules: [
    "@pinia/nuxt",
    "pinia-plugin-persistedstate/nuxt",
    "@nuxtjs/tailwindcss",
    "vuetify-nuxt-module",
    "@nuxt/content",
    "@nuxtjs/i18n",
    "@vite-pwa/nuxt",
    "@nuxt/scripts",
    "@sentry/nuxt/module",
  ],

  tailwindcss: {
    // Not injected globally: Tailwind's utilities are only used by the
    // results, the tools and /wrapped, and 37 KB gzipped of render-blocking
    // CSS on the landing page for components nobody has opened yet was the
    // single biggest thing left in front of the first paint. The components
    // that opt in (.wa-scope / .wrapped-scope) import it themselves, so it
    // travels in their chunk.
    cssPath: false,
    configPath: "tailwind.config.mjs",
    exposeConfig: false,
    viewer: false,
  },

  pinia: {
    storesDirs: ["./stores/**"],
  },

  vuetify: {
    moduleOptions: {
      prefixComposables: true,
      styles: { utilities: false },
    },
    vuetifyOptions: {
      // The set itself is registered in plugins/vuetify-icons.js: naming one
      // here is what makes the module inject @mdi/font's stylesheet.
      icons: false,
      theme: {
        defaultTheme: "light",
        themes: {
          light: {
            dark: false,
            colors: {
              primary: "#1976d2",
              secondary: "#ff8f00",
              accent: "#424242",
              info: "#26a69a",
              warning: "#ffc107",
              error: "#dd2c00",
              success: "#00e676",
            },
          },
        },
      },
    },
  },

  i18n: {
    baseUrl,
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
      { code: "en", language: "en-US", name: "English" },
      { code: "de", language: "de-DE", name: "Deutsch" },
      { code: "es", language: "es-ES", name: "Español" },
      { code: "fr", language: "fr-FR", name: "Français" },
      { code: "pt", language: "pt-PT", name: "Português" },
      { code: "it", language: "it-IT", name: "Italiano" },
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
    registerType: "autoUpdate",
    manifest: {
      name: "WhatsAnalyze - The WhatsApp Chat Analyzer",
      short_name: "WhatsAnalyze",
      start_url: "/",
      display: "standalone",
      background_color: "#21a68d",
      theme_color: "#000000",
      lang: "en",
      icons: [
        {
          src: "/favicon.ico",
          sizes: "any",
          type: "image/x-icon",
        },
      ],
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
      // @vite-pwa/nuxt overrides workbox's default globPatterns (["**/*.{js,wasm,css,html}"])
      // with its own narrow list when payloadExtraction/appManifest kick in, which left
      // the pages and all _nuxt assets out of the precache. Restore the default set.
      globPatterns: ["**/*.{js,wasm,css,html}"],
      // The on-device AI model's runtime (WebLLM, 6 MB). Only fetched by the
      // AI page once a visitor picks on-device analysis, and too big to make
      // every visitor's service worker download it up front.
      // The same for the voice transcription's runtime (transformers.js and
      // ONNX Runtime's 26 MB wasm), fetched only when a Pro PDF transcribes
      // voice messages, and for the on-device models' libraries (27 MB in
      // static/webllm), which WebLLM keeps in its own cache.
      globIgnores: [
        "webllm/**",
        "**/llm.worker-*.js",
        "**/voice.worker-*.js",
        "**/ort-wasm-*.wasm",
      ],
      // Every URL on the site ends in a slash (see i18n.trailingSlash), and
      // every page is prerendered to page/index.html. Workbox resolves page/
      // to page/index.html on its own (directoryIndex), so precache the files
      // under their real names: the module's default transform renames them
      // to the slash-less "page", which no request ever matches.
      manifestTransforms: [],
      // And with every page precached there is nothing left for an SPA
      // fallback to do. The default "/" answered each navigation that missed
      // the precache with the home page, and the router followed it there.
      navigateFallback: null,
    },
    devOptions: {
      enabled: false,
    },
  },

  // Google Analytics is bootstrapped in plugins/google-analytics.client.ts
  // rather than @nuxt/scripts' registry, whose `config` call takes no params.

  sentry: process.env.SENTRY_AUTH_TOKEN
    ? {
        sourceMapsUploadOptions: {
          authToken: process.env.SENTRY_AUTH_TOKEN,
          org: "whatsanalyze",
          project: "whatsanalyze",
          telemetry: false,
        },
      }
    : {},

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
    host: "0.0.0.0",
    https: local
      ? {
          key: fs.readFileSync(resolve("./localhost-key.pem")).toString(),
          cert: fs.readFileSync(resolve("./localhost.pem")).toString(),
        }
      : false,
  },
});
