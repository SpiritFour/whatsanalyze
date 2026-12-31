import messages from "../../utils/translations/he.js";
import messengerLanding from "../../utils/messengers/landing/he.js";
import wrapped from "./wrapped/he.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  tester: {
    until: "ניסיון Pro עד {date}",
    ended: "תקופת הניסיון של Pro הסתיימה.",
    feedback: "שליחת משוב",
    deadline: "אפשר לענות עד {date}. הדירוג נע בין 1 (בכלל לא) ל־5 (מאוד).",
    useful: "עד כמה Pro היה שימושי?",
    easy: "עד כמה היה קל להשתמש בו?",
    realChat: "העלית צ׳אט אמיתי?",
    whyNoChat: "למה לא? (לא חובה)",
    wouldPay: "היית משלם או משלמת על זה?",
    yes: "כן",
    no: "לא",
    comment: "מה כדאי לשנות? (לא חובה)",
    privacy:
      "רק הצוות יראה את התשובות. אין לכלול הודעות מהצ׳אט או פרטים אישיים.",
    send: "שליחה",
    thanks: "תודה על המשוב!",
    error: "זה לא עבד. נא לנסות שוב מאוחר יותר.",
    notTester:
      "הטופס הזה מיועד למי שבודקים את Pro עם פרטי כניסה שקיבלו מאיתנו. אם יש לך כאלה, צריך קודם להתחבר.",
  },
};
