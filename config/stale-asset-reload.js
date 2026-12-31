/**
 * Recovery for a page whose scripts are gone from the server.
 *
 * A deploy replaces every script with new, differently named ones. A browser
 * that still has the old HTML (GitHub Pages lets it keep that for 10 minutes,
 * an open tab for as long as it is open) asks for the old names. The deploy
 * keeps those for a week (scripts/keep-previous-assets.js); this is for when
 * that was not enough. Without it the page stayed exactly as the HTML drew
 * it, with every button dead, because the entry script that would have
 * handled the error was itself the file that failed to load.
 *
 * So this runs inline in every page, before any script, and when a script or
 * stylesheet under /_nuxt/ fails to load before the app is up, it loads the
 * page again under a URL no cache has seen (?_reload=<time>), which brings
 * HTML that names the scripts the server has now. It tries that once in 30
 * seconds, so a file that is really missing cannot reload the page in a loop.
 *
 * It also defines window.__waReloadStale(path), which
 * plugins/chunk-error-reload.client.js calls for a script that fails later,
 * and plugins/i18n-messages-reload.client.js for translations that did not
 * load. It returns whether it is reloading.
 *
 * Being the first script of every page, it also takes what logs a customer in
 * out of the address: GA4 and Sentry read the page's URL, in many places and
 * long after it loaded. utils/subscription.ts (linkLogin) hands it to the page
 * that logs in.
 */
export const RELOAD_PARAM = "_reload";
const LOGIN_PARAMS = ["email", "token", "subscription_id", "session_id"];

function installStaleAssetReload(param, windowMs, loginParams) {
  var key = "wa:stale-reload";
  var reloadedAt = 0;
  try {
    var url = new URL(location.href);
    var login = {};
    loginParams.forEach(function (name) {
      if (!url.searchParams.has(name)) return;
      login[name] = url.searchParams.get(name);
      url.searchParams.delete(name);
      window.__waLinkLogin = login;
    });
    if (window.__waLinkLogin || url.searchParams.has(param)) {
      reloadedAt = Number(url.searchParams.get(param)) || 0;
      // Out of the address bar before the router, analytics or a bookmark
      // can pick it up.
      url.searchParams.delete(param);
      history.replaceState(
        history.state,
        "",
        url.pathname + url.search + url.hash,
      );
    }
  } catch (_error) {
    // Too old for URL: nothing below works either.
  }

  function reload(path) {
    var last = reloadedAt;
    try {
      last = Math.max(last, Number(sessionStorage.getItem(key)) || 0);
    } catch (_error) {
      // No storage (some private modes): the URL above still guards.
    }
    var now = Date.now();
    if (now - last < windowMs) return false;
    try {
      sessionStorage.setItem(key, String(now));
    } catch (_error) {
      // See above.
    }
    var target = new URL(path || location.href, location.href);
    target.searchParams.set(param, String(now));
    // The new page has to log in with it, and hides it again.
    var login =
      window.__waLinkLogin || (history.state && history.state.linkLogin);
    for (var name in login) target.searchParams.set(name, login[name]);
    location.replace(target.href);
    return true;
  }
  window.__waReloadStale = reload;

  window.addEventListener(
    "error",
    function (event) {
      var el = event.target;
      // Once the app is up, a missing chunk is the plugin's call: it can tell
      // a script that matters from a stylesheet that does not.
      if (!el || !el.tagName || document.documentElement.dataset.hydrated) {
        return;
      }
      var src =
        el.tagName === "SCRIPT"
          ? el.src
          : el.tagName === "LINK" && /stylesheet|modulepreload/.test(el.rel)
            ? el.href
            : "";
      if (src && src.indexOf("/_nuxt/") !== -1) reload();
    },
    // Load errors do not bubble, but they do pass window on the way down.
    true,
  );
}

// Inlined into every page, so without the comments and indentation.
const source = String(installStaleAssetReload)
  .replace(/^\s*\/\/.*\n/gm, "")
  .replace(/\n\s*/g, "\n");

export const staleAssetReloadScript = `(${source})(${JSON.stringify(RELOAD_PARAM)},30000,${JSON.stringify(LOGIN_PARAMS)})`;
