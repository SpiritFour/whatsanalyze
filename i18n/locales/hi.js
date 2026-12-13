// Vuetify has no Hindi; its few built-in labels stay English.
import { en as vuetify } from "vuetify/locale";
import messages from "../../utils/translations/hi.js";
import messengerLanding from "../../utils/messengers/landing/hi.js";
import wrapped from "./wrapped/hi.json";

export default {
  $vuetify: vuetify,
  ...messages,
  messengerLanding,
  ...wrapped,
};
