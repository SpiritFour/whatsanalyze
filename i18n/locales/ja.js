import { ja as vuetify } from "vuetify/locale";
import messages from "../../utils/translations/ja.js";
import messengerLanding from "../../utils/messengers/landing/ja.js";
import wrapped from "./wrapped/ja.json";

export default {
  $vuetify: vuetify,
  ...messages,
  messengerLanding,
  ...wrapped,
};
