import { he as vuetify } from "vuetify/locale";
import messages from "../../utils/translations/he.js";
import messengerLanding from "../../utils/messengers/landing/he.js";
import wrapped from "./wrapped/he.json";

export default {
  $vuetify: vuetify,
  ...messages,
  messengerLanding,
  ...wrapped,
};
