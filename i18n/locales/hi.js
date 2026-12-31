import messages from "../../utils/translations/hi.js";
import messengerLanding from "../../utils/messengers/landing/hi.js";
import wrapped from "./wrapped/hi.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  trial: {
    title: "WhatsAnalyze Pro आज़माएँ",
    info: "इस ब्राउज़र में मुफ़्त। कोई भुगतान या नवीनीकरण नहीं। आपके सशुल्क प्लान को प्राथमिकता मिलेगी।",
    email: "वह ईमेल जिस पर निमंत्रण मिला",
    code: "एक बार इस्तेमाल होने वाला कोड",
    start: "मुफ़्त ट्रायल शुरू करें",
    until: "Pro ट्रायल {date} तक",
    ended: "आपका Pro ट्रायल खत्म हो गया है।",
    feedback: "राय दें",
    deadline: "{date} तक वैकल्पिक। 1 (बिल्कुल नहीं) से 5 (बहुत) तक अंक दें।",
    useful: "Pro कितना उपयोगी था?",
    easy: "इसका इस्तेमाल कितना आसान था?",
    comment: "आप क्या बदलना चाहेंगे? (वैकल्पिक)",
    privacy:
      "सिर्फ़ टीम आपके जवाब देखेगी। चैट के संदेश या निजी जानकारी न लिखें।",
    send: "राय भेजें",
    thanks: "आपकी राय के लिए धन्यवाद!",
    error:
      "जानकारी जाँचें या बाद में फिर कोशिश करें। कोड सीमित समय के लिए है और सिर्फ़ एक बार चलता है।",
  },
};
