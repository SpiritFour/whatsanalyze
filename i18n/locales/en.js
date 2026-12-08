import { en as vuetify } from "vuetify/locale";
import messages from "../../utils/translations/en.js";
import messengerLanding from "../../utils/messengers/landing/en.js";
import wrapped from "./wrapped/en.json";

export default {
  $vuetify: vuetify,
  ...messages,
  messengerLanding,
  ...wrapped,
};
