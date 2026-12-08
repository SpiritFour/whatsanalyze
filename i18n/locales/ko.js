import { ko as vuetify } from "vuetify/locale";
import messages from "../../utils/translations/ko.js";
import messengerLanding from "../../utils/messengers/landing/ko.js";
import wrapped from "./wrapped/ko.json";

export default {
  $vuetify: vuetify,
  ...messages,
  messengerLanding,
  ...wrapped,
};
