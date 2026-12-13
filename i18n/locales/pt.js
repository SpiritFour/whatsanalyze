import { pt as vuetify } from "vuetify/locale";
import messages from "../../utils/translations/pt.js";
import messengerLanding from "../../utils/messengers/landing/pt.js";
import wrapped from "./wrapped/pt.json";

export default {
  $vuetify: vuetify,
  ...messages,
  messengerLanding,
  ...wrapped,
};
