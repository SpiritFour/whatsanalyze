/**
 * The visitor's answer to the analytics banner (components/ConsentBanner.vue),
 * and what follows from it for Google Analytics.
 *
 * Nothing of GA loads, queues or reads a cookie until the answer is "granted":
 * plugins/google-analytics.client.ts loads gtag.js only then, and
 * composables/useAnalytics.ts drops events and hands checkout no GA ids
 * before it. No answer counts as no.
 *
 * Plain JavaScript and no Nuxt, so the unit tests can run it.
 */

export const GRANTED = "granted";
export const DENIED = "denied";

/** The localStorage key the answer is kept under. */
export const CONSENT_KEY = "wa-analytics-consent";

/**
 * Google Consent Mode v2, as the first command gtag sees: everything denied.
 * The ad signals stay denied for good, whatever the answer, because the site
 * runs no ads; only analytics_storage follows the visitor.
 */
export const CONSENT_DEFAULT = Object.freeze({
  ad_storage: DENIED,
  ad_user_data: DENIED,
  ad_personalization: DENIED,
  analytics_storage: DENIED,
});

/** The `gtag('consent', 'update', …)` that goes with an answer. */
export const consentUpdate = (choice) => ({
  ...CONSENT_DEFAULT,
  analytics_storage: choice === GRANTED ? GRANTED : DENIED,
});

const isChoice = (value) => value === GRANTED || value === DENIED;

/** What a stored entry says, or null for anything else. */
export function parseConsent(raw) {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw)?.analytics;
    return isChoice(value) ? value : null;
  } catch {
    return null;
  }
}

/**
 * Reads and writes the answer. The memory copy covers a browser that refuses
 * localStorage (some private windows, blocked site data): the answer then
 * holds for this page and is asked again on the next visit, which is the
 * safe way round.
 *
 * @param {() => any} [getEnv] where localStorage lives; the tests pass a fake
 */
export function createConsentStore(getEnv = () => globalThis) {
  let memory = null;

  const storage = () => {
    try {
      // Reading the property itself throws where site data is blocked.
      return getEnv()?.localStorage ?? null;
    } catch {
      return null;
    }
  };

  const read = () => {
    let stored;
    try {
      stored = parseConsent(storage()?.getItem(CONSENT_KEY));
    } catch {
      stored = null;
    }
    // A withdrawal we could not save overrides any stale grant.
    return memory === DENIED ? DENIED : (stored ?? memory);
  };

  const write = (choice, now = new Date()) => {
    if (!isChoice(choice)) {
      throw new Error(`Not a consent choice: ${choice}`);
    }
    const target = storage();
    memory = choice;
    if (!target) return;
    try {
      target.setItem(
        CONSENT_KEY,
        JSON.stringify({ analytics: choice, at: now.toISOString() }),
      );
      // Only unsaved answers need a fallback. Another tab may clear a saved one.
      memory = null;
    } catch {
      if (choice === DENIED) {
        try {
          target.removeItem(CONSENT_KEY);
        } catch {
          // Storage is read-only. The withdrawal still applies on this page.
        }
      }
    }
  };

  return { read, write };
}

const store = createConsentStore();

/** "granted", "denied", or null when the visitor has not answered yet. */
export const readConsent = () => store.read();

export const writeConsent = (choice) => store.write(choice);

/** Whether GA may run, set cookies and receive events. */
export const hasAnalyticsConsent = () => store.read() === GRANTED;

/** _ga, _ga_<container>, and the Universal Analytics leftovers. */
const GA_COOKIE = /^(_ga|_ga_.+|_gid|_gat(_.+)?)$/;

/** The GA cookies in a `document.cookie` string, by name. */
export function analyticsCookieNames(cookieString = "") {
  return cookieString
    .split(";")
    .map((entry) => entry.split("=")[0].trim())
    .filter((name) => GA_COOKIE.test(name));
}

/**
 * Every domain a cookie for this host may have been set on: gtag writes _ga
 * on the registrable domain (".whatsanalyze.com" from "www."), and a cookie
 * can only be removed with the domain it was set with. "" is the host-only
 * cookie, set without a domain.
 */
export function cookieDomainsFor(hostname = "") {
  const parts = hostname.split(".").filter(Boolean);
  const domains = [""];
  // Stop before the bare TLD: no browser lets a site set a cookie there.
  for (let i = 0; i < parts.length - 1; i++) {
    const domain = parts.slice(i).join(".");
    domains.push(domain, `.${domain}`);
  }
  return domains;
}

/**
 * Removes the GA cookies, for a visitor who said no (or took a yes back).
 * Returns the names it found.
 */
export function clearAnalyticsCookies(
  doc = globalThis.document,
  hostname = globalThis.location?.hostname,
) {
  if (!doc) return [];
  const names = analyticsCookieNames(doc.cookie);
  for (const name of names) {
    for (const domain of cookieDomainsFor(hostname)) {
      doc.cookie =
        `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/` +
        (domain ? `; domain=${domain}` : "");
    }
  }
  return names;
}
