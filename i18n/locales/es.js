import messages from "../../utils/translations/es.js";
import messengerLanding from "../../utils/messengers/landing/es.js";
import wrapped from "./wrapped/es.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  tester: {
    until: "Prueba Pro hasta {date}",
    ended: "Tu prueba de Pro ha terminado.",
    feedback: "Dar tu opinión",
    deadline: "Opcional hasta {date}. Valora de 1 (nada) a 5 (mucho).",
    useful: "¿Te resultó útil Pro?",
    easy: "¿Fue fácil de usar?",
    realChat: "¿Subiste un chat real?",
    whyNoChat: "¿Por qué no? (opcional)",
    wouldPay: "¿Pagarías por ello?",
    yes: "Sí",
    no: "No",
    comment: "¿Qué cambiarías? (opcional)",
    privacy:
      "Solo el equipo verá tus respuestas. Omite mensajes de chat y datos personales.",
    send: "Enviar opinión",
    thanks: "¡Gracias por tu opinión!",
    error: "No ha funcionado. Inténtalo más tarde.",
    notTester:
      "Este formulario es para quienes prueban Pro con un acceso que les dimos. Si tienes uno, inicia sesión primero.",
  },
};
