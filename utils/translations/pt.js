export default {
  // The document title is the one piece of every page that was never
  // localised: /de/ and /fr/ shipped English titles into Google's index.
  seo: {
    aboutDescription:
      "Quem faz o WhatsAnalyze: um grupo de amigos da universidade que criou um analisador de conversas que lê sua conversa no seu dispositivo.",
    homeTitle: "WhatsAnalyze - O analisador de conversas do WhatsApp",
    homeDescription:
      "O analisador de WhatsApp mais popular. Descobre as estatísticas das tuas conversas e exporta o teu chat em PDF sem carregar os teus dados.",
    exportGuideTitle:
      "Exportar conversa do WhatsApp: iPhone, Android, Web e PDF",
    exportGuideDescription:
      "Exporte uma conversa do WhatsApp no iPhone, Android, WhatsApp Web, Windows ou Mac: o que faz «Exportar conversa», se alguém é avisado e o que fazer se faltar.",
    pdfGuideTitle: "Exportar conversa do WhatsApp para PDF: salvar e imprimir",
    pdfGuideDescription:
      "Transforme uma conversa exportada do WhatsApp em um PDF com todas as mensagens, as fotos e estatísticas. Criado no seu navegador, sem upload. Prévia grátis.",
    signalTitle: "WhatsAnalyze - Como mudar do WhatsApp para o Signal",
    signalDescription:
      "Muda do WhatsApp para o Signal, transfere conversas de grupo e cria cópias de segurança.",
    signalGuideTitle:
      "Como exportar uma conversa do Signal no iPhone ou Android",
    signalGuideDescription:
      "Exporta as conversas do Signal com ou sem multimédia e abre o ficheiro para ver estatísticas, usar a IA ou criar um PDF.",
    signalAnalyzerTitle:
      "Analisador de conversas do Signal – Estatísticas, IA e PDF – WhatsAnalyze",
    signalAnalyzerDescription:
      "Abre a exportação do Signal. Vê a atividade, as palavras e os emojis, faz uma pergunta à IA ou cria um PDF.",
  },
  signalPages: {
    navAnalyzer: "Analisador de conversas do Signal",
    dropTitle: "Arrasta para aqui a exportação do Signal",
    checkedNote: "Passos atualizados a {date}",
    nextText:
      "O Signal exporta todas as conversas disponíveis. Abre o ficheiro no navegador e escolhe uma. Mantém o main.jsonl ou o ZIP original privado: a escolha não elimina as outras conversas.",
    ctaNote: "Lido no navegador · ZIP ou main.jsonl · Estatísticas grátis",
    nextTitle: "Depois escolha o que quer ver",
  },
  exportGuidePage: {
    compareEyebrow: "Outras ferramentas",
    compareTitle: "WhatsAnalyze comparado com outras ferramentas",
    compareText:
      "Depois de exportar, muita gente também olha estas ferramentas. O que cada uma lê, se sua conversa fica no seu aparelho, o que você recebe e quanto custa.",
    compareBrandonLink: "WhatsAnalyze e What Brandon Thinks em detalhe",
    compareSourceLead:
      "Das próprias páginas de cada ferramenta, lidas em {date}:",
    compare: {
      reads: {
        label: "Lê",
        us: "A exportação do próprio WhatsApp (.zip ou .txt)",
        exporter:
          "Principalmente o banco de dados do WhatsApp do celular (Android, com a chave) ou um backup do iPhone feito no computador",
        chatgpt: "Uma exportação que você envia",
        brandon: "Uma exportação ou gravação de tela que você envia",
        chatstats: "Uma exportação que você envia",
      },
      local: {
        label: "A conversa fica no seu aparelho",
        us: "Sim. Só a IA na nuvem, se você escolher, recebe trechos anonimizados, processados pela Anthropic ou OpenAI",
        exporter: "Sim: você roda no seu próprio computador",
        chatgpt:
          "Não: enviada à OpenAI. No Free, Plus e Pro pode ser usada para treinar modelos se você não desativar",
        brandon:
          "Não: enviada aos servidores dele, apagada até 7 dias após seu último relatório",
        chatstats:
          "Não: enviada aos servidores dele. Resumos de IA com Claude, GPT ou Grok",
      },
      gets: {
        label: "O que você recebe",
        us: "Estatísticas, respostas da IA sobre a conversa, a conversa em PDF, um PDF de prova judicial",
        exporter: "Seu histórico de conversa em HTML, JSON ou texto",
        chatgpt: "Respostas ao que você perguntar sobre a conversa",
        brandon: "Um relatório com a opinião de uma IA sobre sua conversa",
        chatstats: "Estatísticas, mapas de atividade e resumos de IA",
      },
      price: {
        label: "Preço",
        us: "Estatísticas e IA no aparelho grátis. PDF {pdfPrice} em pagamento único, Pro {proPrice} por mês",
        exporter: "Grátis e de código aberto (licença MIT)",
        chatgpt: "Plano Free: 3 arquivos enviados por dia",
        brandon:
          "Sem preço único: depende do país e da conversa, mostrado antes de pagar",
        chatstats:
          "Grátis: 3 conversas enviadas. Planos pagos a partir de US$ 5 por mês",
      },
    },
    heroCta: "Já exportou? Abra sua conversa",
    checkedNote: "Passos conferidos na Central de Ajuda do WhatsApp em {date}",
    phoneTitle: "Passo a passo no iPhone e no Android",
    explainerCta: "Já tem o arquivo? Abra aqui",
    computerLink: "No computador? Passos para WhatsApp Web, Windows e Mac",
    nextEyebrow: "Próximo passo",
    nextTitle: "Abra sua exportação aqui mesmo",
    nextText:
      "Solte aqui o arquivo .zip ou .txt. Ele é lido no seu navegador e fica no seu dispositivo, a menos que você pergunte à IA na nuvem ou compartilhe a conversa. Depois escolha o que quer ver.",
    cardOpen: "Abrir",
    cardContinue: "Continuar com esta conversa",
    cardStatsTitle: "Estatísticas da conversa",
    cardStatsText:
      "Quem escreve mais, em que horários, as palavras e emojis mais usados. Grátis.",
    cardAiTitle: "Análise da conversa com IA",
    cardAiText:
      "A IA responde sua pergunta sobre a conversa: quem se esforça mais, o clima, os assuntos recorrentes. No seu aparelho ou anonimizada na nuvem.",
    cardPdfTitle: "Conversa em PDF",
    cardPdfText:
      "A conversa inteira em um PDF para imprimir, com as fotos se você as exportou. Prévia grátis, PDF completo por {price} em pagamento único.",
    cardCourtTitle: "PDF de prova judicial",
    cardCourtText:
      "Linhas numeradas, horários exatos e impressão digital SHA-256, para advogados e tribunais.",
    ctaTitle: "Exportação pronta? Abra aqui",
    ctaButton: "Abrir meu arquivo",
    ctaNote: "Lido no seu navegador · .zip ou .txt · Estatísticas grátis",
  },
  pdfPage: {
    navLabel: "Conversa do WhatsApp em PDF",
    heroTitle: "Exportar uma conversa do WhatsApp para PDF",
    heroSubtitle: "Igual à sua conversa no celular, só que em PDF.",
    heroCta: "Criar meu PDF",
    heroNote:
      "Prévia grátis · PDF completo por {price}, pagamento único · Sem conta",
    exampleAlt:
      "Páginas de um PDF criado a partir de uma conversa de exemplo do WhatsApp",
    uploadTitle: "Solte sua exportação e receba o PDF",
    uploadText:
      "Abra uma exportação do WhatsApp, Signal, Telegram, Facebook Messenger, Instagram, LINE ou KakaoTalk. O PDF é criado no seu navegador.",
    guideLink: "Ainda não exportou? Como exportar uma conversa do WhatsApp",
    contentsEyebrow: "O que tem dentro",
    contentsTitle: "A sua conversa, como a conhece",
    card1Title: "A conversa inteira",
    card1Text:
      "Cada mensagem com remetente, data e hora, em ordem, e as fotos ao lado se você exportou com mídia.",
    card2Title: "Igual ao seu telemóvel",
    card2Text:
      "Escolha iPhone ou Android, claro ou escuro. Os balões, os separadores de dia e as horas aparecem como está habituado.",
    card3Title: "Feito para papel",
    card3Text:
      "Um estilo que poupa tinta para imprimir, números de página em cada folha e um botão Imprimir que envia a conversa diretamente para a sua impressora.",
    stepsTitle: "Em três passos",
    step1Title: "Exporte a conversa",
    step1Text:
      "No WhatsApp, abra a conversa e escolha “Exportar conversa”. Inclua a mídia se o PDF deve mostrar as fotos.",
    step2Title: "Solte aqui",
    step2Text: "O .zip ou o .txt abre no seu navegador, e nada é enviado.",
    step3Title: "Baixe o PDF",
    step3Text:
      "A prévia com as 100 primeiras mensagens é grátis. A conversa inteira custa {price}, em pagamento único.",
    courtEyebrow: "Para advogados e tribunais",
    courtTitle: "Precisa da conversa como prova?",
    courtText:
      "O PDF de prova judicial é uma transcrição sóbria em preto e branco: linhas numeradas, horários exatos, uma impressão digital SHA-256 da sua exportação e uma lista de anexos.",
    courtButton: "PDF de prova judicial",
    faqTitle: "Perguntas sobre o PDF",
    faq1Q: "O WhatsApp exporta conversas em PDF?",
    faq1A:
      "Não. O WhatsApp exporta uma conversa como arquivo .zip ou .txt. O WhatsAnalyze transforma esse arquivo em PDF, no seu navegador.",
    faq2Q: "É grátis?",
    faq2A:
      "A prévia com as 100 primeiras mensagens é grátis. O PDF completo da conversa inteira custa {price} em pagamento único, e com o Pro você baixa quantos quiser.",
    faq3Q: "Minha conversa é enviada para algum lugar?",
    faq3A:
      "Não. O arquivo é lido e o PDF é criado no seu navegador. O pagamento do PDF completo é feito pelo Stripe, e sua conversa não faz parte dele.",
    faq4Q: "As fotos vêm junto?",
    faq4A:
      "Sim, se você exportar a conversa com mídia: as fotos aparecem no PDF ao lado das mensagens. Sem mídia, você recebe um PDF do texto.",
    faq5Q: "Funciona com grupos e no iPhone?",
    faq5A:
      "Sim. Qualquer conversa individual ou em grupo, exportada do iPhone, Android, WhatsApp Web, Windows ou Mac.",
    faq6Q: "Como imprimo uma conversa do WhatsApp?",
    faq6A:
      "Exporte a conversa, abra o arquivo aqui e escolha Imprimir: a impressora recebe as mesmas páginas do PDF. As primeiras 100 mensagens são grátis para imprimir, e o estilo que economiza tinta foi feito para papel.",
    faq7Q: "Como salvo uma conversa do WhatsApp em PDF no celular?",
    faq7A:
      "No WhatsApp, abra a conversa, escolha Exportar conversa e salve o arquivo no celular. Depois abra esta página no navegador do celular, escolha o arquivo e salve o PDF. Você não precisa de nenhum aplicativo.",
    ctaTitle: "Sua conversa em PDF",
    ctaButton: "Criar meu PDF",
    ctaNote: "Prévia grátis · Criado no seu navegador",
    analysisLink:
      "Também quer gráficos e estatísticas? Obtenha o PDF da análise",
  },
  pdfTool: {
    styleTitle: "Estilo",
    style: {
      iphone_light: "iPhone claro",
      iphone_dark: "iPhone escuro",
      android_light: "Android claro",
      android_dark: "Android escuro",
      ink: "Poupar tinta",
      custom: "Personalizado",
      romance: "Romântico",
      vintage: "Vintage",
      midnight: "Meia-noite",
      pastel: "Pastel",
      contrast: "Alto contraste",
    },
    adjustTitle: "Ajustar",
    pointOfView: "Ponto de vista",
    pointOfViewHint:
      "No telemóvel de quem a conversa é vista: as mensagens dessa pessoa ficam à direita.",
    textSize: "Tamanho do texto",
    size: {
      s: "P",
      m: "M",
      l: "G",
    },
    showTimes: "Mostrar horas",
    showMedia: "Mostrar fotos",
    showNames: "Nomes sobre as mensagens (conversas de grupo)",
    printPreparing: "A preparar…",
    printOpen: "Abrir o PDF para imprimir",
    print: "Imprimir",
    printHint:
      "Imprime a pré-visualização gratuita (primeiras 100 mensagens), tal como no PDF.",
    printHintFull: "Imprime a conversa inteira, tal como no PDF.",
    previewRange: "Mensagens {start}–{end} de {total}",
    previewMedia: "Primeira foto ou mensagem de voz",
    previewPrevious: "Anterior",
    previewNext: "Seguinte",
    subtitle: "{count} mensagens · {from} – {to}",
    previewNotice:
      "Pré-visualização: {shown} de {total} mensagens. O PDF completo tem todas.",
    mediaNotLoaded:
      "As fotos não são mostradas: esta conversa foi restaurada sem os seus ficheiros. Volte a largar a exportação para as incluir.",
    // An importer's placeholders for media it can't carry (LINE, KakaoTalk).
    media: {
      photo: "Foto omitida",
      video: "Vídeo omitido",
      voice: "Mensagem de voz omitida",
      sticker: "Figurinha omitida",
      gif: "GIF omitido",
      file: "Arquivo omitido",
      contact: "Contato omitido",
      deleted: "Esta mensagem foi apagada",
    },
    cover: {
      eyebrow: "Conversa do {app}",
      messages: "mensagens",
      days: "dias",
      people: "pessoas",
      badge: "Pré-visualização gratuita · primeiras {count} mensagens",
      footer:
        "Criado no seu navegador com o WhatsAnalyze. A sua conversa não foi enviada para isso.",
    },
    outro: {
      title: "Esta foi a pré-visualização",
      missingLabel: "mensagens a mais não estão nesta pré-visualização",
      progress: "{shown} de {total} mensagens mostradas",
      ctaTitle: "Obtenha a conversa inteira em PDF",
      ctaText:
        "Cada mensagem e cada foto, no estilo que escolheu. {price} uma vez, sem conta nem subscrição.",
      moreTitle: "Mais do WhatsAnalyze",
      analysisTitle: "Análise da conversa",
      analysisText:
        "Quem escreve mais, quando falam, os vossos emojis e palavras favoritas, em gráficos.",
      aiTitle: "Análise da conversa com IA",
      aiText:
        "Pergunte o que a conversa diz sobre a relação e receba respostas honestas.",
      courtTitle: "PDF de prova para tribunal",
      courtText:
        "Uma transcrição numerada com horas exatas e impressões SHA-256, para advogados e tribunais.",
      wrappedTitle: "WhatsApp Wrapped",
      wrappedText:
        "O seu ano em conversa como uma história para partilhar com quem esteve nela.",
      privacy:
        "Este PDF foi criado no seu navegador. A sua conversa não foi enviada para isso.",
    },
    design: {
      pro: "Pro",
      proNote:
        "Os designs Pro aparecem aqui para os experimentar. O seu PDF inclui-os quando tiver o PDF completo.",
      colorsTitle: "As suas cores",
      color: {
        page: "Fundo",
        bubbleIn: "Mensagens deles",
        bubbleOut: "As suas mensagens",
        accent: "Destaque",
      },
      backgroundTitle: "Fundo",
      pattern: {
        none: "Nenhum",
        dots: "Pontos",
        hearts: "Corações",
        stars: "Estrelas",
        grid: "Grelha",
        waves: "Ondas",
        confetti: "Confetes",
        photo: "A sua foto",
      },
      choosePhoto: "Escolher uma foto",
      dim: "Clarear a foto",
      coverTitle: "Capa",
      backgroundPeek: "Corações, estrelas, ondas… ou a tua própria foto",
      avatarsPeek: "As fotos deles em vez de iniciais",
      coverPeek: "Título, dedicatória, cor e foto",
      coverHeading: "Título",
      coverDedication: "Dedicatória",
      coverDedicationPlaceholder: "Para o nosso 5.º aniversário",
      coverColor: "Cor da capa",
      coverColorReset: "Usar a cor do estilo",
      coverPhoto: "Foto da capa",
      coverPhotoUpload: "Carregar uma foto",
      coverFaces: "Círculos de perfil",
      coverFacesHint: "Iniciais ou as fotos de perfil que escolheres",
      coverFacesChoose: "Escolher fotos de perfil →",
      removePhoto: "Remover a foto",
      coverPreviewLabel: "Capa",
      fontTitle: "Tipo de letra",
      avatarsTitle: "Fotos de perfil",
      avatarsHint:
        "Aparecem nos círculos no topo da conversa em vez das iniciais.",
      avatarChoose: "Escolher",
      avatarUpload: "Escolher uma foto de perfil para {name}",
      avatarRemove: "Remover a foto de perfil de {name}",
      bookCompact: "Compacto",
      bookCompactHint:
        "Os meses com poucas mensagens continuam na mesma página.",
      proDownloadNote:
        "O seu design usa opções Pro. A pré-visualização gratuita é impressa com o aspeto padrão; o PDF completo tem o seu design.",
      fontsHidden:
        "Os tipos de letra a que faltam letras desta conversa estão ocultos, para que nada seja impresso com falhas.",
      font: {
        default: "Padrão",
        serif: "Livro",
        rounded: "Arredondado",
        typewriter: "Máquina de escrever",
      },
      book: "Formato de livro",
      bookHint: "Um capítulo por mês, com o mês em cada página.",
    },
    hideSystem:
      "Ocultar avisos do WhatsApp (entradas, chamadas perdidas, encriptação)",
    analysisPages: "Páginas de análise: gráficos e curiosidades",
    analysis: {
      title: "A vossa conversa em números",
      perDay: "mensagens por dia",
      busiestDay: "dia mais ativo",
      busiestHour: "hora mais ativa",
      perPerson: "Mensagens por pessoa",
      timeline: "Mensagens ao longo do tempo",
      timeOfDay: "Mensagens por hora do dia",
      weekdays: "Mensagens por dia da semana",
      funFacts: "Curiosidades",
      words: "palavras",
      wordsPerMessage: "palavras por mensagem",
      uniqueWords: "palavras diferentes",
      longestMessage: "caracteres na mensagem mais longa",
      others: "Outros",
    },
    paper: "Papel",
    paperSize: {
      a4: "A4",
      letter: "Carta",
      a5: "A5",
    },
    dateRange: "Só estes dias",
    dateFrom: "De",
    dateTo: "Até",
    dateReset: "Todos os dias",
    dateLastMonth: "Último mês",
    dateLast3Months: "Últimos 3 meses",
    dateLastYear: "Último ano",
    resetDesign: "Repor todas as definições",
    tabs: {
      look: "Aspeto",
      design: "Design",
      content: "Conteúdo",
    },
    layoutTitle: "Texto e papel",
    empty:
      "Não há mensagens nestes dias. Escolha outros dias, ou todos, para ver a conversa.",
    tabsLabel: "Definições",
    previewTabsLabel: "Pré-visualização",
    previewRegion: "Pré-visualização da conversa",
  },
  subscribePage: {
    title: "Veja tudo o que a IA encontrou na sua conversa",
    subtitle:
      "O Pro abre a leitura completa da IA de cada conversa: cada pessoa, cada padrão, cada momento. Com o coach de IA e PDFs completos ilimitados.",
    activeTitle: "Sua assinatura está ativa",
    activeSubtext:
      "Você tem acesso completo a todos os recursos e downloads de PDF ilimitados.",
    subscriptionIdLabel: "ID da assinatura",
    emailLabel: "E-mail vinculado",
    validUntilLabel: "Válida até",
    openAnalyzer: "Abrir o analisador de conversas",
    continueBack: "Voltar onde estava",
    returning: "Tudo pronto — a levá-lo de volta…",
    returningToPdf: "Tudo pronto — levando você de volta para criar seu PDF…",
    openWrapped: "Abrir o WhatsApp Wrapped",
    managePortal: "Gerenciar assinatura",
    openingPortal: "Abrindo…",
    logout: "Sair",
    logoutConfirm: "Quer mesmo sair?",
    activating:
      "Pagamento recebido — estamos ativando sua assinatura. Isso leva alguns segundos.",
    linkErrorHint:
      "Renove abaixo ou verifique de novo com o e-mail e o ID da assinatura do seu recibo.",
    planTier: "Acesso Pro",
    firstMonth: "primeiro mês",
    followOn: "depois {price} / mês",
    billing: "Cobrança",
    monthly: "Mensal",
    yearly: "Anual",
    yearlySave: "economize até {percent}%",
    perYear: "por um ano",
    yearlyNote:
      "{month} por mês, {percent}% a menos do que pagando mês a mês. Depois do ano, {price} por mês até você cancelar.",
    planLabel: "Plano",
    ultraTitle: "A nossa IA mais poderosa",
    ultraText:
      "Tudo o que o Pro tem, com {n} análises de IA e respostas do coach por dia. As suas primeiras {strong} análises de cada dia são escritas pelo nosso modelo de IA mais poderoso.",
    ultraCta: "Obter Ultra",
    upgradeTitle: "Experimente o Ultra por {price} no primeiro mês",
    upgradeText:
      "São {off} de desconto para assinantes Pro, depois {price} / mês. O seu Pro termina com o mês já pago e não é renovado.",
    fromAiTitle: "Sua leitura está esperando por você",
    fromAiText:
      "Assine e você volta direto para ela, e o relatório completo é feito na hora.",
    fromPdfTitle: "Seu PDF está esperando por você",
    fromPdfText:
      "Assine e você volta direto para a sua conversa, e o PDF completo é feito na hora.",
    aiReadingTitle: "A leitura completa da IA",
    aiReadingText:
      "O perfil de cada pessoa e todos os padrões, assuntos e momentos que a prévia gratuita guarda. Para cada conversa que você trouxer.",
    aiCoachTitle: "O coach de IA",
    aiCoachText:
      "Faça perguntas sobre a sua conversa e receba ajuda com o que responder. Leituras e respostas do coach juntas: até {n} por dia.",
    pdfTitle: "PDFs completos ilimitados",
    pdfText:
      "Históricos inteiros com cada mensagem, sua data e hora, para guardar ou imprimir. Quantos você precisar.",
    wrappedTitle: "A experiência completa do WhatsApp Wrapped",
    wrappedText:
      "Libere todos os slides, a análise emocional, as frases mais usadas e os stories para compartilhar.",
    wrappedAiTitle: "{cards} cartões de IA para o teu Wrapped",
    wrappedAiText:
      "Que emoji és tu, a vossa mensagem do ano, o vosso ano em filme: escrito pela IA a partir do vosso chat, para cada Wrapped que fizeres.",
    privacyTitle: "Privado por natureza",
    privacyText:
      "Sua conversa é lida no seu navegador. Para a IA, os nomes de quem está na conversa, telefones, e-mails e links são substituídos antes de qualquer envio. Outros nomes nas mensagens permanecem. Não guardamos sua conversa, e o provedor de IA não a usa para treinamento.",
    compareTitle: "Prévia gratuita ou Pro",
    compareFree: "Prévia",
    comparePro: "Pro",
    compareChartsFree: "Gráficos",
    compareTitlesFree: "Títulos",
    compare_people: "Quem é quem",
    compare_dynamics: "Como interagem",
    compare_topics: "Sobre o que falam",
    compare_highlights: "Momentos memoráveis",
    compare_coach: "Coach de IA",
    compare_pdf: "PDF completo da conversa",
    compareAll: "Tudo",
    compareCoachFree: "Algumas respostas por dia",
    compareCoachPro: "Até {n} por dia",
    comparePdfFree: "{price} cada",
    comparePdfPro: "Ilimitados",
    redirecting: "Redirecionando para a Stripe…",
    secureTag:
      "🔒 Checkout Stripe criptografado de 256 bits. Cancele quando quiser.",
    restoreTitle: "Restaure ou verifique seu acesso",
    restoreText:
      "Já é assinante? Digite seu e-mail e o ID da assinatura (do e-mail de recibo) para ativar neste aparelho. Assinaturas anteriores à mudança para a Stripe continuam valendo: use o ID do PayPal que começa com I-.",
    emailFieldLabel: "Endereço de e-mail",
    verifying: "Verificando…",
    verifyCta: "Verificar acesso",
    forgotIdLink: "Esqueceu o ID da assinatura? Enviar por e-mail",
    forgotIdNeedEmail:
      "Digite seu e-mail acima e toque novamente em “Esqueceu o ID da assinatura?”.",
    forgotIdSent:
      "Se encontrarmos uma assinatura para este e-mail, acabamos de enviar o ID e o link de acesso para ele. Confira também a pasta de spam.",
    forgotIdTooMany: "Muitas solicitações. Tente novamente em uma hora.",
    verifySuccess: "Assinatura verificada com sucesso!",
    errorMissingFields: "Digite o e-mail e o ID da assinatura.",
    errorVerifyFailed: "Não foi possível verificar a assinatura.",
    errorUnexpected: "Ocorreu um erro inesperado.",
    errorCheckout: "Não foi possível iniciar o pagamento. Tente de novo.",
    errorPortalMissing: "Falta o e-mail ou o ID da assinatura.",
    errorPortalFailed: "Não foi possível abrir o portal do cliente.",
  },
  analyzeYourChat: "Começar",
  wrappedVideo: {
    label:
      "O Prêmio do Grupo da Família: Ben apresenta e a vovó ganha com a Retrospectiva do WhatsApp dos dois",
    note: "Vídeo gerado por IA, em inglês com legendas em português. A vovó e o Ben não são reais, e a conversa deles é inventada.",
  },
  wrappedAiTeaser: {
    // The line under the features on /wrapped/ (pages/wrapped/index.vue).
    landingLead:
      "Quer mais do que números? A IA lê a mesma conversa e diz-lhe quem se esforça mais, qual é o ambiente e o que se repete.",
    landingLink: "Análise de conversas do WhatsApp com IA",
  },
  wrapped: {
    heroTitle: "WhatsApp Wrapped {currentYear}",
    heroSubtitle:
      "Seu ano no WhatsApp, resumido em incríveis insights! Descubra seus melhores amigos de chat, os momentos mais ativos e fatos divertidos sobre suas conversas.",
    analyzeSafely:
      "Analise seus chats com segurança: Todo o processamento é feito localmente no seu navegador, seus dados nunca saem do dispositivo.",
    ctaButton: "Começar",
    featuresTitle: "O que há no seu WhatsApp Wrapped?",
    featuresList: {
      topChatters:
        "📊 Principais Contatos: Veja com quem você mais conversou este ano.",
      peakTimes: "⏰ Horários de Pico: Descubra quando você está mais ativo.",
      mostUsedEmojis:
        "😂 Emojis Mais Usados: Descubra quais emojis você usa mais.",
      messageInsights:
        "💬 Insights de Mensagens: Veja contagens de mensagens, palavras e padrões ao longo do tempo.",
      groupChats:
        "👥 Grupos: Mergulhe na dinâmica de grupo e descubra quem fala mais.",
    },
    ctaSectionTitle: "Descubra Sua História no WhatsApp",
    ctaSectionText:
      "Curioso para saber com quem você mais falou este ano ou qual é o seu emoji mais usado? Descubra fatos divertidos, padrões ocultos e insights incríveis com apenas um clique.",
    funFactsTitle: "Fatos Divertidos sobre o WhatsApp",
    funFactsIntro:
      "Sabia que a média de mensagens enviadas por dia é 42? Ou que emojis compõem mais de 20% das mensagens?",
    funFactsList: {
      longestChat:
        "🎉 Conversa em grupo mais longa durou mais de 36 horas sem parar!",
      topEmoji:
        "😂 Emoji mais usado em {currentYear}: A carinha rindo com lágrimas de alegria!",
      busiestDay:
        "📅 O dia mais movimentado no WhatsApp do ano: Véspera de Ano Novo.",
    },
    howToExportTitle: "Como exportar seu chat do WhatsApp",
    howToExport: {
      iPhoneTitle: "No iPhone:",
      iPhoneStep1:
        "Abra o WhatsApp e vá para o chat ou grupo de chat que você deseja exportar.",
      iPhoneStep2:
        "Toque no nome do chat na parte superior, role para baixo e selecione Exportar Chat.",
      iPhoneStep3: "Escolha Sem Mídia e salve o arquivo localmente.",
      androidTitle: "No Android:",
      androidStep1:
        "Abra o WhatsApp e vá para o chat ou grupo de chat que você deseja exportar.",
      androidStep2:
        "Toque nos três pontos no canto superior direito e depois em Mais > Exportar Chat.",
      androidStep3: "Escolha Sem Mídia e salve o arquivo no seu dispositivo.",
    },
    testimonial1:
      "WhatsApp Wrapped me deu uma nova perspectiva sobre minhas conversas. Fiquei surpreso ao ver meus horários mais ativos e com quem falei mais. É divertido e perspicaz!",
    testimonial2:
      "Adorei as estatísticas de emojis! É uma maneira divertida de refletir sobre meus chats e ver como meus relacionamentos evoluíram ao longo do ano.",
  },
  titleGoogle: "WhatsAnalyze - O analisador de bate-papo do WhatsApp",
  metaDescription:
    "Analisador mais popular do WhatsApp ✓ Agora oferecendo bate-papos em grupo ✓ Revele o caráter de seus amigos ✓ Estatísticas gratuitas e exportação de bate-papo em PDF. Comece agora!",
  metaDescriptionWhatsExport:
    "Analisador mais popular do WhatsApp ✓ Agora com exportação de bate-papo em PDF ✓ Revele o caráter de seus amigos ✓ Estatísticas gratuitas. Comece agora!",
  metaDescriptionSignal:
    "Mude do WhatsApp para o Signal ✓ Transfira seus bate-papos em grupo ✓ Crie backups ✓ Estatísticas gratuitas e exportação de bate-papo em PDF. Comece agora!",
  backupWhatsApp: "Faça backup de seus dados do WhatsApp",
  exportAsPDF: "Salve seu bate-papo como PDF",
  convertToPDF: "Converta seus dados do WhatsApp exportados para PDF",
  ctaBullets:
    "✓ Chats em grupo ✓ Crie seu chat em PDF ✓ Privacidade em primeiro lugar",
  getFreePDFPreview: "Obtenha sua visualização gratuita do PDF",
  generateYourChatPDF: "Gere seu PDF de bate-papo",
  getChatBeautiful:
    "Obtenha seu bate-papo como um belo PDF com informações reveladoras e fatos interessantes. Smileys mais usados, compartilhamento de fala e muito mais...",
  analyzeMyChat: "Analise meu bate-papo",
  analyzeYourOwnWhatsapp: "Analyze your own WhatsApp data",
  analyzeInSeconds: "Analise seu bate-papo do WhatsApp",
  revealInsights:
    "Obtenha informações sobre <strong>seus bate-papos</strong> - Agora com gráficos mais interessantes, <strong>estatísticas gratuitas</strong> e completo<strong> Exportação de PDF</strong>",
  interestedAbout:
    "Interessado em seus próprios dados de bate-papo? Dê um mergulho profundo em seus dados!",
  donateWithPaypal: "Doar com PayPal",
  didWeMake: "A sua imagem está a ser criada",
  imageReady: "A sua imagem está pronta",
  saveImage: "Guardar imagem",
  imageFailed: "Não foi possível criar a imagem. Tente novamente.",
  preparingAnalysis: "A preparar a sua análise…",
  buyUsCoffee:
    "O WhatsAnalyze é gratuito. Se ajudou você, uma doação o mantém funcionando.",
  getResults:
    "Você receberá todos os resultados como uma imagem exatamente como apresentada em seu dispositivo. A geração pode demorar um pouco.",
  headerTextFeaturesTable:
    "Recursos e soluções de ferramentas de exportação de PDF",
  goToPDF: "Ir para o download do PDF",
  downloadPDF: "Baixe seu Chat em PDF",
  pdfMediaIncluded: "{found} de {total} arquivos de mídia incluídos",
  pdfMediaMissing:
    "Faltam na sua exportação: {missing} dos arquivos a que a conversa se refere. O PDF pode listá-los, mas não mostrá-los. Para incluí-los, exporte a conversa novamente no WhatsApp com “Incluir mídia”.",
  // The PDF can't draw this chat's letters yet (utils/pdf/scriptGap.js).
  pdfScript: {
    title: "O PDF ainda não consegue imprimir o idioma desta conversa",
    languages: "Ainda não está na fonte do PDF: {languages}",
    body: "A pré-visualização usa as fontes do seu dispositivo, por isso aparece certa. O PDF usa uma fonte própria, que ainda não tem letras para este idioma, e as suas mensagens sairiam em branco. Por isso, por enquanto, não oferecemos o PDF para esta conversa.",
    imageHint:
      "Salvar os seus resultados como imagem funciona: use “{button}” mais acima.",
    toolNote:
      "A pré-visualização abaixo aparece certa, mas o PDF imprimiria as suas mensagens em branco, por isso o download ainda não está disponível para esta conversa.",
    names:
      "Faltam letras destes nomes no tipo de letra do PDF, por isso o PDF mostra: {names}",
  },
  pdfStyleCourtHint:
    "Transcrição sóbria a preto e branco com hash de integridade, índice de anexos e campo de assinatura: para tribunais e autoridades.",
  pdfStyleCourtFeature1: "Linhas numeradas com data e hora exatas",
  pdfStyleCourtFeature2:
    "Impressão SHA-256 do seu ficheiro de exportação na capa",
  pdfStyleCourtFeature3: "Índice de anexos com o hash de cada ficheiro",
  pdfStyleCourtFeature4:
    "Margem para encadernação, «Página X de Y» e bloco de assinatura",
  fullChat: "Seu Chat Completo",
  tabItemiOS1:
    "<span>No iPhone <b>abra</b> o WhatsApp e o <b>chat</b> ou <b>grupo de chat</b> que você deseja exportar > no topo <b>toque no</b> nome do chat.</span>",
  tabItemiOS2: "<span>Na informação do chat, role até o fim.</span>",
  tabItemiOS3: "<span>Toque em <b>Exportar Chat</b>.</span>",
  tabItemiOS4: "<span>Escolha <b>Sem Mídia</b>.</span>",
  tabItemiOS5:
    "<span>Toque em <b>Salvar em Arquivos</b> para salvar no seu iPhone.</span>",
  tabItemiOS6:
    "<span>Finalmente selecione <b>No meu iPhone</b> e <b>salve</b> para salvar localmente.</span>",
  tabItemiOS7:
    "<span>Por último, você pode selecionar seu .zip exportado para ser analisado.</span>",
  tabItemAndroid1:
    "<span>No seu telefone Android abra este Site no <b>Chrome</b> e toque no botão <b>adicionar à tela inicial</b> e pressione instalar</span>",
  tabItemAndroid2:
    "<span>Abra o <b>WhatsApp</b> e toque no chat que deseja exportar > toque nos <b>três pontos</b> no canto superior direito.</span>",
  tabItemAndroid3: "<span>No novo menu toque em <b>Mais</b>.</span>",
  tabItemAndroid4: "<span>Toque em <b>Exportar chat</b>.</span>",
  tabItemAndroid5:
    "<span>Escolha Sem Mídia ou <b>Incluir Mídia</b> se desejar incluir suas imagens e outros arquivos na exportação.</span>",
  tabItemAndroid6:
    "<span>Agora na vista de compartilhamento toque em <b>WhatsAnalyze</b> ou alternativamente se você pulou o passo 1 envie para você mesmo via <b>E-Mail</b> ou salve no <b>Google Drive</b>.</span>",
  selectFile: "Selecione o arquivo pela caixa acima",
  messages: "Mensagens",
  totalWords: "Total de palavras:",
  mostUsedEmojie: "Emojis mais usados:",
  longestMessage: "Mensagem mais longa:",
  uniqueWords: "Acervo de palavras (palavras únicas usadas):",
  avgWords: "Média de palavras por mensagem:",
  firstMessage: "primeira Mensagem",
  lastMessage: "Última mensagem",
  youChatted: "Você conversou por",
  days: "dias",
  messagesTotal: "Mensagens no total",
  faqWhatsapp: "FAQs sobre chats do WhatsApp",
  privacyFAQTitle: "Meus dados de chat são realmente privados?",
  privacyFAQContent:
    "Sim. As estatísticas são calculadas no seu navegador, e a sua conversa fica guardada apenas neste dispositivo para que possa voltar a ela. Nunca é guardada nos nossos servidores. Só duas coisas saem do seu dispositivo, e só se as escolher: a IA na nuvem recebe um excerto anonimizado (nomes de quem está na conversa substituídos e sem números de telefone, emails nem links), e um link de partilha guarda uma cópia encriptada dos resultados, nunca a conversa. Pode esquecer as conversas guardadas quando quiser e consultar o código aberto no GitHub.",
  howToExport: "Como exportar seu chat do WhatsApp",
  howToExportLong:
    " Todos podem exportar facilmente seu chat ou grupo de chat do WhatsApp. Abra\n o WhatsApp no dispositivo em que você está atualmente logado > Toque no\n chat > Vá para as configurações do chat > Role para baixo e toque em Exportar chat >\n Escolha exportar com ou sem mídia.",
  howToGroup: "Como exportar seu grupo de chat do WhatsApp",
  howToExportOn: "Como exportar seu chat em",
  howToGroupLong:
    'Exportar seu grupo de chat do WhatsApp funciona como um chat normal. Abra o\n WhatsApp com o dispositivo em que você está logado. Vá para o chat\n e toque em "Mais" e depois Exportar chat. Agora você pode escolher exportar\n o chat com ou sem Mídia.',
  howToArchiveiOS: "Como Arquivar todos os chats do WhatsApp no iOS",
  howToArchiveiOSLong:
    'No iOS você pode Arquivar seus chats do WhatsApp abrindo o WhatsApp e então\n tocar em "Configurações" na barra de navegação. Toque em chats e depois Arquivar\n Todos os Chats.',
  howToArchiveAndroid: "Como Arquivar todos os chats do WhatsApp no Android",
  howToArchiveAndroidLong:
    'No Android abra o WhatsApp e toque no ícone de três pontos no canto\n superior direito. Toque em "Configurações" e depois "Chats". Na nova tela toque\n em "Histórico de chat" e "Arquivar todos os chats".',
  howToBackupiOS:
    "Como fazer Backup do chat do WhatsApp no iOS incluindo o iOS 14",
  howToBackupiOSLong:
    'Ao fazer backup do seu chat do WhatsApp no seu iPhone você pode carregar sua\n conta em um novo dispositivo facilmente. Abra o WhatsApp, toque em "Configurações" no\n canto inferior direito. Em seguida, toque em "Chats" e "Backup de Chat" depois\n pressione "Fazer Backup Agora"',
  howToBackupAndroid: "Como fazer Backup do chat do WhatsApp no Android",
  howToBackupAndroidLong:
    'Para fazer backup do bate-papo do WhatsApp em seu dispositivo Android, toque no ícone de três pontos no canto superior direito da tela. Toque em "Configurações" e depois em "Chats".\n Em seguida, pressione o botão "Chat backup" e, na tela seguinte, o botão "Back Up"',
  howToTransferSignal:
    "Como transferir Grupos de Chat do WhatsApp para o Signal\n",
  howToTransferSignalLong:
    "Crie um grupo no Signal com seus contatos do WhatsApp, agora clique no\n grupo ou nos três pontos no canto superior direito. Na tela de Configurações toque\n em link do grupo copie o link. Finalmente, vá para o WhatsApp e cole o link\n na caixa de chat do grupo que você deseja migrar.",
  howToTransferTelegram: "Como transferir o WhatsApp para o Telegram",
  howToTransferTelegramLong:
    "Abra o chat que deseja transferir no WhatsApp e toque nos três pontos no canto superior direito. Selecione Exportar Chat e no menu Compartilhar selecione Telegram. Você pode escolher exportar com ou sem mídia. Você pode repetir este passo para todos os chats que deseja transferir.",
  howToTransferToIphone: "Como transferir o WhatsApp do Android para o Iphone",
  howToTransferToIphoneLong:
    "Atualmente não existe uma maneira fácil de transferir seus chats entre os sistemas operacionais, o mais fácil é arquivar os chats que você deseja manter como PDF e começar novos.",
  fileWrong:
    "<strong>Formato de arquivo errado!</strong> <br />\n Por favor, faça upload do arquivo <strong>.txt</strong> ou<strong>.zip</strong> que\n você obteve ao exportar seu chat!",
  shareTargetMissing:
    "<strong>O chat compartilhado não chegou.</strong> <br />Compartilhe-o de novo pelo WhatsApp ou envie aqui o arquivo <strong>.txt</strong> ou <strong>.zip</strong> exportado.",
  fileDrop: "Solte o arquivo agora!",
  fileDone: "<strong>Concluído!</strong> Veja sua análise abaixo.",
  fileSuccess: "<strong>Arraste</strong> ou <strong>selecione</strong>",
  fileSelect: '<strong style="text-decoration: underline">Selecione </strong>',
  fileAnother: "outro arquivo para analisá-lo.",
  fileZip: "seu arquivo .zip ou .txt do WhatsApp nesta caixa.",
  fileProcessing: "<strong>Processando</strong> seu arquivo...",
  love: "Feito com ❤️ por quatro amigos.",
  openSource:
    "Este projeto é <b>open-source</b> e todo o código é <b>público</b> em\n <b>GitHub</b>",
  pageNameSignal: "Como mudar para o Signal do WhatsApp",
  pageNameExport: "Como exportar seu Chat do WhatsApp",
  addToHomescreen: "adicionar à tela inicial",
  people: "Pessoas",
  changeView: "Mudar Ponto de Vista",
  groupChat:
    "Selecione o número de participantes para mostrar individualmente. Todos os outros são agrupados.",
  groupInfo:
    'Se você selecionar "2", apenas as duas pessoas com mais mensagens são mostradas\n individualmente. Outros são agrupados como "Outros"',
  infoSec:
    '<b>Nenhum</b> dado de <b>chat</b> é enviado a qualquer servidor. Tudo é executado <b>localmente</b> no seu navegador para garantir a privacidade. <a href="#faq-privacy" class="black--text">Leia mais sobre privacidade.</a>',
  infoPriv:
    'Este projeto é <b>open-source</b> e todo o código é <b>público</b> no<b>github</b>. <a\n class="black--text"\ntarget="_blank"\n href="https://github.com/SpiritFour/whatsanalyze"\n >\nConfira você mesmo.',
  examplePDF: "Exemplo de PDF de uma exportação de chat:",
  exampleDataLabel: "Dados de exemplo",
  haveALook:
    "Dê uma olhada neste gráfico da nossa conversa, gerado pelo whatsanalyze.com.",
  testimonialHeadline:
    "Analise seus chats <strong> obtenha insights diretos dos dados</strong>",
  jennifer:
    "Visualizar o chat com meus amigos revelou muito sobre nosso relacionamento. Sempre pensei que eu era quem enviava mais mensagens. Muito legal ver todos esses fatos divertidos sobre nossa história. Continuem assim e adicionem mais visuais bonitos.",
  lara: "Incrível ver um histórico completo do WhatsApp de relance. Tenho chats de vários anos e ver como o relacionamento é refletido no chat é incrível. Adoro que meus arquivos não sejam carregados e que tudo funcione diretamente no meu navegador.",
  says: "diz",
  about: "Sobre nós",
  impressumLanguageNote:
    "O aviso legal, as condições de compra e assinatura, as informações sobre a retratação e a política de privacidade são os originais alemães juridicamente vinculativos. Após o texto alemão das condições de compra e da retratação há uma tradução em inglês. Os demais termos de utilização estão em inglês.",
  withdrawal: {
    button: "Retrate-se do contrato aqui",
    title: "Retratar-se do contrato",
    metaDescription:
      "Comprou o Pro, o Ultra ou um PDF e mudou de ideia? Retrate-se do contrato on-line em até 14 dias. Você recebe um comprovante por e-mail.",
    intro:
      "Você tem 14 dias após a compra para se retratar, sem precisar dar um motivo. Preencha o formulário e confirme. O comprovante chega na hora por e-mail.",
    nameLabel: "Seu nome",
    emailLabel: "E-mail para o comprovante",
    emailHint:
      "De preferência o que você usou para pagar, para encontrarmos sua compra.",
    purchaseLabel: "O que você comprou?",
    pdf: "Exportação em PDF",
    pdfNote:
      "Se antes de pagar você concordou que o PDF fosse fornecido imediatamente, o direito de retratação terminou aí. Mesmo assim, você pode enviar o formulário: analisamos cada caso.",
    referenceLabel: "ID da assinatura ou data da compra (opcional)",
    referenceHint:
      "O ID começa com “sub_” e está no seu e-mail de confirmação.",
    next: "Continuar",
    reviewTitle: "Confira e confirme",
    change: "Alterar algo",
    confirm: "Confirmar retratação",
    sending: "Enviando…",
    doneTitle: "Recebemos sua retratação",
    doneText:
      "Recebida em {time}. Estamos enviando um comprovante para {email}.",
    doneNext:
      "Vamos verificar sua compra e responder por e-mail. Se houver valor a devolver, você o recebe em até 14 dias, pelo mesmo meio de pagamento que usou.",
    error:
      "Não deu certo. Tente de novo ou envie sua retratação por e-mail para {email}. Ela vale do mesmo jeito.",
    cancelNote:
      "Só quer evitar a próxima cobrança? Então cancele sua assinatura. Você mantém o acesso até o fim do período pago.",
    infoLink: "Ler as informações sobre a retratação",
  },
  cancellation: {
    button: "Cancelar contratos aqui",
    title: "Cancelar seu contrato",
    metaDescription:
      "Cancele o WhatsAnalyze Pro ou Ultra on-line, sem fazer login. A confirmação chega na hora por e-mail.",
    contractLabel: "Qual contrato você quer cancelar?",
    referenceLabel: "ID da assinatura (opcional)",
    emailLabel: "E-mail",
    emailHint:
      "De preferência o que você usou para pagar. A confirmação também vai para ele.",
    kindLabel: "Tipo de cancelamento",
    ordinary: "Cancelamento comum",
    goodCause: "Cancelamento extraordinário por justa causa",
    reasonLabel: "Motivo do cancelamento",
    endLabel: "Quando o contrato deve terminar?",
    earliest: "O mais cedo possível",
    onDate: "Em uma data específica",
    dateLabel: "Data",
    confirm: "cancelar agora",
    doneTitle: "Recebemos seu cancelamento",
    doneText:
      "Recebido em {time}. Estamos enviando um e-mail para {email}. Leia-o, por favor: ele diz quando seu contrato termina ou o que ainda precisamos de você.",
    save: "Salvar cancelamento",
    error:
      "Não deu certo. Tente de novo ou envie seu cancelamento por e-mail para {email}. Ele vale do mesmo jeito.",
    // /cancel-confirm, behind the link in the mail.
    confirmPage: {
      title: "Este cancelamento é seu?",
      text: "Confirme que o cancelamento foi pedido por você. Só então encerramos sua assinatura, no fim do período já pago. Sem a sua confirmação, ela continua sem alterações.",
      button: "Sim, fui eu que cancelei",
      doneTitle: "Pronto, obrigado",
      expired:
        "Este link não funciona mais ou está incompleto. Você pode enviar o formulário de novo: com o ID da assinatura, não precisa de link; sem ele, você recebe um novo. Ou responda ao nosso e-mail.",
      error:
        "Não deu certo, então nada foi encerrado ainda. Tente de novo ou responda ao nosso e-mail.",
    },
  },
  checkoutConsent: {
    missing: "Marque esta caixa para continuar.",
    withdrawalInfo: "Informações sobre a retratação",
    terms: "Condições de compra",
  },
  aboutPoints:
    "Somos um grupo de <b>amigos da universidade</b>. Como recentemente todos deixamos o WhatsApp e queríamos analisar como nossos chats evoluíram ao longo dos anos. <br /> <br /> Como <b>estudantes de Ciência da Computação</b> somos paranóicos e achamos que podemos fazer tudo melhor, naturalmente queríamos construir uma solução própria, onde <b>nenhum dado pessoal</b> é compartilhado ou tornado público.",
  exampleGraphSubtitle1:
    "John e Jane provavelmente escrevem mais às 4 da manhã. Tarde...",
  exampleGraphSubtitle2:
    "...e John escreve um pouco mais no geral do que Jane.",
  pdfCustomizeTitle: "Queres outro visual?",
  pdfCustomizeLink:
    "Personaliza este PDF: estilos, tipos de letra, capa e mais →",
  pdfMadeLocally: "Criado neste dispositivo: a tua conversa nunca é carregada.",
  pdfStatusCharts: "A desenhar os teus gráficos…",
  voicePage: {
    title: "Transcreve mensagens de voz das tuas conversas",
    description:
      "Transcreve mensagens de voz do WhatsApp, Signal, Telegram, Facebook Messenger e Instagram com o Pro. Lê as transcrições na pré-visualização e guarda-as no PDF.",
    heroSubtitle:
      "Lê as mensagens de voz da tua conversa em texto e guarda-as no PDF. Com o Pro.",
    example: {
      first: "Já estou na estação. Levo alguma coisa para o jantar?",
      second: "Só um pouco de pão, por favor. A massa está quase pronta!",
    },
    pdfLink: "Transcrição de mensagens de voz",
    cta: "Abrir a ferramenta de PDF",
    stepsTitle: "Como transcrever mensagens de voz",
    privacyTitle: "Transcrição no teu dispositivo",
    privacy:
      "O navegador processa o áudio no teu dispositivo. Escolhe o idioma falado ou deixa o modelo detetá-lo.",
    courtNote:
      "O PDF de provas lista os anexos originais. Usa o PDF normal da conversa para incluir as transcrições.",
    steps: {
      export: {
        title: "Exporta com áudio",
        text: "Carrega o ZIP da exportação com os ficheiros de áudio. Se incluir várias conversas, escolhe a que pretendes.",
      },
      transcribe: {
        title: "Transcreve com o Pro",
        text: "Abre a secção de mensagens de voz e inicia a transcrição. Mantém o separador aberto durante o processamento.",
      },
      review: {
        title: "Lê e guarda",
        text: "Revê o texto sob cada mensagem na pré-visualização e descarrega o PDF da conversa com as transcrições.",
      },
    },
  },
  voiceTranscript: {
    needsMedia:
      "O áudio não está carregado: esta conversa foi restaurada sem os ficheiros. Volta a largar a exportação (.zip com ficheiros) para as transcrever.",
    title: "Mensagens de voz como texto",
    count: "Esta conversa tem {count} mensagens de voz.",
    description:
      "Escreve no teu PDF o que foi dito por baixo de cada uma. Transcritas neste dispositivo, em português, inglês, espanhol, alemão e muitas outras línguas: nada é enviado.",
    downloadNote:
      "A primeira transcrição descarrega um modelo de voz de cerca de {size} MB. O teu navegador pode reutilizá-lo.",
    language: "Língua",
    auto: "Detetar automaticamente",
    model: "Modelo",
    modelBase: "Padrão ({size} MB)",
    modelSmall: "Mais preciso ({size} MB)",
    suggestAccurate:
      "Para francês, «Mais preciso» comete cerca de metade dos erros. Descarrega mais e demora mais tempo.",
    start: "Transcrever {count} mensagens de voz",
    unlock: "Desbloquear com Pro",
    stop: "Parar",
    downloading: "A descarregar o modelo de voz… {percent}%",
    starting: "A iniciar o modelo de voz…",
    progress: "A transcrever a mensagem de voz {done} de {total}",
    estimating: "a calcular o tempo restante…",
    timeLeft: "faltam cerca de {time}",
    keepOpen:
      "Corre neste dispositivo. Mantém este separador aberto; o que estiver feito fica guardado se parares.",
    done: "{count} de {total} mensagens de voz transcritas: estão no teu PDF.",
    failed:
      "{count} mensagens de voz ficaram sem transcrição. Podes tentar novamente ou mantê-las como áudio na conversa.",
    error:
      "A transcrição parou inesperadamente. Tenta de novo ou descarrega o PDF sem ela.",
    promptTitle: "Incluir as mensagens de voz como texto?",
    promptBody:
      "{count} mensagens de voz ainda não têm transcrição. Podem ser transcritas neste dispositivo, com o que foi dito impresso por baixo de cada uma.",
    promptYes: "Transcrever e descarregar",
    promptNo: "Descarregar sem elas",
    counting: "A medir as mensagens de voz…",
    estimate:
      "{audio} de áudio: normalmente cerca de {time} num computador, mais num telemóvel. Vais ver quanto falta.",
    seconds: "{count} s",
    minutes: "{count} min",
  },
  pdfStatusPreparing: "A preparar as tuas mensagens e fotos…",
  pdfStatusPages: "A paginar… {percent} %",
  purchaseConfirming: "Pagamento recebido — confirmando sua compra…",
  purchaseBuilding: "Obrigado! Criando seu PDF…",
  purchaseNeedsMedia: "Pago. Mais um passo para as tuas mensagens de voz",
  purchaseNeedsMediaHint:
    "Esta conversa voltou sem o áudio. Volta a largar a exportação (.zip com ficheiros): as mensagens de voz são transcritas e o teu PDF é criado logo a seguir.",
  purchaseReady: "Seu PDF está pronto",
  purchaseReadyHint:
    "Ele foi salvo no seu dispositivo. Você pode baixá-lo de novo com “Baixar agora”.",
  purchaseFailed:
    "Seu pagamento foi concluído, mas não foi possível criar o PDF",
  purchaseFailedHint: "Toque em “Baixar agora” para tentar de novo.",
  pdfPrintReadyHint:
    "O teu PDF está pronto: toca outra vez para o imprimir ou partilhar.",
  pdfSaveOpen: "Salvar PDF",
  pdfSaveReadyHint:
    "Seu PDF está pronto: toque de novo e depois em “Salvar em Arquivos”.",
  purchaseReadyTapHint:
    "Toque em “Salvar PDF” e depois em “Salvar em Arquivos”.",
  pdfAssembling:
    "A juntar as páginas… numa conversa longa pode demorar alguns segundos.",
  waitingForPDF:
    "A geração do PDF pode demorar um pouco, às vezes até 10 minutos, dependendo do seu dispositivo. Por favor, tenha paciência.",
  chatTimeline: "Linha do Tempo do Chat",
  messagesPerDay: "Mensagens por Dia",
  messagesPer: "Mensagens por",
  person: "Pessoa",
  hour: "Hora",
  timeOfDay: "Hora do Dia",
  month: "Mês",
  weekday: "Dia da Semana",
  wordCloud: "Nuvem de Palavras",
  downloadAllGraphs: "Baixe todos os gráficos de uma vez!",
  shareWithFriends:
    "Compartilhe-os com seus amigos, tudo gratuito só para você ❤️️",
  downloadResults: "Download Results",
  shareLinkCtaTitle: "Compartilhe sua análise por link",
  shareLinkCtaSubtitle:
    "Só os gráficos desta página são compartilhados. Suas mensagens não são enviadas e não podem ser lidas pelo link.",
  shareLinkTitle: "Minha análise de conversa do WhatsApp",
  shareLinkCreateAndShare: "Criar link e compartilhar",
  shareLinkCreateAndCopy: "Criar link e copiar",
  shareLinkCopied: "Link copiado para a área de transferência",
  shareLinkShared: "Link compartilhado",
  shareLinkError: "Não foi possível criar o link. Tente novamente.",
  shareLinkTooLarge:
    "Esta análise é grande demais para compartilhar por link. Você ainda pode compartilhar os gráficos como imagens.",
  shareLinkInviteText:
    "Olha como é a nossa conversa! Analise a sua também — ela é lida direto no seu celular.",
  sharedHighlightsLoading: "Abrindo a análise compartilhada…",
  sharedHighlightsMissing: "Esta análise não está disponível",
  sharedHighlightsErrorText:
    "O link pode estar incompleto ou a análise pode ter sido removida.",
  sharedHighlightsCtaTitle: "Curioso sobre a sua própria conversa?",
  sharedHighlightsCtaText:
    "Analise direto no navegador. Suas mensagens ficam no seu dispositivo, a menos que você pergunte à IA na nuvem ou as compartilhe.",
  sharedHighlightsCtaButton: "Analisar minha conversa",
  socialCardOverviewKicker: "Nosso chat",
  socialCardOverviewTitle: "A história toda em números",
  socialCardMessages: "Mensagens",
  socialCardDays: "Dias",
  socialCardPeople: "Pessoas",
  socialCardPerDay: "Por dia",
  socialCardDuelKicker: "O duelo",
  socialCardDuelTitle: "Quem fala mais?",
  socialCardRankingKicker: "O ranking",
  socialCardRankingTitle: "Quem fala mais?",
  socialCardVoiceNotes: "Áudios",
  socialCardClockKicker: "24 horas por dia",
  socialCardClockTitle: "Coruja vs. madrugador",
  socialCardNightOwl: "Coruja",
  socialCardEarlyBird: "Madrugador",
  socialCardEmojiKicker: "Pódio dos emojis",
  socialCardEmojiTitle: "Emojis mais usados",
  socialCardWordsKicker: "Palavras típicas",
  socialCardWordsTitle: "Palavras que só eles usam",
  socialCardShowAll: "Ver todos ({count})",
  socialCardMore: "+{count} outros",
  lookingFor: "Procurando por",
  pdfDownload: "Download de PDF",
  loadingMedia:
    "Carregando suas <span>imagens</span>, <span>vídeos</span> e <span>documentos</span>",
  downloadFreePreviewPDF: "Baixar <b>prévia gratuita</b> do PDF",
  downloadFullChatPDF: "Baixar <b>PDF completo</b> do chat",
  downloadExcerptPDF: "Baixar <b>trecho</b> em PDF",
  popupTitle: "Desbloqueie o PDF completo",
  popupSubtitle: "Assine para todas as conversas, ou pague uma vez por esta.",
  popupInfo:
    "Pagamento seguro com Stripe. O PDF é baixado assim que o pagamento for confirmado.",
  downloadNow: "Baixar agora",
  bestValue: "Recomendado",
  popupFirstMonth: "primeiro mês",
  popupSubscriptionPerk:
    "A leitura completa da IA e o coach de IA para cada conversa, e PDFs completos de todas.",
  popupSubscriptionTerms: "Depois {price}/mês. Cancele quando quiser.",
  popupSubscriptionMore: "Ver tudo o que o Pro inclui",
  popupOneTimePerk: "Só esta conversa. Sem conta, sem assinatura.",
  closeButton: "Fechar",
  pricingTitle: "Escolha o Seu Plano",
  pricingSubtitle: "Selecione um plano que atenda às suas necessidades.",
  freeTierTitle: "Plano Gratuito",
  freeTierDescription:
    "Resultados limitados e download de pré-visualização único.",
  chooseFreeTier: "Escolher Gratuito",
  oneTimeTitle: "Pagamento Único",
  oneTimeDescription:
    "Baixe um relatório completo em PDF do seu chat. Por apenas {price}.",
  chooseOneTime: "Comprar Agora",
  subscriptionTitle: "Assinatura Mensal",
  subscriptionDescription:
    "A leitura completa da IA e o coach para cada conversa, e PDFs completos ilimitados. Primeiro mês por {price}, depois {monthlyPrice} por mês.",
  subscriptionPriceFirstMonth: "{price} Primeiro Mês",
  subscriptionPriceAfter: "{price}/mês",
  chooseSubscription: "Assinar Agora",
  then: "depois",
  toolsHub: {
    supportTitle:
      "Isso parece sério. Você não precisa lidar com isso sozinho(a).",
    supportText:
      "Se você ou outra pessoa estiver em perigo, ligue agora para o número de emergência local. Para apoio gratuito e confidencial, encontre uma linha de ajuda no seu país em findahelpline.com (no Brasil, CVV: 188).",
    headerTools: "Ferramentas",
    seoTitle: "Ferramentas e utilitários para WhatsApp – WhatsAnalyze",
    seoDescription:
      "Ferramentas individuais e rápidas para conversas do WhatsApp. De rastreamento de inatividade a contagem de mensagens e tempos de resposta: no navegador, com IA na nuvem opcional.",
    ogTitle: "Ferramentas e utilitários para WhatsApp – WhatsAnalyze",
    ogDescription:
      "Ferramentas focadas para WhatsApp. Veja quem mandou a última mensagem e analise pausas sem envio de dados.",
    heroEyebrow: "Ferramentas e utilitários para WhatsApp",
    heroTitle: "Ferramentas específicas para suas conversas do WhatsApp",
    heroSubtitle:
      "Ferramentas rápidas e focadas que leem sua conversa no navegador. Responda a perguntas específicas sobre suas conversas. Só a IA na nuvem, se você perguntar a ela, recebe trechos.",
    heroCta: "Abrir rastreador de inatividade",
    heroNote:
      "Estatísticas no navegador · IA na nuvem opcional · Gratuito e código aberto",
    heroCardBadge: "Ferramenta ativa",
    heroCardTitle: "Quem enviou a última mensagem?",
    heroCardDesc:
      "Calcule a duração do silêncio, o tempo de resposta e descubra os maiores intervalos da sua conversa.",
    heroCardBtn: "Testar rastreador de inatividade →",
    sectionToolsEyebrow: "Ferramentas disponíveis e em breve",
    sectionToolsTitle: "Escolha o que deseja medir",
    sectionToolsText:
      "Cada ferramenta roda direto no navegador. Sem cadastro, sem envio de dados para servidores.",
    toolInactivityTitle: "Inatividade e última mensagem",
    toolInactivityText:
      "Descubra quem enviou a última mensagem, meça a latência de resposta e veja pausas históricas.",
    toolAiTitle: "Analisador de conversas com IA",
    toolAiText:
      "Deixe a IA descrever a sua conversa: o papel de cada pessoa, como interagem, os vossos temas e melhores momentos. No seu dispositivo ou na nuvem.",
    toolPdfTitle: "Conversa do WhatsApp em PDF",
    toolPdfText:
      "A sua conversa como aparece no telemóvel: iPhone ou Android, claro ou escuro, ou a poupar tinta para papel. Pré-visualize, imprima ou descarregue o PDF.",
    toolCourtTitle: "PDF de prova jurídica",
    toolCourtText:
      "Formate conversas em relatórios PDF para processos com carimbos de data/hora exatos.",
    toolRelationshipTitle: "Comprovação de relacionamento para visto",
    toolRelationshipText:
      "Gere linhas do tempo verificadas e gráficos de frequência para processos de imigração.",
    toolCounterTitle: "Contador de mensagens e linhas",
    toolCounterText:
      "Conte linhas, volume de mensagens por pessoa e participação em conversas individuais e grupos.",
    toolVocabularyTitle: "Contador de palavras e vocabulário",
    toolVocabularyText:
      "Descubra a contagem de palavras, tamanho médio das frases e riqueza do vocabulário.",
    toolHeatmapTitle: "Horários de pico e mapa de calor",
    toolHeatmapText:
      "Analise em quais horários a conversa tem mais picos nas 24 horas do dia.",
    toolViewerTitle: "Leitor e pesquisa de conversas",
    toolViewerText:
      "Abra uma conversa exportada e leia como no app. Pesquise, filtre por pessoa ou data e vá para qualquer dia.",
    previousTool: "Ferramenta anterior ({group})",
    nextTool: "Próxima ferramenta ({group})",
    openTool: "Abrir ferramenta",
    comingSoon: "Em breve",
    sectionPillarsEyebrow: "Privacidade por padrão",
    sectionPillarsTitle: "Por que ferramentas 100% locais são importantes",
    sectionPillarsText:
      "Suas conversas são confidenciais. Por isso sua conversa fica no seu dispositivo, a menos que você pergunte à IA na nuvem ou a compartilhe.",
    pillar1Title: "100% no navegador e seguro",
    pillar1Text:
      "As estatísticas e os PDFs são criados no seu dispositivo. Só se você perguntar à IA na nuvem são enviados trechos da conversa.",
    pillar2Title: "Sem instalação, resultados na hora",
    pillar2Text:
      "Sem cadastro e sem baixar aplicativo. Basta soltar o arquivo exportado para ver as métricas.",
    pillar3Title: "Código aberto e auditável",
    pillar3Text:
      "Código transparente disponível no GitHub. Suas conversas permanecem totalmente em suas mãos.",
    sectionStepsEyebrow: "Como funciona",
    sectionStepsTitle: "Da exportação do chat às estatísticas em segundos",
    step1Title: "Exportar conversa do WhatsApp",
    step1Text:
      "Exporte qualquer conversa individual ou grupo sem mídia no WhatsApp do seu celular.",
    step2Title: "Escolher a microferramenta",
    step2Text:
      "Selecione a pergunta que deseja responder: inatividade, contagem de mensagens ou tempo de resposta.",
    step3Title: "Ver resultados na hora",
    step3Text:
      "Confira as estatísticas imediatamente ou passe para a análise completa do WhatsApp.",
    guideLink: "Guia detalhado de exportação do WhatsApp",
    ctaTitle: "Prefere uma visão completa em um único painel?",
    ctaButton: "Iniciar análise completa do WhatsApp",
    ctaNote:
      "Analise gráficos, nuvens de palavras, retrospectivas e exporte livros em PDF.",
    disclaimer:
      "WhatsAnalyze é um projeto de código aberto independente e não tem vínculo com o WhatsApp ou a Meta.",
    analyticsGroupTitle: "Análises e métricas de conversa",
    analyticsGroupDesc:
      "Ferramentas focadas no navegador para medir dinâmica, contagem de mensagens, vocabulário e horários.",
    courtGroupTitle: "Exportações PDF e provas legais",
    courtGroupDesc:
      "Relatórios em PDF para processos judiciais e linhas do tempo verificadas para pedidos de visto.",
    situationsGroupTitle: "Entenda o que se passa",
    toolSameFightText:
      "Veja o que se repete nas suas discussões e encontre ideias para falar de outra forma.",
    toolTextingFirstText:
      "Quem começa as conversas e com que rapidez cada um responde.",
    toolLosingInterestText:
      "Tempos de resposta, os silêncios mais longos e o ponto em que estão, com calma.",
    toolWhatToReplyText:
      "Transforme o seu rascunho numa resposta mais calma e clara, nas suas próprias palavras.",
    toolNewYearText:
      "Uma lista de resoluções para cada um de vocês e para os dois juntos, a partir do que o vosso chat mostra mesmo.",
  },
  homeLanding: {
    // The hero title; {messenger} is heroMessenger, a line of its own
    // that names each supported app in turn
    // (components/landing/MessengerWord.vue).
    heroTitle: "Analise seu {messenger}",
    heroMessenger: "bate-papo do {messenger}",
    worksWith: "Funciona com",
    howToExport: "Como exportar uma conversa do {messenger}",
    wrappedButton: "Ver a sua história",
    wrappedNav: "Wrapped — A conversa como história",
    heroEyebrow: "Analisador de conversas do WhatsApp",
    heroSubtitle:
      "Veja quem escreve mais, quando e sobre o quê. Sua conversa é lida no seu navegador e fica no seu dispositivo, a menos que você pergunte à IA na nuvem ou a compartilhe.",
    resultsEyebrow: "A sua conversa",
    resultsTitle: "A sua análise",
    sampleResultsTitle: "Análise da conversa de exemplo",
    sampleOwnChat: "Experimentar com a sua conversa",
    previewEyebrow: "O que você recebe",
    previewTitle: "Estes gráficos contam a sua história",
    previewFree: "Grátis, 100% privado no seu dispositivo.",
    previewText:
      "Mensagens por hora, partilha da conversa, nuvens de palavras, curiosidades e muito mais.",
    statsHowTitle: "Estatísticas da sua conversa sem a enviar",
    statsHowText:
      "O seu navegador lê o ficheiro e faz todas as contas. A sua conversa fica no seu dispositivo.",
    statsHow1Title: "Calculado no seu dispositivo",
    statsHow1Text:
      "A sua conversa é aberta e analisada diretamente no navegador. Para as estatísticas, nenhum servidor e nenhuma IA a lê.",
    statsHow2Title: "Todos os gráficos grátis",
    statsHow2Text:
      "Quem escreve mais, quando escrevem, as vossas palavras e emojis, curiosidades e muito mais. Sem precisar de conta.",
    statsHow3Title: "Para qualquer conversa",
    statsHow3Text:
      "Casais, melhores amigos, família ou grupos, do WhatsApp, Instagram, Telegram e outras apps de mensagens.",
    wrappedEyebrow: "Novo este ano",
    pdfEyebrow: "Exportação em PDF",
    pdfText:
      "Transforme toda a conversa num documento limpo e pronto a imprimir — as estatísticas à frente e cada mensagem a seguir.",
    pressTitle: "Com a confiança da imprensa e de quem nos lê",
    faqEyebrow: "Bom saber",
    aboutEyebrow: "Quem somos",
    ctaTitle: "Pronto para ver a sua própria conversa?",
    // The feature row along the foot of the home page's first screen
    // (components/landing/HomeFeatures.vue)
    features: {
      label: "O que você recebe",
      pdfTitle: "Chat em PDF",
      pdfText: "Cada mensagem, pronta para imprimir e guardar.",
      aiEyebrow: "Ideia de presente com IA",
      aiQuestion:
        "Qual seria o melhor presente para a pessoa com quem você conversa?",
      aiCta: "Pergunte à IA",
      chartsTitle: "Gráficos e estatísticas",
      chartsText: "Quem escreve mais, quando e sobre o quê.",
      newYearEyebrow: "Balanço de Ano Novo com IA",
      newYearQuestion: "Crie resoluções de Ano Novo para o seu relacionamento",
      newYearCta: "Pergunte à IA",
    },
  },
  metaJsonRequired:
    "Seleciona JSON ao pedir a exportação no Facebook, Messenger ou Instagram e abre o ficheiro JSON ou ZIP.",
  telegramJsonRequired:
    "Escolhe o formato JSON no Telegram Desktop e carrega result.json ou a pasta de exportação em ZIP.",
  // components/ChatUploadBox.vue: something else than a chat was picked.
  wrongFile: {
    photo: "Isso é uma foto ou captura de tela, não um arquivo de conversa.",
    video: "Isso é um vídeo, não um arquivo de conversa.",
    audio: "Isso é um áudio, não um arquivo de conversa.",
    pdf: "Isso é um PDF, não um arquivo de conversa.",
    metaHtml: "Esta exportação está em HTML, mas precisamos de JSON.",
    metaHtmlNext:
      "Peça de novo: Exportar suas informações → Criar exportação → Exportar para o dispositivo. Defina o formato como JSON, não HTML, antes de iniciar a exportação.",
    brokenZip:
      "Não foi possível abrir este arquivo ZIP. Ele pode estar incompleto.",
    brokenZipNext:
      "Exporte a conversa de novo, espere o arquivo ser salvo por completo e escolha-o aqui.",
    noChatZip: "Não há nenhuma conversa neste arquivo ZIP.",
    nextWhatsapp:
      "No WhatsApp, abra a conversa, escolha Exportar conversa, salve o arquivo e escolha-o aqui.",
    next: "Exporte a conversa do {messenger}, salve o arquivo e escolha-o aqui.",
    showSteps: "Veja como exportar",
    pickAnother: "Escolher outro arquivo",
  },
  toolDropzone: {
    localEngine: "MOTOR LOCAL NO NAVEGADOR",
    zeroCloud: "SEM TRANSMISSÃO PARA NUVEM",
    private: "100% PRIVADO",
    aiCloud: "IA NA NUVEM: SÓ ANONIMIZADO",
    aiTraining: "NÃO USADO PARA TREINO",
    dropTitle: "Arraste sua exportação do WhatsApp aqui",
    dropSubtitle:
      "Exportações do WhatsApp, Signal, Telegram, Facebook Messenger, Instagram, LINE e KakaoTalk",
    selectFile: "Selecionar arquivo de conversa",
    trySample: "Testar com conversa de exemplo",
    sampleFailed:
      "Não foi possível carregar a conversa de exemplo. Verifique a sua ligação e tente novamente.",
    analyzingTitle: "Analisando intervalos da conversa...",
    analyzingSubtitle:
      "Calculando horários, tempos de resposta e padrões de inatividade",
    switchFile: "Trocar arquivo",
    messagesAnalyzedIn: "{count} mensagens • analisadas em {time} ms",
    messagesRestored: "{count} mensagens • sem novo carregamento",
    dismiss: "Fechar",
    exportHelp: {
      open: "Como obtenho o arquivo da conversa?",
      title: "Obtenha o arquivo da sua conversa do {messenger}",
      intro:
        "Leva cerca de um minuto. Siga os passos no seu celular e depois volte para esta página.",
      remember:
        "Ao salvar o arquivo, anote a pasta, por exemplo No Meu iPhone ou Downloads. Daqui a pouco você o escolhe de lá.",
      cantFind: "Não encontra o arquivo?",
      tipIphone:
        "iPhone: toque em Selecionar arquivo de conversa, depois em Explorar, e abra a pasta onde o salvou. Um arquivo no iCloud Drive é baixado quando você toca nele.",
      tipUnzipped:
        "Se o celular descompactou o arquivo, abra a pasta e escolha o arquivo .txt que está dentro.",
      tipAndroid:
        "Android: procure em Downloads. Ou adicione este site à tela inicial; assim você pode compartilhar a exportação direto com o WhatsAnalyze.",
      tipComputer:
        "No computador: exporte no celular, envie o arquivo para você mesmo (e-mail, AirDrop ou nuvem), salve-o e arraste-o para a caixa.",
      afterError: "Não sabe qual arquivo escolher? Veja como exportar",
      close: "Fechar",
      introOther: "Siga os passos no app e depois volte para esta página.",
      platforms: {
        iphone: "iPhone",
        android: "Android",
        phone: "No celular",
        computer: "No computador",
      },
      jsonFormat:
        "Defina o formato como JSON, não HTML. Não conseguimos abrir uma exportação em HTML, e uma nova pode levar dias.",
      guides: {
        signal: {
          iphone: [
            "Abra o Signal, toque na sua foto de perfil no canto superior esquerdo e depois em Configurações.",
            "Toque em Conversas, depois em Exportar conversas, e confirme com Face ID, Touch ID ou seu código.",
            "Escolha exportar sem mídia. Com mídia, você mantém fotos e mensagens de voz.",
            "Escolha uma pasta no app Arquivos, por exemplo No Meu iPhone, e confirme.",
            "Quando a exportação terminar, volte aqui, toque em Selecionar arquivo de conversa e abra a pasta signal-export.",
            "Escolha main.jsonl e depois a conversa que quiser. A exportação traz todas as conversas; só a escolhida é analisada.",
          ],
          android: [
            "Abra o Signal, toque na sua foto de perfil e depois em Configurações.",
            "Toque em Conversas, depois em Exportar histórico de conversas, e desbloqueie com digital, rosto ou bloqueio de tela.",
            "Escolha exportar sem mídia. Com mídia, você mantém fotos e mensagens de voz.",
            "Escolha a pasta Downloads e permita que o Signal a use.",
            "Quando a exportação terminar, volte aqui, toque em Selecionar arquivo de conversa e abra a pasta signal-export em Downloads.",
            "Escolha main.jsonl e depois a conversa que quiser. Não aparece Exportar histórico de conversas? Atualize o Signal na Play Store.",
          ],
        },
        telegram: {
          computer: [
            "O Telegram só exporta conversas no Telegram Desktop (desktop.telegram.org), no computador. Instale-o e entre na sua conta.",
            "Abra a conversa e escolha ⋮ → Exportar histórico da conversa.",
            "No formato, escolha JSON legível por máquina. Inclua fotos ou mensagens de voz se quiser.",
            "Clique em Exportar e espere terminar.",
            "Volte aqui e escolha result.json. Para manter a mídia, compacte a pasta exportada inteira e escolha o ZIP.",
          ],
        },
        facebook: {
          any: [
            "No Facebook, abra a Central de Contas pelas configurações, ou acesse accountscenter.facebook.com no navegador.",
            "Escolha Suas informações e permissões → Exportar suas informações. Algumas contas mostram Baixar suas informações.",
            "Escolha Criar exportação, seu perfil do Facebook e depois Exportar para o dispositivo.",
            "Selecione Mensagens e o período, e defina o formato como JSON, não HTML. Depois escolha Iniciar a exportação.",
            "O Facebook prepara o arquivo e avisa quando estiver pronto, o que pode demorar. Depois baixe o ZIP.",
            "Volte aqui, escolha o ZIP e depois a conversa.",
          ],
        },
        instagram: {
          any: [
            "No Instagram, abra seu perfil, toque em ☰ e abra a Central de Contas, ou acesse accountscenter.instagram.com no navegador.",
            "Escolha Suas informações e permissões → Exportar suas informações. Algumas contas mostram Baixar suas informações.",
            "Escolha Criar exportação, seu perfil do Instagram e depois Exportar para o dispositivo.",
            "Selecione Mensagens e o período, e defina o formato como JSON, não HTML. Depois escolha Iniciar a exportação.",
            "O Instagram prepara o arquivo e avisa quando estiver pronto, o que pode demorar. Depois baixe o ZIP.",
            "Volte aqui, escolha o ZIP e depois a conversa.",
          ],
        },
        line: {
          phone: [
            "Abra a conversa no LINE e toque em ≡ no topo.",
            "Toque em Configurações → Exportar histórico de conversa. Algumas versões mostram Outras configurações → Exportar histórico de conversa.",
            "Salve o arquivo .txt no celular ou envie para você mesmo.",
            "Volte aqui, toque em Selecionar arquivo de conversa e escolha o arquivo .txt.",
          ],
        },
        kakaotalk: {
          phone: [
            "Abra a sala de conversa no KakaoTalk, toque em ≡ e depois no ícone ⚙.",
            "Toque em Exportar mensagens. Só texto gera um arquivo .txt; ao salvar todas as mensagens, fotos e vídeos vêm num ZIP.",
            "Salve o arquivo no celular ou envie para você mesmo.",
            "Volte aqui, toque em Selecionar arquivo de conversa e escolha o .txt ou o ZIP.",
          ],
          computer: [
            "O KakaoTalk para Windows exporta uma sala de conversa como arquivo .txt, e o KakaoTalk para Mac como .csv.",
            "Exporte a sala de conversa no app e arraste o arquivo para a caixa aqui.",
          ],
        },
      },
    },
  },
  chatChooser: {
    title: "Qual conversa?",
    intro:
      "Esta exportação tem várias conversas. Escolha a que quer abrir — ela fica neste dispositivo.",
    messages: "{count} mensagens",
  },
  uploadFlow: {
    cloudPrivateLine: "IA na nuvem · Anonimizada",
    skip: "Pular para o envio",
    reportTitle: "Veja as estatísticas do seu chat do {messenger}",
    direct: "Clique para enviar diretamente",
    showSample: "Ver um exemplo primeiro",
    optionalAiPrivateLine: "Privado no aparelho · IA na nuvem opcional",
    privateLine: "100% privado – nada é enviado",
    aiPrivateLine: "IA grátis no seu dispositivo · IA na nuvem opcional",
    tryNow: "Analise seu chat agora",
    titles: {
      viewer: "Abra e leia sua conversa do {messenger}",
      beforeSwitch:
        "Guarda a tua conversa do {messenger} em PDF antes de mudares",
      voice: "Transforma as tuas mensagens de voz do {messenger} em texto",
      ai: "Receba seu relatório de IA do {messenger}",
      pdf: "Transforme seu chat do {messenger} em PDF",
      court: "Receba seu chat do {messenger} como PDF de prova",
      words: "Conte as palavras do seu chat do {messenger}",
      messages: "Conte as mensagens do seu chat do {messenger}",
      heatmap: "Veja os horários de pico do seu chat do {messenger}",
      inactivity: "Receba seu relatório de inatividade do {messenger}",
      textingFirst:
        "Veja quem manda mensagem primeiro no seu chat do {messenger}",
      losingInterest: "Compare os tempos de resposta no {messenger}",
      whatToReply: "Escreva uma resposta a uma mensagem do {messenger}",
      sameFight: "Encontre os padrões das brigas no {messenger}",
      brandon: "Compare o jeito de escrever de cada um no {messenger}",
      wrapped: "Receba seu {messenger} Wrapped",
      newYear: "Encontre resoluções de Ano Novo no seu chat do {messenger}",
    },
    ctas: {
      viewer: "Abrir minha conversa",
      beforeSwitch: "Guardar a conversa em PDF",
      voice: "Transcrever as minhas mensagens",
      ai: "Analisar com IA",
      pdf: "Criar meu PDF",
      court: "Criar PDF de prova",
      wrapped: "Criar meu Wrapped",
    },
    ctaAnother: "Usar outro chat",
    sample: "Ver uma conversa de exemplo",
    sampleWrapped: "Ver um Wrapped de exemplo",
    progress: "{step} de {total}",
    back: "Voltar",
    close: "Fechar",
    appTitle: "De onde é a sua conversa?",
    appText: "Mostramos como obter o arquivo.",
    stepsTitle: "Obtenha o arquivo da sua conversa do {messenger}",
    haveFile: "Já tenho o arquivo",
    pickTitle: "Escolha o arquivo da conversa",
    pickText: "O arquivo que você acabou de salvar.",
    stepsAgain: "Ver os passos de novo",
    privacy:
      "Lido no seu navegador. Sua conversa fica no seu dispositivo, a menos que você pergunte à IA na nuvem ou a compartilhe.",
    reading: "Lendo {count} mensagens…",
    read: "{count} mensagens lidas",
  },
  whoAreYou: {
    title: "Qual é você?",
    text: "Assim suas mensagens aparecem como suas: no chat, no PDF, na IA e no Wrapped. Só neste dispositivo.",
    textReply: "Para a resposta ser escrita como sua. Só neste dispositivo.",
    skip: "Pular",
  },
  // The hub (pages/chats.vue): every saved chat and what was done with it
  hub: {
    resultsMissing:
      "Esta conversa não está guardada neste dispositivo. Carregue-a novamente para ver os resultados.",
    seoTitle: "As suas conversas",
    lead: "1 conversa, guardada neste dispositivo | {n} conversas, guardadas neste dispositivo",
    leftOff: "Onde ficou",
    continue: "Continuar",
    messages: "{count} mensagens",
    chipReadings: "1 análise | {n} análises",
    chipQuestions: "1 pergunta | {n} perguntas",
    chipPictures: "1 imagem | {n} imagens",
    chipPdfs: "1 PDF | {n} PDFs",
    addTitle: "Adicionar uma conversa",
    addText:
      "Largue aqui uma conversa exportada. Fica guardada neste dispositivo, como todos os carregamentos.",
    storage: "Armazenamento e privacidade",
    empty:
      "Ainda não há conversas guardadas neste dispositivo. Carregue uma e ela aparece aqui.",
    youAre: "Você é {name}",
    askTitle: "Pergunte à sua conversa",
    askText: "A sua pergunta abre a análise com IA desta conversa.",
    askLabel: "A sua pergunta",
    askPlaceholder: "Quando é que nós…",
    askButton: "Perguntar",
    tileReading: "Análise com IA",
    tileReadingLatest: "A mais recente, de {date}",
    tileReadingNone: "Deixe a IA ler esta conversa",
    tileStats: "Números",
    tileStatsText: "Gráficos e estatísticas",
    tilePdf: "PDF",
    tilePdfText: "A conversa como documento",
    tileWrapped: "Wrapped",
    tileWrappedText: "O seu ano em história",
    everything: "Tudo até agora",
    everythingText: "Volte a abrir qualquer coisa.",
    undated: "Sem data guardada",
    itemFirstUpload: "Primeiro carregamento",
    itemUpload: "Nova exportação",
    itemUploadTitle: "{count} mensagens, {range}",
    itemReading: "Análise",
    itemCoach: "Pergunta",
    itemCoachMore:
      "Mais 1 pergunta nesta conversa | Mais {n} perguntas nesta conversa",
    itemPicture: "Imagem para partilhar",
    itemPictureTitle: "A imagem da sua análise",
    itemWrapped: "Wrapped",
    itemWrappedTitle: "Wrapped {year} criado",
    itemPdf: "PDF",
    itemCourt: "Documento para o tribunal",
    itemVisa: "Documento para o visto",
    itemPdfPreview: "Prévia grátis, {range}",
    itemPdfFull: "PDF completo, {range}",
    itemVoice: "Mensagens de voz",
    itemVoiceTitle: "Transcritas em texto",
    itemReplyTitle: "Ajuda para responder com a conversa toda",
    known: "O que sabemos até agora",
    knownText:
      "Usado em cada resposta e leitura na nuvem desta conversa, anonimizado como a conversa. Pode corrigir ou remover.",
    knownEmpty:
      "Ainda nada. O que uma leitura da IA descobrir sobre esta conversa aparece aqui.",
    knownManage: "Gerir",
    knownDone: "Concluído",
    knownFromReading: "Da leitura de {date}",
    knownByYou: "Adicionado por si",
    knownRemove: "Remover",
    knownEdit: "Corrigir esta conclusão",
  },
  chatUpdate: {
    title: "Esta é a tua conversa com {name}",
    text: "{count} mensagem nova desde {date}. | {count} mensagens novas desde {date}.",
    kept: "As tuas análises, conversas e imagens ficam.",
    renamed:
      "“{name}” é “{saved}” na conversa guardada: a mesma pessoa, e mantém esse nome.",
    update: "Atualizar {name}",
    separate: "Manter como conversa separada",
  },
  library: {
    toResults: "Todos os resultados",
    saved: "Guardado neste dispositivo",
    dontKeep: "Não guardar",
    notKept: "Não guardado neste dispositivo",
    keep: "Guardar",
    notKeptUnavailable:
      "Este navegador não o permite aqui, por exemplo numa janela privada. A conversa fica aberta até fechar este separador.",
    notKeptFull:
      "O armazenamento deste dispositivo está cheio. A conversa fica aberta até fechar este separador.",
    panelOpen: "O que fica guardado neste dispositivo",
    yourChats: "As suas conversas",
    open: "Abrir",
    more: "Mais opções",
    continueIn: "Continuar em {tool}",
    forget: "Esquecer",
    forgetConfirm: "Esquecer “{name}” neste dispositivo?",
    cancel: "Cancelar",
    showAll: "Ver todas ({count})",
    peopleMore: "{names} e mais {count}",
    openedAgo: "aberta {time}",
    useSaved: "Usar uma conversa guardada",
    useAnother: "Usar outra conversa guardada",
    runOnChat: "Experimente com a sua conversa com {name}",
    runOnGroup: "Experimente com {name}",
    offerNote: "Guardada neste dispositivo · sem novo carregamento",
    panelTitle: "Guardado neste dispositivo",
    panelIntro:
      "As suas conversas ficam guardadas neste navegador para que possa voltar a elas sem as carregar de novo. Ficam neste dispositivo, a menos que pergunte à IA na nuvem ou as partilhe, e nunca são guardadas nos nossos servidores.",
    panelShared:
      "Qualquer pessoa que use este navegador pode abri-las. Num dispositivo partilhado, esqueça-as quando terminar.",
    forgetThis: "Esquecer esta conversa",
    storageTitle: "Armazenamento",
    storageChats: "As suas conversas guardadas ocupam {size}.",
    storageSite:
      "Tudo o que este site guarda aqui: {used} de {quota} disponíveis.",
    persisted: "Este navegador guarda-as de forma fiável.",
    notPersisted:
      "Este navegador pode apagá-las quando ficar sem espaço ou após semanas sem visitas.",
    persistButton: "Pedir ao navegador que as guarde",
    persistDenied:
      "O navegador decidiu que não. Um ficheiro de cópia de segurança é a cópia que está sempre a salvo.",
    iosHint:
      "No iPhone e no iPad, o Safari apaga os dados de um site após algumas semanas sem visitas. Para guardar as suas conversas, adicione o WhatsAnalyze ao ecrã principal: toque em Partilhar e depois em “Adicionar ao ecrã principal”.",
    backupTitle: "Cópia de segurança",
    backupText:
      "Descarregue todas as conversas guardadas num só ficheiro. Para as restaurar, largue o ficheiro neste painel ou em qualquer caixa de carregamento.",
    backupDownload: "Descarregar cópia",
    backupRestore: "Restaurar uma cópia",
    backupDownloaded: "Conversas na cópia: {count}",
    backupRestored: "Conversas restauradas da cópia: {count}",
    backupInvalid:
      "Este ficheiro não é uma cópia de segurança do WhatsAnalyze.",
    forgetTitle: "Esquecer",
    autoForget: "Esquecer conversas não abertas há 90 dias",
    autoForgetText:
      "Verificado sempre que volta. Um navegador não consegue apagar nada enquanto o site está fechado.",
    forgetAll: "Esquecer tudo",
    forgetAllConfirm:
      "Esquecer todas as conversas, análises e diálogos guardados neste dispositivo? Não é possível desfazer.",
    readingsTitle: "Análises anteriores",
    readingGeneral: "Análise geral",
    ranLocal: "Neste dispositivo",
    ranCloud: "Nuvem",
    ranPreview: "Pré-visualização na nuvem",
  },
  // The AI examples on the landing pages (components/ai/AiExamples.vue)
  aiExamples: {
    title: "Será que gosta de si? Pergunte à sua conversa.",
    text: "Conversa de exemplo abaixo.",
    where:
      "A análise com IA é feita gratuitamente no seu dispositivo ou com a IA na nuvem, mais potente (Pro).",
    pick: "Escolha uma pergunta",
    asks: "{name} pergunta",
    sample: "Conversa de exemplo",
    open: "Mostrar a análise completa",
    openCharts: "Mostrar todos os gráficos",
    note: "Esta é uma leitura Pro completa da IA na nuvem. Sem Pro, recebe uma pré-visualização gratuita, com a resposta e os primeiros gráficos, ou uma leitura completa mas mais simples com IA no seu dispositivo.",
  },
  // The two views of the results (components/charts/Results.vue)
  resultsTabs: {
    label: "Os seus resultados",
    statistics: "Estatísticas",
    ai: "Análise com IA",
  },
  askAiCard: {
    sent: "Ao escolher uma pergunta, a conversa é enviada à IA (Anthropic ou OpenAI), anonimizada antes no seu dispositivo.",
    title: "Pergunte à IA sobre esta conversa",
    text: "Para além dos números: deixe a IA ler esta conversa e responder à sua pergunta. Primeiro é anonimizada no seu dispositivo, sem novo envio.",
  },
  // The lens card on the analyzer results (components/charts/ResultsLenses.vue)
  resultsLenses: {
    title: "Olhe mais de perto",
    text: "Respondido a partir da hora de cada mensagem, contado no seu dispositivo.",
  },
  toolsAi: {
    autoSend: "Enviando para a IA em {n} s",
    autoSendCancel: "Cancelar",
    // A reading sent to the other person in the chat (AiSendReading.vue, AiSentReading.vue)
    sendButton: "Enviar a {name}",
    sendButtonAnyone: "Enviar esta análise",
    sendPreparing: "A criar o link privado…",
    sendPreviewMessage: "A sua mensagem de WhatsApp para {name}",
    sendPreviewPage: "O que {name} vê ao abrir o link",
    sendWhatsApp: "Enviar pelo WhatsApp",
    sendBack: "Voltar",
    sendDone:
      "O WhatsApp está a abrir: escolha lá a sua conversa com {name} e envie.",
    shareTitle: "Passe esta análise",
    shareTextPlain: "Envie a análise completa como link privado.",
    shareButton: "Partilhar link",
    shareCopy: "Copiar link",
    shareCopiedCard:
      "Link copiado. Cole-o num chat e o cartão aparece como pré-visualização.",
    shareDrawing: "A desenhar o seu cartão…",
    shareRetry: "Tentar novamente",
    shareCardRefused: "Este chat não pode ser desenhado, mas o link funciona.",
    sharePrivacyCard:
      "Quem tiver o link vê a imagem e a sua frase durante 30 dias. A análise em si continua encriptada de ponta a ponta.",
    sharePrivacyPlain:
      "O link está encriptado de ponta a ponta: só quem tem o link completo o pode abrir.",
    shareMessage: "O que uma IA vê no nosso chat:",
    sharePreviewAbout:
      "Uma IA leu o nosso chat: quem é quem, como falamos e sobre o quê. Toque para ver a análise completa.",
    imageKicker: "O nosso chat, segundo a IA",
    coverDrawing: "A sua imagem está a caminho…",
    coverReady: "A sua imagem está pronta",
    coverWhole: "Ver inteira",
    coverLocked: "A sua imagem vem com o Pro",
    coverShare: "Partilhar",
    passOnText:
      "Envie-a a {name}, que vê exatamente esta análise e pode obter a sua. Ou partilhe o link com quem quiser.",
    passOnTextAnyone:
      "Envie-a à outra pessoa, que vê exatamente esta análise e pode obter a sua. Ou partilhe o link com quem quiser.",
    passOnLink: "Partilhe o link com quem quiser: vê exatamente esta análise.",
    coverFailed: "Não foi possível desenhar a imagem.",
    coverNoMore: "Já desenhou as imagens de hoje. Mais amanhã.",
    bubbleNow: "agora",
    coverDrawnBy:
      "A OpenAI desenha-a a partir dos papéis, do ambiente, dos temas e de um momento da análise, nunca de nomes nem de mensagens do chat.",
    imageAlt: "Uma ilustração do chat: {vibe}",
    sendFineprint:
      "O link é encriptado: só quem tiver o link completo o pode abrir. Contém esta análise, não a conversa em si.",
    sendMessageBetter:
      "Perguntei a uma IA como podíamos comunicar melhor, com base na nossa conversa do WhatsApp. Foi isto que disse: {link}",
    sendMessageNone:
      "Pedi a uma IA que lesse a nossa conversa do WhatsApp. Foi isto que viu: {link}",
    sentEyebrow: "Partilhado consigo",
    sentTitle: "{name} partilhou uma análise da vossa conversa",
    sentTextBetter:
      "{name} perguntou a uma IA como os dois podiam comunicar melhor, com base na vossa conversa do WhatsApp. Esta é a análise que {name} recebeu, sem alterações.",
    sentTextNone:
      "{name} pediu a uma IA que lesse a conversa do WhatsApp entre os dois. Esta é a análise que {name} recebeu, sem alterações.",
    sentNote: "É o que uma IA leu na conversa, não algo que {name} escreveu.",
    sentCtaTitle: "Obtenha a sua própria análise desta conversa",
    sentCtaText:
      "Tem a mesma conversa no seu telemóvel. Exporte-a do WhatsApp e veja o que a IA lê nela. A sua primeira análise é uma pré-visualização grátis, e a conversa é anonimizada no seu dispositivo antes de qualquer IA a ver.",
    sentCtaUpload: "Experimentar com a minha conversa",
    sentCtaSample: "Ver primeiro a conversa de exemplo",
    cloudAllowance: "Restam-lhe {remaining} de {limit} análises na nuvem hoje",
    cloudAllowanceOut:
      "Já usou as análises na nuvem de hoje — amanhã há novas.",
    faq6Q: "Devo remover algo antes de usar a IA na nuvem?",
    faq6A:
      "Os nomes de quem está na conversa, números de telefone, e-mails, links e números de conta (IBAN) são substituídos automaticamente antes de qualquer envio. Outros nomes nas mensagens permanecem. Mas palavras-passe, PIN e outros segredos escritos numa conversa não podem ser detetados de forma fiável. Se a sua conversa tiver algum, use a IA no dispositivo, ou abra antes «Ver exatamente o que a IA na nuvem receberia» e verifique.",
    askTitle: "Torne-o pessoal (opcional)",
    askMeLabel: "Qual deles é você?",
    askLabel: "O que quer saber?",
    ask_into: "A outra pessoa gosta de mim?",
    ask_arguments: "Quem tem os argumentos mais convincentes?",
    ask_worried: "Há algo com que me deva preocupar?",
    ask_gift: "Qual seria um bom presente para a outra pessoa?",
    ask_effort: "Quem se esforça mais nesta conversa?",
    ask_better: "Como poderíamos comunicar melhor?",
    askCustom: "Fazer a sua própria pergunta",
    askCustomPlaceholder:
      "p. ex. Porque é que as nossas conversas morrem sempre?",
    askNeedsMe: "Escolha primeiro quem é você, para a IA saber quem pergunta.",
    askAboutBoth:
      "Esta análise fala de vocês dois pelo nome, para que depois você possa enviá-la a {name}.",
    askBackgroundLabel: "O que a IA deveria saber?",
    askBackgroundPlaceholder: "p. ex. Namoramos à distância há dois anos.",
    askBackgroundNote:
      "O que a conversa não mostra, como a relação entre vocês ou o que aconteceu fora dela. Os nomes de quem está na conversa, números e links são removidos, tal como na conversa.",
    progressKeepOpen: "Mantenha esta página aberta — mudar de app pausa a IA.",
    reportCoverage: "{total} mensagens, {from} – {to} · a IA leu {read}",
    reportCoverageParts:
      "{total} mensagens, {from} – {to} · a IA leu {read} em {parts} partes",
    progressRead: "A ler a sua conversa: parte {part} de {total}",
    progressWrite: "A escrever o seu relatório…",
    localCrashed:
      "Da última vez, este dispositivo ficou sem memória com a IA local e a página foi recarregada. Pode tentar novamente depois de fechar outras apps e separadores, ou usar a IA na nuvem, que funciona em qualquer telemóvel.",
    progressDownload:
      "A transferir o modelo de IA (só uma vez): {done} de {total} MB",
    progressEta: "Faltam cerca de {time}",
    progressEtaPending: "A calcular o tempo restante…",
    progressPrepare:
      "A preparar a IA no seu dispositivo, sem mais transferências…",
    stage_download: "Transferência",
    stage_prepare: "Preparação",
    stage_read: "Leitura",
    localDownloaded: "Já transferido neste dispositivo",
    dataTitle: "Transferir {gb} GB com dados móveis?",
    dataTextCellular:
      "Parece estar a usar dados móveis. A IA no dispositivo precisa de uma transferência única de cerca de {gb} GB, que pode esgotar o seu plano de dados ou ter custos extra. Se puder, ligue-se primeiro a uma rede Wi-Fi.",
    dataTextUnknown:
      "Não conseguimos saber se está ligado a uma rede Wi-Fi. A IA no dispositivo precisa de uma transferência única de cerca de {gb} GB; com dados móveis pode esgotar o seu plano ou ter custos extra.",
    dataContinue: "Transferir na mesma",
    dataCancel: "Esperar pelo Wi-Fi",
    seoTitle: "Análise de conversas do WhatsApp com IA – Teste grátis",
    seoDescription:
      "Uma IA que analisa a sua conversa do WhatsApp: a outra pessoa gosta de si, quem se esforça mais, o que se repete? Anonimizada primeiro no seu dispositivo. Teste grátis.",
    ogTitle: "Analisador de conversas do WhatsApp com IA",
    ogDescription:
      "Deixe a IA ler a sua conversa do WhatsApp e dizer-lhe quem é quem, como interagem e sobre o que falam — em privado no seu dispositivo ou na nuvem.",
    heroEyebrow: "Análise de conversas com IA",
    heroTitle: "Analisador de conversas do WhatsApp com IA",
    heroSubtitle:
      "Veja como cada um escreve e reviva os melhores momentos da conversa.",
    heroNote:
      "IA grátis no seu dispositivo · A IA na nuvem só recebe trechos anonimizados",
    chooseEyebrow: "O seu relatório de IA",
    askedLabel: "A sua pergunta",
    askChange: "Mudar a pergunta ou acrescentar contexto",
    chooseTitle: "Deixe a IA ler a sua conversa",
    chooseText:
      "O seu navegador anonimiza a conversa antes de enviar seja o que for. A IA na nuvem funciona em qualquer telemóvel e dá as respostas mais profundas. Prefere que nada saia do seu dispositivo? Use o modo privado abaixo.",
    privateTitle: "Modo privado",
    privateDownload: "Corre neste dispositivo, cerca de {gb} GB a transferir",
    privateDownloaded: "Corre neste dispositivo, já transferido",
    privateUnavailable: "Corre neste dispositivo, indisponível aqui",
    privateEnglish:
      "A análise será em inglês: o modelo pequeno do dispositivo só escreve em poucos idiomas",
    localTitle: "Ou execute-a neste dispositivo",
    localTag: "PRIVACIDADE MÁXIMA · FUNCIONA OFFLINE",
    localPro1: "Nada sai do seu dispositivo, nem sequer anonimizado",
    localPro2: "Grátis, sem conta",
    localPro3: "Funciona offline depois de transferir o modelo",
    localCon1: "Uma transferência única grande: cerca de {gb} GB",
    localCon2:
      "Precisa de um telemóvel ou computador recente e pode não funcionar em todos os dispositivos",
    localCon3:
      "Modelo pequeno: análise mais simples, e uma conversa longa é lida por partes, o que demora alguns minutos",
    localButton: "Analisar neste dispositivo",
    localUnsupported:
      "O seu navegador não suporta WebGPU, que a IA local precisa. Experimente a versão mais recente do Chrome, Edge ou Safari, ou use a IA na nuvem.",
    localUnsupportedDevice:
      "Este dispositivo não consegue executar a IA no dispositivo neste momento. A IA na nuvem funciona em qualquer telemóvel.",
    cloudTitle: "IA na nuvem anonimizada",
    cloudTag: "RECOMENDADO · MELHOR QUALIDADE",
    cloudTagPreview: "RECOMENDADO · PRÉ-VISUALIZAÇÃO GRÁTIS",
    cloudPro1:
      "Anonimizada primeiro no seu dispositivo: cada pessoa da conversa passa a «Person A», «Person B»…, e números de telefone, e-mails, links e IBAN são removidos antes de qualquer envio",
    cloudPro2:
      "Um modelo de IA de ponta: análise muito mais profunda e precisa",
    cloudPro3: "Funciona em qualquer telemóvel, pronto em cerca de 30 segundos",
    cloudPro4:
      "Lê até cerca de 10 000 mensagens de uma só vez — a maioria das conversas, por inteiro",
    cloudPro4Preview:
      "Grátis e sem conta: o resumo, a resposta à sua pergunta e um primeiro olhar sobre cada secção",
    cloudCon1:
      "Os excertos anonimizados saem do seu dispositivo: são processados pelo nosso fornecedor de IA (Anthropic ou OpenAI)",
    cloudCon2: "O relatório completo faz parte da subscrição do WhatsAnalyze",
    cloudButton: "Obter o meu relatório de IA",
    cloudSubscribe: "Subscreva para ver o relatório completo",
    cloudPreviewButton: "Obter a minha pré-visualização grátis",
    error_preview_used:
      "Já usou a pré-visualização grátis de hoje. Subscreva para ver o relatório completo ou tente novamente amanhã.",
    fallbackLocal:
      "Não precisa de esperar: execute a análise neste dispositivo. É grátis e nada sai do seu dispositivo.",
    lockedTitle: "Com Pro",
    lockedPro1: "A leitura completa, de toda a sua conversa",
    lockedPro2: "O coach, para cada pergunta depois",
    lockedPro3: "Ajuda para responder: o que escrever",
    lockedPro4: "A imagem para compartilhar sua leitura",
    lockedPro5: "Leia de novo mais tarde, conforme a conversa continua",
    previewPartial:
      "A prévia lê uma parte desta conversa. A leitura completa lê tudo.",
    previewPartialLong:
      "A prévia lê uma parte desta conversa. A leitura completa lê quatro vezes mais.",
    lockedButton: "Desbloquear o relatório completo",
    cloudConsent:
      "Os nomes de quem está na conversa, números de telefone, e-mails e links são substituídos antes do envio. Outros nomes nas mensagens permanecem. Não guardamos a sua conversa e o fornecedor não a usa para treino.",
    cloudConsentKnown:
      "O que as leituras anteriores desta conversa encontraram também é enviado, anonimizado da mesma forma. Pode remover qualquer parte em «As suas conversas».",
    builtOn:
      "Baseia-se em 1 conclusão de leituras anteriores | Baseia-se em {n} conclusões de leituras anteriores",
    coachSentKnown: "Conclusões de leituras anteriores, enviadas também:",
    previewToggle: "Ver exatamente o que a IA na nuvem receberia",
    previewText:
      "Isto é tudo o que é enviado. Os nomes reais são repostos no seu dispositivo quando chega a resposta.",
    progressLocal: "A IA está a ler a sua conversa no seu dispositivo…",
    progressCloud:
      "A IA está a ler a sua conversa… demora cerca de 20 segundos.",
    error_local:
      "A IA local não conseguiu arrancar. Tente novamente ou use a IA na nuvem.",
    error_local_unsupported:
      "Este navegador ainda não consegue executar a IA local. Experimente a versão mais recente do Chrome ou do Edge, ou use a IA na nuvem.",
    error_local_memory:
      "A IA local ficou sem memória. Feche outros separadores e tente novamente, ou use a IA na nuvem.",
    error_cloud:
      "A IA na nuvem não está disponível neste momento. Tente novamente dentro de um minuto.",
    error_not_subscribed:
      "Não foi possível verificar a sua subscrição. Inicie sessão novamente na página de subscrição.",
    error_daily_limit:
      "Atingiu o limite diário de análises na nuvem. Tente novamente amanhã.",
    error_local_invalid:
      "A IA local baralhou-se com esta conversa. Tente novamente ou use a IA na nuvem para melhores resultados.",
    error_no_messages:
      "Não encontrámos mensagens de texto para analisar nesta conversa.",
    error_local_gpu:
      "O controlador gráfico não conseguiu arrancar a IA local. Reiniciar o navegador costuma ajudar; caso contrário, use a IA na nuvem.",
    error_local_network:
      "A ligação caiu durante a transferência do modelo de IA. Verifique a ligação e tente novamente: a transferência continua onde parou. Ou use a IA na nuvem.",
    error_local_storage:
      "Não há espaço livre suficiente neste dispositivo para o modelo de IA. Liberte espaço e tente novamente, ou use a IA na nuvem.",
    error_preview_cap:
      "As pré-visualizações grátis na nuvem de hoje já se esgotaram. Subscreva para ver o relatório completo ou tente novamente amanhã.",
    localUnsupportedGpu:
      "O controlador gráfico não conseguiu arrancar a IA local. Reiniciar o navegador pode ajudar; a IA na nuvem funciona de imediato.",
    localUnsupportedStorage:
      "A IA local precisa de cerca de {gb} GB de espaço livre, que este dispositivo não tem neste momento. Liberte espaço ou use a IA na nuvem.",
    fallbackSends:
      "A IA local não enviou nada da sua conversa. Se tocar neste botão, mensagens da sua conversa saem do seu dispositivo e vão para a nossa IA na nuvem (Anthropic ou OpenAI).",
    localRetry: "Tentar novamente neste dispositivo",
    computerText:
      "Prefere manter tudo privado? Experimente num portátil ou computador. Terá de abrir aí o WhatsAnalyze e carregar a conversa novamente. Precisa de uma versão recente do Chrome, Edge ou Safari, cerca de 1,5 GB livres e um bom chip gráfico, por isso não funciona em todos os computadores.",
    computerLink: "Enviar o link para o meu computador",
    fallbackPreview: "Experimentar a pré-visualização grátis na nuvem",
    fallbackCloud: "Analisar na nuvem em alternativa",
    dataUseCloud: "Usar a IA na nuvem em alternativa",
    progressRetry: "A ligação caiu. A retomar a transferência onde parou…",
    reportCloud: "ANALISADO PELA IA NA NUVEM",
    reportLocal: "ANALISADO NO SEU DISPOSITIVO",
    reportTitle: "O que a IA vê na sua conversa",
    peopleTitle: "Quem é quem",
    dynamicsTitle: "Como interagem",
    topicsTitle: "Sobre o que falam",
    highlightsTitle: "Momentos memoráveis",
    reportDisclaimer:
      "A IA vê padrões no que escreveram, não no que aconteceu fora do chat. Toque em qualquer citação para confirmar por si.",
    whyTitle: "Porque achamos isto",
    nextStepsTitle: "O que fazer com isto",
    stepTry: "Experimente",
    stepAsk: "Pergunte ao coach",
    stepWatch: "Fique atento",
    remindButton: "Lembrar-me daqui a 4 semanas",
    remindDone: "Anotado. Os lembretes chegam em breve.",
    badgeStarts: "Quem começa",
    badgeReply: "Resposta típica",
    pace_week: "Mensagens por semana",
    pace_month: "Mensagens por mês",
    pace_quarter: "Mensagens por trimestre",
    badgeEarlier: "Antes",
    badgeRecent: "Últimos 3 meses",
    lockedQuotes: "1 mensagem citada | {n} mensagens citadas",
    lockedMoments: "Mais 1 momento | Mais {n} momentos",
    lockedWhy: "Porquê: {n} pontos",
    lockedSteps: "1 para experimentar · 1 para o coach · 1 para observar",
    ratingQuestion: "Isso pareceu verdade?",
    ratingUp: "Sim, pareceu verdade",
    ratingDown: "Não, não pareceu",
    ratingThanks: "Obrigado por nos dizer.",
    ratingReason_generic: "Genérico demais",
    ratingReason_wrong: "Errado",
    ratingReason_nothing_new: "Nada de novo",
    ratingReason_too_short: "Curto demais",
    tryCloud: "Comparar com a IA na nuvem",
    // The reading's charts
    storyTitle: "A história de vocês até agora",
    storyTap: "toque num momento",
    moodTitle: "Como foi, mês a mês",
    moodSub: "contado a partir do que escreveram",
    moodLaughs: "risos",
    moodWarm: "palavras carinhosas",
    moodSorrys: "desculpas",
    changedTitle: "O que mudou ultimamente",
    changedSub: "os últimos 3 meses em comparação com antes",
    changedSame: "igual,",
    changedReply: "Resposta típica de {name}",
    changedLaughs: "Risos por mês",
    changedStarts: "Conversas iniciadas por {name}",
    scoreTitle: "Vocês dois",
    scoreSub: "compatibilidade, pela forma como escrevem",
    scoreLabel: "Compatibilidade: {n} em 100",
    scoreWarmth: "Carinho",
    scoreWarmthWhy:
      "Palavras carinhosas ou risos em {n}% das mensagens de vocês",
    scoreRepair: "Reconciliação",
    scoreRepairWhy:
      "{n} de {total} desculpas seguidas de uma palavra carinhosa ou de um riso em até um dia",
    scoreBalance: "Equilíbrio",
    scalesTitle: "Estilos de escrita",
    scalesSub: "pela forma como escrevem",
    scale_direct_from: "Diz diretamente",
    scale_direct_to: "Insinua",
    scale_reply_from: "Responde depressa",
    scale_reply_to: "Responde tarde",
    scale_planner_from: "Planeja",
    scale_planner_to: "Espontâneo",
    scale_emoji_from: "Muitos emojis",
    scale_emoji_to: "Só texto",
    balanceTitle: "Quem contribui com o quê",
    balance_starts: "Inicia conversas",
    balance_messages: "Mensagens",
    balance_questions: "Faz perguntas",
    balance_sorry: "Pede desculpas",
    balance_laughs: "Dá risada",
    balanceNote: "Últimos 3 meses; a marca preta é o período anterior.",
    balanceWhole: "Conversa inteira, poucos ultimamente: {rows}.",
    attachment_secure: "Seguro",
    attachment_anxious: "Ansioso",
    attachment_avoidant: "Evitante",
    anotherTitle: "Experimente outra conversa",
    anotherText:
      "Melhores amigos, família, o grupo que nunca dorme: cada conversa tem a sua história.",
    anotherButton: "Escolher outra conversa",
    coachTitle: "Pergunte ao seu chat",
    coachText:
      "Pergunte o que quiser sobre esta conversa e veja as mensagens em que cada resposta se baseia. Ou cole uma mensagem que você vai enviar e receba uma versão mais calma e clara.",
    coachSuggestions: "Experimente perguntar:",
    coachRead: "Lidas {messages} mensagens de {conversations} conversas",
    coachSeeSent: "ver o que foi enviado",
    coachSentNote:
      "Sua pergunta e estes trechos foram enviados à OpenAI para respondê-la. Antes, os nomes de quem está na conversa foram trocados no seu dispositivo. Outros nomes permanecem, e a troca pode deixar passar apelidos ou nomes escritos de outro jeito.",
    coachSentQuestion: "Sua pergunta, como foi enviada:",
    coachSentExcerpts: "Trechos escolhidos para esta pergunta:",
    coachSentSample: "A amostra enviada com cada pergunta:",
    coachCite: "Abrir a mensagem de {name}, {date}",
    coachChatTitle: "Na conversa",
    coachClose: "Fechar",
    coachNudgeTitle: "Essa foi sua última pergunta grátis de hoje",
    coachNudgeText:
      "Continue perguntando com o Pro: mais perguntas e análises todos os dias, cada uma lendo mais da sua conversa.",
    coachNudgeButton: "Continuar perguntando com o Pro",
    suggest_none_1: "Sobre o que mais conversamos?",
    suggest_none_2: "Qual foi o nosso momento mais engraçado?",
    suggest_none_3: "Como a nossa conversa mudou com o tempo?",
    suggest_into_1: "Quando a outra pessoa pareceu mais interessada em mim?",
    suggest_into_2: "As respostas dela mudaram ultimamente?",
    suggest_into_3: "O que ela faz quando eu fico em silêncio?",
    suggest_arguments_1: "Como nossas discussões costumam começar?",
    suggest_arguments_2: "Como fazemos as pazes depois de uma briga?",
    suggest_arguments_3: "Sobre o que foi nossa última discussão?",
    suggest_worried_1: "O que mudou nas últimas semanas?",
    suggest_worried_2: "Existe algum padrão sobre o qual deveríamos conversar?",
    suggest_worried_3: "Do que a outra pessoa parece precisar de mim?",
    suggest_gift_1: "O que ela disse que ama ou quer?",
    suggest_gift_2: "Quais lugares ou planos a deixaram animada?",
    suggest_gift_3: "Que pequenas coisas a deixam feliz?",
    suggest_effort_1: "Quem sugere planos com mais frequência?",
    suggest_effort_2: "Quem faz mais perguntas ao outro?",
    suggest_effort_3:
      "Algum de nós começou a se esforçar menos em algum momento?",
    suggest_better_1: "Onde a gente se entende mal?",
    suggest_better_2: "O que fazemos bem quando conversamos?",
    suggest_better_3: "O que eu poderia dizer de outro jeito da próxima vez?",
    suggest_topic: "O que falamos sobre “{topic}”?",
    coach_ask: "Fazer uma pergunta",
    coach_reply: "Ajude-me a responder",
    coachPlaceholder_ask: "ex.: Por que nossas discussões sempre pioram?",
    coachPlaceholder_reply: "Cole a mensagem que você quer enviar…",
    coach_play: "Ensaiar uma conversa",
    coachPlaceholder_play:
      "ex.: Amanhã quero dizer que não me sinto uma prioridade.",
    coachPlayIntro:
      "Escreva o que você pretende dizer. A IA vê como a outra pessoa reagiu a coisas parecidas nesta conversa e diz o que esperar. Ela não tem como saber com certeza.",
    coachPlayGateTitle: "Ensaie uma conversa antes de ela acontecer",
    coachPlayGateText:
      "Escreva o que você pretende dizer, e a nossa IA mais poderosa diz como a outra pessoa pode reagir, com base em como já reagiu nesta conversa, e como dizer isso para ser mais bem recebido. Faz parte do Ultra.",
    coachNotePlay:
      "Usa o nosso modelo de IA mais poderoso, algumas vezes por dia.",
    coachNotePlayLeft:
      "Usa o nosso modelo de IA mais poderoso. Restam hoje: {n}.",
    error_play_daily_limit:
      "Você já usou todos os ensaios de conversa de hoje. Amanhã tem mais; até lá, pode continuar fazendo perguntas.",
    error_play_cap:
      "Os ensaios de conversa de hoje se esgotaram para todos. Tente novamente amanhã.",
    coachSend: "Enviar",
    coachThinking: "Pensando na sua conversa…",
    coachNoteLocal: "Roda no seu dispositivo e lembra as últimas mensagens.",
    coachNoteCloud: "Cada mensagem usa uma das suas análises na nuvem de hoje.",
    coachNoteFree:
      "Pré-visualização grátis: algumas respostas na nuvem por dia. Com o Pro, você recebe mais.",
    coachNoteFreeLeft:
      "Hoje restam {n} respostas grátis na nuvem. Com o Pro, você recebe mais.",
    sampleButton: "Ver a análise da IA",
    sampleNote:
      "Conversa de exemplo: as análises da IA foram feitas antecipadamente, por isso é grátis e a sua pré-visualização grátis fica para a sua própria conversa.",
    sampleCustom:
      "Uma pergunta sua precisa da sua própria conversa. Com o exemplo, escolha uma das perguntas acima.",
    progressSample: "A IA está a ler a conversa de exemplo…",
    sampleReport:
      "Esta é a análise completa da conversa de exemplo, preparada antecipadamente.",
    sampleOwnChat: "Experimentar com a sua conversa",
    sampleYoursTitle: "É a sua vez: o que diria a sua conversa?",
    sampleYoursText:
      "Exporte a sua conversa do WhatsApp em poucos toques e escolha o ficheiro. A sua primeira análise é uma pré-visualização grátis, pronta em cerca de 20 segundos, e a conversa é anonimizada no seu dispositivo antes de qualquer IA a ver.",
    sampleYoursButton: "Escolher o ficheiro da conversa",
    sampleYoursGuide: "Ainda não exportou? Veja como",
    sampleNoteLocal:
      "Conversa de exemplo: as análises do modo privado foram feitas antecipadamente com o seu modelo, por isso não há nada a transferir para experimentar.",
    privateSample: "Exemplo pronto, sem transferência",
    sampleReportLocal:
      "Isto é o que o modelo do modo privado ({model}) escreveu sobre a conversa de exemplo, feito antecipadamente e sem edição. Com a sua própria conversa, é transferido uma vez (cerca de {gb} GB) e lê a conversa no seu dispositivo.",
    compareLocal: "Comparar com o modo privado",
    coachSampleIntro: "Experimente uma destas:",
    coachSampleDraft: "Rascunho de {name}",
    coachNoteSample:
      "Conversa de exemplo: estas respostas foram preparadas antecipadamente. Com a sua própria conversa, pode perguntar o que quiser.",
    error_coach_free_used:
      "Você já usou as respostas grátis de hoje. Volte amanhã ou assine o Pro para ter mais respostas por dia.",
    error_coach_local_unchanged:
      "Neste dispositivo, a IA não conseguiu reescrever o rascunho. Tente explicar um pouco mais o que você quer dizer, ou use o coach na nuvem.",
    coachSupportTitle:
      "Isso parece sério. Você não precisa lidar com isso sozinho(a).",
    coachSupportText:
      "Se você ou outra pessoa estiver em perigo, ligue agora para o número de emergência local. Para apoio gratuito e confidencial, encontre uma linha de ajuda no seu país em findahelpline.com (no Brasil, CVV: 188).",
    coachWhoAmI: "Qual deles é você?",
    coachReplyTo: "A que mensagens você está respondendo?",
    coachPickHint: "Toque na mensagem que você está respondendo.",
    coachYouAre: "Você é",
    coachYouArePick: "escolha uma mensagem primeiro",
    coachNotInChat: "Não estou neste chat",
    coachYou: "você",
    coachOlder: "Mostrar mensagens anteriores",
    coachPartOf: "Eu faço parte desta conversa",
    coachGateHint:
      "Isto é para conversas das quais você participa. Sabendo quem você é, a IA responde do seu lado.",
    coachSupportTitle_minor:
      "Isso precisa de um adulto de confiança, não de uma IA.",
    coachSupportText_minor:
      "Se alguém com menos de 18 anos recebe mensagens românticas ou sexuais de um adulto, ou se pedem que guarde segredo, envie fotos ou marque um encontro, a culpa nunca é dessa pessoa. Guarde as mensagens, conte a um adulto de confiança e ligue para o Disque 100 (gratuito e anônimo) ou encontre uma linha de ajuda no seu país em findahelpline.com. Se alguém estiver em perigo agora, ligue 190.",
    fullAnalyzer: "Ver todas as estatísticas e gráficos →",
    howEyebrow: "Como funciona",
    howTitle: "Análise com IA sem entregar a sua conversa",
    howText:
      "A sua conversa é lida no seu navegador. Uma IA só vê um resumo curto e anonimizado.",
    how1Title: "Anonimizado no seu dispositivo",
    how1Text:
      "Antes de qualquer IA ver a sua conversa, os nomes de quem está na conversa passam a «Person A», «Person B», e números de telefone, e-mails e links são removidos. Os nomes reais só reaparecem no seu ecrã.",
    how2Title: "Escolhe a IA",
    how2Text:
      "Corra um modelo aberto compacto inteiramente no seu navegador, ou um modelo de topo na nuvem para a análise mais perspicaz.",
    how3Title: "Para qualquer conversa",
    how3Text:
      "Casais, melhores amigos, grupos de família ou conversas de trabalho: a IA descreve papéis, dinâmicas, temas e destaques no seu idioma.",
    stepsEyebrow: "Passo a passo",
    stepsTitle: "Como exportar a sua conversa do WhatsApp",
    step1Title: "Abra a conversa",
    step1Text:
      "No WhatsApp, abra a conversa ou o grupo e toque no nome no topo.",
    step2Title: "Exporte sem multimédia",
    step2Text:
      "Desça, toque em «Exportar conversa» e escolha «Sem multimédia».",
    step3Title: "Carregue-a aqui",
    step3Text:
      "Guarde o ficheiro e arraste-o para a caixa acima. É lido no seu navegador.",
    guideLink: "Guia de exportação detalhado para iPhone e Android",
    faqTitle: "Perguntas frequentes",
    faq1Q: "Posso analisar uma conversa com IA gratuitamente?",
    faq1A:
      "Sim. A IA na nuvem dá-lhe uma pré-visualização grátis sem conta: o resumo, a resposta à sua pergunta e um primeiro olhar sobre cada secção. O relatório completo na nuvem faz parte da subscrição do WhatsAnalyze. O modo no seu dispositivo é totalmente grátis e não precisa de conta: um pequeno modelo de IA é transferido uma vez para o seu navegador e analisa a conversa localmente, nos dispositivos que o conseguem executar.",
    faq2Q: "A minha conversa é enviada quando uso a IA?",
    faq2A:
      "Com a IA no seu dispositivo, nada é enviado. Com a IA na nuvem, só são enviados excertos anonimizados: o seu navegador substitui primeiro os nomes de quem está na conversa por marcadores e remove números, e-mails e links, e pode ver exatamente o que é enviado antes de começar. Não o guardamos e o nosso fornecedor de IA não o usa para treino.",
    faq3Q: "Que modelos de IA usam?",
    faq3A:
      "No seu dispositivo: um pequeno modelo aberto que corre no seu navegador através de WebGPU — Qwen 3.5 (2B) em computadores, Llama 3.2 (1B) em telemóveis. Na nuvem: um modelo atual da Anthropic (Claude) ou da OpenAI (GPT), o que der melhores resultados no momento.",
    faq4Q: "O que me diz a IA sobre a minha conversa?",
    faq4A:
      "Um resumo e o ambiente geral, o papel e o estilo de escrita de cada pessoa, como interagem (quem inicia, equilíbrio, proximidade), os vossos temas recorrentes e alguns momentos memoráveis.",
    faq5Q: "Porque é que a IA local não funciona no meu telemóvel?",
    faq5A:
      "Precisa de WebGPU e de cerca de 1 GB de memória livre para o modelo de IA. iPhones recentes (iOS 26 ou posterior) e a maioria dos telemóveis Android recentes com Chrome conseguem; dispositivos mais antigos não, e fechar outras apps ajuda. A IA na nuvem funciona em todo o lado.",
    faq7Q: "Posso analisar uma conversa do WhatsApp com o ChatGPT?",
    faq7A:
      "Pode colar ou carregar uma conversa exportada no ChatGPT ou noutro chatbot, mas ele recebe a conversa tal como está: com nomes reais, números de telefone e tudo o resto. O WhatsAnalyze é feito precisamente para isto. O seu navegador substitui os nomes de quem está na conversa, números, e-mails e links antes de qualquer IA ver a conversa, a IA na nuvem lê até cerca de 10 000 mensagens de uma vez e a resposta chega como um relatório sobre o ambiente, o papel de cada pessoa, como interagem e o que se repete. Ou faça tudo no seu dispositivo com a IA local.",
    faq8Q: "Como funciona a análise de conversas com IA?",
    faq8A:
      "Exporte a conversa no WhatsApp («Sem multimédia» chega) e arraste para aqui o ficheiro .zip ou .txt. O seu navegador lê o ficheiro e anonimiza-o. Escolha uma pergunta, por exemplo se a outra pessoa gosta de si ou quem se esforça mais, e onde a IA corre: anonimizada na nuvem, pronta em cerca de 30 segundos, ou no seu próprio dispositivo. A IA lê então a conversa e escreve um relatório: um resumo, o ambiente, o papel de cada pessoa, como interagem, os vossos temas recorrentes e a resposta à sua pergunta.",
    ctaTitle: "Pronto para ver a sua conversa pelos olhos da IA?",
    ctaButton: "Carregar a conversa",
    ctaNote: "Privado por conceção · Escolhe onde a IA corre",
    ask_newyear: "Crie resoluções de Ano Novo para o seu relacionamento",
    prompt_newyear:
      "Que resoluções de Ano Novo precisa o nosso chat? Vê: respondemos quando o outro procura contacto, como recebemos boas notícias, quem começa, planos nunca feitos, atritos repetidos, gratidão e apoio, melhores momentos, metas referidas. Resoluções para cada um e juntos.",
    suggest_newyear_1: "O que planejamos este ano e nunca fizemos?",
    suggest_newyear_2: "Quando nos sentimos mais próximos este ano?",
    suggest_newyear_3: "O que deveríamos deixar para trás este ano?",
    sampleSeasonal:
      "Esta pergunta precisa da sua própria conversa: as análises do exemplo foram preparadas para as outras perguntas.",
    proOnlyTag: "SÓ COM PRO · LEITURA COMPLETA",
    proOnlyNote:
      "A leitura de Ano Novo faz parte do Pro. Para esta pergunta não há pré-visualização gratuita.",
    proOnlyButton: "Desbloquear com Pro",
    resolutionsTogether: "Juntos",
    error_pro_only: "Esta pergunta faz parte do Pro.",
  },
  toolsInactivity: {
    breadcrumbHome: "WhatsAnalyze",
    breadcrumbTools: "Ferramentas",
    breadcrumbCurrent: "Rastreador de inatividade",
    seoTitle:
      "Quem enviou a última mensagem? Rastreador de inatividade do WhatsApp – WhatsAnalyze",
    seoDescription:
      "Verificador gratuito de inatividade do WhatsApp. Saiba quem mandou a última mensagem, calcule o tempo de silêncio e veja tempos de resposta 100% no navegador.",
    ogTitle: "Quem enviou a última mensagem? Rastreador de inatividade",
    ogDescription:
      "Veja quem mandou a última mensagem e meça o tempo de inatividade da conversa sem enviar arquivos.",
    heroEyebrow: "Ferramenta gratuita para WhatsApp",
    heroTitle: "Quem mandou a última mensagem? Rastreador de inatividade",
    heroSubtitle:
      "Descubra quem enviou a última mensagem, calcule o tempo de silêncio e veja o histórico de pausas.",
    heroNote: "Grátis · Sem conta",
    reportEyebrow: "Resultados em tempo real",
    reportTitle: "Relatório de inatividade da conversa",
    reportText:
      "Calculado diretamente dos registros de data e hora na memória local do seu navegador.",
    status_active: "Conversa ativa",
    status_dormant: "Pouca atividade há alguns dias",
    status_inactive: "Diminuindo o ritmo / Respostas lentas",
    status_ghosted: "Inatividade prolongada / Sem contato",
    statusBadge_active: "Ativo",
    statusBadge_dormant: "Calmo",
    statusBadge_inactive: "Inativo",
    statusBadge_ghosted: "Congelado",
    lastMessageSentBy: "ÚLTIMA MENSAGEM ENVIADA POR",
    metricLongestSilence: "MAIOR INTERVALO DE SILÊNCIO",
    metricRevivedBy: "Retomado por {name}",
    metricTopInitiator: "MAIOR INICIADOR",
    metricStartedConversations: "Iniciou {pct}% das conversas",
    metricFastestReply: "RESPOSTA MAIS RÁPIDA",
    metricTotalMessages: "TOTAL DE MENSAGENS",
    metricOverDays: "Em {days} dias",
    participantsTitle: "Detalhamento de atividade e tempo de resposta",
    participantsCount: "{count} PARTICIPANTES",
    colParticipant: "Participante",
    colMessages: "Mensagens",
    colShare: "Proporção",
    colAverageReply: "Resposta média",
    colLastActive: "Última atividade",
    colLastMessage: "Última mensagem",
    gapsTitle: "Maiores períodos de silêncio na conversa",
    gapsBadge: "MAIORES INTERVALOS HISTÓRICOS",
    ofSilence: "de silêncio",
    silenceBrokenBy: "Silêncio quebrado por {name}:",
    hookEyebrow: "Muito além da inatividade",
    hookTitle: "Você está vendo apenas 1% dos dados da sua conversa",
    hookText:
      "O WhatsAnalyze transforma todo o seu histórico em gráficos interativos, tempos de resposta e uma retrospectiva anual no estilo Stories. 100% privado.",
    hookButton: "Abrir análise completa do WhatsApp →",
    hookNote: "Transição imediata · Sem reenvio · Gratuito",
    methodologyEyebrow: "Metodologia e precisão",
    methodologyTitle: "Como a inatividade e os turnos de resposta são medidos",
    methodologyText:
      "Diferente do status online simples do WhatsApp, as exportações fornecem histórico preciso ao minuto.",
    methodCard1Title: "Cálculo preciso de pausas",
    methodCard1Text:
      "O tempo decorrido é medido a partir da última mensagem registrada, separando conversas ativas de períodos de afastamento.",
    methodCard2Title: "Velocidade real de resposta",
    methodCard2Text:
      "Medimos especificamente quando os participantes respondem um ao outro, desconsiderando pausas naturais da madrugada.",
    methodCard3Title: "Intervalos de 6 horas",
    methodCard3Text:
      "Silêncios acima de 6 horas são considerados pausas de conversa, revelando quem costuma retomar o contato.",
    stepsEyebrow: "Guia passo a passo",
    stepsTitle: "Como exportar sua conversa do WhatsApp",
    step1Title: "Abrir a conversa no WhatsApp",
    step1Text:
      "Abra qualquer conversa individual ou grupo no iOS ou Android e toque no nome no topo.",
    step2Title: "Exportar conversa sem mídia",
    step2Text:
      "Role até o final, selecione 'Exportar conversa' e escolha 'Sem mídia' para processamento rápido.",
    step3Title: "Soltar o arquivo no rastreador",
    step3Text:
      "Solte o arquivo .txt ou .zip na área acima para ver as métricas de inatividade na hora.",
    guideLink: "Guia detalhado de exportação do WhatsApp",
    faqTitle: "Perguntas frequentes",
    faq1Q: "Posso ver quem mandou a última mensagem em grupos?",
    faq1A:
      "Sim. A ferramenta lista todos os participantes com o horário da sua última mensagem, mostrando quem parou de responder primeiro.",
    faq2Q: "Meus dados de conversa são salvos em algum lugar?",
    faq2A:
      "Não. Todo o processamento ocorre na memória local do seu navegador. Nada sai do seu aparelho.",
    faq3Q: "O que define um intervalo ou quebra de conversa?",
    faq3A:
      "Um intervalo de silêncio ocorre quando passam mais de 6 horas entre duas mensagens consecutivas.",
    faq4Q: "Funciona com exportações do iPhone e do Android?",
    faq4A:
      "Sim. O sistema reconhece todos os formatos de data e hora do WhatsApp em iOS, Android e Web.",
    ctaTitle: "Pronto para checar a inatividade da sua conversa?",
    ctaButton: "Verificar conversa agora",
    ctaNote: "100% privado · Zero upload para servidor · Sem cadastro",
    disclaimer:
      "O WhatsAnalyze é um projeto de código aberto independente e não tem vínculo com o WhatsApp ou a Meta.",
    hookCard1Title: "Distribuição de atividade 24h",
    hookCard1Text:
      "Descubra quando vocês mais conversam: do café da manhã até tarde da noite.",
    hookCard2Title: "Nuvens de palavras e emojis",
    hookCard2Text:
      "Descubra quais emojis e expressões definem a dinâmica da conversa.",
    hookCard3Title: "Dinâmica de respostas",
    hookCard3Text:
      "Detalhamento de quem inicia os assuntos, manda mensagens duplas e responde mais rápido.",
    hookCard4Title: "História WhatsApp Wrapped",
    hookCard4Text:
      "Transforme sua conversa em uma retrospectiva interativa para compartilhar com amigos.",
  },
  situationNewYear: {
    navLabel: "Resoluções de Ano Novo",
    seoTitle:
      "Resoluções de Ano Novo para {year} a partir da sua conversa | WhatsAnalyze",
    seoDescription:
      "Deixa a IA ler o teu chat do WhatsApp e listar resoluções de Ano Novo para cada um de vocês e para os dois juntos: metas pessoais e metas para a vossa relação. Com Pro, anonimizado para a IA.",
    ogTitle: "Crie resoluções de Ano Novo para o seu relacionamento",
    ogDescription:
      "Sete perguntas da investigação sobre relações, respondidas a partir do vosso chat, com uma lista de resoluções para cada um de vocês e para os dois juntos.",
    heroTitle: "Crie resoluções de Ano Novo para o seu relacionamento",
    heroSubtitle:
      "A IA lê o vosso chat à procura de sete coisas que mantêm bem uma relação ou uma amizade e depois lista resoluções para cada um de vocês e para os dois juntos: metas pessoais a partir do que falam e metas para a forma como se tratam.",
    heroNote:
      "Com Pro · Sobre os dois, para poderes enviar · A IA só recebe excertos anonimizados",
    continueButton: "Encontrar nossas resoluções",
    exportGuide: "Como exportar uma conversa do WhatsApp?",
    checksEyebrow: "O que a IA verifica",
    checksTitle: "Sete perguntas, respondidas a partir da sua conversa",
    checksText:
      "Cada uma vem da pesquisa sobre relacionamentos ou de um clássico balanço de fim de ano, e cada uma é algo que uma conversa realmente mostra. A IA procura isso e depois deixa uma pergunta para você pensar.",
    asksYou: "Depois ela pergunta a você",
    check1Title: "Quem procura o outro recebe resposta?",
    check1Text:
      "Quando um de vocês compartilha algo ou pede atenção, o outro responde? Casais que acolhem esses pequenos sinais ficam juntos com muito mais frequência (Gottman).",
    check1Ask: "Quais mensagens da outra pessoa deixei sem resposta este ano?",
    check2Title: "Como as boas notícias são recebidas?",
    check2Text:
      "Receber as boas notícias do outro com interesse de verdade cria proximidade, além do apoio nos momentos difíceis (Gable e Reis).",
    check2Ask:
      "Quando a outra pessoa contou algo ótimo, perguntei mais sobre isso?",
    check3Title: "Quem começa?",
    check3Text:
      "Quem abre as conversas e se esse equilíbrio mudou ao longo do ano.",
    check3Ask: "Eu deveria tomar a iniciativa mais vezes?",
    check4Title: "Planos que nunca aconteceram",
    check4Text:
      "“A gente precisa…”: as viagens, ligações e encontros de que vocês falaram e nunca fizeram.",
    check4Ask: "Quais deles queremos mesmo fazer no ano que vem?",
    check5Title: "O que sempre volta",
    check5Text:
      "Um assunto que vira atrito de novo e de novo merece uma resolução só para ele.",
    check5Ask: "O que faríamos diferente na próxima vez que ele aparecer?",
    check6Title: "Gratidão e apoio",
    check6Text:
      "Com que frequência vocês agradecem e elogiam um ao outro, e quem esteve presente nos momentos difíceis.",
    check6Ask: "Pelo que quero agradecer à outra pessoa antes de o ano acabar?",
    check7Title: "Os melhores momentos",
    check7Text:
      "Quando vocês mais riram e se sentiram mais próximos: o que funciona merece ser repetido.",
    check7Ask: "Como ter mais momentos assim no ano que vem?",
    exampleEyebrow: "Exemplo",
    exampleTitle: "Como é uma análise",
    exampleText:
      "Um chat inventado no layout real: resoluções para cada um de vocês e para os dois juntos, cada uma a partir de algo que o chat mostra.",
    exampleAnswer:
      "O vosso chat é caloroso e cheio de piadas, mas os planos estão sempre a escorregar. Quatro resoluções para o próximo ano: por qual começam?",
    exampleVibe: "Muitas risadas, planos adiados demais",
    exampleSummary:
      "Duas pessoas que claramente gostam da companhia uma da outra, respondem rápido e brincam muito, e que falaram seis vezes da mesma viagem de fim de semana sem nunca reservar.",
    exampleResolution1Title: "Inscrever-se na meia maratona",
    exampleResolution1Text:
      "A Mia falou dela em abril, maio e setembro. As inscrições abrem em janeiro.",
    exampleResolution2Title: "Escrever primeiro uma noite por semana",
    exampleResolution2Text:
      "No outono, foi quase sempre a Mia a começar as conversas. Uma noite por semana, começa o Sam.",
    exampleResolution3Title: "Reservar o fim de semana no lago",
    exampleResolution3Text:
      "Surgiu seis vezes entre março e outubro. Escolham uma data em janeiro.",
    exampleBadge: "Exemplo inventado",
    faqTitle: "Perguntas sobre o balanço de Ano Novo",
    faq1Q: "Como a IA encontra resoluções numa conversa?",
    faq1A:
      "Lê o vosso chat segundo os sete pontos acima e lista resoluções para cada um de vocês e para os dois juntos: metas pessoais que referem no chat e metas para a forma como se tratam. Cada uma vem de algo que o chat mostra. Se o chat não mostrar o suficiente, diz isso em vez de adivinhar.",
    faq2Q: "Posso enviar o resultado para a outra pessoa?",
    faq2A:
      "Sim, numa conversa entre duas pessoas. A análise fala de vocês dois pelo nome em vez de se dirigir a um só lado, então você pode enviá-la para a outra pessoa pelo WhatsApp.",
    faq3Q: "Funciona também com amigos e família?",
    faq3A:
      "Sim. As sete perguntas servem para qualquer conversa: parceiro, melhor amigo, pai ou mãe, irmão ou irmã, e também conversas em grupo.",
    faq4Q: "Minha conversa é enviada?",
    faq4A:
      "O teu chat fica no teu dispositivo. Para a leitura, só são enviados excertos anonimizados para a IA na nuvem (nomes de quem está na conversa substituídos; telefones, emails, links e IBAN removidos), e o nosso fornecedor de IA não treina com eles.",
    faq5Q: "É grátis?",
    faq5A:
      "Não: a leitura de Ano Novo faz parte do Pro ({price}/mês) e do Ultra. As estatísticas do chat continuam gratuitas, tal como a pré-visualização gratuita para as outras perguntas à IA.",
    ctaTitle: "Comecem o ano novo olhando para trás, juntos",
    ctaButton: "Encontrar nossas resoluções",
    ctaNote: "Com Pro · Sobre os dois · Anonimizado para a IA",
    exampleResolution4Title: "Fazer mais uma pergunta",
    exampleResolution4Text:
      "As boas notícias recebiam muitas vezes um rápido «fixe!» e nada mais. Uma pergunta a seguir transforma isso numa conversa.",
    privacy2Title: "As estatísticas ficam aqui",
    privacy2Text:
      "Os gráficos e os números são calculados no teu navegador. Nada do que leem sai do teu dispositivo.",
    privacy3Title: "Anonimizado para a IA",
    privacy3Text:
      "Para a leitura, só vão excertos anonimizados para a IA na nuvem: nomes de quem está na conversa substituídos; telefones, emails, links e IBAN removidos. O fornecedor de IA não treina com eles.",
  },
  situationSameFight: {
    navLabel: "Sempre a mesma briga?",
    seoTitle: "Sempre a mesma briga? Entenda a sua conversa do WhatsApp",
    seoDescription:
      "Discutem sempre pela mesma coisa? Deixe uma IA ler a sua conversa do WhatsApp, apontar os momentos que se repetem e sugerir como falar de outra forma. Sem culpas nem veredictos, grátis no seu dispositivo.",
    ogTitle: "Sempre a mesma briga?",
    ogDescription:
      "Deixe uma IA ler a sua conversa do WhatsApp e mostrar o padrão por trás da discussão que se repete, sem decidir quem tem razão.",
    heroEyebrow: "Discussões por mensagem?",
    heroTitle: "Sempre a mesma briga?",
    heroSubtitle:
      "Adicione a sua conversa do WhatsApp e a IA responde a uma pergunta: como poderíamos comunicar melhor? Aponta momentos das suas próprias mensagens e sugere o que ambos podem experimentar, sem decidir quem tem razão.",
    heroNote:
      "IA grátis no seu dispositivo · A IA na nuvem só recebe trechos anonimizados",
    continueButton: "Continuar com esta conversa",
    exportGuide: "Como exportar uma conversa do WhatsApp?",
    showEyebrow: "O que a sua conversa pode mostrar",
    showTitle: "A memória guarda o que sentiu. A conversa guarda como foi.",
    showText:
      "Quando escreveram, quem escreveu primeiro, quanto tempo demoraram as respostas: é isto que o WhatsAnalyze realmente lê e conta na sua exportação.",
    show1Title: "Uma análise de como falam",
    show1Text:
      "A IA responde a «Como poderíamos comunicar melhor?» em poucas frases, apontando momentos da sua conversa e sugerindo o que cada um pode experimentar.",
    show2Title: "Quando escrevem um ao outro",
    show2Text:
      "Um mapa de calor de 24 horas da conversa e quanto cada pessoa escreve à noite. Se as conversas mais difíceis acontecem tarde, vê quanto da conversa acontece a essas horas.",
    show2Link: "Abrir o mapa de calor",
    show3Title: "Quem começa as conversas",
    show3Text:
      "Depois de seis horas ou mais de silêncio, quem escreve primeiro? Contado para cada pessoa, como proporção de todas as conversas.",
    show3Link: "Ver quem começa",
    show4Title: "A rapidez das respostas",
    show4Text:
      "Quanto tempo cada pessoa demora, em média, a responder, e quem costuma responder mais depressa.",
    show4Link: "Ver tempos de resposta",
    show5Title: "Os silêncios mais longos",
    show5Text:
      "Os três períodos de silêncio mais longos da conversa, quando aconteceram e quem escreveu primeiro a seguir.",
    show5Link: "Ver os silêncios",
    show6Title: "Ajuda com a próxima mensagem",
    show6Text:
      "Depois de uma análise completa, faça perguntas sobre a conversa ou cole uma mensagem que vai enviar e receba uma versão mais calma e clara, com as suas próprias palavras.",
    exampleEyebrow: "Um exemplo",
    exampleTitle: "Como pode ser uma análise",
    exampleText:
      "Inventado para esta página, para ver como é: a IA identifica um padrão, aponta momentos e sugere um próximo passo para os dois.",
    exampleBadge: "Exemplo · Nora e Tom são fictícios",
    exampleVibe: "Muito próximos, com um atrito recorrente",
    exampleSummary:
      "Nora e Tom escrevem um ao outro o dia todo, sobretudo sobre planos, jantares e amigos. O tom é carinhoso e brincalhão, com uma tensão que volta sempre: as mudanças de planos em cima da hora. Normalmente, na manhã seguinte já passou.",
    exampleAnswer:
      "As discordâncias entre vocês costumam começar da mesma forma: um plano muda ao fim do dia, um de vocês descobre por mensagem e, a partir daí, as respostas ficam mais curtas. A Nora costuma fazer uma pergunta direta e o Tom responde com uma piada, e cada um parece interpretar isso de forma diferente. As conversas que acalmam depressa são aquelas em que alguém diz como se sentiu («Estava com muita vontade desta noite») em vez do que correu mal. Podem combinar os planos mais cedo no dia e, quando uma conversa começar a andar em círculos, propor uma chamada.",
    exampleDynamic1Title: "As noites aquecem",
    exampleDynamic1Text:
      "O vaivém que anda em círculos acontece sobretudo depois das 23h, quando ambos respondem com mensagens curtas e seguidas.",
    exampleDynamic2Title: "Ambos estendem a mão",
    exampleDynamic2Text:
      "Depois de um dia em silêncio, o Tom costuma escrever primeiro com uma piada, e a Nora continua com uma pergunta sobre o dia dele.",
    exampleDraft: "Deixa para lá. É sempre a mesma coisa.",
    exampleRewrite:
      "Estava mesmo com vontade desta noite e fiquei triste. Podemos escolher outra noite esta semana?",
    exampleWhy:
      "Motivo: «É sempre a mesma coisa» costuma reabrir a mesma discussão nesta conversa. Dizer como se sente e propor um próximo passo dá ao Tom algo a que responder.",
    limitsEyebrow: "Limites honestos",
    limitsTitle: "O que consegue mostrar e o que não consegue",
    limit1Title: "Padrões, não veredictos",
    limit1Text:
      "A IA aponta momentos e sugere o que experimentar. Não decide quem tem razão nem de quem é a culpa, e não é terapia nem aconselhamento profissional.",
    limit2Title: "Só o que está na conversa",
    limit2Text:
      "Chamadas, tom de voz e o que aconteceu pessoalmente não estão numa exportação, e a IA pode interpretar mal a ironia ou o contexto. Veja-o como uma perspetiva e compare com o que sabe.",
    limit3Title: "Uma conversa curta diz pouco",
    limit3Text:
      "Umas dezenas de mensagens ou uma semana má não são um padrão. Quanto mais histórico a exportação cobrir, mais há em que se basear. Se não houver o suficiente, pede-se à IA que o diga.",
    privacyEyebrow: "Privacidade em primeiro lugar",
    privacyTitle: "As mensagens da outra pessoa também estão lá",
    privacyText:
      "Uma conversa tem as palavras da outra pessoa além das suas, por isso aqui fica exatamente para onde vai.",
    privacy1Title: "Guardada só neste dispositivo",
    privacy1Text:
      "Por padrão, a sua conversa fica guardada neste navegador, neste dispositivo, para poder voltar a ela. Pode escolher não a guardar ou esquecê-la quando quiser.",
    privacy2Title: "Estatísticas e IA no dispositivo ficam aqui",
    privacy2Text:
      "As estatísticas e a IA no dispositivo funcionam no seu navegador. Nada do que leem sai do seu dispositivo.",
    privacy3Title: "Anonimizada para a nuvem",
    privacy3Text:
      "Se você escolher a IA na nuvem, incluindo a prévia grátis, só são enviados trechos anonimizados: nomes de quem está na conversa substituídos e números de telefone, e-mails, links e IBAN removidos. O provedor de IA não treina com eles.",
    supportEyebrow: "Quando é mais do que uma discussão",
    supportTitle: "Quando as discussões dão medo",
    supportText:
      "Se alguém faz ameaças, controla seus passos ou faz você se sentir inseguro(a), uma análise da conversa não é a ajuda de que você precisa, e você não precisa lidar com isso sozinho(a). Quando uma conversa ou mensagem aponta para abuso, ameaças ou automutilação, o coach de IA foi feito para parar e indicar onde pedir ajuda.",
    supportLink: "Encontrar uma linha de apoio no seu país",
    faqTitle: "Perguntas frequentes",
    faq1Q: "Porque é que discutimos sempre pelas mesmas coisas?",
    faq1A:
      "Muitas vezes o assunto muda, mas o jeito como tudo acontece não: o mesmo tipo de momento começa a discussão e cada um responde como da última vez. Esta página não consegue dizer com certeza por quê, mas a conversa pode mostrar quando isso costuma acontecer e como as mensagens correm, e isso dá a vocês algo concreto para conversar.",
    faq2Q: "Vai dizer-me quem tem razão?",
    faq2A:
      "Não. Foi pensado para mostrar o padrão, não para escolher um vencedor. A IA recebe a pergunta de como poderiam comunicar melhor e responde com momentos da conversa e ideias para os dois. Não julga ninguém e pode interpretar mal o contexto.",
    faq3Q: "A IA me ajuda a escrever a próxima mensagem?",
    faq3A:
      "Sim. Abaixo de uma análise, “Ajude-me a responder” pega uma mensagem que você está prestes a enviar e sugere uma versão mais calma e clara, que mantém o que você quer dizer, com uma nota curta sobre o que mudou. Você decide o que enviar. Depois de uma análise no seu dispositivo, isso roda lá de graça; depois da prévia grátis na nuvem, você tem algumas respostas grátis por dia, e com o Pro mais.",
    faq4Q: "É grátis?",
    faq4A:
      "As estatísticas e a análise com IA no dispositivo são grátis e sem conta, assim como as perguntas de acompanhamento depois de uma análise no dispositivo. Sem assinatura, você também pode testar uma breve prévia grátis na nuvem, com algumas respostas grátis do coach por dia. A análise completa na nuvem e mais respostas na nuvem por dia fazem parte do Pro ({price}/mês).",
    faq5Q: "A minha conversa é enviada?",
    faq5A:
      "Não para as estatísticas nem para a IA no dispositivo: elas funcionam no seu navegador e nada do que leem sai do seu dispositivo. Por padrão, a conversa fica salva neste navegador para você voltar a ela; você pode escolher não salvar ou apagá-la a qualquer momento. Se escolher a IA na nuvem, só são enviados trechos anonimizados (nomes de quem está na conversa substituídos; números de telefone, e-mails, links e IBAN removidos), e nosso provedor de IA não treina com eles. Antes de começar, você pode ver exatamente o que seria enviado.",
    faq6Q: "Também funciona com discussões com amigos ou família?",
    faq6A:
      "Sim. Funciona com qualquer conversa do WhatsApp que exporte, seja com o seu parceiro ou parceira, um amigo, os seus pais ou os seus irmãos, e também com grupos. A IA descreve como as pessoas nela falam umas com as outras, sejam quem forem.",
    faq7Q: "De quanta conversa precisa?",
    faq7A:
      "Quanto mais histórico, melhor. Umas dezenas de mensagens ou uma única semana difícil não mostram um padrão. Exporte a conversa inteira sem multimédia; uma conversa longa não é problema.",
    ctaTitle: "Primeiro ver o padrão, depois falar sobre ele juntos",
    ctaButton: "Analisar a minha conversa",
    ctaNote: "Grátis no seu dispositivo · Sem conta · Sem veredictos",
    disclaimer:
      "O WhatsAnalyze é independente e não está associado ao WhatsApp nem à Meta. Uma análise com IA é uma perspetiva para refletir, não terapia nem aconselhamento profissional.",
  },
  // The choices above the court PDF (components/tools/CourtDocumentOptions.vue)
  courtOptions: {
    title: "De que parte você precisa?",
    whole: "A conversa inteira",
    period: "Um período",
    tip: "Inclua alguns dias antes e depois. Isso mostra o contexto.",
    count: "{count} mensagens",
    countOne: "1 mensagem",
    pages: "{messages}, cerca de {pages} páginas",
    reversed: "O primeiro dia é depois do último.",
    empty: "Nenhuma mensagem neste período. A conversa vai de {from} a {to}.",
    all: "Este período abrange a conversa inteira.",
    excerptNote:
      "O documento diz que é um trecho. Os números das mensagens são os da conversa completa.",
    language: "Idioma do documento",
    languageHint: "As mensagens ficam no idioma original.",
  },
  courtEvidence: {
    videoLabel: "Como uma conversa do WhatsApp vira um PDF numerado",
    videoNote:
      "Vídeo gerado por IA, em inglês com legendas em português. A pessoa não é real.",
    mediaNotLoaded:
      "Seus arquivos de mídia não estão carregados: a conversa foi restaurada desta sessão do navegador, que guarda apenas as mensagens. Solte a exportação .zip novamente para que o índice de anexos os inclua e calcule o hash.",
    seoTitle: "Conversa do WhatsApp como prova judicial: PDF numerado",
    seoDescription:
      "Sua conversa do WhatsApp em PDF: linhas numeradas, data e hora exatas, capa com impressão digital SHA-256 e índice de anexos. Prévia grátis, sem upload.",
    heroEyebrow: "Exportação de conversa para a justiça",
    heroTitle:
      '<span class="landing-hero__title-line">Sua conversa.</span><span class="landing-hero__title-line">Preto no branco.</span>',
    heroSubtitle:
      "Cada mensagem, remetente e horário, em ordem, em um PDF limpo.",
    heroCta: "Criar seu PDF",
    heroNote:
      "Pré-visualização gratuita · Sem cadastro · Sem upload para servidores",
    heroFeature1: "Linhas numeradas",
    heroFeature2: "Data e hora exatas",
    heroFeature3: "Impressão digital SHA-256",
    heroFeature4: "Índice de anexos",
    heroFeature5: "Capa",
    exampleBadge: "Documento de exemplo · Alex e Sam são fictícios",
    uploadTitle: "Solte a exportação. Baixe o PDF.",
    pillar1Title: "Nada sai do seu aparelho",
    pillar1Text:
      "Sua conversa é processada localmente no seu navegador. As mensagens nunca são enviadas para um servidor.",
    pillar2Title: "Completo e cronológico",
    pillar2Text:
      "Todas as mensagens em ordem, com remetente e horário — sem colagens de capturas de tela.",
    pillar3Title: "Pronto em minutos",
    pillar3Text:
      "Exporte sua conversa, solte o arquivo e baixe o documento. Nenhuma conta necessária.",
    docEyebrow: "O documento",
    docTitle: "Cada mensagem. Cada horário.",
    docText:
      "Os tribunais exigem ver quem escreveu o quê e quando. Capturas de tela são fáceis de contestar; uma transcrição limpa e ordenada não.",
    docCard1Title: "Ordem cronológica",
    docCard1Text:
      "As mensagens aparecem exatamente como ocorreram, do primeiro ao último dia.",
    docCard2Title: "Remetente e horário em cada mensagem",
    docCard2Text:
      "Cada entrada é numerada, com o remetente e a data e hora exatamente como na sua exportação.",
    docCard3Title: "Estrutura limpa e legível",
    docCard3Text:
      "Sem balões de conversa confusos — um relatório profissional pronto para impressão.",
    docCard4Title: "Verificável com SHA-256",
    docCard4Text:
      "A capa traz a impressão digital do arquivo exportado e de cada anexo, para que qualquer pessoa confirme que nada foi alterado.",
    casesEyebrow: "Casos de uso",
    casesTitle: "Para quando você precisa de provas claras.",
    casesText:
      "Seja para disputas de guarda, acordos financeiros ou rescisões contratuais: o contexto completo faz toda a diferença.",
    case1Title: "Direito de família e guarda",
    case1Text:
      "Comprove acordos, horários de visitas e conversas sobre pensão alimentícia.",
    case2Title: "Cobranças e acordos financeiros",
    case2Text:
      "Demonstre empréstimos combinados, promessas de pagamento e confirmações por escrito.",
    case3Title: "Disputas trabalhistas e contratuais",
    case3Text:
      "Apresente instruções de trabalho, horários combinados e confirmações de entregas.",
    privacyEyebrow: "Privacidade e segurança",
    privacyTitle: "Seus dados privados continuam exclusivamente seus.",
    privacyText:
      "O WhatsAnalyze funciona 100% no seu navegador. Nenhum texto de conversa, imagem ou arquivo de áudio é enviado para nossos servidores.",
    stepsTitle: "Em 3 passos simples para seu PDF pronto para a justiça",
    step1Title: "Exportar conversa no WhatsApp",
    step1Text:
      "Abra a conversa no WhatsApp, toque no nome do contato, selecione 'Exportar conversa' e escolha 'Sem mídia'.",
    step2Title: "Carregar no WhatsAnalyze",
    step2Text:
      "Solte o arquivo .txt ou .zip exportado no quadro desta página. O processamento ocorre no seu aparelho.",
    step3Title: "Gerar e baixar o PDF",
    step3Text:
      "Verifique a transcrição cronológica e baixe o documento em PDF formatado para apresentação.",
    stepsGuideLink: "Guia detalhado de exportação do WhatsApp",
    quotesTitle: "O que dizem os usuários",
    quote1Text:
      "Usei o PDF como prova num caso de assédio. A linha do tempo clara de mensagens e chamadas facilitou o trabalho do meu advogado.",
    quote2Text:
      "Tínhamos de mostrar que o nosso casamento é real — mensagens diárias ao longo de anos. A exportação disse mais do que qualquer certidão.",
    faqTitle: "Perguntas frequentes",
    faq1Q: "O PDF gerado é aceito em tribunal?",
    faq1A:
      "Sim, relatórios cronológicos de mensagens com carimbo de data/hora e identificação de remetentes são amplamente aceitos como evidência documental para respaldar declarações.",
    faq2Q: "Minhas mensagens ficam salvas no WhatsAnalyze?",
    faq2A:
      "Não. O processamento é realizado integralmente na memória local do seu navegador. Nada é transmitido ou armazenado em servidores externos.",
    faq3Q: "Preciso incluir arquivos de mídia (fotos, áudios)?",
    faq3A:
      "Para transcrições de texto legais, a exportação sem mídia é a mais recomendada, rápida e compatível com o formato padrão.",
    faq4Q: "Posso exportar conversas de grupo?",
    faq4A:
      "Sim, o sistema identifica todos os participantes do grupo e organiza as falas em sequência temporal exata.",
    faq5Q: "Como imprimo mensagens do WhatsApp para um processo judicial?",
    faq5A:
      "Exporte a conversa do WhatsApp, abra o arquivo aqui e imprima o PDF, ou salve e envie ao seu advogado. Cada linha é numerada, então dá para apontar uma mensagem específica. Pergunte ao seu advogado o que o tribunal deve receber.",
    faqCostQ: "Quanto custa?",
    faqCostA:
      "Analisar a tua conversa e ver a pré-visualização do PDF é grátis. Descarregar o documento completo é uma compra única de {price} — sem subscrição e sem conta.",
    ctaTitle: "Pronto para criar seu documento comprobatório?",
    ctaButton: "Criar PDF agora",
    ctaNote:
      "100% seguro no navegador · Sem cadastro · Pré-visualização grátis",
    disclaimer:
      "O WhatsAnalyze é um projeto de código aberto independente e não possui vínculo com o WhatsApp ou a Meta.",
    quote2Attribution: "Usuário do WhatsAnalyze, entrevista de visto",
    quote1Attribution: "Usuário do WhatsAnalyze, caso de assédio",
    caseLinkText: "Saiba mais",
    case4Text:
      "Acordos verbais muitas vezes vivem nos chats. Transforme-os num documento que você pode entregar.",
    case4Title: "Disputas trabalhistas e contratuais",
  },
  brandonAlt: {
    exampleBadge: "Relatório de exemplo · Anna e Ben são fictícios",
    exampleQuestion: "Quem se esforça mais neste chat?",
    exampleAnswer:
      "Principalmente a Anna. Ela começa cerca de dois terços das conversas e faz a maioria das perguntas. Mas o Ben responde rápido e com carinho e organiza a maioria dos encontros, então o esforço é real dos dois lados, só que de jeitos diferentes.",
    exampleVibe: "Planos e piadas internas",
    exampleSummary:
      "Anna e Ben se atualizam o dia todo, misturando planos de fim de semana com piadas recorrentes. O tom é carinhoso e brincalhão, e pequenas discordâncias se resolvem rápido.",
    navLabel: "Alternativa ao What Brandon Thinks",
    seoTitle: "What Brandon Thinks é seguro? Avaliações, preço e alternativa",
    seoDescription:
      "Uma empresa francesa opera o site. A conversa vai para os servidores dela e é apagada até 7 dias após o último relatório. Avaliações, preço e alternativa grátis.",
    heroTitle:
      "O What Brandon Thinks lê sua conversa nos servidores dele. Nós podemos ler no seu celular, de graça.",
    heroSubtitle:
      "Alternativa grátis: a IA lê na sua conversa do WhatsApp o ambiente, os papéis e quem se esforça mais, sem pagar por relatório.",
    heroCta: "Experimentar a análise com IA grátis",
    heroNote:
      "IA grátis no seu dispositivo · A IA na nuvem só recebe trechos anonimizados",
    compareEyebrow: "Lado a lado",
    compareTitle: "WhatsAnalyze vs. What Brandon Thinks",
    compareText:
      "Ambos leem uma conversa exportada e dizem-lhe o que revela sobre a relação. Diferem no preço e no destino da sua conversa.",
    row1Label: "Preço",
    row1Us:
      "Estatísticas grátis e IA grátis no dispositivo. Pro para a IA na nuvem mais profunda: {price}/mês",
    row1Them:
      "O início do primeiro relatório é grátis; os relatórios completos têm preço por país, no pagamento. Subscrição: 26,99 €/mês",
    row2Label: "Onde corre a IA",
    row2Us:
      "No seu navegador, no seu dispositivo (grátis), ou anonimizada na nuvem se preferir",
    row2Them: "Na nuvem: Anthropic, Google Gemini ou OpenRouter",
    row3Label: "Envio da conversa",
    row3Us: "Não é preciso: o modo no dispositivo lê o ficheiro localmente",
    row3Them:
      "Obrigatório: a sua exportação ou uma gravação de ecrã vai para os servidores deles",
    row4Label: "Conversas guardadas",
    row4Us: "Nenhuma. Nunca guardamos a sua conversa",
    row4Them: "Apagadas até 7 dias após o seu último relatório",
    row5Label: "Conta",
    row5Us: "Não é precisa",
    row5Them: "Início de sessão por e-mail com um código de 6 dígitos",
    row6Label: "Anonimizada antes da IA",
    row6Us:
      "Sim: os nomes de quem está na conversa, números, e-mails e links são substituídos no seu dispositivo",
    row6Them: "Não referido na política de privacidade",
    sourceLead: "Das próprias páginas do What Brandon Thinks, lidas a {date}:",
    safeEyebrow: "Segurança",
    safeTitle: "O What Brandon Thinks é seguro?",
    safeText:
      "É gerido por uma empresa francesa registada, publica uma política de privacidade, recebe pagamentos através da Stripe e apaga as conversas enviadas até 7 dias após o seu último relatório. A diferença está no destino da sua conversa. Isto é o que cada serviço diz de si próprio.",
    safeThemTitle: "What Brandon Thinks",
    safeThem1:
      "A sua conversa é enviada para os servidores deles (Supabase e Vercel) e cifrada durante o envio e enquanto está guardada.",
    safeThem2:
      "As conversas enviadas são apagadas até 7 dias após o seu último relatório, e cada novo relatório pago recomeça esse prazo. Os relatórios ficam guardados até os apagar.",
    safeThem3:
      "Os relatórios são escritos com Anthropic, Google Gemini ou OpenRouter. Diz que nem o serviço nem estes fornecedores treinam IA com a sua conversa.",
    safeThem4:
      "A política de privacidade não diz que nomes ou números de telefone são removidos antes de a IA ler a conversa.",
    safeThem5:
      "Partilha dados limitados com plataformas de publicidade, como um hash do seu e-mail e as suas compras, para medir os anúncios.",
    safeThem6:
      "É gerido pela L4Forge SAS em França, por isso aplica-se o RGPD.",
    safeUsTitle: "WhatsAnalyze",
    safeUs1:
      "A sua conversa é lida no seu navegador. As estatísticas e a IA no dispositivo não enviam nada para lado nenhum.",
    safeUs2:
      "Para a IA na nuvem, o seu navegador transforma primeiro os nomes de quem está na conversa em «Person A» e «Person B» e remove números, e-mails, links e IBAN. Vê exatamente o que é enviado antes de começar.",
    safeUs3:
      "Não guardamos a sua conversa, e o nosso fornecedor de IA (Anthropic ou OpenAI) não treina com ela.",
    safeUs4:
      "Uma conversa que guarda fica no seu navegador, não nos nossos servidores. Esqueça-a com um toque.",
    priceEyebrow: "Preço",
    priceTitle: "Preço, versão grátis e códigos promocionais",
    priceCard1Title: "Quanto custa",
    priceCard1Text:
      "Um relatório do What Brandon Thinks paga-se uma vez e não tem preço único: depende do seu país e da sua conversa, e vê-o na página de pagamento. O Ultimate Report custa 44,99 €. A Brandon Subscription custa 26,99 € por mês por quatro relatórios, um Ultimate Report mensal e mensagens ao Brandon. WhatsAnalyze: as estatísticas e a IA no dispositivo são grátis, o Pro custa {price} por mês.",
    priceCard2Title: "Versão grátis",
    priceCard2Text:
      "O seu primeiro relatório do What Brandon Thinks começa grátis, sem cartão: lê o início, normalmente entre um quinto e um quarto, e paga para ler o resto. No WhatsAnalyze, as estatísticas e a IA no dispositivo são totalmente grátis, e a IA na nuvem dá-lhe uma pré-visualização grátis.",
    priceCard3Title: "Códigos promocionais e de desconto",
    priceCard3Text:
      "Não encontrámos códigos promocionais nem de desconto no próprio site do What Brandon Thinks. Dá-lhe um relatório grátis por cada amigo que convida e desbloqueia o dele, e algumas ofertas trazem um código de utilização única para um relatório grátis. Não podemos garantir códigos listados noutros sites. O WhatsAnalyze não precisa de código.",
    coachEyebrow: "Ask Brandon",
    coachTitle: "Ask Brandon vs. o coach com IA do WhatsAnalyze",
    coachText:
      "Com os dois pode continuar a falar da sua conversa depois do relatório.",
    coachThemTitle: "Brandon no WhatsApp",
    coachThem1:
      "Escreve ao Brandon diretamente no WhatsApp, sobre qualquer assunto.",
    coachThem2:
      "Faz parte da Brandon Subscription (26,99 € por mês), com 30 mensagens por dia incluídas.",
    coachThem3:
      "Está a ser disponibilizado desde novembro de 2026, a poucas pessoas de cada vez, por isso pode ainda não estar aberto para si.",
    coachUsTitle: "Coach com IA do WhatsAnalyze",
    coachUs1:
      "Logo abaixo da sua leitura com IA: pergunte o que quiser sobre a conversa, ou cole uma mensagem que vai enviar e receba uma versão mais calma e clara.",
    coachUs2:
      "Algumas respostas na nuvem por dia são grátis e o Pro dá-lhe mais. No seu dispositivo é grátis.",
    coachUs3:
      "Anonimizado como a leitura antes de a IA na nuvem ver o que quer que seja.",
    privacyEyebrow: "Privacidade no WhatsAnalyze",
    privacyTitle: "A sua conversa também tem as mensagens de outra pessoa",
    privacyText:
      "Uma conversa exportada contém as palavras da outra pessoa, não só as suas. O sítio mais seguro para a analisar é um de onde ela nunca sai.",
    pillar1Title: "Corre no seu dispositivo",
    pillar1Text:
      "O modelo de IA gratuito é descarregado uma vez e corre no seu navegador. A conversa é lida em memória e nada é enviado.",
    pillar2Title: "Anonimizada para a nuvem",
    pillar2Text:
      "Se escolher a IA na nuvem, os nomes de quem está na conversa passam a «Pessoa A» e «Pessoa B» e números de telefone, e-mails e links são removidos antes. Os nomes só são repostos no seu dispositivo.",
    pillar3Title: "Só no seu dispositivo",
    pillar3Text:
      "A sua conversa fica guardada no seu navegador para que possa voltar a ela, nunca nos nossos servidores, e não treinamos modelos com ela. Esqueça-a com um toque quando quiser.",
    faqTitle: "Perguntas sobre a mudança",
    faq1Q: "Existe uma versão gratuita do What Brandon Thinks?",
    faq1A:
      "O What Brandon Thinks deixa-o ler grátis o início do seu primeiro relatório, normalmente entre um quinto e um quarto, e cobra pelo resto. As estatísticas e a análise com IA no dispositivo do WhatsAnalyze são totalmente grátis, sem conta e sem limite de conversas.",
    faq2Q: "O What Brandon Thinks é seguro?",
    faq2A:
      "É gerido pela L4Forge SAS, uma empresa francesa. Diz que cifra as conversas durante o envio e enquanto estão guardadas, que apaga as conversas enviadas até 7 dias após o seu último relatório e que não as usa para treinar IA. Ainda assim, a sua conversa vai para os servidores deles. Se preferir não enviar nenhuma conversa, a IA no dispositivo do WhatsAnalyze lê-a no seu navegador e não envia nada.",
    faq3Q: "O WhatsAnalyze é mesmo grátis?",
    faq3A:
      "Sim. As estatísticas e a IA no dispositivo são grátis. O Pro ({price}/mês) acrescenta a análise mais profunda com IA na nuvem e exportações PDF ilimitadas; só precisa dele se quiser isso.",
    faq4Q: "Que conversas posso analisar?",
    faq4A:
      "Qualquer conversa do WhatsApp que exporte, de iPhone ou Android, individual ou de grupo, em qualquer idioma. Exporte-a sem multimédia e largue o ficheiro .zip ou .txt no analisador.",
    faq5Q: "O que dizem as avaliações do What Brandon Thinks?",
    faq5A:
      "O próprio site mostra capturas de tela enviadas por usuários. Nas páginas que lemos ali, não encontramos nota em estrelas nem link para um site de avaliações independente. Antes de pagar, procure avaliações em outros lugares também e leia o começo grátis do seu relatório.",
    ctaTitle: "Analise a sua conversa em privado, grátis",
    ctaButton: "Iniciar a análise com IA",
    ctaNote: "Sem conta · Sem envio no modo no dispositivo",
    disclaimer:
      "What Brandon Thinks é uma marca do respetivo titular. O WhatsAnalyze não tem qualquer afiliação nem é apoiado por ele. As análises com IA servem para reflexão, não são aconselhamento profissional.",
  },
  relationshipProof: {
    seoTitle:
      "Comprove seu relacionamento com conversas do WhatsApp – Visto e Imigração – WhatsAnalyze",
    seoDescription:
      "Transforme anos de mensagens em um PDF com horários, estatísticas e conversas diárias que comprovam um relacionamento genuíno. 100% privado.",
    heroEyebrow: "Comprovação de relacionamento",
    heroTitle:
      '<span class="landing-hero__title-line">Anos de “bom dia 😘”.</span><span class="landing-hero__title-line">Um documento.</span>',
    heroSubtitle:
      "Seu histórico de conversa como prova clara para um visto ou uma entrevista de imigração.",
    heroCta: "Criar seu PDF",
    heroNote:
      "Pré-visualização gratuita · Sem cadastro · Sem upload para servidores",
    uploadTitle: "Solte a exportação. Baixe a sua prova.",
    lawyersTitle: "Para advogados de imigração",
    lawyersText:
      "É o mesmo documento do nosso PDF de prova judicial: linhas numeradas, data e hora exatas, impressão digital SHA-256 e índice de anexos, para citar uma mensagem específica em um processo.",
    lawyersLink: "Ver o PDF de prova judicial",
    statsEyebrow: "A visão completa",
    statsTitle: "Consistência que não dá para forjar.",
    statsText:
      "Os agentes consulares buscam contato regular e natural ao longo do tempo. As estatísticas da sua conversa mostram exatamente isso — num relance.",
    stat1Title: "Mensagens ao longo do tempo",
    stat1Text:
      "Uma contagem de mensagens mês a mês mostra contato ano após ano.",
    stat2Title: "Da primeira à última mensagem",
    stat2Text:
      "O documento comprova quando a conversa começou — e que nunca parou.",
    stat3Title: "Rotinas diárias compartilhadas",
    stat3Text:
      "Bom dia, boa noite e conversas rotineiras que mostram cumplicidade.",
    stat4Title: "Equilíbrio entre os dois",
    stat4Text:
      "Gráficos que comprovam interesse e comunicação mútua de ambos os lados.",
    casesEyebrow: "Para quais processos",
    casesTitle: "Feito sob medida para exigências consulares.",
    casesText:
      "Autoridades de imigração do mundo todo exigem provas de contato ininterrupto.",
    case1Title: "Vistos de cônjuge e casamento",
    case1Text:
      "Comprove convivência e contato constante antes e depois do matrimônio.",
    case2Title: "Vistos de noivo(a) e união estável",
    case2Text:
      "Apresente o histórico de relacionamento e planos de futuro compartilhados.",
    case3Title: "Reagrupamento familiar e recursos",
    case3Text:
      "Forneça evidências sólidas caso seu pedido inicial tenha sido questionado.",
    privacyEyebrow: "Privacidade absoluta",
    privacyTitle: "Suas conversas de amor permanecem privadas.",
    privacyText:
      "Processamento 100% local no seu navegador. Nenhuma mensagem ou foto sai do seu dispositivo.",
    stepsTitle: "Seu relatório de relacionamento em 3 passos",
    step1Title: "Exportar conversa no WhatsApp",
    step1Text:
      "Abra a conversa do casal, selecione 'Exportar conversa' e escolha 'Sem mídia'.",
    step2Title: "Processar no navegador",
    step2Text:
      "Solte o arquivo exportado no quadro desta página. O processamento ocorre no seu aparelho.",
    step3Title: "Baixar relatório em PDF",
    step3Text:
      "Receba um documento PDF organizado e cronológico pronto para anexar ao seu processo.",
    stepsGuideLink: "Guia passo a passo de exportação",
    faqTitle: "Perguntas frequentes",
    faq1Q: "O relatório serve para consulados e embaixadas?",
    faq1A:
      "Sim, tabelas de frequência de contato e transcrições cronológicas são amplamente utilizadas para comprovar a veracidade de vínculos afetivos.",
    faq2Q: "Preciso enviar todas as mensagens de anos?",
    faq2A:
      "Você pode incluir o histórico completo ou selecionar períodos representativos com resumos estatísticos claros.",
    faq3Q: "Meus dados íntimos ficam seguros?",
    faq3A:
      "Com certeza. Todo o cálculo é feito na memória do seu próprio navegador, sem envio para nenhum servidor.",
    faq4Q: "Quanto tempo demora para gerar?",
    faq4A:
      "Apenas alguns segundos, mesmo para conversas com dezenas de milhares de mensagens.",
    faq5Q: "Como imprimo mensagens do WhatsApp para um pedido de visto?",
    faq5A:
      "Exporte a conversa, abra o arquivo aqui e imprima o PDF. Cada mensagem traz remetente, data e hora. Muitas autoridades preferem uma seleção em vez da conversa inteira, então confira o que a sua pede.",
    faqCostQ: "Quanto custa?",
    faqCostA:
      "Analisar a tua conversa e ver a pré-visualização do PDF é grátis. Descarregar o documento completo é uma compra única de {price} — sem subscrição e sem conta.",
    ctaTitle: "Pronto para comprovar sua história de amor?",
    ctaButton: "Criar relatório agora",
    ctaNote: "100% no navegador · Sem cadastro · Pré-visualização grátis",
    disclaimer:
      "O WhatsAnalyze é um projeto independente e não tem vínculo com autoridades de imigração, WhatsApp ou Meta.",
    caseLinkText: "Chats como prova em tribunal",
    case4Text:
      "Já é casado? Mostre as conversas do dia a dia por trás da papelada — às autoridades ou no tribunal.",
    case4Title: "Mais do que uma certidão",
  },
  pageNameCourt: "Conversas do WhatsApp como prova na justiça",
  pageNameRelationship: "Comprovação de relacionamento com chats",
  pageNameInactivity: "Rastreador de inatividade e última mensagem",
  toolsMessageCounter: {
    seoTitle: "Contador de mensagens e estatísticas do WhatsApp – WhatsAnalyze",
    seoDescription:
      "Estatísticas do WhatsApp grátis: mensagens por pessoa, parte de cada um, mensagens por dia, linhas e o dia mais ativo. No navegador, sem upload.",
    ogTitle: "Contador de mensagens e estatísticas do WhatsApp – WhatsAnalyze",
    ogDescription:
      "Estatísticas do WhatsApp grátis: mensagens por pessoa, parte de cada um, mensagens por dia, linhas e o dia mais ativo. No navegador, sem upload.",
    heroEyebrow: "Ferramenta gratuita para WhatsApp",
    heroTitle: "Contador de mensagens e linhas do WhatsApp",
    heroSubtitle: "Veja quem manda mais mensagens e quando.",
    heroNote: "Grátis · Sem conta",
    reportEyebrow: "Métricas em tempo real",
    reportTitle: "Volume de mensagens e contagem de linhas",
    reportText:
      "Calculado diretamente da sua exportação na memória local do navegador.",
    metricTotalMessages: "TOTAL DE MENSAGENS",
    metricTotalLines: "TOTAL DE LINHAS",
    metricDailyAverage: "MENSAGENS / DIA",
    metricBusiestDay: "DIA MAIS ATIVO",
    captionMessagesOverDays: "Em {days} dias no total",
    captionLinesPerMsg: "Média de {avg} linhas por mensagem",
    captionLinesPerMsgOne: "Uma linha por mensagem",
    captionDailyAvg: "Ritmo diário de mensagens",
    captionDayRecord: "{count} mensagens enviadas",
    participantsTitle: "Participação e volume por contato",
    participantsCount: "{count} PARTICIPANTES",
    colParticipant: "Participante",
    colMessages: "Mensagens",
    colShare: "Proporção",
    colLines: "Linhas",
    colChars: "Caracteres",
    hookEyebrow: "Muito além de contar",
    hookTitle: "Pronto para gráficos de palavras e Wrapped anual?",
    hookText:
      "O WhatsAnalyze transforma sua conversa em estatísticas completas e retrospectiva no estilo Stories. 100% privado.",
    hookButton: "Abrir análise completa do WhatsApp →",
    hookNote: "Transição imediata · Sem reenvio · Gratuito",
    stepsEyebrow: "Guia passo a passo",
    stepsTitle: "Como contar mensagens da conversa",
    step1Title: "Exportar conversa no WhatsApp",
    step1Text:
      "Abra a conversa, selecione 'Exportar conversa' e escolha 'Sem mídia'.",
    step2Title: "Soltar arquivo no navegador",
    step2Text:
      "Arraste o arquivo .txt ou .zip para a área acima. O cálculo ocorre na hora.",
    step3Title: "Ver estatísticas imediatas",
    step3Text:
      "Confira quem enviou mais mensagens, contagem de linhas e o dia de maior movimento.",
    guideLink: "Guia detalhado de exportação do WhatsApp",
    faqTitle: "Perguntas frequentes",
    faq1Q: "Funciona em grupos grandes?",
    faq1A:
      "Sim, processa conversas individuais e grupos com dezenas de pessoas e centenas de milhares de mensagens.",
    faq2Q: "Como mensagens com quebras de linha são calculadas?",
    faq2A:
      "Calculamos tanto o número total de mensagens quanto as linhas reais de texto digitadas.",
    faq3Q: "Os dados saem do meu celular?",
    faq3A:
      "Não. Todo o processamento ocorre na memória local do seu navegador sem transmissão para servidores.",
    faq4Q: "É compatível com iPhone e Android?",
    faq4A:
      "Sim, aceita os formatos de exportação padrão do iOS, Android e WhatsApp Web.",
    ctaTitle: "Pronto para contar as mensagens da sua conversa?",
    ctaButton: "Contar mensagens agora",
    ctaNote: "100% privado · Zero upload para servidor · Sem cadastro",
    disclaimer:
      "O WhatsAnalyze é um projeto de código aberto independente e não tem vínculo com o WhatsApp ou a Meta.",
  },
  situationTextingFirst: {
    navLabel: "Sempre manda mensagem primeiro?",
    seoTitle: "Sempre manda mensagem primeiro? Quem começa no WhatsApp",
    seoDescription:
      "Sempre mando mensagem primeiro? Veja quem começa as conversas no seu WhatsApp e com que rapidez cada um responde, lado a lado. Grátis e no seu dispositivo.",
    heroEyebrow: "Quem começa a conversa",
    heroTitle: "Você sempre manda mensagem primeiro?",
    heroSubtitle: "Compare a rapidez com que cada um responde.",
    heroNote: "Grátis · Sem conta",
    offerLabel: "Pergunte quem se esforça mais na sua conversa com {name}",
    resultsEyebrow: "A sua conversa em números",
    resultsTitle: "Quem começa e com que rapidez cada um responde",
    resultsText:
      "Leia os dois juntos. Começar menos conversas, mas responder em minutos, também é esforço.",
    resultsFew:
      "Conversas até agora: {count}. Ainda é pouco para tirar conclusões.",
    resultsHow:
      "Uma conversa é iniciada por quem escreve primeiro depois de pelo menos seis horas de silêncio. O tempo de resposta é a média de quanto cada pessoa leva para responder a outra, contando respostas dentro de um dia.",
    numbersStarted: "das conversas iniciadas",
    numbersStartedOf: "{count} de {total} conversas",
    numbersReply: "Resposta média",
    numbersNoReplies: "Nenhuma resposta ainda",
    numbersLast: "Última mensagem",
    numbersMessages: "Mensagens",
    numbersMore: "Outras pessoas nesta conversa: {count}",
    nextTitle: "Quer mais do que horários?",
    nextText:
      "A IA pode ler as próprias mensagens e responder: “Quem se esforça mais nesta conversa?” A sua conversa já está aberta, então não é preciso enviar nada de novo.",
    nextButton: "Perguntar quem se esforça mais",
    nextNote:
      "Grátis no seu dispositivo, ou como prévia grátis na nuvem, que envia só trechos anonimizados.",
    showEyebrow: "O que a sua conversa pode mostrar",
    showTitle: "Os números por trás da sensação",
    showText:
      "Tudo é contado a partir da conversa exportada, no seu navegador.",
    show1Title: "Quem começa as conversas",
    show1Text:
      "A parte das conversas que cada pessoa inicia e quantas são. Uma nova conversa começa depois de seis horas de silêncio.",
    show2Title: "Com que rapidez cada um responde",
    show2Text:
      "O tempo médio de resposta de cada pessoa, logo ao lado da sua porcentagem: assim aparecem tanto começar menos quanto responder rápido.",
    show3Title: "Quem escreveu por último, e quando",
    show3Text:
      "Quando cada um mandou a última mensagem e quantas mensagens cada pessoa escreveu.",
    show4Title: "O que as mensagens dizem",
    show4Text:
      "Se quiser mais, a IA lê a própria conversa e responde “Quem se esforça mais nesta conversa?” em palavras simples.",
    exampleEyebrow: "Um exemplo",
    exampleTitle: "Mia começa mais. Leo responde mais rápido.",
    exampleText:
      "Duas pessoas inventadas, para mostrar como ler os números. Mia inicia cerca de dois terços das conversas; Leo costuma responder em poucos minutos. Nenhum dos dois números diz quem se importa mais.",
    exampleCaption: "Exemplo · Mia e Leo são inventados",
    exampleVibe: "Um vaivém leve, do dia a dia",
    exampleSummary:
      "Mia e Leo se falam quase todo dia: planos para o fim de semana, histórias do trabalho e uma piada recorrente sobre as plantas do Leo.",
    exampleAnswer:
      "Os dois, de jeitos diferentes. Mia abre a maioria das conversas, muitas vezes com um plano ou uma pergunta sobre o dia do Leo. Leo começa menos, mas responde em minutos e faz as perguntas que mantêm a conversa viva. Se a Mia gostaria que o Leo mandasse mensagem primeiro mais vezes, vale a pena dizer isso. A conversa não pode decidir isso por eles.",
    limitsEyebrow: "Limites honestos",
    limitsTitle: "Quem manda mensagem primeiro não é a história toda",
    limitsText:
      "Os números mostram um padrão numa conversa. Eles não medem o quanto alguém se importa com você, nem dizem se uma amizade ou um relacionamento é unilateral.",
    limit1Title: "Cada pessoa tem seu jeito",
    limit1Text:
      "Algumas pessoas planejam e puxam assunto. Outras quase nunca começam, mas respondem rápido e com carinho. As duas coisas fazem parte de manter contato.",
    limit2Title: "A vida acontece fora da conversa",
    limit2Text:
      "Horários de trabalho, fusos horários, ligações e o tempo juntos não aparecem numa exportação do WhatsApp.",
    limit3Title: "Padrões, não veredictos",
    limit3Text:
      "Uma parcela de 70% descreve o que aconteceu nesta conversa. O que isso significa é você quem decide, e talvez valha a pena conversar sobre isso.",
    limit4Title: "Uma conversa curta diz pouco",
    limit4Text:
      "Algumas semanas ou algumas dezenas de conversas podem pender para qualquer lado. Quanto mais longa a conversa, mais os números dizem.",
    supportTitle: "Quando é mais do que uma conversa",
    privacyEyebrow: "Privado desde o início",
    privacyTitle: "A sua conversa continua sua",
    privacy1Title: "Contado no seu dispositivo",
    privacy1Text:
      "Os números são calculados no seu navegador. A sua conversa não é enviada a lugar nenhum para contá-los.",
    privacy2Title: "Guardada aqui, se você quiser",
    privacy2Text:
      "Por padrão, a sua conversa fica guardada só neste dispositivo, para você voltar sem enviá-la de novo. Toque em “Não guardar” para desfazer isso, ou esqueça-a quando quiser.",
    privacy3Title: "IA do seu jeito",
    privacy3Text:
      "Com a IA no dispositivo, a sua conversa nunca sai dele. A prévia grátis na nuvem envia só trechos anonimizados (nomes de quem está na conversa substituídos; telefones, e-mails, links e IBANs removidos), e o provedor de IA não treina com eles.",
    stepsTitle: "Como verificar a sua conversa",
    step1Title: "Exporte a conversa",
    step1Text:
      "No WhatsApp, abra a conversa, toque no nome no topo e depois em “Exportar conversa” e “Sem mídia”.",
    step2Title: "Solte aqui",
    step2Text:
      "Solte o arquivo no quadro no topo desta página, ou escolha-o. Ele é lido no seu navegador.",
    step3Title: "Leia os dois números",
    step3Text:
      "Veja juntos quem começa e com que rapidez cada um responde. Se quiser, pergunte à IA a história por trás deles.",
    stepsGuide: "Guia detalhado de exportação para iPhone e Android",
    faqTitle: "Perguntas frequentes",
    faq1Q: "Como saber se sou sempre eu quem manda mensagem primeiro?",
    faq1A:
      "Exporte a conversa do WhatsApp e solte-a no quadro desta página. A página conta quem escreveu primeiro em cada conversa e mostra a porcentagem de cada pessoa ao lado da rapidez com que responde. Uma nova conversa começa quando alguém escreve depois de pelo menos seis horas de silêncio.",
    faq2Q: "Sempre mando mensagem primeiro. É uma amizade unilateral?",
    faq2A:
      "Não só por isso. Algumas pessoas gostam de puxar assunto, outras são melhores em responder, e trabalho, fusos horários e o tempo juntos também contam. Os números ajudam a ver um padrão. Se isso parece justo, só vocês dois podem resolver conversando.",
    faq3Q: "O que conta como começar uma conversa?",
    faq3A:
      "A primeira mensagem da conversa e toda mensagem enviada depois de pelo menos seis horas sem mensagens. O tempo de resposta é a média de quanto cada pessoa leva para responder a outra, contando respostas dentro de um dia.",
    faq4Q: "A minha conversa é enviada para algum lugar?",
    faq4A:
      "Não para os números: eles são contados no seu navegador. Por padrão, a sua conversa fica guardada só neste dispositivo, e você pode desfazer isso. Se perguntar à IA, com a IA no dispositivo tudo fica no seu dispositivo, e a prévia grátis na nuvem envia só trechos anonimizados (nomes de quem está na conversa substituídos; telefones, e-mails, links e IBANs removidos). O provedor de IA não treina com eles.",
    faq5Q: "Funciona com amigos, família e grupos?",
    faq5A:
      "Sim, com qualquer conversa do WhatsApp que você possa exportar. Num grupo, cada pessoa tem a sua própria porcentagem de conversas iniciadas e o seu próprio tempo de resposta.",
    faq6Q: "É grátis?",
    faq6A:
      "Os números desta página são grátis e não precisam de conta. A leitura por IA é grátis no seu dispositivo, e a IA na nuvem tem uma prévia grátis. O relatório completo na nuvem faz parte do WhatsAnalyze Pro ({price}/mês).",
    ctaTitle: "Veja quem começa as conversas no seu WhatsApp",
    ctaButton: "Verificar minha conversa",
    ctaNote: "Grátis · Sem conta · Contado no seu dispositivo",
    disclaimer:
      "O WhatsAnalyze mostra padrões numa conversa, não veredictos sobre pessoas ou relacionamentos. É um projeto de código aberto independente e não tem vínculo com o WhatsApp ou a Meta.",
  },
  toolsWordCounter: {
    seoTitle: "Contador de palavras e vocabulário do WhatsApp – WhatsAnalyze",
    seoDescription:
      "Descubra contagem total de palavras, riqueza de vocabulário e palavras mais usadas no WhatsApp 100% no navegador.",
    ogTitle: "Contador de palavras e vocabulário do WhatsApp – WhatsAnalyze",
    ogDescription:
      "Analise o volume de palavras e os termos mais frequentes da conversa sem enviar dados para a nuvem.",
    heroEyebrow: "Ferramenta gratuita para WhatsApp",
    heroTitle: "Contador de palavras e vocabulário do WhatsApp",
    heroSubtitle:
      "Veja quantas palavras diferentes você usa e quais aparecem mais.",
    heroNote: "Grátis · Sem conta",
    reportEyebrow: "Métricas léxicas",
    reportTitle: "Análise de palavras e vocabulário",
    reportText:
      "Calculado diretamente da sua conversa na memória local do seu navegador.",
    metricTotalWords: "TOTAL DE PALAVRAS",
    metricUniqueWords: "VOCABULÁRIO ÚNICO",
    metricAvgWords: "MÉDIA PALAVRAS / MSG",
    metricLongestMessage: "MAIOR MENSAGEM",
    captionUniqueRatio: "{count} palavras distintas usadas",
    captionAvgPace: "Tamanho médio das frases",
    captionLongestBy: "Por {author} ({words} palavras)",
    topWordsTitle: "Palavras mais frequentes na conversa",
    topWordsSubtitle: "Filtro automático de termos comuns ativado",
    participantsTitle: "Vocabulário por participante",
    participantsCount: "{count} PARTICIPANTES",
    colParticipant: "Participante",
    colWords: "Palavras",
    colUniqueWords: "Palavras únicas",
    colAvgWords: "Palavras/Mensagem",
    colShare: "Proporção",
    hookEyebrow: "Muito além de contar palavras",
    hookTitle: "Descubra nuvens de palavras e retrospectivas",
    hookText:
      "O WhatsAnalyze gera nuvens de palavras visuais, distribuição de horários e retrospectiva Wrapped. 100% privado.",
    hookButton: "Abrir análise completa do WhatsApp →",
    hookNote: "Transição imediata · Sem reenvio · Gratuito",
    stepsEyebrow: "Guia passo a passo",
    stepsTitle: "Como contar palavras da conversa",
    step1Title: "Exportar conversa no WhatsApp",
    step1Text:
      "Abra a conversa, selecione 'Exportar conversa' e escolha 'Sem mídia'.",
    step2Title: "Soltar arquivo aqui",
    step2Text:
      "Arraste o arquivo .txt ou .zip para o campo acima. O cálculo ocorre em milissegundos.",
    step3Title: "Ver seu vocabulário",
    step3Text:
      "Confira as palavras mais faladas, o total de vocábulos e a maior mensagem enviada.",
    guideLink: "Guia detalhado de exportação do WhatsApp",
    faqTitle: "Perguntas frequentes",
    faq1Q: "Como a riqueza de vocabulário é avaliada?",
    faq1A:
      "Contamos cada palavra diferente utilizada para medir a variedade vocabular dos participantes.",
    faq2Q: "Termos simples como 'de', 'para' e 'com' são descartados?",
    faq2A:
      "Sim, aplicamos filtros de palavras vazias para que apenas os termos mais expressivos apareçam no ranking.",
    faq3Q: "Os textos das mensagens são salvos?",
    faq3A:
      "Não. A análise ocorre exclusivamente na memória do navegador do seu próprio aparelho.",
    faq4Q: "Funciona em português?",
    faq4A:
      "Sim, processa conversas em português, inglês, espanhol e dezenas de outros idiomas.",
    ctaTitle: "Pronto para analisar as palavras da conversa?",
    ctaButton: "Contar palavras agora",
    ctaNote: "100% privado · Zero upload para servidor · Sem cadastro",
    disclaimer:
      "O WhatsAnalyze é um projeto de código aberto independente e não tem vínculo com o WhatsApp ou a Meta.",
  },
  situationLosingInterest: {
    navLabel: "Está perdendo o interesse?",
    appName: "Tempos de resposta e silêncios no WhatsApp",
    seoTitle: "Está perdendo o interesse? Veja o tempo de resposta no WhatsApp",
    seoDescription:
      "Está demorando cada vez mais para responder ou mandando menos mensagens? Veja o tempo médio de resposta de cada pessoa, os silêncios mais longos e quem escreve primeiro. Grátis e privado, no seu dispositivo.",
    heroEyebrow: "As respostas estão demorando mais?",
    heroTitle: "Está perdendo o interesse?",
    heroSubtitle:
      "Respostas mais lentas, menos mensagens, silêncios mais longos: é fácil pensar no pior. Os horários das mensagens da sua conversa mostram o que realmente mudou e quando, para você olhar com calma antes de tirar conclusões.",
    heroNote: "Grátis · Sem conta",
    offerLabel: "Pergunte à IA sobre sua conversa com {name}",
    resultEyebrow: "Sua conversa",
    resultTitle: "O que sua conversa mostra",
    resultText:
      "Calculado no seu dispositivo a partir do horário de cada mensagem. Padrões, não um veredito.",
    resultNowLabel: "Como estão as coisas",
    resultNow: "A última mensagem foi {time}, de {name}.",
    resultNowNote:
      "Contado até hoje. Se você exportou a conversa há algum tempo, ela vai parecer mais parada do que está.",
    status_active: "Houve mensagens nos últimos dois dias.",
    status_dormant:
      "Está tudo quieto há alguns dias, o que é comum numa semana corrida.",
    status_inactive: "Está tudo quieto há mais de uma semana.",
    status_ghosted: "Está tudo quieto há mais de um mês.",
    resultPeopleTitle: "Pessoa por pessoa",
    resultReply: "Resposta média",
    resultReplyNone: "Poucas respostas",
    resultStarted: "Escreveu primeiro",
    resultMessages: "Mensagens",
    resultMorePeople: "E mais {count} pessoas neste grupo.",
    resultPeopleNote:
      "Resposta média: quanto tempo alguém leva para responder à outra pessoa, contando só respostas em menos de um dia. Escreveu primeiro: com que frequência alguém retomou a conversa depois de seis horas ou mais de silêncio.",
    resultGapsTitle: "Os silêncios mais longos",
    resultGapEnded: "Depois, {name} escreveu primeiro",
    resultSpan: "{count} mensagens em {days} dias",
    resultAiButton: "Pergunte à IA sobre esta conversa",
    resultAiNote:
      "Ela responde a “Há algo com que me deva preocupar?” e antes pergunta quem é você. Não precisa adicionar a conversa de novo.",
    resultTimelineLink: "Ver suas mensagens ao longo do tempo",
    showEyebrow: "O que sua conversa pode mostrar",
    showTitle: "Os fatos por trás da sensação",
    showText:
      "Tudo aqui é contado a partir da sua exportação. Nada é adivinhado.",
    show1Title: "Tempo de resposta de cada pessoa",
    show1Text:
      "Quanto tempo cada pessoa leva, em média, para responder à outra. Só contam respostas em menos de um dia, para que um silêncio longo não distorça o resultado.",
    show2Title: "Os silêncios mais longos",
    show2Text:
      "Os três silêncios mais longos da conversa, quando aconteceram e quem escreveu primeiro depois.",
    show3Title: "Quem escreve primeiro",
    show3Text:
      "Depois de seis horas ou mais sem mensagens, quem retoma a conversa, em porcentagem para cada pessoa.",
    show4Title: "Como estão as coisas hoje",
    show4Text: "Quando a última mensagem foi enviada, e por quem.",
    show5Title: "Mensagens ao longo do tempo",
    show5Text:
      "A análise completa mostra suas mensagens dia a dia, da primeira à última, para você ver se algo mudou e quando.",
    show5Link: "Abrir a análise",
    exampleEyebrow: "Um exemplo",
    exampleTitle: "Como fica a conversa de Sam e Alex",
    exampleText:
      "Números inventados de duas pessoas fictícias, mostrados do jeito que a sua própria conversa vai aparecer.",
    exampleBadge: "Exemplo · Sam e Alex são fictícios",
    exampleReadingTitle: "Lendo com calma",
    exampleNote1:
      "Alex demora mais para responder, em média, e mesmo assim começa quase metade das conversas. Demorar mais não quer dizer ter menos interesse.",
    exampleNote2:
      "O silêncio mais longo durou quatro dias em agosto. Uma viagem? Uma semana corrida? Os números não sabem dizer, e nem fingem saber.",
    exampleNote3:
      "Nada aqui diz como cada um se sente. Se Sam está com dúvidas, conversar com Alex vai dizer mais do que qualquer gráfico.",
    limitsEyebrow: "Antes de tirar conclusões",
    limitsTitle: "Respostas mais lentas costumam ter motivos comuns",
    limitsText:
      "Um mês puxado no trabalho, provas, férias, uma semana estressante, um hábito novo como silenciar as notificações: tudo isso aparece na conversa como respostas mais lentas e pausas mais longas.",
    limit1Title: "Padrões, não vereditos",
    limit1Text:
      "Os números mostram quando e com que frequência houve mensagens, nunca o porquê. Eles não podem dizer o que alguém sente ou pretende.",
    limit2Title: "Uma conversa curta diz pouco",
    limit2Text:
      "Com só algumas semanas de mensagens, uma semana corrida mexe em todas as médias. Quanto mais longa a conversa, mais os números significam.",
    limit3Title: "A conversa não é tudo",
    limit3Text:
      "Ligações, o tempo juntos e outros apps não aparecem numa exportação. Escrever menos pode simplesmente significar conversar mais em outro lugar.",
    limit4Title: "Conversar ajuda mais do que contar",
    limit4Text:
      "Se algo parece diferente, um gentil “Está tudo bem? Sinto falta das nossas conversas” costuma dizer mais do que qualquer estatística, e é mais bem recebido sem os números como prova.",
    supportTitle:
      "Se isso está pesando muito em você ou se você não se sente em segurança",
    aiEyebrow: "Uma segunda leitura",
    aiTitle: "Pergunte à IA o que ela vê",
    aiText:
      "Os horários só dizem até certo ponto. A IA lê as próprias mensagens e responde a uma pergunta: “Há algo com que me deva preocupar?” Antes, ela pergunta quem é você e lembra disso na próxima vez.",
    aiCard1Title: "Grátis, no seu dispositivo",
    aiCard1Text:
      "A IA no dispositivo roda no seu navegador. Sua conversa não sai do seu dispositivo.",
    aiCard2Title: "Ou uma prévia grátis na nuvem",
    aiCard2Text:
      "Só trechos anonimizados são enviados: os nomes de quem está na conversa são substituídos e telefones, e-mails, links e números de conta bancária (IBAN) são removidos. O provedor de IA não treina com eles.",
    aiCard3Title: "Lá quando você voltar",
    aiCard3Text:
      "Sua conversa fica guardada neste dispositivo, para você abrir de novo depois sem um novo envio. Escolha “Não guardar” se preferir que não fique.",
    aiButton: "Perguntar à IA",
    faqTitle: "Perguntas frequentes",
    faq1Q:
      "Responder mais devagar quer dizer que a pessoa está perdendo o interesse?",
    faq1A:
      "Por si só, não. As respostas ficam mais lentas por vários motivos: trabalho, provas, viagens, saúde, estresse ou só um novo hábito com o celular. Os números mostram o que mudou e quando. O porquê, só a outra pessoa pode dizer.",
    faq2Q: "Como é calculado o tempo médio de resposta?",
    faq2A:
      "Cada vez que uma pessoa responde à outra em menos de 24 horas, o tempo entre as duas mensagens conta como uma resposta, e a média disso aparece para cada pessoa. Pausas de mais de um dia contam como silêncios.",
    faq3Q: "Dá para ver se as respostas ficaram mais lentas ultimamente?",
    faq3A:
      "Esta página mostra as médias da conversa inteira e quando foram os silêncios mais longos. Para ver como o número de mensagens mudou ao longo do tempo, abra a análise completa: a linha do tempo mostra suas mensagens dia a dia, da primeira à última.",
    faq4Q: "Minha conversa é enviada para algum lugar?",
    faq4A:
      "Não. Os números desta página são calculados no seu navegador, no seu dispositivo. A conversa fica guardada neste dispositivo para você abrir de novo depois, e você pode escolher não guardá-la ou esquecê-la quando quiser. Só se você escolher a IA na nuvem, incluindo a prévia grátis, são enviados trechos anonimizados: nomes de quem está na conversa substituídos e telefones, e-mails, links e números de conta bancária (IBAN) removidos. O provedor de IA não treina com eles.",
    faq5Q: "Devo mostrar esses números para a pessoa?",
    faq5A:
      "Sugerimos começar pelo que você sente. Estatísticas podem soar como acusação, enquanto um simples “Sinto falta das nossas conversas, está tudo bem?” convida a uma resposta sincera.",
    faq6Q: "Quais conversas funcionam?",
    faq6A:
      "Qualquer conversa do WhatsApp que você exportar, do iPhone ou Android, individual ou em grupo, em qualquer idioma. Exporte sem mídia e solte o arquivo .zip ou .txt na caixa no topo desta página.",
    ctaTitle: "Veja o que realmente mudou",
    ctaButton: "Verificar sua conversa",
    ctaNote: "Grátis · Sem conta · Calculado no seu dispositivo",
    disclaimer:
      "O WhatsAnalyze é um projeto independente, sem vínculo com o WhatsApp ou a Meta. Os números descrevem padrões numa conversa. Eles não podem dizer o que alguém sente ou pretende, e não substituem uma boa conversa.",
  },
  toolsChatHeatmap: {
    seoTitle: "Horários de pico e mapa de calor 24h do WhatsApp – WhatsAnalyze",
    seoDescription:
      "Analise quando suas conversas do WhatsApp atingem o pico nas 24 horas do dia. Compare dia vs noite 100% no navegador.",
    ogTitle: "Horários de pico e mapa de calor 24h do WhatsApp – WhatsAnalyze",
    ogDescription:
      "Descubra os horários de pico e a distribuição dia vs noite da sua conversa sem envio de dados.",
    heroEyebrow: "Ferramenta gratuita para WhatsApp",
    heroTitle: "Horários de pico e mapa de calor 24h do WhatsApp",
    heroSubtitle:
      "Descubra os horários mais movimentados e quanto vocês conversam à noite.",
    heroNote: "Grátis · Sem conta",
    reportEyebrow: "Métricas de atividade",
    reportTitle: "Relatório de atividade 24 horas e mapa de calor",
    reportText:
      "Calculado diretamente dos registros de data e hora na memória local do seu navegador.",
    metricPeakHour: "HORÁRIO DE PICO",
    metricPeakDay: "DIA MAIS ATIVO",
    metricDaytime: "ATIVIDADE DIURNA",
    metricNighttime: "ATIVIDADE NOTURNA",
    captionPeakCount: "{count} mensagens no horário de pico",
    captionPeakDayPct: "{pct}% de todas as mensagens",
    captionDayHours: "6:00 – 22:00",
    captionNightHours: "22:00 – 6:00",
    chartTitle: "Distribuição de atividade nas 24 horas",
    chartSubtitle: "Total de mensagens por hora do dia",
    participantsTitle: "Divisão dia/noite por participante",
    participantsCount: "{count} PARTICIPANTES",
    colParticipant: "Participante",
    colPeakHour: "Horário de pico",
    colDayShare: "Proporção diurna",
    colNightShare: "Proporção noturna",
    colTotal: "Mensagens totais",
    hookEyebrow: "Muito além de horários de pico",
    hookTitle: "Descubra linhas do tempo de 365 dias e Wrapped anual",
    hookText:
      "O WhatsAnalyze transforma sua conversa em gráficos interativos e retrospectiva Wrapped. 100% privado.",
    hookButton: "Abrir análise completa do WhatsApp →",
    hookNote: "Transição imediata · Sem reenvio · Gratuito",
    stepsEyebrow: "Guia passo a passo",
    stepsTitle: "Como analisar os horários da conversa",
    step1Title: "Exportar conversa no WhatsApp",
    step1Text:
      "Abra a conversa, selecione 'Exportar conversa' e escolha 'Sem mídia'.",
    step2Title: "Soltar arquivo no navegador",
    step2Text:
      "Arraste o arquivo .txt ou .zip para a área acima. O processamento ocorre em milissegundos.",
    step3Title: "Ver mapa de calor",
    step3Text:
      "Veja os horários de maior conversa e quem costuma mandar mensagens tarde da noite.",
    guideLink: "Guia detalhado de exportação do WhatsApp",
    faqTitle: "Perguntas frequentes",
    faq1Q: "Como os períodos de dia e noite são divididos?",
    faq1A:
      "O dia abrange das 6:00 às 22:00. A noite compreende o intervalo entre 22:00 e 6:00.",
    faq2Q: "Leva em conta fusos horários?",
    faq2A:
      "Os horários do arquivo refletem o fuso horário do aparelho em que a conversa foi exportada.",
    faq3Q: "Posso ver quem manda mais mensagens de madrugada?",
    faq3A:
      "Sim. A tabela mostra a porcentagem exata de atividade diurna e noturna de cada pessoa.",
    faq4Q: "Os horários das minhas mensagens são enviados a algum servidor?",
    faq4A: "Não. Todo o cálculo ocorre localmente no navegador.",
    ctaTitle: "Pronto para descobrir seus horários mais ativos?",
    ctaButton: "Analisar horários agora",
    ctaNote: "100% privado · Zero upload para servidor · Sem cadastro",
    disclaimer:
      "O WhatsAnalyze é um projeto de código aberto independente e não tem vínculo com o WhatsApp ou a Meta.",
  },
  situationWhatToReply: {
    exampleCtaButton: "Carregar a conversa toda",
    exampleStart: "Receba sua resposta",
    forLabel: "De quem é?",
    for_partner: "Parceiro(a)",
    for_friend: "Amizade",
    for_family: "Família",
    for_work: "Trabalho",
    for_other: "Outro",
    exampleWholeChat: "Com o chat inteiro",
    againText:
      "Esta resposta só conhecia uma mensagem. Com o chat inteiro, ela sabe o que aconteceu entre vocês e como você costuma escrever.",
    wholeChat1: "Mais precisa: sabe o que se passou entre vocês",
    wholeChat2: "No seu estilo: escreve como costuma escrever",
    wholeChat3: "Mais certeira: sabe como a outra pessoa reage",
    upsellTitle: "Carregar antes a conversa toda?",
    upsellYes: "Sim, carregar a conversa",
    upsellNo: "Não, só esta mensagem",
    pastePro: "Mais respostas com o Pro",
    pasteAgain: "Outra versão",
    pasteCopied: "Copiado ✓",
    pasteCopy: "Copiar",
    pasteDraftToggle: "Já tenho um rascunho",
    pasteMessageLabel: "A(s) mensagem(ns) que recebeu",
    pasteMessagePlaceholder: "Cole aqui a mensagem",
    pasteDraftLabel: "O seu rascunho (opcional)",
    pasteDraftPlaceholder: "O que gostaria de dizer, mais ou menos",
    pasteButton: "Sugerir resposta",
    mode_paste: "Colar uma mensagem",
    mode_chat: "Chat inteiro",
    chatMessages: "{n} mensagens",
    chatChange: "Trocar",
    pasteThinking: "A escrever uma resposta…",
    pasteNote:
      "Nomes de quem enviou, números, e-mails e links são removidos antes. Algumas respostas grátis por dia.",
    navLabel: "O que responder?",
    seoTitle:
      "O que responder? Cole a mensagem e receba uma resposta – WhatsAnalyze",
    seoDescription:
      "Cole a mensagem que recebeu e receba logo uma sugestão de resposta, sem exportar a conversa. Junte o seu rascunho e a IA torna-o mais calmo e claro. Para uma resposta que conhece toda a sua conversa do WhatsApp, carregue a conversa.",
    ogTitle: "O que responder? Cole a mensagem e receba uma resposta",
    ogDescription:
      "Cole a mensagem que recebeu e receba logo uma sugestão de resposta, sem exportar a conversa. Junte o seu rascunho e a IA torna-o mais calmo e claro. Para uma resposta que conhece toda a sua conversa do WhatsApp, carregue a conversa.",
    heroTitle: "O que responder?",
    heroSubtitle: "Cole a mensagem e receba uma resposta pronta a enviar.",
    offerChat: "Ajuda para responder a {name}",
    offerGroup: "Ajuda para responder em {name}",
    exampleBadge: "Exemplos · todas as pessoas são fictícias",
    exampleHeading: "Assim pode ficar uma resposta",
    exampleReplyLabel: "Resposta sugerida",
    faqTitle: "Perguntas sobre a ajuda para responder",
    privacyLine:
      "Sua conversa é lida no seu navegador e salva só neste aparelho.",
    faq1Q: "O que responder a uma mensagem? A IA pode me ajudar?",
    faq1A:
      "Sim. Cole a mensagem que você recebeu e receba uma resposta pronta para enviar, com uma breve explicação. Adicione seu rascunho e ele volta mais calmo e claro.",
    faq2Q: "É grátis?",
    faq2A:
      "Sim: algumas respostas a uma mensagem colada são grátis todo dia, e algumas com o chat inteiro também. O Pro ({price} por mês) dá mais.",
    faq3Q: "Minha mensagem ou minha conversa é enviada?",
    faq3A:
      "Ao colar, só a mensagem e seu rascunho são enviados, sem os nomes de quem escreveu, números, emails e links. Uma conversa inteira é lida no seu navegador, e só trechos anonimizados vão para a IA na nuvem; o provedor não treina com eles. Para não guardá-la neste aparelho, escolha “{dontKeep}” em “{chat}”.",
    faq4Q: "E se a mensagem for sobre algo sério?",
    faq4A:
      "Se uma mensagem ou seu rascunho indicar abuso, ameaças ou autolesão, nenhuma resposta é escrita. {support}",
    faq5Q: "Preciso exportar a conversa?",
    faq5A:
      "Não. Cole a mensagem e receba uma resposta na hora. Envie a conversa inteira se quiser respostas no seu estilo, que sabem o que aconteceu entre vocês.",
    ctaTitle: "Encontre as palavras e torne-as suas",
    ctaButton: "Colar uma mensagem",
    disclaimer:
      "O WhatsAnalyze é um projeto independente, sem ligação ao WhatsApp nem à Meta. As sugestões do coach servem para refletir e não são aconselhamento profissional.",
  },
  pageNameMessages: "Contador de mensagens e linhas do WhatsApp",
  pageNameWords: "Contador de palavras e vocabulário do WhatsApp",
  pageNameHeatmap: "Horários de pico e mapa de calor 24h do WhatsApp",
  brandonPromo: {
    navLabel: "Código promocional What Brandon Thinks",
    seoTitle:
      "Código promocional What Brandon Thinks {year}: o que realmente funciona – WhatsAnalyze",
    seoDescription:
      "Procurando um código promocional What Brandon Thinks? Não encontramos nenhum código público válido. Eis o que realmente poupa: uma análise de chat com IA gratuita, e o Pro por {intro} no primeiro mês em vez de {price}.",
    heroTitle:
      "Procurando um código promocional What Brandon Thinks? Eis uma oferta melhor.",
    heroSubtitle:
      "Não encontramos um código público do What Brandon Thinks que funcione, e os dos sites de cupons não são verificados. O WhatsAnalyze lê o seu chat com IA de graça, e o Pro custa só {intro} no primeiro mês.",
    heroCta: "Ou experimente primeiro a análise de IA gratuita",
    heroNote:
      "Sem código · Sem conta · No modo gratuito, o seu chat nunca sai do seu aparelho",
    dealLabel: "Não precisa de código",
    dealTitle: "Primeiro mês do WhatsAnalyze Pro",
    dealOff: "−{percent}%",
    dealTerms:
      "Depois {price}/mês, cancele quando quiser. Aplicado automaticamente no pagamento.",
    dealButton: "Pro por {intro}",
    dealPdf:
      "Só quer o PDF? O PDF completo do chat custa {pdf} em vez de {pdfList}, uma única vez.",
    optionsEyebrow: "As suas opções",
    optionsTitle: "Formas de pagar menos, ou nada",
    optionsText:
      "Não precisa de código secreto. Estas são as formas que conseguimos confirmar, da mais barata à mais cara.",
    option1Title: "Análise de IA gratuita no WhatsAnalyze",
    option1Text:
      "O clima do seu chat, quem se esforça, os seus temas recorrentes. Funciona no seu navegador: grátis, sem conta, sem limite de chats.",
    option2Title: "Pro por {intro} no primeiro mês",
    option2Text:
      "A análise de IA na nuvem mais profunda e exportações em PDF ilimitadas, com {percent}% de desconto no primeiro mês. Nada para copiar ou digitar.",
    option2Link: "Ver o Pro",
    option1Link: "Experimente grátis",
    option3Title: "A prévia gratuita do What Brandon Thinks",
    option3Text:
      "O site dele mostra parte do seu relatório antes de pagar. Não precisa de código para isso.",
    option4Title: "O programa de indicação do What Brandon Thinks",
    option4Text:
      "Segundo as perguntas frequentes dele, você ganha um relatório grátis por cada amigo que desbloquear o seu.",
    uploadTitle: "Comece com a análise gratuita",
    faqTitle: "Perguntas sobre códigos promocionais",
    faq1Q: "Existe um código promocional What Brandon Thinks?",
    faq1A:
      "Não encontramos nenhum código público que funcione. Não há nenhum no próprio site, e os códigos listados em sites de cupons não são verificados. As formas de pagar menos que conseguimos confirmar são a prévia gratuita e o programa de indicação dele, ou uma alternativa gratuita como o WhatsAnalyze.",
    faq2Q: "Preciso de um código para o desconto do WhatsAnalyze?",
    faq2A:
      "Não. O primeiro mês do Pro custa {intro} em vez de {price}, e o pagamento aplica isso automaticamente. Nada para copiar ou digitar.",
    faq3Q: "O que acontece depois do primeiro mês?",
    faq3A:
      "O Pro é renovado por {price}/mês. Você pode cancelar a qualquer momento antes da renovação.",
    faq4Q: "O WhatsAnalyze é gratuito sem o Pro?",
    faq4A:
      "Sim. As estatísticas do chat e a análise de IA no aparelho são gratuitas, sem conta e sem limite de quantos chats você analisa. O Pro acrescenta a IA na nuvem mais profunda e exportações em PDF ilimitadas.",
    compareLink: "Compare o WhatsAnalyze e o What Brandon Thinks lado a lado",
    ctaTitle: "Esqueça a caça ao código: Pro por {intro}",
    ctaNote: "Não precisa de código · Cancele quando quiser",
  },
  analyzeYourChatLong:
    "Analise o seu chat, descubra fatos desconhecidos e surpreenda os seus amigos com curiosidades sobre um ano inteiro de conversa.",
  analyzeYourChatTitle: "Exemplo de chat - Agora também com chats de grupo",
  rating: "A avaliação é obrigatória",
  email: "O e-mail tem de ser válido",
  name: "O nome é obrigatório",
  messageReceived: "Recebemos a sua mensagem!",
  cardText:
    "Tem algum feedback para nós? Algo não funcionou? Tem sugestões de melhoria? Conte para nós!",
  writeUs: "Escreva-nos!",
  // The chat viewer (pages/tools/chat-viewer.vue)
  toolsChatViewer: {
    seoTitle: "Leitor de conversa do WhatsApp: abrir, ler e pesquisar",
    seoDescription:
      "Abra uma conversa exportada do WhatsApp (.txt ou .zip) e leia como no app. Pesquise em todas as mensagens e filtre por pessoa ou data. Grátis, no seu aparelho.",
    heroTitle: "Abra e leia uma conversa exportada do WhatsApp",
    heroSubtitle:
      "Solte o .txt ou o .zip. Leia como no app, pesquise e vá para qualquer dia.",
    chatLabel: "Mensagens desta conversa",
    search: "Pesquisar nesta conversa",
    clearSearch: "Limpar pesquisa",
    searching: "Pesquisando…",
    hits: "{current} de {total}",
    noHits: "Nenhum resultado",
    next: "Próximo resultado",
    previous: "Resultado anterior",
    showList: "Ver lista",
    hideList: "Ocultar lista",
    results: "Resultados da pesquisa",
    filter: "Filtrar",
    person: "Pessoa",
    everyone: "Todos",
    from: "De",
    to: "Até",
    media: "Fotos e vídeos",
    links: "Links",
    voice: "Mensagens de voz",
    documents: "Documentos",
    show: "Ver mensagens",
    clearFilters: "Limpar filtros",
    jump: "Ir para uma data",
    count: "{count} mensagens",
    countFiltered: "{count} de {total} mensagens",
    wholeChat: "A conversa inteira em",
    pdf: "PDF",
    court: "Para a justiça",
    nothing: "Nenhuma mensagem com “{query}”",
    nothingFiltered: "Nenhuma mensagem corresponde a estes filtros",
    filtersOn: "A pesquisa só incluiu as mensagens filtradas.",
    voiceNotSearched:
      "1 mensagem de voz ficou fora da pesquisa: ela só encontra texto. | {n} mensagens de voz ficaram fora da pesquisa: ela só encontra texto.",
    featuresTitle: "O que você pode fazer",
    feature1Title: "Ler como no app",
    feature1Text:
      "As mensagens em balões, com o dia acima. Fotos e mensagens de voz também aparecem, se você exportou a conversa com mídia.",
    feature2Title: "Encontrar aquela mensagem",
    feature2Text:
      "Cada resultado fica marcado e aparece numa lista com autor e data. Toque para ir até ele.",
    feature3Title: "Refinar",
    feature3Text:
      "Mostre uma pessoa, um período ou só fotos, links, mensagens de voz ou documentos.",
    faqTitle: "Perguntas sobre abrir uma conversa",
    faq1Q: "Como abro o arquivo .txt de uma conversa do WhatsApp?",
    faq1A:
      "Escolha acima o arquivo .txt, ou o .zip como o WhatsApp salvou. Não é preciso descompactar.",
    faq2Q: "Posso ver as fotos e as mensagens de voz?",
    faq2A:
      "Sim, se você exportou a conversa com mídia. Nesse caso, escolha o .zip: ele contém as fotos e as mensagens de voz. Uma exportação sem mídia só tem o texto.",
    faq3Q: "Minha conversa é enviada para algum lugar?",
    faq3A:
      "Não. O arquivo é lido no seu navegador. A conversa fica salva só neste aparelho, para você abrir de novo, e você pode apagá-la quando quiser.",
    faq4Q: "Só abre conversas do WhatsApp?",
    faq4A:
      "Não. Também abre exportações do Signal, Telegram, Messenger, Instagram, LINE e KakaoTalk.",
    guideLink: "Como exportar uma conversa do WhatsApp",
    ctaTitle: "Encontre a mensagem que você procura",
    ctaButton: "Abrir minha conversa",
    ctaNote: "100% privado · Zero upload para servidor · Sem cadastro",
    disclaimer:
      "O WhatsAnalyze é um projeto de código aberto independente e não tem vínculo com o WhatsApp ou a Meta.",
  },
  // "Question first" (utils/questionFirst.js), a preview behind a switch
  questionFirst: {
    heading: "Quer entender melhor alguém?",
    whoTitle: "Com quem é esta conversa?",
    whoText: "Depois escolha o que quer saber.",
    who_crush: "A pessoa de quem gosto",
    who_partner: "O meu relacionamento",
    who_ex: "Meu ex-relacionamento",
    who_friend: "Uma amizade",
    who_family: "Família",
    who_other: "Outra pessoa",
    who_group: "Uma conversa de grupo",
    whatTitle: "O que quer saber?",
    whatText: "Escolha até {n}.",
    proAll: "Com o Pro, recebe todas as respostas na hora.",
    youWant: "Quer saber:",
    fileRead:
      "O seu arquivo é lido neste dispositivo. Só é enviado texto da conversa se perguntar à IA.",
    asking:
      "Ao perguntar, é enviado texto da conversa para a IA (Anthropic ou OpenAI).",
    amount:
      "Numa conversa curta é o texto todo; numa mais longa, são trechos de toda a conversa.",
    replaced:
      "Antes disso, o seu dispositivo substitui os nomes de quem escreve na conversa, números de telefone, e-mails e links. Outros nomes nas mensagens permanecem.",
    stored: "Não guardamos a sua conversa e o fornecedor não treina com ela.",
    saved:
      "A sua conversa é guardada apenas neste dispositivo, para poder voltar a ela, e nunca nos nossos servidores. Um link de compartilhamento guarda uma cópia encriptada dos resultados, nunca a conversa em si. Pode remover as conversas guardadas a qualquer momento.",
    howTitle: "O que a IA pode ler",
    cloudCon:
      "O texto da sua conversa sai do seu dispositivo: o nosso fornecedor de IA (Anthropic ou OpenAI) processa-o",
    choose:
      "A IA na nuvem funciona em qualquer celular e dá as respostas mais profundas.",
    choosePrivate:
      "Prefere que nada saia do seu dispositivo? Use o modo privado abaixo.",
    free_pro:
      "Já usou as suas {n} respostas grátis; para a próxima, precisa do Pro.",
    free_tomorrow: "A sua próxima resposta grátis é amanhã.",
    free_tomorrowLast: "A sua última resposta grátis é amanhã.",
    free_first:
      "Hoje uma resposta é grátis, a próxima amanhã e a última depois de amanhã.",
    free_second: "Hoje uma resposta é grátis, e amanhã mais uma.",
    free_last: "Hoje uma resposta é grátis, a sua última.",
    uses: "Ao perguntar, usa a resposta grátis de hoje. A próxima é amanhã.",
    usesLast:
      "Ao perguntar, usa a sua última resposta grátis. Depois precisa do Pro.",
    nowWithPro: "Com o Pro, pode perguntar agora.",
    alsoList: "Também na sua lista",
    messagesTitle: "As suas mensagens ao longo do tempo",
    messagesNote: "Mensagens por dia, contadas no seu dispositivo.",
    startsTitle: "Quem escreve primeiro",
    startsNote:
      "Conversas que cada pessoa começou, após pelo menos 6 horas de silêncio. Contadas no seu dispositivo. O primeiro e o último ponto podem abranger menos tempo do que os outros.",
    startsLine: "{name} começou {n} de {all} conversas.",
    repliesTitle: "A rapidez com que cada pessoa responde",
    repliesNote:
      "Tempo de resposta habitual, até 24 horas. Calculado no seu dispositivo.",
    repliesLine: "{name}: normalmente {time}",
    needsOwnChat:
      "Esta pergunta precisa da sua própria conversa: as respostas do exemplo foram escritas com antecedência.",
    chartOnly:
      "Isto, por si só, não responde à sua pergunta. A IA também lê as próprias mensagens.",
    aiReads: "Para responder, a IA lê as próprias mensagens.",
    seeMine: "Ver a minha resposta",
    getMine: "Obter a minha resposta",
    getFree: "Obter a resposta grátis de hoje",
    getPro: "Obter a minha resposta agora com o Pro",
    needsYours: "Precisa da sua conversa",
    freeToday: "Grátis hoje",
    freeTomorrow: "Grátis amanhã",
    withPro: "Com o Pro",
    askThis: "Fazer esta pergunta agora",
    notNow: "Agora não",
    sampleCan: "O exemplo pode responder",
    seeAnswer: "Ver resposta",
    yourQuestions: "As suas perguntas",
    answered: "✓ Respondida",
    open: "Em aberto",
    androidShare:
      "<span>Na vista de compartilhamento, salve o arquivo, por exemplo no <b>Google Drive</b>, ou envie para você mesmo por <b>e-mail</b>.</span>",
    androidInstall:
      "Opcional: adicione o WhatsAnalyze à tela inicial pelo menu do Chrome e, da próxima vez, compartilhe a conversa diretamente com ele.",
    q1: "Qual das minhas mensagens deixou a outra pessoa mais feliz?",
    q1_name: "Qual das minhas mensagens deixou {name} mais feliz?",
    q2: "A outra pessoa gosta de mim?",
    q2_name: "{name} gosta de mim?",
    q4: "A outra pessoa está perdendo o interesse?",
    q4_name: "{name} está perdendo o interesse?",
    q6: "Como posso surpreender a outra pessoa?",
    q6_name: "Como posso surpreender {name}?",
    q7: "Como podemos conversar melhor?",
    q7_name: "Como {name} e eu podemos conversar melhor?",
    q8: "Por que discutimos sempre, e como paramos?",
    q8_name: "Por que {name} e eu discutimos sempre, e como paramos?",
    q11: "O que posso aprender com isto e fazer diferente?",
    q12: "Como reconquisto a outra pessoa?",
    q12_name: "Como reconquisto {name}?",
    q13: "Devo escrever de novo para a outra pessoa?",
    q13_name: "Devo escrever de novo para {name}?",
    q14: "Quando começou a dar errado?",
    q15: "O que torna a nossa amizade especial?",
    q15_name: "O que torna a minha amizade com {name} especial?",
    q16: "Esta amizade é unilateral?",
    q16_name: "A minha amizade com {name} é unilateral?",
    q17: "A outra pessoa está irritada comigo?",
    q17_name: "Estou irritando {name}?",
    q18: "Como posso me aproximar mais da outra pessoa?",
    q18_name: "Como posso me aproximar mais de {name}?",
    q19: "Onde nos entendemos mal?",
    q19_name: "Onde {name} e eu nos entendemos mal?",
    q21: "O que a outra pessoa realmente pensa de mim?",
    q21_name: "O que {name} realmente pensa de mim?",
    q22: "Há algo com que me deva preocupar?",
    q23: "Qual seria um bom presente para a outra pessoa?",
    q23_name: "Qual seria um bom presente para {name}?",
    q25: "Como posso me comunicar melhor?",
    q31: "Quem mantém o grupo vivo?",
    q32: "Qual é o meu papel no grupo?",
    q33: "Quem se dá melhor aqui?",
    q34: "O grupo está a apagar-se aos poucos?",
    otherLabel: "Quem é? (opcional)",
    nothing: "Nada em particular",
    peopleTitle: "Quem escreve quanto",
    peopleNote: "Mensagens por pessoa, contadas no seu dispositivo.",
  },
};
