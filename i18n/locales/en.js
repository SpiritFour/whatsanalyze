import messages from "../../utils/translations/en.js";
import messengerLanding from "../../utils/messengers/landing/en.js";
import wrapped from "./wrapped/en.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  trial: {
    title: "Try WhatsAnalyze Pro",
    info: "Free in this browser. No payment or renewal. Your paid plan takes priority.",
    email: "Invited email address",
    code: "One-time code",
    start: "Start free trial",
    until: "Pro trial until {date}",
    ended: "Your Pro trial has ended.",
    feedback: "Share feedback",
    deadline: "Optional until {date}. Rate from 1 (not at all) to 5 (very).",
    useful: "How useful was Pro?",
    easy: "How easy was it to use?",
    comment: "What would you change? (optional)",
    privacy:
      "Only the team sees your answers. Leave out chat messages and personal details.",
    send: "Send feedback",
    thanks: "Thanks for your feedback!",
    error:
      "Please check your details or try again later. Codes expire and work only once.",
  },
};
