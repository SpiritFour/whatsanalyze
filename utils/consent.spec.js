import {
  CONSENT_DEFAULT,
  CONSENT_KEY,
  analyticsCookieNames,
  clearAnalyticsCookies,
  consentUpdate,
  cookieDomainsFor,
  createConsentStore,
  hasAnalyticsConsent,
  parseConsent,
  readConsent,
} from "./consent";

/** A localStorage that keeps its entries in a Map. */
const fakeStorage = () => {
  const entries = new Map();
  return {
    entries,
    getItem: (key) => (entries.has(key) ? entries.get(key) : null),
    setItem: (key, value) => entries.set(key, String(value)),
    removeItem: (key) => entries.delete(key),
  };
};

/** A document whose cookie setter records every write, the way a browser's would accept it. */
const fakeDocument = (cookie) => {
  const writes = [];
  return {
    writes,
    get cookie() {
      return cookie;
    },
    set cookie(value) {
      writes.push(value);
    },
  };
};

describe("the stored answer", () => {
  it("is null until the visitor answers", () => {
    const store = createConsentStore(() => ({ localStorage: fakeStorage() }));
    expect(store.read()).toBeNull();
  });

  it("keeps an answer, with when it was given", () => {
    const localStorage = fakeStorage();
    const store = createConsentStore(() => ({ localStorage }));

    store.write("granted", new Date("2026-12-07T10:00:00Z"));

    expect(store.read()).toBe("granted");
    expect(JSON.parse(localStorage.getItem(CONSENT_KEY))).toEqual({
      analytics: "granted",
      at: "2026-12-07T10:00:00.000Z",
    });
  });

  it("survives a reload: a new store reads what the old one wrote", () => {
    const localStorage = fakeStorage();
    createConsentStore(() => ({ localStorage })).write("denied");

    expect(createConsentStore(() => ({ localStorage })).read()).toBe("denied");
  });

  it("takes a yes back", () => {
    const localStorage = fakeStorage();
    const store = createConsentStore(() => ({ localStorage }));
    store.write("granted");
    store.write("denied");
    expect(store.read()).toBe("denied");
  });

  it("refuses anything but granted or denied", () => {
    const store = createConsentStore(() => ({ localStorage: fakeStorage() }));
    expect(() => store.write("yes")).toThrow();
    expect(store.read()).toBeNull();
  });

  it("reads anything unexpected in storage as no answer", () => {
    expect(parseConsent(null)).toBeNull();
    expect(parseConsent("granted")).toBeNull();
    expect(parseConsent("{")).toBeNull();
    expect(parseConsent(JSON.stringify({ analytics: "maybe" }))).toBeNull();
    expect(parseConsent(JSON.stringify({ analytics: "denied" }))).toBe(
      "denied",
    );
  });

  it("holds the answer for the page where storage is blocked", () => {
    const store = createConsentStore(() => ({
      get localStorage() {
        throw new Error("SecurityError");
      },
    }));
    expect(store.read()).toBeNull();
    expect(() => store.write("granted")).not.toThrow();
    expect(store.read()).toBe("granted");
  });

  it("holds the answer for the page where storage is full", () => {
    const localStorage = {
      ...fakeStorage(),
      setItem() {
        throw new Error("QuotaExceededError");
      },
    };
    const store = createConsentStore(() => ({ localStorage }));
    store.write("denied");
    expect(store.read()).toBe("denied");
  });

  it("follows another tab's answer over its own memory", () => {
    const localStorage = fakeStorage();
    const store = createConsentStore(() => ({ localStorage }));
    store.write("granted");
    localStorage.setItem(CONSENT_KEY, JSON.stringify({ analytics: "denied" }));
    expect(store.read()).toBe("denied");
  });

  it("does not revive a grant after another tab clears the answer", () => {
    const localStorage = fakeStorage();
    const store = createConsentStore(() => ({ localStorage }));
    store.write("granted");
    localStorage.removeItem(CONSENT_KEY);
    expect(store.read()).toBeNull();
  });

  it("honours withdrawal even when overwriting the old grant fails", () => {
    const localStorage = fakeStorage();
    const store = createConsentStore(() => ({ localStorage }));
    store.write("granted");
    localStorage.setItem = () => {
      throw new Error("QuotaExceededError");
    };
    store.write("denied");
    expect(store.read()).toBe("denied");
    expect(createConsentStore(() => ({ localStorage })).read()).not.toBe(
      "granted",
    );
  });

  it("means no consent where there is no browser at all (prerendering)", () => {
    expect(readConsent()).toBeNull();
    expect(hasAnalyticsConsent()).toBe(false);
  });
});

describe("Google Consent Mode", () => {
  it("starts with everything denied", () => {
    expect(CONSENT_DEFAULT).toEqual({
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "denied",
    });
  });

  it("grants analytics only, never the ad signals", () => {
    expect(consentUpdate("granted")).toEqual({
      ...CONSENT_DEFAULT,
      analytics_storage: "granted",
    });
    expect(consentUpdate("denied")).toEqual(CONSENT_DEFAULT);
    expect(consentUpdate(null)).toEqual(CONSENT_DEFAULT);
  });
});

describe("removing the GA cookies", () => {
  it("finds GA's cookies and nobody else's", () => {
    expect(
      analyticsCookieNames(
        "_ga=GA1.1.1.2; i18n_redirected=en; _ga_XYC2EWGZZ3=GS2.1.s1; _gid=x; _gat_UA-1=1; _gads=no; galaxy=1",
      ),
    ).toEqual(["_ga", "_ga_XYC2EWGZZ3", "_gid", "_gat_UA-1"]);
    expect(analyticsCookieNames("")).toEqual([]);
  });

  it("covers every domain gtag may have set them on", () => {
    expect(cookieDomainsFor("www.whatsanalyze.com")).toEqual([
      "",
      "www.whatsanalyze.com",
      ".www.whatsanalyze.com",
      "whatsanalyze.com",
      ".whatsanalyze.com",
    ]);
    expect(cookieDomainsFor("localhost")).toEqual([""]);
  });

  it("expires each one on each domain and leaves the rest alone", () => {
    const doc = fakeDocument("_ga=GA1.1.1.2; i18n_redirected=en; _ga_X=GS2");

    expect(clearAnalyticsCookies(doc, "whatsanalyze.com")).toEqual([
      "_ga",
      "_ga_X",
    ]);
    expect(doc.writes).toEqual([
      "_ga=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/",
      "_ga=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=whatsanalyze.com",
      "_ga=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.whatsanalyze.com",
      "_ga_X=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/",
      "_ga_X=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=whatsanalyze.com",
      "_ga_X=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=.whatsanalyze.com",
    ]);
  });

  it("does nothing without a document", () => {
    expect(clearAnalyticsCookies(undefined, "whatsanalyze.com")).toEqual([]);
  });
});
