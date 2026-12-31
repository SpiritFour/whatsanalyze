import messages from "../../utils/translations/pt.js";
import messengerLanding from "../../utils/messengers/landing/pt.js";
import wrapped from "./wrapped/pt.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  tester: {
    until: "Teste Pro até {date}",
    ended: "Seu teste Pro terminou.",
    feedback: "Dar opinião",
    deadline: "Opcional até {date}. Avalie de 1 (nada) a 5 (muito).",
    useful: "O Pro foi útil?",
    easy: "Foi fácil de usar?",
    realChat: "Você enviou uma conversa real?",
    whyNoChat: "Por que não? (opcional)",
    wouldPay: "Você pagaria por isso?",
    yes: "Sim",
    no: "Não",
    comment: "O que você mudaria? (opcional)",
    privacy:
      "Só a equipe verá suas respostas. Não inclua mensagens nem dados pessoais.",
    send: "Enviar opinião",
    thanks: "Agradecemos sua opinião!",
    error: "Não funcionou. Tente de novo mais tarde.",
    notTester:
      "Este formulário é para quem está testando o Pro com um acesso fornecido por nós. Se você tem um, entre primeiro.",
  },
};
