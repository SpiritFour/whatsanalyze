import { messages } from "../utils/translations.js";
import { messengerLandingMessages } from "../utils/messengers/landingMessages.js";
import { wrappedMessages } from "../utils/wrapped/translations.js";
import {
  de as vuetifyDe,
  en as vuetifyEn,
  es as vuetifyEs,
  fr as vuetifyFr,
  it as vuetifyIt,
  pt as vuetifyPt,
  ja as vuetifyJa,
  ko as vuetifyKo,
  zhHant as vuetifyZhHant,
  he as vuetifyHe,
} from "vuetify/locale";

const vuetifyMessages = {
  de: vuetifyDe,
  en: vuetifyEn,
  es: vuetifyEs,
  fr: vuetifyFr,
  it: vuetifyIt,
  pt: vuetifyPt,
  ja: vuetifyJa,
  ko: vuetifyKo,
  "zh-hant": vuetifyZhHant,
  he: vuetifyHe,
  // Vuetify has no Hindi; its few built-in labels stay English.
  hi: vuetifyEn,
};

export default defineI18nConfig(() => ({
  legacy: true,
  fallbackLocale: "en",
  warnHtmlMessage: false,
  messages: Object.fromEntries(
    Object.entries(messages).map(([locale, localeMessages]) => [
      locale,
      {
        $vuetify: vuetifyMessages[locale],
        ...localeMessages,
        messengerLanding:
          messengerLandingMessages[locale] ?? messengerLandingMessages.en,
        ...(wrappedMessages[locale] || wrappedMessages.en),
      },
    ]),
  ),
}));
