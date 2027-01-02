export default {
  // The document title is the one piece of every page that was never
  // localised: /de/ and /fr/ shipped English titles into Google's index.
  seo: {
    aboutDescription:
      "Quién hace WhatsAnalyze: un grupo de amigos de la universidad que creó un analizador de chats que lee tu chat en tu dispositivo.",
    homeTitle: "WhatsAnalyze - El analizador de chats de WhatsApp",
    homeDescription:
      "El analizador de WhatsApp más popular. Descubre las estadísticas de tus chats y exporta tu conversación en PDF sin subir tus datos.",
    exportGuideTitle: "Exportar chat de WhatsApp: iPhone, Android, Web y PDF",
    exportGuideDescription:
      "Exporta un chat de WhatsApp en iPhone, Android, WhatsApp Web, Windows o Mac: qué hace «Exportar chat», si la otra persona se entera y qué hacer si no aparece.",
    pdfGuideTitle: "Exportar chat de WhatsApp a PDF: guardar e imprimir",
    pdfGuideDescription:
      "Convierte un chat de WhatsApp exportado en un PDF con todos los mensajes, las fotos y estadísticas. Se crea en tu navegador, sin subir nada. Vista previa gratis.",
    signalTitle: "WhatsAnalyze - Cómo pasar de WhatsApp a Signal",
    signalDescription:
      "Pasa de WhatsApp a Signal, transfiere chats de grupo y crea copias de seguridad.",
    signalGuideTitle: "Cómo exportar un chat de Signal en iPhone o Android",
    signalGuideDescription:
      "Exporta tus chats de Signal con o sin archivos multimedia y abre el archivo para ver estadísticas, usar la IA o crear un PDF.",
    signalAnalyzerTitle:
      "Analizador de chats de Signal – Estadísticas, IA y PDF – WhatsAnalyze",
    signalAnalyzerDescription:
      "Abre tu exportación de Signal. Consulta la actividad, las palabras y los emojis, haz una pregunta a la IA o crea un PDF.",
  },
  signalPages: {
    navAnalyzer: "Analizador de chats de Signal",
    dropTitle: "Arrastra tu exportación de Signal aquí",
    checkedNote: "Pasos actualizados el {date}",
    nextText:
      "Signal exporta todos los chats disponibles. Abre el archivo en el navegador y elige uno. Guarda el main.jsonl o el ZIP original en privado: elegir un chat no elimina los demás.",
    ctaNote: "Se lee en tu navegador · ZIP o main.jsonl · Estadísticas gratis",
    nextTitle: "Después elige lo que quieres ver",
  },
  exportGuidePage: {
    compareEyebrow: "Otras herramientas",
    compareTitle: "WhatsAnalyze comparado con otras herramientas",
    compareText:
      "Después de exportar, mucha gente mira también estas herramientas. Qué lee cada una, si tu chat se queda en tu dispositivo, qué obtienes y cuánto cuesta.",
    compareBrandonLink: "WhatsAnalyze y What Brandon Thinks en detalle",
    compareSourceLead:
      "De las propias páginas de cada herramienta, leídas el {date}:",
    compare: {
      reads: {
        label: "Lee",
        us: "La exportación del propio WhatsApp (.zip o .txt)",
        exporter:
          "Sobre todo la base de datos de WhatsApp de tu móvil (Android, con su clave) o una copia del iPhone hecha en un ordenador",
        chatgpt: "Una exportación que subes",
        brandon: "Una exportación o una grabación de pantalla que subes",
        chatstats: "Una exportación que subes",
      },
      local: {
        label: "El chat se queda en tu dispositivo",
        us: "Sí. Solo la IA en la nube, si la eliges, recibe fragmentos anonimizados, que procesa Anthropic u OpenAI",
        exporter: "Sí: lo ejecutas en tu propio ordenador",
        chatgpt:
          "No: se sube a OpenAI. En Free, Plus y Pro puede usarse para entrenar modelos si no lo desactivas",
        brandon:
          "No: se sube a sus servidores y se borra en 7 días tras tu último informe",
        chatstats:
          "No: se sube a sus servidores. Resúmenes con IA de Claude, GPT o Grok",
      },
      gets: {
        label: "Qué obtienes",
        us: "Estadísticas, respuestas de IA sobre el chat, el chat en PDF, un PDF de prueba judicial",
        exporter: "Tu historial de chat en HTML, JSON o texto",
        chatgpt: "Respuestas a lo que preguntes sobre el chat",
        brandon: "Un informe con la opinión de una IA sobre tu chat",
        chatstats: "Estadísticas, mapas de actividad y resúmenes con IA",
      },
      price: {
        label: "Precio",
        us: "Estadísticas e IA en el dispositivo gratis. PDF {pdfPrice} en un pago, Pro {proPrice} al mes",
        exporter: "Gratis y de código abierto (licencia MIT)",
        chatgpt: "Plan Free: 3 archivos subidos al día",
        brandon:
          "Sin precio único: depende de tu país y tu chat, se muestra antes de pagar",
        chatstats: "Gratis: 3 chats subidos. Planes de pago desde 5 $ al mes",
      },
    },
    heroCta: "¿Ya lo exportaste? Abre tu chat",
    checkedNote:
      "Pasos comprobados con el Servicio de ayuda de WhatsApp el {date}",
    phoneTitle: "Paso a paso en iPhone y Android",
    explainerCta: "¿Tienes el archivo? Ábrelo aquí",
    computerLink: "¿En el ordenador? Pasos para WhatsApp Web, Windows y Mac",
    nextEyebrow: "Siguiente paso",
    nextTitle: "Abre tu exportación aquí mismo",
    nextText:
      "Suelta aquí el archivo .zip o .txt. Se lee en tu navegador y se queda en tu dispositivo, salvo que preguntes a la IA en la nube o compartas el chat. Luego elige qué quieres ver.",
    cardOpen: "Abrir",
    cardContinue: "Seguir con este chat",
    cardStatsTitle: "Estadísticas del chat",
    cardStatsText:
      "Quién escribe más, a qué horas, las palabras y emojis más usados. Gratis.",
    cardAiTitle: "Análisis del chat con IA",
    cardAiText:
      "La IA responde a tu pregunta sobre el chat: quién se esfuerza más, el ambiente, los temas recurrentes. En tu dispositivo o anonimizado en la nube.",
    cardPdfTitle: "Chat en PDF",
    cardPdfText:
      "Toda la conversación en un PDF para imprimir, con fotos si las exportaste. Vista previa gratis, PDF completo por {price} en un único pago.",
    cardCourtTitle: "PDF de prueba judicial",
    cardCourtText:
      "Líneas numeradas, marcas de tiempo exactas y huella SHA-256, para abogados y juzgados.",
    ctaTitle: "¿Ya tienes tu exportación? Ábrela aquí",
    ctaButton: "Abrir mi archivo de chat",
    ctaNote: "Se lee en tu navegador · .zip o .txt · Estadísticas gratis",
  },
  pdfPage: {
    navLabel: "Chat de WhatsApp a PDF",
    heroTitle: "Exportar un chat de WhatsApp a PDF",
    heroSubtitle: "Se ve como tu chat en el móvil, pero en PDF.",
    heroCta: "Crear mi PDF",
    heroNote:
      "Vista previa gratis · PDF completo por {price}, pago único · Sin cuenta",
    exampleAlt:
      "Páginas de un PDF creado a partir de un chat de WhatsApp de ejemplo",
    uploadTitle: "Suelta tu exportación y obtén el PDF",
    uploadText:
      "Abre una exportación de WhatsApp, Signal, Telegram, Facebook Messenger, Instagram, LINE o KakaoTalk. El PDF se crea en tu navegador.",
    guideLink:
      "¿Aún no tienes la exportación? Cómo exportar un chat de WhatsApp",
    contentsEyebrow: "Qué incluye",
    contentsTitle: "Tu chat, tal como lo conoces",
    card1Title: "Toda la conversación",
    card1Text:
      "Cada mensaje con su remitente, fecha y hora, en orden, y las fotos al lado si exportaste con archivos multimedia.",
    card2Title: "Como en tu móvil",
    card2Text:
      "Elige iPhone o Android, claro u oscuro. Las burbujas, los separadores de día y las horas se ven como siempre.",
    card3Title: "Pensado para papel",
    card3Text:
      "Un estilo que ahorra tinta para imprimir, números de página en cada hoja y un botón Imprimir que envía el chat directamente a tu impresora.",
    stepsTitle: "En tres pasos",
    step1Title: "Exporta el chat",
    step1Text:
      "En WhatsApp, abre el chat y elige «Exportar chat». Incluye los archivos multimedia si quieres que el PDF muestre las fotos.",
    step2Title: "Suéltalo aquí",
    step2Text: "El .zip o el .txt se abre en tu navegador y no se sube nada.",
    step3Title: "Descarga el PDF",
    step3Text:
      "La vista previa con los 100 primeros mensajes es gratis. El chat completo cuesta {price}, en un único pago.",
    courtEyebrow: "Para abogados y juzgados",
    courtTitle: "¿Necesitas el chat como prueba?",
    courtText:
      "El PDF de prueba judicial es una transcripción sobria en blanco y negro: líneas numeradas, marcas de tiempo exactas, una huella SHA-256 de tu exportación y un índice de anexos.",
    courtButton: "PDF de prueba judicial",
    faqTitle: "Preguntas sobre el PDF",
    faq1Q: "¿Puede WhatsApp exportar un chat en PDF?",
    faq1A:
      "No. WhatsApp exporta un chat como archivo .zip o .txt. WhatsAnalyze lo convierte en PDF, en tu navegador.",
    faq2Q: "¿Es gratis?",
    faq2A:
      "La vista previa con los 100 primeros mensajes es gratis. El PDF completo de todo el chat cuesta {price} en un único pago, y con Pro descargas todos los que quieras.",
    faq3Q: "¿Se sube mi chat a algún sitio?",
    faq3A:
      "No. El archivo se lee y el PDF se crea en tu navegador. El pago del PDF completo se hace con Stripe, y tu chat no forma parte de él.",
    faq4Q: "¿Incluye las fotos?",
    faq4A:
      "Sí, si exportas el chat con archivos multimedia: las fotos aparecen en el PDF junto a sus mensajes. Sin ellos obtienes un PDF del texto.",
    faq5Q: "¿Funciona con chats de grupo y en iPhone?",
    faq5A:
      "Sí. Cualquier chat individual o de grupo, exportado desde iPhone, Android, WhatsApp Web, Windows o Mac.",
    faq6Q: "¿Cómo imprimo un chat de WhatsApp?",
    faq6A:
      "Exporta el chat, abre el archivo aquí y elige Imprimir: tu impresora recibe las mismas páginas que el PDF. Los primeros 100 mensajes se imprimen gratis, y el estilo que ahorra tinta está pensado para papel.",
    faq7Q: "¿Cómo guardo un chat de WhatsApp en PDF en el móvil?",
    faq7A:
      "En WhatsApp, abre el chat, elige Exportar chat y guarda el archivo en el móvil. Después abre esta página en el navegador del móvil, elige el archivo y guarda el PDF. No necesitas ninguna aplicación.",
    ctaTitle: "Tu chat, en PDF",
    ctaButton: "Crear mi PDF",
    ctaNote: "Vista previa gratis · Se crea en tu navegador",
    analysisLink:
      "¿También quieres gráficos y estadísticas? Obtén el PDF del análisis",
  },
  pdfTool: {
    styleTitle: "Estilo",
    style: {
      iphone_light: "iPhone claro",
      iphone_dark: "iPhone oscuro",
      android_light: "Android claro",
      android_dark: "Android oscuro",
      ink: "Ahorro de tinta",
      custom: "Personalizado",
      romance: "Romántico",
      vintage: "Vintage",
      midnight: "Medianoche",
      pastel: "Pastel",
      contrast: "Alto contraste",
    },
    adjustTitle: "Ajustes",
    pointOfView: "Punto de vista",
    pointOfViewHint:
      "En el móvil de quién se ve el chat: sus mensajes van a la derecha.",
    textSize: "Tamaño del texto",
    size: {
      s: "S",
      m: "M",
      l: "L",
    },
    showTimes: "Mostrar horas",
    showMedia: "Mostrar fotos",
    showNames: "Nombres sobre los mensajes (chats de grupo)",
    printPreparing: "Preparando…",
    printOpen: "Abrir PDF para imprimir",
    print: "Imprimir",
    printHint:
      "Imprime la vista previa gratuita (primeros 100 mensajes), igual que en el PDF.",
    printHintFull: "Imprime todo el chat, igual que en el PDF.",
    previewRange: "Mensajes {start}–{end} de {total}",
    previewMedia: "Primera foto o nota de voz",
    previewPrevious: "Anterior",
    previewNext: "Siguiente",
    subtitle: "{count} mensajes · {from} – {to}",
    previewNotice:
      "Vista previa: {shown} de {total} mensajes. El PDF completo los incluye todos.",
    mediaNotLoaded:
      "Las fotos no se muestran: este chat se restauró sin sus archivos. Vuelve a soltar la exportación para incluirlas.",
    // An importer's placeholders for media it can't carry (LINE, KakaoTalk).
    media: {
      photo: "Foto omitida",
      video: "Video omitido",
      voice: "Mensaje de voz omitido",
      sticker: "Sticker omitido",
      gif: "GIF omitido",
      file: "Archivo omitido",
      contact: "Contacto omitido",
      deleted: "Se eliminó este mensaje",
    },
    cover: {
      eyebrow: "Chat de {app}",
      messages: "mensajes",
      days: "días",
      people: "personas",
      badge: "Vista previa gratuita · primeros {count} mensajes",
      footer:
        "Creado en tu navegador con WhatsAnalyze. Tu chat no se subió para hacerlo.",
    },
    outro: {
      title: "Esa fue la vista previa",
      missingLabel: "mensajes más no están en esta vista previa",
      progress: "{shown} de {total} mensajes mostrados",
      ctaTitle: "Consigue todo el chat en PDF",
      ctaText:
        "Cada mensaje y cada foto, en el estilo que elegiste. {price} una vez, sin cuenta ni suscripción.",
      moreTitle: "Más de WhatsAnalyze",
      analysisTitle: "Análisis del chat",
      analysisText:
        "Quién escribe más, cuándo habláis, vuestros emojis y palabras favoritas, en gráficos.",
      aiTitle: "Análisis del chat con IA",
      aiText:
        "Pregunta qué dice tu chat de la relación y recibe respuestas sinceras.",
      courtTitle: "PDF de prueba judicial",
      courtText:
        "Una transcripción numerada con horas exactas y huellas SHA-256, para abogados y tribunales.",
      wrappedTitle: "WhatsApp Wrapped",
      wrappedText:
        "Tu año en el chat como una historia para compartir con quienes estuvieron en él.",
      privacy:
        "Este PDF se creó en tu navegador. Tu chat no se subió para hacerlo.",
    },
    design: {
      pro: "Pro",
      proNote:
        "Los diseños Pro se ven aquí para que los pruebes. Tu PDF los incluye cuando tienes el PDF completo.",
      colorsTitle: "Tus colores",
      color: {
        page: "Fondo",
        bubbleIn: "Sus mensajes",
        bubbleOut: "Tus mensajes",
        accent: "Acento",
      },
      backgroundTitle: "Fondo",
      pattern: {
        none: "Ninguno",
        dots: "Puntos",
        hearts: "Corazones",
        stars: "Estrellas",
        grid: "Cuadrícula",
        waves: "Ondas",
        confetti: "Confeti",
        photo: "Tu foto",
      },
      choosePhoto: "Elegir una foto",
      dim: "Aclarar la foto",
      coverTitle: "Portada",
      backgroundPeek: "Corazones, estrellas, ondas… o tu propia foto",
      avatarsPeek: "Sus fotos en lugar de iniciales",
      coverPeek: "Título, dedicatoria, color y foto",
      coverHeading: "Título",
      coverDedication: "Dedicatoria",
      coverDedicationPlaceholder: "Por nuestro 5.º aniversario",
      coverColor: "Color de la portada",
      coverColorReset: "Usar el color del estilo",
      coverPhoto: "Foto de portada",
      coverPhotoUpload: "Subir una foto",
      coverFaces: "Círculos de perfil",
      coverFacesHint: "Iniciales o las fotos de perfil que elijas",
      coverFacesChoose: "Elegir fotos de perfil →",
      removePhoto: "Quitar la foto",
      coverPreviewLabel: "Portada",
      fontTitle: "Fuente",
      avatarsTitle: "Fotos de perfil",
      avatarsHint:
        "Aparecen en los círculos de arriba del chat en lugar de las iniciales.",
      avatarChoose: "Elegir",
      avatarUpload: "Elegir una foto de perfil para {name}",
      avatarRemove: "Quitar la foto de perfil de {name}",
      bookCompact: "Compacto",
      bookCompactHint:
        "Los meses con pocos mensajes siguen en la misma página.",
      proDownloadNote:
        "Tu diseño usa opciones Pro. La vista previa gratuita se imprime con el aspecto estándar; el PDF completo lleva tu diseño.",
      fontsHidden:
        "Las fuentes a las que les faltan letras de este chat están ocultas, para que nada se imprima con huecos.",
      font: {
        default: "Estándar",
        serif: "Libro",
        rounded: "Redondeada",
        typewriter: "Máquina de escribir",
      },
      book: "Diseño de libro",
      bookHint: "Un capítulo por mes, con el mes en cada página.",
    },
    hideSystem:
      "Ocultar avisos de WhatsApp (uniones, llamadas perdidas, cifrado)",
    analysisPages: "Páginas de análisis: gráficos y datos curiosos",
    analysis: {
      title: "Vuestro chat en cifras",
      perDay: "mensajes al día",
      busiestDay: "día más activo",
      busiestHour: "hora más activa",
      perPerson: "Mensajes por persona",
      timeline: "Mensajes a lo largo del tiempo",
      timeOfDay: "Mensajes por hora del día",
      weekdays: "Mensajes por día de la semana",
      funFacts: "Datos curiosos",
      words: "palabras",
      wordsPerMessage: "palabras por mensaje",
      uniqueWords: "palabras distintas",
      longestMessage: "caracteres en el mensaje más largo",
      others: "Otros",
    },
    paper: "Papel",
    paperSize: {
      a4: "A4",
      letter: "Carta",
      a5: "A5",
    },
    dateRange: "Solo estos días",
    dateFrom: "Desde",
    dateTo: "Hasta",
    dateReset: "Todos los días",
    dateLastMonth: "Último mes",
    dateLast3Months: "Últimos 3 meses",
    dateLastYear: "Último año",
    resetDesign: "Restablecer todos los ajustes",
    tabs: {
      look: "Aspecto",
      design: "Diseño",
      content: "Contenido",
    },
    layoutTitle: "Texto y papel",
    empty:
      "No hay mensajes en estos días. Elige otros días, o todos, para ver el chat.",
    tabsLabel: "Ajustes",
    previewTabsLabel: "Vista previa",
    previewRegion: "Vista previa del chat",
  },
  subscribePage: {
    title: "Descubre todo lo que la IA encontró en tu chat",
    subtitle:
      "Pro abre la lectura completa de la IA de cada chat: cada persona, cada patrón, cada momento. Con el coach de IA y PDF completos ilimitados.",
    activeTitle: "Tu suscripción está activa",
    activeSubtext:
      "Tienes acceso completo a todas las funciones y descargas de PDF ilimitadas.",
    subscriptionIdLabel: "ID de suscripción",
    emailLabel: "Correo vinculado",
    validUntilLabel: "Válida hasta",
    openAnalyzer: "Abrir el analizador de chats",
    continueBack: "Volver a donde estabas",
    returning: "Todo listo: te llevamos de vuelta…",
    returningToPdf: "Todo listo: te llevamos de vuelta para crear tu PDF…",
    openWrapped: "Abrir WhatsApp Wrapped",
    managePortal: "Gestionar suscripción",
    openingPortal: "Abriendo…",
    logout: "Cerrar sesión",
    logoutConfirm: "¿Seguro que quieres cerrar sesión?",
    activating:
      "Pago recibido: estamos activando tu suscripción. Tarda unos segundos.",
    linkErrorHint:
      "Renueva abajo o verifica de nuevo con el correo y el ID de suscripción de tu recibo.",
    planTier: "Acceso Pro",
    firstMonth: "primer mes",
    followOn: "luego {price} / mes",
    billing: "Facturación",
    monthly: "Mensual",
    yearly: "Anual",
    yearlySave: "ahorra hasta un {percent} %",
    perYear: "por un año",
    yearlyNote:
      "{month} al mes, un {percent} % menos que pagando cada mes. Después del año, {price} al mes hasta que canceles.",
    planLabel: "Plan",
    ultraTitle: "Nuestra IA más potente",
    ultraText:
      "Todo lo de Pro, con {n} análisis de IA y respuestas del coach al día. Tus primeros {strong} análisis de cada día los escribe nuestro modelo de IA más potente.",
    ultraCta: "Obtener Ultra",
    upgradeTitle: "Prueba Ultra por {price} el primer mes",
    upgradeText:
      "Son {off} de descuento para suscriptores Pro, luego {price} / mes. Tu Pro termina con el mes ya pagado y no se renueva.",
    fromAiTitle: "Tu lectura te está esperando",
    fromAiText:
      "Suscríbete y vuelves directamente a ella, y el informe completo se crea al momento.",
    fromPdfTitle: "Tu PDF te está esperando",
    fromPdfText:
      "Suscríbete y vuelves directamente a tu chat, y su PDF completo se crea al momento.",
    aiReadingTitle: "La lectura completa de la IA",
    aiReadingText:
      "El perfil de cada persona y todos los patrones, temas y momentos que la vista previa gratuita se guarda. Para cada chat que traigas.",
    aiCoachTitle: "El coach de IA",
    aiCoachText:
      "Haz preguntas sobre tu chat y recibe ayuda con qué responder. Lecturas y respuestas del coach en total: hasta {n} al día.",
    pdfTitle: "PDF completos del chat ilimitados",
    pdfText:
      "Historiales completos con cada mensaje, su fecha y su hora, para guardar o imprimir. Todos los que necesites.",
    wrappedTitle: "La experiencia completa de WhatsApp Wrapped",
    wrappedText:
      "Desbloquea todas las diapositivas, el análisis emocional, las frases top y las historias para compartir.",
    wrappedAiTitle: "{cards} tarjetas de IA para tu Wrapped",
    wrappedAiText:
      "Qué emoji eres, vuestro mensaje del año, vuestro año como película: escrito por la IA a partir de vuestro chat, para cada Wrapped que hagas.",
    privacyTitle: "Privado desde el diseño",
    privacyText:
      "Tu chat se lee en tu navegador. Para la IA, los nombres de los participantes del chat, teléfonos, correos y enlaces se sustituyen antes de enviar nada. Otros nombres en los mensajes se mantienen. No guardamos tu chat y el proveedor de IA no lo usa para entrenar.",
    compareTitle: "Vista previa gratuita o Pro",
    compareFree: "Vista previa",
    comparePro: "Pro",
    compareChartsFree: "Gráficos",
    compareTitlesFree: "Títulos",
    compare_people: "Quién es quién",
    compare_dynamics: "Cómo os relacionáis",
    compare_topics: "De qué habláis",
    compare_highlights: "Momentos memorables",
    compare_coach: "Coach de IA",
    compare_pdf: "PDF completo del chat",
    compareAll: "Todo",
    compareCoachFree: "Unas pocas respuestas al día",
    compareCoachPro: "Hasta {n} al día",
    comparePdfFree: "{price} cada uno",
    comparePdfPro: "Ilimitados",
    redirecting: "Redirigiendo a Stripe…",
    secureTag:
      "🔒 Pago cifrado de 256 bits con Stripe. Cancela cuando quieras.",
    restoreTitle: "Restaura o verifica tu acceso",
    restoreText:
      "¿Ya tienes suscripción? Introduce tu correo y tu ID de suscripción (del correo del recibo) para activarla en este dispositivo. Las suscripciones anteriores al cambio a Stripe siguen funcionando: usa el ID de PayPal que empieza por I-.",
    emailFieldLabel: "Correo electrónico",
    verifying: "Verificando…",
    verifyCta: "Verificar acceso",
    forgotIdLink: "¿Olvidaste tu ID de suscripción? Envíamelo por correo",
    forgotIdNeedEmail:
      "Escribe tu correo arriba y vuelve a tocar «¿Olvidaste tu ID de suscripción?».",
    forgotIdSent:
      "Si encontramos una suscripción con este correo, te acabamos de enviar su ID y el enlace de acceso. Revisa también la carpeta de spam.",
    forgotIdTooMany: "Demasiadas solicitudes. Inténtalo de nuevo en una hora.",
    verifySuccess: "¡Suscripción verificada correctamente!",
    errorMissingFields: "Introduce el correo y el ID de suscripción.",
    errorVerifyFailed: "No se ha podido verificar la suscripción.",
    errorUnexpected: "Se ha producido un error inesperado.",
    errorCheckout: "No se ha podido iniciar el pago. Inténtalo de nuevo.",
    errorPortalMissing: "Falta el correo o el ID de suscripción.",
    errorPortalFailed: "No se ha podido abrir el portal de clientes.",
  },
  // The choices above the court PDF (components/tools/CourtDocumentOptions.vue)
  courtOptions: {
    title: "¿Qué parte necesitas?",
    whole: "Todo el chat",
    period: "Un período",
    tip: "Incluye unos días antes y después. Así se ve el contexto.",
    count: "{count} mensajes",
    countOne: "1 mensaje",
    pages: "{messages}, unas {pages} páginas",
    reversed: "El primer día es posterior al último.",
    empty: "No hay mensajes en este período. El chat va del {from} al {to}.",
    all: "Este período abarca todo el chat.",
    excerptNote:
      "El documento indica que es un extracto. Los números de los mensajes son los del chat completo.",
    language: "Idioma del documento",
    languageHint: "Los mensajes se quedan en su idioma original.",
  },
  courtEvidence: {
    videoLabel: "Cómo un chat de WhatsApp se convierte en un PDF numerado",
    videoNote:
      "Vídeo generado con IA, en inglés con subtítulos en español. La persona no es real.",
    mediaNotLoaded:
      "Tus archivos multimedia no están cargados: el chat se restauró de esta sesión del navegador, que solo guarda los mensajes. Vuelve a soltar la exportación .zip para que el índice de anexos los incluya y calcule su hash.",
    seoTitle: "Chat de WhatsApp como prueba judicial: PDF numerado, SHA-256",
    seoDescription:
      "Tu chat de WhatsApp en PDF: líneas numeradas, hora exacta, portada con huella SHA-256 e índice de anexos. Vista previa gratis, sin subir nada.",
    heroEyebrow: "Exportación lista para el juzgado",
    heroTitle:
      '<span class="landing-hero__title-line">Tu chat.</span><span class="landing-hero__title-line">Negro sobre blanco.</span>',
    heroSubtitle:
      "Cada mensaje, remitente y marca de tiempo, en orden, en un PDF limpio.",
    heroCta: "Crear tu PDF",
    heroNote: "Vista previa gratis · Sin cuenta · Sin subida a servidores",
    heroFeature1: "Líneas numeradas",
    heroFeature2: "Fecha y hora exactas",
    heroFeature3: "Huella SHA-256",
    heroFeature4: "Índice de anexos",
    heroFeature5: "Portada",
    exampleBadge: "Documento de ejemplo · Alex y Sam son ficticios",
    uploadTitle: "Suelta tu exportación. Descarga el PDF.",
    pillar1Title: "Nada sale de tu dispositivo",
    pillar1Text:
      "Tu chat se procesa localmente en tu navegador. Tus mensajes nunca se envían a un servidor.",
    pillar2Title: "Completo y cronológico",
    pillar2Text:
      "Cada mensaje en orden, con remitente y hora: no una collage de capturas.",
    pillar3Title: "Listo en minutos",
    pillar3Text:
      "Exporta tu chat, suelta el archivo y descarga el documento. Sin cuenta.",
    docEyebrow: "El documento",
    docTitle: "Cada mensaje. Cada marca de tiempo.",
    docText:
      "En el juzgado importa quién escribió qué y cuándo. Las capturas se pueden cuestionar; un transcripción ordenada, no.",
    docCard1Title: "Orden cronológico",
    docCard1Text:
      "Los mensajes aparecen tal y como ocurrieron, del primer día al último.",
    docCard2Title: "Remitente y hora en cada mensaje",
    docCard2Text:
      "Cada entrada está numerada y atribuida, con la fecha y la hora exactamente como en tu exportación.",
    docCard3Title: "Páginas A4 listas para imprimir",
    docCard3Text:
      "Un PDF paginado, fácil de imprimir, archivar y citar en una audiencia.",
    docCard4Title: "Verificable con SHA-256",
    docCard4Text:
      "La portada incluye la huella de tu archivo de exportación y de cada adjunto, para que cualquiera compruebe que nada se ha modificado.",
    casesEyebrow: "Hecho para situaciones serias",
    casesTitle: "Cuando un chat se convierte en prueba.",
    casesText:
      "Usuarios ya han presentado PDFs de WhatsAnalyze en procedimientos reales.",
    case1Title: "Acoso y amenazas",
    case1Text:
      "Documenta mensajes y llamadas repetidas para una orden de protección o una denuncia.",
    case2Title: "Divorcio y custodia",
    case2Text:
      "Presenta acuerdos, incidentes y conversaciones ante el juzgado de familia, en contexto.",
    case3Title: "Relación genuina",
    case3Text:
      "Demuestra que un matrimonio se vive a diario y no solo en el papel, para casos de visado e inmigración.",
    case4Title: "Conflictos laborales y contractuales",
    case4Text:
      "Los acuerdos verbales suelen vivir en el chat. Conviértelos en un documento que puedas entregar.",
    caseLinkText: "Saber más",
    privacyEyebrow: "Privacidad",
    privacyTitle: "Demasiado sensible para la nube. Por eso no usamos una.",
    privacyText:
      "La prueba es el dato más privado que posees. WhatsAnalyze funciona íntegramente en tu navegador: sin subida, sin cuenta, sin servidor que pueda filtrar tu chat. El código es de código abierto.",
    stepsTitle: "Tres pasos hasta tu documento.",
    step1Title: "Exporta tu chat",
    step1Text:
      "En WhatsApp, abre el chat y elige «Exportar chat». «Sin multimedia» está bien.",
    step2Title: "Suelta el archivo",
    step2Text:
      "Arrastra la exportación .txt o .zip al recuadro de esta página. Se queda en tu dispositivo.",
    step3Title: "Descarga el PDF",
    step3Text:
      "Vista previa gratuita del documento y descarga del chat completo en PDF.",
    stepsGuideLink: "Guía de exportación paso a paso",
    quotesTitle: "Ya usado en casos reales.",
    quote1Text:
      "Usé el PDF como prueba en un caso de acoso. La línea de tiempo clara de mensajes y llamadas hizo fácil el trabajo de mi abogado.",
    quote1Attribution: "Usuario de WhatsAnalyze, caso de acoso",
    quote2Text:
      "Tuvimos que demostrar que nuestro matrimonio es real: mensajes diarios durante años. La exportación dijo más que cualquier certificado.",
    quote2Attribution: "Usuario de WhatsAnalyze, entrevista de visado",
    faqTitle: "Preguntas, respondidas.",
    faq1Q: "¿Un juzgado aceptará este PDF?",
    faq1A:
      "Usuarios han presentado exportaciones de WhatsAnalyze con éxito en procedimientos de acoso, familia y visados. Los requisitos varían según el juzgado y el país, así que confírmalo siempre con tu abogado. La exportación conserva lo que los tribunales suelen pedir: quién escribió qué y cuándo.",
    faq2Q: "¿No bastan las capturas de pantalla?",
    faq2A:
      "Las capturas son difíciles de leer, fáciles de sacar de contexto y tediosas de ordenar. Un único documento cronológico con remitentes y marcas de tiempo es mucho más fácil de revisar para abogados y jueces.",
    faq3Q: "¿Se sube mi chat a algún sitio?",
    faq3A:
      "No. El análisis y el PDF se generan localmente en tu navegador. Tus mensajes nunca tocan nuestros servidores: el proyecto es de código abierto, cualquiera puede verificarlo.",
    faq4Q: "¿Puedo exportar un chat de grupo?",
    faq4A:
      "Sí. Cada participante se identifica por separado y todos los mensajes aparecen en orden cronológico exacto.",
    faq5Q: "¿Cómo imprimo mensajes de WhatsApp para un juicio?",
    faq5A:
      "Exporta el chat desde WhatsApp, abre el archivo aquí e imprime el PDF, o guárdalo y envíalo a tu abogado. Cada línea está numerada, así que puedes señalar un mensaje concreto. Pregunta a tu abogado qué debe recibir el juzgado.",
    faqCostQ: "¿Cuánto cuesta?",
    faqCostA:
      "Analizar tu chat y ver la vista previa del PDF es gratis. Descargar el documento completo es una compra única de {price}: sin suscripción y sin cuenta.",
    ctaTitle: "Ponlo negro sobre blanco.",
    ctaButton: "Analiza tu chat ahora",
    ctaNote: "Vista previa gratis · 100 % privado",
    disclaimer:
      "WhatsAnalyze es una herramienta de análisis y formato, no un despacho de abogados. Nada en esta página es asesoramiento legal y la admisibilidad varía según la jurisdicción: confirma siempre los requisitos con tu abogado o el juzgado.",
  },
  brandonAlt: {
    exampleBadge: "Informe de ejemplo · Anna y Ben son ficticios",
    exampleQuestion: "¿Quién se esfuerza más en este chat?",
    exampleAnswer:
      "Sobre todo Anna. Empieza unos dos tercios de vuestras conversaciones y hace la mayoría de las preguntas. Pero Ben responde rápido y con cariño, y organiza la mayoría de los planes, así que el esfuerzo es real por ambas partes, solo que de forma distinta.",
    exampleVibe: "Planes y bromas internas",
    exampleSummary:
      "Anna y Ben se cuentan todo a lo largo del día, mezclando planes de fin de semana con bromas recurrentes. El tono es cálido y bromista, y los pequeños desacuerdos se arreglan rápido.",
    navLabel: "Alternativa a What Brandon Thinks",
    seoTitle: "¿Es seguro What Brandon Thinks? Opiniones, precio, alternativa",
    seoDescription:
      "Lo gestiona una empresa francesa. Tu chat va a sus servidores y se borra en los 7 días tras tu último informe. Opiniones, precio y WhatsAnalyze, la alternativa gratis.",
    heroTitle:
      "What Brandon Thinks lee tu chat en sus servidores. Nosotros podemos leerlo en tu móvil, gratis.",
    heroSubtitle:
      "Una alternativa gratis: la IA lee en tu chat de WhatsApp el ambiente, el papel de cada persona y quién pone más esfuerzo, sin pagar por informe.",
    heroCta: "Probar el análisis con IA gratis",
    heroNote:
      "IA gratis en tu dispositivo · La IA en la nube solo recibe extractos anonimizados",
    compareEyebrow: "Comparación",
    compareTitle: "WhatsAnalyze vs. What Brandon Thinks",
    compareText:
      "Ambos leen un chat exportado y te dicen qué revela sobre la relación. Se diferencian en lo que cuesta y adónde va tu chat.",
    row1Label: "Precio",
    row1Us:
      "Estadísticas gratis e IA gratis en el dispositivo. Pro para la IA en la nube más profunda: {price}/mes",
    row1Them:
      "El inicio de tu primer informe es gratis; los informes completos tienen precio según el país, al pagar. Suscripción: 26,99 €/mes",
    row2Label: "Dónde se ejecuta la IA",
    row2Us:
      "En tu navegador, en tu dispositivo (gratis), o anonimizado en la nube si lo eliges",
    row2Them: "En la nube: Anthropic, Google Gemini u OpenRouter",
    row3Label: "Subir el chat",
    row3Us:
      "No hace falta: el modo en el dispositivo lee el archivo localmente",
    row3Them:
      "Obligatorio: tu exportación o una grabación de pantalla va a sus servidores",
    row4Label: "Chats guardados",
    row4Us: "Ninguno. Nunca guardamos tu chat",
    row4Them: "Se borran en los 7 días siguientes a tu último informe",
    row5Label: "Cuenta",
    row5Us: "No hace falta",
    row5Them: "Acceso por correo con un código de 6 cifras",
    row6Label: "Anonimizado antes de la IA",
    row6Us:
      "Sí: los nombres de los participantes del chat, números, correos y enlaces se sustituyen en tu dispositivo",
    row6Them: "No lo indica su política de privacidad",
    sourceLead:
      "De las propias páginas de What Brandon Thinks, leídas el {date}:",
    safeEyebrow: "Seguridad",
    safeTitle: "¿Es seguro What Brandon Thinks?",
    safeText:
      "Lo gestiona una empresa francesa registrada, publica una política de privacidad, cobra a través de Stripe y borra los chats subidos en los 7 días siguientes a tu último informe. La diferencia está en adónde va tu chat. Esto es lo que cada servicio dice de sí mismo.",
    safeThemTitle: "What Brandon Thinks",
    safeThem1:
      "Tu chat se sube a sus servidores (Supabase y Vercel) y se cifra durante el envío y mientras está guardado.",
    safeThem2:
      "Los chats subidos se borran en los 7 días siguientes a tu último informe, y cada nuevo informe de pago reinicia ese plazo. Los informes se guardan hasta que los borras.",
    safeThem3:
      "Los informes se escriben con Anthropic, Google Gemini u OpenRouter. Dice que ni el servicio ni estos proveedores entrenan IA con tu chat.",
    safeThem4:
      "Su política de privacidad no dice que se eliminen nombres o números de teléfono antes de que la IA lea el chat.",
    safeThem5:
      "Comparte datos limitados con plataformas publicitarias, como un hash de tu correo y tus compras, para medir sus anuncios.",
    safeThem6: "Lo gestiona L4Forge SAS en Francia, así que se aplica el RGPD.",
    safeUsTitle: "WhatsAnalyze",
    safeUs1:
      "Tu chat se lee en tu navegador. Las estadísticas y la IA en tu dispositivo no envían nada a ningún sitio.",
    safeUs2:
      "Para la IA en la nube, tu navegador convierte antes los nombres de los participantes del chat en «Person A» y «Person B» y elimina teléfonos, correos, enlaces e IBAN. Ves exactamente qué se envía antes de empezar.",
    safeUs3:
      "No guardamos tu chat, y nuestro proveedor de IA (Anthropic u OpenAI) no entrena con él.",
    safeUs4:
      "Un chat que guardas se queda en tu navegador, no en nuestros servidores. Olvídalo con un toque.",
    priceEyebrow: "Precio",
    priceTitle: "Precio, versión gratis y códigos promocionales",
    priceCard1Title: "Cuánto cuesta",
    priceCard1Text:
      "Un informe de What Brandon Thinks se paga una vez y no tiene un precio único: depende de tu país y de tu chat, y lo ves en la página de pago. El Ultimate Report cuesta 44,99 €. La Brandon Subscription cuesta 26,99 € al mes por cuatro informes, un Ultimate Report mensual y escribirle a Brandon. WhatsAnalyze: las estadísticas y la IA en el dispositivo son gratis, Pro cuesta {price} al mes.",
    priceCard2Title: "Versión gratis",
    priceCard2Text:
      "Tu primer informe de What Brandon Thinks empieza gratis, sin tarjeta: lees el principio, normalmente entre una quinta y una cuarta parte, y pagas para leer el resto. En WhatsAnalyze, las estadísticas y la IA en el dispositivo son totalmente gratis, y la IA en la nube te da una vista previa gratis.",
    priceCard3Title: "Códigos promocionales y de descuento",
    priceCard3Text:
      "No encontramos códigos promocionales ni de descuento en la propia web de What Brandon Thinks. Te da un informe gratis por cada amigo que invitas y desbloquea el suyo, y algunas ofertas incluyen un código de un solo uso para un informe gratis. No podemos responder por los códigos de otras webs. WhatsAnalyze no necesita código.",
    coachEyebrow: "Ask Brandon",
    coachTitle: "Ask Brandon frente al coach con IA de WhatsAnalyze",
    coachText:
      "Con los dos puedes seguir hablando de tu chat después del informe.",
    coachThemTitle: "Brandon en WhatsApp",
    coachThem1:
      "Le escribes a Brandon directamente por WhatsApp, sobre cualquier cosa.",
    coachThem2:
      "Forma parte de la Brandon Subscription (26,99 € al mes), con 30 mensajes al día incluidos.",
    coachThem3:
      "Se está activando desde noviembre de 2026, poco a poco, así que puede que aún no lo tengas.",
    coachUsTitle: "Coach con IA de WhatsAnalyze",
    coachUs1:
      "Justo debajo de tu lectura con IA: pregunta lo que quieras sobre el chat, o pega un mensaje que vas a enviar y recibe una versión más tranquila y clara.",
    coachUs2:
      "Unas cuantas respuestas en la nube al día son gratis y Pro te da más. En tu dispositivo es gratis.",
    coachUs3:
      "Se anonimiza como la lectura antes de que la IA en la nube vea nada.",
    privacyEyebrow: "Privacidad en WhatsAnalyze",
    privacyTitle: "Tu chat también contiene los mensajes de otra persona",
    privacyText:
      "Un chat exportado contiene las palabras de la otra persona, no solo las tuyas. El lugar más seguro para analizarlo es uno del que nunca sale.",
    pillar1Title: "Se ejecuta en tu dispositivo",
    pillar1Text:
      "El modelo de IA gratis se descarga una vez y funciona en tu navegador. Tu chat se lee en memoria y no se sube nada.",
    pillar2Title: "Anonimizado para la nube",
    pillar2Text:
      "Si eliges la IA en la nube, los nombres de los participantes del chat pasan a ser «Persona A» y «Persona B» y antes se eliminan teléfonos, correos y enlaces. Los nombres solo se restauran en tu dispositivo.",
    pillar3Title: "Solo en tu dispositivo",
    pillar3Text:
      "Tu chat se guarda en tu navegador para que puedas volver a él, nunca en nuestros servidores, y no entrenamos modelos con él. Olvídalo con un toque cuando quieras.",
    faqTitle: "Preguntas sobre el cambio",
    faq1Q: "¿Hay una versión gratis de What Brandon Thinks?",
    faq1A:
      "What Brandon Thinks te deja leer gratis el principio de tu primer informe, normalmente entre una quinta y una cuarta parte, y cobra por el resto. Las estadísticas y el análisis con IA en el dispositivo de WhatsAnalyze son totalmente gratis, sin cuenta y sin límite de chats.",
    faq2Q: "¿Es seguro What Brandon Thinks?",
    faq2A:
      "Lo gestiona L4Forge SAS, una empresa francesa. Dice que cifra los chats durante el envío y mientras están guardados, que borra los chats subidos en los 7 días siguientes a tu último informe y que no los usa para entrenar IA. Aun así, tu chat va a sus servidores. Si prefieres no subir ningún chat, la IA en el dispositivo de WhatsAnalyze lo lee dentro de tu navegador y no envía nada.",
    faq3Q: "¿WhatsAnalyze es realmente gratis?",
    faq3A:
      "Sí. Las estadísticas del chat y la IA en el dispositivo son gratis. Pro ({price}/mes) añade el análisis más profundo con IA en la nube y exportaciones PDF ilimitadas; solo lo necesitas si quieres eso.",
    faq4Q: "¿Qué chats puedo analizar?",
    faq4A:
      "Cualquier chat de WhatsApp que exportes, desde iPhone o Android, individual o de grupo, en cualquier idioma. Expórtalo sin archivos multimedia y suelta el .zip o .txt en el analizador.",
    faq5Q: "¿Qué dicen las opiniones sobre What Brandon Thinks?",
    faq5A:
      "Su propia web muestra capturas enviadas por usuarios. En las páginas que leímos allí no encontramos ninguna puntuación con estrellas ni un enlace a un sitio de opiniones independiente. Antes de pagar, busca opiniones también en otros sitios y lee el comienzo gratis de tu informe.",
    ctaTitle: "Analiza tu chat en privado y gratis",
    ctaButton: "Empezar el análisis con IA",
    ctaNote: "Sin cuenta · Sin subir nada en el modo en el dispositivo",
    disclaimer:
      "What Brandon Thinks es una marca de su respectivo titular. WhatsAnalyze no está afiliado ni respaldado por él. Los análisis con IA sirven para reflexionar, no son asesoramiento profesional.",
  },
  brandonPromo: {
    navLabel: "Código promocional de What Brandon Thinks",
    seoTitle:
      "Código promocional What Brandon Thinks {year}: lo que sí funciona – WhatsAnalyze",
    seoDescription:
      "¿Buscas un código promocional de What Brandon Thinks? No encontramos ningún código público que funcione. Lo que sí te ahorra dinero: un análisis de chat con IA gratis y Pro por {intro} el primer mes en lugar de {price}.",
    heroTitle:
      "¿Buscas un código promocional de What Brandon Thinks? Aquí tienes una oferta mejor.",
    heroSubtitle:
      "No encontramos ningún código público de What Brandon Thinks que funcione, y los de las webs de cupones no están verificados. WhatsAnalyze analiza tu chat con IA gratis, y Pro cuesta solo {intro} el primer mes.",
    heroCta: "O prueba antes el análisis con IA gratis",
    heroNote:
      "Sin código · Sin cuenta · En el modo gratuito tu chat nunca sale de tu dispositivo",
    dealLabel: "Sin código",
    dealTitle: "Primer mes de WhatsAnalyze Pro",
    dealOff: "−{percent} %",
    dealTerms:
      "Después {price}/mes, cancela cuando quieras. Se aplica automáticamente al pagar.",
    dealButton: "Consigue Pro por {intro}",
    dealPdf:
      "¿Solo quieres el PDF? El PDF completo del chat cuesta {pdf} en lugar de {pdfList}, una sola vez.",
    optionsEyebrow: "Tus opciones",
    optionsTitle: "Formas de pagar menos, o nada",
    optionsText:
      "No hace falta ningún código secreto. Estas son las formas que pudimos confirmar, de la más barata a la más cara.",
    option1Title: "Análisis con IA gratis en WhatsAnalyze",
    option1Text:
      "El ambiente de tu chat, quién se esfuerza más, vuestros temas recurrentes. Funciona en tu navegador: gratis, sin cuenta y sin límite de chats.",
    option2Title: "Pro por {intro} el primer mes",
    option2Text:
      "El análisis con IA en la nube más completo y exportaciones PDF ilimitadas, con un {percent} % de descuento el primer mes. Nada que copiar ni introducir.",
    option2Link: "Ver Pro",
    option1Link: "Pruébalo gratis",
    option3Title: "La vista previa gratuita de What Brandon Thinks",
    option3Text:
      "Su web muestra parte de tu informe antes de pagar. Para eso no necesitas ningún código.",
    option4Title: "El programa de referidos de What Brandon Thinks",
    option4Text:
      "Según sus preguntas frecuentes, recibes un informe gratis por cada amigo que desbloquee el suyo.",
    uploadTitle: "Empieza con el análisis gratuito",
    faqTitle: "Preguntas sobre códigos promocionales",
    faq1Q: "¿Hay un código promocional de What Brandon Thinks?",
    faq1A:
      "No encontramos ningún código público que funcione. En su propia web no encontramos ninguno, y los códigos de las webs de cupones no están verificados. Lo que sí pudimos confirmar es su vista previa gratuita y su programa de referidos, o una alternativa gratuita como WhatsAnalyze.",
    faq2Q: "¿Necesito un código para el descuento de WhatsAnalyze?",
    faq2A:
      "No. El primer mes de Pro cuesta {intro} en lugar de {price}, y se aplica automáticamente al pagar. No tienes que copiar ni introducir nada.",
    faq3Q: "¿Qué pasa después del primer mes?",
    faq3A:
      "Pro se renueva por {price}/mes. Puedes cancelarlo cuando quieras antes de la renovación.",
    faq4Q: "¿WhatsAnalyze es gratis sin Pro?",
    faq4A:
      "Sí. Las estadísticas del chat y el análisis con IA en tu dispositivo son gratis, sin cuenta y sin límite de chats. Pro añade la IA en la nube más completa y exportaciones PDF ilimitadas.",
    compareLink: "Compara WhatsAnalyze y What Brandon Thinks",
    ctaTitle: "Olvídate de buscar códigos: Pro por {intro}",
    ctaNote: "Sin código · Cancela cuando quieras",
  },
  relationshipProof: {
    seoTitle:
      "Demuestra tu relación con chats de WhatsApp – Prueba para visados e inmigración",
    seoDescription:
      "Convierte años de mensajes de WhatsApp en un PDF claro: marcas de tiempo, estadísticas y conversaciones diarias que demuestran una relación genuina. 100 % privado.",
    heroEyebrow: "Prueba de relación",
    heroTitle:
      '<span class="landing-hero__title-line">Años de «buenos días 😘».</span><span class="landing-hero__title-line">Un documento.</span>',
    heroSubtitle:
      "Tu historial de chat como prueba clara para un visado o una entrevista de inmigración.",
    heroCta: "Crear tu PDF",
    heroNote: "Vista previa gratis · Sin cuenta · Sin subida a servidores",
    uploadTitle: "Suelta tu exportación. Descarga tu prueba.",
    lawyersTitle: "Para abogados de inmigración",
    lawyersText:
      "Es el mismo documento que nuestro PDF de prueba judicial: líneas numeradas, fecha y hora exactas, huella SHA-256 e índice de anexos, para poder citar un mensaje concreto en un expediente.",
    lawyersLink: "Ver el PDF de prueba judicial",
    statsEyebrow: "El panorama completo",
    statsTitle: "Constancia que no se puede falsificar.",
    statsText:
      "Los oficiales buscan contacto regular y natural durante mucho tiempo. Tus estadísticas de chat muestran exactamente eso, de un vistazo.",
    stat1Title: "Mensajes a lo largo del tiempo",
    stat1Text:
      "Un recuento de mensajes mes a mes muestra contacto año tras año.",
    stat2Title: "Del primer al último mensaje",
    stat2Text:
      "El documento muestra cuándo empezó vuestra conversación, y que nunca se detuvo.",
    stat3Title: "Ambos lados escribiendo",
    stat3Text:
      "Los mensajes por persona muestran un diálogo real, no una calle de un solo sentido.",
    stat4Title: "La vida cotidiana, documentada",
    stat4Text:
      "La transcripción completa muestra lo que ningún certificado puede: rutinas, planes y cuidado diario.",
    casesEyebrow: "Casos de uso",
    casesTitle: "Hecho para momentos que deciden tu futuro.",
    casesText:
      "Un historial de chat añade lo que los certificados y fotos no pueden mostrar: una relación vivida en la comunicación diaria.",
    case1Title: "Visados de novios y cónyuges",
    case1Text:
      "Muestra comunicación continua antes y después de las visitas, un requisito clave en los visados de pareja.",
    case2Title: "Reagrupación familiar",
    case2Text:
      "Demuestra que vuestra relación se vive a diario, más allá de fronteras y husos horarios.",
    case3Title: "Residencia y nacionalidad",
    case3Text:
      "Muestra comunicación durante toda la duración de vuestro matrimonio en entrevistas y renovaciones.",
    case4Title: "Más que un certificado",
    case4Text:
      "¿Ya casados? Muestra las conversaciones diarias detrás del papeleo, ante autoridades o en el juzgado.",
    caseLinkText: "Chats como prueba en juicio",
    privacyEyebrow: "Privacidad",
    privacyTitle: "Tus mensajes no son asunto de nadie. Ni siquiera nuestro.",
    privacyText:
      "WhatsAnalyze funciona íntegramente en tu navegador: sin subida, sin cuenta, sin servidor. Tú decides qué entra en el PDF y quién lo ve. El código es de código abierto.",
    stepsTitle: "Tres pasos hasta tu prueba.",
    step1Title: "Exporta tu chat",
    step1Text:
      "En WhatsApp, abre el chat y elige «Exportar chat». «Sin multimedia» está bien.",
    step2Title: "Suelta el archivo",
    step2Text:
      "Arrastra la exportación .txt o .zip al recuadro de esta página. Se queda en tu dispositivo.",
    step3Title: "Descarga el PDF",
    step3Text:
      "Vista previa gratuita del documento y descarga del chat completo en PDF.",
    stepsGuideLink: "Guía de exportación paso a paso",
    faqTitle: "Preguntas, respondidas.",
    faq1Q: "¿Basta una exportación de chat para una solicitud de visado?",
    faq1A:
      "Ningún documento por sí solo. Las autoridades quieren un paquete: certificados, fotos, registros de viajes y prueba de comunicación continua. Un PDF de chat limpio es una de las formas más fuertes de mostrar lo último.",
    faq2Q: "¿Qué buscan realmente los oficiales?",
    faq2A:
      "Constancia y autenticidad: mensajes regulares durante todo el periodo que declaras, conversaciones cotidianas naturales y comunicación alrededor de visitas e hitos.",
    faq3Q:
      "Nuestro chat no está en la lengua oficial. ¿Necesitamos traducción?",
    faq3A:
      "Muchas autoridades exigen traducciones certificadas de pasajes seleccionados. Un PDF cronológico le da a tu traductor, y al oficial, una fuente limpia y citable.",
    faq4Q: "¿Se sube nuestro chat a algún sitio?",
    faq4A:
      "No. Todo funciona localmente en tu navegador: tus mensajes nunca salen de tu dispositivo. El proyecto es de código abierto.",
    faq5Q: "¿Cómo imprimo mensajes de WhatsApp para solicitar un visado?",
    faq5A:
      "Exporta el chat, abre el archivo aquí e imprime el PDF. Cada mensaje lleva remitente, fecha y hora. Muchas autoridades prefieren una selección en lugar del chat entero, así que comprueba qué pide la tuya.",
    faqCostQ: "¿Cuánto cuesta?",
    faqCostA:
      "Analizar tu chat y ver la vista previa del PDF es gratis. Descargar el documento completo es una compra única de {price}: sin suscripción y sin cuenta.",
    ctaTitle: "Demuestra que es real.",
    ctaButton: "Analiza tu chat ahora",
    ctaNote: "Vista previa gratis · 100 % privado",
    disclaimer:
      "WhatsAnalyze no es un asesor de inmigración ni un despacho de abogados. Los requisitos varían según el país y el caso: confírmalos siempre con tu abogado o la autoridad correspondiente.",
  },
  wrappedVideo: {
    label:
      "Los premios del chat familiar: Ben presenta y la abuela gana con su WhatsApp Wrapped",
    note: "Vídeo generado con IA, en inglés con subtítulos en español. La abuela y Ben no son reales, y su chat es inventado.",
  },
  wrappedAiTeaser: {
    // The line under the features on /wrapped/ (pages/wrapped/index.vue).
    landingLead:
      "¿Quieres más que números? La IA lee el mismo chat y te dice quién se esfuerza más, cuál es el ambiente y qué se repite.",
    landingLink: "Analizador de chats de WhatsApp con IA",
  },
  wrapped: {
    heroTitle: "WhatsApp Wrapped {currentYear}",
    heroSubtitle:
      "Tu año de WhatsApp, resumido en increíbles estadísticas! Descubre tus mejores compañeros de chat, los momentos más activos y datos divertidos sobre tus conversaciones.",
    analyzeSafely:
      "Analiza tus chats de forma segura: Todo el procesamiento ocurre localmente en tu navegador, tus datos nunca salen de tu dispositivo.",
    ctaButton: "Empezar",
    featuresTitle: "¿Qué hay en tu WhatsApp Wrapped?",
    featuresList: {
      topChatters:
        "📊 Mejores Compañeros: Mira con quién hablaste más este año.",
      peakTimes: "⏰ Horas Pico: Descubre cuándo eres más activo.",
      mostUsedEmojis: "😂 Emojis Más Usados: Descubre cuáles emojis usas más.",
      messageInsights:
        "💬 Información de Mensajes: Ve el conteo de mensajes, palabras y patrones a lo largo del tiempo.",
      groupChats:
        "👥 Chats Grupales: Analiza la dinámica del grupo y descubre quién habla más.",
    },
    ctaSectionTitle: "Descubre Tu Historia de WhatsApp",
    ctaSectionText:
      "¿Curioso sobre quién te envió más mensajes este año o cuál es tu emoji más usado? Descubre datos divertidos, patrones ocultos y estadísticas increíbles con un solo clic.",
    funFactsTitle: "Datos Curiosos sobre WhatsApp",
    funFactsIntro:
      "¿Sabías que la persona promedio envía más de 42 mensajes al día en WhatsApp? ¿O que los emojis constituyen más del 20% de los mensajes?",
    funFactsList: {
      longestChat:
        "🎉 ¡La conversación grupal más larga duró más de 36 horas seguidas!",
      topEmoji:
        "😂 Emoji más usado en {currentYear}: ¡La cara riendo con lágrimas de alegría!",
      busiestDay: "📅 El día más ocupado de WhatsApp del año: Nochevieja.",
    },
    howToExportTitle: "Cómo exportar tu chat de WhatsApp",
    howToExport: {
      iPhoneTitle: "En iPhone:",
      iPhoneStep1:
        "Abre WhatsApp y ve al chat o grupo de chat que deseas exportar.",
      iPhoneStep2:
        "Toca el nombre del chat en la parte superior, desplázate hacia abajo y selecciona Exportar Chat.",
      iPhoneStep3: "Elige Sin medios y guarda el archivo localmente.",
      androidTitle: "En Android:",
      androidStep1:
        "Abre WhatsApp y ve al chat o grupo de chat que deseas exportar.",
      androidStep2:
        "Toca los tres puntos en la esquina superior derecha y luego Más > Exportar Chat.",
      androidStep3: "Elige Sin medios y guarda el archivo en tu dispositivo.",
    },
    testimonial1:
      "WhatsApp Wrapped me dio una perspectiva completamente nueva sobre mis conversaciones. Me sorprendió ver mis horas más activas y con quién hablé más. ¡Es divertido e interesante!",
    testimonial2:
      "¡Me encantaron las estadísticas de emojis! Es una forma divertida de reflexionar sobre mis chats y ver cómo evolucionaron mis relaciones a lo largo del año.",
  },
  titleGoogle: "WhatsAnalyze - El analizador de chat de WhatsApp",
  metaDescription:
    "Analizador de WhatsApp más popular ✓ Ahora ofrece chats de grupo ✓ Revela el carácter de tus amigos ✓ Estadísticas gratuitas y exportación de chats en PDF. Empieza ahora!",
  metaDescriptionWhatsExport:
    "Analizador de WhatsApp más popular ✓ Ahora con exportación de chats en PDF ✓ Revela el carácter de tus amigos ✓ Estadísticas gratuitas. Empieza ahora!",
  metaDescriptionSignal:
    "Cambia de WhatsApp a Signal ✓ Transfiere tus chats de grupo ✓ Crea copias de seguridad ✓ Estadísticas gratuitas y exportación de chats en PDF. Empieza ahora!",
  backupWhatsApp: "Haz una copia de seguridad de tus datos de WhatsApp",
  exportAsPDF: "Guardar el chat como PDF",
  convertToPDF: "Convierte tus datos de WhatsApp exportados a PDF",
  ctaBullets: "✓ Chats de grupo ✓ Crea tu chat en PDF ✓ Privacidad primero",
  getFreePDFPreview: "Obtenga su vista previa gratuita en PDF",
  generateYourChatPDF: "Genera tu PDF del chat",
  getChatBeautiful:
    "Obtenga su chat como un hermoso PDF con una visión reveladora y hechos interesantes. Smileys más usados, Share of speech, y mucho más...",
  analyzeMyChat: "Analiza mi chat",
  analyzeYourOwnWhatsapp: "Analiza tus propios datos de WhatsApp",
  analyzeInSeconds: "Analiza tu chat de WhatsApp",
  revealInsights:
    "Obtenga información sobre <strong>sus chats</strong>: ahora con gráficos más interesantes, <strong>estadísticas gratuitas</strong> y <strong>exportación completa de PDF</strong>",
  interestedAbout:
    "¿Interesado en sus propios datos de chat? Sumérjase en sus datos",
  analyzeYourChat: "Empezar",
  analyzeYourChatTitle:
    "Ejemplo de chat - Ahora también soporta chats de grupo",
  analyzeYourChatLong:
    "Analiza tu chat, desvela datos desconocidos y sorprende a tus amigos con las perspectivas de la conversación de todo el año",
  donateWithPaypal: "Donar con PayPal",
  didWeMake: "Estamos creando tu imagen",
  imageReady: "Tu imagen está lista",
  saveImage: "Guardar imagen",
  imageFailed: "No se pudo crear la imagen. Inténtalo de nuevo.",
  preparingAnalysis: "Preparando tu análisis…",
  buyUsCoffee:
    "WhatsAnalyze es gratuito. Si te ha ayudado, una donación lo mantiene en marcha.",
  getResults:
    "Obtendrá todos los resultados como una imagen exactamente como se presenta en su dispositivo. La generación puede tardar un poco",
  headerTextFeaturesTable:
    "Características y soluciones de las herramientas de exportación de PDF",
  goToPDF: "ir a la descarga del PDF",
  downloadPDF: "Descargue su Chat como PDF",
  pdfMediaIncluded: "{found} de {total} archivos multimedia incluidos",
  pdfMediaMissing:
    "Faltan en tu exportación: {missing} de los archivos a los que se refiere el chat. El PDF puede listarlos, pero no mostrarlos. Para incluirlos, vuelve a exportar el chat en WhatsApp con «Incluir archivos».",
  // The PDF can't draw this chat's letters yet (utils/pdf/scriptGap.js).
  pdfScript: {
    title: "El PDF todavía no puede imprimir el idioma de este chat",
    languages: "Aún no está en la fuente del PDF: {languages}",
    body: "La vista previa usa las fuentes de tu dispositivo, por eso se ve bien. El PDF usa su propia fuente, que todavía no tiene letras para este idioma, así que tus mensajes saldrían en blanco. Por eso, de momento, no ofrecemos el PDF para este chat.",
    imageHint:
      "Guardar tus resultados como imagen sí funciona: usa «{button}» más arriba.",
    toolNote:
      "La vista previa de abajo se ve bien, pero el PDF imprimiría tus mensajes en blanco, así que todavía no ofrecemos la descarga para este chat.",
    names:
      "A la fuente del PDF le faltan letras de estos nombres, así que el PDF pone: {names}",
  },
  pdfStyleCourtHint:
    "Transcripción sobria en blanco y negro con hash de integridad, índice de anexos y espacio para la firma: para juzgados y autoridades.",
  pdfStyleCourtFeature1: "Líneas numeradas con marcas de tiempo exactas",
  pdfStyleCourtFeature2:
    "Huella SHA-256 de tu archivo de exportación en la portada",
  pdfStyleCourtFeature3: "Índice de anexos con el hash de cada archivo adjunto",
  pdfStyleCourtFeature4:
    "Margen para encuadernar, «Página X de Y» y bloque de firma",
  fullChat: "Tu charla completa",
  tabItemiOS1:
    "<span>En el iPhone <b>abre</b> WhatsApp y el <b>chat</b> o <b>chat de grupo</b> que deseas exportar> en la parte superior <b>toca </b> el <b>nombre</b> del chat.</span>",
  tabItemiOS2: "<span>En la info del chat, desplázate hasta el final.</span>",
  tabItemiOS3: "<span>Toca <b>Exportar chat</b>.</span>",
  tabItemiOS4: "<span>Elige <b>Sin archivos multimedia</b>.</span>",
  tabItemiOS5:
    "<span>Toca <b>Guardar en Archivos</b> para guardarlo en tu iPhone.</span>",
  tabItemiOS6:
    "<span>Por último, elige <b>En mi iPhone</b> y toca <b>Guardar</b>.</span>",
  tabItemiOS7:
    "<span>Ya puedes seleccionar tu .zip exportado para analizarlo.</span>",
  tabItemAndroid1:
    "<span>En tu móvil Android, abre esta web en <b>Chrome</b>, toca <b>Añadir a pantalla de inicio</b> y pulsa Instalar.</span>",
  tabItemAndroid2:
    "<span>Abre <b>WhatsApp</b> y toca el chat que te gustaría exportar > toca los <b>tres puntos</b> en la esquina superior derecha.</span>",
  tabItemAndroid3: "<span>En el menú, toca <b>Más</b>.</span>",
  tabItemAndroid4: "<span>Toca <b>Exportar chat</b>.</span>",
  tabItemAndroid5:
    "<span>Elige <b>Sin archivos</b> o <b>Incluir archivos</b> si quieres incluir tus imágenes y otros archivos en la exportación.</span>",
  tabItemAndroid6:
    "<span>Ahora, en la vista para compartir, toca <b>WhatsAnalyze</b> o, si te saltaste el paso 1, envíatelo por <b>correo electrónico</b> o guárdalo en <b>Google Drive</b>.</span>",
  selectFile: "Exportación completada, ahora seleccione su archivo de chat",
  messages: "Mensajes",
  totalWords: "Palabras totales:",
  mostUsedEmojie: "Emojis más usados:",
  longestMessage: "Mensaje más largo:",
  uniqueWords: "Stock de palabras (palabras únicas utilizadas):",
  avgWords: "Media de palabras por mensaje:",
  firstMessage: "Primer mensaje",
  lastMessage: "Último mensaje",
  youChatted: "Has charlado por",
  days: "días",
  messagesTotal: "Mensajes en total",
  faqWhatsapp: "Preguntas frecuentes sobre los chats de WhatsApp",
  privacyFAQTitle: "¿Mis datos de chat son realmente privados?",
  privacyFAQContent:
    "Sí. Las estadísticas se calculan en tu navegador, y tu chat se guarda solo en este dispositivo para que puedas volver a él. Nunca se guarda en nuestros servidores. Solo dos cosas salen de tu dispositivo, y solo si tú lo eliges: la IA en la nube recibe un extracto anonimizado (nombres de los participantes sustituidos y sin teléfonos, correos ni enlaces), y un enlace para compartir guarda una copia cifrada de los resultados, nunca el chat. Puedes olvidar los chats guardados cuando quieras e inspeccionar el código abierto en GitHub.",
  howToExport: "Cómo exportar tu chat de WhatsApp",
  howToExportLong:
    "          Todos pueden exportar fácilmente su chat de WhatsApp o chat grupal. Abierto\n          WhatsApp en el dispositivo con el que está conectado actualmente> Toque en el\n          chat> Vaya a la configuración de chats> Desplácese hacia abajo y toque Exportar chat>\n          Elija exportar con o sin medios.",
  howToGroup: "Cómo exportar tu chat de grupo de WhatsApp",
  howToExportOn: "Cómo exportar tu chat en",
  howToGroupLong:
    'Exportar tu chat grupal de WhatsApp funciona como un chat normal. Abre\n          WhatsApp con el dispositivo con el que estás conectado. ir al chat\n          y toca "Más" y luego Exportar chat. Ahora puede elegir exportar\n          el chat con o sin medios.',
  howToArchiveiOS: "Cómo archivar todos los chats de WhatsApp en iOS",
  howToArchiveiOSLong:
    'En iOS, puede archivar sus chats de WhatsApp abriendo WhatsApp y luego\n          toque "Configuración" en la barra de navegación. Toque chats y luego Archivar\n          Todos los chats.',
  howToArchiveAndroid: "Cómo archivar todos los chats de WhatsApp en Android",
  howToArchiveAndroidLong:
    'En Android, abra WhatsApp y luego toque el ícono de tres puntos en la parte superior\n          esquina derecha. Toca "Configuración" y luego "Chats". En el nuevo toque Ver\n          "Historial de chat" y "Archivar todos los chats".',
  howToBackupiOS:
    "Cómo hacer una copia de seguridad del chat de WhatsApp en iOS, incluido iOS 14",
  howToBackupiOSLong:
    'Al hacer una copia de seguridad de su chat de WhatsApp en su iPhone, puede cargar su\n          cuenta a un nuevo dispositivo fácilmente. Abra WhatsApp, toque "Configuración" en\n          la esquina inferior derecha. Luego toque "Chats" y "Chat Backup" a continuación\n          presione "Hacer copia de seguridad ahora"',
  howToBackupAndroid:
    "Cómo hacer una copia de seguridad del chat de WhatsApp en Android",
  howToBackupAndroidLong:
    "Para hacer una copia de seguridad del chat de WhatsApp en su dispositivo Android, toque los tres puntos\n          en la parte superior derecha de su pantalla. Toca Configuración y luego Chats.\n          A continuación, presione Copia de seguridad del chat y en la siguiente pantalla el botón Copia de seguridad",
  howToTransferSignal: "Cómo transferir chats de grupo de WhatsApp a Signal\n",
  howToTransferSignalLong:
    "Crea un grupo en Signal con tus contactos de WhatsApp, ahora haz clic en el\n          grupo o en los tres puntos en la parte superior derecha. En la vista Configuración, toque\n          en el enlace del grupo copie el enlace. Finalmente ve a WhatsApp y pega el enlace.\n          en el cuadro de chat del grupo que desea migrar.",
  howToTransferTelegram: "Cómo transferir WhatsApp a Telegram",
  howToTransferTelegramLong:
    "Abra el chat que desea transferir en WhatsApp y toque los tres puntos en la esquina superior derecha. Seleccione Exportar chat y en el menú Compartir seleccione Telegram. Puede elegir exportar con o sin medios. Puede repetir este paso para todos los chats que te gustaría transferir.",
  howToTransferToIphone: "Cómo transferir WhatsApp de Android a Iphone",
  howToTransferToIphoneLong:
    "Actualmente no existe una manera fácil de transferir sus chats entre los sistemas operativos, la más fácil es archivar los chats que le gustaría conservar como PDF y comenzar de nuevo.",
  fileWrong:
    "<strong>¡Formato de archivo incorrecto!</strong> <br />Sube el archivo <strong>.txt</strong> o <strong>.zip</strong> que obtienes al exportar tu chat.",
  shareTargetMissing:
    "<strong>El chat compartido no llegó.</strong> <br />Compártelo de nuevo desde WhatsApp o sube aquí el archivo <strong>.txt</strong> o <strong>.zip</strong> exportado.",
  fileDrop: "¡Soltar archivo ahora!",
  fileDone:
    "<strong>Done!</strong> <br />\n            Mira tu análisis a continuación.",
  fileSuccess: "<strong>Drag</strong> or <strong>select</strong>",
  fileSelect: '<strong style="text-decoration: underline">Select </strong>',
  fileAnother: "otro archivo para analizarlo.",
  fileZip: "su archivo .zip o .txt de WhatsApp en este cuadro.",
  fileProcessing: "<strong>Procesando</strong> tu archivo...",
  love: "Hecho con ❤️ por cuatro amigas.(feminine)",
  openSource:
    "This project is <b>open-source</b> and all code is <b>public</b> on\n      <b>GitHub</b>",
  pageNameSignal: "Cómo cambiar a Signal desde WhatsApp",
  pageNameExport: "Cómo exportar tu chat de WhatsApp",
  pageNameCourt: "Chats de WhatsApp como prueba en juicio",
  pageNameRelationship: "Demuestra tu relación con chats",
  addToHomescreen: "añadir a la pantalla principal",
  people: "Personas",
  changeView: "Cambiar punto de vista",
  groupChat:
    "Seleccione el número de participantes para mostrar individualmente. Todos los demás se agrupan.",
  groupInfo:
    'Si selecciona "2", solo se muestran las dos personas con más mensajes\n        individualmente. Otros se agrupan como "Otros"',
  infoSec:
    '<b>No</b> se envían <b>datos</b> del chat a ningún servidor. Todo se ejecuta <b>localmente</b> en tu navegador para garantizar la privacidad. <a href="#faq-privacy" class="black--text">Lee más sobre la privacidad.</a>',
  infoPriv:
    'Este proyecto es de <b>código abierto</b> y todo el código es <b>público</b> en\n      <b>github</b>. <a\n        class="black--text"\n        target="_blank"\n        href="https://github.com/SpiritFour/whatsanalyze"\n      >\n        Compruébelo usted mismo.\n      </a>',
  examplePDF: "PDF de ejemplo de una exportación de chat:",
  exampleDataLabel: "Datos de ejemplo",
  haveALook:
    "Eche un vistazo a este gráfico de nuestra conversación, generado por whatsanalyze.com.",
  testimonialHeadline:
    "Analiza tus chats y\n      <strong> obtener información de primera mano sobre datos</strong>",
  jennifer:
    "Visualizar el chat de mis amigos reveló mucho sobre nuestra relación. Siempre pensé que yo era el que enviaba más mensajes. Realmente agradable ver todos esos datos divertidos sobre nuestra historia. Continúe y agregue imágenes más hermosas.",
  lara: "Increíble ver un historial completo de WhatsApp de un vistazo. Tengo chats que se remontan a varios años y ver cómo la relación se refleja en el chat es increíble. Me encanta que mis archivos no se carguen y que se ejecute directamente en mi navegador.",
  says: "dice",
  about: "Sobre nosotras",
  impressumLanguageNote:
    "El aviso legal, las condiciones de compra y suscripción, la información sobre el desistimiento y la política de privacidad son los originales alemanes jurídicamente vinculantes. Tras el texto alemán de las condiciones de compra y del desistimiento hay una traducción al inglés. Las demás condiciones de uso están en inglés.",
  withdrawal: {
    button: "Desistir del contrato aquí",
    title: "Desistir del contrato",
    metaDescription:
      "¿Has comprado Pro, Ultra o un PDF y has cambiado de idea? Desiste del contrato en línea en un plazo de 14 días. Recibirás un acuse de recibo por correo.",
    intro:
      "Tienes 14 días desde la compra para desistir, sin dar ningún motivo. Rellena el formulario y confírmalo. Recibirás enseguida un acuse de recibo por correo.",
    nameLabel: "Tu nombre",
    emailLabel: "Correo electrónico para el acuse de recibo",
    emailHint: "Mejor el que usaste para pagar, así encontramos tu compra.",
    purchaseLabel: "¿Qué compraste?",
    pdf: "Exportación en PDF",
    pdfNote:
      "Si antes de pagar aceptaste que el PDF se entregara de inmediato, el derecho de desistimiento terminó con ello. Aun así puedes enviar el formulario: revisamos cada caso.",
    referenceLabel: "ID de suscripción o fecha de compra (opcional)",
    referenceHint:
      "El ID empieza por «sub_» y está en tu correo de confirmación.",
    next: "Continuar",
    reviewTitle: "Revisa y confirma",
    change: "Cambiar algo",
    confirm: "Confirmar desistimiento",
    sending: "Enviando…",
    doneTitle: "Hemos recibido tu desistimiento",
    doneText: "Recibido el {time}. Enviamos un acuse de recibo a {email}.",
    doneNext:
      "Revisaremos tu compra y te responderemos por correo. Si te corresponde un reembolso, lo recibirás en un plazo de 14 días por el mismo medio con el que pagaste.",
    error:
      "No ha funcionado. Inténtalo de nuevo o envía tu desistimiento por correo a {email}. Es igual de válido.",
    cancelNote:
      "¿Solo quieres evitar el próximo cobro? Entonces cancela tu suscripción. Conservas el acceso hasta el final del periodo pagado.",
    infoLink: "Leer la información sobre el desistimiento",
  },
  cancellation: {
    button: "Cancelar contratos aquí",
    title: "Cancelar tu contrato",
    metaDescription:
      "Cancela WhatsAnalyze Pro o Ultra en línea, sin iniciar sesión. Recibirás enseguida una confirmación por correo.",
    contractLabel: "¿Qué contrato quieres cancelar?",
    referenceLabel: "ID de suscripción (opcional)",
    emailLabel: "Correo electrónico",
    emailHint:
      "Mejor el que usaste para pagar. La confirmación también se envía ahí.",
    kindLabel: "Tipo de cancelación",
    ordinary: "Cancelación ordinaria",
    goodCause: "Cancelación extraordinaria por causa justificada",
    reasonLabel: "Motivo de la cancelación",
    endLabel: "¿Cuándo debe terminar el contrato?",
    earliest: "Lo antes posible",
    onDate: "En una fecha concreta",
    dateLabel: "Fecha",
    confirm: "cancelar ahora",
    doneTitle: "Hemos recibido tu cancelación",
    doneText:
      "Recibida el {time}. Enviamos un correo a {email}. Léelo, por favor: indica cuándo termina tu contrato o qué necesitamos todavía de ti.",
    save: "Guardar cancelación",
    error:
      "No ha funcionado. Inténtalo de nuevo o envía tu cancelación por correo a {email}. Es igual de válida.",
    // /cancel-confirm, behind the link in the mail.
    confirmPage: {
      title: "¿Esta cancelación es tuya?",
      text: "Confirma que la cancelación es tuya. Solo entonces terminaremos tu suscripción, al final del periodo pagado. Sin tu confirmación, continúa sin cambios.",
      button: "Sí, he cancelado yo",
      doneTitle: "Listo, gracias",
      expired:
        "Este enlace ya no funciona o está incompleto. Puedes volver a enviar el formulario: con tu ID de suscripción no necesitas enlace; sin él recibirás uno nuevo. O responde a nuestro correo.",
      error:
        "No ha funcionado, así que todavía no se ha terminado nada. Inténtalo de nuevo o responde a nuestro correo.",
    },
  },
  checkoutConsent: {
    missing: "Marca esta casilla para continuar.",
    withdrawalInfo: "Información sobre el desistimiento",
    terms: "Condiciones de compra",
  },
  aboutPoints:
    "Somos un grupo de <b>amigos de la universidad</b>. Como hace poco todos dejamos WhatsApp y queríamos analizar cómo evolucionaron los chats a lo largo de los años. <br /> <br /> Como <b>estudiantes de Informática</b> son paranoicos y piensan que pueden hacer todo mejor, naturalmente queríamos construir una solución nosotros mismos, donde <b>ningún dato personal</b> se comparta o se haga público.",
  pdfCustomizeTitle: "¿Quieres otro estilo?",
  pdfCustomizeLink: "Personaliza este PDF: estilos, fuentes, portada y más →",
  pdfMadeLocally: "Creado en este dispositivo: tu chat nunca se sube.",
  pdfStatusCharts: "Dibujando tus gráficos…",
  voicePage: {
    title: "Transcribe mensajes de voz de tus chats",
    description:
      "Transcribe notas de voz de WhatsApp, Signal, Telegram, Facebook Messenger e Instagram con Pro. Lee las transcripciones en la vista previa y guárdalas en el PDF.",
    heroSubtitle:
      "Lee las notas de voz de tu chat como texto y guárdalas en el PDF. Con Pro.",
    example: {
      first: "Ya estoy en la estación. ¿Llevo algo para la cena?",
      second: "Solo un poco de pan, por favor. ¡La pasta está casi lista!",
    },
    pdfLink: "Transcripción de mensajes de voz",
    cta: "Abrir la herramienta de PDF",
    stepsTitle: "Cómo transcribir mensajes de voz",
    privacyTitle: "Transcripción en tu dispositivo",
    privacy:
      "El navegador procesa el audio en tu dispositivo. Elige el idioma hablado o deja que el modelo lo detecte.",
    courtNote:
      "El PDF de pruebas enumera los archivos originales. Usa el PDF de chat estándar para incluir las transcripciones en la conversación.",
    steps: {
      export: {
        title: "Exporta el chat con audio",
        text: "Sube el ZIP de la exportación con sus archivos de audio. Si contiene varias conversaciones, elige el chat que quieras.",
      },
      transcribe: {
        title: "Transcribe con Pro",
        text: "Abre la sección de mensajes de voz e inicia la transcripción. Mantén la pestaña abierta durante el proceso.",
      },
      review: {
        title: "Lee y guarda",
        text: "Revisa el texto debajo de cada nota de voz en la vista previa y descarga el PDF del chat con las transcripciones.",
      },
    },
  },
  voiceTranscript: {
    needsMedia:
      "Su audio no está cargado: este chat se restauró sin sus archivos. Vuelve a soltar la exportación (.zip con archivos) para transcribirlas.",
    title: "Notas de voz como texto",
    count: "Este chat tiene {count} notas de voz.",
    description:
      "Escribe en tu PDF lo que se dijo debajo de cada una. Se transcriben en este dispositivo, en español, inglés, alemán y muchos idiomas más: no se sube nada.",
    downloadNote:
      "La primera transcripción descarga un modelo de voz de unos {size} MB. Tu navegador puede reutilizarlo.",
    language: "Idioma",
    auto: "Detectar automáticamente",
    model: "Modelo",
    modelBase: "Estándar ({size} MB)",
    modelSmall: "Más preciso ({size} MB)",
    suggestAccurate:
      "Para francés, «Más preciso» comete más o menos la mitad de errores. La descarga es mayor y tarda más.",
    start: "Transcribir {count} notas de voz",
    unlock: "Desbloquear con Pro",
    stop: "Detener",
    downloading: "Descargando el modelo de voz… {percent} %",
    starting: "Iniciando el modelo de voz…",
    progress: "Transcribiendo la nota de voz {done} de {total}",
    estimating: "calculando el tiempo restante…",
    timeLeft: "quedan unos {time}",
    keepOpen:
      "Se ejecuta en este dispositivo. Deja esta pestaña abierta; lo hecho se guarda si te detienes.",
    done: "{count} de {total} notas de voz transcritas: están en tu PDF.",
    failed:
      "{count} notas de voz quedaron sin transcripción. Puedes reintentarlo o conservarlas como audio en el chat.",
    error:
      "La transcripción se detuvo inesperadamente. Vuelve a intentarlo o descarga el PDF sin ella.",
    promptTitle: "¿Incluir las notas de voz como texto?",
    promptBody:
      "{count} notas de voz aún no tienen transcripción. Se pueden transcribir en este dispositivo e imprimir lo que se dijo debajo de cada una.",
    promptYes: "Transcribir y descargar",
    promptNo: "Descargar sin ellas",
    counting: "Midiendo las notas de voz…",
    estimate:
      "{audio} de audio: normalmente unos {time} en un ordenador, más en un móvil. Verás cuánto falta.",
    seconds: "{count} s",
    minutes: "{count} min",
  },
  pdfStatusPreparing: "Preparando tus mensajes y fotos…",
  pdfStatusPages: "Maquetando las páginas… {percent} %",
  purchaseConfirming: "Pago recibido: confirmando tu compra…",
  purchaseBuilding: "¡Gracias! Creando tu PDF…",
  purchaseNeedsMedia: "Pagado. Un paso más para tus notas de voz",
  purchaseNeedsMediaHint:
    "Este chat volvió sin su audio. Vuelve a soltar la exportación (.zip con archivos): se transcriben las notas de voz y tu PDF se crea justo después.",
  purchaseReady: "Tu PDF está listo",
  purchaseReadyHint:
    "Se ha guardado en tu dispositivo. Puedes volver a descargarlo con «Descargar ahora».",
  purchaseFailed: "Tu pago se ha realizado, pero no se pudo crear el PDF",
  purchaseFailedHint: "Pulsa «Descargar ahora» para intentarlo de nuevo.",
  pdfPrintReadyHint:
    "Tu PDF está listo: toca de nuevo para imprimirlo o compartirlo.",
  pdfSaveOpen: "Guardar PDF",
  pdfSaveReadyHint:
    "Tu PDF está listo: toca de nuevo y luego «Guardar en Archivos».",
  purchaseReadyTapHint: "Pulsa «Guardar PDF» y luego «Guardar en Archivos».",
  pdfAssembling:
    "Juntando las páginas… en un chat largo puede tardar unos segundos.",
  waitingForPDF:
    "La generación del PDF puede tardar un tiempo, a veces hasta 10 minutos, dependiendo de su dispositivo. Por favor, tenga paciencia.",
  chatTimeline: "Cronología del Chat",
  messagesPerDay: "Mensajes por Día",
  messagesPer: "Mensajes por",
  person: "Persona",
  hour: "Hora",
  timeOfDay: "Hora del Día",
  month: "Mes",
  weekday: "Día de la Semana",
  wordCloud: "Nube de Palabras",
  downloadAllGraphs: "¡Descarga todos los gráficos a la vez!",
  shareWithFriends: "Compártelos con tus amigos, todo gratis sólo para ti ❤️️",
  downloadResults: "Descargar resultados",
  shareLinkCtaTitle: "Comparte tu análisis con un enlace",
  shareLinkCtaSubtitle:
    "Solo se comparten los gráficos de esta página. Tus mensajes no se suben y no pueden leerse desde el enlace.",
  shareLinkTitle: "Mi análisis de chat de WhatsApp",
  shareLinkCreateAndShare: "Crear enlace y compartir",
  shareLinkCreateAndCopy: "Crear enlace y copiar",
  shareLinkCopied: "Enlace copiado al portapapeles",
  shareLinkShared: "Enlace compartido",
  shareLinkError: "No se pudo crear el enlace. Inténtalo de nuevo.",
  shareLinkTooLarge:
    "Este análisis es demasiado grande para compartirlo como enlace. Puedes compartir los gráficos como imágenes.",
  shareLinkInviteText:
    "¡Mira cómo es nuestro chat! Analiza el tuyo también: se lee directamente en tu teléfono.",
  sharedHighlightsLoading: "Abriendo el análisis compartido…",
  sharedHighlightsMissing: "Este análisis no está disponible",
  sharedHighlightsErrorText:
    "Puede que el enlace esté incompleto o que el análisis se haya eliminado.",
  sharedHighlightsCtaTitle: "¿Tienes curiosidad por tu propio chat?",
  sharedHighlightsCtaText:
    "Analízalo en tu navegador. Tus mensajes se quedan en tu dispositivo, salvo que preguntes a la IA en la nube o los compartas.",
  sharedHighlightsCtaButton: "Analizar mi chat",
  socialCardOverviewKicker: "Nuestro chat",
  socialCardOverviewTitle: "Toda la historia en números",
  socialCardMessages: "Mensajes",
  socialCardDays: "Días",
  socialCardPeople: "Personas",
  socialCardPerDay: "Al día",
  socialCardDuelKicker: "El duelo",
  socialCardDuelTitle: "¿Quién habla más?",
  socialCardRankingKicker: "La clasificación",
  socialCardRankingTitle: "¿Quién habla más?",
  socialCardVoiceNotes: "Notas de voz",
  socialCardClockKicker: "A todas horas",
  socialCardClockTitle: "Búho nocturno vs. madrugador",
  socialCardNightOwl: "Búho nocturno",
  socialCardEarlyBird: "Madrugador",
  socialCardEmojiKicker: "Podio de emojis",
  socialCardEmojiTitle: "Emojis más usados",
  socialCardWordsKicker: "Palabras propias",
  socialCardWordsTitle: "Palabras que solo usan ellos",
  socialCardShowAll: "Ver todos ({count})",
  socialCardMore: "+{count} más",
  lookingFor: "Buscando",
  pdfDownload: "Descarga de PDF",
  loadingMedia:
    "Cargando tus <span>imágenes</span>, <span>videos</span> y <span>documentos</span>",
  downloadFreePreviewPDF: "Descargar <b>vista previa gratuita</b> del PDF",
  downloadFullChatPDF: "Descargar <b>PDF completo</b> del chat",
  downloadExcerptPDF: "Descargar <b>extracto</b> en PDF",
  popupTitle: "Desbloquea el PDF completo",
  popupSubtitle: "Suscríbete para todos tus chats, o paga una vez por este.",
  popupInfo:
    "Pago seguro con Stripe. El PDF se descarga en cuanto se confirma el pago.",
  downloadNow: "Descargar ahora",
  bestValue: "Recomendado",
  popupFirstMonth: "primer mes",
  popupSubscriptionPerk:
    "La lectura completa de la IA y el coach de IA para cada chat, y PDFs completos de todos.",
  popupSubscriptionTerms: "Después {price}/mes. Cancela cuando quieras.",
  popupSubscriptionMore: "Ver todo lo que incluye Pro",
  popupOneTimePerk: "Solo este chat. Sin cuenta ni suscripción.",
  closeButton: "Cerrar",
  pricingTitle: "Elige tu plan",
  pricingSubtitle: "Selecciona un plan que se adapte a tus necesidades.",
  freeTierTitle: "Nivel Gratuito",
  freeTierDescription: "Resultados limitados y descarga de vista previa única.",
  chooseFreeTier: "Elige Gratis",
  oneTimeTitle: "Pago Único",
  oneTimeDescription:
    "Descarga un informe PDF completo de tu chat. Por solo {price}.",
  chooseOneTime: "Comprar ahora",
  subscriptionTitle: "Suscripción Mensual",
  subscriptionDescription:
    "La lectura completa de la IA y el coach para cada chat, y PDFs completos ilimitados. El primer mes por {price}, luego {monthlyPrice} al mes.",
  subscriptionPriceFirstMonth: "{price} Primer Mes",
  subscriptionPriceAfter: "{price}/mes",
  chooseSubscription: "Suscríbete ahora",
  then: "luego",
  toolsHub: {
    supportTitle: "Esto suena serio. No tienes que afrontarlo solo/a.",
    supportText:
      "Si tú u otra persona estáis en peligro, llama ahora al número de emergencias local (112 en Europa). Para apoyo gratuito y confidencial, busca una línea de ayuda de tu país en findahelpline.com (en España: 024).",
    headerTools: "Herramientas",
    seoTitle: "Herramientas y utilidades para WhatsApp – WhatsAnalyze",
    seoDescription:
      "Explora herramientas individuales y rápidas para chats de WhatsApp. Desde inactividad y conteo de mensajes hasta latencias de respuesta: en tu navegador, con IA en la nube opcional.",
    ogTitle: "Herramientas y utilidades para WhatsApp – WhatsAnalyze",
    ogDescription:
      "Herramientas específicas para WhatsApp. Revisa quién envió el último mensaje, cuenta mensajes y analiza pausas sin subir datos.",
    heroEyebrow: "Herramientas y utilidades para WhatsApp",
    heroTitle: "Herramientas específicas para tus chats de WhatsApp",
    heroSubtitle:
      "Herramientas rápidas y enfocadas que leen tu chat en tu navegador. Responde preguntas específicas sobre tus conversaciones. Solo la IA en la nube, si le preguntas, recibe fragmentos.",
    heroCta: "Abrir rastreador de inactividad",
    heroNote:
      "Estadísticas en el navegador · IA en la nube opcional · Gratis y de código abierto",
    heroCardBadge: "Herramienta activa",
    heroCardTitle: "¿Quién escribió al final?",
    heroCardDesc:
      "Calcula la duración del silencio, los tiempos de respuesta y descubre las pausas más largas en tu conversación.",
    heroCardBtn: "Probar rastreador de inactividad →",
    sectionToolsEyebrow: "Herramientas disponibles y próximas",
    sectionToolsTitle: "Elige qué deseas medir",
    sectionToolsText:
      "Cada herramienta se ejecuta directamente en tu navegador. Sin registros ni subida de datos a servidores.",
    toolInactivityTitle: "Inactividad y última respuesta",
    toolInactivityText:
      "Descubre quién envió el último mensaje, calcula el tiempo de silencio, las respuestas y las pausas.",
    toolAiTitle: "Analizador de chats con IA",
    toolAiText:
      "Deja que la IA describa tu chat: el papel de cada persona, cómo os relacionáis, vuestros temas y mejores momentos. En tu dispositivo o en la nube.",
    toolPdfTitle: "Chat de WhatsApp a PDF",
    toolPdfText:
      "Tu chat tal como se ve en tu móvil: iPhone o Android, claro u oscuro, o ahorrando tinta para papel. Míralo, imprímelo o descarga el PDF.",
    toolCourtTitle: "PDF de prueba judicial",
    toolCourtText:
      "Formatea chats de WhatsApp en transcripciones PDF válidas en juicio con marcas de tiempo exactas.",
    toolRelationshipTitle: "Prueba de relación para visado",
    toolRelationshipText:
      "Genera cronogramas verificados y gráficos de frecuencia de mensajes para solicitudes de inmigración.",
    toolCounterTitle: "Contador de mensajes y líneas",
    toolCounterText:
      "Cuenta líneas, volumen de mensajes por persona y porcentajes de participación en chats.",
    toolVocabularyTitle: "Contador de palabras y vocabulario",
    toolVocabularyText:
      "Descubre el total de palabras, longitud promedio de oraciones y riqueza de vocabulario.",
    toolHeatmapTitle: "Horas pico y mapa de calor",
    toolHeatmapText:
      "Analiza cuándo se concentran los mensajes a lo largo de las 24 horas y compara patrones de día y noche.",
    toolViewerTitle: "Visor y buscador de chats",
    toolViewerText:
      "Abre un chat exportado y léelo como en la app. Busca, filtra por persona o fecha y salta a cualquier día.",
    previousTool: "Herramienta anterior ({group})",
    nextTool: "Herramienta siguiente ({group})",
    openTool: "Abrir herramienta",
    comingSoon: "Próximamente",
    sectionPillarsEyebrow: "Privacidad por diseño",
    sectionPillarsTitle: "Por qué importan las herramientas 100 % locales",
    sectionPillarsText:
      "Tus conversaciones personales son privadas. Por eso tu chat se queda en tu dispositivo, salvo que preguntes a la IA en la nube o lo compartas.",
    pillar1Title: "100 % privacidad en el navegador",
    pillar1Text:
      "Las estadísticas y los PDF se crean localmente en tu dispositivo. Solo si preguntas a la IA en la nube se envían fragmentos del chat.",
    pillar2Title: "Sin configuración, resultados instantáneos",
    pillar2Text:
      "Sin crear cuenta ni instalar aplicaciones. Suelta tu archivo exportado y mira las métricas en milisegundos.",
    pillar3Title: "Código abierto y verificable",
    pillar3Text:
      "Código transparente y auditable en GitHub. Tus comunicaciones privadas permanecen siempre bajo tu control.",
    sectionStepsEyebrow: "Cómo funciona",
    sectionStepsTitle: "De la exportación de chat a resultados en segundos",
    step1Title: "Exportar chat de WhatsApp",
    step1Text:
      "Exporta cualquier chat individual o grupal sin archivos multimedia en WhatsApp desde tu teléfono.",
    step2Title: "Elegir microherramienta",
    step2Text:
      "Selecciona la pregunta que deseas responder: inactividad, conteo de mensajes o tiempo de respuesta.",
    step3Title: "Obtener respuestas al instante",
    step3Text:
      "Revisa tus métricas al momento o pasa con un solo clic al analizador completo de WhatsApp.",
    guideLink: "Guía detallada para exportar WhatsApp",
    ctaTitle: "¿Prefieres ver todo en un solo panel?",
    ctaButton: "Iniciar analizador completo de WhatsApp",
    ctaNote:
      "Analiza gráficos, nubes de palabras, historias tipo Wrapped y genera hermosos libros en PDF.",
    disclaimer:
      "WhatsAnalyze es un proyecto de código abierto independiente y no está afiliado, respaldado ni patrocinado por WhatsApp o Meta.",
    analyticsGroupTitle: "Análisis y métricas de chat",
    analyticsGroupDesc:
      "Herramientas rápidas y privadas en navegador para medir dinámicas, mensajes, vocabulario y horarios.",
    courtGroupTitle: "Exportaciones PDF y pruebas legales",
    courtGroupDesc:
      "Transcripciones en PDF válidas en juicios y cronogramas de relación verificados para visados y tribunales.",
    situationsGroupTitle: "Entiende qué está pasando",
    toolSameFightText:
      "Mira qué se repite en vuestras discusiones y encuentra ideas para hablar de otra forma.",
    toolTextingFirstText:
      "Quién empieza vuestras conversaciones y lo rápido que responde cada uno.",
    toolLosingInterestText:
      "Tiempos de respuesta, los silencios más largos y en qué punto estáis, con calma.",
    toolWhatToReplyText:
      "Convierte tu borrador en una respuesta más tranquila y clara que siga sonando a ti.",
    toolNewYearText:
      "Una lista de propósitos para cada uno y para los dos juntos, a partir de lo que vuestro chat muestra de verdad.",
  },
  homeLanding: {
    // The hero title; {messenger} is heroMessenger, a line of its own
    // that names each supported app in turn
    // (components/landing/MessengerWord.vue).
    heroTitle: "Analiza tu {messenger}",
    heroMessenger: "chat de {messenger}",
    worksWith: "Funciona con",
    howToExport: "Cómo exportar un chat de {messenger}",
    wrappedButton: "Ver tu historia",
    wrappedNav: "Wrapped — Tu chat como historia",
    heroEyebrow: "Analizador de chats de WhatsApp",
    heroSubtitle:
      "Descubre quién escribe más, cuándo y sobre qué. Tu chat se lee en tu navegador y se queda en tu dispositivo, salvo que preguntes a la IA en la nube o lo compartas.",
    resultsEyebrow: "Tu chat",
    resultsTitle: "Tu análisis",
    sampleResultsTitle: "Análisis del chat de ejemplo",
    sampleOwnChat: "Probar con tu chat",
    previewEyebrow: "Esto es lo que obtienes",
    previewTitle: "Estos gráficos cuentan tu historia",
    previewFree: "Gratis, 100 % privado en tu dispositivo.",
    previewText:
      "Mensajes por hora, reparto de la conversación, nubes de palabras, datos curiosos y más.",
    statsHowTitle: "Estadísticas de tu chat sin subirlo",
    statsHowText:
      "Tu navegador lee el archivo y hace todos los cálculos. Tu chat se queda en tu dispositivo.",
    statsHow1Title: "Calculado en tu dispositivo",
    statsHow1Text:
      "Tu chat se abre y se analiza directamente en tu navegador. Para las estadísticas no lo lee ningún servidor ni ninguna IA.",
    statsHow2Title: "Todos los gráficos gratis",
    statsHow2Text:
      "Quién escribe más, cuándo escribís, vuestras palabras y emojis, datos curiosos y más. Sin necesidad de cuenta.",
    statsHow3Title: "Para cualquier chat",
    statsHow3Text:
      "Parejas, mejores amigos, familia o grupos, de WhatsApp, Instagram, Telegram y otras apps de mensajería.",
    wrappedEyebrow: "Nuevo este año",
    pdfEyebrow: "Exportar a PDF",
    pdfText:
      "Convierte toda la conversación en un documento limpio y listo para imprimir: las estadísticas delante y cada mensaje detrás.",
    pressTitle: "Con la confianza de la prensa y de quienes nos leen",
    faqEyebrow: "Conviene saberlo",
    aboutEyebrow: "Quiénes somos",
    ctaTitle: "¿Listo para ver tu propio chat?",
    // The feature row along the foot of the home page's first screen
    // (components/landing/HomeFeatures.vue)
    features: {
      label: "Lo que obtienes",
      pdfTitle: "Chat en PDF",
      pdfText: "Cada mensaje, listo para imprimir y guardar.",
      aiEyebrow: "Idea de regalo con IA",
      aiQuestion: "¿Cuál sería el mejor regalo para tu compañero de chat?",
      aiCta: "Pregunta a la IA",
      chartsTitle: "Gráficos y estadísticas",
      chartsText: "Quién escribe más, cuándo y sobre qué.",
      newYearEyebrow: "Repaso de Año Nuevo con IA",
      newYearQuestion: "Crea propósitos de Año Nuevo para tu relación",
      newYearCta: "Pregunta a la IA",
    },
  },
  metaJsonRequired:
    "Selecciona JSON al solicitar la exportación en Facebook, Messenger o Instagram y abre el archivo JSON o ZIP.",
  telegramJsonRequired:
    "Elige el formato JSON en Telegram Desktop y sube result.json o la carpeta de exportación comprimida.",
  // components/ChatUploadBox.vue: something else than a chat was picked.
  wrongFile: {
    photo: "Eso es una foto o captura de pantalla, no un archivo de chat.",
    video: "Eso es un vídeo, no un archivo de chat.",
    audio: "Eso es un audio, no un archivo de chat.",
    pdf: "Eso es un PDF, no un archivo de chat.",
    metaHtml: "Esta exportación es HTML, pero necesitamos JSON.",
    metaHtmlNext:
      "Solicítala de nuevo: Exportar tu información → Crear exportación → Exportar al dispositivo. Pon el formato en JSON, no en HTML, antes de iniciar la exportación.",
    brokenZip: "Este archivo ZIP no se puede abrir. Puede que esté incompleto.",
    brokenZipNext:
      "Exporta el chat de nuevo, espera a que el archivo se guarde del todo y elígelo aquí.",
    noChatZip: "En este archivo ZIP no hay ningún chat.",
    nextWhatsapp:
      "En WhatsApp, abre el chat, elige Exportar chat, guarda el archivo y elígelo aquí.",
    next: "Exporta el chat desde {messenger}, guarda el archivo y elígelo aquí.",
    showSteps: "Mira cómo exportarlo",
    pickAnother: "Elegir otro archivo",
  },
  toolDropzone: {
    localEngine: "MOTOR LOCAL EN NAVEGADOR",
    zeroCloud: "SIN TRANSMISIÓN A LA NUBE",
    private: "100 % PRIVADO",
    aiCloud: "IA EN LA NUBE: SOLO ANONIMIZADO",
    aiTraining: "NO SE USA PARA ENTRENAR",
    dropTitle: "Arrastra aquí tu exportación de WhatsApp",
    dropSubtitle:
      "Exportaciones de WhatsApp, Signal, Telegram, Facebook Messenger, Instagram, LINE y KakaoTalk",
    selectFile: "Seleccionar archivo de chat",
    trySample: "Probar con chat de ejemplo",
    sampleFailed:
      "No se ha podido cargar el chat de ejemplo. Comprueba tu conexión e inténtalo de nuevo.",
    analyzingTitle: "Analizando pausas de la conversación...",
    analyzingSubtitle:
      "Calculando marcas de tiempo, latencias y patrones de actividad",
    switchFile: "Cambiar archivo",
    messagesAnalyzedIn: "{count} mensajes • analizados en {time} ms",
    messagesRestored: "{count} mensajes • sin volver a subirlo",
    dismiss: "Cerrar",
    exportHelp: {
      open: "¿Cómo consigo el archivo del chat?",
      title: "Consigue el archivo de tu chat de {messenger}",
      intro:
        "Tarda un minuto. Sigue los pasos en tu móvil y vuelve a esta página.",
      remember:
        "Al guardar el archivo, fíjate en la carpeta, por ejemplo En mi iPhone o Descargas. En un momento lo eliges desde ahí.",
      cantFind: "¿No encuentras el archivo?",
      tipIphone:
        "iPhone: toca Seleccionar archivo de chat, luego Explorar, y abre la carpeta donde lo guardaste. Un archivo de iCloud Drive se descarga al tocarlo.",
      tipUnzipped:
        "Si tu móvil descomprimió el archivo, abre la carpeta y elige el archivo .txt que hay dentro.",
      tipAndroid:
        "Android: busca en Descargas. O añade esta web a tu pantalla de inicio; así puedes compartir la exportación directamente con WhatsAnalyze.",
      tipComputer:
        "En el ordenador: exporta en el móvil, envíate el archivo (correo, AirDrop o una nube), guárdalo y arrástralo a la casilla.",
      afterError: "¿No sabes qué archivo elegir? Mira cómo exportarlo",
      close: "Cerrar",
      introOther: "Sigue los pasos en la app y vuelve a esta página.",
      platforms: {
        iphone: "iPhone",
        android: "Android",
        phone: "En el móvil",
        computer: "En el ordenador",
      },
      jsonFormat:
        "Pon el formato en JSON, no en HTML. No podemos abrir una exportación en HTML, y una nueva puede tardar días.",
      guides: {
        signal: {
          iphone: [
            "Abre Signal, toca tu foto de perfil arriba a la izquierda y luego Ajustes.",
            "Toca Chats, luego Exportar chats, y confirma con Face ID, Touch ID o tu código.",
            "Elige exportar sin archivos multimedia. Con multimedia se conservan fotos y notas de voz.",
            "Elige una carpeta en la app Archivos, por ejemplo En mi iPhone, y confírmala.",
            "Cuando termine la exportación, vuelve aquí, toca Seleccionar archivo de chat y abre la carpeta signal-export.",
            "Elige main.jsonl y luego el chat que quieras. La exportación contiene todos tus chats; solo se analiza el que elijas.",
          ],
          android: [
            "Abre Signal, toca tu foto de perfil y luego Ajustes.",
            "Toca Chats, luego Exportar historial de chats, y desbloquea con tu huella, tu cara o el bloqueo de pantalla.",
            "Elige exportar sin archivos multimedia. Con multimedia se conservan fotos y notas de voz.",
            "Elige la carpeta Descargas y permite que Signal la use.",
            "Cuando termine la exportación, vuelve aquí, toca Seleccionar archivo de chat y abre la carpeta signal-export en Descargas.",
            "Elige main.jsonl y luego el chat que quieras. ¿No ves Exportar historial de chats? Actualiza Signal en Play Store.",
          ],
        },
        telegram: {
          computer: [
            "Telegram solo exporta chats en Telegram Desktop (desktop.telegram.org), en el ordenador. Instálalo e inicia sesión.",
            "Abre el chat y elige ⋮ → Exportar historial del chat.",
            "En el formato, elige JSON legible por máquina. Añade fotos o notas de voz si las quieres.",
            "Haz clic en Exportar y espera a que termine.",
            "Vuelve aquí y elige result.json. Para conservar los archivos multimedia, comprime la carpeta completa y elige el ZIP.",
          ],
        },
        facebook: {
          any: [
            "En Facebook, abre el Centro de cuentas desde la configuración, o ve a accountscenter.facebook.com en el navegador.",
            "Elige Tu información y permisos → Exportar tu información. Algunas cuentas muestran Descargar tu información.",
            "Elige Crear exportación, tu perfil de Facebook y luego Exportar al dispositivo.",
            "Selecciona Mensajes y el intervalo de fechas, y pon el formato en JSON, no en HTML. Después elige Iniciar exportación.",
            "Facebook prepara el archivo y te avisa cuando está listo, lo que puede tardar. Después descarga el ZIP.",
            "Vuelve aquí, elige el ZIP y luego la conversación.",
          ],
        },
        instagram: {
          any: [
            "En Instagram, abre tu perfil, toca ☰ y abre el Centro de cuentas, o ve a accountscenter.instagram.com en el navegador.",
            "Elige Tu información y permisos → Exportar tu información. Algunas cuentas muestran Descargar tu información.",
            "Elige Crear exportación, tu perfil de Instagram y luego Exportar al dispositivo.",
            "Selecciona Mensajes y el intervalo de fechas, y pon el formato en JSON, no en HTML. Después elige Iniciar exportación.",
            "Instagram prepara el archivo y te avisa cuando está listo, lo que puede tardar. Después descarga el ZIP.",
            "Vuelve aquí, elige el ZIP y luego la conversación.",
          ],
        },
        line: {
          phone: [
            "Abre la conversación en LINE y toca ≡ arriba.",
            "Toca Ajustes → Exportar historial de chat. Algunas versiones muestran Otros ajustes → Exportar historial de chat.",
            "Guarda el archivo .txt en tu móvil o envíatelo.",
            "Vuelve aquí, toca Seleccionar archivo de chat y elige el archivo .txt.",
          ],
        },
        kakaotalk: {
          phone: [
            "Abre la sala de chat en KakaoTalk, toca ≡ y luego el icono ⚙.",
            "Toca Exportar mensajes. Solo texto genera un archivo .txt; si guardas todos los mensajes, las fotos y los vídeos van en un ZIP.",
            "Guarda el archivo en tu móvil o envíatelo.",
            "Vuelve aquí, toca Seleccionar archivo de chat y elige el .txt o el ZIP.",
          ],
          computer: [
            "KakaoTalk para Windows exporta una sala de chat como archivo .txt y KakaoTalk para Mac como .csv.",
            "Exporta la sala de chat en la app y arrastra el archivo a la casilla de aquí.",
          ],
        },
      },
    },
  },
  chatChooser: {
    title: "¿Qué chat?",
    intro:
      "Esta exportación contiene varios chats. Elige el que quieres abrir: se queda en este dispositivo.",
    messages: "{count} mensajes",
  },
  uploadFlow: {
    cloudPrivateLine: "IA en la nube · Anonimizado",
    skip: "Ir a subir",
    reportTitle: "Mira las estadísticas de tu chat de {messenger}",
    direct: "Haz clic para subir directamente",
    showSample: "Ver primero un ejemplo",
    optionalAiPrivateLine: "Privado en tu dispositivo · IA en la nube opcional",
    privateLine: "100 % privado – no se sube nada",
    aiPrivateLine: "IA gratis en tu dispositivo · IA en la nube opcional",
    tryNow: "Analiza tu chat ahora",
    titles: {
      viewer: "Abre y lee tu chat de {messenger}",
      beforeSwitch: "Guarda tu chat de {messenger} en PDF antes de cambiarte",
      voice: "Convierte tus notas de voz de {messenger} en texto",
      ai: "Obtén tu informe de IA de {messenger}",
      pdf: "Convierte tu chat de {messenger} en PDF",
      court: "Obtén tu chat de {messenger} como PDF de prueba",
      words: "Cuenta las palabras de tu chat de {messenger}",
      messages: "Cuenta los mensajes de tu chat de {messenger}",
      heatmap: "Mira las horas punta de tu chat de {messenger}",
      inactivity: "Obtén tu informe de inactividad de {messenger}",
      textingFirst: "Mira quién escribe primero en tu chat de {messenger}",
      losingInterest: "Compara los tiempos de respuesta en {messenger}",
      whatToReply: "Escribe una respuesta a un mensaje de {messenger}",
      sameFight: "Detecta los patrones de las discusiones en {messenger}",
      brandon: "Compara cómo escribe cada uno en {messenger}",
      wrapped: "Obtén tu {messenger} Wrapped",
      newYear: "Encuentra propósitos de Año Nuevo en tu chat de {messenger}",
    },
    ctas: {
      viewer: "Abrir mi chat",
      beforeSwitch: "Guardar mi chat en PDF",
      voice: "Transcribir mis notas de voz",
      ai: "Analizar mi chat con IA",
      pdf: "Crear mi PDF",
      court: "Crear mi PDF de prueba",
      wrapped: "Crear mi Wrapped",
    },
    ctaAnother: "Usar otro chat",
    sample: "Ver un chat de ejemplo",
    sampleWrapped: "Ver un Wrapped de ejemplo",
    progress: "{step} de {total}",
    back: "Atrás",
    close: "Cerrar",
    appTitle: "¿De dónde es tu chat?",
    appText: "Te mostramos cómo conseguir el archivo.",
    stepsTitle: "Consigue el archivo de tu chat de {messenger}",
    haveFile: "Ya tengo el archivo",
    pickTitle: "Elige el archivo de tu chat",
    pickText: "El archivo que acabas de guardar.",
    stepsAgain: "Ver los pasos otra vez",
    privacy:
      "Se lee en tu navegador. Tu chat se queda en tu dispositivo, salvo que preguntes a la IA en la nube o lo compartas.",
    reading: "Leyendo {count} mensajes…",
    read: "{count} mensajes leídos",
  },
  whoAreYou: {
    title: "¿Quién eres tú?",
    text: "Para que tus mensajes aparezcan como tuyos: en el chat, el PDF, la IA y Wrapped. Solo en este dispositivo.",
    textReply:
      "Para que la respuesta se escriba como tuya. Solo en este dispositivo.",
    skip: "Omitir",
  },
  // The hub (pages/chats.vue): every saved chat and what was done with it
  hub: {
    resultsMissing:
      "Este chat no está guardado en este dispositivo. Vuelve a subirlo para ver sus resultados.",
    seoTitle: "Tus chats",
    lead: "1 chat, guardado en este dispositivo | {n} chats, guardados en este dispositivo",
    leftOff: "Donde lo dejaste",
    continue: "Continuar",
    messages: "{count} mensajes",
    chipReadings: "1 análisis | {n} análisis",
    chipQuestions: "1 pregunta | {n} preguntas",
    chipPictures: "1 imagen | {n} imágenes",
    chipPdfs: "1 PDF | {n} PDF",
    addTitle: "Añadir un chat",
    addText:
      "Suelta un chat exportado. Se guarda en este dispositivo, como cada subida.",
    storage: "Almacenamiento y privacidad",
    empty:
      "Todavía no hay chats guardados en este dispositivo. Sube uno y aparecerá aquí.",
    youAre: "Eres {name}",
    askTitle: "Pregunta a tu chat",
    askText: "Tu pregunta abre el análisis con IA de este chat.",
    askLabel: "Tu pregunta",
    askPlaceholder: "¿Cuándo…?",
    askButton: "Preguntar",
    tileReading: "Análisis con IA",
    tileReadingLatest: "El último, del {date}",
    tileReadingNone: "Deja que la IA lea este chat",
    tileStats: "Cifras",
    tileStatsText: "Gráficos y estadísticas",
    tilePdf: "PDF",
    tilePdfText: "El chat como documento",
    tileWrapped: "Wrapped",
    tileWrappedText: "Tu año como historia",
    everything: "Todo hasta ahora",
    everythingText: "Vuelve a abrir cualquier cosa.",
    undated: "Sin fecha guardada",
    itemFirstUpload: "Primera subida",
    itemUpload: "Nueva exportación",
    itemUploadTitle: "{count} mensajes, {range}",
    itemReading: "Análisis",
    itemCoach: "Pregunta",
    itemCoachMore:
      "1 pregunta más en esta conversación | {n} preguntas más en esta conversación",
    itemPicture: "Imagen para compartir",
    itemPictureTitle: "La imagen de tu análisis",
    itemWrapped: "Wrapped",
    itemWrappedTitle: "Wrapped {year} creado",
    itemPdf: "PDF",
    itemCourt: "Documento judicial",
    itemVisa: "Documento para el visado",
    itemPdfPreview: "Vista previa gratis, {range}",
    itemPdfFull: "PDF completo, {range}",
    itemVoice: "Mensajes de voz",
    itemVoiceTitle: "Transcritos a texto",
    itemReplyTitle: "Ayuda para responder con todo el chat",
    known: "Lo que sabemos hasta ahora",
    knownText:
      "Se usa en cada respuesta y lectura en la nube de este chat, anonimizado como el chat. Puedes corregirlo o quitarlo.",
    knownEmpty:
      "Todavía nada. Lo que una lectura de IA descubra sobre este chat aparecerá aquí.",
    knownManage: "Gestionar",
    knownDone: "Listo",
    knownFromReading: "De la lectura del {date}",
    knownByYou: "Añadido por ti",
    knownRemove: "Quitar",
    knownEdit: "Corregir este hallazgo",
  },
  chatUpdate: {
    title: "Este es tu chat con {name}",
    text: "{count} mensaje nuevo desde el {date}. | {count} mensajes nuevos desde el {date}.",
    kept: "Tus análisis, conversaciones e imágenes se conservan.",
    renamed:
      "«{name}» es «{saved}» en el chat guardado: la misma persona, y conserva ese nombre.",
    update: "Actualizar {name}",
    separate: "Guardar como chat aparte",
  },
  library: {
    toResults: "Todos los resultados",
    saved: "Guardado en este dispositivo",
    dontKeep: "No guardar",
    notKept: "No guardado en este dispositivo",
    keep: "Guardarlo",
    notKeptUnavailable:
      "Este navegador no lo permite aquí, por ejemplo en una ventana privada. El chat sigue abierto hasta que cierres esta pestaña.",
    notKeptFull:
      "El almacenamiento de este dispositivo está lleno. El chat sigue abierto hasta que cierres esta pestaña.",
    panelOpen: "Qué se guarda en este dispositivo",
    yourChats: "Tus chats",
    open: "Abrir",
    more: "Más opciones",
    continueIn: "Seguir en {tool}",
    forget: "Olvidar",
    forgetConfirm: "¿Olvidar «{name}» en este dispositivo?",
    cancel: "Cancelar",
    showAll: "Ver todos ({count})",
    peopleMore: "{names} y {count} más",
    openedAgo: "abierto {time}",
    useSaved: "Usar un chat guardado",
    useAnother: "Usar otro chat guardado",
    runOnChat: "Pruébalo con tu chat con {name}",
    runOnGroup: "Pruébalo con {name}",
    offerNote: "Guardado en este dispositivo · sin volver a subirlo",
    panelTitle: "Guardado en este dispositivo",
    panelIntro:
      "Tus chats se guardan en este navegador para que puedas volver a ellos sin subirlos de nuevo. Se quedan en este dispositivo, salvo que preguntes a la IA en la nube o los compartas, y nunca se guardan en nuestros servidores.",
    panelShared:
      "Cualquiera que use este navegador puede abrirlos. En un dispositivo compartido, olvídalos cuando termines.",
    forgetThis: "Olvidar este chat",
    storageTitle: "Almacenamiento",
    storageChats: "Tus chats guardados ocupan {size}.",
    storageSite:
      "Todo lo que este sitio guarda aquí: {used} de {quota} disponibles.",
    persisted: "Este navegador los conserva de forma fiable.",
    notPersisted:
      "Este navegador puede borrarlos si se queda sin espacio o tras semanas sin visitas.",
    persistButton: "Pedir al navegador que los conserve",
    persistDenied:
      "El navegador ha decidido no hacerlo. Un archivo de copia de seguridad es la copia que siempre está a salvo.",
    iosHint:
      "En iPhone y iPad, Safari borra los datos de un sitio tras unas semanas sin visitas. Para conservar tus chats, añade WhatsAnalyze a la pantalla de inicio: toca Compartir y luego «Añadir a pantalla de inicio».",
    backupTitle: "Copia de seguridad",
    backupText:
      "Descarga todos tus chats guardados en un solo archivo. Para restaurarlos, suelta el archivo en este panel o en cualquier casilla de subida.",
    backupDownload: "Descargar copia",
    backupRestore: "Restaurar una copia",
    backupDownloaded: "Chats en la copia: {count}",
    backupRestored: "Chats restaurados de la copia: {count}",
    backupInvalid: "Este archivo no es una copia de seguridad de WhatsAnalyze.",
    forgetTitle: "Olvidar",
    autoForget: "Olvidar los chats que no se abran en 90 días",
    autoForgetText:
      "Se comprueba cada vez que vuelves. Un navegador no puede borrar nada mientras el sitio está cerrado.",
    forgetAll: "Olvidarlo todo",
    forgetAllConfirm:
      "¿Olvidar todos los chats, análisis y conversaciones guardados en este dispositivo? No se puede deshacer.",
    readingsTitle: "Análisis anteriores",
    readingGeneral: "Análisis general",
    ranLocal: "En este dispositivo",
    ranCloud: "Nube",
    ranPreview: "Vista previa en la nube",
  },
  // The AI examples on the landing pages (components/ai/AiExamples.vue)
  aiExamples: {
    title: "¿Le gustas? Pregúntale a tu chat.",
    text: "Chat de ejemplo abajo.",
    where:
      "El análisis con IA se hace gratis en tu dispositivo o con la IA en la nube, más potente (Pro).",
    pick: "Elige una pregunta",
    asks: "{name} pregunta",
    sample: "Chat de ejemplo",
    open: "Ver el análisis completo",
    openCharts: "Mostrar todos los gráficos",
    note: "Esta es una lectura Pro completa de la IA en la nube. Sin Pro, recibes una vista previa gratis, con la respuesta y los primeros gráficos, o una lectura completa pero más sencilla con IA en tu dispositivo.",
  },
  // The two views of the results (components/charts/Results.vue)
  resultsTabs: {
    label: "Tus resultados",
    statistics: "Estadísticas",
    ai: "Análisis con IA",
  },
  askAiCard: {
    sent: "Al elegir una pregunta, el chat se envía a la IA (Anthropic u OpenAI), anonimizado antes en tu dispositivo.",
    title: "Pregúntale a la IA sobre este chat",
    text: "Más allá de los números: deja que la IA lea este chat y responda tu pregunta. Primero se anonimiza en tu dispositivo, sin volver a subirlo.",
  },
  // The lens card on the analyzer results (components/charts/ResultsLenses.vue)
  resultsLenses: {
    title: "Míralo más de cerca",
    text: "Respondido a partir de la hora de cada mensaje, contado en tu dispositivo.",
  },
  toolsAi: {
    autoSend: "Enviando a la IA en {n} s",
    autoSendCancel: "Cancelar",
    // A reading sent to the other person in the chat (AiSendReading.vue, AiSentReading.vue)
    sendButton: "Enviar a {name}",
    sendButtonAnyone: "Enviar este análisis",
    sendPreparing: "Creando el enlace privado…",
    sendPreviewMessage: "Tu mensaje de WhatsApp para {name}",
    sendPreviewPage: "Lo que verá {name} al abrir el enlace",
    sendWhatsApp: "Enviar por WhatsApp",
    sendBack: "Volver",
    sendDone:
      "Se está abriendo WhatsApp: elige allí tu chat con {name} y envíalo.",
    shareTitle: "Pasa este análisis",
    shareTextPlain: "Envía el análisis completo como enlace privado.",
    shareButton: "Compartir enlace",
    shareCopy: "Copiar enlace",
    shareCopiedCard:
      "Enlace copiado. Pégalo en un chat y la tarjeta aparecerá como vista previa.",
    shareDrawing: "Dibujando tu tarjeta…",
    shareRetry: "Reintentar",
    shareCardRefused: "Este chat no se puede dibujar, pero el enlace funciona.",
    sharePrivacyCard:
      "Cualquiera con el enlace ve la imagen y su frase durante 30 días. El análisis en sí sigue cifrado de extremo a extremo.",
    sharePrivacyPlain:
      "El enlace está cifrado de extremo a extremo: solo quien tenga el enlace completo puede abrirlo.",
    shareMessage: "Lo que una IA ve en nuestro chat:",
    sharePreviewAbout:
      "Una IA leyó nuestro chat: quién es quién, cómo hablamos y de qué. Toca para ver el análisis completo.",
    imageKicker: "Nuestro chat, según la IA",
    coverDrawing: "Tu imagen está en camino…",
    coverReady: "Tu imagen está lista",
    coverWhole: "Verla entera",
    coverLocked: "Tu imagen viene con Pro",
    coverShare: "Compartir",
    passOnText:
      "Envíaselo a {name}, que verá exactamente este análisis y podrá obtener el suyo. O comparte el enlace con quien quieras.",
    passOnTextAnyone:
      "Envíaselo a la otra persona, que verá exactamente este análisis y podrá obtener el suyo. O comparte el enlace con quien quieras.",
    passOnLink:
      "Comparte el enlace con quien quieras: verá exactamente este análisis.",
    coverFailed: "No se pudo dibujar la imagen.",
    coverNoMore: "Ya has dibujado las imágenes de hoy. Mañana, más.",
    bubbleNow: "ahora",
    coverDrawnBy:
      "OpenAI la dibuja a partir de los roles, el ambiente, los temas y un momento del análisis, nunca de nombres ni mensajes del chat.",
    imageAlt: "Una ilustración del chat: {vibe}",
    sendFineprint:
      "El enlace está cifrado: solo quien tenga el enlace completo puede abrirlo. Contiene este análisis, no el chat en sí.",
    sendMessageBetter:
      "Le pregunté a una IA cómo podríamos comunicarnos mejor, a partir de nuestro chat de WhatsApp. Esto es lo que dijo: {link}",
    sendMessageNone:
      "Le pedí a una IA que leyera nuestro chat de WhatsApp. Esto es lo que vio: {link}",
    sentEyebrow: "Compartido contigo",
    sentTitle: "{name} ha compartido un análisis de vuestro chat",
    sentTextBetter:
      "{name} le preguntó a una IA cómo podríais comunicaros mejor los dos, a partir de vuestro chat de WhatsApp. Este es el análisis que recibió {name}, sin cambios.",
    sentTextNone:
      "{name} le pidió a una IA que leyera el chat de WhatsApp entre vosotros dos. Este es el análisis que recibió {name}, sin cambios.",
    sentNote:
      "Es lo que una IA leyó en el chat, no algo que haya escrito {name}.",
    sentCtaTitle: "Obtén tu propio análisis de este chat",
    sentCtaText:
      "Tienes el mismo chat en tu teléfono. Expórtalo desde WhatsApp y mira lo que la IA lee en él. Tu primer análisis es una vista previa gratuita, y el chat se anonimiza en tu dispositivo antes de que ninguna IA lo vea.",
    sentCtaUpload: "Probar con mi propio chat",
    sentCtaSample: "Ver primero el chat de ejemplo",
    cloudAllowance: "Te quedan {remaining} de {limit} análisis en la nube hoy",
    cloudAllowanceOut:
      "Has usado los análisis en la nube de hoy: mañana tendrás nuevos.",
    faq6Q: "¿Debo quitar algo antes de usar la IA en la nube?",
    faq6A:
      "Los nombres de los participantes del chat, teléfonos, correos, enlaces y números de cuenta (IBAN) se sustituyen automáticamente antes de enviar nada. Otros nombres en los mensajes se mantienen. Pero las contraseñas, PIN y otros datos secretos escritos en un chat no se pueden detectar de forma fiable. Si tu chat contiene alguno, usa la IA en tu dispositivo, o abre antes «Ver exactamente lo que recibiría la IA en la nube» y revísalo.",
    askTitle: "Hazlo personal (opcional)",
    askMeLabel: "¿Quién de ellos eres tú?",
    askLabel: "¿Qué quieres saber?",
    ask_into: "¿Le gusto a la otra persona?",
    ask_arguments: "¿Quién tiene los argumentos más convincentes?",
    ask_worried: "¿Hay algo que deba preocuparme?",
    ask_gift: "¿Qué sería un buen regalo para la otra persona?",
    ask_effort: "¿Quién pone más empeño en este chat?",
    ask_better: "¿Cómo podríamos comunicarnos mejor?",
    askCustom: "Haz tu propia pregunta",
    askCustomPlaceholder:
      "p. ej. ¿Por qué nuestras conversaciones siempre se apagan?",
    askNeedsMe: "Elige primero quién eres, para que la IA sepa quién pregunta.",
    askAboutBoth:
      "Este análisis habla de los dos por vuestro nombre, para que después puedas enviárselo a {name}.",
    askBackgroundLabel: "¿Qué debería saber la IA?",
    askBackgroundPlaceholder:
      "p. ej. Lo dejamos en julio, pero seguimos hablando cada día.",
    askBackgroundNote:
      "Lo que el chat no muestra, como vuestra relación o lo que pasó fuera del chat. Los nombres de los participantes del chat, números y enlaces se eliminan, igual que en el chat.",
    progressKeepOpen:
      "Mantén esta página abierta: si cambias de app, la IA se pausa.",
    reportCoverage: "{total} mensajes, {from} – {to} · la IA leyó {read}",
    reportCoverageParts:
      "{total} mensajes, {from} – {to} · la IA leyó {read} en {parts} partes",
    progressRead: "Leyendo tu chat: parte {part} de {total}",
    progressWrite: "Escribiendo tu informe…",
    localCrashed:
      "La última vez, este dispositivo se quedó sin memoria con la IA local y la página se recargó. Puedes volver a intentarlo cerrando otras apps y pestañas, o usar la IA en la nube, que funciona en cualquier móvil.",
    progressDownload:
      "Descargando el modelo de IA (solo una vez): {done} de {total} MB",
    progressEta: "Quedan unos {time}",
    progressEtaPending: "Calculando el tiempo restante…",
    progressPrepare: "Preparando la IA en tu dispositivo, sin más descargas…",
    stage_download: "Descarga",
    stage_prepare: "Preparación",
    stage_read: "Lectura",
    localDownloaded: "Ya descargado en este dispositivo",
    dataTitle: "¿Descargar {gb} GB con datos móviles?",
    dataTextCellular:
      "Parece que estás usando datos móviles. La IA en tu dispositivo necesita una descarga única de unos {gb} GB, que puede agotar tu tarifa de datos o costarte dinero. Si puedes, conéctate antes a una red wifi.",
    dataTextUnknown:
      "No podemos saber si estás conectado a una red wifi. La IA en tu dispositivo necesita una descarga única de unos {gb} GB; con datos móviles puede agotar tu tarifa o costarte dinero.",
    dataContinue: "Descargar de todos modos",
    dataCancel: "Esperar a tener wifi",
    seoTitle: "Analizador de chats de WhatsApp con IA – Pruébalo gratis",
    seoDescription:
      "Analiza tu chat de WhatsApp con IA: ¿le gustas?, ¿quién se esfuerza más?, ¿qué se repite? Primero se anonimiza en tu dispositivo. Prueba gratis, sin cuenta.",
    ogTitle: "Analizador de chats de WhatsApp con IA",
    ogDescription:
      "Deja que la IA lea tu chat de WhatsApp y te diga quién es quién, cómo os relacionáis y de qué habláis — en privado en tu dispositivo o en la nube.",
    heroEyebrow: "Análisis de chats con IA",
    heroTitle: "Analizador de chats de WhatsApp con IA",
    heroSubtitle:
      "Mira cómo escribe cada uno y revive los mejores momentos de tu chat.",
    heroNote:
      "IA gratis en tu dispositivo · La IA en la nube solo recibe extractos anonimizados",
    chooseEyebrow: "Tu informe de IA",
    askedLabel: "Tu pregunta",
    askChange: "Cambiar la pregunta o añadir contexto",
    chooseTitle: "Deja que la IA lea tu chat",
    chooseText:
      "Tu navegador anonimiza el chat antes de enviar nada. La IA en la nube funciona en cualquier móvil y da las respuestas más profundas. ¿Prefieres que nada salga de tu dispositivo? Usa el modo privado de abajo.",
    privateTitle: "Modo privado",
    privateDownload: "Funciona en este dispositivo, unos {gb} GB de descarga",
    privateDownloaded: "Funciona en este dispositivo, ya descargado",
    privateUnavailable: "Funciona en este dispositivo, no disponible aquí",
    privateEnglish:
      "El análisis será en inglés: el modelo pequeño del dispositivo solo escribe en unos pocos idiomas",
    localTitle: "O ejecútala en este dispositivo",
    localTag: "MÁXIMA PRIVACIDAD · FUNCIONA SIN CONEXIÓN",
    localPro1: "Nada sale de tu dispositivo, ni siquiera anonimizado",
    localPro2: "Gratis, sin cuenta",
    localPro3: "Funciona sin conexión una vez descargado el modelo",
    localCon1: "Una descarga única grande: unos {gb} GB",
    localCon2:
      "Necesita un móvil u ordenador reciente y puede que no funcione en todos los dispositivos",
    localCon3:
      "Modelo pequeño: análisis más sencillo, y un chat largo se lee por partes, lo que tarda unos minutos",
    localButton: "Analizar en este dispositivo",
    localUnsupported:
      "Tu navegador no admite WebGPU, que la IA local necesita. Prueba la última versión de Chrome, Edge o Safari, o usa la IA en la nube.",
    localUnsupportedDevice:
      "Este dispositivo no puede ejecutar la IA en el dispositivo ahora mismo. La IA en la nube funciona en cualquier móvil.",
    cloudTitle: "IA en la nube anonimizada",
    cloudTag: "RECOMENDADO · MÁXIMA CALIDAD",
    cloudTagPreview: "RECOMENDADO · VISTA PREVIA GRATIS",
    cloudPro1:
      "Anonimizado primero en tu dispositivo: cada persona del chat pasa a ser «Person A», «Person B»…, y se eliminan teléfonos, correos, enlaces e IBAN antes de enviar nada",
    cloudPro2:
      "Un modelo de IA de última generación: análisis mucho más profundo y preciso",
    cloudPro3: "Funciona en cualquier móvil, listo en unos 30 segundos",
    cloudPro4:
      "Lee hasta unos 10.000 mensajes de una vez: la mayoría de los chats, enteros",
    cloudPro4Preview:
      "Gratis y sin cuenta: el resumen, la respuesta a tu pregunta y un primer vistazo a cada sección",
    cloudCon1:
      "Los fragmentos anonimizados salen de tu dispositivo: los procesa nuestro proveedor de IA (Anthropic u OpenAI)",
    cloudCon2:
      "El informe completo forma parte de la suscripción de WhatsAnalyze",
    cloudButton: "Obtener mi informe de IA",
    cloudSubscribe: "Suscríbete para ver el informe completo",
    cloudPreviewButton: "Obtener mi vista previa gratis",
    error_preview_used:
      "Ya usaste la vista previa gratuita de hoy. Suscríbete para ver el informe completo o vuelve a intentarlo mañana.",
    fallbackLocal:
      "No hace falta esperar: ejecuta el análisis en este dispositivo. Es gratis y nada sale de tu dispositivo.",
    lockedTitle: "Con Pro",
    lockedPro1: "La lectura completa, de todo tu chat",
    lockedPro2: "El coach, para cada pregunta después",
    lockedPro3: "Ayuda para responder: qué contestar",
    lockedPro4: "La imagen para compartir tu lectura",
    lockedPro5: "Vuelve a leerlo más adelante, a medida que sigue tu chat",
    previewPartial:
      "La vista previa lee una parte de este chat. La lectura completa lo lee entero.",
    previewPartialLong:
      "La vista previa lee una parte de este chat. La lectura completa lee cuatro veces más.",
    lockedButton: "Desbloquear el informe completo",
    cloudConsent:
      "Los nombres de los participantes del chat, teléfonos, correos y enlaces se sustituyen antes del envío. Otros nombres en los mensajes se mantienen. No guardamos tu chat y el proveedor no lo usa para entrenar.",
    cloudConsentKnown:
      "También se envía lo que encontraron las lecturas anteriores de este chat, anonimizado de la misma forma. Puedes quitar cualquier parte en «Tus chats».",
    builtOn:
      "Se basa en 1 hallazgo de lecturas anteriores | Se basa en {n} hallazgos de lecturas anteriores",
    coachSentKnown: "Hallazgos de lecturas anteriores, enviados también:",
    previewToggle: "Ver exactamente lo que recibiría la IA en la nube",
    previewText:
      "Esto es todo lo que se envía. Los nombres reales se vuelven a poner en tu dispositivo cuando llega la respuesta.",
    progressLocal: "La IA está leyendo tu chat en tu dispositivo…",
    progressCloud: "La IA está leyendo tu chat… tarda unos 20 segundos.",
    error_local:
      "La IA local no ha podido ejecutarse. Vuelve a intentarlo o usa la IA en la nube.",
    error_local_unsupported:
      "Este navegador todavía no puede ejecutar la IA local. Prueba la última versión de Chrome o Edge, o usa la IA en la nube.",
    error_local_memory:
      "La IA local se ha quedado sin memoria. Cierra otras pestañas y vuelve a intentarlo, o usa la IA en la nube.",
    error_cloud:
      "La IA en la nube no está disponible ahora mismo. Inténtalo de nuevo en un minuto.",
    error_not_subscribed:
      "No hemos podido verificar tu suscripción. Vuelve a iniciar sesión en la página de suscripción.",
    error_daily_limit:
      "Has alcanzado el límite diario de análisis en la nube. Vuelve a intentarlo mañana.",
    error_local_invalid:
      "La IA local se ha confundido con este chat. Inténtalo de nuevo o usa la IA en la nube para mejores resultados.",
    error_no_messages:
      "No hemos encontrado mensajes de texto que analizar en este chat.",
    error_local_gpu:
      "El controlador gráfico no pudo iniciar la IA local. Reiniciar el navegador suele ayudar; si no, usa la IA en la nube.",
    error_local_network:
      "La conexión se cortó durante la descarga del modelo de IA. Comprueba tu conexión y vuelve a intentarlo: la descarga sigue donde se quedó. O usa la IA en la nube.",
    error_local_storage:
      "No hay suficiente espacio libre en este dispositivo para el modelo de IA. Libera espacio y vuelve a intentarlo, o usa la IA en la nube.",
    error_preview_cap:
      "Ya se han agotado las vistas previas gratuitas en la nube de hoy. Suscríbete para ver el informe completo o vuelve a intentarlo mañana.",
    localUnsupportedGpu:
      "El controlador gráfico no pudo iniciar la IA local. Reiniciar el navegador puede ayudar; la IA en la nube funciona al momento.",
    localUnsupportedStorage:
      "La IA local necesita unos {gb} GB de espacio libre y ahora mismo este dispositivo no los tiene. Libera espacio o usa la IA en la nube.",
    fallbackSends:
      "La IA local no ha enviado nada de tu chat. Si tocas este botón, mensajes de tu chat salen de tu dispositivo y van a nuestra IA en la nube (Anthropic u OpenAI).",
    localRetry: "Reintentar en este dispositivo",
    computerText:
      "¿Prefieres que siga siendo privado? Pruébalo en un portátil u ordenador. Tendrás que abrir WhatsAnalyze allí y volver a cargar tu chat. Necesita una versión reciente de Chrome, Edge o Safari, unos 1,5 GB libres y un buen chip gráfico, así que no funciona en todos los ordenadores.",
    computerLink: "Enviar el enlace a mi ordenador",
    fallbackPreview: "Probar la vista previa gratis en la nube",
    fallbackCloud: "Analizar en la nube en su lugar",
    dataUseCloud: "Usar la IA en la nube en su lugar",
    progressRetry:
      "Se cortó la conexión. Retomando la descarga donde se quedó…",
    reportCloud: "ANALIZADO CON IA EN LA NUBE",
    reportLocal: "ANALIZADO EN TU DISPOSITIVO",
    reportTitle: "Lo que la IA ve en tu chat",
    peopleTitle: "Quién es quién",
    dynamicsTitle: "Cómo os relacionáis",
    topicsTitle: "De qué habláis",
    highlightsTitle: "Momentos memorables",
    reportDisclaimer:
      "La IA ve patrones en lo que escribisteis, no en lo que pasó fuera del chat. Toca cualquier cita para comprobarla tú mismo.",
    whyTitle: "Por qué lo creemos",
    nextStepsTitle: "Qué hacer con esto",
    stepTry: "Prueba",
    stepAsk: "Pregunta al coach",
    stepWatch: "Observa",
    remindButton: "Recuérdamelo en 4 semanas",
    remindDone: "Anotado. Los recordatorios llegarán pronto.",
    badgeStarts: "Quién empieza",
    badgeReply: "Respuesta típica",
    pace_week: "Mensajes por semana",
    pace_month: "Mensajes por mes",
    pace_quarter: "Mensajes por trimestre",
    badgeEarlier: "Antes",
    badgeRecent: "Últimos 3 meses",
    lockedQuotes: "1 mensaje citado | {n} mensajes citados",
    lockedMoments: "1 momento más | {n} momentos más",
    lockedWhy: "Por qué: {n} puntos",
    lockedSteps: "1 para probar · 1 para el coach · 1 para observar",
    ratingQuestion: "¿Te pareció cierto?",
    ratingUp: "Sí, me pareció cierto",
    ratingDown: "No, no me lo pareció",
    ratingThanks: "Gracias por contárnoslo.",
    ratingReason_generic: "Demasiado genérico",
    ratingReason_wrong: "Incorrecto",
    ratingReason_nothing_new: "Nada nuevo",
    ratingReason_too_short: "Demasiado corto",
    tryCloud: "Comparar con la IA en la nube",
    // The reading's charts
    storyTitle: "Vuestra historia hasta ahora",
    storyTap: "toca un momento",
    moodTitle: "Cómo se sintió, mes a mes",
    moodSub: "contado a partir de lo que escribisteis",
    moodLaughs: "risas",
    moodWarm: "palabras cariñosas",
    moodSorrys: "disculpas",
    changedTitle: "Qué ha cambiado últimamente",
    changedSub: "los últimos 3 meses frente al tiempo anterior",
    changedSame: "igual,",
    changedReply: "Respuesta típica de {name}",
    changedLaughs: "Risas al mes",
    changedStarts: "Chats que empieza {name}",
    scoreTitle: "Vosotros dos",
    scoreSub: "compatibilidad, por cómo os escribís",
    scoreLabel: "Compatibilidad: {n} de 100",
    scoreWarmth: "Calidez",
    scoreWarmthWhy:
      "Palabras cariñosas o risas en el {n} % de vuestros mensajes",
    scoreRepair: "Reconciliación",
    scoreRepairWhy:
      "Tras {n} de {total} disculpas llega una palabra cariñosa o una risa en menos de un día",
    scoreBalance: "Equilibrio",
    scalesTitle: "Estilos al escribir",
    scalesSub: "por cómo os escribís",
    scale_direct_from: "Lo dice claro",
    scale_direct_to: "Lo insinúa",
    scale_reply_from: "Responde rápido",
    scale_reply_to: "Responde tarde",
    scale_planner_from: "Planifica",
    scale_planner_to: "Espontáneo",
    scale_emoji_from: "Muchos emojis",
    scale_emoji_to: "Solo texto",
    balanceTitle: "Quién aporta qué",
    balance_starts: "Empieza chats",
    balance_messages: "Mensajes",
    balance_questions: "Hace preguntas",
    balance_sorry: "Pide perdón",
    balance_laughs: "Se ríe",
    balanceNote: "Últimos 3 meses; la marca negra es lo de antes.",
    balanceWhole: "Todo el chat, muy pocos últimamente: {rows}.",
    attachment_secure: "Seguro",
    attachment_anxious: "Ansioso",
    attachment_avoidant: "Evitativo",
    anotherTitle: "Prueba con otro chat",
    anotherText:
      "Tu mejor amistad, la familia, el grupo que nunca duerme: cada chat tiene su propia historia.",
    anotherButton: "Elegir otro chat",
    coachTitle: "Pregúntale a tu chat",
    coachText:
      "Pregunta lo que quieras sobre este chat y mira los mensajes en los que se basa cada respuesta. O pega un mensaje que vas a enviar y recibe una versión más tranquila y clara.",
    coachSuggestions: "Prueba a preguntar:",
    coachRead: "Leídos {messages} mensajes de {conversations} conversaciones",
    coachSeeSent: "ver lo que se envió",
    coachSentNote:
      "Tu pregunta y estos fragmentos se enviaron a OpenAI para responderla. Antes, los nombres de los participantes del chat se cambiaron en tu dispositivo. Otros nombres se mantienen, y el cambio puede no detectar apodos o nombres escritos de otra forma.",
    coachSentQuestion: "Tu pregunta, tal como se envió:",
    coachSentExcerpts: "Fragmentos elegidos para esta pregunta:",
    coachSentSample: "La muestra que se envía con cada pregunta:",
    coachCite: "Abrir el mensaje de {name}, {date}",
    coachChatTitle: "En el chat",
    coachClose: "Cerrar",
    coachNudgeTitle: "Esa fue tu última pregunta gratis de hoy",
    coachNudgeText:
      "Sigue preguntando con Pro: más preguntas y análisis cada día, y cada uno lee más de tu chat.",
    coachNudgeButton: "Seguir preguntando con Pro",
    suggest_none_1: "¿De qué hablamos más?",
    suggest_none_2: "¿Cuál fue nuestro momento más divertido?",
    suggest_none_3: "¿Cómo ha cambiado nuestro chat con el tiempo?",
    suggest_into_1: "¿Cuándo pareció la otra persona más interesada en mí?",
    suggest_into_2: "¿Han cambiado sus respuestas últimamente?",
    suggest_into_3: "¿Qué hace cuando dejo de escribir?",
    suggest_arguments_1: "¿Cómo suelen empezar nuestras discusiones?",
    suggest_arguments_2: "¿Cómo hacemos las paces después de pelear?",
    suggest_arguments_3: "¿Sobre qué fue nuestra última discusión?",
    suggest_worried_1: "¿Qué ha cambiado en las últimas semanas?",
    suggest_worried_2: "¿Hay algún patrón del que deberíamos hablar?",
    suggest_worried_3: "¿Qué parece necesitar de mí la otra persona?",
    suggest_gift_1: "¿Qué ha dicho que le encanta o que quiere?",
    suggest_gift_2: "¿Con qué lugares o planes se ilusionó?",
    suggest_gift_3: "¿Qué pequeñas cosas le hacen feliz?",
    suggest_effort_1: "¿Quién propone planes más a menudo?",
    suggest_effort_2: "¿Quién le hace más preguntas al otro?",
    suggest_effort_3:
      "¿Alguno de los dos empezó a esforzarse menos en algún momento?",
    suggest_better_1: "¿Dónde nos malinterpretamos?",
    suggest_better_2: "¿Qué hacemos bien cuando hablamos?",
    suggest_better_3: "¿Qué podría decir de otra manera la próxima vez?",
    suggest_topic: "¿Qué dijimos sobre «{topic}»?",
    coach_ask: "Hacer una pregunta",
    coach_reply: "Ayúdame a responder",
    coachPlaceholder_ask:
      "p. ej. ¿Por qué nuestras discusiones siempre van a más?",
    coachPlaceholder_reply: "Pega el mensaje que quieres enviar…",
    coach_play: "Ensayar una conversación",
    coachPlaceholder_play:
      "p. ej. Mañana quiero decir que no me siento una prioridad.",
    coachPlayIntro:
      "Escribe lo que piensas decir. La IA mira cómo reaccionó la otra persona a cosas parecidas en este chat y te dice qué puedes esperar. No puede saberlo con certeza.",
    coachPlayGateTitle: "Ensaya una conversación antes de tenerla",
    coachPlayGateText:
      "Escribe lo que piensas decir y nuestra IA más potente te dice cómo puede reaccionar la otra persona, según cómo ha reaccionado antes en este chat, y cómo decirlo para que llegue mejor. Incluido en Ultra.",
    coachNotePlay:
      "Usa nuestro modelo de IA más potente, unas pocas veces al día.",
    coachNotePlayLeft:
      "Usa nuestro modelo de IA más potente. Te quedan hoy: {n}.",
    error_play_daily_limit:
      "Ya has usado todos los ensayos de conversación de hoy. Mañana tendrás más; mientras tanto, puedes seguir haciendo preguntas.",
    error_play_cap:
      "Los ensayos de conversación de hoy se han agotado para todos. Vuelve a intentarlo mañana.",
    coachSend: "Enviar",
    coachThinking: "Pensando en vuestro chat…",
    coachNoteLocal:
      "Funciona en tu dispositivo y recuerda los últimos mensajes.",
    coachNoteCloud: "Cada mensaje usa uno de tus análisis en la nube de hoy.",
    coachNoteFree:
      "Vista previa gratis: unas pocas respuestas en la nube al día. Con Pro tienes más.",
    coachNoteFreeLeft:
      "Hoy te quedan {n} respuestas gratis en la nube. Con Pro tienes más.",
    sampleButton: "Ver el análisis de la IA",
    sampleNote:
      "Chat de ejemplo: sus análisis de IA se hicieron de antemano, así que es gratis y tu vista previa gratuita queda para tu propio chat.",
    sampleCustom:
      "Tu propia pregunta necesita tu propio chat. Con el ejemplo, elige una de las preguntas de arriba.",
    progressSample: "La IA está leyendo el chat de ejemplo…",
    sampleReport:
      "Este es el análisis completo del chat de ejemplo, preparado de antemano.",
    sampleOwnChat: "Probar con tu chat",
    sampleYoursTitle: "Te toca: ¿qué contaría tu chat?",
    sampleYoursText:
      "Exporta tu chat desde WhatsApp en unos toques y elige el archivo. Tu primer análisis es una vista previa gratuita, lista en unos 20 segundos, y el chat se anonimiza en tu dispositivo antes de que ninguna IA lo vea.",
    sampleYoursButton: "Elegir mi archivo de chat",
    sampleYoursGuide: "¿Aún no lo has exportado? Así se hace",
    sampleNoteLocal:
      "Chat de ejemplo: los análisis del modo privado se hicieron de antemano con su modelo, así que no hay nada que descargar para probarlo.",
    privateSample: "Ejemplo listo, sin descarga",
    sampleReportLocal:
      "Esto es lo que escribió el modelo del modo privado ({model}) sobre el chat de ejemplo, preparado de antemano y sin editar. Con tu propio chat, se descarga una vez (unos {gb} GB) y lee el chat en tu dispositivo.",
    compareLocal: "Comparar con el modo privado",
    coachSampleIntro: "Prueba uno de estos:",
    coachSampleDraft: "Borrador de {name}",
    coachNoteSample:
      "Chat de ejemplo: estas respuestas se prepararon de antemano. Con tu propio chat puedes preguntar lo que quieras.",
    error_coach_free_used:
      "Ya has usado las respuestas gratis de hoy. Vuelve mañana o hazte Pro para tener más cada día.",
    error_coach_local_unchanged:
      "En este dispositivo la IA no ha podido reescribir el borrador. Prueba a explicar un poco más lo que quieres decir, o usa el coach en la nube.",
    coachSupportTitle: "Esto suena serio. No tienes que afrontarlo solo/a.",
    coachSupportText:
      "Si tú u otra persona estáis en peligro, llama ahora al número de emergencias local (112 en Europa). Para apoyo gratuito y confidencial, busca una línea de ayuda de tu país en findahelpline.com (en España: 024).",
    coachWhoAmI: "¿Quién eres tú en este chat?",
    coachReplyTo: "¿A qué mensajes respondes?",
    coachPickHint: "Toca el mensaje al que respondes.",
    coachYouAre: "Eres",
    coachYouArePick: "elige primero un mensaje",
    coachNotInChat: "No estoy en este chat",
    coachYou: "tú",
    coachOlder: "Ver mensajes anteriores",
    coachPartOf: "Formo parte de este chat",
    coachGateHint:
      "Esto es para chats en los que participas tú. Si la IA sabe quién eres, responde desde tu lado.",
    coachSupportTitle_minor:
      "Esto necesita a un adulto de confianza, no a una IA.",
    coachSupportText_minor:
      "Si alguien menor de 18 recibe mensajes románticos o sexuales de un adulto, o le piden que guarde el secreto, que envíe fotos o que quede en persona, nunca es su culpa. Guarda los mensajes, cuéntaselo a un adulto de confianza y llama a la Fundación ANAR (900 20 20 10, gratis y confidencial) o busca una línea de ayuda de tu país en findahelpline.com. Si alguien está en peligro ahora, llama al 112.",
    fullAnalyzer: "Ver todas las estadísticas y gráficos →",
    howEyebrow: "Cómo funciona",
    howTitle: "Análisis con IA sin entregar tu chat",
    howText:
      "Tu chat se lee en tu navegador. Una IA solo ve un resumen corto y anonimizado.",
    how1Title: "Anonimizado en tu dispositivo",
    how1Text:
      "Antes de que ninguna IA vea tu chat, los nombres de los participantes del chat pasan a ser «Person A», «Person B», y se eliminan teléfonos, correos y enlaces. Los nombres reales solo vuelven a aparecer en tu pantalla.",
    how2Title: "Tú eliges la IA",
    how2Text:
      "Ejecuta un modelo abierto compacto directamente en tu navegador, o un modelo líder en la nube para el análisis más perspicaz.",
    how3Title: "Para cualquier chat",
    how3Text:
      "Parejas, mejores amigos, grupos familiares o chats de trabajo: la IA describe papeles, dinámicas, temas y momentos destacados en tu idioma.",
    stepsEyebrow: "Paso a paso",
    stepsTitle: "Cómo exportar tu chat de WhatsApp",
    step1Title: "Abre el chat",
    step1Text:
      "En WhatsApp, abre el chat o grupo y toca su nombre en la parte superior.",
    step2Title: "Exporta sin archivos",
    step2Text:
      "Desplázate hacia abajo, toca «Exportar chat» y elige «Sin archivos».",
    step3Title: "Súbelo aquí",
    step3Text:
      "Guarda el archivo y arrástralo a la casilla de arriba. Se lee en tu navegador.",
    guideLink: "Guía detallada de exportación para iPhone y Android",
    faqTitle: "Preguntas frecuentes",
    faq1Q: "¿Puedo analizar un chat con IA gratis?",
    faq1A:
      "Sí. La IA en la nube te da una vista previa gratis sin cuenta: el resumen, la respuesta a tu pregunta y un primer vistazo a cada sección. El informe completo en la nube forma parte de la suscripción de WhatsAnalyze. El modo en tu dispositivo es totalmente gratis y no necesita cuenta: un pequeño modelo de IA se descarga una vez en tu navegador y analiza el chat localmente, en los dispositivos que pueden ejecutarlo.",
    faq2Q: "¿Se sube mi chat cuando uso la IA?",
    faq2A:
      "Con la IA en tu dispositivo no se sube nada. Con la IA en la nube solo se envían fragmentos anonimizados: tu navegador sustituye antes los nombres de los participantes del chat por marcadores y elimina teléfonos, correos y enlaces, y puedes ver exactamente qué se envía antes de empezar. No lo guardamos y nuestro proveedor de IA no lo usa para entrenar.",
    faq3Q: "¿Qué modelos de IA usáis?",
    faq3A:
      "En tu dispositivo: un modelo abierto pequeño que se ejecuta en tu navegador mediante WebGPU: Qwen 3.5 (2B) en ordenadores y Llama 3.2 (1B) en móviles. En la nube: un modelo actual de Anthropic (Claude) u OpenAI (GPT), el que dé mejores resultados en cada momento.",
    faq4Q: "¿Qué me dice la IA sobre mi chat?",
    faq4A:
      "Un resumen y el ambiente general, el papel y el estilo de escritura de cada persona, cómo os relacionáis (quién inicia, equilibrio, cercanía), vuestros temas recurrentes y algunos momentos memorables.",
    faq5Q: "¿Por qué la IA local no funciona en mi móvil?",
    faq5A:
      "Necesita WebGPU y alrededor de 1 GB de memoria libre para el modelo de IA. Los iPhone recientes (iOS 26 o posterior) y la mayoría de móviles Android recientes con Chrome pueden ejecutarla; los dispositivos antiguos no, y cerrar otras apps ayuda. La IA en la nube funciona en todas partes.",
    faq7Q: "¿Puedo analizar un chat de WhatsApp con ChatGPT?",
    faq7A:
      "Puedes pegar o subir un chat exportado a ChatGPT u otro chatbot, pero entonces lo recibe tal cual: con nombres reales, números de teléfono y todo lo demás. WhatsAnalyze está hecho justo para esto. Tu navegador sustituye los nombres de los participantes del chat, teléfonos, correos y enlaces antes de que ninguna IA vea el chat, la IA en la nube lee hasta unos 10.000 mensajes de una vez y la respuesta llega como un informe sobre el ambiente, el papel de cada persona, cómo os relacionáis y lo que se repite. O hazlo todo en tu dispositivo con la IA local.",
    faq8Q: "¿Cómo funciona el análisis de chats con IA?",
    faq8A:
      "Exporta el chat en WhatsApp («Sin archivos» basta) y arrastra aquí el archivo .zip o .txt. Tu navegador lo lee y lo anonimiza. Elige una pregunta, por ejemplo si le gustas o quién se esfuerza más, y dónde se ejecuta la IA: anonimizada en la nube, lista en unos 30 segundos, o en tu propio dispositivo. Después la IA lee el chat y escribe un informe: un resumen, el ambiente, el papel de cada persona, cómo os relacionáis, vuestros temas recurrentes y la respuesta a tu pregunta.",
    ctaTitle: "¿Listo para ver tu chat con los ojos de la IA?",
    ctaButton: "Sube tu chat",
    ctaNote: "Privado por diseño · Tú eliges dónde se ejecuta la IA",
    ask_newyear: "Crea propósitos de Año Nuevo para tu relación",
    prompt_newyear:
      "¿Qué propósitos de Año Nuevo necesita nuestro chat? Mira: si respondemos cuando el otro busca contacto, cómo recibimos las buenas noticias, quién empieza, planes nunca hechos, roces repetidos, gratitud y apoyo, mejores momentos, metas mencionadas. Propósitos para cada uno y juntos.",
    suggest_newyear_1: "¿Qué planeamos este año y nunca hicimos?",
    suggest_newyear_2: "¿Cuándo nos sentimos más cerca este año?",
    suggest_newyear_3: "¿Qué deberíamos dejar atrás este año?",
    sampleSeasonal:
      "Esta pregunta necesita tu propio chat: los análisis del ejemplo se prepararon para las otras preguntas.",
    proOnlyTag: "SOLO CON PRO · LECTURA COMPLETA",
    proOnlyNote:
      "La lectura de Año Nuevo es parte de Pro. Para esta pregunta no hay vista previa gratuita.",
    proOnlyButton: "Desbloquear con Pro",
    resolutionsTogether: "Juntos",
    error_pro_only: "Esta pregunta es parte de Pro.",
  },
  toolsInactivity: {
    breadcrumbHome: "WhatsAnalyze",
    breadcrumbTools: "Herramientas",
    breadcrumbCurrent: "Rastreador de inactividad",
    seoTitle:
      "¿Quién escribió al final? Rastreador de inactividad de WhatsApp – WhatsAnalyze",
    seoDescription:
      "Comprobador gratuito de inactividad de WhatsApp. Descubre quién envió el último mensaje, calcula el tiempo de silencio y analiza tiempos de respuesta 100 % privado.",
    ogTitle: "¿Quién escribió al final? Rastreador de inactividad de WhatsApp",
    ogDescription:
      "Comprueba quién envió el último mensaje de WhatsApp y cuánto tiempo lleva inactiva la conversación sin subir datos.",
    heroEyebrow: "Herramienta gratuita para WhatsApp",
    heroTitle: "¿Quién escribió al final? Rastreador de inactividad",
    heroSubtitle:
      "Descubre quién envió el último mensaje, calcula el tiempo transcurrido, mide respuestas y analiza pausas.",
    heroNote: "Gratis · Sin cuenta",
    reportEyebrow: "Resultados en tiempo real",
    reportTitle: "Informe de inactividad de la conversación",
    reportText:
      "Calculado directamente a partir de las fechas en la memoria local de tu navegador.",
    status_active: "Conversación activa",
    status_dormant: "En calma desde hace días",
    status_inactive: "Enfriándose / Alta latencia",
    status_ghosted: "Inactivo prolongado / Sin respuesta",
    statusBadge_active: "Activo",
    statusBadge_dormant: "En calma",
    statusBadge_inactive: "Inactivo",
    statusBadge_ghosted: "Congelado",
    lastMessageSentBy: "ÚLTIMO MENSAJE ENVIADO POR",
    metricLongestSilence: "PAUSA MÁS LARGA",
    metricRevivedBy: "Reanudado por {name}",
    metricTopInitiator: "PRINCIPAL INICIADOR",
    metricStartedConversations: "Inició el {pct} % de las conversaciones",
    metricFastestReply: "RESPUESTA MÁS RÁPIDA",
    metricTotalMessages: "MENSAJES TOTALES",
    metricOverDays: "En {days} días",
    participantsTitle: "Desglose de actividad y tiempos por participante",
    participantsCount: "{count} PARTICIPANTES",
    colParticipant: "Participante",
    colMessages: "Mensajes",
    colShare: "Porcentaje",
    colAverageReply: "Respuesta media",
    colLastActive: "Última actividad",
    colLastMessage: "Último mensaje",
    gapsTitle: "Pausas más largas de la conversación",
    gapsBadge: "MAYORES PERIODOS DE SILENCIO",
    ofSilence: "de silencio",
    silenceBrokenBy: "Silencio roto por {name}:",
    hookEyebrow: "Más allá de la inactividad",
    hookTitle: "Solo estás viendo el 1 % de tus datos de chat",
    hookText:
      "WhatsAnalyze transforma toda tu conversación en gráficos interactivos, métricas de respuesta y tu historia Wrapped anual. 100 % privado en tu navegador.",
    hookButton: "Abrir analizador completo de WhatsApp →",
    hookNote: "Transición inmediata · Sin volver a subir · Gratis",
    methodologyEyebrow: "Metodología y precisión",
    methodologyTitle: "Cómo se miden la inactividad y los turnos de respuesta",
    methodologyText:
      "A diferencia del estado en línea básico de WhatsApp, los registros exportados proporcionan historial exacto al minuto.",
    methodCard1Title: "Cálculo exacto del silencio",
    methodCard1Text:
      "El tiempo transcurrido se mide desde el último mensaje registrado, diferenciando intercambios activos de silencios prolongados.",
    methodCard2Title: "Tiempos reales de respuesta",
    methodCard2Text:
      "La velocidad de respuesta mide contestaciones consecutivas entre participantes y descarta pausas nocturnas normales.",
    methodCard3Title: "Pausas de más de 6 horas",
    methodCard3Text:
      "Los silencios superiores a 6 horas se consideran cortes de conversación para identificar quién retoma el contacto.",
    stepsEyebrow: "Guía paso a paso",
    stepsTitle: "Cómo exportar tu chat de WhatsApp",
    step1Title: "Abrir chat en WhatsApp",
    step1Text:
      "Abre cualquier chat individual o grupal en iOS o Android y pulsa en el nombre del contacto.",
    step2Title: "Exportar chat sin archivos",
    step2Text:
      "Baja hasta el final, selecciona 'Exportar chat' y elige 'Sin archivos' para procesamiento instantáneo.",
    step3Title: "Soltar archivo en el rastreador",
    step3Text:
      "Suelta el archivo .txt o .zip generado en la zona superior para ver las métricas de inmediato.",
    guideLink: "Guía detallada para exportar WhatsApp",
    faqTitle: "Preguntas frecuentes",
    faq1Q: "¿Puedo ver quién envió el último mensaje en un grupo?",
    faq1A:
      "Sí. La herramienta lista a todos los participantes con su última marca de tiempo, mostrando quién dejó de hablar y quién tiene la última palabra.",
    faq2Q: "¿Mis datos se guardan o se suben a algún servidor?",
    faq2A:
      "No. Todo el análisis se ejecuta en la memoria local de tu navegador. Ningún dato sale de tu dispositivo.",
    faq3Q: "¿Qué define una pausa o corte de conversación?",
    faq3A:
      "Se considera pausa cuando transcurren más de 6 horas entre dos mensajes consecutivos.",
    faq4Q: "¿Funciona con exportaciones de Android y de iPhone?",
    faq4A:
      "Sí. El sistema admite todos los formatos de fecha de WhatsApp en iOS, Android y WhatsApp Web.",
    ctaTitle: "¿Listo para analizar la inactividad de tu chat?",
    ctaButton: "Analizar mi chat ahora",
    ctaNote: "100 % privado · Sin subida a servidores · Sin registro",
    disclaimer:
      "WhatsAnalyze es un proyecto de código abierto independiente y no está afiliado, respaldado ni patrocinado por WhatsApp o Meta.",
    hookCard1Title: "Distribución de actividad 24h",
    hookCard1Text:
      "Descubre a qué hora habláis más: desde el café de la mañana hasta altas horas de la noche.",
    hookCard2Title: "Nubes de palabras y emojis",
    hookCard2Text:
      "Descubre qué emojis y expresiones definen la dinámica de vuestra conversación.",
    hookCard3Title: "Dinámica de primeros en responder",
    hookCard3Text:
      "Desglose detallado de quién inicia temas, envía mensajes dobles y responde más rápido.",
    hookCard4Title: "Historia WhatsApp Wrapped",
    hookCard4Text:
      "Convierte tu chat en una retrospectiva estilo historia de Instagram para compartir.",
  },
  situationNewYear: {
    navLabel: "Propósitos de Año Nuevo",
    seoTitle:
      "Propósitos de Año Nuevo desde vuestro chat para {year} | WhatsAnalyze",
    seoDescription:
      "Deja que la IA lea tu chat de WhatsApp y haga una lista de propósitos de Año Nuevo para cada uno y para los dos juntos: metas personales y metas para vuestra relación. Con Pro, anonimizado para la IA.",
    ogTitle: "Crea propósitos de Año Nuevo para tu relación",
    ogDescription:
      "Siete preguntas de la investigación sobre relaciones, respondidas desde vuestro chat, con una lista de propósitos para cada uno y para los dos juntos.",
    heroTitle: "Crea propósitos de Año Nuevo para tu relación",
    heroSubtitle:
      "La IA lee vuestro chat buscando siete cosas que mantienen bien una relación o una amistad, y luego hace una lista de propósitos para cada uno y para los dos juntos: metas personales de lo que habláis y metas para cómo os tratáis.",
    heroNote:
      "Con Pro · Sobre los dos, para que puedas enviarlo · La IA solo recibe fragmentos anonimizados",
    continueButton: "Encontrar nuestros propósitos",
    exportGuide: "¿Cómo exporto un chat de WhatsApp?",
    checksEyebrow: "Qué revisa la IA",
    checksTitle: "Siete preguntas, respondidas a partir de vuestro chat",
    checksText:
      "Cada una viene de la investigación sobre relaciones o de un clásico balance de fin de año, y todas son cosas que un chat muestra de verdad. La IA las busca y luego te deja una pregunta para pensar.",
    asksYou: "Luego te pregunta",
    check1Title: "¿Hay respuesta cuando uno se acerca?",
    check1Text:
      "Cuando uno de los dos comparte algo o pide atención, ¿responde el otro? Las parejas que atienden a estos pequeños gestos siguen juntas con mucha más frecuencia (Gottman).",
    check1Ask: "¿Qué mensajes suyos dejé sin respuesta este año?",
    check2Title: "¿Cómo se reciben las buenas noticias?",
    check2Text:
      "Recibir las buenas noticias del otro con interés de verdad crea cercanía, más allá del apoyo en los momentos difíciles (Gable y Reis).",
    check2Ask: "Cuando me contó algo genial, ¿le pregunté más?",
    check3Title: "¿Quién empieza?",
    check3Text:
      "Quién abre las conversaciones y si ese equilibrio cambió a lo largo del año.",
    check3Ask: "¿Debería ser yo quien escriba primero más a menudo?",
    check4Title: "Planes que nunca se hicieron",
    check4Text:
      "«Tenemos que…»: los viajes, llamadas y quedadas de los que hablasteis y que nunca hicisteis.",
    check4Ask: "¿Cuáles queremos hacer de verdad el año que viene?",
    check5Title: "Lo que siempre vuelve",
    check5Text:
      "Un tema que acaba en roce una y otra vez merece un propósito propio.",
    check5Ask: "¿Qué haríamos distinto la próxima vez que salga?",
    check6Title: "Gratitud y apoyo",
    check6Text:
      "Con qué frecuencia os dais las gracias y os elogiáis, y quién estuvo en los momentos difíciles.",
    check6Ask: "¿Qué quiero agradecerle antes de que acabe el año?",
    check7Title: "Los mejores momentos",
    check7Text:
      "Cuándo os reísteis más y os sentisteis más cerca: lo que funciona merece repetirse.",
    check7Ask: "¿Cómo conseguimos más momentos así el año que viene?",
    exampleEyebrow: "Ejemplo",
    exampleTitle: "Así es un análisis",
    exampleText:
      "Un chat inventado con el diseño real: propósitos para cada uno y para los dos juntos, cada uno a partir de algo que muestra el chat.",
    exampleAnswer:
      "Vuestro chat es cálido y lleno de bromas, pero los planes siempre se aplazan. Cuatro propósitos para el próximo año: ¿con cuál empezáis?",
    exampleVibe: "Muchas risas, demasiados planes aplazados",
    exampleSummary:
      "Dos personas que claramente disfrutan juntas, responden rápido y bromean mucho, y que hablaron seis veces del mismo viaje de fin de semana sin reservarlo.",
    exampleResolution1Title: "Inscribirse en la media maratón",
    exampleResolution1Text:
      "Mia la mencionó en abril, mayo y septiembre. Las inscripciones abren en enero.",
    exampleResolution2Title: "Escribir primero una noche por semana",
    exampleResolution2Text:
      "En otoño, Mia empezó la mayoría de las conversaciones. Una noche por semana, empieza Sam.",
    exampleResolution3Title: "Reservar el fin de semana en el lago",
    exampleResolution3Text:
      "Salió seis veces entre marzo y octubre. Elegid una fecha en enero.",
    exampleBadge: "Ejemplo inventado",
    faqTitle: "Preguntas sobre el repaso de Año Nuevo",
    faq1Q: "¿Cómo encuentra la IA propósitos en un chat?",
    faq1A:
      "Lee vuestro chat buscando los siete puntos de arriba y hace una lista de propósitos para cada uno y para los dos juntos: metas personales que mencionáis en el chat y metas para cómo os tratáis. Cada uno sale de algo que muestra el chat. Si el chat no muestra suficiente, lo dice en lugar de adivinar.",
    faq2Q: "¿Puedo enviar el resultado a la otra persona?",
    faq2A:
      "Sí, en un chat entre dos personas. El análisis habla de los dos por vuestro nombre en lugar de dirigirse a una sola parte, así que puedes enviárselo a la otra persona por WhatsApp.",
    faq3Q: "¿Funciona también con amigos y familia?",
    faq3A:
      "Sí. Las siete preguntas sirven para cualquier chat: tu pareja, tu mejor amigo, tu madre o tu padre, un hermano, y también los chats de grupo.",
    faq4Q: "¿Se sube mi chat?",
    faq4A:
      "Tu chat se queda en tu dispositivo. Para la lectura, solo se envían fragmentos anonimizados a la IA en la nube (nombres de los participantes sustituidos; teléfonos, correos, enlaces e IBAN eliminados), y nuestro proveedor de IA no entrena con ellos.",
    faq5Q: "¿Es gratis?",
    faq5A:
      "No: la lectura de Año Nuevo es parte de Pro ({price}/mes) y Ultra. Las estadísticas del chat siguen siendo gratis, igual que la vista previa gratuita para las demás preguntas de IA.",
    ctaTitle: "Empezad el año nuevo mirando atrás, juntos",
    ctaButton: "Encontrar nuestros propósitos",
    ctaNote: "Con Pro · Sobre los dos · Anonimizado para la IA",
    exampleResolution4Title: "Hacer una pregunta más",
    exampleResolution4Text:
      "Las buenas noticias solían recibir un rápido «¡genial!» y nada más. Una pregunta de seguimiento lo convierte en una conversación.",
    privacy2Title: "Las estadísticas se quedan aquí",
    privacy2Text:
      "Los gráficos y las cifras se calculan en tu navegador. Nada de lo que leen sale de tu dispositivo.",
    privacy3Title: "Anonimizado para la IA",
    privacy3Text:
      "Para la lectura, solo se envían fragmentos anonimizados a la IA en la nube: nombres de los participantes sustituidos; teléfonos, correos, enlaces e IBAN eliminados. El proveedor de IA no entrena con ellos.",
  },
  situationSameFight: {
    navLabel: "¿Siempre la misma discusión?",
    seoTitle: "¿Siempre discutimos por lo mismo? Entiende tu chat de WhatsApp",
    seoDescription:
      "¿Por qué siempre discutimos por lo mismo? Deja que una IA lea vuestro chat de WhatsApp, señale los momentos que se repiten y sugiera cómo hablar de otra forma. Sin culpas ni veredictos, gratis en tu dispositivo.",
    ogTitle: "¿Por qué siempre discutimos por lo mismo?",
    ogDescription:
      "Deja que una IA lea tu chat de WhatsApp y muestre el patrón detrás de esa discusión que se repite, sin decidir quién tiene razón.",
    heroEyebrow: "¿Discusiones por WhatsApp?",
    heroTitle: "¿Por qué siempre discutimos por lo mismo?",
    heroSubtitle:
      "Añade tu chat de WhatsApp y la IA responde a una pregunta: ¿cómo podríamos comunicarnos mejor? Señala momentos de vuestros propios mensajes y sugiere qué podríais probar los dos, sin decidir quién tiene razón.",
    heroNote:
      "IA gratis en tu dispositivo · La IA en la nube solo recibe extractos anonimizados",
    continueButton: "Seguir con este chat",
    exportGuide: "¿Cómo exporto un chat de WhatsApp?",
    showEyebrow: "Lo que tu chat puede mostrar",
    showTitle: "Tú recuerdas cómo te sentiste. Tu chat recuerda cómo fue.",
    showText:
      "Cuándo escribisteis, quién escribió primero, cuánto tardaron las respuestas: eso es lo que WhatsAnalyze lee y cuenta de verdad en tu exportación.",
    show1Title: "Un análisis de cómo habláis",
    show1Text:
      "La IA responde a «¿Cómo podríamos comunicarnos mejor?» en unas pocas frases, señalando momentos de vuestro chat y sugiriendo qué podría probar cada uno.",
    show2Title: "Cuándo os escribís",
    show2Text:
      "Un mapa de calor de 24 horas de vuestro chat y cuánto escribe cada persona de noche. Si vuestras conversaciones más difíciles son tarde, verás cuánto de vuestro chat ocurre a esas horas.",
    show2Link: "Abrir el mapa de calor",
    show3Title: "Quién empieza las conversaciones",
    show3Text:
      "Después de seis horas o más de silencio, ¿quién escribe primero? Contado para cada persona, como porcentaje de todas vuestras conversaciones.",
    show3Link: "Ver quién empieza",
    show4Title: "Lo rápido que respondéis",
    show4Text:
      "Cuánto tarda cada uno en responder de media y quién suele contestar antes.",
    show4Link: "Ver tiempos de respuesta",
    show5Title: "Los silencios más largos",
    show5Text:
      "Los tres periodos de silencio más largos de vuestro chat, cuándo fueron y quién escribió primero después.",
    show5Link: "Ver los silencios",
    show6Title: "Ayuda con el próximo mensaje",
    show6Text:
      "Tras un análisis completo, puedes hacer preguntas sobre vuestro chat o pegar un mensaje que vas a enviar y recibir una versión más tranquila y clara, con tus propias palabras.",
    exampleEyebrow: "Un ejemplo",
    exampleTitle: "Así puede ser un análisis",
    exampleText:
      "Inventado para esta página, para que veas cómo es: la IA nombra un patrón, señala momentos y os sugiere un siguiente paso a los dos.",
    exampleBadge: "Ejemplo · Nora y Tom son ficticios",
    exampleVibe: "Muy unidos, con un roce recurrente",
    exampleSummary:
      "Nora y Tom se escriben todo el día, sobre todo de planes, cenas y amigos. El tono es cariñoso y bromista, con una tensión que vuelve una y otra vez: los cambios de plan de última hora. Normalmente se pasa a la mañana siguiente.",
    exampleAnswer:
      "Vuestros desacuerdos suelen empezar igual: un plan cambia a última hora, uno de los dos se entera por mensaje y, a partir de ahí, las respuestas se acortan. Nora suele hacer una pregunta directa y Tom responde con una broma, y cada uno parece leerlo de forma distinta. Las conversaciones que se calman rápido son aquellas en las que alguien dice cómo se sintió («Me hacía ilusión lo de esta noche») en lugar de qué salió mal. Podríais cerrar los planes antes durante el día y, cuando una conversación empiece a dar vueltas, proponer una llamada.",
    exampleDynamic1Title: "Las noches se calientan",
    exampleDynamic1Text:
      "El ir y venir que da vueltas pasa sobre todo después de las 23:00, cuando los dos respondéis con mensajes cortos y seguidos.",
    exampleDynamic2Title: "Los dos vuelven a acercarse",
    exampleDynamic2Text:
      "Tras un día en silencio, Tom suele escribir primero con una broma, y Nora le sigue con una pregunta sobre su día.",
    exampleDraft: "Déjalo. Siempre haces lo mismo.",
    exampleRewrite:
      "Me hacía mucha ilusión lo de esta noche y estoy decepcionada. ¿Podemos buscar otra noche esta semana?",
    exampleWhy:
      "Por qué: «Siempre haces lo mismo» suele reabrir la misma discusión en este chat. Decir cómo te sientes y proponer un siguiente paso le da a Tom algo a lo que responder.",
    limitsEyebrow: "Límites honestos",
    limitsTitle: "Lo que puede decirte y lo que no",
    limit1Title: "Patrones, no veredictos",
    limit1Text:
      "La IA señala momentos y sugiere qué probar. No decide quién tiene razón ni quién tiene la culpa, y no es terapia ni asesoramiento profesional.",
    limit2Title: "Solo lo que hay en el chat",
    limit2Text:
      "Las llamadas, el tono de voz y lo que pasó en persona no están en una exportación, y la IA puede malinterpretar la ironía o el contexto. Tómalo como una perspectiva y contrástalo con lo que sabes.",
    limit3Title: "Un chat corto dice poco",
    limit3Text:
      "Unas pocas docenas de mensajes o una mala semana no son un patrón. Cuanto más historial cubra tu exportación, más hay en lo que basarse. Si no hay suficiente, a la IA se le pide que lo diga.",
    privacyEyebrow: "Privado por defecto",
    privacyTitle: "Sus mensajes también están ahí",
    privacyText:
      "Un chat contiene las palabras de la otra persona además de las tuyas, así que aquí tienes exactamente adónde va.",
    privacy1Title: "Guardado solo en este dispositivo",
    privacy1Text:
      "Por defecto, tu chat se guarda en este navegador, en este dispositivo, para que puedas volver a él. Puedes elegir no guardarlo u olvidarlo cuando quieras.",
    privacy2Title: "Las estadísticas y la IA del dispositivo se quedan aquí",
    privacy2Text:
      "Las estadísticas y la IA en tu dispositivo funcionan en tu navegador. Nada de lo que leen sale de tu dispositivo.",
    privacy3Title: "Anonimizado para la nube",
    privacy3Text:
      "Si eliges la IA en la nube, incluida la vista previa gratis, solo se envían extractos anonimizados: nombres de los participantes sustituidos y teléfonos, correos, enlaces e IBAN eliminados. El proveedor de IA no entrena con ellos.",
    supportEyebrow: "Cuando es más que una discusión",
    supportTitle: "Si las discusiones te dan miedo",
    supportText:
      "Si alguien te amenaza, te controla o te hace sentir en peligro, un análisis de chat no es la ayuda que necesitas, y no tienes que afrontarlo solo/a. Cuando un chat o un mensaje apunta a abuso, amenazas o autolesiones, el coach de IA está hecho para parar e indicarte dónde pedir ayuda.",
    supportLink: "Encontrar una línea de ayuda en tu país",
    faqTitle: "Preguntas frecuentes",
    faq1Q: "¿Por qué siempre discutimos por lo mismo?",
    faq1A:
      "A menudo cambia el tema, pero no cómo se desarrolla: el mismo tipo de momento lo desencadena y cada uno responde como la última vez. Esta página no puede decirte con certeza por qué, pero tu chat puede mostrar cuándo suele pasar y cómo van los mensajes, y eso os da algo concreto de lo que hablar juntos.",
    faq2Q: "¿Me dirá quién tiene razón?",
    faq2A:
      "No. Está pensado para mostrar el patrón, no para elegir un ganador. A la IA se le pregunta cómo podríais comunicaros mejor, y responde con momentos de vuestro chat e ideas para los dos. No juzga a nadie y puede malinterpretar el contexto.",
    faq3Q: "¿Me ayuda a escribir el próximo mensaje?",
    faq3A:
      "Sí. Debajo de un análisis, «Ayúdame a responder» toma un mensaje que estás a punto de enviar y te sugiere una versión más tranquila y clara que mantiene lo que quieres decir, con una nota breve sobre lo que ha cambiado. Tú decides qué envías. Tras un análisis en tu dispositivo funciona allí gratis; tras la vista previa gratis en la nube tienes algunas respuestas gratis al día, y con Pro más.",
    faq4Q: "¿Es gratis?",
    faq4A:
      "Las estadísticas y el análisis con IA en tu dispositivo son gratis y sin cuenta, igual que las preguntas de seguimiento tras un análisis en el dispositivo. Sin suscripción también puedes probar una breve vista previa gratis en la nube, con algunas respuestas gratis del coach al día. El análisis completo en la nube y más respuestas en la nube cada día forman parte de Pro ({price}/mes).",
    faq5Q: "¿Se sube mi chat?",
    faq5A:
      "No para las estadísticas ni para la IA en tu dispositivo: funcionan en tu navegador y nada de lo que leen sale de tu dispositivo. Por defecto, el chat se guarda en este navegador para que puedas volver a él; puedes elegir no guardarlo u olvidarlo cuando quieras. Si eliges la IA en la nube, solo se envían extractos anonimizados (nombres de los participantes sustituidos; teléfonos, correos, enlaces e IBAN eliminados), y nuestro proveedor de IA no entrena con ellos. Antes de empezar puedes ver exactamente qué se enviaría.",
    faq6Q: "¿Funciona también con discusiones con amigos o familia?",
    faq6A:
      "Sí. Sirve cualquier chat de WhatsApp que exportes, ya sea con tu pareja, un amigo, tus padres o tus hermanos, y también los chats de grupo. La IA describe cómo se hablan las personas que hay en él, sean quienes sean.",
    faq7Q: "¿Cuánto chat necesita?",
    faq7A:
      "Cuanto más historial, mejor. Unas pocas docenas de mensajes o una sola semana difícil no muestran un patrón. Exporta el chat entero sin archivos multimedia; un chat largo no es problema.",
    ctaTitle: "Primero, ver el patrón. Después, hablarlo juntos.",
    ctaButton: "Analizar mi chat",
    ctaNote: "Gratis en tu dispositivo · Sin cuenta · Sin veredictos",
    disclaimer:
      "WhatsAnalyze es independiente y no está afiliado a WhatsApp ni a Meta. Un análisis con IA es una perspectiva para reflexionar, no terapia ni asesoramiento profesional.",
  },
  pageNameInactivity: "Inactividad y última respuesta en WhatsApp",
  toolsMessageCounter: {
    seoTitle: "Contador de mensajes y estadísticas de WhatsApp – WhatsAnalyze",
    seoDescription:
      "Estadísticas de WhatsApp gratis: mensajes por persona, porcentaje de cada uno, mensajes al día, líneas y el día más activo. En tu navegador, sin subir nada.",
    ogTitle: "Contador de mensajes y estadísticas de WhatsApp – WhatsAnalyze",
    ogDescription:
      "Estadísticas de WhatsApp gratis: mensajes por persona, porcentaje de cada uno, mensajes al día, líneas y el día más activo. En tu navegador, sin subir nada.",
    heroEyebrow: "Herramienta gratuita para WhatsApp",
    heroTitle: "Contador de mensajes y líneas de WhatsApp",
    heroSubtitle: "Mira quién escribe más y cuándo.",
    heroNote: "Gratis · Sin cuenta",
    reportEyebrow: "Métricas en tiempo real",
    reportTitle: "Volumen de mensajes y distribución de líneas",
    reportText:
      "Calculado directamente a partir de tu exportación en la memoria local del navegador.",
    metricTotalMessages: "MENSAJES TOTALES",
    metricTotalLines: "LÍNEAS TOTALES",
    metricDailyAverage: "MENSAJES / DÍA",
    metricBusiestDay: "DÍA MÁS ACTIVO",
    captionMessagesOverDays: "En {days} días en total",
    captionLinesPerMsg: "Media de {avg} líneas por mensaje",
    captionLinesPerMsgOne: "Una línea por mensaje",
    captionDailyAvg: "Ritmo diario de mensajes",
    captionDayRecord: "{count} mensajes enviados",
    participantsTitle: "Participación y reparto de mensajes",
    participantsCount: "{count} PARTICIPANTES",
    colParticipant: "Participante",
    colMessages: "Mensajes",
    colShare: "Porcentaje",
    colLines: "Líneas",
    colChars: "Caracteres",
    hookEyebrow: "Más que solo contar",
    hookTitle: "¿Listo para nubes de palabras y Wrapped anual?",
    hookText:
      "WhatsAnalyze convierte tu chat en gráficos completos, métricas y una historia Wrapped para compartir. 100 % privado.",
    hookButton: "Abrir analizador completo de WhatsApp →",
    hookNote: "Transición inmediata · Sin volver a subir · Gratis",
    stepsEyebrow: "Guía paso a paso",
    stepsTitle: "Cómo contar los mensajes de tu chat",
    step1Title: "Exportar chat de WhatsApp",
    step1Text:
      "Abre WhatsApp, pulsa en los ajustes del chat, selecciona 'Exportar chat' y elige 'Sin archivos'.",
    step2Title: "Soltar archivo aquí",
    step2Text:
      "Suelta el archivo .txt o .zip en el recuadro superior. El análisis se realiza localmente en milisegundos.",
    step3Title: "Ver estadísticas al instante",
    step3Text:
      "Revisa la proporción de mensajes por persona, líneas totales y tu día récord de conversación.",
    guideLink: "Guía detallada para exportar WhatsApp",
    faqTitle: "Preguntas frecuentes",
    faq1Q: "¿Puede contar mensajes en grupos grandes?",
    faq1A:
      "Sí. Admite chats individuales y grupos con decenas de participantes y miles de mensajes.",
    faq2Q: "¿Cómo se cuentan los mensajes de varias líneas?",
    faq2A:
      "Se cuenta cada mensaje individual y simultáneamente se desglosan las líneas reales de texto.",
    faq3Q: "¿Se sube algún dato a servidores?",
    faq3A:
      "Nunca. Todo el análisis se ejecuta en tu navegador sin transferir archivos a la red.",
    faq4Q: "¿Funciona en Android y en iPhone?",
    faq4A:
      "Sí, es totalmente compatible con los formatos de fecha y hora de iOS, Android y WhatsApp Web.",
    ctaTitle: "¿Listo para contar los mensajes de tu chat?",
    ctaButton: "Contar mis mensajes ahora",
    ctaNote: "100 % privado · Sin subida a servidores · Sin registro",
    disclaimer:
      "WhatsAnalyze es un proyecto de código abierto independiente y no está afiliado, respaldado ni patrocinado por WhatsApp o Meta.",
  },
  situationTextingFirst: {
    navLabel: "¿Siempre escribes tú primero?",
    seoTitle: "¿Siempre escribes tú primero? Quién empieza en WhatsApp",
    seoDescription:
      "¿Siempre escribo yo primero? Mira quién empieza las conversaciones en tu chat de WhatsApp y lo rápido que responde cada uno. Gratis y en tu dispositivo.",
    heroEyebrow: "Quién empieza la conversación",
    heroTitle: "¿Siempre escribes tú primero?",
    heroSubtitle: "Compara lo rápido que responde cada uno.",
    heroNote: "Gratis · Sin cuenta",
    offerLabel: "Pregunta quién pone más empeño en tu chat con {name}",
    resultsEyebrow: "Tu chat en números",
    resultsTitle: "Quién empieza y lo rápido que responde cada uno",
    resultsText:
      "Léelos juntos. Empezar menos conversaciones pero responder en minutos también es esfuerzo.",
    resultsFew:
      "Conversaciones hasta ahora: {count}. Todavía son pocas para sacar conclusiones.",
    resultsHow:
      "Una conversación la empieza quien escribe primero tras al menos seis horas de silencio. El tiempo de respuesta es el promedio de lo que tarda cada persona en contestar a otra, contando las respuestas dentro de un día.",
    numbersStarted: "de las conversaciones iniciadas",
    numbersStartedOf: "{count} de {total} conversaciones",
    numbersReply: "Respuesta media",
    numbersNoReplies: "Aún sin respuestas",
    numbersLast: "Último mensaje",
    numbersMessages: "Mensajes",
    numbersMore: "Otras personas en este chat: {count}",
    nextTitle: "¿Quieres algo más que horas y minutos?",
    nextText:
      "La IA puede leer los propios mensajes y responder a «¿Quién pone más empeño en este chat?». Tu chat ya está abierto, así que no hay que subir nada de nuevo.",
    nextButton: "Preguntar quién pone más empeño",
    nextNote:
      "Gratis en tu dispositivo, o como vista previa gratuita en la nube, que solo envía fragmentos anonimizados.",
    showEyebrow: "Lo que tu chat puede mostrar",
    showTitle: "Los números detrás de la sensación",
    showText: "Todo se cuenta a partir de tu chat exportado, en tu navegador.",
    show1Title: "Quién empieza las conversaciones",
    show1Text:
      "La parte de las conversaciones que inicia cada persona y cuántas son. Una conversación nueva empieza tras seis horas de silencio.",
    show2Title: "Lo rápido que responde cada uno",
    show2Text:
      "El tiempo medio de respuesta de cada persona, justo al lado de su porcentaje: así se ve tanto empezar menos como responder rápido.",
    show3Title: "Quién escribió el último, y cuándo",
    show3Text:
      "Cuándo escribió cada uno por última vez y cuántos mensajes ha enviado cada persona.",
    show4Title: "Lo que dicen los mensajes",
    show4Text:
      "Si quieres más, la IA lee el propio chat y responde a «¿Quién pone más empeño en este chat?» con palabras claras.",
    exampleEyebrow: "Un ejemplo",
    exampleTitle: "Mia empieza más. Leo responde más rápido.",
    exampleText:
      "Dos personas inventadas, para mostrar cómo leer los números. Mia inicia unas dos terceras partes de sus conversaciones; Leo suele responder en pocos minutos. Ninguno de los dos números dice a quién le importa más.",
    exampleCaption: "Ejemplo · Mia y Leo son inventados",
    exampleVibe: "Un ir y venir tranquilo, de cada día",
    exampleSummary:
      "Mia y Leo se escriben casi a diario: planes para el fin de semana, historias del trabajo y una broma recurrente sobre las plantas de Leo.",
    exampleAnswer:
      "Los dos, de maneras distintas. Mia abre la mayoría de las conversaciones, a menudo con un plan o una pregunta sobre el día de Leo. Leo empieza menos, pero responde en minutos y hace las preguntas que mantienen viva la conversación. Si a Mia le gustaría que Leo escribiera primero más a menudo, vale la pena decírselo. El chat no puede decidirlo por ellos.",
    limitsEyebrow: "Límites honestos",
    limitsTitle: "Quién escribe primero no lo es todo",
    limitsText:
      "Los números muestran un patrón en un chat. No miden cuánto le importas a alguien ni te dicen si una amistad o una relación es unilateral.",
    limit1Title: "Cada persona tiene su estilo",
    limit1Text:
      "Algunas personas planean y escriben. Otras casi nunca empiezan, pero responden rápido y con cariño. Las dos cosas forman parte de mantener el contacto.",
    limit2Title: "La vida pasa fuera del chat",
    limit2Text:
      "Los horarios de trabajo, las zonas horarias, las llamadas y el tiempo juntos no aparecen en una exportación de WhatsApp.",
    limit3Title: "Patrones, no veredictos",
    limit3Text:
      "Un 70 % describe lo que pasó en este chat. Lo que significa lo decides tú, y quizá valga la pena hablarlo.",
    limit4Title: "Un chat corto dice poco",
    limit4Text:
      "Unas pocas semanas o unas decenas de conversaciones pueden inclinarse hacia cualquier lado. Cuanto más largo es el chat, más dicen los números.",
    supportTitle: "Cuando se trata de algo más que un chat",
    privacyEyebrow: "Privado por diseño",
    privacyTitle: "Tu chat sigue siendo tuyo",
    privacy1Title: "Contado en tu dispositivo",
    privacy1Text:
      "Los números se calculan en tu navegador. Tu chat no se envía a ningún sitio para contarlos.",
    privacy2Title: "Guardado aquí, si quieres",
    privacy2Text:
      "Por defecto, tu chat se guarda solo en este dispositivo, para que puedas volver sin subirlo de nuevo. Toca «No guardar» para deshacerlo, u olvídalo cuando quieras.",
    privacy3Title: "La IA, a tu manera",
    privacy3Text:
      "Con la IA en tu dispositivo, tu chat nunca sale de él. La vista previa gratuita en la nube solo envía fragmentos anonimizados (nombres de los participantes sustituidos; teléfonos, correos, enlaces e IBAN eliminados), y el proveedor de IA no entrena con ellos.",
    stepsTitle: "Cómo revisar tu chat",
    step1Title: "Exporta el chat",
    step1Text:
      "En WhatsApp, abre el chat, toca su nombre arriba y luego «Exportar chat» y «Sin archivos».",
    step2Title: "Suéltalo aquí",
    step2Text:
      "Suelta el archivo en el recuadro de arriba de esta página, o elígelo. Se lee en tu navegador.",
    step3Title: "Lee los dos números",
    step3Text:
      "Mira juntos quién empieza y lo rápido que responde cada uno. Si quieres, pregúntale a la IA por la historia que hay detrás.",
    stepsGuide: "Guía detallada de exportación para iPhone y Android",
    faqTitle: "Preguntas frecuentes",
    faq1Q: "¿Cómo sé si siempre escribo yo primero?",
    faq1A:
      "Exporta el chat de WhatsApp y suéltalo en el recuadro de esta página. La página cuenta quién escribió primero en cada conversación y muestra el porcentaje de cada persona junto a lo rápido que responde. Una conversación nueva empieza cuando alguien escribe tras al menos seis horas de silencio.",
    faq2Q: "Si siempre escribo yo primero, ¿es una amistad unilateral?",
    faq2A:
      "No por sí solo. A algunas personas les gusta empezar conversaciones y otras responden mejor; el trabajo, las zonas horarias y el tiempo juntos también cuentan. Los números te ayudan a ver un patrón. Si te parece justo, eso solo se aclara hablando entre los dos.",
    faq3Q: "¿Qué cuenta como empezar una conversación?",
    faq3A:
      "El primer mensaje del chat y cada mensaje enviado tras al menos seis horas sin mensajes. El tiempo de respuesta es el promedio de lo que tarda cada persona en contestar a otra, contando las respuestas dentro de un día.",
    faq4Q: "¿Se sube mi chat?",
    faq4A:
      "No para los números: se cuentan en tu navegador. Por defecto, tu chat se guarda solo en este dispositivo, y puedes deshacerlo. Si preguntas a la IA, con la IA en tu dispositivo todo se queda en tu dispositivo, y la vista previa gratuita en la nube solo envía fragmentos anonimizados (nombres de los participantes sustituidos; teléfonos, correos, enlaces e IBAN eliminados). El proveedor de IA no entrena con ellos.",
    faq5Q: "¿Funciona con amigos, familia y grupos?",
    faq5A:
      "Sí, con cualquier chat de WhatsApp que puedas exportar. En un grupo, cada persona tiene su propio porcentaje de conversaciones iniciadas y su propio tiempo de respuesta.",
    faq6Q: "¿Es gratis?",
    faq6A:
      "Los números de esta página son gratis y no necesitan cuenta. La lectura con IA es gratis en tu dispositivo, y la IA en la nube tiene una vista previa gratuita. El informe completo en la nube forma parte de WhatsAnalyze Pro ({price}/mes).",
    ctaTitle: "Mira quién empieza las conversaciones en tu chat",
    ctaButton: "Revisar mi chat",
    ctaNote: "Gratis · Sin cuenta · Contado en tu dispositivo",
    disclaimer:
      "WhatsAnalyze muestra patrones en un chat, no veredictos sobre personas ni relaciones. Es un proyecto de código abierto independiente y no está afiliado, respaldado ni patrocinado por WhatsApp o Meta.",
  },
  toolsWordCounter: {
    seoTitle: "Contador de palabras y vocabulario de WhatsApp – WhatsAnalyze",
    seoDescription:
      "Descubre el recuento total de palabras, riqueza léxica, longitud media de mensajes y las palabras más usadas en tus chats de WhatsApp 100 % privado.",
    ogTitle: "Contador de palabras y vocabulario de WhatsApp – WhatsAnalyze",
    ogDescription:
      "Analiza el total de palabras, vocabulario único y términos más frecuentes de tus chats de WhatsApp sin subir datos.",
    heroEyebrow: "Herramienta gratuita para WhatsApp",
    heroTitle: "Contador de palabras y vocabulario de WhatsApp",
    heroSubtitle:
      "Mira cuántas palabras distintas usas y cuáles se repiten más.",
    heroNote: "Gratis · Sin cuenta",
    reportEyebrow: "Métricas léxicas",
    reportTitle: "Análisis de palabras y vocabulario del chat",
    reportText:
      "Calculado directamente a partir de tu conversación en la memoria local del navegador.",
    metricTotalWords: "PALABRAS TOTALES",
    metricUniqueWords: "VOCABULARIO ÚNICO",
    metricAvgWords: "MEDIA PALABRAS / MSG",
    metricLongestMessage: "MENSAJE MÁS LARGO",
    captionUniqueRatio: "{count} palabras distintas empleadas",
    captionAvgPace: "Longitud media de frase",
    captionLongestBy: "De {author} ({words} palabras)",
    topWordsTitle: "Palabras más frecuentes en el chat",
    topWordsSubtitle: "Filtrado automático de palabras vacías aplicado",
    participantsTitle: "Desglose de vocabulario por participante",
    participantsCount: "{count} PARTICIPANTES",
    colParticipant: "Participante",
    colWords: "Palabras",
    colUniqueWords: "Palabras únicas",
    colAvgWords: "Palabras/Mensaje",
    colShare: "Porcentaje",
    hookEyebrow: "Más que contar palabras",
    hookTitle: "Explora nubes de palabras y gráficos completos",
    hookText:
      "WhatsAnalyze genera nubes de palabras interactivas, curvas de actividad 24h e historias Wrapped anuales. 100 % privado.",
    hookButton: "Abrir analizador completo de WhatsApp →",
    hookNote: "Transición inmediata · Sin volver a subir · Gratis",
    stepsEyebrow: "Guía paso a paso",
    stepsTitle: "Cómo analizar las palabras de tu chat",
    step1Title: "Exportar chat de WhatsApp",
    step1Text:
      "Abre el chat, toca en el nombre del contacto, pulsa 'Exportar chat' y selecciona 'Sin archivos'.",
    step2Title: "Soltar archivo aquí",
    step2Text:
      "Suelta el archivo .txt o .zip en el área superior. El conteo se ejecuta en milisegundos en tu dispositivo.",
    step3Title: "Descubrir tu vocabulario",
    step3Text:
      "Descubre vuestras palabras favoritas, el volumen total y el mensaje más extenso.",
    guideLink: "Guía detallada para exportar WhatsApp",
    faqTitle: "Preguntas frecuentes",
    faq1Q: "¿Cómo se mide el vocabulario único?",
    faq1A:
      "Se identifica cada palabra distinta empleada a lo largo del chat para evaluar la variedad de vuestra comunicación.",
    faq2Q: "¿Se filtran palabras comunes como 'el', 'de' o 'que'?",
    faq2A:
      "Sí. La sección de términos destacados filtra las palabras gramaticales comunes para resaltar los vocablos con significado.",
    faq3Q: "¿Mis conversaciones se suben a servidores?",
    faq3A:
      "No. El análisis y conteo léxico se ejecutan íntegramente en la memoria de tu navegador.",
    faq4Q: "¿Es compatible con varios idiomas?",
    faq4A:
      "Sí. Funciona a la perfección con chats en español, inglés, alemán, francés, portugués, italiano y más.",
    ctaTitle: "¿Listo para analizar las palabras de tu chat?",
    ctaButton: "Contar palabras ahora",
    ctaNote: "100 % privado · Sin subida a servidores · Sin registro",
    disclaimer:
      "WhatsAnalyze es un proyecto de código abierto independiente y no está afiliado, respaldado ni patrocinado por WhatsApp o Meta.",
  },
  situationLosingInterest: {
    navLabel: "¿Está perdiendo el interés?",
    appName: "Tiempos de respuesta y silencios en WhatsApp",
    seoTitle:
      "¿Está perdiendo el interés? Mira los tiempos de respuesta en WhatsApp",
    seoDescription:
      "¿Tarda cada vez más en contestar o te escribe menos que antes? Mira el tiempo medio de respuesta de cada persona, los silencios más largos y quién escribe primero. Gratis y privado, en tu dispositivo.",
    heroEyebrow: "¿Tarda cada vez más en contestar?",
    heroTitle: "¿Está perdiendo el interés?",
    heroSubtitle:
      "Respuestas más lentas, menos mensajes, silencios más largos: es fácil pensar lo peor. Las horas de los mensajes de tu chat muestran qué ha cambiado de verdad y cuándo, para que puedas mirarlo con calma antes de sacar conclusiones.",
    heroNote: "Gratis · Sin cuenta",
    offerLabel: "Pregúntale a la IA por tu chat con {name}",
    resultEyebrow: "Tu chat",
    resultTitle: "Lo que muestra tu chat",
    resultText:
      "Calculado en tu dispositivo a partir de la hora de cada mensaje. Patrones, no un veredicto.",
    resultNowLabel: "Cómo están las cosas",
    resultNow: "El último mensaje fue {time}, de {name}.",
    resultNowNote:
      "Contado hasta hoy. Si exportaste el chat hace tiempo, parecerá más tranquilo de lo que es.",
    status_active: "Ha habido mensajes en los últimos dos días.",
    status_dormant:
      "Lleva unos días en calma, algo habitual en una semana ajetreada.",
    status_inactive: "Lleva más de una semana en calma.",
    status_ghosted: "Lleva más de un mes en calma.",
    resultPeopleTitle: "Persona a persona",
    resultReply: "Respuesta media",
    resultReplyNone: "Muy pocas respuestas",
    resultStarted: "Escribió primero",
    resultMessages: "Mensajes",
    resultMorePeople: "Y {count} personas más en este grupo.",
    resultPeopleNote:
      "Respuesta media: cuánto tarda alguien en contestar a la otra persona, contando solo las respuestas en menos de un día. Escribió primero: con qué frecuencia alguien retomó el chat tras seis horas o más de silencio.",
    resultGapsTitle: "Los silencios más largos",
    resultGapEnded: "Después, {name} escribió primero",
    resultSpan: "{count} mensajes en {days} días",
    resultAiButton: "Pregúntale a la IA por este chat",
    resultAiNote:
      "Responde a «¿Hay algo que deba preocuparme?» y antes te pregunta quién eres tú. No hace falta volver a añadir el chat.",
    resultTimelineLink: "Ver tus mensajes a lo largo del tiempo",
    showEyebrow: "Lo que tu chat puede mostrar",
    showTitle: "Los hechos detrás de la sensación",
    showText: "Todo se cuenta a partir de tu exportación. Nada se adivina.",
    show1Title: "Tiempos de respuesta, de cada persona",
    show1Text:
      "Cuánto tarda de media cada persona en contestar a la otra. Solo cuentan las respuestas en menos de un día, para que un silencio largo no lo distorsione.",
    show2Title: "Los silencios más largos",
    show2Text:
      "Los tres silencios más largos del chat, cuándo fueron y quién escribió primero después.",
    show3Title: "Quién escribe primero",
    show3Text:
      "Tras seis horas o más sin mensajes, quién retoma la conversación, como porcentaje para cada persona.",
    show4Title: "Cómo están las cosas hoy",
    show4Text: "Cuándo se envió el último mensaje y quién lo envió.",
    show5Title: "Mensajes a lo largo del tiempo",
    show5Text:
      "El análisis completo dibuja tus mensajes día a día, del primero al último, para que veas si algo cambió y cuándo.",
    show5Link: "Abrir el análisis",
    exampleEyebrow: "Un ejemplo",
    exampleTitle: "Así se lee el chat de Sam y Alex",
    exampleText:
      "Números inventados de dos personas ficticias, presentados igual que se verá tu propio chat.",
    exampleBadge: "Ejemplo · Sam y Alex son ficticios",
    exampleReadingTitle: "Leerlo con calma",
    exampleNote1:
      "Alex tarda más de media en contestar y aun así empieza casi la mitad de las conversaciones. Tardar más no significa tener menos interés.",
    exampleNote2:
      "El silencio más largo duró cuatro días en agosto. ¿Un viaje? ¿Una semana complicada? Los números no lo saben, y no fingen saberlo.",
    exampleNote3:
      "Nada de esto dice cómo se siente cada uno. Si Sam tiene dudas, hablar con Alex le dirá más que cualquier gráfico.",
    limitsEyebrow: "Antes de sacar conclusiones",
    limitsTitle: "Las respuestas lentas suelen tener motivos normales",
    limitsText:
      "Un mes de mucho trabajo, exámenes, unas vacaciones, una semana de estrés, una costumbre nueva como silenciar las notificaciones: todo eso aparece en un chat como respuestas más lentas y pausas más largas.",
    limit1Title: "Patrones, no veredictos",
    limit1Text:
      "Los números muestran cuándo y con qué frecuencia hubo mensajes, nunca por qué. No pueden decirte qué siente o qué pretende nadie.",
    limit2Title: "Un chat corto dice poco",
    limit2Text:
      "Con solo unas semanas de mensajes, una semana ajetreada mueve todas las medias. Cuanto más largo es el chat, más significan los números.",
    limit3Title: "Un chat no lo es todo",
    limit3Text:
      "Las llamadas, el tiempo juntos y otras apps no aparecen en una exportación. Escribir menos puede significar simplemente hablar más por otro lado.",
    limit4Title: "Hablar ayuda más que contar",
    limit4Text:
      "Si algo se siente distinto, un amable «¿Va todo bien? Echo de menos hablar contigo» suele decirte más que cualquier estadística, y se recibe mejor sin los números como prueba.",
    supportTitle: "Si esto te pesa mucho o no te sientes a salvo",
    aiEyebrow: "Una segunda lectura",
    aiTitle: "Pregúntale a la IA qué ve",
    aiText:
      "Las horas de los mensajes solo dicen hasta cierto punto. La IA lee los propios mensajes y responde a una pregunta: «¿Hay algo que deba preocuparme?». Antes te pregunta quién eres tú y lo recuerda para la próxima vez.",
    aiCard1Title: "Gratis, en tu dispositivo",
    aiCard1Text:
      "La IA en el dispositivo funciona en tu navegador. Tu chat no sale de tu dispositivo.",
    aiCard2Title: "O una vista previa gratuita en la nube",
    aiCard2Text:
      "Solo se envían fragmentos anonimizados: los nombres de los participantes del chat se sustituyen y se eliminan teléfonos, correos, enlaces y números de cuenta (IBAN). El proveedor de IA no entrena con ellos.",
    aiCard3Title: "Ahí cuando vuelvas",
    aiCard3Text:
      "Tu chat se guarda en este dispositivo para que puedas abrirlo de nuevo más tarde sin volver a subirlo. Elige «No guardar» si prefieres que no.",
    aiButton: "Preguntar a la IA",
    faqTitle: "Preguntas frecuentes",
    faq1Q:
      "Si tarda más en contestar, ¿significa que está perdiendo el interés?",
    faq1A:
      "Por sí solo, no. Las respuestas se vuelven más lentas por muchos motivos: trabajo, exámenes, viajes, salud, estrés o simplemente un nuevo hábito con el teléfono. Los números muestran qué cambió y cuándo. El porqué solo te lo puede decir la otra persona.",
    faq2Q: "¿Cómo se calcula el tiempo medio de respuesta?",
    faq2A:
      "Cada vez que una persona contesta a la otra en menos de 24 horas, el tiempo entre ambos mensajes cuenta como una respuesta, y se muestra la media para cada persona. Las pausas de más de un día cuentan como silencios.",
    faq3Q: "¿Puedo ver si las respuestas se han vuelto más lentas últimamente?",
    faq3A:
      "Esta página muestra las medias de todo el chat y cuándo fueron los silencios más largos. Para ver cómo cambió el número de mensajes con el tiempo, abre el análisis completo: su cronología muestra tus mensajes día a día, del primero al último.",
    faq4Q: "¿Se sube mi chat a algún sitio?",
    faq4A:
      "No. Los números de esta página se calculan en tu navegador, en tu dispositivo. El chat se guarda en este dispositivo para que puedas volver a abrirlo, y puedes decidir no guardarlo u olvidarlo cuando quieras. Solo si eliges la IA en la nube, incluida su vista previa gratuita, se envían fragmentos anonimizados: nombres de los participantes sustituidos y teléfonos, correos, enlaces y números de cuenta (IBAN) eliminados. El proveedor de IA no entrena con ellos.",
    faq5Q: "¿Debería enseñarle estos números?",
    faq5A:
      "Te sugerimos empezar por cómo te sientes. Las estadísticas pueden sonar a reproche, mientras que un sencillo «Echo de menos hablar contigo, ¿va todo bien?» invita a una respuesta sincera.",
    faq6Q: "¿Con qué chats funciona?",
    faq6A:
      "Con cualquier chat de WhatsApp que exportes, desde iPhone o Android, individual o de grupo, en cualquier idioma. Expórtalo sin archivos multimedia y suelta el archivo .zip o .txt en el recuadro de arriba.",
    ctaTitle: "Mira qué ha cambiado de verdad",
    ctaButton: "Revisar tu chat",
    ctaNote: "Gratis · Sin cuenta · Calculado en tu dispositivo",
    disclaimer:
      "WhatsAnalyze es un proyecto independiente y no está afiliado a WhatsApp ni a Meta. Los números describen patrones en un chat. No pueden decirte qué siente o qué pretende nadie, y no sustituyen una buena conversación.",
  },
  toolsChatHeatmap: {
    seoTitle: "Horas pico y mapa de calor 24h de WhatsApp – WhatsAnalyze",
    seoDescription:
      "Descubre a qué horas alcanza el pico tu chat de WhatsApp a lo largo de 24 horas. Compara día y noche 100 % privado en tu navegador.",
    ogTitle: "Horas pico y mapa de calor 24h de WhatsApp – WhatsAnalyze",
    ogDescription:
      "Analiza cuándo se envían más mensajes y compara patrones de día y noche en tus chats de WhatsApp sin subir datos.",
    heroEyebrow: "Herramienta gratuita para WhatsApp",
    heroTitle: "Horas pico y mapa de calor 24h de WhatsApp",
    heroSubtitle:
      "Descubre las horas más activas y cuánto se escribe de noche.",
    heroNote: "Gratis · Sin cuenta",
    reportEyebrow: "Métricas de actividad",
    reportTitle: "Informe de actividad 24 horas y mapa de calor",
    reportText:
      "Calculado directamente a partir de las marcas de tiempo en la memoria local de tu navegador.",
    metricPeakHour: "HORA PICO",
    metricPeakDay: "DÍA MÁS ACTIVO",
    metricDaytime: "ACTIVIDAD DIURNA",
    metricNighttime: "ACTIVIDAD NOCTURNA",
    captionPeakCount: "{count} mensajes en la hora pico",
    captionPeakDayPct: "{pct} % de todos los mensajes",
    captionDayHours: "6:00 – 22:00",
    captionNightHours: "22:00 – 6:00",
    chartTitle: "Distribución de actividad de mensajes en 24 horas",
    chartSubtitle: "Mensajes totales enviados según la hora del día",
    participantsTitle: "Reparto día/noche por participante",
    participantsCount: "{count} PARTICIPANTES",
    colParticipant: "Participante",
    colPeakHour: "Hora pico",
    colDayShare: "Porcentaje diurno",
    colNightShare: "Porcentaje nocturno",
    colTotal: "Mensajes totales",
    hookEyebrow: "Más que solo horas pico",
    hookTitle: "Descubre cronogramas anuales y velocidad de respuesta",
    hookText:
      "WhatsAnalyze convierte tu chat en gráficos interactivos, métricas de respuesta y tu historia Wrapped anual. 100 % privado.",
    hookButton: "Abrir analizador completo de WhatsApp →",
    hookNote: "Transición inmediata · Sin volver a subir · Gratis",
    stepsEyebrow: "Guía paso a paso",
    stepsTitle: "Cómo analizar las horas de actividad de tu chat",
    step1Title: "Exportar chat de WhatsApp",
    step1Text:
      "Abre el chat, toca en el nombre del contacto, pulsa 'Exportar chat' y selecciona 'Sin archivos'.",
    step2Title: "Soltar archivo aquí",
    step2Text:
      "Suelta el archivo .txt o .zip en el recuadro superior. Las marcas de tiempo se procesan en milisegundos.",
    step3Title: "Explorar mapa de calor",
    step3Text:
      "Descubre vuestras horas pico y quién suele escribir hasta altas horas de la noche.",
    guideLink: "Guía detallada para exportar WhatsApp",
    faqTitle: "Preguntas frecuentes",
    faq1Q: "¿Cómo se definen los horarios diurno y nocturno?",
    faq1A:
      "El horario diurno comprende de 6:00 a 22:00. El horario nocturno cubre de 22:00 a 6:00.",
    faq2Q: "¿Se ajusta a la zona horaria?",
    faq2A:
      "Las fechas del archivo reflejan la zona horaria del dispositivo desde el que se realizó la exportación.",
    faq3Q: "¿Puedo ver quién escribe más por la noche?",
    faq3A:
      "Sí. La tabla desglosa con exactitud el porcentaje diurno y nocturno de cada participante.",
    faq4Q: "¿Se sube algún archivo a servidores?",
    faq4A: "No. Todo el análisis se realiza localmente en el navegador.",
    ctaTitle: "¿Listo para descubrir vuestras horas más activas?",
    ctaButton: "Analizar horas de chat ahora",
    ctaNote: "100 % privado · Sin subida a servidores · Sin registro",
    disclaimer:
      "WhatsAnalyze es un proyecto de código abierto independiente y no está afiliado, respaldado ni patrocinado por WhatsApp o Meta.",
  },
  situationWhatToReply: {
    exampleCtaButton: "Subir el chat completo",
    exampleStart: "Consigue tu respuesta",
    forLabel: "¿De quién es?",
    for_partner: "Pareja",
    for_friend: "Amistad",
    for_family: "Familia",
    for_work: "Trabajo",
    for_other: "Otro",
    exampleWholeChat: "Con el chat completo",
    againText:
      "Esta respuesta solo conocía un mensaje. Con el chat completo sabe lo que pasó entre vosotros y cómo sueles escribir.",
    wholeChat1: "Más precisa: sabe lo que ha pasado entre vosotros",
    wholeChat2: "Con tu estilo: escribe como sueles escribir tú",
    wholeChat3: "Más acertada: sabe cómo reacciona la otra persona",
    upsellTitle: "¿Mejor subir el chat completo?",
    upsellYes: "Sí, subir mi chat",
    upsellNo: "No, solo este mensaje",
    pastePro: "Más respuestas con Pro",
    pasteAgain: "Otra versión",
    pasteCopied: "Copiado ✓",
    pasteCopy: "Copiar",
    pasteDraftToggle: "Ya tengo un borrador",
    pasteMessageLabel: "El mensaje (o mensajes) que recibiste",
    pasteMessagePlaceholder: "Pega aquí el mensaje",
    pasteDraftLabel: "Tu borrador (opcional)",
    pasteDraftPlaceholder: "Lo que quieres decir, más o menos",
    pasteButton: "Sugerir respuesta",
    mode_paste: "Pegar un mensaje",
    mode_chat: "Todo el chat",
    chatMessages: "{n} mensajes",
    chatChange: "Cambiar",
    pasteThinking: "Escribiendo una respuesta…",
    pasteNote:
      "Los nombres de quien escribe, números, emails y enlaces se quitan antes. Algunas respuestas gratis al día.",
    navLabel: "¿Qué le respondo?",
    seoTitle:
      "¿Qué le respondo? Pega el mensaje y recibe una respuesta – WhatsAnalyze",
    seoDescription:
      "Pega el mensaje que te enviaron y recibe al instante una sugerencia de respuesta, sin exportar el chat. Añade tu borrador y la IA lo hace más tranquilo y claro. Para una respuesta que conoce todo tu chat de WhatsApp, sube el chat.",
    ogTitle: "¿Qué le respondo? Pega el mensaje y recibe una respuesta",
    ogDescription:
      "Pega el mensaje que te enviaron y recibe al instante una sugerencia de respuesta, sin exportar el chat. Añade tu borrador y la IA lo hace más tranquilo y claro. Para una respuesta que conoce todo tu chat de WhatsApp, sube el chat.",
    heroTitle: "¿Qué le respondo?",
    heroSubtitle: "Pega el mensaje y recibe una respuesta lista para enviar.",
    offerChat: "Ayuda para responder a {name}",
    offerGroup: "Ayuda para responder en {name}",
    exampleBadge: "Ejemplos · todas las personas son ficticias",
    exampleHeading: "Así puede ser una respuesta",
    exampleReplyLabel: "Respuesta sugerida",
    faqTitle: "Preguntas sobre la ayuda para responder",
    privacyLine:
      "Tu chat se lee en tu navegador y se guarda solo en este dispositivo.",
    faq1Q: "¿La IA puede decirme qué responder?",
    faq1A:
      "Sí. Pega el mensaje que recibiste y obtén una respuesta lista para enviar, con una breve explicación. Añade tu borrador y te lo devuelve más tranquilo y claro.",
    faq2Q: "¿Es gratis?",
    faq2A:
      "Sí: unas cuantas respuestas a un mensaje pegado son gratis cada día, y unas cuantas con el chat completo también. Pro ({price} al mes) te da más.",
    faq3Q: "¿Se sube mi mensaje o mi chat?",
    faq3A:
      "Al pegar, solo se envían el mensaje y tu borrador, quitando antes los nombres de quien escribe, números, emails y enlaces. Un chat completo se lee en tu navegador y solo van fragmentos anonimizados a la IA en la nube; el proveedor no entrena con ellos. Para no guardarlo en este dispositivo, elige «{dontKeep}» en «{chat}».",
    faq4Q: "¿Y si el mensaje trata de algo grave?",
    faq4A:
      "Si un mensaje o tu borrador apunta a abuso, amenazas o autolesiones, no se escribe ninguna respuesta. {support}",
    faq5Q: "¿Tengo que exportar el chat?",
    faq5A:
      "No. Pega el mensaje y recibe una respuesta al momento. Sube el chat completo si quieres respuestas con tu estilo que sepan lo que pasó entre vosotros.",
    ctaTitle: "Encuentra las palabras y hazlas tuyas",
    ctaButton: "Pegar un mensaje",
    disclaimer:
      "WhatsAnalyze es un proyecto independiente, sin relación con WhatsApp ni Meta. Las sugerencias del coach son para reflexionar, no asesoramiento profesional.",
  },
  pageNameMessages: "Contador de mensajes y líneas de WhatsApp",
  pageNameWords: "Contador de palabras y vocabulario de WhatsApp",
  pageNameHeatmap: "Horas pico y mapa de calor 24h de WhatsApp",
  exampleGraphSubtitle2: "...y John escribe en total un poco más que Jane.",
  exampleGraphSubtitle1:
    "John y Jane probablemente escriben más por la tarde...",
  rating: "La valoración es obligatoria",
  email: "El correo electrónico debe ser válido",
  name: "El nombre es obligatorio",
  messageReceived: "¡Hemos recibido tu mensaje!",
  cardText:
    "¿Tienes comentarios para nosotros? ¿Algo no funcionó? ¿Tienes sugerencias de mejora? ¡Cuéntanoslo!",
  writeUs: "¡Escríbenos!",
  // The chat viewer (pages/tools/chat-viewer.vue)
  toolsChatViewer: {
    seoTitle: "Visor de chats de WhatsApp: abre, lee y busca en tu chat",
    seoDescription:
      "Abre un chat de WhatsApp exportado (.txt o .zip) y léelo como en la app. Busca en todos los mensajes y filtra por persona o fecha. Gratis, en tu dispositivo.",
    heroTitle: "Abre y lee un chat de WhatsApp exportado",
    heroSubtitle:
      "Suelta el .txt o el .zip. Léelo como en la app, busca y salta a cualquier día.",
    chatLabel: "Mensajes de este chat",
    search: "Buscar en este chat",
    clearSearch: "Borrar búsqueda",
    searching: "Buscando…",
    hits: "{current} de {total}",
    noHits: "Sin resultados",
    next: "Resultado siguiente",
    previous: "Resultado anterior",
    showList: "Ver lista",
    hideList: "Ocultar lista",
    results: "Resultados de la búsqueda",
    filter: "Filtrar",
    person: "Persona",
    everyone: "Todos",
    from: "Desde",
    to: "Hasta",
    media: "Fotos y vídeos",
    links: "Enlaces",
    voice: "Notas de voz",
    documents: "Documentos",
    show: "Ver mensajes",
    clearFilters: "Quitar filtros",
    jump: "Ir a una fecha",
    count: "{count} mensajes",
    countFiltered: "{count} de {total} mensajes",
    wholeChat: "Todo el chat como",
    pdf: "PDF",
    court: "Para un juicio",
    nothing: "Ningún mensaje con «{query}»",
    nothingFiltered: "Ningún mensaje coincide con estos filtros",
    filtersOn: "Solo se ha buscado en los mensajes filtrados.",
    voiceNotSearched:
      "No se ha buscado en 1 nota de voz: la búsqueda solo encuentra texto. | No se ha buscado en {n} notas de voz: la búsqueda solo encuentra texto.",
    featuresTitle: "Qué puedes hacer",
    feature1Title: "Leerlo como en la app",
    feature1Text:
      "Los mensajes en burbujas, con el día encima. También están las fotos y notas de voz, si exportaste el chat con archivos.",
    feature2Title: "Encontrar ese mensaje",
    feature2Text:
      "Cada resultado aparece marcado y en una lista con su autor y fecha. Tócalo para ir a él.",
    feature3Title: "Acotar",
    feature3Text:
      "Muestra a una persona, un periodo o solo fotos, enlaces, notas de voz o documentos.",
    faqTitle: "Preguntas sobre abrir un chat",
    faq1Q: "¿Cómo abro un archivo .txt de un chat de WhatsApp?",
    faq1A:
      "Elige arriba el archivo .txt, o el .zip tal como lo guardó WhatsApp. No hace falta descomprimirlo.",
    faq2Q: "¿Puedo ver las fotos y las notas de voz?",
    faq2A:
      "Sí, si exportaste el chat con archivos. Elige entonces el .zip: contiene las fotos y las notas de voz. Una exportación sin archivos solo tiene el texto.",
    faq3Q: "¿Se sube mi chat?",
    faq3A:
      "No. El archivo se lee en tu navegador. El chat se guarda solo en este dispositivo, para que puedas volver a abrirlo, y puedes borrarlo cuando quieras.",
    faq4Q: "¿Solo abre chats de WhatsApp?",
    faq4A:
      "No. También abre exportaciones de Signal, Telegram, Messenger, Instagram, LINE y KakaoTalk.",
    guideLink: "Cómo exportar un chat de WhatsApp",
    ctaTitle: "Encuentra el mensaje que buscas",
    ctaButton: "Abrir mi chat",
    ctaNote: "100 % privado · Sin subida a servidores · Sin registro",
    disclaimer:
      "WhatsAnalyze es un proyecto de código abierto independiente y no está afiliado, respaldado ni patrocinado por WhatsApp o Meta.",
  },
  // "Question first" (utils/questionFirst.js), a preview behind a switch
  questionFirst: {
    heading: "¿Quieres entender mejor a alguien?",
    whoTitle: "¿Con quién es este chat?",
    whoText: "Después elige qué quieres saber.",
    who_crush: "La persona que me gusta",
    who_partner: "Mi pareja",
    who_ex: "Mi ex",
    who_friend: "Una amistad",
    who_family: "Familia",
    who_other: "Otra persona",
    who_group: "Un chat de grupo",
    whatTitle: "¿Qué quieres saber?",
    whatText: "Elige hasta {n}.",
    proAll: "Con Pro recibes todas las respuestas al momento.",
    youWant: "Quieres saber:",
    fileRead:
      "Tu archivo se lee en este dispositivo. Solo se envía texto del chat si preguntas a la IA.",
    asking:
      "Al preguntar se envía texto del chat a la IA (Anthropic u OpenAI).",
    amount:
      "Si el chat es corto, es todo el texto; si es más largo, son extractos de todo el chat.",
    replaced:
      "Antes, tu dispositivo sustituye los nombres de quienes escriben en el chat, los teléfonos, los correos y los enlaces. Otros nombres que aparecen en los mensajes se mantienen.",
    stored: "No guardamos tu chat y el proveedor no entrena con él.",
    saved:
      "Tu chat se guarda solo en este dispositivo, para que puedas volver a él, y nunca en nuestros servidores. Un enlace para compartir guarda una copia cifrada de los resultados, nunca el chat. Puedes eliminar los chats guardados en «Tus chats».",
    howTitle: "Qué llega a leer la IA",
    cloudCon:
      "El texto de tu chat sale de tu dispositivo: lo procesa nuestro proveedor de IA (Anthropic u OpenAI)",
    choose:
      "La IA en la nube funciona en cualquier móvil y da las respuestas más profundas.",
    choosePrivate:
      "¿Prefieres que nada salga de tu dispositivo? Usa el modo privado de abajo.",
    free_pro:
      "Ya has usado tus {n} respuestas gratis; para la siguiente necesitas Pro.",
    free_tomorrow: "Tu próxima respuesta gratis es mañana.",
    free_tomorrowLast: "Tu última respuesta gratis es mañana.",
    free_first:
      "Hoy tienes una respuesta gratis, mañana la siguiente y pasado mañana la última.",
    free_second: "Hoy tienes una respuesta gratis y mañana otra más.",
    free_last: "Hoy tienes una respuesta gratis, la última.",
    uses: "Al preguntar usas la respuesta gratis de hoy. La siguiente es mañana.",
    usesLast:
      "Al preguntar usas tu última respuesta gratis. Después necesitas Pro.",
    nowWithPro: "Con Pro puedes preguntar ahora.",
    alsoList: "También en tu lista",
    messagesTitle: "Vuestros mensajes a lo largo del tiempo",
    messagesNote: "Mensajes por día, contados en tu dispositivo.",
    startsTitle: "Quién escribe primero",
    startsNote:
      "Conversaciones que empezó cada persona tras al menos 6 horas sin mensajes. Contadas en tu dispositivo. El primer y el último punto pueden abarcar menos tiempo que los demás.",
    startsLine: "{name} empezó {n} de {all} conversaciones.",
    repliesTitle: "Lo rápido que responde cada persona",
    repliesNote:
      "Tiempo de respuesta habitual, hasta 24 horas. Calculado en tu dispositivo.",
    repliesLine: "{name}: normalmente {time}",
    needsOwnChat:
      "Esta pregunta necesita tu propio chat: las respuestas del ejemplo se escribieron de antemano.",
    chartOnly:
      "Esto por sí solo no responde a tu pregunta. La IA también lee los propios mensajes.",
    aiReads: "Para responder, la IA lee los propios mensajes.",
    seeMine: "Ver mi respuesta",
    getMine: "Obtener mi respuesta",
    getFree: "Obtener la respuesta gratis de hoy",
    getPro: "Obtener mi respuesta ahora con Pro",
    needsYours: "Necesita tu chat",
    freeToday: "Gratis hoy",
    freeTomorrow: "Gratis mañana",
    withPro: "Con Pro",
    askThis: "Hacer esta pregunta ahora",
    notNow: "Ahora no",
    sampleCan: "El ejemplo puede responder",
    seeAnswer: "Ver respuesta",
    yourQuestions: "Tus preguntas",
    answered: "✓ Respondida",
    open: "Pendiente",
    androidShare:
      "<span>En la vista para compartir, guarda el archivo, por ejemplo en <b>Google Drive</b>, o envíatelo por <b>correo electrónico</b>.</span>",
    androidInstall:
      "Opcional: añade WhatsAnalyze a la pantalla de inicio desde el menú de Chrome y la próxima vez podrás compartir un chat directamente.",
    q1: "¿Cuál de mis mensajes le hizo más ilusión a la otra persona?",
    q1_name: "¿Cuál de mis mensajes le hizo más ilusión a {name}?",
    q2: "¿Le gusto a la otra persona?",
    q2_name: "¿Le gusto a {name}?",
    q4: "¿La otra persona está perdiendo el interés?",
    q4_name: "¿{name} está perdiendo el interés?",
    q6: "¿Cómo puedo sorprender a la otra persona?",
    q6_name: "¿Cómo puedo sorprender a {name}?",
    q7: "¿Cómo podemos hablar mejor?",
    q7_name: "¿Cómo podemos hablar mejor {name} y yo?",
    q8: "¿Por qué discutimos una y otra vez y cómo podemos parar?",
    q8_name:
      "¿Por qué discutimos una y otra vez {name} y yo y cómo podemos parar?",
    q11: "¿Qué puedo aprender de esto y hacer de otra manera?",
    q12: "¿Cómo recupero a la otra persona?",
    q12_name: "¿Cómo recupero a {name}?",
    q13: "¿Debería volver a escribir a la otra persona?",
    q13_name: "¿Debería volver a escribir a {name}?",
    q14: "¿Cuándo empezó a ir mal?",
    q15: "¿Qué hace especial nuestra amistad?",
    q15_name: "¿Qué hace especial mi amistad con {name}?",
    q16: "¿Esta amistad es unilateral?",
    q16_name: "¿Mi amistad con {name} es unilateral?",
    q17: "¿La otra persona está molesta conmigo?",
    q17_name: "¿Le estoy molestando a {name}?",
    q18: "¿Cómo puedo acercarme más a la otra persona?",
    q18_name: "¿Cómo puedo acercarme más a {name}?",
    q19: "¿En qué nos malinterpretamos?",
    q19_name: "¿En qué nos malinterpretamos {name} y yo?",
    q21: "¿Qué piensa realmente de mí la otra persona?",
    q21_name: "¿Qué piensa {name} realmente de mí?",
    q22: "¿Hay algo que deba preocuparme?",
    q23: "¿Qué sería un buen regalo para la otra persona?",
    q23_name: "¿Qué sería un buen regalo para {name}?",
    q25: "¿Cómo puedo comunicarme mejor?",
    q31: "¿Quién mantiene vivo el grupo?",
    q32: "¿Qué papel tengo en el grupo?",
    q33: "¿Quiénes se llevan mejor aquí?",
    q34: "¿Se está apagando poco a poco el grupo?",
    otherLabel: "¿Quién es? (opcional)",
    nothing: "Nada en particular",
    peopleTitle: "Cuánto escribe cada persona",
    peopleNote: "Mensajes por persona, contados en tu dispositivo.",
  },
};
