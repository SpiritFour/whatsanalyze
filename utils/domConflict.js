import { unref } from "vue";

// Vue moves and removes nodes it rendered itself. When something else took
// them out of the page first, the browser throws. These are the facts that
// tell the suspects apart: a browser translating the page, an extension, or
// our own code. They describe the page's structure and never its text: tag
// and component names, locales, counts and the route's pattern.
const OPERATIONS = /\b(insertBefore|removeChild|replaceChild|appendChild)\b/;
// What Vue runs into next, once a node it holds has lost its parent.
const ORPHAN =
  /\b(insertBefore|removeChild|replaceChild|appendChild|parentNode|nextSibling)\b/;

export function isDomConflict({ name, message }) {
  if (typeof message !== "string") return false;
  if (name === "NotFoundError" || name === "HierarchyRequestError") {
    // Chrome and Firefox name the operation, Safari only says this.
    return (
      OPERATIONS.test(message) ||
      /^The object can ?not be found here\.?$/.test(message)
    );
  }
  // "Cannot read properties of null (reading 'insertBefore')", "null is not
  // an object (evaluating 'a.parentNode')", "can't access property ..."
  return (
    name === "TypeError" &&
    /\b(null|undefined)\b/.test(message) &&
    ORPHAN.test(message)
  );
}

const yesNo = (value) => (value ? "yes" : "no");
const primary = (locale) => String(locale || "").split(/[-_]/)[0];

function translator() {
  if (/\btranslated-(ltr|rtl)\b/.test(document.documentElement.className)) {
    return "google";
  }
  if (document.querySelector("[_msttexthash]")) return "edge";
  // We render no <font> ourselves; translators wrap what they replace in it.
  return document.querySelector("font") ? "font" : "no";
}

/** The component and what it sits in, innermost first. */
function componentNames(instance) {
  const names = [];
  for (let at = instance; at && names.length < 8; at = at.$parent) {
    const name = at.$options?.name || at.$options?.__name;
    if (typeof name === "string") names.push(name);
  }
  return names;
}

/** Elements that extensions add next to the app. We have none of our own. */
const customElements = () =>
  [...document.querySelectorAll("html > *, body > *")]
    .map((element) => element.localName)
    .filter((tag) => /^[a-z][a-z0-9]*(-[a-z0-9]+)+$/.test(tag))
    .slice(0, 10);

function describe(nuxtApp, { error, instance, info }) {
  const html = document.documentElement;
  const locale = unref(nuxtApp.$i18n?.locale) ?? "unknown";
  const components = componentNames(instance);
  const route = nuxtApp.$router?.currentRoute?.value;
  // Safari's message doesn't name the operation, its stack does.
  const operation = `${error.message}\n${error.stack ?? ""}`.match(OPERATIONS);
  return {
    tags: {
      "dom.operation": operation?.[1] ?? "unknown",
      "dom.translated": translator(),
      "dom.hydrated": yesNo(html.dataset.hydrated === "true"),
      "dom.component": components[0] ?? "unknown",
      // Sentry cuts tags at 200 characters.
      "dom.component_path": components.join(" < ").slice(0, 200) || "unknown",
      "dom.page_locale": locale,
      "dom.html_lang": html.lang || "none",
      "dom.lang_changed": yesNo(primary(html.lang) !== primary(locale)),
      "dom.browser_language": navigator.language || "none",
      "dom.foreign_language": yesNo(
        primary(navigator.language) !== primary(locale),
      ),
    },
    context: {
      // Vue's own name or link for where it was: an update, a hook, setup.
      lifecycle: typeof info === "string" ? info : null,
      // The pattern, not the address: that can name a shared chat.
      route: route?.matched?.at(-1)?.path ?? null,
      font_elements: document.querySelectorAll("font").length,
      edge_marked_elements: document.querySelectorAll("[_msttexthash]").length,
      custom_elements: customElements(),
    },
  };
}

/**
 * Notes the facts when Vue reports an error, because the page may have moved
 * on by the time Sentry has loaded, and adds them to the event. Diagnostics
 * must not cost us the report itself, so neither ever throws.
 */
export function domConflictLog(nuxtApp) {
  const noted = new WeakMap();
  return {
    note(error, instance, info) {
      try {
        if (isDomConflict(error)) {
          noted.set(error, describe(nuxtApp, { error, instance, info }));
        }
      } catch {
        // The event goes out without the facts.
      }
    },
    addTo(event, error) {
      try {
        const thrown = event.exception?.values?.at(-1);
        const cause =
          error instanceof Object
            ? error
            : { name: thrown?.type, message: thrown?.value };
        if (!isDomConflict(cause)) return event;
        const { tags, context } =
          noted.get(cause) ?? describe(nuxtApp, { error: cause });
        return {
          ...event,
          tags: { ...event.tags, ...tags },
          contexts: { ...event.contexts, dom: context },
        };
      } catch {
        return event;
      }
    },
  };
}
