export default {
  aiTitle: "Analisador de conversas do {messenger} com IA",
  upload: "Arraste a exportação da sua conversa do {messenger} para cá",
  pdfTitle: "Salve sua conversa do {messenger} em PDF",
  faqTitle: "Perguntas frequentes sobre conversas do {messenger}",
  guideLink: "Guia completo de exportação do {messenger}",
  wrappedAbout: "O que é a Retrospectiva do {messenger}?",
  mediaQuestion: "Como incluir fotos e mensagens de voz?",
  mediaAnswer:
    "Inclua os arquivos de mídia ao exportar. Abra o ZIP com as pastas originais para que o analisador encontre os arquivos.",
  encryptedNote:
    "Se conversas criptografadas recentes do Messenger estiverem faltando, use o download separado do armazenamento seguro. O guia mostra onde encontrar a opção.",
  stepTitles: [
    "Abra as configurações de exportação",
    "Escolha o que incluir",
    "Abra a exportação",
  ],
  steps: {
    signal: [
      "No Signal, abra Configurações → Conversas → Exportar histórico de conversas. No iPhone, procure Exportar conversas.",
      "Desbloqueie a exportação e escolha se quer incluir arquivos de mídia. O Signal exporta todas as conversas disponíveis de uma vez.",
      "Abra main.jsonl para ler o texto ou compacte a pasta completa para incluir fotos e áudio. Depois escolha uma conversa.",
    ],
    telegram: [
      "Abra a conversa no Telegram Desktop. Escolha ⋮ → Exportar histórico da conversa.",
      "Selecione JSON legível por máquina. Marque mensagens de voz e fotos se quiser incluí-las.",
      "Abra result.json para o texto ou compacte em ZIP a pasta completa da exportação com os arquivos de mídia.",
    ],
    meta: [
      "Abra a Central de Contas no {messenger} e escolha Suas informações e permissões → Exportar suas informações.",
      "Escolha seu perfil do {messenger}, exporte para seu dispositivo e inclua Mensagens. Escolha o período e o formato JSON, não HTML.",
      "Abra o ZIP baixado e escolha uma conversa. Mantenha o ZIP com suas pastas para incluir fotos e áudio.",
    ],
    line: [
      "Abre a conversa no LINE, toca em ≡ no topo e depois em Definições.",
      "Escolhe Exportar histórico de conversa. O LINE guarda a conversa num ficheiro de texto. Fotos e stickers são mencionados, mas não incluídos.",
      "Guarda o ficheiro .txt ou envia-o para ti e abre-o aqui.",
    ],
    kakaotalk: [
      "Abre a sala de conversa no KakaoTalk, toca em ≡ e depois no ícone ⚙.",
      "Escolhe Exportar mensagens. Só texto gera um ficheiro .txt; guardar tudo junta fotos e vídeos num ZIP.",
      "Abre o .txt ou o ZIP aqui. O KakaoTalk para Mac guarda um ficheiro .csv, que também funciona.",
    ],
  },
};
