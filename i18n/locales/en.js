import messages from "../../utils/translations/en.js";
import messengerLanding from "../../utils/messengers/landing/en.js";
import wrapped from "./wrapped/en.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  tester: {
    until: "Pro trial until {date}",
    ended: "Your Pro trial has ended.",
    feedback: "Share feedback",
    deadline: "Optional until {date}. Rate from 1 (not at all) to 5 (very).",
    useful: "How useful was Pro?",
    easy: "How easy was it to use?",
    realChat: "Did you upload a real chat?",
    whyNoChat: "Why not? (optional)",
    wouldPay: "Would you pay for it?",
    yes: "Yes",
    no: "No",
    comment: "What would you change? (optional)",
    privacy:
      "Only the team sees your answers. Leave out chat messages and personal details.",
    send: "Send feedback",
    thanks: "Thanks for your feedback!",
    error: "That didn’t work. Please try again later.",
    notTester:
      "This form is for people testing Pro with a login from us. If you have one, log in first.",
  },
};
