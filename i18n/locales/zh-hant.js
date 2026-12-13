import { zhHant as vuetify } from "vuetify/locale";
import messages from "../../utils/translations/zh-hant.js";
import messengerLanding from "../../utils/messengers/landing/zh-hant.js";
import wrapped from "./wrapped/zh-hant.json";

export default {
  $vuetify: vuetify,
  ...messages,
  messengerLanding,
  ...wrapped,
};
