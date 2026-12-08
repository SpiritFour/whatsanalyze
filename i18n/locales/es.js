import { es as vuetify } from "vuetify/locale";
import messages from "../../utils/translations/es.js";
import messengerLanding from "../../utils/messengers/landing/es.js";
import wrapped from "./wrapped/es.json";

export default {
  $vuetify: vuetify,
  ...messages,
  messengerLanding,
  ...wrapped,
};
