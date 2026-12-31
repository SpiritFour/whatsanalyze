import messages from "../../utils/translations/es.js";
import messengerLanding from "../../utils/messengers/landing/es.js";
import wrapped from "./wrapped/es.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  trial: {
    title: "Prueba WhatsAnalyze Pro",
    info: "Gratis en este navegador. Sin pagos ni renovación. Tu plan de pago tiene prioridad.",
    email: "Correo de la invitación",
    code: "Código de un solo uso",
    start: "Iniciar prueba gratuita",
    until: "Prueba Pro hasta {date}",
    ended: "Tu prueba de Pro ha terminado.",
    feedback: "Dar tu opinión",
    deadline: "Opcional hasta {date}. Valora de 1 (nada) a 5 (mucho).",
    useful: "¿Te resultó útil Pro?",
    easy: "¿Fue fácil de usar?",
    comment: "¿Qué cambiarías? (opcional)",
    privacy:
      "Solo el equipo verá tus respuestas. Omite mensajes de chat y datos personales.",
    send: "Enviar opinión",
    thanks: "¡Gracias por tu opinión!",
    error:
      "Revisa los datos o inténtalo más tarde. Los códigos caducan y solo se usan una vez.",
  },
};
