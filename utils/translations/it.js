export default {
  // The document title is the one piece of every page that was never
  // localised: /de/ and /fr/ shipped English titles into Google's index.
  seo: {
    aboutDescription:
      "Chi c'è dietro WhatsAnalyze: un gruppo di amici dell'università che ha creato un'analisi chat che legge la tua chat sul tuo dispositivo.",
    homeTitle: "WhatsAnalyze - L'analizzatore di chat WhatsApp",
    homeDescription:
      "L'analizzatore WhatsApp più popolare. Scopri le statistiche delle tue chat ed esporta la conversazione in PDF senza caricare i tuoi dati.",
    exportGuideTitle: "Esportare una chat WhatsApp: iPhone, Android, Web e PDF",
    exportGuideDescription:
      "Esporta una chat WhatsApp su iPhone, Android, WhatsApp Web, Windows o Mac: cosa fa «Esporta chat», se l'altra persona lo scopre e cosa fare se l'opzione manca.",
    pdfGuideTitle: "Esportare una chat WhatsApp in PDF: salvare e stampare",
    pdfGuideDescription:
      "Trasforma una chat WhatsApp esportata in un PDF con tutti i messaggi, le foto e le statistiche. Creato nel tuo browser, senza caricare nulla. Anteprima gratuita.",
    signalTitle: "WhatsAnalyze - Come passare da WhatsApp a Signal",
    signalDescription:
      "Passa da WhatsApp a Signal, trasferisci le chat di gruppo e crea backup.",
    signalGuideTitle: "Come esportare una chat di Signal su iPhone o Android",
    signalGuideDescription:
      "Esporta le chat di Signal con o senza file multimediali, poi apri il file per vedere le statistiche, usare l’IA o creare un PDF.",
    signalAnalyzerTitle:
      "Analizzatore di chat di Signal – Statistiche, IA e PDF – WhatsAnalyze",
    signalAnalyzerDescription:
      "Apri l’esportazione di Signal. Consulta attività, parole ed emoji, fai una domanda all’IA o crea un PDF.",
  },
  signalPages: {
    navAnalyzer: "Analizzatore di chat di Signal",
    dropTitle: "Trascina qui l’esportazione di Signal",
    checkedNote: "Passaggi aggiornati il {date}",
    nextText:
      "Signal esporta tutte le chat disponibili. Apri il file nel browser e scegli una chat. Tieni privato il main.jsonl o lo ZIP originale: la scelta non elimina le altre chat.",
    ctaNote: "Lettura nel browser · ZIP o main.jsonl · Statistiche gratuite",
    nextTitle: "Poi scegli cosa vuoi vedere",
  },
  exportGuidePage: {
    compareEyebrow: "Altri strumenti",
    compareTitle: "WhatsAnalyze a confronto con altri strumenti",
    compareText:
      "Dopo l'esportazione, molti guardano anche questi strumenti. Cosa legge ognuno, se la tua chat resta sul tuo dispositivo, cosa ottieni e quanto costa.",
    compareBrandonLink: "WhatsAnalyze e What Brandon Thinks nel dettaglio",
    compareSourceLead: "Dalle pagine di ciascuno strumento, lette il {date}:",
    compare: {
      reads: {
        label: "Legge",
        us: "L'esportazione di WhatsApp stesso (.zip o .txt)",
        exporter:
          "Soprattutto il database WhatsApp del telefono (Android, con la sua chiave) o un backup dell'iPhone fatto al computer",
        chatgpt: "Un'esportazione che carichi",
        brandon:
          "Un'esportazione o una registrazione dello schermo che carichi",
        chatstats: "Un'esportazione che carichi",
      },
      local: {
        label: "La chat resta sul tuo dispositivo",
        us: "Sì. Solo l'IA nel cloud, se la scegli, riceve estratti anonimizzati, elaborati da Anthropic o OpenAI",
        exporter: "Sì: lo esegui sul tuo computer",
        chatgpt:
          "No: caricata su OpenAI. Con Free, Plus e Pro può servire ad addestrare i modelli se non lo disattivi",
        brandon:
          "No: caricata sui suoi server, cancellata entro 7 giorni dal tuo ultimo report",
        chatstats:
          "No: caricata sui suoi server. Riassunti IA con Claude, GPT o Grok",
      },
      gets: {
        label: "Cosa ottieni",
        us: "Statistiche, risposte dell'IA sulla chat, la chat in PDF, un PDF come prova in tribunale",
        exporter: "La cronologia della chat in HTML, JSON o testo",
        chatgpt: "Risposte a qualsiasi domanda sulla chat",
        brandon: "Un report con l'opinione di un'IA sulla tua chat",
        chatstats: "Statistiche, mappe di attività e riassunti IA",
      },
      price: {
        label: "Prezzo",
        us: "Statistiche e IA sul dispositivo gratis. PDF {pdfPrice} una tantum, Pro {proPrice} al mese",
        exporter: "Gratis e open source (licenza MIT)",
        chatgpt: "Piano Free: 3 file caricati al giorno",
        brandon:
          "Nessun prezzo unico: dipende da paese e chat, mostrato prima di pagare",
        chatstats: "Gratis: 3 chat caricate. Piani a pagamento da 5 $ al mese",
      },
    },
    heroCta: "Già esportata? Apri la tua chat",
    checkedNote:
      "Passaggi verificati sul Centro assistenza di WhatsApp il {date}",
    phoneTitle: "Passo per passo su iPhone e Android",
    explainerCta: "Hai il file? Aprilo qui",
    computerLink: "Dal computer? I passaggi per WhatsApp Web, Windows e Mac",
    nextEyebrow: "Passo successivo",
    nextTitle: "Apri qui la tua esportazione",
    nextText:
      "Trascina qui il file .zip o .txt. Viene letto nel tuo browser e resta sul tuo dispositivo, a meno che tu non chieda all'IA nel cloud o condivida la chat. Poi scegli cosa vuoi vedere.",
    cardOpen: "Apri",
    cardContinue: "Continua con questa chat",
    cardStatsTitle: "Statistiche della chat",
    cardStatsText:
      "Chi scrive di più, a che ore, le parole e le emoji più usate. Gratis.",
    cardAiTitle: "Analisi della chat con IA",
    cardAiText:
      "L'IA risponde alla tua domanda sulla chat: chi si impegna di più, l'atmosfera, i temi ricorrenti. Sul tuo dispositivo o anonimizzata nel cloud.",
    cardPdfTitle: "Chat in PDF",
    cardPdfText:
      "Tutta la conversazione in un PDF da stampare, con le foto se le hai esportate. Anteprima gratuita, PDF completo a {price} una tantum.",
    cardCourtTitle: "PDF come prova in tribunale",
    cardCourtText:
      "Righe numerate, orari esatti e impronta SHA-256, per avvocati e tribunali.",
    ctaTitle: "Esportazione pronta? Aprila qui",
    ctaButton: "Apri il mio file",
    ctaNote: "Letto nel tuo browser · .zip o .txt · Statistiche gratuite",
  },
  pdfPage: {
    navLabel: "Chat WhatsApp in PDF",
    heroTitle: "Esportare una chat WhatsApp in PDF",
    heroSubtitle: "Come la tua chat sul telefono, ma in PDF.",
    heroCta: "Crea il mio PDF",
    heroNote:
      "Anteprima gratuita · PDF completo a {price} una tantum · Nessun account",
    exampleAlt: "Pagine di un PDF creato da una chat WhatsApp di esempio",
    uploadTitle: "Trascina l'esportazione, ottieni il PDF",
    uploadText:
      "Apri un’esportazione da WhatsApp, Signal, Telegram, Facebook Messenger, Instagram, LINE o KakaoTalk. Il PDF viene creato nel browser.",
    guideLink:
      "Non hai ancora l'esportazione? Come esportare una chat WhatsApp",
    contentsEyebrow: "Cosa contiene",
    contentsTitle: "La tua chat, come la conosci",
    card1Title: "Tutta la conversazione",
    card1Text:
      "Ogni messaggio con mittente, data e ora, in ordine, e le foto accanto se hai esportato con i media.",
    card2Title: "Come sul tuo telefono",
    card2Text:
      "Scegli iPhone o Android, chiaro o scuro. Fumetti, separatori dei giorni e orari appaiono come sei abituato.",
    card3Title: "Pensato per la carta",
    card3Text:
      "Uno stile che risparmia inchiostro per la stampa, numeri di pagina su ogni foglio e un pulsante Stampa che invia la chat direttamente alla tua stampante.",
    stepsTitle: "In tre passaggi",
    step1Title: "Esporta la chat",
    step1Text:
      "In WhatsApp apri la chat e scegli «Esporta chat». Includi i media se il PDF deve mostrare le foto.",
    step2Title: "Trascinala qui",
    step2Text:
      "Lo .zip o il .txt si apre nel tuo browser e non viene caricato nulla.",
    step3Title: "Scarica il PDF",
    step3Text:
      "L'anteprima con i primi 100 messaggi è gratuita. La chat completa costa {price}, una tantum.",
    courtEyebrow: "Per avvocati e tribunali",
    courtTitle: "Ti serve la chat come prova?",
    courtText:
      "Il PDF come prova in tribunale è una trascrizione sobria in bianco e nero: righe numerate, orari esatti, un'impronta SHA-256 della tua esportazione e un elenco degli allegati.",
    courtButton: "PDF come prova in tribunale",
    faqTitle: "Domande sul PDF",
    faq1Q: "WhatsApp può esportare una chat in PDF?",
    faq1A:
      "No. WhatsApp esporta una chat come file .zip o .txt. WhatsAnalyze lo trasforma in PDF, nel tuo browser.",
    faq2Q: "È gratis?",
    faq2A:
      "L'anteprima con i primi 100 messaggi è gratuita. Il PDF completo di tutta la chat costa {price} una tantum, e con Pro ne scarichi quanti ne vuoi.",
    faq3Q: "La mia chat viene caricata da qualche parte?",
    faq3A:
      "No. Il file viene letto e il PDF creato nel tuo browser. Il pagamento del PDF completo passa da Stripe, e la tua chat non ne fa parte.",
    faq4Q: "Le foto sono incluse?",
    faq4A:
      "Sì, se esporti la chat con i media: le foto compaiono nel PDF accanto ai loro messaggi. Senza media ottieni un PDF del testo.",
    faq5Q: "Funziona con le chat di gruppo e su iPhone?",
    faq5A:
      "Sì. Qualsiasi chat singola o di gruppo, esportata da iPhone, Android, WhatsApp Web, Windows o Mac.",
    faq6Q: "Come stampo una chat WhatsApp?",
    faq6A:
      "Esporta la chat, apri qui il file e scegli Stampa: la stampante riceve le stesse pagine del PDF. I primi 100 messaggi si stampano gratis, e lo stile che risparmia inchiostro è pensato per la carta.",
    faq7Q: "Come salvo una chat WhatsApp in PDF sul telefono?",
    faq7A:
      "In WhatsApp apri la chat, scegli Esporta chat e salva il file sul telefono. Poi apri questa pagina nel browser del telefono, scegli il file e salva il PDF. Non serve nessuna app.",
    ctaTitle: "La tua chat in PDF",
    ctaButton: "Crea il mio PDF",
    ctaNote: "Anteprima gratuita · Creato nel tuo browser",
    analysisLink:
      "Vuoi anche grafici e statistiche? Ottieni il PDF dell'analisi",
  },
  pdfTool: {
    styleTitle: "Stile",
    style: {
      iphone_light: "iPhone chiaro",
      iphone_dark: "iPhone scuro",
      android_light: "Android chiaro",
      android_dark: "Android scuro",
      ink: "Risparmio inchiostro",
      custom: "Personalizzato",
      romance: "Romantico",
      vintage: "Vintage",
      midnight: "Mezzanotte",
      pastel: "Pastello",
      contrast: "Alto contrasto",
    },
    adjustTitle: "Regola",
    pointOfView: "Punto di vista",
    pointOfViewHint:
      "Sul telefono di chi si vede la chat: i suoi messaggi sono a destra.",
    textSize: "Dimensione del testo",
    size: {
      s: "S",
      m: "M",
      l: "L",
    },
    showTimes: "Mostra orari",
    showMedia: "Mostra foto",
    showNames: "Nomi sopra i messaggi (chat di gruppo)",
    printPreparing: "Preparazione…",
    printOpen: "Apri il PDF da stampare",
    print: "Stampa",
    printHint:
      "Stampa l'anteprima gratuita (primi 100 messaggi), esattamente come nel PDF.",
    printHintFull: "Stampa tutta la chat, esattamente come nel PDF.",
    previewRange: "Messaggi {start}–{end} di {total}",
    previewMedia: "Prima foto o primo messaggio vocale",
    previewPrevious: "Indietro",
    previewNext: "Avanti",
    subtitle: "{count} messaggi · {from} – {to}",
    previewNotice:
      "Anteprima: {shown} di {total} messaggi. Il PDF completo li contiene tutti.",
    mediaNotLoaded:
      "Le foto non vengono mostrate: questa chat è stata ripristinata senza i suoi file. Trascina di nuovo l'esportazione per includerle.",
    // An importer's placeholders for media it can't carry (LINE, KakaoTalk).
    media: {
      photo: "Foto omessa",
      video: "Video omesso",
      voice: "Messaggio vocale omesso",
      sticker: "Sticker omesso",
      gif: "GIF omessa",
      file: "File omesso",
      contact: "Contatto omesso",
      deleted: "Questo messaggio è stato eliminato",
    },
    cover: {
      eyebrow: "Chat {app}",
      messages: "messaggi",
      days: "giorni",
      people: "persone",
      badge: "Anteprima gratuita · primi {count} messaggi",
      footer:
        "Creato nel tuo browser con WhatsAnalyze. La tua chat non è stata caricata per farlo.",
    },
    outro: {
      title: "Questa era l'anteprima",
      missingLabel: "messaggi in più non sono in questa anteprima",
      progress: "{shown} di {total} messaggi mostrati",
      ctaTitle: "Ottieni tutta la chat in PDF",
      ctaText:
        "Ogni messaggio e ogni foto, nello stile che hai scelto. {price} una volta, senza account né abbonamento.",
      moreTitle: "Altro da WhatsAnalyze",
      analysisTitle: "Analisi della chat",
      analysisText:
        "Chi scrive di più, quando vi sentite, le vostre emoji e parole preferite, in grafici.",
      aiTitle: "Analisi della chat con IA",
      aiText:
        "Chiedi cosa dice la tua chat sulla relazione e ricevi risposte sincere.",
      courtTitle: "PDF di prova per il tribunale",
      courtText:
        "Una trascrizione numerata con orari esatti e impronte SHA-256, per avvocati e tribunali.",
      wrappedTitle: "WhatsApp Wrapped",
      wrappedText:
        "Il tuo anno in chat come una storia da condividere con chi c'era.",
      privacy:
        "Questo PDF è stato creato nel tuo browser. La tua chat non è stata caricata per farlo.",
    },
    design: {
      pro: "Pro",
      proNote:
        "I design Pro si vedono qui per provarli. Il tuo PDF li include quando hai il PDF completo.",
      colorsTitle: "I tuoi colori",
      color: {
        page: "Sfondo",
        bubbleIn: "I suoi messaggi",
        bubbleOut: "I tuoi messaggi",
        accent: "Accento",
      },
      backgroundTitle: "Sfondo",
      pattern: {
        none: "Nessuno",
        dots: "Puntini",
        hearts: "Cuori",
        stars: "Stelle",
        grid: "Griglia",
        waves: "Onde",
        confetti: "Coriandoli",
        photo: "La tua foto",
      },
      choosePhoto: "Scegli una foto",
      dim: "Schiarisci la foto",
      coverTitle: "Copertina",
      backgroundPeek: "Cuori, stelle, onde… o la tua foto",
      avatarsPeek: "Le loro foto al posto delle iniziali",
      coverPeek: "Titolo, dedica, colore e foto",
      coverHeading: "Titolo",
      coverDedication: "Dedica",
      coverDedicationPlaceholder: "Per il nostro 5° anniversario",
      coverColor: "Colore della copertina",
      coverColorReset: "Usa il colore dello stile",
      coverPhoto: "Foto di copertina",
      coverPhotoUpload: "Carica una foto",
      coverFaces: "Cerchi del profilo",
      coverFacesHint: "Iniziali o le foto profilo che scegli",
      coverFacesChoose: "Scegli le foto profilo →",
      removePhoto: "Rimuovi la foto",
      coverPreviewLabel: "Copertina",
      fontTitle: "Carattere",
      avatarsTitle: "Foto profilo",
      avatarsHint:
        "Compaiono nei cerchi in cima alla chat al posto delle iniziali.",
      avatarChoose: "Scegli",
      avatarUpload: "Scegli una foto profilo per {name}",
      avatarRemove: "Rimuovi la foto profilo di {name}",
      bookCompact: "Compatto",
      bookCompactHint:
        "I mesi con pochi messaggi continuano sulla stessa pagina.",
      proDownloadNote:
        "Il tuo design usa opzioni Pro. L'anteprima gratuita è stampata con l'aspetto standard; il PDF completo ha il tuo design.",
      fontsHidden:
        "I caratteri a cui mancano lettere di questa chat sono nascosti, così nulla viene stampato con dei vuoti.",
      font: {
        default: "Standard",
        serif: "Libro",
        rounded: "Arrotondato",
        typewriter: "Macchina da scrivere",
      },
      book: "Impaginazione libro",
      bookHint: "Un capitolo per mese, con il mese su ogni pagina.",
    },
    hideSystem:
      "Nascondi avvisi di WhatsApp (ingressi, chiamate perse, crittografia)",
    analysisPages: "Pagine di analisi: grafici e curiosità",
    analysis: {
      title: "La vostra chat in numeri",
      perDay: "messaggi al giorno",
      busiestDay: "giorno più attivo",
      busiestHour: "ora più attiva",
      perPerson: "Messaggi per persona",
      timeline: "Messaggi nel tempo",
      timeOfDay: "Messaggi per ora del giorno",
      weekdays: "Messaggi per giorno della settimana",
      funFacts: "Curiosità",
      words: "parole",
      wordsPerMessage: "parole per messaggio",
      uniqueWords: "parole diverse",
      longestMessage: "caratteri nel messaggio più lungo",
      others: "Altri",
    },
    paper: "Carta",
    paperSize: {
      a4: "A4",
      letter: "Letter",
      a5: "A5",
    },
    dateRange: "Solo questi giorni",
    dateFrom: "Dal",
    dateTo: "Al",
    dateReset: "Tutti i giorni",
    dateLastMonth: "Ultimo mese",
    dateLast3Months: "Ultimi 3 mesi",
    dateLastYear: "Ultimo anno",
    resetDesign: "Ripristina tutte le impostazioni",
    tabs: {
      look: "Aspetto",
      design: "Design",
      content: "Contenuto",
    },
    layoutTitle: "Testo e carta",
    empty:
      "Nessun messaggio in questi giorni. Scegli altri giorni, o tutti, per vedere la chat.",
    tabsLabel: "Impostazioni",
    previewTabsLabel: "Anteprima",
    previewRegion: "Anteprima della chat",
  },
  subscribePage: {
    title: "Scopri tutto quello che l'IA ha trovato nella tua chat",
    subtitle:
      "Pro apre la lettura completa dell'IA di ogni chat: ogni persona, ogni schema, ogni momento. Con il coach IA e PDF completi illimitati.",
    activeTitle: "Il tuo abbonamento è attivo",
    activeSubtext:
      "Hai accesso completo a tutte le funzioni e download PDF illimitati.",
    subscriptionIdLabel: "ID abbonamento",
    emailLabel: "Email collegata",
    validUntilLabel: "Valido fino al",
    openAnalyzer: "Apri l'analizzatore di chat",
    continueBack: "Torna dove eri",
    returning: "Tutto pronto: ti riportiamo indietro…",
    returningToPdf:
      "Tutto pronto: ti riportiamo indietro per creare il tuo PDF…",
    openWrapped: "Apri WhatsApp Wrapped",
    managePortal: "Gestisci abbonamento",
    openingPortal: "Apertura…",
    logout: "Esci",
    logoutConfirm: "Vuoi davvero uscire?",
    activating:
      "Pagamento ricevuto — stiamo attivando il tuo abbonamento. Ci vogliono pochi secondi.",
    linkErrorHint:
      "Rinnova qui sotto, oppure verifica di nuovo con l'email e l'ID abbonamento della tua ricevuta.",
    planTier: "Accesso Pro",
    firstMonth: "primo mese",
    followOn: "poi {price} / mese",
    billing: "Fatturazione",
    monthly: "Mensile",
    yearly: "Annuale",
    yearlySave: "risparmi fino al {percent}%",
    perYear: "per un anno",
    yearlyNote:
      "{month} al mese, il {percent}% in meno rispetto al pagamento mensile. Dopo l'anno, {price} al mese finché non disdici.",
    planLabel: "Piano",
    ultraTitle: "La nostra IA più potente",
    ultraText:
      "Tutto ciò che offre Pro, con {n} analisi IA e risposte del coach al giorno. Le tue prime {strong} analisi di ogni giorno le scrive il nostro modello di IA più potente.",
    ultraCta: "Passa a Ultra",
    upgradeTitle: "Prova Ultra a {price} il primo mese",
    upgradeText:
      "Sono {off} di sconto per gli abbonati Pro, poi {price} / mese. Il tuo Pro termina con il mese già pagato e non si rinnova.",
    fromAiTitle: "La tua lettura ti aspetta",
    fromAiText:
      "Abbonati e torni subito lì: il report completo viene creato all'istante.",
    fromPdfTitle: "Il tuo PDF ti aspetta",
    fromPdfText:
      "Abbonati e torni subito alla tua chat: il PDF completo viene creato all'istante.",
    aiReadingTitle: "La lettura completa dell'IA",
    aiReadingText:
      "Il profilo di ogni persona e tutti gli schemi, gli argomenti e i momenti che l'anteprima gratuita tiene per sé. Per ogni chat che porti.",
    aiCoachTitle: "Il coach IA",
    aiCoachText:
      "Fai domande sulla tua chat e fatti aiutare su cosa rispondere. Letture e risposte del coach in tutto: fino a {n} al giorno.",
    pdfTitle: "PDF completi illimitati",
    pdfText:
      "Intere cronologie con ogni messaggio, data e ora, da conservare o stampare. Quanti te ne servono.",
    wrappedTitle: "L'esperienza completa di WhatsApp Wrapped",
    wrappedText:
      "Sblocca tutte le slide, l'analisi delle emozioni, le frasi più usate e le storie da condividere.",
    wrappedAiTitle: "{cards} card IA per il tuo Wrapped",
    wrappedAiText:
      "Che emoji sei, il vostro messaggio dell’anno, il vostro anno come film: scritto dall’IA a partire dalla vostra chat, per ogni Wrapped che crei.",
    privacyTitle: "Privato per scelta",
    privacyText:
      "La tua chat viene letta nel tuo browser. Per l'IA, i nomi dei partecipanti alla chat, numeri di telefono, email e link vengono sostituiti prima di qualsiasi invio. Gli altri nomi nei messaggi restano. Non conserviamo la tua chat e il fornitore di IA non la usa per l'addestramento.",
    compareTitle: "Anteprima gratuita o Pro",
    compareFree: "Anteprima",
    comparePro: "Pro",
    compareChartsFree: "Grafici",
    compareTitlesFree: "Titoli",
    compare_people: "Chi è chi",
    compare_dynamics: "Come interagite",
    compare_topics: "Di cosa parlate",
    compare_highlights: "Momenti memorabili",
    compare_coach: "Coach IA",
    compare_pdf: "PDF completo della chat",
    compareAll: "Tutto",
    compareCoachFree: "Qualche risposta al giorno",
    compareCoachPro: "Fino a {n} al giorno",
    comparePdfFree: "{price} l'uno",
    comparePdfPro: "Illimitati",
    redirecting: "Reindirizzamento a Stripe…",
    secureTag: "🔒 Checkout Stripe cifrato a 256 bit. Disdici quando vuoi.",
    restoreTitle: "Ripristina o verifica un accesso esistente",
    restoreText:
      "Sei già abbonato? Inserisci la tua email e il tuo ID abbonamento (dall'email di ricevuta) per attivarlo su questo dispositivo. Gli abbonamenti precedenti al passaggio a Stripe funzionano ancora: usa l'ID PayPal che inizia con I-.",
    emailFieldLabel: "Indirizzo email",
    verifying: "Verifica in corso…",
    verifyCta: "Verifica accesso",
    forgotIdLink: "Hai dimenticato l'ID dell'abbonamento? Inviamelo via email",
    forgotIdNeedEmail:
      "Inserisci la tua email qui sopra, poi tocca di nuovo «Hai dimenticato l'ID dell'abbonamento?».",
    forgotIdSent:
      "Se troviamo un abbonamento per questa email, ti abbiamo appena inviato lì l'ID e il link di accesso. Controlla anche lo spam.",
    forgotIdTooMany: "Troppe richieste. Riprova tra un'ora.",
    verifySuccess: "Abbonamento verificato con successo!",
    errorMissingFields: "Inserisci email e ID abbonamento.",
    errorVerifyFailed: "Non è stato possibile verificare l'abbonamento.",
    errorUnexpected: "Si è verificato un errore imprevisto.",
    errorCheckout: "Impossibile avviare il pagamento. Riprova.",
    errorPortalMissing: "Email o ID abbonamento mancante.",
    errorPortalFailed: "Impossibile aprire il portale clienti.",
  },
  wrappedVideo: {
    label:
      "I premi della chat di famiglia: Ben presenta e la nonna vince con il loro WhatsApp Wrapped",
    note: "Video generato con l'IA, in inglese con sottotitoli in italiano. La nonna e Ben non sono reali e la loro chat è inventata.",
  },
  wrappedAiTeaser: {
    // The line under the features on /wrapped/ (pages/wrapped/index.vue).
    landingLead:
      "Vuoi più dei numeri? L'IA legge la stessa chat e ti dice chi si impegna di più, che atmosfera c'è e cosa si ripete.",
    landingLink: "Analisi chat WhatsApp con IA",
  },
  wrapped: {
    heroTitle: "WhatsApp Wrapped {currentYear}",
    heroSubtitle:
      "Il tuo anno su WhatsApp, racchiuso in sorprendenti intuizioni! Scopri i tuoi migliori amici di chat, i momenti più attivi e curiosità sulle tue conversazioni.",
    analyzeSafely:
      "Analizza le tue chat in sicurezza: tutto il processo avviene localmente nel tuo browser—i tuoi dati non lasciano mai il dispositivo.",
    ctaButton: "Inizia ora",
    featuresTitle: "Cosa include il tuo WhatsApp Wrapped?",
    featuresList: {
      topChatters:
        "📊 Chat più frequenti: Scopri con chi hai parlato di più quest'anno.",
      peakTimes: "⏰ Orari di punta: Scopri quando sei più attivo.",
      mostUsedEmojis:
        "😂 Emoji più usati: Scopri quali emoji non puoi smettere di usare.",
      messageInsights:
        "💬 Approfondimenti sui messaggi: Visualizza il conteggio dei messaggi, il numero di parole e i modelli nel tempo.",
      groupChats:
        "👥 Chat di gruppo: Esplora le dinamiche di gruppo e scopri chi è il più attivo.",
    },
    ctaSectionTitle: "Scopri la tua storia su WhatsApp",
    ctaSectionText:
      "Curioso di sapere con chi hai messaggiato di più quest'anno o qual è il tuo emoji preferito? Scopri curiosità, modelli nascosti e intuizioni interessanti sulle tue chat WhatsApp con un solo clic.",
    funFactsTitle: "Curiosità sulle chat WhatsApp",
    funFactsIntro:
      "Sapevi che la persona media invia oltre 42 messaggi al giorno su WhatsApp? O che gli emoji costituiscono oltre il 20% di tutti i messaggi?",
    funFactsList: {
      longestChat:
        "🎉 La conversazione di gruppo più lunga è durata oltre 36 ore senza interruzioni!",
      topEmoji:
        "😂 L'emoji più usato di {currentYear}? La faccina che ride con le lacrime di gioia!",
      busiestDay:
        "📅 Il giorno più attivo su WhatsApp dell'anno: la vigilia di Capodanno.",
    },
    howToExportTitle: "Come esportare la tua chat WhatsApp",
    howToExport: {
      iPhoneTitle: "Su iPhone:",
      iPhoneStep1:
        "Apri WhatsApp e vai alla chat o alla chat di gruppo che vuoi esportare.",
      iPhoneStep2:
        "Tocca il nome della chat in alto, scorri verso il basso e seleziona Esporta chat.",
      iPhoneStep3: "Scegli Senza Media e salva il file localmente.",
      androidTitle: "Su Android:",
      androidStep1:
        "Apri WhatsApp e vai alla chat o alla chat di gruppo che vuoi esportare.",
      androidStep2:
        "Tocca i tre puntini in alto a destra, poi Altro > Esporta chat.",
      androidStep3: "Scegli Senza Media e salva il file sul tuo dispositivo.",
    },
    testimonial1:
      "WhatsApp Wrapped mi ha dato una nuova prospettiva sulle mie conversazioni. Sono rimasto sorpreso nel vedere i miei orari più attivi e con chi ho parlato di più. È divertente e perspicace!",
    testimonial2:
      "Ho adorato le statistiche sugli emoji! È un modo divertente per riflettere sulle mie chat e vedere come si sono evolute le mie relazioni durante l'anno.",
  },
  titleGoogle: "WhatsAnalyze - L'Analizzatore di Chat WhatsApp",
  metaDescription:
    "Il più popolare analizzatore di WhatsApp ✓ Ora disponibile per chat di gruppo ✓ Rivela il carattere dei tuoi amici ✓ Statistiche gratuite e esportazione chat in PDF. Inizia ora!",
  metaDescriptionWhatsExport:
    "Il più popolare analizzatore di WhatsApp ✓ Ora con esportazione chat in PDF ✓ Rivela il carattere dei tuoi amici ✓ Statistiche gratuite. Inizia ora!",
  metaDescriptionSignal:
    "Passa da WhatsApp a Signal ✓ Trasferisci le tue chat di gruppo ✓ Crea backup ✓ Statistiche gratuite e esportazione chat in PDF. Inizia ora!",
  backupWhatsApp: "Fai il backup dei tuoi dati WhatsApp",
  exportAsPDF: "Salva la tua chat in PDF",
  convertToPDF: "Converti i tuoi dati WhatsApp esportati in PDF",
  ctaBullets:
    "✓ Chat di gruppo ✓ Crea il tuo PDF della chat ✓ Privacy prima di tutto",
  getFreePDFPreview: "Ottieni un'anteprima PDF gratuita",
  generateYourChatPDF: "Genera il tuo PDF della chat",
  getChatBeautiful:
    "Ottieni la tua chat in un bel PDF con intuizioni sorprendenti e fatti interessanti. Emoji più usati, percentuale di parole, e molto altro ...",
  analyzeMyChat: "Analizza la mia chat",
  analyzeYourOwnWhatsapp: "Analizza i tuoi dati WhatsApp",
  analyzeInSeconds: "Analizza la tua chat WhatsApp",
  revealInsights:
    "<strong>Intuizioni istantanee:</strong> Scopri <b>chi invia</b> il <b>maggior numero di messaggi</b>, vedi i momenti di maggiore attività, e <b>scopri modelli nascosti</b> nella <b>cronologia delle conversazioni dei tuoi amici</b>.",
  infoSec:
    '<b>Nessun</b> dato della chat viene inviato a nessun server. Tutto avviene <b>localmente</b> nel tuo browser per garantire la privacy. <a href="#faq-privacy" class="black--text" >  Leggi di più sulla privacy.</a>',
  openSource:
    "<strong>Open Source:</strong> Questo progetto è <b>open-source</b>, e tutto il codice è <b>pubblico</b> su <b>GitHub</b>. Verifica tu stesso.",
  interestedAbout:
    "Interessato ai tuoi dati chat? Fai un'immersione profonda nei tuoi dati!",
  analyzeYourChat: "Inizia subito",
  analyzeYourChatTitle:
    "Esempio di chat - Ora supporta anche le chat di gruppo",
  analyzeYourChatLong:
    "Analizza la tua chat, rivela fatti sconosciuti e sorprendi i tuoi amici con intuizioni su anni di conversazioni.",
  donateWithPaypal: "Dona con PayPal",
  didWeMake: "Stiamo creando la tua immagine",
  imageReady: "La tua immagine è pronta",
  saveImage: "Salva immagine",
  imageFailed: "Non è stato possibile creare l'immagine. Riprova.",
  preparingAnalysis: "Stiamo preparando la tua analisi…",
  buyUsCoffee:
    "WhatsAnalyze è gratuito. Se ti è stato utile, una donazione lo tiene in vita.",
  getResults:
    "Riceverai tutti i risultati come immagine esattamente come presentati sul tuo dispositivo. La generazione potrebbe richiedere del tempo.",
  headerTextFeaturesTable:
    "Caratteristiche e soluzioni degli strumenti di esportazione PDF",
  goToPDF: "Vai al download PDF",
  downloadPDF: "Scarica la tua chat in PDF",
  pdfMediaIncluded: "{found} di {total} file multimediali inclusi",
  pdfMediaMissing:
    "Mancano nella tua esportazione: {missing} dei file a cui la chat fa riferimento. Il PDF può elencarli, ma non mostrarli. Per includerli, esporta di nuovo la chat in WhatsApp con «Includi media».",
  // The PDF can't draw this chat's letters yet (utils/pdf/scriptGap.js).
  pdfScript: {
    title: "Il PDF non può ancora stampare la lingua di questa chat",
    languages: "Non ancora nel font del PDF: {languages}",
    body: "L'anteprima usa i font del tuo dispositivo, per questo appare corretta. Il PDF usa un font proprio, che non ha ancora le lettere di questa lingua: i tuoi messaggi risulterebbero vuoti. Per questo, per ora, non offriamo il PDF per questa chat.",
    imageHint:
      "Salvare i tuoi risultati come immagine funziona: usa «{button}» qui sopra.",
    toolNote:
      "L'anteprima qui sotto appare corretta, ma il PDF stamperebbe i tuoi messaggi vuoti, quindi il download per questa chat non è ancora disponibile.",
    names:
      "Al carattere del PDF mancano alcune lettere di questi nomi, quindi nel PDF si legge: {names}",
  },
  pdfStyleCourtHint:
    "Trascrizione sobria in bianco e nero con hash di integrità, indice degli allegati e spazio per la firma: per tribunali e autorità.",
  pdfStyleCourtFeature1: "Righe numerate con marche temporali esatte",
  pdfStyleCourtFeature2: "Impronta SHA-256 del file esportato sulla copertina",
  pdfStyleCourtFeature3: "Indice degli allegati con l'hash di ogni file",
  pdfStyleCourtFeature4:
    "Margine per la rilegatura, «Pagina X di Y» e blocco firma",
  fullChat: "L'intera tua chat",
  tabItemiOS1:
    "<span>Su iPhone <b>apri</b> WhatsApp e la <b>chat</b> o <b>chat di gruppo</b> che desideri esportare > in alto <b>tocca</b> il <b>nome</b> della chat.</span>",
  tabItemiOS2: "<span>Nel dettaglio della chat, scorri fino in fondo.</span>",
  tabItemiOS3: "<span>Tocca su <b>Esporta chat</b>.</span>",
  tabItemiOS4: "<span>Scegli <b>Senza media</b>.</span>",
  tabItemiOS5:
    "<span>Tocca su <b>Salva su File</b> per salvarlo sul tuo iPhone.</span>",
  tabItemiOS6:
    "<span>Infine seleziona <b>Sul mio iPhone</b> e <b>salva</b> per salvarlo localmente.</span>",
  tabItemiOS7:
    "<span>Alla fine puoi selezionare il tuo file .zip esportato per analizzarlo.</span>",
  tabItemAndroid1:
    "<span>Sul tuo telefono Android apri questo sito in <b>Chrome</b> e tocca sul pulsante <b>aggiungi alla schermata principale</b> e premi installa</span>",
  tabItemAndroid2:
    "<span>Apri <b>WhatsApp</b> e tocca sulla chat che desideri esportare > tocca sui <b>tre punti</b> in alto a destra.</span>",
  tabItemAndroid3: "<span>Nel nuovo menu tocca su <b>Altro</b>.</span>",
  tabItemAndroid4: "<span>Tocca su <b>Esporta chat</b>.</span>",
  tabItemAndroid5:
    "<span>Scegli <b>Senza file multimediali</b> o <b>Includi file multimediali</b> se desideri includere le immagini e altri file nell'esportazione.</span>",
  tabItemAndroid6:
    "<span>Ora nella vista di condivisione tocca su <b>WhatsAnalyze</b> o, in alternativa, se hai saltato il passaggio 1 invialo a te stesso tramite <b>E-Mail</b> o salvalo su <b>Google Drive</b>.</span>",
  selectFile: "Seleziona file tramite il box sopra",
  messages: "Messaggi",
  totalWords: "Totale parole:",
  mostUsedEmojie: "Emoji più usati:",
  longestMessage: "Messaggio più lungo:",
  uniqueWords: "Parole uniche utilizzate:",
  avgWords: "Media parole per messaggio:",
  firstMessage: "Primo messaggio",
  lastMessage: "Ultimo messaggio",
  youChatted: "Hai chattato per",
  days: "giorni",
  messagesTotal: "Messaggi in totale",
  faqWhatsapp: "FAQ sulle chat WhatsApp",
  privacyFAQTitle: "I miei dati chat sono davvero privati?",
  privacyFAQContent:
    "Sì. Le statistiche vengono calcolate nel tuo browser e la tua chat viene salvata solo su questo dispositivo, così puoi tornarci. Non viene mai salvata sui nostri server. Solo due cose lasciano il tuo dispositivo, e solo se lo scegli tu: l’IA nel cloud riceve un estratto anonimizzato (nomi dei partecipanti sostituiti, numeri di telefono, email e link rimossi) e un link di condivisione conserva una copia cifrata dei risultati, mai la chat. Puoi dimenticare le chat salvate in qualsiasi momento e controllare il codice open-source su GitHub.",
  howToExport: "Come esportare la tua chat WhatsApp",
  howToExportLong:
    "Chiunque può facilmente esportare la propria chat WhatsApp o chat di gruppo. Apri\nWhatsApp sul dispositivo con cui sei attualmente connesso > Tocca sulla\nchat > Vai alle impostazioni della chat > Scorri verso il basso e tocca su Esporta chat >\nScegli di esportare con o senza media.",
  howToGroup: "Come esportare la chat di gruppo di WhatsApp",
  howToExportOn: "Come esportare la tua chat su",
  howToGroupLong:
    'Esportare la tua chat di gruppo WhatsApp funziona come una chat normale. Apri\nWhatsApp con il dispositivo con cui sei connesso. Vai alla chat\ne tocca su "Altro" e poi su Esporta chat. Ora puoi scegliere di esportare\nla chat con o senza media.',
  howToArchiveiOS: "Come archiviare tutte le chat di WhatsApp su iOS",
  howToArchiveiOSLong:
    'Su iOS puoi archiviare le tue chat WhatsApp aprendo WhatsApp, quindi\ntocca su "Impostazioni" nella barra di navigazione. Tocca su Chat e poi Archivia\nTutte le Chat.',
  howToArchiveAndroid: "Come archiviare tutte le chat di WhatsApp su Android",
  howToArchiveAndroidLong:
    'Su Android apri WhatsApp quindi tocca sull\'icona dei tre puntini in alto\na destra. Tocca su "Impostazioni" e poi su "Chat". Nella nuova vista tocca\n"Cronologia chat" e "Archivia tutte le chat".',
  howToBackupiOS:
    "Come fare il backup della chat di WhatsApp su iOS, incluso iOS 14",
  howToBackupiOSLong:
    'Facendo il backup della tua chat WhatsApp sul tuo iPhone puoi caricare il tuo\naccount su un nuovo dispositivo facilmente. Apri WhatsApp, tocca su "Impostazioni" in\nbasso a destra. Poi tocca su "Chat" e "Backup delle chat", quindi\npremi "Esegui backup adesso".',
  howToBackupAndroid: "Come fare il backup della chat di WhatsApp su Android",
  howToBackupAndroidLong:
    'Per fare il backup della chat di WhatsApp sul tuo dispositivo Android, tocca sui tre puntini\nin alto a destra dello schermo. Tocca su "Impostazioni" e poi su "Chat".\nSuccessivamente premi su "Backup delle chat" e nella schermata successiva su "Esegui backup".',
  howToTransferSignal: "Come trasferire le chat di gruppo WhatsApp su Signal",
  howToTransferSignalLong:
    "Crea un gruppo in Signal con i tuoi contatti WhatsApp, ora clicca sul\ngruppo o sui tre puntini in alto a destra. Nella vista delle impostazioni tocca\nsu link del gruppo e copia il link. Infine vai su WhatsApp e incolla il link\nnella chat del gruppo che desideri migrare.",
  howToTransferTelegram: "Come trasferire WhatsApp su Telegram",
  howToTransferTelegramLong:
    "Apri la chat che vuoi trasferire in WhatsApp e tocca sui tre puntini in alto a destra. Seleziona Esporta chat e nel menu Condividi seleziona Telegram. Puoi scegliere di esportare con o senza media. Puoi ripetere questo passaggio per tutte le chat che desideri trasferire.",
  howToTransferToIphone: "Come trasferire WhatsApp da Android a iPhone",
  howToTransferToIphoneLong:
    "Attualmente non esiste un modo semplice per trasferire le chat tra i sistemi operativi, la soluzione più facile è archiviare le chat che desideri conservare come PDF e iniziare nuove chat.",
  fileWrong:
    "<strong>Formato file errato!</strong> <br />\nCarica il file <strong>.txt</strong> o <strong>.zip</strong>\nche ottieni quando esporti la tua chat!",
  shareTargetMissing:
    "<strong>La chat condivisa non è arrivata.</strong> <br />Condividila di nuovo da WhatsApp oppure carica qui il file <strong>.txt</strong> o <strong>.zip</strong> esportato.",
  fileDrop: "Trascina ora il file!",
  fileDone: "<strong>Fatto!</strong> Guarda l'analisi qui sotto.",
  fileSuccess: "<strong>Trascina</strong> o <strong>seleziona</strong>",
  fileSelect: '<strong style="text-decoration: underline">Seleziona </strong>',
  fileAnother: "un altro file per analizzarlo.",
  fileZip: "il tuo file WhatsApp .zip o .txt in questa casella.",
  fileProcessing: "<strong>Elaborazione</strong> del tuo file...",
  love: "Creato con ❤️ da quattro amici.",
  pageNameSignal: "Come passare da WhatsApp a Signal",
  pageNameExport: "Come esportare la tua chat WhatsApp",
  addToHomescreen: "aggiungi alla schermata principale",
  people: "Persone",
  changeView: "Cambia punto di vista",
  groupChat:
    "Seleziona il numero di partecipanti da mostrare individualmente. Tutti gli altri vengono raggruppati.",
  groupInfo:
    'Se selezioni "2", solo le due persone con più messaggi vengono mostrate\nindividualmente. Gli altri sono raggruppati come "Altri".',
  infoPriv:
    'Questo progetto è <b>open-source</b> e tutto il codice è <b>pubblico</b> su\n<b>github</b>. <a\nclass="black--text"\ntarget="_blank"\nhref="https://github.com/SpiritFour/whatsanalyze"\n> Verifica tu stesso.\n</a>',
  examplePDF: "Esempio di PDF da un'esportazione chat:",
  exampleDataLabel: "Dati di esempio",
  haveALook:
    "Dai un'occhiata a questo grafico della nostra conversazione, generato da whatsanalyze.com.",
  testimonialHeadline:
    "Analizza le tue chat e\n<strong> ottieni intuizioni sui dati di prima mano</strong>",
  jennifer:
    "Visualizzare la chat dei miei amici ha rivelato molto sulla nostra relazione. Ho sempre pensato di essere io a inviare più messaggi. È davvero bello vedere tutti questi fatti divertenti sulla nostra storia. Continuate così e aggiungete più grafici belli.",
  lara: "Incredibile vedere un'intera storia di WhatsApp a colpo d'occhio. Ho chat che risalgono a molti anni fa e vedere come la relazione si rifletta nella chat è sorprendente. Amo che i miei file non vengano caricati e che tutto funzioni direttamente nel mio browser.",
  says: "dice",
  about: "Chi siamo",
  impressumLanguageNote:
    "Le note legali, le condizioni per acquisti e abbonamenti, le informazioni sul recesso e l'informativa sulla privacy sono gli originali tedeschi giuridicamente vincolanti. Dopo il testo tedesco delle condizioni di acquisto e del recesso c'è una traduzione in inglese. Gli altri termini di servizio sono in inglese.",
  withdrawal: {
    button: "Recedere dal contratto qui",
    title: "Recedere dal contratto",
    metaDescription:
      "Hai acquistato Pro, Ultra o un PDF e hai cambiato idea? Recedi dal contratto online entro 14 giorni. Ricevi una conferma via email.",
    intro:
      "Hai 14 giorni dall'acquisto per recedere, senza indicare un motivo. Compila il modulo e confermalo. Ricevi subito una conferma di ricezione via email.",
    nameLabel: "Il tuo nome",
    emailLabel: "Indirizzo email per la conferma",
    emailHint: "Meglio quello usato per pagare, così troviamo il tuo acquisto.",
    purchaseLabel: "Che cosa hai acquistato?",
    pdf: "Esportazione in PDF",
    pdfNote:
      "Se prima di pagare hai accettato che il PDF fosse fornito subito, il diritto di recesso è terminato in quel momento. Puoi comunque inviare il modulo: verifichiamo ogni caso.",
    referenceLabel: "ID abbonamento o data di acquisto (facoltativo)",
    referenceHint:
      "L'ID inizia con “sub_” e si trova nella tua email di conferma.",
    next: "Continua",
    reviewTitle: "Controlla e conferma",
    change: "Modifica qualcosa",
    confirm: "Conferma recesso",
    sending: "Invio in corso…",
    doneTitle: "Abbiamo ricevuto il tuo recesso",
    doneText: "Ricevuto il {time}. Stiamo inviando una conferma a {email}.",
    doneNext:
      "Controlliamo il tuo acquisto e ti rispondiamo via email. Se ti spetta un rimborso, lo ricevi entro 14 giorni con lo stesso metodo di pagamento che hai usato.",
    error:
      "Non ha funzionato. Riprova o invia il tuo recesso via email a {email}. Vale allo stesso modo.",
    cancelNote:
      "Vuoi solo evitare il prossimo pagamento? Allora disdici l'abbonamento. Mantieni l'accesso fino alla fine del periodo pagato.",
    infoLink: "Leggi le informazioni sul recesso",
  },
  cancellation: {
    button: "Disdire i contratti qui",
    title: "Disdire il contratto",
    metaDescription:
      "Disdici WhatsAnalyze Pro o Ultra online, senza accedere. Ricevi subito una conferma via email.",
    contractLabel: "Quale contratto vuoi disdire?",
    referenceLabel: "ID abbonamento (facoltativo)",
    emailLabel: "Indirizzo email",
    emailHint: "Meglio quello usato per pagare. Anche la conferma arriva lì.",
    kindLabel: "Tipo di disdetta",
    ordinary: "Disdetta ordinaria",
    goodCause: "Disdetta straordinaria per giusta causa",
    reasonLabel: "Motivo della disdetta",
    endLabel: "Quando deve terminare il contratto?",
    earliest: "Appena possibile",
    onDate: "In una data precisa",
    dateLabel: "Data",
    confirm: "disdici ora",
    doneTitle: "Abbiamo ricevuto la tua disdetta",
    doneText:
      "Ricevuta il {time}. Stiamo inviando un'email a {email}. Leggila: indica quando termina il tuo contratto o che cosa ci serve ancora da te.",
    save: "Salva la disdetta",
    error:
      "Non ha funzionato. Riprova o invia la tua disdetta via email a {email}. Vale allo stesso modo.",
    // /cancel-confirm, behind the link in the mail.
    confirmPage: {
      title: "Questa disdetta è tua?",
      text: "Conferma che la disdetta viene da te. Solo allora terminiamo il tuo abbonamento, con il periodo già pagato. Senza la tua conferma continua senza modifiche.",
      button: "Sì, ho disdetto io",
      doneTitle: "Fatto, grazie",
      expired:
        "Questo link non funziona più o è incompleto. Puoi inviare di nuovo il modulo: con il tuo ID abbonamento non serve un link, senza ne ricevi uno nuovo. Oppure rispondi alla nostra email.",
      error:
        "Non ha funzionato, quindi non è stato ancora terminato nulla. Riprova o rispondi alla nostra email.",
    },
  },
  checkoutConsent: {
    missing: "Seleziona questa casella per continuare.",
    withdrawalInfo: "Informazioni sul recesso",
    terms: "Condizioni di acquisto",
  },
  aboutPoints:
    "Siamo un gruppo di <b>amici universitari</b>. Di recente abbiamo tutti abbandonato WhatsApp e volevamo analizzare come si sono evolute le nostre chat nel corso degli anni. <br /> <br /> Essendo <b>studenti di Informatica</b> paranoici che pensano di poter fare tutto meglio, naturalmente abbiamo voluto costruire una soluzione noi stessi, dove <b>nessun dato personale</b> viene condiviso o reso pubblico.",
  exampleGraphSubtitle1:
    "John e Jane probabilmente scrivono di più alle 4 di mattina...",
  exampleGraphSubtitle2:
    "...e John scrive un po' di più in generale rispetto a Jane.",
  pdfCustomizeTitle: "Vuoi un altro stile?",
  pdfCustomizeLink: "Personalizza questo PDF: stili, font, copertina e altro →",
  pdfMadeLocally:
    "Creato su questo dispositivo: la tua chat non viene mai caricata.",
  pdfStatusCharts: "Disegno dei tuoi grafici…",
  voicePage: {
    title: "Trascrivi i messaggi vocali delle tue chat",
    description:
      "Trascrivi i messaggi vocali di WhatsApp, Signal, Telegram, Facebook Messenger e Instagram con Pro. Leggi le trascrizioni nell’anteprima e salvale nel PDF.",
    heroSubtitle:
      "Leggi i messaggi vocali della tua chat come testo e salvali nel PDF. Con Pro.",
    example: {
      first: "Sono in stazione. Porto qualcosa per cena?",
      second: "Solo un po’ di pane, per favore. La pasta è quasi pronta!",
    },
    pdfLink: "Trascrizione dei messaggi vocali",
    cta: "Apri lo strumento PDF",
    stepsTitle: "Come trascrivere i messaggi vocali",
    privacyTitle: "Trascrizione sul tuo dispositivo",
    privacy:
      "Il browser elabora l’audio sul tuo dispositivo. Scegli la lingua parlata o lascia che il modello la rilevi.",
    courtNote:
      "Il PDF per uso legale elenca gli allegati originali. Usa il PDF standard della chat per includere le trascrizioni nella conversazione.",
    steps: {
      export: {
        title: "Esporta con l’audio",
        text: "Carica lo ZIP dell’esportazione con i file audio. Se contiene più conversazioni, scegli quella che ti interessa.",
      },
      transcribe: {
        title: "Trascrivi con Pro",
        text: "Apri la sezione dei messaggi vocali e avvia la trascrizione. Tieni aperta la scheda durante l’elaborazione.",
      },
      review: {
        title: "Leggi e salva",
        text: "Controlla il testo sotto ogni messaggio vocale nell’anteprima e scarica il PDF della chat con le trascrizioni.",
      },
    },
  },
  voiceTranscript: {
    needsMedia:
      "Il loro audio non è caricato: questa chat è stata ripristinata senza i media. Trascina di nuovo l’esportazione (.zip con media) per trascriverli.",
    title: "Messaggi vocali come testo",
    count: "Questa chat ha {count} messaggi vocali.",
    description:
      "Scrivi nel tuo PDF ciò che è stato detto sotto ciascuno. Trascritti su questo dispositivo, in italiano, inglese, spagnolo, tedesco e molte altre lingue: non viene caricato nulla.",
    downloadNote:
      "La prima trascrizione scarica un modello vocale di circa {size} MB. Il browser può riutilizzarlo.",
    language: "Lingua",
    auto: "Rileva automaticamente",
    model: "Modello",
    modelBase: "Standard ({size} MB)",
    modelSmall: "Più preciso ({size} MB)",
    suggestAccurate:
      "Per il francese, «Più preciso» fa circa la metà degli errori. Il download è più grande e ci vuole più tempo.",
    start: "Trascrivi {count} messaggi vocali",
    unlock: "Sblocca con Pro",
    stop: "Interrompi",
    downloading: "Download del modello vocale… {percent}%",
    starting: "Avvio del modello vocale…",
    progress: "Trascrizione del messaggio vocale {done} di {total}",
    estimating: "calcolo del tempo rimanente…",
    timeLeft: "circa {time} rimanenti",
    keepOpen:
      "Funziona su questo dispositivo. Tieni aperta questa scheda; ciò che è fatto resta se interrompi.",
    done: "{count} di {total} messaggi vocali trascritti: sono nel tuo PDF.",
    failed:
      "{count} messaggi vocali non hanno prodotto una trascrizione. Puoi riprovare o conservarli come audio nella chat.",
    error:
      "La trascrizione si è interrotta inaspettatamente. Riprova, o scarica il PDF senza.",
    promptTitle: "Includere i messaggi vocali come testo?",
    promptBody:
      "{count} messaggi vocali non hanno ancora una trascrizione. Si possono trascrivere su questo dispositivo, stampando ciò che è stato detto sotto ciascuno.",
    promptYes: "Trascrivi, poi scarica",
    promptNo: "Scarica senza",
    counting: "Misurazione dei messaggi vocali…",
    estimate:
      "{audio} di audio: di solito circa {time} su un computer, di più su un telefono. Vedrai a che punto è.",
    seconds: "{count} s",
    minutes: "{count} min",
  },
  pdfStatusPreparing: "Preparazione di messaggi e foto…",
  pdfStatusPages: "Impaginazione… {percent} %",
  purchaseConfirming: "Pagamento ricevuto: stiamo confermando il tuo acquisto…",
  purchaseBuilding: "Grazie! Stiamo creando il tuo PDF…",
  purchaseNeedsMedia: "Pagato. Ancora un passo per i tuoi messaggi vocali",
  purchaseNeedsMediaHint:
    "Questa chat è tornata senza il suo audio. Trascina di nuovo l’esportazione (.zip con media): i messaggi vocali vengono trascritti e il tuo PDF viene creato subito dopo.",
  purchaseReady: "Il tuo PDF è pronto",
  purchaseReadyHint:
    "È stato salvato sul tuo dispositivo. Puoi scaricarlo di nuovo con «Scarica ora».",
  purchaseFailed:
    "Il pagamento è andato a buon fine, ma non è stato possibile creare il PDF",
  purchaseFailedHint: "Tocca «Scarica ora» per riprovare.",
  pdfPrintReadyHint:
    "Il tuo PDF è pronto: tocca di nuovo per stamparlo o condividerlo.",
  pdfSaveOpen: "Salva il PDF",
  pdfSaveReadyHint: "Il tuo PDF è pronto: tocca di nuovo, poi «Salva su File».",
  purchaseReadyTapHint: "Tocca «Salva il PDF», poi «Salva su File».",
  pdfAssembling:
    "Unione delle pagine… per una chat lunga può richiedere qualche secondo.",
  waitingForPDF:
    "La generazione del PDF può richiedere un po' di tempo, a volte fino a 10 minuti, a seconda del tuo dispositivo. Per favore, sii paziente.",
  chatTimeline: "Cronologia chat",
  messagesPerDay: "Messaggi al giorno",
  messagesPer: "Messaggi per",
  person: "Persona",
  hour: "Ora",
  timeOfDay: "Ora del giorno",
  month: "Mese",
  weekday: "Giorno della settimana",
  wordCloud: "Nuvola di parole",
  downloadAllGraphs: "Scarica tutti i grafici in una volta!",
  shareWithFriends: "Condividili con i tuoi amici, tutto gratis solo per te ❤️️",
  downloadResults: "Scarica i risultati",
  shareLinkCtaTitle: "Condividi la tua analisi con un link",
  shareLinkCtaSubtitle:
    "Vengono condivisi solo i grafici di questa pagina. I tuoi messaggi non vengono caricati e non si possono leggere dal link.",
  shareLinkTitle: "La mia analisi della chat WhatsApp",
  shareLinkCreateAndShare: "Crea il link e condividi",
  shareLinkCreateAndCopy: "Crea il link e copia",
  shareLinkCopied: "Link copiato negli appunti",
  shareLinkShared: "Link condiviso",
  shareLinkError: "Non è stato possibile creare il link. Riprova.",
  shareLinkTooLarge:
    "Questa analisi è troppo grande per essere condivisa con un link. Puoi comunque condividere i grafici come immagini.",
  shareLinkInviteText:
    "Guarda com'è la nostra chat! Analizza anche la tua — viene letta direttamente sul tuo telefono.",
  sharedHighlightsLoading: "Apertura dell'analisi condivisa…",
  sharedHighlightsMissing: "Questa analisi non è disponibile",
  sharedHighlightsErrorText:
    "Il link potrebbe essere incompleto o l'analisi potrebbe essere stata rimossa.",
  sharedHighlightsCtaTitle: "Curioso della tua chat?",
  sharedHighlightsCtaText:
    "Analizzala direttamente nel browser. I tuoi messaggi restano sul tuo dispositivo, a meno che tu non chieda all'IA nel cloud o li condivida.",
  sharedHighlightsCtaButton: "Analizza la mia chat",
  socialCardOverviewKicker: "La nostra chat",
  socialCardOverviewTitle: "Tutta la storia in numeri",
  socialCardMessages: "Messaggi",
  socialCardDays: "Giorni",
  socialCardPeople: "Persone",
  socialCardPerDay: "Al giorno",
  socialCardDuelKicker: "La sfida",
  socialCardDuelTitle: "Chi parla di più?",
  socialCardRankingKicker: "La classifica",
  socialCardRankingTitle: "Chi parla di più?",
  socialCardVoiceNotes: "Note vocali",
  socialCardClockKicker: "A tutte le ore",
  socialCardClockTitle: "Nottambulo vs. mattiniero",
  socialCardNightOwl: "Nottambulo",
  socialCardEarlyBird: "Mattiniero",
  socialCardEmojiKicker: "Podio delle emoji",
  socialCardEmojiTitle: "Emoji più usate",
  socialCardWordsKicker: "Parole tipiche",
  socialCardWordsTitle: "Parole che usano solo loro",
  socialCardShowAll: "Mostra tutti ({count})",
  socialCardMore: "+{count} altri",
  lookingFor: "Cercando",
  pdfDownload: "Download PDF",
  loadingMedia:
    "Caricamento dei tuoi <span>immagini</span>, <span>video</span> e <span>documenti</span>",
  downloadFreePreviewPDF: "Scarica <b>anteprima gratuita</b> PDF",
  downloadFullChatPDF: "Scarica <b>l'intera chat</b> in PDF",
  downloadExcerptPDF: "Scarica l'<b>estratto</b> in PDF",
  popupTitle: "Sblocca il PDF completo",
  popupSubtitle: "Abbonati per tutte le chat, o paga una volta per questa.",
  popupInfo:
    "Pagamento sicuro con Stripe. Il PDF si scarica non appena il pagamento è confermato.",
  downloadNow: "Scarica ora",
  bestValue: "Consigliato",
  popupFirstMonth: "primo mese",
  popupSubscriptionPerk:
    "La lettura completa dell'IA e il coach IA per ogni chat, e i PDF completi di tutte.",
  popupSubscriptionTerms: "Poi {price}/mese. Disdici quando vuoi.",
  popupSubscriptionMore: "Scopri tutto ciò che include Pro",
  popupOneTimePerk: "Solo questa chat. Nessun account, nessun abbonamento.",
  closeButton: "Chiudi",
  pricingTitle: "Scegli il tuo piano",
  pricingSubtitle: "Seleziona un piano adatto alle tue esigenze.",
  freeTierTitle: "Piano gratuito",
  freeTierDescription: "Risultati limitati e un download anteprima una tantum.",
  chooseFreeTier: "Scegli il gratuito",
  oneTimeTitle: "Pagamento una tantum",
  oneTimeDescription:
    "Scarica un rapporto completo in PDF della tua chat. Solo per {price}.",
  chooseOneTime: "Acquista ora",
  subscriptionTitle: "Abbonamento mensile",
  subscriptionDescription:
    "La lettura completa dell'IA e il coach per ogni chat, e PDF completi illimitati. Primo mese a {price}, poi {monthlyPrice} al mese.",
  subscriptionPriceFirstMonth: "{price} Primo mese",
  subscriptionPriceAfter: "{price}/mese",
  chooseSubscription: "Abbonati ora",
  then: "poi",
  toolsHub: {
    supportTitle: "Sembra una cosa seria. Non devi affrontarla da solo/a.",
    supportText:
      "Se tu o qualcun altro siete in pericolo, chiama subito il numero di emergenza locale (112). Per un supporto gratuito e riservato, trova una linea d'ascolto nel tuo paese su findahelpline.com (in Italia: Telefono Amico 02 2327 2327).",
    headerTools: "Strumenti",
    seoTitle: "Strumenti e utilità per WhatsApp – WhatsAnalyze",
    seoDescription:
      "Scopri singoli strumenti veloci per WhatsApp. Dal monitoraggio dell'inattività al conteggio dei messaggi e tempi di risposta: nel browser, con IA nel cloud opzionale.",
    ogTitle: "Strumenti e utilità per WhatsApp – WhatsAnalyze",
    ogDescription:
      "Strumenti dedicati per WhatsApp. Scopri chi ha inviato l'ultimo messaggio e analizza le pause senza inviare dati.",
    heroEyebrow: "Strumenti e utilità per WhatsApp",
    heroTitle: "Strumenti dedicati per le tue chat di WhatsApp",
    heroSubtitle:
      "Strumenti rapidi e mirati che leggono la tua chat nel browser. Rispondi a domande specifiche sulle tue conversazioni. Solo l'IA nel cloud, se la interroghi, riceve estratti.",
    heroCta: "Apri il tracker di inattività",
    heroNote:
      "Statistiche nel browser · IA nel cloud opzionale · Gratuito e open source",
    heroCardBadge: "Strumento attivo",
    heroCardTitle: "Chi ha scritto per ultimo?",
    heroCardDesc:
      "Calcola la durata del silenzio, i tempi di risposta e scopri le pause più lunghe nella tua chat.",
    heroCardBtn: "Prova il tracker di inattività →",
    sectionToolsEyebrow: "Strumenti disponibili e in arrivo",
    sectionToolsTitle: "Scegli cosa vuoi misurare",
    sectionToolsText:
      "Ogni strumento viene eseguito direttamente nel browser. Nessuna registrazione, nessun dato inviato a server.",
    toolInactivityTitle: "Inattività e ultimo messaggio",
    toolInactivityText:
      "Scopri chi ha inviato l'ultimo messaggio, calcola i tempi di risposta e individua le pause storiche.",
    toolAiTitle: "Analisi chat con IA",
    toolAiText:
      "Lascia che l'IA descriva la tua chat: il ruolo di ciascuno, come interagite, i vostri argomenti e i momenti migliori. Sul tuo dispositivo o nel cloud.",
    toolPdfTitle: "Chat WhatsApp in PDF",
    toolPdfText:
      "La tua chat come appare sul telefono: iPhone o Android, chiara o scura, o a risparmio d'inchiostro per la carta. Guardala, stampala o scarica il PDF.",
    toolCourtTitle: "PDF di prova legale",
    toolCourtText:
      "Formatta le chat di WhatsApp in trascrizioni PDF legali con timestamp precisi e verifica del mittente.",
    toolRelationshipTitle: "Prova di relazione per visto",
    toolRelationshipText:
      "Genera cronologie verificate e grafici di frequenza dei messaggi per pratiche di immigrazione.",
    toolCounterTitle: "Contatore di messaggi e righe",
    toolCounterText:
      "Conta righe, volume di messaggi per persona e percentuali di conversazione nelle chat.",
    toolVocabularyTitle: "Contatore di parole e vocabolario",
    toolVocabularyText:
      "Scopri il totale delle parole, la lunghezza media delle frasi e la varietà del vocabolario.",
    toolHeatmapTitle: "Orari di punta e mappa termica",
    toolHeatmapText:
      "Analizza quando l'attività raggiunge il picco nell'arco delle 24 ore e confronta i ritmi giorno/notte.",
    toolViewerTitle: "Lettore e ricerca nelle chat",
    toolViewerText:
      "Apri una chat esportata e leggila come nell'app. Cerca, filtra per persona o data e vai a qualsiasi giorno.",
    previousTool: "Strumento precedente ({group})",
    nextTool: "Strumento successivo ({group})",
    openTool: "Apri strumento",
    comingSoon: "In arrivo",
    sectionPillarsEyebrow: "Privacy fin dalla progettazione",
    sectionPillarsTitle: "Perché gli strumenti solo locali fanno la differenza",
    sectionPillarsText:
      "Le tue conversazioni personali sono riservate. Per questo la tua chat resta sul tuo dispositivo, a meno che tu non chieda all'IA nel cloud o la condivida.",
    pillar1Title: "100% privacy nel browser",
    pillar1Text:
      "Le statistiche e i PDF vengono creati sul tuo dispositivo. Solo se chiedi all'IA nel cloud vengono inviati estratti della chat.",
    pillar2Title: "Nessuna configurazione, risultati istantanei",
    pillar2Text:
      "Nessuna registrazione, nessuna app da installare. Rilascia il file esportato e visualizza le metriche subito.",
    pillar3Title: "Open source e verificabile",
    pillar3Text:
      "Codice trasparente e verificabile su GitHub. Le tue conversazioni private restano completamente sotto il tuo controllo.",
    sectionStepsEyebrow: "Come funziona",
    sectionStepsTitle:
      "Dall'esportazione della chat ai risultati in pochi secondi",
    step1Title: "Esporta la chat di WhatsApp",
    step1Text:
      "Esporta qualsiasi chat singola o di gruppo senza media da WhatsApp sul tuo smartphone.",
    step2Title: "Scegli un micro-strumento",
    step2Text:
      "Seleziona la domanda a cui vuoi rispondere: inattività, conteggio messaggi o tempi di risposta.",
    step3Title: "Ottieni risposte istantanee",
    step3Text:
      "Consulta subito le tue metriche o passa senza interruzioni all'analizzatore completo di WhatsApp.",
    guideLink: "Guida dettagliata all'esportazione di WhatsApp",
    ctaTitle: "Preferisci il quadro completo in un'unica dashboard?",
    ctaButton: "Avvia l'analizzatore completo di WhatsApp",
    ctaNote:
      "Analizza tutti i grafici, le nuvole di parole, le storie Wrapped ed esporta eleganti libri in PDF.",
    disclaimer:
      "WhatsAnalyze è un progetto open source indipendente e non è affiliato, approvato o sponsorizzato da WhatsApp o Meta.",
    analyticsGroupTitle: "Analisi e metriche della chat",
    analyticsGroupDesc:
      "Strumenti mirati nel browser per misurare dinamiche, volumi di messaggi, vocabolario e fasce orarie.",
    courtGroupTitle: "Esportazioni PDF e prove legali",
    courtGroupDesc:
      "Trascrizioni PDF legali e cronologie verificate pensate per tribunali e pratiche di visto.",
    situationsGroupTitle: "Capire cosa sta succedendo",
    toolSameFightText:
      "Scopri cosa torna sempre nelle vostre discussioni e trova idee per parlarne in modo diverso.",
    toolTextingFirstText:
      "Chi inizia le vostre conversazioni e quanto velocemente risponde ciascuno.",
    toolLosingInterestText:
      "Tempi di risposta, i silenzi più lunghi e a che punto siete, con calma.",
    toolWhatToReplyText:
      "Trasforma la tua bozza in una risposta più calma e chiara, che suoni ancora come te.",
    toolNewYearText:
      "Un elenco di propositi per ciascuno di voi e per voi due insieme, da ciò che la vostra chat mostra davvero.",
  },
  homeLanding: {
    // The hero title; {messenger} is heroMessenger, a line of its own
    // that names each supported app in turn
    // (components/landing/MessengerWord.vue).
    heroTitle: "Analizza la tua {messenger}",
    heroMessenger: "chat {messenger}",
    worksWith: "Funziona con",
    howToExport: "Come esportare una chat {messenger}",
    wrappedButton: "Guarda la tua storia",
    wrappedNav: "Wrapped — La chat come storia",
    heroEyebrow: "Analizzatore di chat WhatsApp",
    heroSubtitle:
      "Scopri chi scrive di più, quando e di cosa. La tua chat viene letta nel browser e resta sul tuo dispositivo, a meno che tu non chieda all'IA nel cloud o la condivida.",
    resultsEyebrow: "La tua chat",
    resultsTitle: "La tua analisi",
    sampleResultsTitle: "Analisi della chat di esempio",
    sampleOwnChat: "Prova con la tua chat",
    previewEyebrow: "Cosa ottieni",
    previewTitle: "Questi grafici raccontano la tua storia",
    previewFree: "Gratis, 100% privato sul tuo dispositivo.",
    previewText:
      "Messaggi per ora, quota di conversazione, nuvole di parole, curiosità e altro.",
    statsHowTitle: "Le statistiche della tua chat senza caricarla",
    statsHowText:
      "Il tuo browser legge il file e fa tutti i calcoli. La tua chat resta sul tuo dispositivo.",
    statsHow1Title: "Calcolato sul tuo dispositivo",
    statsHow1Text:
      "La tua chat viene aperta e analizzata direttamente nel browser. Per le statistiche non la legge nessun server e nessuna IA.",
    statsHow2Title: "Tutti i grafici gratis",
    statsHow2Text:
      "Chi scrive di più, quando scrivete, le vostre parole ed emoji, curiosità e altro. Senza account.",
    statsHow3Title: "Per ogni chat",
    statsHow3Text:
      "Coppie, migliori amici, famiglia o gruppi, da WhatsApp, Instagram, Telegram e altre app di messaggistica.",
    wrappedEyebrow: "Novità di quest'anno",
    pdfEyebrow: "Esportazione PDF",
    pdfText:
      "Trasforma l'intera conversazione in un documento pulito e stampabile: prima le statistiche, poi ogni messaggio.",
    pressTitle: "Scelto dalla stampa e da chi ci legge",
    faqEyebrow: "Da sapere",
    aboutEyebrow: "Chi siamo",
    ctaTitle: "Pronto a vedere la tua chat?",
    // The feature row along the foot of the home page's first screen
    // (components/landing/HomeFeatures.vue)
    features: {
      label: "Cosa ottieni",
      pdfTitle: "Chat in PDF",
      pdfText: "Ogni messaggio, pronto da stampare e conservare.",
      aiEyebrow: "Idea regalo dall'IA",
      aiQuestion:
        "Quale sarebbe il regalo perfetto per la persona con cui chatti?",
      aiCta: "Chiedi all'IA",
      chartsTitle: "Grafici e statistiche",
      chartsText: "Chi scrive di più, quando e di cosa.",
      newYearEyebrow: "Check di Capodanno con l'IA",
      newYearQuestion: "Crea buoni propositi per la vostra relazione",
      newYearCta: "Chiedi all'IA",
    },
  },
  metaJsonRequired:
    "Scegli JSON quando richiedi l’esportazione da Facebook, Messenger o Instagram, poi apri il file JSON o ZIP.",
  telegramJsonRequired:
    "Scegli il formato JSON in Telegram Desktop e carica result.json o la cartella di esportazione in ZIP.",
  // components/ChatUploadBox.vue: something else than a chat was picked.
  wrongFile: {
    photo: "Questa è una foto o uno screenshot, non un file di chat.",
    video: "Questo è un video, non un file di chat.",
    audio: "Questo è un file audio, non un file di chat.",
    pdf: "Questo è un PDF, non un file di chat.",
    metaHtml: "Questa esportazione è in HTML, ma serve JSON.",
    metaHtmlNext:
      "Richiedila di nuovo: Esporta le tue informazioni → Crea esportazione → Esporta sul dispositivo. Imposta il formato su JSON, non HTML, prima di avviare l’esportazione.",
    brokenZip:
      "Impossibile aprire questo file ZIP. Potrebbe essere incompleto.",
    brokenZipNext:
      "Esporta di nuovo la chat, aspetta che il file sia salvato del tutto e sceglilo qui.",
    noChatZip: "In questo file ZIP non c’è nessuna chat.",
    nextWhatsapp:
      "In WhatsApp, apri la chat, scegli Esporta chat, salva il file e sceglilo qui.",
    next: "Esporta la chat da {messenger}, salva il file e sceglilo qui.",
    showSteps: "Guarda come esportarla",
    pickAnother: "Scegli un altro file",
  },
  toolDropzone: {
    localEngine: "MOTORE LOCALE NEL BROWSER",
    zeroCloud: "NESSUN INVIO AL CLOUD",
    private: "100% PRIVATO",
    aiCloud: "IA CLOUD: SOLO ANONIMIZZATO",
    aiTraining: "NON USATO PER L’ADDESTRAMENTO",
    dropTitle: "Trascina qui l'esportazione della tua chat WhatsApp",
    dropSubtitle:
      "Esportazioni di WhatsApp, Signal, Telegram, Facebook Messenger, Instagram, LINE e KakaoTalk",
    selectFile: "Seleziona file di chat",
    trySample: "Prova con chat di esempio",
    sampleFailed:
      "Impossibile caricare la chat di esempio. Controlla la connessione e riprova.",
    analyzingTitle: "Analisi delle pause nella conversazione...",
    analyzingSubtitle: "Calcolo di timestamp, tempi di risposta e inattività",
    switchFile: "Cambia file",
    messagesAnalyzedIn: "{count} messaggi • analizzati in {time} ms",
    messagesRestored: "{count} messaggi • senza nuovo caricamento",
    dismiss: "Chiudi",
    exportHelp: {
      open: "Come ottengo il file della chat?",
      title: "Ottieni il file della tua chat {messenger}",
      intro:
        "Ci vuole circa un minuto. Segui i passaggi sul telefono, poi torna su questa pagina.",
      remember:
        "Quando salvi il file, ricorda la cartella, per esempio Sul mio iPhone o Download. Tra poco lo sceglierai da lì.",
      cantFind: "Non trovi il file?",
      tipIphone:
        "iPhone: tocca Seleziona file di chat, poi Sfoglia, e apri la cartella in cui l’hai salvato. Un file su iCloud Drive si scarica quando lo tocchi.",
      tipUnzipped:
        "Se il telefono ha estratto il file, apri la cartella e scegli il file .txt al suo interno.",
      tipAndroid:
        "Android: cerca in Download. Oppure aggiungi questo sito alla schermata Home; così puoi condividere l’esportazione direttamente con WhatsAnalyze.",
      tipComputer:
        "Sul computer: esporta dal telefono, invia il file a te stesso (email, AirDrop o cloud), salvalo e trascinalo nel riquadro.",
      afterError: "Non sai quale file scegliere? Guarda come esportarlo",
      close: "Chiudi",
      introOther: "Segui i passaggi nell’app, poi torna su questa pagina.",
      platforms: {
        iphone: "iPhone",
        android: "Android",
        phone: "Sul telefono",
        computer: "Sul computer",
      },
      jsonFormat:
        "Imposta il formato su JSON, non HTML. Non possiamo aprire un’esportazione in HTML, e per una nuova possono volerci giorni.",
      guides: {
        signal: {
          iphone: [
            "Apri Signal, tocca la tua foto profilo in alto a sinistra, poi Impostazioni.",
            "Tocca Chat, poi Esporta chat, e conferma con Face ID, Touch ID o il codice.",
            "Scegli l’esportazione senza file multimediali. Con i file multimediali tieni foto e messaggi vocali.",
            "Scegli una cartella nell’app File, per esempio Sul mio iPhone, e conferma.",
            "Quando l’esportazione è finita, torna qui, tocca Seleziona file di chat e apri la cartella signal-export.",
            "Scegli main.jsonl e poi la chat che vuoi. L’esportazione contiene tutte le chat; viene analizzata solo quella scelta.",
          ],
          android: [
            "Apri Signal, tocca la tua foto profilo, poi Impostazioni.",
            "Tocca Chat, poi Esporta cronologia delle chat, e sblocca con impronta, volto o blocco schermo.",
            "Scegli l’esportazione senza file multimediali. Con i file multimediali tieni foto e messaggi vocali.",
            "Scegli la cartella Download e consenti a Signal di usarla.",
            "Quando l’esportazione è finita, torna qui, tocca Seleziona file di chat e apri la cartella signal-export in Download.",
            "Scegli main.jsonl e poi la chat che vuoi. Non vedi Esporta cronologia delle chat? Aggiorna Signal dal Play Store.",
          ],
        },
        telegram: {
          computer: [
            "Telegram esporta le chat solo in Telegram Desktop (desktop.telegram.org), sul computer. Installalo ed esegui l’accesso.",
            "Apri la chat e scegli ⋮ → Esporta cronologia chat.",
            "Come formato scegli JSON leggibile da computer. Aggiungi foto o messaggi vocali se li vuoi.",
            "Fai clic su Esporta e attendi la fine.",
            "Torna qui e scegli result.json. Per tenere i file multimediali, comprimi tutta la cartella esportata e scegli lo ZIP.",
          ],
        },
        facebook: {
          any: [
            "In Facebook, apri il Centro gestione account dalle impostazioni, oppure vai su accountscenter.facebook.com nel browser.",
            "Scegli Le tue informazioni e autorizzazioni → Esporta le tue informazioni. Alcuni account mostrano Scarica le tue informazioni.",
            "Scegli Crea esportazione, il tuo profilo Facebook e poi Esporta sul dispositivo.",
            "Seleziona Messaggi e l’intervallo di date, e imposta il formato su JSON, non HTML. Poi scegli Avvia esportazione.",
            "Facebook prepara il file e ti avvisa quando è pronto, il che può richiedere tempo. Poi scarica lo ZIP.",
            "Torna qui, scegli lo ZIP e poi la conversazione.",
          ],
        },
        instagram: {
          any: [
            "In Instagram, apri il profilo, tocca ☰ e apri il Centro gestione account, oppure vai su accountscenter.instagram.com nel browser.",
            "Scegli Le tue informazioni e autorizzazioni → Esporta le tue informazioni. Alcuni account mostrano Scarica le tue informazioni.",
            "Scegli Crea esportazione, il tuo profilo Instagram e poi Esporta sul dispositivo.",
            "Seleziona Messaggi e l’intervallo di date, e imposta il formato su JSON, non HTML. Poi scegli Avvia esportazione.",
            "Instagram prepara il file e ti avvisa quando è pronto, il che può richiedere tempo. Poi scarica lo ZIP.",
            "Torna qui, scegli lo ZIP e poi la conversazione.",
          ],
        },
        line: {
          phone: [
            "Apri la conversazione in LINE e tocca ≡ in alto.",
            "Tocca Impostazioni → Esporta cronologia chat. Alcune versioni mostrano Altre impostazioni → Esporta cronologia chat.",
            "Salva il file .txt sul telefono o invialo a te stesso.",
            "Torna qui, tocca Seleziona file di chat e scegli il file .txt.",
          ],
        },
        kakaotalk: {
          phone: [
            "Apri la chat in KakaoTalk, tocca ≡ e poi l’icona ⚙.",
            "Tocca Esporta messaggi. Solo testo crea un file .txt; se salvi tutti i messaggi, foto e video vanno in uno ZIP.",
            "Salva il file sul telefono o invialo a te stesso.",
            "Torna qui, tocca Seleziona file di chat e scegli il .txt o lo ZIP.",
          ],
          computer: [
            "KakaoTalk per Windows esporta una chat come file .txt, KakaoTalk per Mac come file .csv.",
            "Esporta la chat nell’app, poi trascina il file nel riquadro qui.",
          ],
        },
      },
    },
  },
  chatChooser: {
    title: "Quale chat?",
    intro:
      "Questa esportazione contiene più chat. Scegli quella da aprire: resta su questo dispositivo.",
    messages: "{count} messaggi",
  },
  uploadFlow: {
    cloudPrivateLine: "IA nel cloud · Anonimizzata",
    skip: "Vai al caricamento",
    reportTitle: "Guarda le statistiche della tua chat {messenger}",
    direct: "Clicca per caricare direttamente",
    showSample: "Mostrami prima un esempio",
    optionalAiPrivateLine: "Privato sul dispositivo · IA cloud facoltativa",
    privateLine: "100% privato – non si carica nulla",
    aiPrivateLine: "IA gratuita sul tuo dispositivo · IA cloud facoltativa",
    tryNow: "Analizza la tua chat ora",
    titles: {
      viewer: "Apri e leggi la tua chat {messenger}",
      beforeSwitch: "Salva la tua chat {messenger} in PDF prima di cambiare",
      voice: "Trasforma i tuoi vocali {messenger} in testo",
      ai: "Ottieni il tuo report IA di {messenger}",
      pdf: "Trasforma la tua chat {messenger} in PDF",
      court: "Ottieni la tua chat {messenger} come PDF di prova",
      words: "Conta le parole della tua chat {messenger}",
      messages: "Conta i messaggi della tua chat {messenger}",
      heatmap: "Guarda le ore di punta della tua chat {messenger}",
      inactivity: "Ottieni il tuo report di inattività {messenger}",
      textingFirst: "Scopri chi scrive per primo nella tua chat {messenger}",
      losingInterest: "Confronta i tempi di risposta su {messenger}",
      whatToReply: "Scrivi una risposta a un messaggio {messenger}",
      sameFight: "Riconosci gli schemi delle vostre litigate su {messenger}",
      brandon: "Confronta i vostri stili di scrittura su {messenger}",
      wrapped: "Ottieni il tuo {messenger} Wrapped",
      newYear: "Trova i buoni propositi nella tua chat {messenger}",
    },
    ctas: {
      viewer: "Apri la mia chat",
      beforeSwitch: "Salva la chat in PDF",
      voice: "Trascrivi i miei vocali",
      ai: "Analizza con l’IA",
      pdf: "Crea il mio PDF",
      court: "Crea il PDF di prova",
      wrapped: "Crea il mio Wrapped",
    },
    ctaAnother: "Usa un'altra chat",
    sample: "Guarda una chat di esempio",
    sampleWrapped: "Guarda un Wrapped di esempio",
    progress: "{step} di {total}",
    back: "Indietro",
    close: "Chiudi",
    appTitle: "Da dove viene la tua chat?",
    appText: "Ti mostriamo come ottenere il file.",
    stepsTitle: "Ottieni il file della tua chat {messenger}",
    haveFile: "Ho il file",
    pickTitle: "Scegli il file della chat",
    pickText: "Il file che hai appena salvato.",
    stepsAgain: "Mostra di nuovo i passaggi",
    privacy:
      "Letta nel tuo browser. La tua chat resta sul tuo dispositivo, a meno che tu non chieda all'IA nel cloud o la condivida.",
    reading: "Lettura di {count} messaggi…",
    read: "{count} messaggi letti",
  },
  whoAreYou: {
    title: "Chi sei tu?",
    text: "Così i tuoi messaggi appaiono come tuoi: nella chat, nel PDF, nell’IA e in Wrapped. Solo su questo dispositivo.",
    textReply:
      "Così la risposta viene scritta come tua. Solo su questo dispositivo.",
    skip: "Salta",
  },
  // The hub (pages/chats.vue): every saved chat and what was done with it
  hub: {
    resultsMissing:
      "Questa chat non è salvata su questo dispositivo. Caricala di nuovo per vedere i risultati.",
    seoTitle: "Le tue chat",
    lead: "1 chat, salvata su questo dispositivo | {n} chat, salvate su questo dispositivo",
    leftOff: "Dove eri rimasto",
    continue: "Continua",
    messages: "{count} messaggi",
    chipReadings: "1 analisi | {n} analisi",
    chipQuestions: "1 domanda | {n} domande",
    chipPictures: "1 immagine | {n} immagini",
    chipPdfs: "1 PDF | {n} PDF",
    addTitle: "Aggiungi una chat",
    addText:
      "Trascina qui una chat esportata. Viene salvata su questo dispositivo, come ogni caricamento.",
    storage: "Spazio e privacy",
    empty:
      "Su questo dispositivo non c'è ancora nessuna chat salvata. Caricane una e comparirà qui.",
    youAre: "Tu sei {name}",
    askTitle: "Chiedi alla tua chat",
    askText: "La tua domanda apre l'analisi IA di questa chat.",
    askLabel: "La tua domanda",
    askPlaceholder: "Quando abbiamo…",
    askButton: "Chiedi",
    tileReading: "Analisi IA",
    tileReadingLatest: "L'ultima, del {date}",
    tileReadingNone: "Fai leggere questa chat all'IA",
    tileStats: "Numeri",
    tileStatsText: "Grafici e statistiche",
    tilePdf: "PDF",
    tilePdfText: "La chat come documento",
    tileWrapped: "Wrapped",
    tileWrappedText: "Il tuo anno come storia",
    everything: "Tutto finora",
    everythingText: "Riapri quello che vuoi.",
    undated: "Data non salvata",
    itemFirstUpload: "Primo caricamento",
    itemUpload: "Nuova esportazione",
    itemUploadTitle: "{count} messaggi, {range}",
    itemReading: "Analisi",
    itemCoach: "Domanda",
    itemCoachMore:
      "1 altra domanda in questa conversazione | {n} altre domande in questa conversazione",
    itemPicture: "Immagine da condividere",
    itemPictureTitle: "L'immagine della tua analisi",
    itemWrapped: "Wrapped",
    itemWrappedTitle: "Wrapped {year} creato",
    itemPdf: "PDF",
    itemCourt: "Documento per il tribunale",
    itemVisa: "Documento per il visto",
    itemPdfPreview: "Anteprima gratuita, {range}",
    itemPdfFull: "PDF completo, {range}",
    itemVoice: "Messaggi vocali",
    itemVoiceTitle: "Trascritti in testo",
    itemReplyTitle: "Aiuto per rispondere da tutta la chat",
    known: "Cosa sappiamo finora",
    knownText:
      "Usato per ogni risposta e lettura nel cloud di questa chat, anonimizzato come la chat. Puoi correggerlo o rimuoverlo.",
    knownEmpty:
      "Ancora niente. Quello che una lettura dell'IA scopre su questa chat comparirà qui.",
    knownManage: "Gestisci",
    knownDone: "Fatto",
    knownFromReading: "Dalla lettura del {date}",
    knownByYou: "Aggiunto da te",
    knownRemove: "Rimuovi",
    knownEdit: "Correggi questo risultato",
  },
  chatUpdate: {
    title: "Questa è la tua chat con {name}",
    text: "{count} nuovo messaggio dal {date}. | {count} nuovi messaggi dal {date}.",
    kept: "Le tue analisi, conversazioni e immagini restano.",
    renamed:
      "«{name}» è «{saved}» nella chat salvata: la stessa persona, e mantiene quel nome.",
    update: "Aggiorna {name}",
    separate: "Tieni come chat separata",
  },
  library: {
    toResults: "Tutti i risultati",
    saved: "Salvata su questo dispositivo",
    dontKeep: "Non salvare",
    notKept: "Non salvata su questo dispositivo",
    keep: "Salvala",
    notKeptUnavailable:
      "Questo browser non lo consente qui, per esempio in una finestra privata. La chat resta aperta finché non chiudi questa scheda.",
    notKeptFull:
      "La memoria di questo dispositivo è piena. La chat resta aperta finché non chiudi questa scheda.",
    panelOpen: "Cosa resta salvato su questo dispositivo",
    yourChats: "Le tue chat",
    open: "Apri",
    more: "Altre opzioni",
    continueIn: "Continua in {tool}",
    forget: "Dimentica",
    forgetConfirm: "Dimenticare «{name}» su questo dispositivo?",
    cancel: "Annulla",
    showAll: "Mostra tutte ({count})",
    peopleMore: "{names} e {count} in più",
    openedAgo: "aperta {time}",
    useSaved: "Usa una chat salvata",
    useAnother: "Usa un'altra chat salvata",
    runOnChat: "Provalo sulla tua chat con {name}",
    runOnGroup: "Provalo su {name}",
    offerNote: "Salvata su questo dispositivo · senza nuovo caricamento",
    panelTitle: "Salvate su questo dispositivo",
    panelIntro:
      "Le tue chat restano in questo browser, così puoi tornarci senza caricarle di nuovo. Restano su questo dispositivo, a meno che tu non chieda all'IA nel cloud o le condivida, e non vengono mai salvate sui nostri server.",
    panelShared:
      "Chiunque usi questo browser può aprirle. Su un dispositivo condiviso, dimenticale quando hai finito.",
    forgetThis: "Dimentica questa chat",
    storageTitle: "Memoria",
    storageChats: "Le tue chat salvate occupano {size}.",
    storageSite:
      "Tutto ciò che questo sito conserva qui: {used} di {quota} disponibili.",
    persisted: "Questo browser le conserva in modo affidabile.",
    notPersisted:
      "Questo browser può cancellarle quando lo spazio scarseggia o dopo settimane senza visite.",
    persistButton: "Chiedi al browser di conservarle",
    persistDenied:
      "Il browser ha deciso di no. Un file di backup è la copia sempre al sicuro.",
    iosHint:
      "Su iPhone e iPad, Safari cancella i dati di un sito dopo alcune settimane senza visite. Per conservare le tue chat, aggiungi WhatsAnalyze alla schermata Home: tocca Condividi e poi «Aggiungi alla schermata Home».",
    backupTitle: "Backup",
    backupText:
      "Scarica tutte le chat salvate in un unico file. Per ripristinarle, trascina il file su questo pannello o su un riquadro di caricamento.",
    backupDownload: "Scarica il backup",
    backupRestore: "Ripristina un backup",
    backupDownloaded: "Chat nel backup: {count}",
    backupRestored: "Chat ripristinate dal backup: {count}",
    backupInvalid: "Questo file non è un backup di WhatsAnalyze.",
    forgetTitle: "Dimenticare",
    autoForget: "Dimentica le chat non aperte da 90 giorni",
    autoForgetText:
      "Verificato ogni volta che torni. Un browser non può cancellare nulla mentre il sito è chiuso.",
    forgetAll: "Dimentica tutto",
    forgetAllConfirm:
      "Dimenticare tutte le chat, le analisi e le conversazioni salvate su questo dispositivo? Non si può annullare.",
    readingsTitle: "Analisi precedenti",
    readingGeneral: "Analisi generale",
    ranLocal: "Su questo dispositivo",
    ranCloud: "Cloud",
    ranPreview: "Anteprima cloud",
  },
  // The AI examples on the landing pages (components/ai/AiExamples.vue)
  aiExamples: {
    title: "Piaci all'altra persona? Chiedilo alla tua chat.",
    text: "Chat di esempio qui sotto.",
    where:
      "L'analisi IA avviene gratis sul tuo dispositivo o con l'IA cloud, più potente (Pro).",
    pick: "Scegli una domanda",
    asks: "{name} chiede",
    sample: "Chat di esempio",
    open: "Mostra l'analisi completa",
    openCharts: "Mostra tutti i grafici",
    note: "Questa è una lettura Pro completa dell'IA cloud. Senza Pro ricevi un'anteprima gratuita, con la risposta e i primi grafici, oppure una lettura completa ma più semplice con l'IA sul tuo dispositivo.",
  },
  // The two views of the results (components/charts/Results.vue)
  resultsTabs: {
    label: "I tuoi risultati",
    statistics: "Statistiche",
    ai: "Analisi IA",
  },
  askAiCard: {
    sent: "Scegliendo una domanda la chat viene inviata all'IA (Anthropic o OpenAI), prima anonimizzata sul tuo dispositivo.",
    title: "Chiedi all'IA di questa chat",
    text: "Oltre i numeri: lascia che l'IA legga questa chat e risponda alla tua domanda. Prima viene anonimizzata sul tuo dispositivo, senza un nuovo caricamento.",
  },
  // The lens card on the analyzer results (components/charts/ResultsLenses.vue)
  resultsLenses: {
    title: "Guarda più da vicino",
    text: "Calcolato dall'ora di invio di ogni messaggio, sul tuo dispositivo.",
  },
  toolsAi: {
    autoSend: "Invio all'IA tra {n} s",
    autoSendCancel: "Annulla",
    // A reading sent to the other person in the chat (AiSendReading.vue, AiSentReading.vue)
    sendButton: "Invia a {name}",
    sendButtonAnyone: "Invia questa analisi",
    sendPreparing: "Creo il link privato…",
    sendPreviewMessage: "Il tuo messaggio WhatsApp per {name}",
    sendPreviewPage: "Cosa vede {name} aprendo il link",
    sendWhatsApp: "Invia su WhatsApp",
    sendBack: "Indietro",
    sendDone:
      "WhatsApp si sta aprendo: scegli lì la tua chat con {name} e invia.",
    shareTitle: "Passa questa analisi",
    shareTextPlain: "Invia l'analisi completa come link privato.",
    shareButton: "Condividi link",
    shareCopy: "Copia link",
    shareCopiedCard:
      "Link copiato. Incollalo in una chat e la card apparirà come anteprima.",
    shareDrawing: "Sto disegnando la tua card…",
    shareRetry: "Riprova",
    shareCardRefused:
      "Questa chat non può essere disegnata, ma il link funziona.",
    sharePrivacyCard:
      "Chiunque abbia il link vede l'immagine e la sua frase per 30 giorni. L'analisi stessa resta crittografata end-to-end.",
    sharePrivacyPlain:
      "Il link è crittografato end-to-end: solo chi ha il link completo può aprirlo.",
    shareMessage: "Cosa vede un'IA nella nostra chat:",
    sharePreviewAbout:
      "Un'IA ha letto la nostra chat: chi è chi, come parliamo e di cosa. Tocca per l'analisi completa.",
    imageKicker: "La nostra chat, secondo l'IA",
    coverDrawing: "La tua immagine sta arrivando…",
    coverReady: "La tua immagine è pronta",
    coverWhole: "Vedila intera",
    coverLocked: "La tua immagine è inclusa in Pro",
    coverShare: "Condividi",
    passOnText:
      "Inviala a {name}, che vedrà esattamente questa analisi e potrà ottenere la sua. Oppure condividi il link con chi vuoi.",
    passOnTextAnyone:
      "Inviala all'altra persona, che vedrà esattamente questa analisi e potrà ottenere la sua. Oppure condividi il link con chi vuoi.",
    passOnLink:
      "Condividi il link con chi vuoi: vedrà esattamente questa analisi.",
    coverFailed: "Non è stato possibile disegnare l'immagine.",
    coverNoMore: "Hai disegnato le immagini di oggi. Altre domani.",
    bubbleNow: "ora",
    coverDrawnBy:
      "OpenAI la disegna dai ruoli, dall'atmosfera, dagli argomenti e da un momento dell'analisi, mai da nomi o messaggi della chat.",
    imageAlt: "Un'illustrazione della chat: {vibe}",
    sendFineprint:
      "Il link è cifrato: solo chi ha il link completo può aprirlo. Contiene questa analisi, non la chat stessa.",
    sendMessageBetter:
      "Ho chiesto a un'IA come potremmo comunicare meglio, partendo dalla nostra chat di WhatsApp. Ecco cosa ha detto: {link}",
    sendMessageNone:
      "Ho fatto leggere a un'IA la nostra chat di WhatsApp. Ecco cosa ci ha visto: {link}",
    sentEyebrow: "Condiviso con te",
    sentTitle: "{name} ha condiviso un'analisi della vostra chat",
    sentTextBetter:
      "{name} ha chiesto a un'IA come potreste comunicare meglio voi due, partendo dalla vostra chat di WhatsApp. Questa è l'analisi che ha ricevuto {name}, senza modifiche.",
    sentTextNone:
      "{name} ha fatto leggere a un'IA la chat di WhatsApp tra voi due. Questa è l'analisi che ha ricevuto {name}, senza modifiche.",
    sentNote:
      "È ciò che un'IA ha letto nella chat, non qualcosa che ha scritto {name}.",
    sentCtaTitle: "Ottieni la tua analisi di questa chat",
    sentCtaText:
      "Hai la stessa chat sul tuo telefono. Esportala da WhatsApp e guarda cosa ci legge l'IA. La tua prima analisi è un'anteprima gratuita, e la chat viene anonimizzata sul tuo dispositivo prima che un'IA la veda.",
    sentCtaUpload: "Prova con la mia chat",
    sentCtaSample: "Prima guarda la chat di esempio",
    cloudAllowance: "Ti restano {remaining} analisi nel cloud su {limit} oggi",
    cloudAllowanceOut:
      "Hai usato le analisi nel cloud di oggi: domani ne avrai di nuove.",
    faq6Q: "Devo rimuovere qualcosa prima di usare l'IA nel cloud?",
    faq6A:
      "I nomi dei partecipanti alla chat, numeri di telefono, e-mail, link e numeri di conto (IBAN) vengono sostituiti automaticamente prima di qualsiasi invio. Gli altri nomi nei messaggi restano. Password, PIN e altri dati segreti scritti in una chat però non si possono riconoscere in modo affidabile. Se la tua chat ne contiene, usa l'IA sul dispositivo, oppure apri prima «Vedi esattamente cosa riceverebbe l'IA nel cloud» e controlla.",
    askTitle: "Rendila personale (facoltativo)",
    askMeLabel: "Chi di loro sei tu?",
    askLabel: "Cosa vuoi sapere?",
    ask_into: "Piaccio all'altra persona?",
    ask_arguments: "Chi ha gli argomenti più convincenti?",
    ask_worried: "C'è qualcosa di cui dovrei preoccuparmi?",
    ask_gift: "Quale sarebbe un bel regalo per l'altra persona?",
    ask_effort: "Chi si impegna di più in questa chat?",
    ask_better: "Come potremmo comunicare meglio?",
    askCustom: "Fai la tua domanda",
    askCustomPlaceholder:
      "es. Perché le nostre conversazioni si spengono sempre?",
    askNeedsMe: "Scegli prima chi sei, così l'IA sa chi sta chiedendo.",
    askAboutBoth:
      "Questa analisi parla di voi due per nome, così poi puoi inviarla a {name}.",
    askBackgroundLabel: "Cosa dovrebbe sapere l'IA?",
    askBackgroundPlaceholder:
      "es. Ci siamo lasciati a luglio, ma ci sentiamo ancora ogni giorno.",
    askBackgroundNote:
      "Ciò che la chat non mostra, come chi siete l'uno per l'altro o cosa è successo fuori dalla chat. I nomi dei partecipanti alla chat, numeri e link vengono rimossi, come nella chat.",
    progressKeepOpen:
      "Tieni aperta questa pagina: cambiando app l'IA si mette in pausa.",
    reportCoverage: "{total} messaggi, {from} – {to} · l'IA ne ha letti {read}",
    reportCoverageParts:
      "{total} messaggi, {from} – {to} · l'IA ne ha letti {read} in {parts} parti",
    progressRead: "Lettura della chat: parte {part} di {total}",
    progressWrite: "Scrittura del report…",
    localCrashed:
      "L'ultima volta questo dispositivo ha esaurito la memoria con l'IA locale e la pagina si è ricaricata. Puoi riprovare dopo aver chiuso altre app e schede, oppure usare l'IA nel cloud, che funziona su qualsiasi smartphone.",
    progressDownload:
      "Download del modello di IA (una sola volta): {done} di {total} MB",
    progressEta: "Ancora circa {time}",
    progressEtaPending: "Calcolo del tempo rimanente…",
    progressPrepare:
      "Preparazione dell'IA sul tuo dispositivo, senza altri download…",
    stage_download: "Download",
    stage_prepare: "Preparazione",
    stage_read: "Lettura",
    localDownloaded: "Già scaricato su questo dispositivo",
    dataTitle: "Scaricare {gb} GB con i dati mobili?",
    dataTextCellular:
      "Sembra che tu stia usando i dati mobili. L'IA sul dispositivo richiede un download una tantum di circa {gb} GB, che può esaurire il tuo piano dati o costare extra. Se puoi, collegati prima al Wi-Fi.",
    dataTextUnknown:
      "Non possiamo sapere se sei connesso al Wi-Fi. L'IA sul dispositivo richiede un download una tantum di circa {gb} GB: con i dati mobili può esaurire il tuo piano o costare extra.",
    dataContinue: "Scarica comunque",
    dataCancel: "Aspetta il Wi-Fi",
    seoTitle: "Analisi chat WhatsApp con IA – Analizza la chat, prova gratis",
    seoDescription:
      "Analizza la tua chat WhatsApp con l'IA: gli piaci, chi si impegna di più, cosa si ripete? Prima viene anonimizzata sul tuo dispositivo. Prova gratis, senza account.",
    ogTitle: "Analisi chat WhatsApp con IA",
    ogDescription:
      "Lascia che l'IA legga la tua chat WhatsApp e ti dica chi è chi, come interagite e di cosa parlate — in privato sul tuo dispositivo o nel cloud.",
    heroEyebrow: "Analisi chat con IA",
    heroTitle: "Analisi chat WhatsApp con IA",
    heroSubtitle:
      "Guarda come scrive ciascuno e rivivi i momenti migliori della chat.",
    heroNote:
      "IA gratuita sul tuo dispositivo · L'IA nel cloud riceve solo estratti anonimizzati",
    chooseEyebrow: "Il tuo report IA",
    askedLabel: "La tua domanda",
    askChange: "Cambia la domanda o aggiungi contesto",
    chooseTitle: "Lascia che l'IA legga la tua chat",
    chooseText:
      "Il tuo browser anonimizza la chat prima di inviare qualsiasi cosa. L'IA nel cloud funziona su qualsiasi smartphone e dà le risposte più profonde. Preferisci che nulla lasci il tuo dispositivo? Usa la modalità privata qui sotto.",
    privateTitle: "Modalità privata",
    privateDownload:
      "Funziona su questo dispositivo, circa {gb} GB da scaricare",
    privateDownloaded: "Funziona su questo dispositivo, già scaricato",
    privateUnavailable: "Funziona su questo dispositivo, non disponibile qui",
    privateEnglish:
      "L'analisi sarà in inglese: il piccolo modello sul dispositivo scrive solo in poche lingue",
    localTitle: "Oppure avviala su questo dispositivo",
    localTag: "MASSIMA PRIVACY · FUNZIONA OFFLINE",
    localPro1: "Niente lascia il tuo dispositivo, nemmeno in forma anonima",
    localPro2: "Gratis, senza account",
    localPro3: "Funziona offline una volta scaricato il modello",
    localCon1: "Un download una tantum di grandi dimensioni: circa {gb} GB",
    localCon2:
      "Serve uno smartphone o un computer recente, e potrebbe non funzionare su tutti i dispositivi",
    localCon3:
      "Modello piccolo: analisi più semplice, e una chat lunga viene letta a parti, il che richiede qualche minuto",
    localButton: "Analizza su questo dispositivo",
    localUnsupported:
      "Il tuo browser non supporta WebGPU, necessario per l'IA locale. Prova l'ultima versione di Chrome, Edge o Safari, oppure usa l'IA nel cloud.",
    localUnsupportedDevice:
      "Questo dispositivo non può eseguire l'IA sul dispositivo in questo momento. L'IA nel cloud funziona su qualsiasi smartphone.",
    cloudTitle: "IA nel cloud anonimizzata",
    cloudTag: "CONSIGLIATO · MASSIMA QUALITÀ",
    cloudTagPreview: "CONSIGLIATO · ANTEPRIMA GRATUITA",
    cloudPro1:
      "Anonimizzata prima sul tuo dispositivo: ogni persona della chat diventa «Person A», «Person B»…, e numeri di telefono, e-mail, link e IBAN vengono rimossi prima di qualsiasi invio",
    cloudPro2:
      "Un modello di IA all'avanguardia: analisi molto più profonda e precisa",
    cloudPro3: "Funziona su qualsiasi smartphone, pronto in circa 30 secondi",
    cloudPro4:
      "Legge fino a circa 10.000 messaggi in una volta: la maggior parte delle chat, per intero",
    cloudPro4Preview:
      "Gratis, senza account: il riassunto, la risposta alla tua domanda e un primo sguardo a ogni sezione",
    cloudCon1:
      "Gli estratti anonimizzati lasciano il tuo dispositivo: li elabora il nostro fornitore di IA (Anthropic o OpenAI)",
    cloudCon2: "Il report completo è incluso nell'abbonamento WhatsAnalyze",
    cloudButton: "Ottieni il mio report IA",
    cloudSubscribe: "Abbonati per il report completo",
    cloudPreviewButton: "Ottieni la mia anteprima IA gratuita",
    error_preview_used:
      "Hai già usato l'anteprima gratuita di oggi. Abbonati per il report completo o riprova domani.",
    fallbackLocal:
      "Non serve aspettare: avvia l'analisi su questo dispositivo. È gratis e nulla lascia il tuo dispositivo.",
    lockedTitle: "Con Pro",
    lockedPro1: "La lettura completa, su tutta la chat",
    lockedPro2: "Il coach, per ogni domanda dopo",
    lockedPro3: "Aiuto per rispondere: cosa scrivere",
    lockedPro4: "L'immagine da condividere della tua lettura",
    lockedPro5: "Rileggila più avanti, man mano che la chat continua",
    previewPartial:
      "L'anteprima legge una parte di questa chat. La lettura completa la legge tutta.",
    previewPartialLong:
      "L'anteprima legge una parte di questa chat. La lettura completa ne legge quattro volte tanto.",
    lockedButton: "Sblocca il report completo",
    cloudConsent:
      "I nomi dei partecipanti alla chat, numeri di telefono, e-mail e link vengono sostituiti prima dell'invio. Gli altri nomi nei messaggi restano. Non conserviamo la tua chat e il fornitore non la usa per l'addestramento.",
    cloudConsentKnown:
      "Viene inviato anche ciò che hanno trovato le letture precedenti di questa chat, anonimizzato allo stesso modo. Puoi rimuovere ogni elemento in «Le tue chat».",
    builtOn:
      "Si basa su 1 risultato di letture precedenti | Si basa su {n} risultati di letture precedenti",
    coachSentKnown: "Risultati di letture precedenti, inviati insieme:",
    previewToggle: "Vedi esattamente cosa riceverebbe l'IA nel cloud",
    previewText:
      "Questo è tutto ciò che viene inviato. I nomi reali vengono rimessi sul tuo dispositivo quando arriva la risposta.",
    progressLocal: "L'IA sta leggendo la tua chat sul tuo dispositivo…",
    progressCloud:
      "L'IA sta leggendo la tua chat… ci vogliono circa 20 secondi.",
    error_local:
      "L'IA locale non è riuscita ad avviarsi. Riprova, oppure usa l'IA nel cloud.",
    error_local_unsupported:
      "Questo browser non può ancora eseguire l'IA locale. Prova l'ultima versione di Chrome o Edge, oppure usa l'IA nel cloud.",
    error_local_memory:
      "L'IA locale ha esaurito la memoria. Chiudi le altre schede e riprova, oppure usa l'IA nel cloud.",
    error_cloud:
      "L'IA nel cloud al momento non è disponibile. Riprova tra un minuto.",
    error_not_subscribed:
      "Non è stato possibile verificare il tuo abbonamento. Accedi di nuovo dalla pagina dell'abbonamento.",
    error_daily_limit:
      "Hai raggiunto il limite giornaliero di analisi nel cloud. Riprova domani.",
    error_local_invalid:
      "L'IA locale si è confusa con questa chat. Riprova, oppure usa l'IA nel cloud per risultati migliori.",
    error_no_messages:
      "Non abbiamo trovato messaggi di testo da analizzare in questa chat.",
    error_local_gpu:
      "Il driver grafico non è riuscito ad avviare l'IA locale. Riavviare il browser spesso aiuta, oppure usa l'IA nel cloud.",
    error_local_network:
      "La connessione si è interrotta durante il download del modello di IA. Controlla la connessione e riprova: il download riprende da dove si era fermato. Oppure usa l'IA nel cloud.",
    error_local_storage:
      "Su questo dispositivo non c'è abbastanza spazio libero per il modello di IA. Libera spazio e riprova, oppure usa l'IA nel cloud.",
    error_preview_cap:
      "Le anteprime gratuite nel cloud di oggi sono esaurite. Abbonati per il report completo o riprova domani.",
    localUnsupportedGpu:
      "Il driver grafico non è riuscito ad avviare l'IA locale. Riavviare il browser può aiutare; l'IA nel cloud funziona subito.",
    localUnsupportedStorage:
      "L'IA locale richiede circa {gb} GB di spazio libero, che al momento questo dispositivo non ha. Libera spazio oppure usa l'IA nel cloud.",
    fallbackSends:
      "L'IA locale non ha inviato nulla della tua chat. Se tocchi questo pulsante, alcuni messaggi della tua chat lasciano il dispositivo e vanno alla nostra IA nel cloud (Anthropic o OpenAI).",
    localRetry: "Riprova su questo dispositivo",
    computerText:
      "Preferisci che resti privata? Prova su un portatile o un computer. Dovrai aprire lì WhatsAnalyze e caricare di nuovo la chat. Servono una versione recente di Chrome, Edge o Safari, circa 1,5 GB liberi e un buon chip grafico, quindi non funziona su tutti i computer.",
    computerLink: "Invia il link al mio computer",
    fallbackPreview: "Prova invece l'anteprima gratuita nel cloud",
    fallbackCloud: "Analizza invece nel cloud",
    dataUseCloud: "Usa invece l'IA nel cloud",
    progressRetry:
      "La connessione si è interrotta. Il download riprende da dove si era fermato…",
    reportCloud: "ANALIZZATO DALL'IA NEL CLOUD",
    reportLocal: "ANALIZZATO SUL TUO DISPOSITIVO",
    reportTitle: "Cosa vede l'IA nella tua chat",
    peopleTitle: "Chi è chi",
    dynamicsTitle: "Come interagite",
    topicsTitle: "Di cosa parlate",
    highlightsTitle: "Momenti memorabili",
    reportDisclaimer:
      "L'IA vede schemi in ciò che avete scritto, non in ciò che è successo offline. Tocca una citazione per verificarla tu stesso.",
    whyTitle: "Perché lo pensiamo",
    nextStepsTitle: "Cosa farne",
    stepTry: "Prova",
    stepAsk: "Chiedi al coach",
    stepWatch: "Tieni d'occhio",
    remindButton: "Ricordamelo tra 4 settimane",
    remindDone: "Fatto. I promemoria arriveranno presto.",
    badgeStarts: "Chi inizia",
    badgeReply: "Risposta tipica",
    pace_week: "Messaggi a settimana",
    pace_month: "Messaggi al mese",
    pace_quarter: "Messaggi a trimestre",
    badgeEarlier: "Prima",
    badgeRecent: "Ultimi 3 mesi",
    lockedQuotes: "1 messaggio citato | {n} messaggi citati",
    lockedMoments: "1 altro momento | altri {n} momenti",
    lockedWhy: "Perché: {n} punti",
    lockedSteps: "1 da provare · 1 da chiedere al coach · 1 da tenere d'occhio",
    ratingQuestion: "Ti è sembrato vero?",
    ratingUp: "Sì, mi è sembrato vero",
    ratingDown: "No, non mi è sembrato",
    ratingThanks: "Grazie per avercelo detto.",
    ratingReason_generic: "Troppo generico",
    ratingReason_wrong: "Sbagliato",
    ratingReason_nothing_new: "Niente di nuovo",
    ratingReason_too_short: "Troppo breve",
    tryCloud: "Confronta con l'IA nel cloud",
    // The reading's charts
    storyTitle: "La vostra storia finora",
    storyTap: "tocca un momento",
    moodTitle: "Come è andata, mese per mese",
    moodSub: "contato da ciò che avete scritto",
    moodLaughs: "risate",
    moodWarm: "parole affettuose",
    moodSorrys: "scuse",
    changedTitle: "Cosa è cambiato di recente",
    changedSub: "gli ultimi 3 mesi rispetto a prima",
    changedSame: "uguale,",
    changedReply: "Risposta tipica di {name}",
    changedLaughs: "Risate al mese",
    changedStarts: "Chat iniziate da {name}",
    scoreTitle: "Voi due",
    scoreSub: "compatibilità, da come vi scrivete",
    scoreLabel: "Compatibilità: {n} su 100",
    scoreWarmth: "Calore",
    scoreWarmthWhy: "Parole affettuose o risate nel {n}% dei vostri messaggi",
    scoreRepair: "Riconciliazione",
    scoreRepairWhy:
      "{n} scuse su {total} seguite da una parola affettuosa o da una risata entro un giorno",
    scoreBalance: "Equilibrio",
    scalesTitle: "Stili di scrittura",
    scalesSub: "da come vi scrivete",
    scale_direct_from: "Lo dice chiaro",
    scale_direct_to: "Lo fa capire",
    scale_reply_from: "Risponde subito",
    scale_reply_to: "Risponde tardi",
    scale_planner_from: "Pianifica",
    scale_planner_to: "Improvvisa",
    scale_emoji_from: "Tante emoji",
    scale_emoji_to: "Solo testo",
    balanceTitle: "Chi porta cosa",
    balance_starts: "Inizia le chat",
    balance_messages: "Messaggi",
    balance_questions: "Fa domande",
    balance_sorry: "Chiede scusa",
    balance_laughs: "Ride",
    balanceNote: "Ultimi 3 mesi; il segno nero è il periodo prima.",
    balanceWhole: "Tutta la chat, troppo pochi di recente: {rows}.",
    attachment_secure: "Sicuro",
    attachment_anxious: "Ansioso",
    attachment_avoidant: "Evitante",
    anotherTitle: "Prova un’altra chat",
    anotherText:
      "Migliori amici, famiglia, il gruppo che non dorme mai: ogni chat ha la sua storia.",
    anotherButton: "Scegli un’altra chat",
    coachTitle: "Chiedi alla tua chat",
    coachText:
      "Chiedi qualsiasi cosa su questa chat e guarda i messaggi su cui si basa ogni risposta. Oppure incolla un messaggio che stai per inviare e ottieni una versione più calma e chiara.",
    coachSuggestions: "Prova a chiedere:",
    coachRead: "Letti {messages} messaggi da {conversations} conversazioni",
    coachSeeSent: "vedi cosa è stato inviato",
    coachSentNote:
      "La tua domanda e questi estratti sono stati inviati a OpenAI per rispondere. Prima i nomi dei partecipanti alla chat sono stati sostituiti sul tuo dispositivo. Gli altri nomi restano, e la sostituzione può non cogliere soprannomi o nomi scritti in altro modo.",
    coachSentQuestion: "La tua domanda, così come è stata inviata:",
    coachSentExcerpts: "Estratti scelti per questa domanda:",
    coachSentSample: "Il campione inviato con ogni domanda:",
    coachCite: "Apri il messaggio di {name}, {date}",
    coachChatTitle: "Nella chat",
    coachClose: "Chiudi",
    coachNudgeTitle: "Era la tua ultima domanda gratuita di oggi",
    coachNudgeText:
      "Continua a chiedere con Pro: più domande e analisi ogni giorno, ognuna legge una parte più grande della tua chat.",
    coachNudgeButton: "Continua a chiedere con Pro",
    suggest_none_1: "Di cosa parliamo di più?",
    suggest_none_2: "Qual è stato il nostro momento più divertente?",
    suggest_none_3: "Com'è cambiata la nostra chat nel tempo?",
    suggest_into_1: "Quando l'altra persona è sembrata più interessata a me?",
    suggest_into_2: "Le sue risposte sono cambiate ultimamente?",
    suggest_into_3: "Cosa fa quando non mi faccio sentire?",
    suggest_arguments_1: "Come iniziano di solito le nostre discussioni?",
    suggest_arguments_2: "Come facciamo pace dopo un litigio?",
    suggest_arguments_3: "Su cosa era la nostra ultima discussione?",
    suggest_worried_1: "Cosa è cambiato nelle ultime settimane?",
    suggest_worried_2: "C'è uno schema di cui dovremmo parlare?",
    suggest_worried_3: "Di cosa sembra avere bisogno da me l'altra persona?",
    suggest_gift_1: "Cosa ha detto di amare o desiderare?",
    suggest_gift_2: "Quali luoghi o progetti l'hanno entusiasmata?",
    suggest_gift_3: "Quali piccole cose la rendono felice?",
    suggest_effort_1: "Chi propone piani più spesso?",
    suggest_effort_2: "Chi fa più domande all'altro?",
    suggest_effort_3:
      "Uno di noi a un certo punto ha iniziato a impegnarsi meno?",
    suggest_better_1: "Dove ci fraintendiamo?",
    suggest_better_2: "Cosa facciamo bene quando parliamo?",
    suggest_better_3: "Cosa potrei dire in modo diverso la prossima volta?",
    suggest_topic: "Cosa ci siamo detti su «{topic}»?",
    coach_ask: "Fai una domanda",
    coach_reply: "Aiutami a rispondere",
    coachPlaceholder_ask: "es. Perché le nostre discussioni degenerano sempre?",
    coachPlaceholder_reply: "Incolla il messaggio che vuoi inviare…",
    coach_play: "Prova una conversazione",
    coachPlaceholder_play:
      "es. Domani voglio dire che non mi sento una priorità.",
    coachPlayIntro:
      "Scrivi cosa hai intenzione di dire. L'IA guarda come l'altra persona ha reagito a cose simili in questa chat e ti dice cosa aspettarti. Non può saperlo con certezza.",
    coachPlayGateTitle: "Prova una conversazione prima di affrontarla",
    coachPlayGateText:
      "Scrivi cosa hai intenzione di dire: la nostra IA più potente ti dice come potrebbe reagire l'altra persona, in base a come ha reagito finora in questa chat, e come dirlo perché venga accolto meglio. Incluso in Ultra.",
    coachNotePlay:
      "Usa il nostro modello di IA più potente, qualche volta al giorno.",
    coachNotePlayLeft:
      "Usa il nostro modello di IA più potente. Ancora disponibili oggi: {n}.",
    error_play_daily_limit:
      "Per oggi hai usato tutte le prove di conversazione. Domani ne avrai altre; intanto puoi continuare a fare domande.",
    error_play_cap:
      "Le prove di conversazione di oggi sono esaurite per tutti. Riprova domani.",
    coachSend: "Invia",
    coachThinking: "Sto pensando alla vostra chat…",
    coachNoteLocal:
      "Funziona sul tuo dispositivo e ricorda gli ultimi messaggi.",
    coachNoteCloud: "Ogni messaggio usa una delle tue analisi cloud di oggi.",
    coachNoteFree:
      "Anteprima gratuita: qualche risposta cloud al giorno. Con Pro ne hai di più.",
    coachNoteFreeLeft:
      "Oggi ti restano {n} risposte cloud gratuite. Con Pro ne hai di più.",
    sampleButton: "Mostra l'analisi dell'IA",
    sampleNote:
      "Chat di esempio: le sue analisi IA sono state fatte in anticipo, quindi è gratis e la tua anteprima gratuita resta per la tua chat.",
    sampleCustom:
      "Una tua domanda richiede la tua chat. Con l'esempio, scegli una delle domande qui sopra.",
    progressSample: "L'IA sta leggendo la chat di esempio…",
    sampleReport:
      "Questa è l'analisi completa della chat di esempio, preparata in anticipo.",
    sampleOwnChat: "Prova con la tua chat",
    sampleYoursTitle: "Tocca a te: cosa racconterebbe la tua chat?",
    sampleYoursText:
      "Esporta la tua chat da WhatsApp in pochi tocchi e scegli il file. La tua prima analisi è un'anteprima gratuita, pronta in circa 20 secondi, e la chat viene anonimizzata sul tuo dispositivo prima che un'IA la veda.",
    sampleYoursButton: "Scegli il file della mia chat",
    sampleYoursGuide: "Non l'hai ancora esportata? Ecco come",
    sampleNoteLocal:
      "Chat di esempio: le analisi della modalità privata sono state fatte in anticipo con il suo modello, quindi non c'è niente da scaricare per provarla.",
    privateSample: "Esempio pronto, nessun download",
    sampleReportLocal:
      "Ecco cosa ha scritto il modello della modalità privata ({model}) sulla chat di esempio, preparato in anticipo e non modificato. Con la tua chat si scarica una volta (circa {gb} GB) e legge la chat sul tuo dispositivo.",
    compareLocal: "Confronta con la modalità privata",
    coachSampleIntro: "Provane una:",
    coachSampleDraft: "Bozza di {name}",
    coachNoteSample:
      "Chat di esempio: queste risposte sono state preparate in anticipo. Con la tua chat puoi chiedere qualsiasi cosa.",
    error_coach_free_used:
      "Hai usato le risposte gratuite di oggi. Torna domani, o passa a Pro per averne di più ogni giorno.",
    error_coach_local_unchanged:
      "Su questo dispositivo l’IA non è riuscita a riscrivere la bozza. Prova a spiegare meglio cosa vuoi dire, o usa il coach nel cloud.",
    coachSupportTitle: "Sembra una cosa seria. Non devi affrontarla da solo/a.",
    coachSupportText:
      "Se tu o qualcun altro siete in pericolo, chiama subito il numero di emergenza locale (112). Per un supporto gratuito e riservato, trova una linea d'ascolto nel tuo paese su findahelpline.com (in Italia: Telefono Amico 02 2327 2327).",
    coachWhoAmI: "Chi sei tu in questa chat?",
    coachReplyTo: "A quali messaggi stai rispondendo?",
    coachPickHint: "Tocca il messaggio a cui rispondi.",
    coachYouAre: "Tu sei",
    coachYouArePick: "prima scegli un messaggio",
    coachNotInChat: "Non sono in questa chat",
    coachYou: "tu",
    coachOlder: "Mostra messaggi precedenti",
    coachPartOf: "Faccio parte di questa chat",
    coachGateHint:
      "È pensato per le chat a cui partecipi tu. Se l'IA sa chi sei, risponde dal tuo punto di vista.",
    coachSupportTitle_minor: "Qui serve un adulto di fiducia, non un'IA.",
    coachSupportText_minor:
      "Se qualcuno con meno di 18 anni riceve messaggi romantici o sessuali da un adulto, o gli viene chiesto di mantenere il segreto, mandare foto o incontrarsi, non è mai colpa sua. Conserva i messaggi, parlane con un adulto di fiducia e chiama Telefono Azzurro (19696, gratuito). Se qualcuno è in pericolo adesso, chiama il 112.",
    fullAnalyzer: "Vedi tutte le statistiche e i grafici →",
    howEyebrow: "Come funziona",
    howTitle: "Analisi con IA senza consegnare la tua chat",
    howText:
      "La tua chat viene letta nel tuo browser. Un'IA vede sempre e solo un breve riassunto anonimizzato.",
    how1Title: "Anonimizzata sul tuo dispositivo",
    how1Text:
      "Prima che un'IA veda la tua chat, i nomi dei partecipanti alla chat diventano «Person A», «Person B», e numeri di telefono, e-mail e link vengono rimossi. I nomi reali ricompaiono solo sul tuo schermo.",
    how2Title: "Scegli tu l'IA",
    how2Text:
      "Esegui un modello aperto compatto interamente nel browser, oppure un modello cloud di punta per l'analisi più acuta.",
    how3Title: "Per qualsiasi chat",
    how3Text:
      "Coppie, migliori amici, gruppi di famiglia o chat di lavoro: l'IA descrive ruoli, dinamiche, argomenti e momenti salienti nella tua lingua.",
    stepsEyebrow: "Passo dopo passo",
    stepsTitle: "Come esportare la tua chat WhatsApp",
    step1Title: "Apri la chat",
    step1Text: "In WhatsApp, apri la chat o il gruppo e tocca il nome in alto.",
    step2Title: "Esporta senza media",
    step2Text:
      "Scorri verso il basso, tocca «Esporta chat» e scegli «Senza media».",
    step3Title: "Caricala qui",
    step3Text:
      "Salva il file e trascinalo nel riquadro qui sopra. Viene letto nel tuo browser.",
    guideLink: "Guida dettagliata all'esportazione per iPhone e Android",
    faqTitle: "Domande frequenti",
    faq1Q: "Posso analizzare una chat con l’IA gratuitamente?",
    faq1A:
      "Sì. L'IA nel cloud ti offre un'anteprima gratuita senza account: il riassunto, la risposta alla tua domanda e un primo sguardo a ogni sezione. Il report completo nel cloud è incluso nell'abbonamento WhatsAnalyze. La modalità sul dispositivo è completamente gratuita e senza account: un piccolo modello di IA viene scaricato una volta nel browser e analizza la chat in locale, sui dispositivi in grado di eseguirlo.",
    faq2Q: "La mia chat viene caricata quando uso l'IA?",
    faq2A:
      "Con l'IA sul dispositivo non viene caricato nulla. Con l'IA nel cloud vengono inviati solo estratti anonimizzati: il browser sostituisce prima i nomi dei partecipanti alla chat con dei segnaposto e rimuove numeri, e-mail e link, e puoi vedere esattamente cosa viene inviato prima di iniziare. Non lo conserviamo e il nostro fornitore di IA non lo usa per l'addestramento.",
    faq3Q: "Quali modelli di IA usate?",
    faq3A:
      "Sul dispositivo: un piccolo modello aperto che gira nel browser tramite WebGPU — Qwen 3.5 (2B) sui computer, Llama 3.2 (1B) sugli smartphone. Nel cloud: un modello recente di Anthropic (Claude) o OpenAI (GPT), quello che dà i risultati migliori in quel momento.",
    faq4Q: "Cosa mi dice l'IA sulla mia chat?",
    faq4A:
      "Un riassunto e l'atmosfera generale, il ruolo e lo stile di scrittura di ciascuno, come interagite (chi inizia, equilibrio, calore), gli argomenti ricorrenti e alcuni momenti memorabili.",
    faq5Q: "Perché l'IA locale non funziona sul mio telefono?",
    faq5A:
      "Richiede WebGPU e circa 1 GB di memoria libera per il modello di IA. Gli iPhone recenti (iOS 26 o successivo) e la maggior parte degli Android recenti con Chrome ce la fanno, i dispositivi più vecchi no; chiudere altre app aiuta. L'IA nel cloud funziona ovunque.",
    faq7Q: "Posso analizzare una chat WhatsApp con ChatGPT?",
    faq7A:
      "Puoi incollare o caricare una chat esportata in ChatGPT o in un altro chatbot, ma la riceve così com'è: con nomi veri, numeri di telefono e tutto il resto. WhatsAnalyze è fatto proprio per questo. Il browser sostituisce i nomi dei partecipanti alla chat, numeri, e-mail e link prima che un'IA veda la chat, l'IA nel cloud legge fino a circa 10.000 messaggi in una volta e la risposta arriva come un report sull'atmosfera, il ruolo di ciascuno, come interagite e cosa si ripete. Oppure tieni tutto sul dispositivo con l'IA locale.",
    faq8Q: "Come funziona l'analisi delle chat con l'IA?",
    faq8A:
      "Esporta la chat in WhatsApp («Senza media» basta) e trascina qui il file .zip o .txt. Il browser lo legge e lo anonimizza. Scegli una domanda, per esempio se gli piaci o chi si impegna di più, e dove gira l'IA: anonimizzata nel cloud, pronta in circa 30 secondi, oppure sul tuo dispositivo. L'IA legge poi la chat e scrive un report: un riassunto, l'atmosfera, il ruolo di ciascuno, come interagite, gli argomenti ricorrenti e la risposta alla tua domanda.",
    ctaTitle: "Pronto a vedere la tua chat con gli occhi dell'IA?",
    ctaButton: "Carica la tua chat",
    ctaNote: "Privata per progettazione · Scegli tu dove gira l'IA",
    ask_newyear: "Crea buoni propositi per la vostra relazione",
    prompt_newyear:
      "Quali buoni propositi servono alla nostra chat? Guarda: rispondiamo quando l'altro cerca contatto, come accogliamo le buone notizie, chi inizia, piani mai fatti, attriti ricorrenti, grazie e sostegno, momenti migliori, obiettivi citati. Propositi per ciascuno di noi e insieme.",
    suggest_newyear_1:
      "Cosa avevamo in programma quest'anno e non abbiamo mai fatto?",
    suggest_newyear_2: "Quando ci siamo sentiti più vicini quest'anno?",
    suggest_newyear_3: "Cosa dovremmo lasciarci alle spalle quest'anno?",
    sampleSeasonal:
      "Questa domanda richiede la tua chat: le analisi dell'esempio sono state preparate per le altre domande.",
    proOnlyTag: "SOLO CON PRO · LETTURA COMPLETA",
    proOnlyNote:
      "La lettura di Capodanno fa parte di Pro. Per questa domanda non c'è un'anteprima gratuita.",
    proOnlyButton: "Sblocca con Pro",
    resolutionsTogether: "Insieme",
    error_pro_only: "Questa domanda fa parte di Pro.",
  },
  toolsInactivity: {
    breadcrumbHome: "WhatsAnalyze",
    breadcrumbTools: "Strumenti",
    breadcrumbCurrent: "Tracker di inattività",
    seoTitle:
      "Chi ha scritto per ultimo? Tracker di inattività WhatsApp – WhatsAnalyze",
    seoDescription:
      "Verificatore gratuito di inattività WhatsApp. Scopri chi ha inviato l'ultimo messaggio, calcola la durata del silenzio e misura i tempi di risposta nel browser in totale privacy.",
    ogTitle: "Chi ha scritto per ultimo? Tracker di inattività WhatsApp",
    ogDescription:
      "Scopri chi ha inviato l'ultimo messaggio WhatsApp e da quanto tempo la conversazione è ferma senza caricare dati.",
    heroEyebrow: "Strumento WhatsApp gratuito",
    heroTitle: "Chi ha scritto per ultimo? Tracker di inattività e pause",
    heroSubtitle:
      "Scopri chi ha inviato l'ultimo messaggio, calcola il tempo trascorso, misura le risposte e trova le pause storiche.",
    heroNote: "Gratis · Senza account",
    reportEyebrow: "Risultati in tempo reale",
    reportTitle: "Report sull'inattività della conversazione",
    reportText:
      "Calcolato direttamente dai timestamp nella memoria locale del tuo browser.",
    status_active: "Conversazione attiva",
    status_dormant: "In pausa da qualche giorno",
    status_inactive: "In rallentamento / Risposte lente",
    status_ghosted: "Inattività prolungata / Nessuna risposta",
    statusBadge_active: "Attivo",
    statusBadge_dormant: "Calmo",
    statusBadge_inactive: "Inattivo",
    statusBadge_ghosted: "Congelato",
    lastMessageSentBy: "ULTIMO MESSAGGIO INVIATO DA",
    metricLongestSilence: "PAUSA PIÙ LUNGA",
    metricRevivedBy: "Riaperto da {name}",
    metricTopInitiator: "INIZIATORE PRINCIPALE",
    metricStartedConversations: "Ha iniziato il {pct}% delle conversazioni",
    metricFastestReply: "RISPOSTA PIÙ RAPIDA",
    metricTotalMessages: "MESSAGGI TOTALI",
    metricOverDays: "In {days} giorni",
    participantsTitle:
      "Dettaglio attività e tempi di risposta per partecipante",
    participantsCount: "{count} PARTECIPANTI",
    colParticipant: "Partecipante",
    colMessages: "Messaggi",
    colShare: "Percentuale",
    colAverageReply: "Risposta media",
    colLastActive: "Ultima attività",
    colLastMessage: "Ultimo messaggio",
    gapsTitle: "Pause più lunghe nella conversazione",
    gapsBadge: "MAGGIORI PERIODI DI SILENZIO",
    ofSilence: "di silenzio",
    silenceBrokenBy: "Silenzio interrotto da {name}:",
    hookEyebrow: "Oltre la semplice inattività",
    hookTitle: "Stai vedendo solo l'1% dei dati della tua chat",
    hookText:
      "WhatsAnalyze trasforma l'intera conversazione in grafici interattivi, tempi di risposta e una storia Wrapped annuale. 100% privato nel tuo browser.",
    hookButton: "Avvia l'analizzatore completo di WhatsApp →",
    hookNote: "Passaggio immediato · Nessun nuovo caricamento · Gratuito",
    methodologyEyebrow: "Metodologia e precisione",
    methodologyTitle: "Come vengono misurati inattività e turni di risposta",
    methodologyText:
      "A differenza del semplice stato online di WhatsApp, i file esportati offrono uno storico preciso al minuto.",
    methodCard1Title: "Calcolo preciso del silenzio",
    methodCard1Text:
      "Il tempo trascorso viene calcolato dall'ultimo messaggio registrato, distinguendo scambi continui da pause durature.",
    methodCard2Title: "Tempi di risposta effettivi",
    methodCard2Text:
      "La velocità media misura solo le risposte dirette tra partecipanti, escludendo le naturali pause notturne.",
    methodCard3Title: "Pause superiori a 6 ore",
    methodCard3Text:
      "I silenzi oltre le 6 ore vengono considerati interruzioni per individuare chi riprende regolarmente il dialogo.",
    stepsEyebrow: "Guida passo dopo passo",
    stepsTitle: "Come esportare la tua chat di WhatsApp",
    step1Title: "Apri la chat in WhatsApp",
    step1Text:
      "Apri qualsiasi chat singola o di gruppo su iOS o Android e tocca il nome del contatto in alto.",
    step2Title: "Esporta la chat senza media",
    step2Text:
      "Scorri fino in fondo, scegli 'Esporta chat' e seleziona 'Senza file multimediali' per un'analisi rapida.",
    step3Title: "Rilascia il file nel tracker",
    step3Text:
      "Trascina il file .txt o .zip generato nel riquadro in alto per visualizzare subito le metriche.",
    guideLink: "Guida dettagliata all'esportazione di WhatsApp",
    faqTitle: "Domande frequenti",
    faq1Q: "Posso vedere chi ha scritto l'ultimo messaggio in un gruppo?",
    faq1A:
      "Sì. Lo strumento elenca tutti i partecipanti con la data e l'ora del loro ultimo messaggio, mostrando chi ha smesso di rispondere prima.",
    faq2Q: "I miei dati di chat vengono salvati da qualche parte?",
    faq2A:
      "No. Tutte le elaborazioni avvengono nella memoria locale del tuo browser. Nessun dato lascia mai il tuo dispositivo.",
    faq3Q: "Cosa definisce una pausa o interruzione della chat?",
    faq3A:
      "Viene considerata pausa quando trascorrono più di 6 ore tra due messaggi consecutivi.",
    faq4Q: "Funziona sia con le esportazioni iPhone sia Android?",
    faq4A:
      "Sì. Il parser supporta tutti i formati di data di WhatsApp su iOS, Android e Web.",
    ctaTitle: "Pronto a verificare l'inattività della tua chat?",
    ctaButton: "Controlla la chat adesso",
    ctaNote:
      "100% privato · Nessun caricamento su server · Nessuna registrazione",
    disclaimer:
      "WhatsAnalyze è un progetto open source indipendente e non è affiliato, approvato o sponsorizzato da WhatsApp o Meta.",
    hookCard1Title: "Distribuzione attività nelle 24h",
    hookCard1Text:
      "Scopri quando scrivete di più: dal caffè mattutino alle conversazioni a notte fonda.",
    hookCard2Title: "Nuvole di emoji e parole",
    hookCard2Text:
      "Individua quali emoji e frasi ricorrenti definiscono la dinamica della conversazione.",
    hookCard3Title: "Dinamica delle risposte",
    hookCard3Text:
      "Dettaglio su chi avvia gli argomenti, invia doppi messaggi e risponde più rapidamente.",
    hookCard4Title: "Storia WhatsApp Wrapped",
    hookCard4Text:
      "Trasforma la tua chat in una retrospettiva interattiva in stile storia da condividere.",
  },
  situationNewYear: {
    navLabel: "Buoni propositi",
    seoTitle: "Buoni propositi per il {year} dalla vostra chat | WhatsAnalyze",
    seoDescription:
      "Lascia che l'IA legga la tua chat di WhatsApp ed elenchi i buoni propositi per ciascuno di voi e per voi due insieme: obiettivi personali e obiettivi per la vostra relazione. Con Pro, anonimizzato per l'IA.",
    ogTitle: "Crea buoni propositi per la vostra relazione",
    ogDescription:
      "Sette domande dalla ricerca sulle relazioni, con risposte dalla vostra chat e un elenco di propositi per ciascuno di voi e per voi due insieme.",
    heroTitle: "Crea buoni propositi per la vostra relazione",
    heroSubtitle:
      "L'IA legge la vostra chat cercando sette cose che fanno stare bene una relazione o un'amicizia, poi elenca propositi per ciascuno di voi e per voi due insieme: obiettivi personali da ciò di cui parlate e obiettivi per come vi trattate.",
    heroNote:
      "Con Pro · Su entrambi, così puoi inviarlo · L'IA riceve solo estratti anonimizzati",
    continueButton: "Trova i nostri propositi",
    exportGuide: "Come si esporta una chat di WhatsApp?",
    checksEyebrow: "Cosa controlla l'IA",
    checksTitle: "Sette domande, con le risposte della vostra chat",
    checksText:
      "Ognuna viene dalla ricerca sulle relazioni o da un classico bilancio di fine anno, e ognuna è qualcosa che una chat mostra davvero. L'IA la cerca, poi ti lascia una domanda su cui riflettere.",
    asksYou: "Poi ti chiede",
    check1Title: "Chi cerca l'altro trova risposta?",
    check1Text:
      "Quando uno di voi condivide qualcosa o cerca attenzione, l'altro risponde? Le coppie che accolgono questi piccoli segnali restano insieme molto più spesso (Gottman).",
    check1Ask: "Quali suoi messaggi ho lasciato cadere quest'anno?",
    check2Title: "Come vengono accolte le belle notizie?",
    check2Text:
      "Accogliere le belle notizie dell'altro con vero interesse crea vicinanza, al di là del sostegno nei momenti difficili (Gable e Reis).",
    check2Ask: "Quando mi ha raccontato qualcosa di bello, ho chiesto di più?",
    check3Title: "Chi inizia?",
    check3Text:
      "Chi apre le conversazioni e se questo equilibrio è cambiato nel corso dell'anno.",
    check3Ask: "Dovrei prendere io l'iniziativa più spesso?",
    check4Title: "Piani mai realizzati",
    check4Text:
      "«Dovremmo proprio…»: i viaggi, le chiamate e gli incontri di cui avete parlato e che non avete mai fatto.",
    check4Ask: "Quali di questi vogliamo fare davvero l'anno prossimo?",
    check5Title: "Ciò che torna sempre",
    check5Text:
      "Un argomento che crea attriti ancora e ancora merita un proposito tutto suo.",
    check5Ask: "Cosa faremmo di diverso la prossima volta che salta fuori?",
    check6Title: "Grazie e sostegno",
    check6Text:
      "Quanto spesso vi ringraziate e vi fate complimenti, e chi c'era nei momenti difficili.",
    check6Ask:
      "Di cosa voglio ringraziare l'altra persona prima che finisca l'anno?",
    check7Title: "I momenti migliori",
    check7Text:
      "Quando avete riso di più e vi siete sentiti più vicini: ciò che funziona merita di essere ripetuto.",
    check7Ask: "Come facciamo ad avere più momenti così l'anno prossimo?",
    exampleEyebrow: "Esempio",
    exampleTitle: "Com'è un'analisi",
    exampleText:
      "Una chat inventata nel layout reale: propositi per ciascuno di voi e per voi due insieme, ognuno da qualcosa che la chat mostra.",
    exampleAnswer:
      "La vostra chat è calda e piena di battute, ma i piani continuano a slittare. Quattro propositi per il prossimo anno: da quale iniziate?",
    exampleVibe: "Tante risate, troppi piani rimandati",
    exampleSummary:
      "Due persone che si vogliono chiaramente bene, rispondono in fretta e scherzano molto, e che hanno parlato sei volte dello stesso weekend fuori senza mai prenotarlo.",
    exampleResolution1Title: "Iscriversi alla mezza maratona",
    exampleResolution1Text:
      "Mia ne ha parlato ad aprile, maggio e settembre. Le iscrizioni aprono a gennaio.",
    exampleResolution2Title: "Scrivere per primo una sera a settimana",
    exampleResolution2Text:
      "In autunno è stata soprattutto Mia ad aprire le conversazioni. Una sera a settimana inizia Sam.",
    exampleResolution3Title: "Prenotare il weekend al lago",
    exampleResolution3Text:
      "È saltato fuori sei volte tra marzo e ottobre. Scegliete una data a gennaio.",
    exampleBadge: "Esempio inventato",
    faqTitle: "Domande sul check di Capodanno",
    faq1Q: "Come trova l'IA i buoni propositi in una chat?",
    faq1A:
      "Legge la vostra chat secondo i sette punti sopra ed elenca propositi per ciascuno di voi e per voi due insieme: obiettivi personali che citate nella chat e obiettivi per come vi trattate. Ognuno viene da qualcosa che la chat mostra. Se la chat non mostra abbastanza, lo dice invece di tirare a indovinare.",
    faq2Q: "Posso inviare il risultato all'altra persona?",
    faq2A:
      "Sì, in una chat tra due persone. L'analisi parla di entrambi per nome invece di rivolgersi a una sola parte, così puoi inviarla all'altra persona su WhatsApp.",
    faq3Q: "Funziona anche con amici e famiglia?",
    faq3A:
      "Sì. Le sette domande valgono per qualsiasi chat: partner, migliore amico, un genitore o un fratello, e anche le chat di gruppo.",
    faq4Q: "La mia chat viene caricata?",
    faq4A:
      "La tua chat resta sul tuo dispositivo. Per la lettura, all'IA nel cloud vanno solo estratti anonimizzati (nomi dei partecipanti sostituiti; numeri di telefono, email, link e IBAN rimossi) e il nostro fornitore di IA non li usa per l'addestramento.",
    faq5Q: "È gratis?",
    faq5A:
      "No: la lettura di Capodanno fa parte di Pro ({price}/mese) e di Ultra. Le statistiche della chat restano gratuite, come l'anteprima gratuita per le altre domande all'IA.",
    ctaTitle: "Inizia l'anno nuovo guardando indietro, insieme",
    ctaButton: "Trova i nostri propositi",
    ctaNote: "Con Pro · Su entrambi · Anonimizzato per l'IA",
    exampleResolution4Title: "Fare una domanda in più",
    exampleResolution4Text:
      "Le belle notizie spesso ricevevano solo un veloce «bello!». Una domanda in più le trasforma in una conversazione.",
    privacy2Title: "Le statistiche restano qui",
    privacy2Text:
      "Grafici e numeri vengono calcolati nel tuo browser. Niente di ciò che leggono lascia il tuo dispositivo.",
    privacy3Title: "Anonimizzato per l'IA",
    privacy3Text:
      "Per la lettura, all'IA nel cloud vanno solo estratti anonimizzati: nomi dei partecipanti sostituiti; numeri di telefono, email, link e IBAN rimossi. Il fornitore di IA non li usa per l'addestramento.",
  },
  situationSameFight: {
    navLabel: "Sempre la stessa lite?",
    seoTitle:
      "Litighiamo sempre per le stesse cose? Capisci la tua chat WhatsApp",
    seoDescription:
      "Perché litighiamo sempre per le stesse cose? Lascia che un'IA legga la vostra chat WhatsApp, indichi i momenti che si ripetono e suggerisca come parlarne in modo diverso. Senza colpe né verdetti, gratis sul tuo dispositivo.",
    ogTitle: "Perché litighiamo sempre per le stesse cose?",
    ogDescription:
      "Lascia che un'IA legga la tua chat WhatsApp e mostri lo schema dietro la lite che si ripete, senza decidere chi ha ragione.",
    heroEyebrow: "Litigi via messaggio?",
    heroTitle: "Perché litighiamo sempre per le stesse cose?",
    heroSubtitle:
      "Aggiungi la tua chat WhatsApp e l'IA risponde a una domanda: come potremmo comunicare meglio? Indica momenti dei vostri messaggi e suggerisce cosa potreste provare entrambi, senza decidere chi ha ragione.",
    heroNote:
      "IA gratuita sul tuo dispositivo · L'IA nel cloud riceve solo estratti anonimizzati",
    continueButton: "Continua con questa chat",
    exportGuide: "Come si esporta una chat WhatsApp?",
    showEyebrow: "Cosa può mostrare la tua chat",
    showTitle: "Tu ricordi le emozioni. La tua chat ricorda com'è andata.",
    showText:
      "Quando vi siete scritti, chi ha scritto per primo, quanto ci hanno messo le risposte: è questo che WhatsAnalyze legge e conta davvero nella tua esportazione.",
    show1Title: "Un'analisi di come vi parlate",
    show1Text:
      "L'IA risponde a «Come potremmo comunicare meglio?» in poche frasi, indicando momenti della vostra chat e suggerendo cosa potrebbe provare ciascuno di voi.",
    show2Title: "Quando vi scrivete",
    show2Text:
      "Una mappa termica delle 24 ore della vostra chat e quanto scrive di notte ciascuno. Se le conversazioni più difficili arrivano tardi, vedrai quanta parte della vostra chat si svolge a quell'ora.",
    show2Link: "Apri la mappa termica",
    show3Title: "Chi inizia le conversazioni",
    show3Text:
      "Dopo sei ore o più di silenzio, chi scrive per primo? Contato per ciascuno, come quota di tutte le vostre conversazioni.",
    show3Link: "Scopri chi inizia",
    show4Title: "Quanto in fretta rispondete",
    show4Text:
      "Quanto tempo ci mette in media ciascuno a rispondere, e chi tende a rispondere prima.",
    show4Link: "Vedi i tempi di risposta",
    show5Title: "I silenzi più lunghi",
    show5Text:
      "I tre periodi di silenzio più lunghi della vostra chat, quando ci sono stati e chi ha scritto per primo dopo.",
    show5Link: "Vedi i silenzi",
    show6Title: "Aiuto con il prossimo messaggio",
    show6Text:
      "Dopo un'analisi completa, fai domande sulla vostra chat oppure incolla un messaggio che stai per inviare e ricevi una versione più calma e chiara, con parole tue.",
    exampleEyebrow: "Un esempio",
    exampleTitle: "Come può essere un'analisi",
    exampleText:
      "Inventato per questa pagina, così vedi com'è fatto: l'IA dà un nome a uno schema, indica dei momenti e suggerisce a entrambi un passo successivo.",
    exampleBadge: "Esempio · Nora e Tom sono inventati",
    exampleVibe: "Molto vicini, con un punto dolente",
    exampleSummary:
      "Nora e Tom si scrivono tutto il giorno, soprattutto di programmi, cene e amici. Il tono è affettuoso e scherzoso, con una tensione che torna sempre: i cambi di programma all'ultimo minuto. Di solito passa entro la mattina dopo.",
    exampleAnswer:
      "I vostri disaccordi tendono a iniziare allo stesso modo: un programma cambia a fine giornata, uno dei due lo scopre per messaggio e da lì le risposte si accorciano. Nora di solito fa una domanda diretta e Tom risponde con una battuta, cosa che ciascuno di voi sembra leggere in modo diverso. Gli scambi che si calmano in fretta sono quelli in cui qualcuno dice come si è sentito («Non vedevo l'ora che arrivasse stasera») invece di cosa è andato storto. Potreste fissare i programmi prima durante la giornata e, quando una conversazione inizia a girare in tondo, proporre una telefonata.",
    exampleDynamic1Title: "La sera si scalda",
    exampleDynamic1Text:
      "Il botta e risposta che gira in tondo avviene soprattutto dopo le 23, quando rispondete entrambi con messaggi brevi e a raffica.",
    exampleDynamic2Title: "Entrambi fanno un passo verso l'altro",
    exampleDynamic2Text:
      "Dopo una giornata di silenzio, di solito Tom scrive per primo con una battuta, e Nora prosegue chiedendogli com'è andata la giornata.",
    exampleDraft: "Lascia stare. Fai sempre così.",
    exampleRewrite:
      "Non vedevo l'ora che arrivasse stasera, quindi ci sono rimasta male. Possiamo scegliere un'altra sera questa settimana?",
    exampleWhy:
      "Perché: «Fai sempre così» tende a far ripartire la stessa lite in questa chat. Dire come ti senti e proporre un passo successivo dà a Tom qualcosa a cui rispondere.",
    limitsEyebrow: "Limiti onesti",
    limitsTitle: "Cosa può dirti e cosa no",
    limit1Title: "Schemi, non verdetti",
    limit1Text:
      "L'IA indica dei momenti e suggerisce cosa provare. Non decide chi ha ragione o di chi è la colpa, e non è terapia né una consulenza professionale.",
    limit2Title: "Solo ciò che c'è nella chat",
    limit2Text:
      "Chiamate, tono di voce e ciò che è successo di persona non sono in un'esportazione, e l'IA può fraintendere ironia e contesto. Prendila come una prospettiva e confrontala con ciò che sai.",
    limit3Title: "Una chat breve dice poco",
    limit3Text:
      "Qualche decina di messaggi o una brutta settimana non sono uno schema. Più storia copre la tua esportazione, più c'è su cui basarsi. Se non basta, all'IA viene chiesto di dirlo.",
    privacyEyebrow: "Privata per impostazione predefinita",
    privacyTitle: "Dentro ci sono anche i suoi messaggi",
    privacyText:
      "Una chat contiene le parole dell'altra persona oltre alle tue, quindi ecco esattamente dove va.",
    privacy1Title: "Salvata solo su questo dispositivo",
    privacy1Text:
      "Per impostazione predefinita la tua chat viene conservata in questo browser, su questo dispositivo, così puoi tornarci. Puoi scegliere di non salvarla, o dimenticarla quando vuoi.",
    privacy2Title: "Statistiche e IA sul dispositivo restano qui",
    privacy2Text:
      "Le statistiche e l'IA sul dispositivo funzionano nel tuo browser. Niente di ciò che leggono lascia il tuo dispositivo.",
    privacy3Title: "Anonimizzata per il cloud",
    privacy3Text:
      "Se scegli l'IA nel cloud, anteprima gratuita compresa, vengono inviati solo estratti anonimizzati: nomi dei partecipanti sostituiti; numeri di telefono, e-mail, link e IBAN rimossi. Il fornitore di IA non li usa per l'addestramento.",
    supportEyebrow: "Quando è più di una lite",
    supportTitle: "Se i litigi ti fanno paura",
    supportText:
      "Se qualcuno ti minaccia, ti controlla o ti fa sentire in pericolo, un'analisi della chat non è l'aiuto di cui hai bisogno, e non devi affrontarlo da solo/a. Quando una chat o un messaggio fa pensare ad abusi, minacce o autolesionismo, il coach IA è fatto per fermarsi e indicarti dove trovare aiuto.",
    supportLink: "Trova una linea d'ascolto nel tuo paese",
    faqTitle: "Domande frequenti",
    faq1Q: "Perché litighiamo sempre per le stesse cose?",
    faq1A:
      "Spesso l'argomento cambia ma il modo in cui si svolge no: lo stesso tipo di momento fa scattare la lite e ciascuno risponde come l'ultima volta. Questa pagina non può dirti con certezza perché, ma la tua chat può mostrare quando succede di solito e come vanno i messaggi, e questo vi dà qualcosa di concreto di cui parlare insieme.",
    faq2Q: "Mi dirà chi ha ragione?",
    faq2A:
      "No. È fatta per mostrare lo schema, non per scegliere un vincitore. All'IA viene chiesto come potreste comunicare meglio, e risponde con momenti della vostra chat e idee per entrambi. Non giudica nessuno e può fraintendere il contesto.",
    faq3Q: "Mi aiuta a scrivere il prossimo messaggio?",
    faq3A:
      "Sì. Sotto un'analisi, «Aiutami a rispondere» prende un messaggio che stai per inviare e ti suggerisce una versione più calma e chiara che mantiene quello che vuoi dire, con una breve nota su cosa è cambiato. Decidi tu cosa inviare. Dopo un'analisi sul tuo dispositivo funziona lì gratis; dopo l'anteprima gratuita nel cloud hai qualche risposta gratuita al giorno, e con Pro di più.",
    faq4Q: "È gratis?",
    faq4A:
      "Le statistiche e l'analisi con IA sul dispositivo sono gratuite e senza account, così come le domande di approfondimento dopo un'analisi sul dispositivo. Senza abbonamento puoi anche provare una breve anteprima gratuita nel cloud, con qualche risposta gratuita del coach al giorno. L'analisi completa nel cloud e più risposte nel cloud ogni giorno fanno parte di Pro ({price}/mese).",
    faq5Q: "La mia chat viene caricata?",
    faq5A:
      "Non per le statistiche né per l'IA sul dispositivo: funzionano nel tuo browser e niente di ciò che leggono lascia il tuo dispositivo. Per impostazione predefinita la chat viene conservata in questo browser così puoi tornarci; puoi scegliere di non salvarla, o dimenticarla in qualsiasi momento. Se scegli l'IA nel cloud, vengono inviati solo estratti anonimizzati (nomi dei partecipanti sostituiti; numeri di telefono, e-mail, link e IBAN rimossi), e il nostro fornitore di IA non li usa per l'addestramento. Prima di iniziare puoi vedere esattamente cosa verrebbe inviato.",
    faq6Q: "Funziona anche per i litigi con amici o familiari?",
    faq6A:
      "Sì. Va bene qualsiasi chat WhatsApp che esporti, con il partner, un amico, i tuoi genitori o i tuoi fratelli, e anche le chat di gruppo. L'IA descrive come si parlano le persone che ne fanno parte, chiunque siano.",
    faq7Q: "Quanta chat serve?",
    faq7A:
      "Più storia c'è, meglio è. Qualche decina di messaggi o una sola settimana difficile non mostrano uno schema. Esporta l'intera chat senza media; una chat lunga non è un problema.",
    ctaTitle: "Prima vedere lo schema, poi parlarne insieme",
    ctaButton: "Analizza la mia chat",
    ctaNote: "Gratis sul tuo dispositivo · Senza account · Senza verdetti",
    disclaimer:
      "WhatsAnalyze è indipendente e non è affiliato a WhatsApp o Meta. Un'analisi con IA è una prospettiva su cui riflettere, non terapia né consulenza professionale.",
  },
  // The choices above the court PDF (components/tools/CourtDocumentOptions.vue)
  courtOptions: {
    title: "Quale parte ti serve?",
    whole: "Tutta la chat",
    period: "Un periodo",
    tip: "Includi qualche giorno prima e dopo. Mostra il contesto.",
    count: "{count} messaggi",
    countOne: "1 messaggio",
    pages: "{messages}, circa {pages} pagine",
    reversed: "Il primo giorno è successivo all'ultimo.",
    empty: "Nessun messaggio in questo periodo. La chat va dal {from} al {to}.",
    all: "Questo periodo comprende tutta la chat.",
    excerptNote:
      "Il documento dice che è un estratto. I numeri dei messaggi sono quelli della chat completa.",
    language: "Lingua del documento",
    languageHint: "I messaggi restano nella loro lingua originale.",
  },
  courtEvidence: {
    videoLabel: "Come una chat WhatsApp diventa un PDF numerato",
    videoNote:
      "Video generato con l'IA, in inglese con sottotitoli in italiano. La persona non è reale.",
    mediaNotLoaded:
      "I tuoi file multimediali non sono caricati: la chat è stata ripristinata da questa sessione del browser, che conserva solo i messaggi. Trascina di nuovo l'esportazione .zip perché l'indice degli allegati li includa e ne calcoli l'hash.",
    seoTitle: "Chat WhatsApp come prova in tribunale: PDF numerato, SHA-256",
    seoDescription:
      "La tua chat WhatsApp in PDF: righe numerate, data e ora esatte, copertina con impronta SHA-256 e indice degli allegati. Anteprima gratis, senza caricamento.",
    heroEyebrow: "Esportazione chat per uso legale",
    heroTitle:
      '<span class="landing-hero__title-line">La tua chat.</span><span class="landing-hero__title-line">Nero su bianco.</span>',
    heroSubtitle:
      "Ogni messaggio, mittente e orario, in ordine, in un PDF pulito.",
    heroCta: "Crea il tuo PDF",
    heroNote: "Anteprima gratuita · Nessun account · Nessun upload su server",
    heroFeature1: "Righe numerate",
    heroFeature2: "Data e ora esatte",
    heroFeature3: "Impronta SHA-256",
    heroFeature4: "Indice degli allegati",
    heroFeature5: "Copertina",
    exampleBadge: "Documento di esempio · Alex e Sam sono di fantasia",
    uploadTitle: "Trascina l'esportazione. Scarica il PDF.",
    pillar1Title: "Nulla lascia il tuo dispositivo",
    pillar1Text:
      "La tua chat viene elaborata localmente nel tuo browser. I messaggi non vengono mai inviati a un server.",
    pillar2Title: "Completo e cronologico",
    pillar2Text:
      "Tutti i messaggi in ordine, con mittente e timestamp — non un collage disordinato di screenshot.",
    pillar3Title: "Pronto in pochi minuti",
    pillar3Text:
      "Esporta la chat, rilascia il file e scarica il documento. Nessun account richiesto.",
    docEyebrow: "Il documento",
    docTitle: "Ogni messaggio. Ogni timestamp.",
    docText:
      "I tribunali esigono di vedere chi ha scritto cosa e quando. Gli screenshot sono facili da contestare; una trascrizione ordinata e chiara no.",
    docCard1Title: "Ordine cronologico",
    docCard1Text:
      "I messaggi compaiono esattamente come sono stati inviati, dal primo all'ultimo giorno.",
    docCard2Title: "Mittente e data/ora su ogni messaggio",
    docCard2Text:
      "Ogni voce è numerata e attribuita, con data e ora esattamente come nella tua esportazione.",
    docCard3Title: "Struttura sobria e leggibile",
    docCard3Text:
      "Senza fumetti caotici: un'impaginazione professionale pronta per la stampa o la produzione in giudizio.",
    docCard4Title: "Verificabile con SHA-256",
    docCard4Text:
      "La copertina riporta l'impronta del file esportato e di ogni allegato, così chiunque può verificare che nulla è stato modificato.",
    casesEyebrow: "Casi d'uso",
    casesTitle: "Per quando hai bisogno di prove certe.",
    casesText:
      "Che si tratti di diritto di famiglia, accordi economici o contestazioni contrattuali: il contesto completo fa la differenza.",
    case1Title: "Diritto di famiglia e affidamento",
    case1Text:
      "Dimostra accordi sulle visite, comunicazioni relative agli alimenti e intese familiari.",
    case2Title: "Recupero crediti e accordi finanziari",
    case2Text:
      "Documenta prestiti concordati, promesse di pagamento e conferme scritte tra le parti.",
    case3Title: "Controversie di lavoro e contratti",
    case3Text:
      "Presenta disposizioni lavorative, orari concordati e conferme di consegna di beni o servizi.",
    privacyEyebrow: "Privacy e sicurezza",
    privacyTitle: "I tuoi dati riservati restano soltanto tuoi.",
    privacyText:
      "WhatsAnalyze funziona al 100% nel tuo browser. Nessun testo di chat, immagine o messaggio vocale viene mai trasferito ai nostri server.",
    stepsTitle: "In 3 semplici passaggi per il tuo documento probatorio",
    step1Title: "Esporta la chat in WhatsApp",
    step1Text:
      "Apri la chat, tocca il nome del contatto in alto, seleziona 'Esporta chat' e scegli 'Senza file multimediali'.",
    step2Title: "Rilascia su WhatsAnalyze",
    step2Text:
      "Trascina il file .txt o .zip esportato nel riquadro di questa pagina. L'elaborazione avverrà sul tuo dispositivo.",
    step3Title: "Genera e scarica il PDF",
    step3Text:
      "Verifica l'anteprima cronologica e scarica il documento PDF impaginato per l'avvocato o il giudice.",
    stepsGuideLink: "Guida dettagliata all'esportazione di WhatsApp",
    quotesTitle: "Cosa dicono i nostri utenti",
    quote1Text:
      "Ho usato il PDF come prova in un caso di molestie. La cronologia chiara di messaggi e chiamate ha reso facile il lavoro del mio avvocato.",
    quote2Text:
      "Dovevamo dimostrare che il nostro matrimonio è reale: messaggi quotidiani per anni. L'esportazione diceva più di qualsiasi certificato.",
    faqTitle: "Domande frequenti",
    faq1Q: "Il PDF generato è utilizzabile come prova in tribunale?",
    faq1A:
      "Sì, una trascrizione cronologica completa corredata di data, ora e mittenti costituisce un documento scritto idoneo a supportare le proprie tesi probatorie.",
    faq2Q: "I miei messaggi vengono salvati da WhatsAnalyze?",
    faq2A:
      "No. Tutto viene elaborato localmente nella memoria del browser. Nessun dato viene conservato o trasmesso all'esterno.",
    faq3Q: "Devo includere i file multimediali nell'esportazione?",
    faq3A:
      "Per produrre prove documentali scritte, l'esportazione senza media è la scelta migliore: è più veloce e perfettamente formattata.",
    faq4Q: "Posso esportare conversazioni di gruppo?",
    faq4A:
      "Sì, il nostro sistema riconosce tutti i membri del gruppo e dispone gli interventi in ordine temporale preciso.",
    faq5Q: "Come stampo i messaggi WhatsApp per il tribunale?",
    faq5A:
      "Esporta la chat da WhatsApp, apri qui il file e stampa il PDF, oppure salvalo e invialo al tuo avvocato. Ogni riga è numerata, così puoi indicare un singolo messaggio. Chiedi al tuo avvocato che cosa deve ricevere il tribunale.",
    faqCostQ: "Quanto costa?",
    faqCostA:
      "Analizzare la chat e vedere l'anteprima del PDF è gratis. Scaricare il documento completo è un acquisto singolo da {price}: nessun abbonamento, nessun account.",
    ctaTitle: "Pronto a creare il tuo documento probatorio?",
    ctaButton: "Crea il PDF adesso",
    ctaNote: "100% sicuro nel browser · Nessun account · Anteprima gratuita",
    disclaimer:
      "WhatsAnalyze è un progetto indipendente e open source e non è collegato a WhatsApp o Meta.",
    quote2Attribution: "Utente di WhatsAnalyze, colloquio per il visto",
    quote1Attribution: "Utente di WhatsAnalyze, caso di molestie",
    caseLinkText: "Scopri di più",
    case4Text:
      "Gli accordi verbali spesso vivono nelle chat. Trasformali in un documento da consegnare.",
    case4Title: "Controversie di lavoro e contrattuali",
  },
  brandonAlt: {
    exampleBadge: "Report di esempio · Anna e Ben sono fittizi",
    exampleQuestion: "Chi si impegna di più in questa chat?",
    exampleAnswer:
      "Soprattutto Anna. Inizia circa due terzi delle vostre conversazioni e fa la maggior parte delle domande. Ben però risponde in fretta e con calore e organizza quasi tutti gli incontri, quindi l'impegno è reale da entrambe le parti, solo in modi diversi.",
    exampleVibe: "Piani e battute interne",
    exampleSummary:
      "Anna e Ben si aggiornano tutto il giorno, tra piani per il weekend e battute ricorrenti. Il tono è affettuoso e scherzoso, e i piccoli disaccordi si risolvono subito.",
    navLabel: "Alternativa a What Brandon Thinks",
    seoTitle: "What Brandon Thinks è sicuro? Recensioni, prezzo, alternativa",
    seoDescription:
      "Lo gestisce una società francese. La chat va sui suoi server e viene eliminata entro 7 giorni dall'ultimo report. Recensioni, prezzo e alternativa gratis.",
    heroTitle:
      "What Brandon Thinks legge la tua chat sui suoi server. Noi possiamo leggerla sul tuo telefono, gratis.",
    heroSubtitle:
      "Un'alternativa gratuita: l'IA legge nella tua chat WhatsApp l'atmosfera, il ruolo di ciascuno e chi si impegna di più, senza pagare a report.",
    heroCta: "Prova l'analisi IA gratuita",
    heroNote:
      "IA gratuita sul tuo dispositivo · L'IA nel cloud riceve solo estratti anonimizzati",
    compareEyebrow: "A confronto",
    compareTitle: "WhatsAnalyze vs. What Brandon Thinks",
    compareText:
      "Entrambi leggono una chat esportata e ti dicono cosa rivela sulla relazione. Cambiano il prezzo e il luogo dove finisce la tua chat.",
    row1Label: "Prezzo",
    row1Us:
      "Statistiche gratuite e IA gratuita sul dispositivo. Pro per l'IA cloud più approfondita: {price}/mese",
    row1Them:
      "L'inizio del primo report è gratis; i report completi hanno un prezzo per Paese, mostrato al pagamento. Abbonamento: 26,99 €/mese",
    row2Label: "Dove gira l'IA",
    row2Us:
      "Nel tuo browser, sul tuo dispositivo (gratis), o anonimizzata nel cloud se preferisci",
    row2Them: "Nel cloud: Anthropic, Google Gemini o OpenRouter",
    row3Label: "Caricamento della chat",
    row3Us: "Non serve: la modalità sul dispositivo legge il file in locale",
    row3Them:
      "Obbligatorio: l'esportazione o una registrazione dello schermo va sui loro server",
    row4Label: "Chat conservate",
    row4Us: "Nessuna. Non conserviamo mai la tua chat",
    row4Them: "Eliminate entro 7 giorni dall'ultimo report",
    row5Label: "Account",
    row5Us: "Non serve",
    row5Them: "Accesso via e-mail con un codice di 6 cifre",
    row6Label: "Anonimizzata prima dell'IA",
    row6Us:
      "Sì: i nomi dei partecipanti alla chat, numeri, e-mail e link vengono sostituiti sul tuo dispositivo",
    row6Them: "Non indicato nell'informativa sulla privacy",
    sourceLead: "Dalle pagine di What Brandon Thinks, lette il {date}:",
    safeEyebrow: "Sicurezza",
    safeTitle: "What Brandon Thinks è sicuro?",
    safeText:
      "È gestito da una società francese registrata, pubblica un'informativa sulla privacy, incassa i pagamenti tramite Stripe ed elimina le chat caricate entro 7 giorni dal tuo ultimo report. La differenza è dove va la tua chat. Ecco cosa dice di sé ciascun servizio.",
    safeThemTitle: "What Brandon Thinks",
    safeThem1:
      "La tua chat viene caricata sui loro server (Supabase e Vercel) e cifrata durante l'invio e mentre è conservata.",
    safeThem2:
      "Le chat caricate vengono eliminate entro 7 giorni dal tuo ultimo report, e ogni nuovo report a pagamento fa ripartire il termine. I report restano finché non li elimini.",
    safeThem3:
      "I report vengono scritti con Anthropic, Google Gemini o OpenRouter. Il servizio dice che né lui né questi fornitori addestrano IA con la tua chat.",
    safeThem4:
      "L'informativa sulla privacy non dice che nomi o numeri di telefono vengono rimossi prima che l'IA legga la chat.",
    safeThem5:
      "Condivide dati limitati con piattaforme pubblicitarie, come un hash della tua e-mail e i tuoi acquisti, per misurare le sue pubblicità.",
    safeThem6:
      "È gestito da L4Forge SAS in Francia, quindi si applica il GDPR.",
    safeUsTitle: "WhatsAnalyze",
    safeUs1:
      "La tua chat viene letta nel tuo browser. Le statistiche e l'IA sul dispositivo non inviano nulla da nessuna parte.",
    safeUs2:
      "Per l'IA nel cloud, il browser trasforma prima i nomi dei partecipanti alla chat in «Person A» e «Person B» e rimuove numeri, e-mail, link e IBAN. Vedi esattamente cosa viene inviato prima di iniziare.",
    safeUs3:
      "Non conserviamo la tua chat, e il nostro fornitore di IA (Anthropic o OpenAI) non la usa per l'addestramento.",
    safeUs4:
      "Una chat che salvi resta nel tuo browser, non sui nostri server. Dimenticala con un tocco.",
    priceEyebrow: "Prezzo",
    priceTitle: "Prezzo, versione gratis e codici promo",
    priceCard1Title: "Quanto costa",
    priceCard1Text:
      "Un report di What Brandon Thinks si paga una volta e non ha un prezzo unico: dipende dal tuo Paese e dalla tua chat, e lo vedi nella pagina di pagamento. L'Ultimate Report costa 44,99 €. La Brandon Subscription costa 26,99 € al mese per quattro report, un Ultimate Report mensile e i messaggi a Brandon. WhatsAnalyze: le statistiche e l'IA sul dispositivo sono gratis, Pro costa {price} al mese.",
    priceCard2Title: "Versione gratis",
    priceCard2Text:
      "Il tuo primo report di What Brandon Thinks inizia gratis, senza carta: leggi l'inizio, di solito da un quinto a un quarto, e paghi per leggere il resto. Su WhatsAnalyze le statistiche e l'IA sul dispositivo sono completamente gratuite, e l'IA nel cloud ti dà un'anteprima gratis.",
    priceCard3Title: "Codici promo e sconto",
    priceCard3Text:
      "Non abbiamo trovato codici promo o sconto sul sito di What Brandon Thinks. Ti dà un report gratis per ogni amico invitato che sblocca il suo, e alcune offerte includono un codice monouso per un report gratis. Non possiamo garantire i codici pubblicati su altri siti. WhatsAnalyze non ha bisogno di codici.",
    coachEyebrow: "Ask Brandon",
    coachTitle: "Ask Brandon o il coach IA di WhatsAnalyze",
    coachText:
      "Con entrambi puoi continuare a parlare della tua chat dopo il report.",
    coachThemTitle: "Brandon su WhatsApp",
    coachThem1: "Scrivi a Brandon direttamente su WhatsApp, di qualsiasi cosa.",
    coachThem2:
      "Fa parte della Brandon Subscription (26,99 € al mese), con 30 messaggi al giorno inclusi.",
    coachThem3:
      "Viene attivato da novembre 2026, a poche persone alla volta, quindi potrebbe non essere ancora disponibile per te.",
    coachUsTitle: "Coach IA di WhatsAnalyze",
    coachUs1:
      "Subito sotto la tua lettura con IA: chiedi qualsiasi cosa sulla chat, oppure incolla un messaggio che stai per inviare e ricevi una versione più calma e chiara.",
    coachUs2:
      "Alcune risposte nel cloud al giorno sono gratis e Pro te ne dà di più. Sul tuo dispositivo è gratis.",
    coachUs3:
      "Anonimizzato come la lettura prima che l'IA nel cloud veda qualcosa.",
    privacyEyebrow: "Privacy su WhatsAnalyze",
    privacyTitle: "La tua chat contiene anche i messaggi di un'altra persona",
    privacyText:
      "Una chat esportata contiene le parole dell'altra persona, non solo le tue. Il posto più sicuro per analizzarla è uno da cui non esce mai.",
    pillar1Title: "Gira sul tuo dispositivo",
    pillar1Text:
      "Il modello di IA gratuito si scarica una volta e gira nel browser. La chat viene letta in memoria e non viene caricato nulla.",
    pillar2Title: "Anonimizzata per il cloud",
    pillar2Text:
      "Se scegli l'IA nel cloud, i nomi dei partecipanti alla chat diventano «Persona A» e «Persona B» e numeri di telefono, email e link vengono rimossi prima. I nomi vengono ripristinati solo sul tuo dispositivo.",
    pillar3Title: "Solo sul tuo dispositivo",
    pillar3Text:
      "La tua chat viene salvata nel tuo browser per poterci tornare, mai sui nostri server, e non addestriamo modelli con essa. Dimenticala con un tocco quando vuoi.",
    faqTitle: "Domande sul passaggio",
    faq1Q: "Esiste una versione gratuita di What Brandon Thinks?",
    faq1A:
      "What Brandon Thinks ti fa leggere gratis l'inizio del primo report, di solito da un quinto a un quarto, e fa pagare il resto. Le statistiche e l'analisi IA sul dispositivo di WhatsAnalyze sono completamente gratuite, senza account e senza limiti di chat.",
    faq2Q: "What Brandon Thinks è sicuro?",
    faq2A:
      "È gestito da L4Forge SAS, una società francese. Dice di cifrare le chat durante l'invio e la conservazione, di eliminare le chat caricate entro 7 giorni dall'ultimo report e di non usarle per addestrare IA. La tua chat va comunque sui loro server. Se preferisci non caricare nessuna chat, l'IA sul dispositivo di WhatsAnalyze la legge nel tuo browser e non invia nulla.",
    faq3Q: "WhatsAnalyze è davvero gratuito?",
    faq3A:
      "Sì. Le statistiche e l'IA sul dispositivo sono gratuite. Pro ({price}/mese) aggiunge l'analisi IA nel cloud più approfondita ed esportazioni PDF illimitate; ti serve solo se vuoi queste funzioni.",
    faq4Q: "Quali chat posso analizzare?",
    faq4A:
      "Qualsiasi chat WhatsApp che esporti, da iPhone o Android, singola o di gruppo, in qualsiasi lingua. Esportala senza media e trascina il file .zip o .txt nell'analizzatore.",
    faq5Q: "Cosa dicono le recensioni di What Brandon Thinks?",
    faq5A:
      "Il suo sito mostra screenshot inviati dagli utenti. Nelle pagine che abbiamo letto non abbiamo trovato una valutazione a stelle né un link a un sito di recensioni indipendente. Prima di pagare, cerca recensioni anche altrove e leggi l'inizio gratuito del tuo report.",
    ctaTitle: "Analizza la tua chat in privato, gratis",
    ctaButton: "Avvia l'analisi IA",
    ctaNote: "Nessun account · Nessun caricamento in modalità dispositivo",
    disclaimer:
      "What Brandon Thinks è un marchio del rispettivo titolare. WhatsAnalyze non è affiliato né approvato da esso. Le analisi IA servono alla riflessione, non sono una consulenza professionale.",
  },
  relationshipProof: {
    seoTitle:
      "Dimostra la tua relazione con le chat di WhatsApp – Visti e Immigrazione – WhatsAnalyze",
    seoDescription:
      "Trasforma anni di messaggi in un PDF chiaro: orari, statistiche e conversazioni quotidiane che dimostrano un legame autentico e duraturo. 100% privato.",
    heroEyebrow: "Prova di relazione",
    heroTitle:
      '<span class="landing-hero__title-line">Anni di «buongiorno 😘».</span><span class="landing-hero__title-line">Un documento.</span>',
    heroSubtitle:
      "La cronologia della chat come prova chiara per un visto o un colloquio di immigrazione.",
    heroCta: "Crea il tuo PDF",
    heroNote: "Anteprima gratuita · Nessun account · Nessun upload su server",
    uploadTitle: "Trascina l'esportazione. Scarica la tua prova.",
    lawyersTitle: "Per avvocati dell'immigrazione",
    lawyersText:
      "È lo stesso documento del nostro PDF per il tribunale: righe numerate, data e ora esatte, impronta SHA-256 e indice degli allegati, per citare un singolo messaggio in una pratica.",
    lawyersLink: "Vedi il PDF per il tribunale",
    statsEyebrow: "Il quadro completo",
    statsTitle: "Una costanza che non si può fingere.",
    statsText:
      "I funzionari cercano contatti regolari e spontanei nel tempo. Le statistiche della tua chat mostrano esattamente questo a prima vista.",
    stat1Title: "Messaggi nel tempo",
    stat1Text:
      "Un conteggio dei messaggi mese per mese mostra contatti anno dopo anno.",
    stat2Title: "Dal primo all'ultimo messaggio",
    stat2Text:
      "Il documento attesta quando è iniziata la conversazione e che non si è mai interrotta.",
    stat3Title: "La quotidianità condivisa",
    stat3Text:
      "Saluti mattutini, buonanotte e dialoghi quotidiani che testimoniano un legame reale.",
    stat4Title: "Equilibrio reciproco",
    stat4Text:
      "La distribuzione dei messaggi dimostra un impegno sincero da parte di entrambi.",
    casesEyebrow: "Per quali pratiche",
    casesTitle: "Pensato per i requisiti consolari.",
    casesText:
      "Le autorità di immigrazione di tutto il mondo richiedono prove tangibili di contatto ininterrotto.",
    case1Title: "Visti per coniugi e matrimonio",
    case1Text:
      "Dimostra una frequentazione continua prima e dopo il matrimonio.",
    case2Title: "Visti per fidanzati e convivenza",
    case2Text:
      "Presenta l'evoluzione naturale della storia e i progetti di vita comune.",
    case3Title: "Ricongiungimento familiare e ricorsi",
    case3Text:
      "Fornisci documentazione solida in caso di richiesta di integrazioni probatorie.",
    privacyEyebrow: "Privacy assoluta",
    privacyTitle: "Le vostre conversazioni intime restano private.",
    privacyText:
      "Elaborazione 100% locale nel tuo browser. Nessun messaggio o foto lascia mai il tuo dispositivo.",
    stepsTitle: "La tua relazione documentata in 3 passaggi",
    step1Title: "Esporta la chat di WhatsApp",
    step1Text:
      "Apri la conversazione di coppia, seleziona 'Esporta chat' e scegli 'Senza file multimediali'.",
    step2Title: "Elabora nel browser",
    step2Text:
      "Rilascia il file nel riquadro di questa pagina. L'elaborazione avverrà sul tuo dispositivo.",
    step3Title: "Scarica il report PDF",
    step3Text:
      "Ottieni un documento PDF accurato e professionale pronto per la pratica di immigrazione.",
    stepsGuideLink: "Guida passo dopo passo all'esportazione",
    faqTitle: "Domande frequenti",
    faq1Q: "Questo report è accettato da ambasciate e consolati?",
    faq1A:
      "Sì, riepiloghi di frequenza e cronologie verificate sono ampiamente utilizzati per dimostrare la genuinità dei legami affettivi.",
    faq2Q: "Devo includere anni interi di messaggi?",
    faq2A:
      "Puoi inserire l'intera cronologia o selezionare periodi significativi con sintesi statistiche chiare.",
    faq3Q: "I miei dati personali sono al sicuro?",
    faq3A:
      "Certamente. Tutto il calcolo avviene nella memoria locale del tuo browser senza invio a server esterni.",
    faq4Q: "Quanto tempo richiede la creazione?",
    faq4A:
      "Solo pochi secondi, anche per conversazioni comprendenti decine di migliaia di messaggi.",
    faq5Q: "Come stampo i messaggi WhatsApp per una richiesta di visto?",
    faq5A:
      "Esporta la chat, apri qui il file e stampa il PDF. Ogni messaggio riporta mittente, data e ora. Molte autorità preferiscono una selezione all'intera chat, quindi verifica che cosa chiede la tua.",
    faqCostQ: "Quanto costa?",
    faqCostA:
      "Analizzare la chat e vedere l'anteprima del PDF è gratis. Scaricare il documento completo è un acquisto singolo da {price}: nessun abbonamento, nessun account.",
    ctaTitle: "Pronto a dimostrare la vostra storia d'amore?",
    ctaButton: "Crea il report adesso",
    ctaNote: "100% nel browser · Nessun account · Anteprima gratuita",
    disclaimer:
      "WhatsAnalyze è un progetto indipendente e non è affiliato con autorità consolari, WhatsApp o Meta.",
    caseLinkText: "Le chat come prova in tribunale",
    case4Text:
      "Già sposati? Mostra le conversazioni quotidiane dietro i documenti, alle autorità o in tribunale.",
    case4Title: "Più di un certificato",
  },
  pageNameCourt: "Chat di WhatsApp come prova legale",
  pageNameRelationship: "Dimostra la tua relazione con le chat",
  pageNameInactivity: "Tracker di inattività e ultimo messaggio",
  toolsMessageCounter: {
    seoTitle: "Contatore di messaggi e statistiche WhatsApp – WhatsAnalyze",
    seoDescription:
      "Statistiche WhatsApp gratis: messaggi per persona, quota di ciascuno, messaggi al giorno, righe e il giorno più attivo. Nel browser, senza caricare nulla.",
    ogTitle: "Contatore di messaggi e statistiche WhatsApp – WhatsAnalyze",
    ogDescription:
      "Statistiche WhatsApp gratis: messaggi per persona, quota di ciascuno, messaggi al giorno, righe e il giorno più attivo. Nel browser, senza caricare nulla.",
    heroEyebrow: "Strumento WhatsApp gratuito",
    heroTitle: "Contatore di messaggi e righe WhatsApp",
    heroSubtitle: "Scopri chi scrive di più e quando.",
    heroNote: "Gratis · Senza account",
    reportEyebrow: "Metriche in tempo reale",
    reportTitle: "Volume dei messaggi e distribuzione delle righe",
    reportText:
      "Calcolato direttamente dalla tua esportazione nella memoria locale del browser.",
    metricTotalMessages: "MESSAGGI TOTALI",
    metricTotalLines: "RIGHE TOTALI",
    metricDailyAverage: "MESSAGGI / GIORNO",
    metricBusiestDay: "GIORNO PIÙ ATTIVO",
    captionMessagesOverDays: "In {days} giorni complessivi",
    captionLinesPerMsg: "Media di {avg} righe per messaggio",
    captionLinesPerMsgOne: "Una riga per messaggio",
    captionDailyAvg: "Ritmo giornaliero di messaggi",
    captionDayRecord: "{count} messaggi inviati",
    participantsTitle: "Quote di messaggi per partecipante",
    participantsCount: "{count} PARTECIPANTI",
    colParticipant: "Partecipante",
    colMessages: "Messaggi",
    colShare: "Percentuale",
    colLines: "Righe",
    colChars: "Caratteri",
    hookEyebrow: "Oltre il semplice conteggio",
    hookTitle: "Pronto per nuvole di parole, grafici e Wrapped annuale?",
    hookText:
      "WhatsAnalyze trasforma la tua chat in statistiche approfondite e una storia Wrapped pronta da condividere. 100% privato.",
    hookButton: "Avvia l'analizzatore completo di WhatsApp →",
    hookNote: "Passaggio immediato · Nessun nuovo caricamento · Gratuito",
    stepsEyebrow: "Guida passo dopo passo",
    stepsTitle: "Come contare i messaggi della tua chat",
    step1Title: "Esporta la chat di WhatsApp",
    step1Text:
      "Apri WhatsApp, tocca le impostazioni della chat, seleziona 'Esporta chat' e scegli 'Senza file multimediali'.",
    step2Title: "Rilascia il file qui",
    step2Text:
      "Trascina il file .txt o .zip nel riquadro in alto. L'elaborazione locale richiede pochi millisecondi.",
    step3Title: "Consulta subito i risultati",
    step3Text:
      "Visualizza la percentuale di messaggi per persona, le righe complessive e il giorno record.",
    guideLink: "Guida dettagliata all'esportazione di WhatsApp",
    faqTitle: "Domande frequenti",
    faq1Q: "Può contare i messaggi nei gruppi numerosi?",
    faq1A:
      "Sì. Supporta chat individuali e gruppi con decine di membri e centinaia di migliaia di messaggi.",
    faq2Q: "Come vengono contati i messaggi su più righe?",
    faq2A:
      "Ogni messaggio viene conteggiato come unità e gli a capo vengono sommati per calcolare le righe totali di testo.",
    faq3Q: "I miei dati vengono caricati su server?",
    faq3A:
      "Mai. Tutta l'analisi viene svolta in locale nel browser, senza inviare dati all'esterno.",
    faq4Q: "Funziona con esportazioni sia da Android sia da iPhone?",
    faq4A:
      "Sì. Tutti i formati di data e ora di iOS, Android e WhatsApp Web vengono riconosciuti automaticamente.",
    ctaTitle: "Pronto a contare i messaggi della tua chat?",
    ctaButton: "Conta i messaggi adesso",
    ctaNote:
      "100% privato · Nessun caricamento su server · Nessuna registrazione",
    disclaimer:
      "WhatsAnalyze è un progetto open source indipendente e non è affiliato, approvato o sponsorizzato da WhatsApp o Meta.",
  },
  situationTextingFirst: {
    navLabel: "Scrivi sempre tu per primo?",
    seoTitle: "Scrivi sempre tu per primo? Scopri chi inizia su WhatsApp",
    seoDescription:
      "Scrivo sempre io per primo? Scopri chi inizia le conversazioni nella tua chat WhatsApp e quanto velocemente risponde ciascuno. Gratis, sul tuo dispositivo.",
    heroEyebrow: "Chi inizia la conversazione",
    heroTitle: "Scrivi sempre tu per primo?",
    heroSubtitle: "Confronta quanto velocemente risponde ciascuno.",
    heroNote: "Gratis · Senza account",
    offerLabel: "Chiedi chi si impegna di più nella tua chat con {name}",
    resultsEyebrow: "La tua chat in numeri",
    resultsTitle: "Chi inizia e quanto velocemente risponde ciascuno",
    resultsText:
      "Leggili insieme. Iniziare meno conversazioni ma rispondere in pochi minuti è comunque impegno.",
    resultsFew:
      "Conversazioni finora: {count}. Sono ancora troppo poche per trarne molto.",
    resultsHow:
      "Una conversazione la inizia chi scrive per primo dopo almeno sei ore di silenzio. Il tempo di risposta è la media di quanto ciascuno impiega a rispondere a qualcun altro, contando le risposte entro un giorno.",
    numbersStarted: "delle conversazioni iniziate",
    numbersStartedOf: "{count} conversazioni su {total}",
    numbersReply: "Risposta media",
    numbersNoReplies: "Ancora nessuna risposta",
    numbersLast: "Ultimo messaggio",
    numbersMessages: "Messaggi",
    numbersMore: "Altre persone in questa chat: {count}",
    nextTitle: "Vuoi più degli orari?",
    nextText:
      "L'IA può leggere i messaggi stessi e rispondere a «Chi si impegna di più in questa chat?». La tua chat è già aperta, quindi non devi caricare nulla di nuovo.",
    nextButton: "Chiedi chi si impegna di più",
    nextNote:
      "Gratis sul tuo dispositivo, o come anteprima cloud gratuita che invia solo estratti anonimizzati.",
    showEyebrow: "Cosa può mostrare la tua chat",
    showTitle: "I numeri dietro la sensazione",
    showText: "Tutto viene contato dalla chat esportata, nel tuo browser.",
    show1Title: "Chi inizia le conversazioni",
    show1Text:
      "La quota di conversazioni iniziate da ciascuno e quante sono. Una nuova conversazione inizia dopo sei ore di silenzio.",
    show2Title: "Quanto velocemente risponde ciascuno",
    show2Text:
      "Il tempo medio di risposta di ciascuno, proprio accanto alla sua quota: così si vede sia chi inizia meno sia chi risponde in fretta.",
    show3Title: "Chi ha scritto per ultimo, e quando",
    show3Text:
      "Quando ciascuno ha scritto l'ultima volta e quanti messaggi ha scritto ogni persona.",
    show4Title: "Cosa dicono i messaggi",
    show4Text:
      "Se vuoi di più, l'IA legge la chat stessa e risponde a «Chi si impegna di più in questa chat?» con parole semplici.",
    exampleEyebrow: "Un esempio",
    exampleTitle: "Mia inizia più spesso. Leo risponde più in fretta.",
    exampleText:
      "Due persone inventate, per mostrare come leggere i numeri. Mia inizia circa due terzi delle loro conversazioni; Leo di solito risponde in pochi minuti. Nessuno dei due numeri dice a chi importa di più.",
    exampleCaption: "Esempio · Mia e Leo sono inventati",
    exampleVibe: "Uno scambio tranquillo, di tutti i giorni",
    exampleSummary:
      "Mia e Leo si scrivono quasi ogni giorno: piani per il weekend, storie di lavoro e una battuta ricorrente sulle piante di Leo.",
    exampleAnswer:
      "Tutti e due, in modi diversi. Mia apre la maggior parte delle conversazioni, spesso con un programma o una domanda sulla giornata di Leo. Leo inizia meno spesso, ma risponde in pochi minuti e fa le domande che tengono viva la conversazione. Se Mia vorrebbe che Leo scrivesse per primo più spesso, vale la pena dirglielo. La chat non può deciderlo al posto loro.",
    limitsEyebrow: "Limiti onesti",
    limitsTitle: "Chi scrive per primo non è tutta la storia",
    limitsText:
      "I numeri mostrano uno schema in una chat. Non misurano quanto qualcuno tenga a te e non dicono se un'amicizia o una relazione è a senso unico.",
    limit1Title: "Ognuno ha il suo stile",
    limit1Text:
      "Alcune persone organizzano e si fanno sentire. Altre iniziano di rado, ma rispondono in fretta e con calore. Entrambe le cose fanno parte del restare in contatto.",
    limit2Title: "La vita succede anche fuori dalla chat",
    limit2Text:
      "Orari di lavoro, fusi orari, chiamate e tempo passato insieme non compaiono in un'esportazione di WhatsApp.",
    limit3Title: "Schemi, non verdetti",
    limit3Text:
      "Una quota del 70% descrive cosa è successo in questa chat. Cosa significa lo decidi tu, e magari ne parli.",
    limit4Title: "Una chat breve dice poco",
    limit4Text:
      "Poche settimane o qualche decina di conversazioni possono pendere da una parte o dall'altra. Più la chat è lunga, più i numeri dicono qualcosa.",
    supportTitle: "Quando è qualcosa di più di una chat",
    privacyEyebrow: "Privato per scelta",
    privacyTitle: "La tua chat resta tua",
    privacy1Title: "Calcolato sul tuo dispositivo",
    privacy1Text:
      "I numeri vengono calcolati nel tuo browser. La tua chat non viene inviata da nessuna parte per contarli.",
    privacy2Title: "Salvata qui, se vuoi",
    privacy2Text:
      "Di base la tua chat viene salvata solo su questo dispositivo, così puoi tornarci senza caricarla di nuovo. Tocca «Non salvare» per annullare, oppure dimenticala quando vuoi.",
    privacy3Title: "L'IA alle tue condizioni",
    privacy3Text:
      "Con l'IA sul dispositivo, la tua chat non lascia mai il tuo dispositivo. L'anteprima cloud gratuita invia solo estratti anonimizzati (nomi dei partecipanti sostituiti; numeri di telefono, email, link e IBAN rimossi), e il fornitore di IA non li usa per l'addestramento.",
    stepsTitle: "Come controllare la tua chat",
    step1Title: "Esporta la chat",
    step1Text:
      "In WhatsApp, apri la chat, tocca il nome in alto, poi «Esporta chat» e «Senza media».",
    step2Title: "Trascinala qui",
    step2Text:
      "Trascina il file nel riquadro in cima a questa pagina, oppure sceglilo. Viene letto nel tuo browser.",
    step3Title: "Leggi i due numeri",
    step3Text:
      "Guarda insieme chi inizia e quanto velocemente risponde ciascuno. Se vuoi, chiedi all'IA la storia che c'è dietro.",
    stepsGuide: "Guida dettagliata all'esportazione per iPhone e Android",
    faqTitle: "Domande frequenti",
    faq1Q: "Come faccio a sapere se scrivo sempre io per primo?",
    faq1A:
      "Esporta la chat WhatsApp e trascinala nel riquadro di questa pagina. La pagina conta chi ha scritto per primo in ogni conversazione e mostra la quota di ciascuno accanto a quanto velocemente risponde. Una nuova conversazione inizia quando qualcuno scrive dopo almeno sei ore di silenzio.",
    faq2Q: "Scrivo sempre io per primo: è un'amicizia a senso unico?",
    faq2A:
      "Non di per sé. Ad alcune persone piace iniziare le conversazioni, altre sono più brave a rispondere, e anche lavoro, fusi orari e tempo passato insieme contano. I numeri ti aiutano a vedere uno schema; se ti sembra equo è qualcosa da chiarire parlandone insieme.",
    faq3Q: "Cosa conta come iniziare una conversazione?",
    faq3A:
      "Il primo messaggio della chat e ogni messaggio inviato dopo almeno sei ore senza messaggi. Il tempo di risposta è la media di quanto ciascuno impiega a rispondere a qualcun altro, contando le risposte entro un giorno.",
    faq4Q: "La mia chat viene caricata?",
    faq4A:
      "Non per i numeri: vengono contati nel tuo browser. Di base la tua chat viene salvata solo su questo dispositivo, e puoi annullarlo. Se chiedi all'IA, con l'IA sul dispositivo tutto resta sul tuo dispositivo, e l'anteprima cloud gratuita invia solo estratti anonimizzati (nomi dei partecipanti sostituiti; numeri di telefono, email, link e IBAN rimossi). Il fornitore di IA non li usa per l'addestramento.",
    faq5Q: "Funziona con amici, famiglia e gruppi?",
    faq5A:
      "Sì, con qualsiasi chat WhatsApp che puoi esportare. In un gruppo, ogni persona ha la sua quota di conversazioni iniziate e il suo tempo di risposta.",
    faq6Q: "È gratis?",
    faq6A:
      "I numeri di questa pagina sono gratis e senza account. La lettura con l'IA è gratuita sul tuo dispositivo, e l'IA cloud ha un'anteprima gratuita. Il report cloud completo fa parte di WhatsAnalyze Pro ({price}/mese).",
    ctaTitle: "Scopri chi inizia le conversazioni nella tua chat",
    ctaButton: "Controlla la mia chat",
    ctaNote: "Gratis · Senza account · Calcolato sul tuo dispositivo",
    disclaimer:
      "WhatsAnalyze mostra schemi in una chat, non verdetti su persone o relazioni. È un progetto open source indipendente e non è affiliato, approvato o sponsorizzato da WhatsApp o Meta.",
  },
  toolsWordCounter: {
    seoTitle: "Contatore di parole e vocabolario WhatsApp – WhatsAnalyze",
    seoDescription:
      "Scopri il conteggio totale delle parole, la varietà del vocabolario e i termini più usati nelle tue chat di WhatsApp 100% nel browser.",
    ogTitle: "Contatore di parole e vocabolario WhatsApp – WhatsAnalyze",
    ogDescription:
      "Analizza il volume di parole, il vocabolario unico e i termini più usati nelle chat di WhatsApp senza caricare dati.",
    heroEyebrow: "Strumento WhatsApp gratuito",
    heroTitle: "Contatore di parole e vocabolario WhatsApp",
    heroSubtitle:
      "Scopri quante parole diverse usi e quali tornano più spesso.",
    heroNote: "Gratis · Senza account",
    reportEyebrow: "Metriche lessicali",
    reportTitle: "Analisi delle parole e del vocabolario della chat",
    reportText:
      "Calcolato direttamente dalla tua conversazione nella memoria locale del browser.",
    metricTotalWords: "PAROLE TOTALI",
    metricUniqueWords: "VOCABOLARIO UNICO",
    metricAvgWords: "MEDIA PAROLE / MSG",
    metricLongestMessage: "MESSAGGIO PIÙ LUNGO",
    captionUniqueRatio: "{count} parole diverse utilizzate",
    captionAvgPace: "Lunghezza media delle frasi",
    captionLongestBy: "Di {author} ({words} parole)",
    topWordsTitle: "Parole più frequenti nella chat",
    topWordsSubtitle: "Filtro automatico dei termini comuni attivo",
    participantsTitle: "Analisi del vocabolario per partecipante",
    participantsCount: "{count} PARTECIPANTI",
    colParticipant: "Partecipante",
    colWords: "Parole",
    colUniqueWords: "Parole uniche",
    colAvgWords: "Parole/Messaggio",
    colShare: "Percentuale",
    hookEyebrow: "Oltre il semplice conteggio",
    hookTitle: "Scopri nuvole di parole e storia Wrapped",
    hookText:
      "WhatsAnalyze crea nuvole di parole visive, grafici temporali e una storia Wrapped annuale. 100% privato.",
    hookButton: "Avvia l'analizzatore completo di WhatsApp →",
    hookNote: "Passaggio immediato · Nessun nuovo caricamento · Gratuito",
    stepsEyebrow: "Guida passo dopo passo",
    stepsTitle: "Come analizzare le parole della tua chat",
    step1Title: "Esporta la chat di WhatsApp",
    step1Text:
      "Apri la chat, tocca il nome in alto, seleziona 'Esporta chat' e scegli 'Senza file multimediali'.",
    step2Title: "Rilascia il file qui",
    step2Text:
      "Trascina il file .txt o .zip nel riquadro in alto per avviare il calcolo in pochi millisecondi.",
    step3Title: "Esplora il tuo vocabolario",
    step3Text:
      "Visualizza i vocaboli più usati, il volume totale e il messaggio più lungo mai scritto.",
    guideLink: "Guida dettagliata all'esportazione di WhatsApp",
    faqTitle: "Domande frequenti",
    faq1Q: "Come viene valutata la varietà del vocabolario?",
    faq1A:
      "Viene identificata ogni singola parola distinta utilizzata nella chat per calcolare la ricchezza linguistica complessiva.",
    faq2Q: "Le parole comuni come 'il', 'di', 'e' vengono escluse?",
    faq2A:
      "Sì, un filtro automatico elimina le congiunzioni e gli articoli per valorizzare i vocaboli più espressivi.",
    faq3Q: "I messaggi lasciano il mio dispositivo?",
    faq3A:
      "No. Tutta l'analisi lessicale avviene nella memoria locale del tuo browser.",
    faq4Q: "Funziona con chat in italiano?",
    faq4A:
      "Certamente, supporta l'italiano, l'inglese, lo spagnolo, il tedesco, il francese e molte altre lingue.",
    ctaTitle: "Pronto ad analizzare le parole della tua chat?",
    ctaButton: "Conta le parole adesso",
    ctaNote:
      "100% privato · Nessun caricamento su server · Nessuna registrazione",
    disclaimer:
      "WhatsAnalyze è un progetto open source indipendente e non è affiliato, approvato o sponsorizzato da WhatsApp o Meta.",
  },
  situationLosingInterest: {
    navLabel: "Sta perdendo interesse?",
    appName: "Tempi di risposta e silenzi su WhatsApp",
    seoTitle: "Sta perdendo interesse? Guarda i tempi di risposta su WhatsApp",
    seoDescription:
      "Risponde sempre più tardi o ti scrive meno di prima? Guarda il tempo medio di risposta di ciascuno, i silenzi più lunghi e chi riapre la conversazione. Gratis e privato, sul tuo dispositivo.",
    heroEyebrow: "Risponde sempre più tardi?",
    heroTitle: "Sta perdendo interesse?",
    heroSubtitle:
      "Risposte più lente, meno messaggi, silenzi più lunghi: è facile pensare al peggio. Gli orari dei messaggi della tua chat mostrano cosa è cambiato davvero, e quando, così puoi guardarlo con calma prima di trarre conclusioni.",
    heroNote: "Gratis · Senza account",
    offerLabel: "Chiedi all'IA della tua chat con {name}",
    resultEyebrow: "La tua chat",
    resultTitle: "Cosa mostra la tua chat",
    resultText:
      "Calcolato sul tuo dispositivo dall'orario di ogni messaggio. Schemi, non un verdetto.",
    resultNowLabel: "A che punto siete",
    resultNow: "L'ultimo messaggio è arrivato {time} da {name}.",
    resultNowNote:
      "Contato fino a oggi. Se hai esportato la chat tempo fa, sembrerà più silenziosa di quanto sia.",
    status_active: "Ci sono stati messaggi negli ultimi due giorni.",
    status_dormant:
      "È tutto tranquillo da qualche giorno, cosa normale in una settimana piena.",
    status_inactive: "È tutto tranquillo da più di una settimana.",
    status_ghosted: "È tutto tranquillo da più di un mese.",
    resultPeopleTitle: "Persona per persona",
    resultReply: "Risposta media",
    resultReplyNone: "Troppo poche risposte",
    resultStarted: "Ha riaperto la chat",
    resultMessages: "Messaggi",
    resultMorePeople: "E altre {count} persone in questo gruppo.",
    resultPeopleNote:
      "Risposta media: quanto tempo impiega qualcuno a rispondere all'altra persona, contando solo le risposte entro un giorno. Ha riaperto la chat: quante volte qualcuno ha ripreso la conversazione dopo sei ore o più di silenzio.",
    resultGapsTitle: "I silenzi più lunghi",
    resultGapEnded: "A rompere il silenzio: {name}",
    resultSpan: "{count} messaggi in {days} giorni",
    resultAiButton: "Chiedi all'IA di questa chat",
    resultAiNote:
      "Risponde a «C'è qualcosa di cui dovrei preoccuparmi?» e prima ti chiede chi sei tu tra i partecipanti. Non serve aggiungere di nuovo la chat.",
    resultTimelineLink: "Guarda i tuoi messaggi nel tempo",
    showEyebrow: "Cosa può mostrare la tua chat",
    showTitle: "I fatti dietro la sensazione",
    showText:
      "Tutto viene contato dalla tua esportazione. Niente è indovinato.",
    show1Title: "Tempi di risposta, per ciascuno",
    show1Text:
      "Quanto impiega in media ciascuno a rispondere all'altro. Contano solo le risposte entro un giorno, così un lungo silenzio non falsa il risultato.",
    show2Title: "I silenzi più lunghi",
    show2Text:
      "I tre silenzi più lunghi della chat, quando ci sono stati e chi li ha interrotti.",
    show3Title: "Chi riapre la conversazione",
    show3Text:
      "Dopo sei ore o più senza messaggi, chi riprende la conversazione, in percentuale per ciascuno.",
    show4Title: "A che punto siete oggi",
    show4Text: "Quando è stato inviato l'ultimo messaggio, e da chi.",
    show5Title: "I messaggi nel tempo",
    show5Text:
      "L'analisi completa mostra i tuoi messaggi giorno per giorno, dal primo all'ultimo, così puoi vedere se qualcosa è cambiato, e quando.",
    show5Link: "Apri l'analisi",
    exampleEyebrow: "Un esempio",
    exampleTitle: "Come si legge la chat di Sam e Alex",
    exampleText:
      "Numeri inventati per due persone immaginarie, mostrati come apparirà la tua chat.",
    exampleBadge: "Esempio · Sam e Alex sono inventati",
    exampleReadingTitle: "Leggerla con calma",
    exampleNote1:
      "Alex risponde in media più lentamente, eppure avvia quasi metà delle conversazioni. Rispondere più lentamente non vuol dire avere meno interesse.",
    exampleNote2:
      "Il silenzio più lungo è durato quattro giorni ad agosto. Un viaggio? Una settimana piena? I numeri non possono dirlo, e non fingono di saperlo.",
    exampleNote3:
      "Niente qui dice cosa provano. Se Sam ha dei dubbi, parlarne con Alex dirà di più di qualsiasi grafico.",
    limitsEyebrow: "Prima di leggerci troppo",
    limitsTitle: "Le risposte più lente hanno spesso motivi normalissimi",
    limitsText:
      "Un mese pieno di lavoro, gli esami, una vacanza, una settimana stressante, una nuova abitudine come silenziare le notifiche: tutto questo appare in una chat come risposte più lente e pause più lunghe.",
    limit1Title: "Schemi, non verdetti",
    limit1Text:
      "I numeri mostrano quando e quanto spesso ci sono stati messaggi, mai il perché. Non possono dirti cosa prova o cosa vuole qualcuno.",
    limit2Title: "Una chat breve dice poco",
    limit2Text:
      "Con poche settimane di messaggi, una settimana piena sposta tutte le medie. Più lunga è la chat, più i numeri significano qualcosa.",
    limit3Title: "Una chat non è tutto",
    limit3Text:
      "Chiamate, tempo passato insieme e altre app non compaiono in un'esportazione. Scrivere meno può voler dire semplicemente parlarsi di più altrove.",
    limit4Title: "Parlare aiuta più che contare",
    limit4Text:
      "Se qualcosa sembra diverso, un gentile «Va tutto bene? Mi mancano le nostre chiacchierate» di solito dice più di qualsiasi statistica, e arriva meglio senza i numeri come prova.",
    supportTitle: "Se ti pesa molto, o se non ti senti al sicuro",
    aiEyebrow: "Una seconda lettura",
    aiTitle: "Chiedi all'IA cosa vede",
    aiText:
      "Gli orari dicono solo fino a un certo punto. L'IA legge i messaggi stessi e risponde a una domanda: «C'è qualcosa di cui dovrei preoccuparmi?» Prima ti chiede chi sei tu tra i partecipanti, e se lo ricorda per la volta successiva.",
    aiCard1Title: "Gratis, sul tuo dispositivo",
    aiCard1Text:
      "L'IA sul dispositivo funziona nel tuo browser. La tua chat non lascia il tuo dispositivo.",
    aiCard2Title: "Oppure un'anteprima gratuita nel cloud",
    aiCard2Text:
      "Vengono inviati solo estratti anonimizzati: i nomi dei partecipanti alla chat vengono sostituiti e numeri di telefono, email, link e numeri di conto (IBAN) vengono rimossi. Il fornitore dell'IA non li usa per l'addestramento.",
    aiCard3Title: "Lì quando torni",
    aiCard3Text:
      "La tua chat viene salvata su questo dispositivo, così puoi riaprirla più tardi senza caricarla di nuovo. Scegli «Non salvare» se preferisci di no.",
    aiButton: "Chiedi all'IA",
    faqTitle: "Domande frequenti",
    faq1Q: "Se risponde più lentamente, vuol dire che sta perdendo interesse?",
    faq1A:
      "Da solo, no. Le risposte rallentano per tanti motivi: lavoro, esami, viaggi, salute, stress o semplicemente una nuova abitudine con il telefono. I numeri mostrano cosa è cambiato e quando. Il perché può dirtelo solo l'altra persona.",
    faq2Q: "Come viene calcolato il tempo medio di risposta?",
    faq2A:
      "Ogni volta che una persona risponde all'altra entro 24 ore, il tempo tra i due messaggi conta come una risposta, e la media viene mostrata per ciascuno. Le pause di più di un giorno contano invece come silenzi.",
    faq3Q: "Posso vedere se le risposte sono diventate più lente di recente?",
    faq3A:
      "Questa pagina mostra le medie dell'intera chat e quando ci sono stati i silenzi più lunghi. Per vedere come è cambiato il numero di messaggi nel tempo, apri l'analisi completa: la sua cronologia mostra i tuoi messaggi giorno per giorno, dal primo all'ultimo.",
    faq4Q: "La mia chat viene caricata da qualche parte?",
    faq4A:
      "No. I numeri di questa pagina vengono calcolati nel tuo browser, sul tuo dispositivo. La chat viene salvata su questo dispositivo per poterla riaprire in seguito, e puoi scegliere di non salvarla, o di dimenticarla, in qualsiasi momento. Solo se scegli l'IA nel cloud, compresa l'anteprima gratuita, vengono inviati estratti anonimizzati: nomi dei partecipanti sostituiti, numeri di telefono, email, link e numeri di conto (IBAN) rimossi. Il fornitore dell'IA non li usa per l'addestramento.",
    faq5Q: "Dovrei mostrare questi numeri all'altra persona?",
    faq5A:
      "Ti suggeriamo di partire da come ti senti. Le statistiche possono sembrare un'accusa, mentre un semplice «Mi mancano le nostre chiacchierate, va tutto bene?» invita a una risposta sincera.",
    faq6Q: "Con quali chat funziona?",
    faq6A:
      "Con qualsiasi chat di WhatsApp che esporti, da iPhone o Android, a due o di gruppo, in qualsiasi lingua. Esportala senza media e trascina il file .zip o .txt nel riquadro in cima a questa pagina.",
    ctaTitle: "Guarda cosa è cambiato davvero",
    ctaButton: "Controlla la tua chat",
    ctaNote: "Gratis · Nessun account · Calcolato sul tuo dispositivo",
    disclaimer:
      "WhatsAnalyze è un progetto indipendente, non affiliato a WhatsApp o Meta. I numeri descrivono schemi in una chat. Non possono dirti cosa prova o cosa vuole qualcuno, e non sostituiscono una vera conversazione.",
  },
  toolsChatHeatmap: {
    seoTitle: "Orari di punta e mappa termica 24h WhatsApp – WhatsAnalyze",
    seoDescription:
      "Analizza quando le tue chat di WhatsApp raggiungono il picco nelle 24 ore. Confronta giorno e notte 100% nel browser in totale privacy.",
    ogTitle: "Orari di punta e mappa termica 24h WhatsApp – WhatsAnalyze",
    ogDescription:
      "Scopri le fasce orarie più attive e la distribuzione giorno/notte delle tue conversazioni senza caricare file.",
    heroEyebrow: "Strumento WhatsApp gratuito",
    heroTitle: "Orari di punta e mappa termica 24h WhatsApp",
    heroSubtitle: "Trova le ore più attive e scopri quanto scrivete di notte.",
    heroNote: "Gratis · Senza account",
    reportEyebrow: "Metriche di attività",
    reportTitle: "Rapporto attività nelle 24 ore e mappa termica",
    reportText:
      "Calcolato direttamente dai timestamp nella memoria locale del tuo browser.",
    metricPeakHour: "ORA DI PUNTA",
    metricPeakDay: "GIORNO PIÙ ATTIVO",
    metricDaytime: "ATTIVITÀ DIURNA",
    metricNighttime: "ATTIVITÀ NOTTURNA",
    captionPeakCount: "{count} messaggi nell'ora di punta",
    captionPeakDayPct: "{pct}% di tutti i messaggi",
    captionDayHours: "6:00 – 22:00",
    captionNightHours: "22:00 – 6:00",
    chartTitle: "Distribuzione dell'attività nelle 24 ore",
    chartSubtitle: "Messaggi complessivi inviati per ora del giorno",
    participantsTitle: "Ripartizione giorno/notte per partecipante",
    participantsCount: "{count} PARTECIPANTI",
    colParticipant: "Partecipante",
    colPeakHour: "Ora di punta",
    colDayShare: "Percentuale diurna",
    colNightShare: "Percentuale notturna",
    colTotal: "Messaggi totali",
    hookEyebrow: "Oltre gli orari di punta",
    hookTitle: "Esplora grafici annuali e velocità di risposta",
    hookText:
      "WhatsAnalyze trasforma l'intera conversazione in grafici interattivi e una storia Wrapped pronta da condividere. 100% privato.",
    hookButton: "Avvia l'analizzatore completo di WhatsApp →",
    hookNote: "Passaggio immediato · Nessun nuovo caricamento · Gratuito",
    stepsEyebrow: "Guida passo dopo passo",
    stepsTitle: "Come analizzare gli orari della tua chat",
    step1Title: "Esporta la chat di WhatsApp",
    step1Text:
      "Apri la chat, tocca il nome in alto, seleziona 'Esporta chat' e scegli 'Senza file multimediali'.",
    step2Title: "Rilascia il file qui",
    step2Text:
      "Trascina il file .txt o .zip nel riquadro in alto. L'elaborazione oraria richiede pochi millisecondi.",
    step3Title: "Esplora la mappa termica",
    step3Text:
      "Visualizza le ore di punta e scopri chi invia messaggi a notte fonda.",
    guideLink: "Guida dettagliata all'esportazione di WhatsApp",
    faqTitle: "Domande frequenti",
    faq1Q: "Come sono definite le fasce diurna e notturna?",
    faq1A:
      "La fascia diurna va dalle 6:00 alle 22:00. La fascia notturna copre dalle 22:00 alle 6:00.",
    faq2Q: "Tiene conto del fuso orario?",
    faq2A:
      "Gli orari del file rispecchiano il fuso orario del dispositivo da cui è stata effettuata l'esportazione.",
    faq3Q: "Posso vedere chi scrive di più di notte?",
    faq3A:
      "Sì. La tabella riporta per ciascun partecipante la percentuale precisa di messaggi diurni e notturni.",
    faq4Q: "I dati lasciano il mio dispositivo?",
    faq4A: "No. Tutto il calcolo avviene localmente nella memoria del browser.",
    ctaTitle: "Pronto a scoprire le vostre ore più attive?",
    ctaButton: "Analizza gli orari adesso",
    ctaNote:
      "100% privato · Nessun caricamento su server · Nessuna registrazione",
    disclaimer:
      "WhatsAnalyze è un progetto open source indipendente e non è affiliato, approvato o sponsorizzato da WhatsApp o Meta.",
  },
  situationWhatToReply: {
    exampleCtaButton: "Carica tutta la chat",
    exampleStart: "Ottieni la tua risposta",
    forLabel: "Da chi arriva?",
    for_partner: "Partner",
    for_friend: "Amicizia",
    for_family: "Famiglia",
    for_work: "Lavoro",
    for_other: "Altro",
    exampleWholeChat: "Con tutta la chat",
    againText:
      "Questa risposta conosceva un solo messaggio. Con tutta la chat sa cosa è successo tra voi e come scrivi di solito.",
    wholeChat1: "Più precisa: sa cosa è successo tra voi",
    wholeChat2: "Nel tuo stile: scrive come scrivi di solito",
    wholeChat3: "Più adatta: sa come reagisce l'altra persona",
    upsellTitle: "Vuoi caricare tutta la chat?",
    upsellYes: "Sì, carica la chat",
    upsellNo: "No, solo questo messaggio",
    pastePro: "Più risposte con Pro",
    pasteAgain: "Un'altra versione",
    pasteCopied: "Copiato ✓",
    pasteCopy: "Copia",
    pasteDraftToggle: "Ho già una bozza",
    pasteMessageLabel: "Il messaggio (o i messaggi) che hai ricevuto",
    pasteMessagePlaceholder: "Incolla qui il messaggio",
    pasteDraftLabel: "La tua bozza (facoltativa)",
    pasteDraftPlaceholder: "Cosa vorresti dire, più o meno",
    pasteButton: "Suggerisci una risposta",
    mode_paste: "Incolla un messaggio",
    mode_chat: "Tutta la chat",
    chatMessages: "{n} messaggi",
    chatChange: "Cambia",
    pasteThinking: "Sto scrivendo una risposta…",
    pasteNote:
      "Nomi dei mittenti, numeri, email e link vengono tolti prima. Qualche risposta gratis al giorno.",
    navLabel: "Cosa rispondere?",
    seoTitle:
      "Cosa rispondere? Incolla il messaggio e ricevi una risposta – WhatsAnalyze",
    seoDescription:
      "Incolla il messaggio che hai ricevuto e ottieni subito una risposta suggerita, senza esportare la chat. Aggiungi la tua bozza e l'IA la rende più calma e chiara. Per una risposta che conosce tutta la tua chat WhatsApp, carica la chat.",
    ogTitle: "Cosa rispondere? Incolla il messaggio e ricevi una risposta",
    ogDescription:
      "Incolla il messaggio che hai ricevuto e ottieni subito una risposta suggerita, senza esportare la chat. Aggiungi la tua bozza e l'IA la rende più calma e chiara. Per una risposta che conosce tutta la tua chat WhatsApp, carica la chat.",
    heroTitle: "Cosa rispondere?",
    heroSubtitle:
      "Incolla il messaggio e ricevi una risposta pronta da inviare.",
    offerChat: "Aiuto per rispondere a {name}",
    offerGroup: "Aiuto per rispondere in {name}",
    exampleBadge: "Esempi · tutte le persone sono inventate",
    exampleHeading: "Ecco come può essere una risposta",
    exampleReplyLabel: "Risposta suggerita",
    faqTitle: "Domande sull'aiuto per rispondere",
    privacyLine:
      "La chat viene letta nel tuo browser e salvata solo su questo dispositivo.",
    faq1Q: "Cosa posso rispondere a questo messaggio?",
    faq1A:
      "Incolla il messaggio che hai ricevuto e ottieni una risposta da inviare, con una breve spiegazione. Aggiungi la tua bozza e te la restituisce più calma e chiara.",
    faq2Q: "È gratis?",
    faq2A:
      "Sì: alcune risposte a un messaggio incollato sono gratis ogni giorno, e anche alcune da tutta la chat. Pro ({price} al mese) te ne dà di più.",
    faq3Q: "Il mio messaggio o la mia chat vengono caricati?",
    faq3A:
      "Incollando, si inviano solo il messaggio e la tua bozza, prima tolti i nomi di chi scrive, numeri, email e link. Una chat intera viene letta nel tuo browser e all’IA nel cloud vanno solo estratti anonimizzati; il fornitore non ci si addestra. Per non tenerla su questo dispositivo, scegli «{dontKeep}» in «{chat}».",
    faq4Q: "E se il messaggio riguarda qualcosa di serio?",
    faq4A:
      "Se un messaggio o la tua bozza fa pensare ad abusi, minacce o autolesionismo, non viene scritta nessuna risposta. {support}",
    faq5Q: "Devo esportare la chat?",
    faq5A:
      "No. Incolla il messaggio e ricevi subito una risposta. Carica tutta la chat se vuoi risposte nel tuo stile che sanno cosa è successo tra voi.",
    ctaTitle: "Trova le parole, poi falle tue",
    ctaButton: "Incolla un messaggio",
    disclaimer:
      "WhatsAnalyze è un progetto indipendente, non affiliato a WhatsApp o Meta. I suggerimenti del coach servono a riflettere e non sono una consulenza professionale.",
  },
  pageNameMessages: "Contatore di messaggi e righe WhatsApp",
  pageNameWords: "Contatore di parole e vocabolario WhatsApp",
  pageNameHeatmap: "Orari di punta e mappa termica 24h WhatsApp",
  brandonPromo: {
    navLabel: "Codice promozionale What Brandon Thinks",
    seoTitle:
      "Codice promo What Brandon Thinks {year}: cosa funziona davvero – WhatsAnalyze",
    seoDescription:
      "Cerchi un codice promo What Brandon Thinks? Non abbiamo trovato nessun codice pubblico valido. Ecco cosa fa davvero risparmiare: un'analisi IA della chat gratuita, e Pro a {intro} il primo mese invece di {price}.",
    heroTitle:
      "Cerchi un codice promo What Brandon Thinks? Ecco un'offerta migliore.",
    heroSubtitle:
      "Non abbiamo trovato un codice pubblico What Brandon Thinks che funzioni, e quelli dei siti di coupon non sono verificati. WhatsAnalyze legge la tua chat con l'IA gratis, e Pro costa solo {intro} il primo mese.",
    heroCta: "Oppure prova prima l'analisi IA gratuita",
    heroNote:
      "Nessun codice · Nessun account · In modalità gratuita la tua chat non lascia mai il dispositivo",
    dealLabel: "Nessun codice necessario",
    dealTitle: "Primo mese di WhatsAnalyze Pro",
    dealOff: "−{percent}%",
    dealTerms:
      "Poi {price}/mese, disdici quando vuoi. Applicato automaticamente al pagamento.",
    dealButton: "Pro a {intro}",
    dealPdf:
      "Vuoi solo il PDF? Il PDF completo della chat costa {pdf} invece di {pdfList}, una volta sola.",
    optionsEyebrow: "Le tue opzioni",
    optionsTitle: "Modi per pagare meno, o niente",
    optionsText:
      "Nessun codice segreto. Questi sono i modi che abbiamo potuto verificare, dal più economico.",
    option1Title: "Analisi IA gratuita su WhatsAnalyze",
    option1Text:
      "L'atmosfera della tua chat, chi si impegna, i vostri argomenti ricorrenti. Funziona nel tuo browser: gratis, senza account, senza limiti di chat.",
    option2Title: "Pro a {intro} il primo mese",
    option2Text:
      "L'analisi IA cloud più approfondita ed esportazioni PDF illimitate, con il {percent}% di sconto sul primo mese. Niente da copiare o inserire.",
    option2Link: "Scopri Pro",
    option1Link: "Provalo gratis",
    option3Title: "L'anteprima gratuita di What Brandon Thinks",
    option3Text:
      "Il suo sito mostra parte del tuo report prima del pagamento. Non serve un codice per questo.",
    option4Title: "Il programma referral di What Brandon Thinks",
    option4Text:
      "Secondo le sue FAQ, ricevi un report gratuito per ogni amico che sblocca il suo.",
    uploadTitle: "Inizia con l'analisi gratuita",
    faqTitle: "Domande sui codici promo",
    faq1Q: "Esiste un codice promo What Brandon Thinks?",
    faq1A:
      "Non abbiamo trovato un codice pubblico che funzioni. Non ce n'è nessuno sul suo sito, e i codici elencati sui siti di coupon non sono verificati. I modi per pagare meno che abbiamo potuto confermare sono la sua anteprima gratuita e il suo programma referral, oppure un'alternativa gratuita come WhatsAnalyze.",
    faq2Q: "Mi serve un codice per lo sconto di WhatsAnalyze?",
    faq2A:
      "No. Il primo mese di Pro costa {intro} invece di {price}, e il pagamento lo applica automaticamente. Niente da copiare o inserire.",
    faq3Q: "Cosa succede dopo il primo mese?",
    faq3A:
      "Pro si rinnova a {price}/mese. Puoi disdire in qualsiasi momento prima del rinnovo.",
    faq4Q: "WhatsAnalyze è gratis senza Pro?",
    faq4A:
      "Sì. Le statistiche della chat e l'analisi IA sul dispositivo sono gratuite, senza account e senza limiti sul numero di chat analizzate. Pro aggiunge l'IA cloud più approfondita ed esportazioni PDF illimitate.",
    compareLink: "Confronta WhatsAnalyze e What Brandon Thinks fianco a fianco",
    ctaTitle: "Salta la caccia al codice: Pro a {intro}",
    ctaNote: "Nessun codice necessario · Disdici quando vuoi",
  },
  rating: "La valutazione è obbligatoria",
  email: "L'e-mail deve essere valida",
  name: "Il nome è obbligatorio",
  messageReceived: "Abbiamo ricevuto il tuo messaggio!",
  cardText:
    "Hai un feedback per noi? Qualcosa non ha funzionato? Hai suggerimenti per migliorare? Faccelo sapere!",
  writeUs: "Scrivici!",
  // The chat viewer (pages/tools/chat-viewer.vue)
  toolsChatViewer: {
    seoTitle: "Lettore di chat WhatsApp: apri, leggi e cerca nella chat",
    seoDescription:
      "Apri una chat WhatsApp esportata (.txt o .zip) e leggila come nell'app. Cerca in tutti i messaggi, filtra per persona o data. Gratis, sul tuo dispositivo.",
    heroTitle: "Apri e leggi una chat WhatsApp esportata",
    heroSubtitle:
      "Trascina qui il file .txt o .zip. Leggi la chat come nell'app, cerca e vai a qualsiasi giorno.",
    chatLabel: "Messaggi di questa chat",
    search: "Cerca nella chat",
    clearSearch: "Cancella la ricerca",
    searching: "Ricerca in corso…",
    hits: "{current} di {total}",
    noHits: "Nessun risultato",
    next: "Risultato successivo",
    previous: "Risultato precedente",
    showList: "Mostra elenco",
    hideList: "Nascondi elenco",
    results: "Risultati della ricerca",
    filter: "Filtra",
    person: "Persona",
    everyone: "Tutti",
    from: "Dal",
    to: "Al",
    media: "Foto e video",
    links: "Link",
    voice: "Messaggi vocali",
    documents: "Documenti",
    show: "Mostra i messaggi",
    clearFilters: "Togli i filtri",
    jump: "Vai a una data",
    count: "{count} messaggi",
    countFiltered: "{count} di {total} messaggi",
    wholeChat: "Tutta la chat in",
    pdf: "PDF",
    court: "Per il tribunale",
    nothing: "Nessun messaggio con “{query}”",
    nothingFiltered: "Nessun messaggio corrisponde a questi filtri",
    filtersOn: "La ricerca ha incluso solo i messaggi filtrati.",
    voiceNotSearched:
      "1 messaggio vocale è rimasto fuori: la ricerca trova solo testo. | {n} messaggi vocali sono rimasti fuori: la ricerca trova solo testo.",
    featuresTitle: "Che cosa puoi fare",
    feature1Title: "Leggere come nell'app",
    feature1Text:
      "I messaggi nelle nuvolette, con il giorno sopra. Ci sono anche foto e messaggi vocali, se hai esportato la chat con i media.",
    feature2Title: "Trovare proprio quel messaggio",
    feature2Text:
      "Ogni risultato è evidenziato ed elencato con autore e data. Toccalo per andarci.",
    feature3Title: "Restringere",
    feature3Text:
      "Mostra una persona, un periodo o solo foto, link, messaggi vocali o documenti.",
    faqTitle: "Domande su come aprire una chat",
    faq1Q: "Come apro il file .txt di una chat WhatsApp?",
    faq1A:
      "Scegli qui sopra il file .txt, oppure lo .zip così come l'ha salvato WhatsApp. Non serve estrarlo.",
    faq2Q: "Posso vedere le foto e i messaggi vocali?",
    faq2A:
      "Sì, se hai esportato la chat con i media. In quel caso scegli lo .zip: contiene le foto e i messaggi vocali. Un'esportazione senza media ha solo il testo.",
    faq3Q: "La mia chat viene caricata online?",
    faq3A:
      "No. Il file viene letto nel tuo browser. La chat è salvata solo su questo dispositivo, così puoi riaprirla, e puoi eliminarla quando vuoi.",
    faq4Q: "Apre solo chat WhatsApp?",
    faq4A:
      "No. Apre anche le esportazioni di Signal, Telegram, Messenger, Instagram, LINE e KakaoTalk.",
    guideLink: "Come esportare una chat WhatsApp",
    ctaTitle: "Trova il messaggio che cerchi",
    ctaButton: "Apri la mia chat",
    ctaNote:
      "100% privato · Nessun caricamento su server · Nessuna registrazione",
    disclaimer:
      "WhatsAnalyze è un progetto open source indipendente e non è affiliato, approvato o sponsorizzato da WhatsApp o Meta.",
  },
  // "Question first" (utils/questionFirst.js), a preview behind a switch
  questionFirst: {
    heading: "Vuoi capire meglio qualcuno?",
    whoTitle: "Con chi è questa chat?",
    whoText: "Poi scegli cosa vuoi sapere.",
    who_crush: "La mia cotta",
    who_partner: "La mia relazione",
    who_ex: "Il mio ex o la mia ex",
    who_friend: "Un'amicizia",
    who_family: "Famiglia",
    who_other: "Un'altra persona",
    who_group: "Una chat di gruppo",
    whatTitle: "Cosa vuoi sapere?",
    whatText: "Scegline fino a {n}.",
    proAll: "Con Pro ricevi subito tutte le risposte.",
    youWant: "Vuoi sapere:",
    fileRead:
      "Il tuo file viene letto su questo dispositivo. Il testo della chat viene inviato solo se fai una domanda all'IA.",
    asking:
      "Se fai la domanda, il testo della chat viene inviato all'IA (Anthropic o OpenAI).",
    amount:
      "Se la chat è breve, è tutto il testo; se è più lunga, sono estratti dall'intera chat.",
    replaced:
      "Prima, il tuo dispositivo sostituisce i nomi di chi scrive nella chat, i numeri di telefono, le e-mail e i link. Gli altri nomi nei messaggi restano.",
    stored:
      "Non conserviamo la tua chat e il fornitore non la usa per l'addestramento.",
    saved:
      "La tua chat viene salvata solo su questo dispositivo, così puoi tornarci, e mai sui nostri server. Un link di condivisione salva una copia crittografata dei risultati, mai la chat stessa. Puoi rimuovere le chat salvate in qualsiasi momento.",
    howTitle: "Cosa può leggere l'IA",
    cloudCon:
      "Il testo della tua chat lascia il tuo dispositivo: lo elabora il nostro fornitore di IA (Anthropic o OpenAI)",
    choose:
      "L'IA cloud funziona su qualsiasi telefono e dà le risposte più approfondite.",
    choosePrivate:
      "Preferisci che nulla lasci il tuo dispositivo? Usa la modalità privata qui sotto.",
    free_pro:
      "Hai usato le tue {n} risposte gratuite: per la prossima serve Pro.",
    free_tomorrow: "La tua prossima risposta gratuita è domani.",
    free_tomorrowLast: "La tua ultima risposta gratuita è domani.",
    free_first:
      "Oggi una risposta è gratuita, domani la prossima e dopodomani l'ultima.",
    free_second: "Oggi una risposta è gratuita, e domani un'altra.",
    free_last: "Oggi una risposta è gratuita, l'ultima per te.",
    uses: "Con questa domanda usi la risposta gratuita di oggi. La prossima è domani.",
    usesLast:
      "Con questa domanda usi la tua ultima risposta gratuita. Poi serve Pro.",
    nowWithPro: "Con Pro puoi chiedere subito.",
    alsoList: "Anche nella tua lista",
    messagesTitle: "I vostri messaggi nel tempo",
    messagesNote: "Messaggi al giorno, contati sul tuo dispositivo.",
    startsTitle: "Chi scrive per primo",
    startsNote:
      "Conversazioni iniziate da ciascuno dopo almeno 6 ore di silenzio. Contate sul tuo dispositivo. Il primo e l'ultimo punto possono coprire meno tempo degli altri.",
    startsLine: "{name} ha iniziato {n} conversazioni su {all}.",
    repliesTitle: "Quanto velocemente rispondete",
    repliesNote:
      "Tempo di risposta abituale, fino a 24 ore. Calcolato sul tuo dispositivo.",
    repliesLine: "{name}: di solito {time}",
    needsOwnChat:
      "Per questa domanda serve la tua chat: le risposte dell'esempio sono state scritte in anticipo.",
    chartOnly:
      "Da solo questo non risponde alla tua domanda. L'IA legge anche i messaggi stessi.",
    aiReads: "Per rispondere, l'IA legge i messaggi stessi.",
    seeMine: "Vedi la mia risposta",
    getMine: "Ottieni la mia risposta",
    getFree: "Ottieni la risposta gratuita di oggi",
    getPro: "Ottieni subito la mia risposta con Pro",
    needsYours: "Serve la tua chat",
    freeToday: "Gratis oggi",
    freeTomorrow: "Gratis domani",
    withPro: "Con Pro",
    askThis: "Fai questa domanda ora",
    notNow: "Non ora",
    sampleCan: "L'esempio può rispondere a",
    seeAnswer: "Vedi risposta",
    yourQuestions: "Le tue domande",
    answered: "✓ Risposta pronta",
    open: "In attesa",
    androidShare:
      "<span>Nella vista di condivisione salva il file, ad esempio su <b>Google Drive</b>, oppure invialo a te stesso via <b>e-mail</b>.</span>",
    androidInstall:
      "Facoltativo: aggiungi WhatsAnalyze alla schermata Home dal menu di Chrome e la prossima volta potrai condividere una chat direttamente.",
    q1: "Quale dei miei messaggi ha reso più felice l'altra persona?",
    q1_name: "Quale dei miei messaggi ha reso più felice {name}?",
    q2: "Piaccio all'altra persona?",
    q2_name: "Piaccio a {name}?",
    q4: "L'altra persona sta perdendo interesse?",
    q4_name: "{name} sta perdendo interesse?",
    q6: "Come posso sorprendere l'altra persona?",
    q6_name: "Come posso sorprendere {name}?",
    q7: "Come possiamo parlarci meglio?",
    q7_name: "Come possiamo parlarci meglio io e {name}?",
    q8: "Per cosa litighiamo sempre, e come possiamo smettere?",
    q8_name:
      "Per cosa litighiamo sempre io e {name}, e come possiamo smettere?",
    q11: "Cosa posso imparare da questo e fare diversamente?",
    q12: "Come riconquisto l'altra persona?",
    q12_name: "Come riconquisto {name}?",
    q13: "Dovrei riscrivere all'altra persona?",
    q13_name: "Dovrei riscrivere a {name}?",
    q14: "Quando ha iniziato ad andare male?",
    q15: "Cosa rende speciale la nostra amicizia?",
    q15_name: "Cosa rende speciale la mia amicizia con {name}?",
    q16: "Questa amicizia è a senso unico?",
    q16_name: "La mia amicizia con {name} è a senso unico?",
    q17: "L'altra persona è infastidita da me?",
    q17_name: "Sto infastidendo {name}?",
    q18: "Come posso avvicinarmi di più all'altra persona?",
    q18_name: "Come posso avvicinarmi di più a {name}?",
    q19: "Dove ci fraintendiamo?",
    q19_name: "Dove ci fraintendiamo io e {name}?",
    q21: "Cosa pensa davvero di me l'altra persona?",
    q21_name: "Cosa pensa davvero {name} di me?",
    q22: "C'è qualcosa di cui dovrei preoccuparmi?",
    q23: "Quale sarebbe un bel regalo per l'altra persona?",
    q23_name: "Quale sarebbe un bel regalo per {name}?",
    q25: "Come posso comunicare meglio?",
    q31: "Chi tiene vivo il gruppo?",
    q32: "Che ruolo ho nel gruppo?",
    q33: "Chi va più d'accordo qui?",
    q34: "Il gruppo si sta spegnendo piano piano?",
    otherLabel: "Chi è? (facoltativo)",
    nothing: "Niente in particolare",
    peopleTitle: "Chi scrive quanto",
    peopleNote: "Messaggi per persona, contati sul tuo dispositivo.",
  },
};
