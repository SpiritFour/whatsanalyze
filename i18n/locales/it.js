import { it as vuetify } from "vuetify/locale";
import messages from "../../utils/translations/it.js";
import messengerLanding from "../../utils/messengers/landing/it.js";
import wrapped from "./wrapped/it.json";

export default {
  $vuetify: vuetify,
  ...messages,
  messengerLanding,
  ...wrapped,
};
