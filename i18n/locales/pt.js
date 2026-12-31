import messages from "../../utils/translations/pt.js";
import messengerLanding from "../../utils/messengers/landing/pt.js";
import wrapped from "./wrapped/pt.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  trial: {
    title: "Experimente o WhatsAnalyze Pro",
    info: "Grátis neste navegador. Sem pagamento ou renovação. Seu plano pago tem prioridade.",
    email: "E-mail do convite",
    code: "Código de uso único",
    start: "Iniciar teste grátis",
    until: "Teste Pro até {date}",
    ended: "Seu teste Pro terminou.",
    feedback: "Dar opinião",
    deadline: "Opcional até {date}. Avalie de 1 (nada) a 5 (muito).",
    useful: "O Pro foi útil?",
    easy: "Foi fácil de usar?",
    comment: "O que você mudaria? (opcional)",
    privacy:
      "Só a equipe verá suas respostas. Não inclua mensagens nem dados pessoais.",
    send: "Enviar opinião",
    thanks: "Agradecemos sua opinião!",
    error:
      "Confira os dados ou tente mais tarde. Os códigos expiram e só funcionam uma vez.",
  },
};
