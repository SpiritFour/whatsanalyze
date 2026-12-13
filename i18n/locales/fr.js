import { fr as vuetify } from "vuetify/locale";
import messages from "../../utils/translations/fr.js";
import messengerLanding from "../../utils/messengers/landing/fr.js";
import wrapped from "./wrapped/fr.json";

export default {
  $vuetify: vuetify,
  ...messages,
  messengerLanding,
  ...wrapped,
};
