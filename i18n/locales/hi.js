import messages from "../../utils/translations/hi.js";
import messengerLanding from "../../utils/messengers/landing/hi.js";
import wrapped from "./wrapped/hi.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  tester: {
    until: "Pro ट्रायल {date} तक",
    ended: "आपका Pro ट्रायल खत्म हो गया है।",
    feedback: "राय दें",
    deadline: "{date} तक वैकल्पिक। 1 (बिल्कुल नहीं) से 5 (बहुत) तक अंक दें।",
    useful: "Pro कितना उपयोगी था?",
    easy: "इसका इस्तेमाल कितना आसान था?",
    realChat: "क्या आपने कोई असली चैट अपलोड की?",
    whyNoChat: "क्यों नहीं? (वैकल्पिक)",
    wouldPay: "क्या आप इसके लिए पैसे देंगे?",
    yes: "हाँ",
    no: "नहीं",
    comment: "आप क्या बदलना चाहेंगे? (वैकल्पिक)",
    privacy:
      "सिर्फ़ टीम आपके जवाब देखेगी। चैट के संदेश या निजी जानकारी न लिखें।",
    send: "राय भेजें",
    thanks: "आपकी राय के लिए धन्यवाद!",
    error: "यह नहीं हो पाया। कृपया बाद में फिर कोशिश करें।",
    notTester:
      "यह फ़ॉर्म उन लोगों के लिए है जो हमारे दिए लॉगिन से Pro आज़मा रहे हैं। अगर आपके पास लॉगिन है, तो पहले लॉग इन करें।",
  },
};
