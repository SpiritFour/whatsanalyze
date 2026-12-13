import { de as vuetify } from "vuetify/locale";
import messages from "../../utils/translations/de.js";
import messengerLanding from "../../utils/messengers/landing/de.js";
import wrapped from "./wrapped/de.json";

export default {
  $vuetify: vuetify,
  ...messages,
  messengerLanding,
  ...wrapped,
};
