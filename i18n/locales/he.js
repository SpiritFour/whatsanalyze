import messages from "../../utils/translations/he.js";
import messengerLanding from "../../utils/messengers/landing/he.js";
import wrapped from "./wrapped/he.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  trial: {
    title: "ניסיון ב־WhatsAnalyze Pro",
    info: "חינם בדפדפן הזה. ללא תשלום או חידוש. מנוי בתשלום מקבל עדיפות.",
    email: "כתובת המייל שקיבלה את ההזמנה",
    code: "קוד חד־פעמי",
    start: "התחלת ניסיון בחינם",
    until: "ניסיון Pro עד {date}",
    ended: "תקופת הניסיון של Pro הסתיימה.",
    feedback: "שליחת משוב",
    deadline: "אפשר לענות עד {date}. הדירוג נע בין 1 (בכלל לא) ל־5 (מאוד).",
    useful: "עד כמה Pro היה שימושי?",
    easy: "עד כמה היה קל להשתמש בו?",
    comment: "מה כדאי לשנות? (לא חובה)",
    privacy:
      "רק הצוות יראה את התשובות. אין לכלול הודעות מהצ׳אט או פרטים אישיים.",
    send: "שליחה",
    thanks: "תודה על המשוב!",
    error:
      "נא לבדוק את הפרטים או לנסות שוב מאוחר יותר. לקוד יש תוקף והוא חד־פעמי.",
  },
};
