export default {
  // The document title is the one piece of every page that was never
  // localised: /de/ and /fr/ shipped English titles into Google's index.
  seo: {
    aboutDescription:
      "Qui fait WhatsAnalyze : un groupe d'amis d'université qui a créé un analyseur de conversations qui lit votre chat sur votre appareil.",
    homeTitle: "WhatsAnalyze - L'analyseur de conversations WhatsApp",
    homeDescription:
      "L'analyseur WhatsApp le plus populaire. Découvrez les statistiques de vos conversations et exportez votre chat en PDF sans envoyer vos données.",
    exportGuideTitle:
      "Exporter une discussion WhatsApp : iPhone, Android, Web, PDF",
    exportGuideDescription:
      "Exportez une discussion WhatsApp sur iPhone, Android ou WhatsApp Web : ce que fait « Exporter la discussion », si quelqu'un est prévenu et que faire s'il manque.",
    pdfGuideTitle: "Exporter une discussion WhatsApp en PDF et l'imprimer",
    pdfGuideDescription:
      "Transformez une discussion WhatsApp exportée en PDF avec tous les messages, les photos et des statistiques. Créé dans votre navigateur, sans envoi. Aperçu gratuit.",
    signalTitle: "WhatsAnalyze - Comment passer de WhatsApp à Signal",
    signalDescription:
      "Passez de WhatsApp à Signal, transférez vos groupes et créez des sauvegardes.",
    signalGuideTitle: "Exporter une conversation Signal sur iPhone ou Android",
    signalGuideDescription:
      "Exporte tes conversations Signal avec ou sans médias, puis ouvre le fichier pour voir les statistiques, utiliser l’IA ou créer un PDF.",
    signalAnalyzerTitle:
      "Analyseur de conversations Signal – Statistiques, IA et PDF – WhatsAnalyze",
    signalAnalyzerDescription:
      "Ouvre ton export Signal. Consulte l’activité, les mots et les émojis, pose une question à l’IA ou crée un PDF.",
  },
  signalPages: {
    navAnalyzer: "Analyseur de conversations Signal",
    dropTitle: "Glisse ton export Signal ici",
    checkedNote: "Étapes mises à jour le {date}",
    nextText:
      "Signal exporte toutes les conversations disponibles. Ouvre le fichier dans ton navigateur et choisis une conversation. Garde le main.jsonl ou le ZIP original privé : le choix ne retire pas les autres conversations.",
    ctaNote:
      "Lecture dans ton navigateur · ZIP ou main.jsonl · Statistiques gratuites",
    nextTitle: "Puis choisissez ce que vous voulez voir",
  },
  exportGuidePage: {
    compareEyebrow: "Autres outils",
    compareTitle: "WhatsAnalyze comparé à d'autres outils",
    compareText:
      "Après l'export, beaucoup regardent aussi ces outils. Ce que chacun lit, si votre discussion reste sur votre appareil, ce que vous obtenez et ce que ça coûte.",
    compareBrandonLink: "WhatsAnalyze et What Brandon Thinks en détail",
    compareSourceLead: "D'après les pages de chaque outil, lues le {date} :",
    compare: {
      reads: {
        label: "Lit",
        us: "L'export de WhatsApp lui-même (.zip ou .txt)",
        exporter:
          "Surtout la base de données WhatsApp du téléphone (Android, avec sa clé) ou une sauvegarde d'iPhone faite sur ordinateur",
        chatgpt: "Un export que vous envoyez",
        brandon: "Un export ou un enregistrement d'écran que vous envoyez",
        chatstats: "Un export que vous envoyez",
      },
      local: {
        label: "La discussion reste sur votre appareil",
        us: "Oui. Seule l'IA dans le cloud, si vous la choisissez, reçoit des extraits anonymisés, traités par Anthropic ou OpenAI",
        exporter: "Oui : vous le lancez sur votre propre ordinateur",
        chatgpt:
          "Non : envoyée à OpenAI. Avec Free, Plus et Pro, elle peut servir à entraîner les modèles si vous ne le désactivez pas",
        brandon:
          "Non : envoyée sur ses serveurs, supprimée dans les 7 jours après votre dernier rapport",
        chatstats:
          "Non : envoyée sur ses serveurs. Résumés IA par Claude, GPT ou Grok",
      },
      gets: {
        label: "Ce que vous obtenez",
        us: "Statistiques, réponses de l'IA sur la discussion, la discussion en PDF, un PDF de preuve judiciaire",
        exporter: "Votre historique en HTML, JSON ou texte",
        chatgpt: "Des réponses à vos questions sur la discussion",
        brandon: "Un rapport avec l'avis d'une IA sur votre discussion",
        chatstats: "Statistiques, cartes d'activité et résumés IA",
      },
      price: {
        label: "Prix",
        us: "Statistiques et IA sur l'appareil gratuites. PDF {pdfPrice} en achat unique, Pro {proPrice} par mois",
        exporter: "Gratuit et open source (licence MIT)",
        chatgpt: "Offre Free : 3 fichiers envoyés par jour",
        brandon:
          "Pas de prix unique : dépend du pays et de la discussion, affiché avant de payer",
        chatstats:
          "Gratuit : 3 discussions envoyées. Offres payantes dès 5 $ par mois",
      },
    },
    heroCta: "Déjà exporté ? Ouvrez votre discussion",
    checkedNote: "Étapes vérifiées le {date} sur les Pages d'aide WhatsApp",
    phoneTitle: "Pas à pas sur iPhone et Android",
    explainerCta: "Vous avez le fichier ? Ouvrez-le ici",
    computerLink:
      "Sur ordinateur ? Les étapes pour WhatsApp Web, Windows et Mac",
    nextEyebrow: "Étape suivante",
    nextTitle: "Ouvrez votre export ici même",
    nextText:
      "Déposez ci-dessous le fichier .zip ou .txt. Il est lu dans votre navigateur et reste sur votre appareil, sauf si vous interrogez l'IA dans le cloud ou partagez la conversation. Choisissez ensuite ce que vous voulez voir.",
    cardOpen: "Ouvrir",
    cardContinue: "Continuer avec cette discussion",
    cardStatsTitle: "Statistiques de la discussion",
    cardStatsText:
      "Qui écrit le plus, à quelles heures, les mots et emojis les plus utilisés. Gratuit.",
    cardAiTitle: "Analyse de conversation par IA",
    cardAiText:
      "L'IA répond à votre question sur la discussion : qui fait le plus d'efforts, l'ambiance, les sujets récurrents. Sur votre appareil ou anonymisée dans le cloud.",
    cardPdfTitle: "Discussion en PDF",
    cardPdfText:
      "Toute la conversation dans un PDF à imprimer, avec les photos si vous les avez exportées. Aperçu gratuit, PDF complet {price} en achat unique.",
    cardCourtTitle: "PDF de preuve judiciaire",
    cardCourtText:
      "Lignes numérotées, horodatages exacts et empreinte SHA-256, pour les avocats et les tribunaux.",
    ctaTitle: "Votre export est prêt ? Ouvrez-le ici",
    ctaButton: "Ouvrir mon fichier",
    ctaNote: "Lu dans votre navigateur · .zip ou .txt · Statistiques gratuites",
  },
  pdfPage: {
    navLabel: "Discussion WhatsApp en PDF",
    heroTitle: "Exporter une discussion WhatsApp en PDF",
    heroSubtitle: "Comme votre conversation sur votre téléphone, mais en PDF.",
    heroCta: "Créer mon PDF",
    heroNote:
      "Aperçu gratuit · PDF complet {price} en achat unique · Sans compte",
    exampleAlt:
      "Pages d'un PDF créé à partir d'une discussion WhatsApp d'exemple",
    uploadTitle: "Déposez votre export, obtenez le PDF",
    uploadText:
      "Ouvrez un export de WhatsApp, Signal, Telegram, Facebook Messenger, Instagram, LINE ou KakaoTalk. Le PDF est créé dans votre navigateur.",
    guideLink: "Pas encore d'export ? Comment exporter une discussion WhatsApp",
    contentsEyebrow: "Ce qu'il contient",
    contentsTitle: "Votre discussion, telle que vous la connaissez",
    card1Title: "Toute la conversation",
    card1Text:
      "Chaque message avec son expéditeur, sa date et son heure, dans l'ordre, et les photos à côté si vous avez exporté avec les médias.",
    card2Title: "Comme sur votre téléphone",
    card2Text:
      "Choisissez iPhone ou Android, clair ou sombre. Les bulles, les séparateurs de jour et les heures ressemblent à ce que vous connaissez.",
    card3Title: "Pensé pour le papier",
    card3Text:
      "Un style économe en encre pour l'impression, des numéros de page sur chaque feuille et un bouton Imprimer qui envoie la discussion directement à votre imprimante.",
    stepsTitle: "En trois étapes",
    step1Title: "Exportez la discussion",
    step1Text:
      "Dans WhatsApp, ouvrez la discussion et choisissez « Exporter la discussion ». Joignez les médias si le PDF doit montrer les photos.",
    step2Title: "Déposez-la ici",
    step2Text:
      "Le .zip ou le .txt s'ouvre dans votre navigateur, rien n'est envoyé.",
    step3Title: "Téléchargez le PDF",
    step3Text:
      "L'aperçu avec les 100 premiers messages est gratuit. La discussion complète coûte {price}, en achat unique.",
    courtEyebrow: "Pour les avocats et les tribunaux",
    courtTitle: "Besoin de la discussion comme preuve ?",
    courtText:
      "Le PDF de preuve judiciaire est une transcription sobre en noir et blanc : lignes numérotées, horodatages exacts, empreinte SHA-256 de votre export et liste des pièces.",
    courtButton: "PDF de preuve judiciaire",
    faqTitle: "Questions sur le PDF",
    faq1Q: "WhatsApp peut-il exporter une discussion en PDF ?",
    faq1A:
      "Non. WhatsApp exporte une discussion sous forme de fichier .zip ou .txt. WhatsAnalyze en fait un PDF, dans votre navigateur.",
    faq2Q: "Est-ce gratuit ?",
    faq2A:
      "L'aperçu avec les 100 premiers messages est gratuit. Le PDF complet de toute la discussion coûte {price} en achat unique, et avec Pro vous en téléchargez autant que vous voulez.",
    faq3Q: "Ma discussion est-elle envoyée quelque part ?",
    faq3A:
      "Non. Le fichier est lu et le PDF créé dans votre navigateur. Le paiement du PDF complet passe par Stripe, et votre discussion n'en fait pas partie.",
    faq4Q: "Les photos sont-elles incluses ?",
    faq4A:
      "Oui, si vous exportez la discussion avec les médias : les photos apparaissent dans le PDF à côté de leurs messages. Sans médias, vous obtenez un PDF du texte.",
    faq5Q: "Ça marche avec les groupes et sur iPhone ?",
    faq5A:
      "Oui. Toute discussion individuelle ou de groupe, exportée depuis iPhone, Android, WhatsApp Web, Windows ou Mac.",
    faq6Q: "Comment imprimer une discussion WhatsApp ?",
    faq6A:
      "Exportez la discussion, ouvrez le fichier ici et choisissez Imprimer : votre imprimante reçoit les mêmes pages que le PDF. Les 100 premiers messages s'impriment gratuitement, et le style économe en encre est pensé pour le papier.",
    faq7Q:
      "Comment enregistrer une discussion WhatsApp en PDF sur mon téléphone ?",
    faq7A:
      "Dans WhatsApp, ouvrez la discussion, choisissez Exporter la discussion et enregistrez le fichier sur votre téléphone. Ouvrez ensuite cette page dans son navigateur, choisissez le fichier et enregistrez le PDF. Aucune application n'est nécessaire.",
    ctaTitle: "Votre discussion en PDF",
    ctaButton: "Créer mon PDF",
    ctaNote: "Aperçu gratuit · Créé dans votre navigateur",
    analysisLink:
      "Vous voulez aussi des graphiques et des statistiques ? Obtenez le PDF de l'analyse",
  },
  pdfTool: {
    styleTitle: "Style",
    style: {
      iphone_light: "iPhone clair",
      iphone_dark: "iPhone sombre",
      android_light: "Android clair",
      android_dark: "Android sombre",
      ink: "Économie d'encre",
      custom: "Personnalisé",
      romance: "Romantique",
      vintage: "Vintage",
      midnight: "Minuit",
      pastel: "Pastel",
      contrast: "Contraste élevé",
    },
    adjustTitle: "Ajuster",
    pointOfView: "Point de vue",
    pointOfViewHint:
      "Sur le téléphone de qui la discussion est vue : ses messages sont à droite.",
    textSize: "Taille du texte",
    size: {
      s: "S",
      m: "M",
      l: "L",
    },
    showTimes: "Afficher les heures",
    showMedia: "Afficher les photos",
    showNames: "Noms au-dessus des messages (groupes)",
    printPreparing: "Préparation…",
    printOpen: "Ouvrir le PDF pour imprimer",
    print: "Imprimer",
    printHint:
      "Imprime l'aperçu gratuit (100 premiers messages), exactement comme dans le PDF.",
    printHintFull: "Imprime toute la discussion, exactement comme dans le PDF.",
    previewRange: "Messages {start}–{end} sur {total}",
    previewMedia: "Première photo ou premier message vocal",
    previewPrevious: "Précédent",
    previewNext: "Suivant",
    subtitle: "{count} messages · {from} – {to}",
    previewNotice:
      "Aperçu : {shown} messages sur {total}. Le PDF complet les contient tous.",
    mediaNotLoaded:
      "Les photos ne s'affichent pas : cette discussion a été restaurée sans ses fichiers. Déposez à nouveau l'export pour les inclure.",
    // An importer's placeholders for media it can't carry (LINE, KakaoTalk).
    media: {
      photo: "Photo omise",
      video: "Vidéo omise",
      voice: "Message vocal omis",
      sticker: "Sticker omis",
      gif: "GIF omis",
      file: "Fichier omis",
      contact: "Contact omis",
      deleted: "Ce message a été supprimé",
    },
    cover: {
      eyebrow: "Discussion {app}",
      messages: "messages",
      days: "jours",
      people: "personnes",
      badge: "Aperçu gratuit · {count} premiers messages",
      footer:
        "Créé dans votre navigateur avec WhatsAnalyze. Votre discussion n'a pas été envoyée pour cela.",
    },
    outro: {
      title: "C'était l'aperçu",
      missingLabel: "messages de plus ne sont pas dans cet aperçu",
      progress: "{shown} messages affichés sur {total}",
      ctaTitle: "Obtenez toute la discussion en PDF",
      ctaText:
        "Chaque message et chaque photo, dans le style choisi. {price} une fois, sans compte ni abonnement.",
      moreTitle: "Plus de WhatsAnalyze",
      analysisTitle: "Analyse de la discussion",
      analysisText:
        "Qui écrit le plus, quand vous parlez, vos emojis et mots préférés, en graphiques.",
      aiTitle: "Analyse de discussion par IA",
      aiText:
        "Demandez ce que votre discussion dit de la relation et obtenez des réponses franches.",
      courtTitle: "PDF de preuve pour le tribunal",
      courtText:
        "Une transcription numérotée avec horodatages exacts et empreintes SHA-256, pour avocats et tribunaux.",
      wrappedTitle: "WhatsApp Wrapped",
      wrappedText:
        "Votre année en discussion, en story à partager avec ceux qui y étaient.",
      privacy:
        "Ce PDF a été créé dans votre navigateur. Votre discussion n'a pas été envoyée pour cela.",
    },
    design: {
      pro: "Pro",
      proNote:
        "Les designs Pro s'affichent ici pour que vous les essayiez. Votre PDF les reprend avec le PDF complet.",
      colorsTitle: "Vos couleurs",
      color: {
        page: "Fond",
        bubbleIn: "Ses messages",
        bubbleOut: "Vos messages",
        accent: "Accent",
      },
      backgroundTitle: "Fond",
      pattern: {
        none: "Aucun",
        dots: "Points",
        hearts: "Cœurs",
        stars: "Étoiles",
        grid: "Grille",
        waves: "Vagues",
        confetti: "Confettis",
        photo: "Votre photo",
      },
      choosePhoto: "Choisir une photo",
      dim: "Éclaircir la photo",
      coverTitle: "Couverture",
      backgroundPeek: "Cœurs, étoiles, vagues… ou votre propre photo",
      avatarsPeek: "Leurs photos au lieu des initiales",
      coverPeek: "Titre, dédicace, couleur et photo",
      coverHeading: "Titre",
      coverDedication: "Dédicace",
      coverDedicationPlaceholder: "Pour nos 5 ans",
      coverColor: "Couleur de la couverture",
      coverColorReset: "Utiliser la couleur du style",
      coverPhoto: "Photo de couverture",
      coverPhotoUpload: "Importer une photo",
      coverFaces: "Cercles de profil",
      coverFacesHint: "Initiales, ou les photos de profil que vous choisissez",
      coverFacesChoose: "Choisir les photos de profil →",
      removePhoto: "Retirer la photo",
      coverPreviewLabel: "Couverture",
      fontTitle: "Police",
      avatarsTitle: "Photos de profil",
      avatarsHint:
        "Affichées dans les cercles en haut de la discussion à la place des initiales.",
      avatarChoose: "Choisir",
      avatarUpload: "Choisir une photo de profil pour {name}",
      avatarRemove: "Retirer la photo de profil de {name}",
      bookCompact: "Compact",
      bookCompactHint:
        "Les mois avec peu de messages continuent sur la même page.",
      proDownloadNote:
        "Votre design utilise des options Pro. L'aperçu gratuit est imprimé dans l'apparence standard ; le PDF complet reprend votre design.",
      fontsHidden:
        "Les polices auxquelles il manque des lettres de cette discussion sont masquées, pour que rien ne s'imprime avec des trous.",
      font: {
        default: "Standard",
        serif: "Livre",
        rounded: "Arrondie",
        typewriter: "Machine à écrire",
      },
      book: "Mise en page livre",
      bookHint: "Un chapitre par mois, avec le mois sur chaque page.",
    },
    hideSystem:
      "Masquer les notifications WhatsApp (arrivées, appels manqués, chiffrement)",
    analysisPages: "Pages d'analyse : graphiques et anecdotes",
    analysis: {
      title: "Votre discussion en chiffres",
      perDay: "messages par jour",
      busiestDay: "jour le plus actif",
      busiestHour: "heure la plus active",
      perPerson: "Messages par personne",
      timeline: "Messages au fil du temps",
      timeOfDay: "Messages selon l'heure",
      weekdays: "Messages selon le jour",
      funFacts: "Anecdotes",
      words: "mots",
      wordsPerMessage: "mots par message",
      uniqueWords: "mots différents",
      longestMessage: "caractères dans le message le plus long",
      others: "Autres",
    },
    paper: "Papier",
    paperSize: {
      a4: "A4",
      letter: "Letter",
      a5: "A5",
    },
    dateRange: "Seulement ces jours",
    dateFrom: "Du",
    dateTo: "Au",
    dateReset: "Tous les jours",
    dateLastMonth: "Dernier mois",
    dateLast3Months: "3 derniers mois",
    dateLastYear: "Dernière année",
    resetDesign: "Réinitialiser tous les réglages",
    tabs: {
      look: "Apparence",
      design: "Design",
      content: "Contenu",
    },
    layoutTitle: "Texte et papier",
    empty:
      "Aucun message ces jours-là. Choisissez d'autres jours, ou tous, pour voir la discussion.",
    tabsLabel: "Réglages",
    previewTabsLabel: "Aperçu",
    previewRegion: "Aperçu de la discussion",
  },
  subscribePage: {
    title: "Découvrez tout ce que l'IA a trouvé dans votre conversation",
    subtitle:
      "Pro ouvre la lecture complète de l'IA pour chaque conversation : chaque personne, chaque schéma, chaque moment. Avec le coach IA et des PDF complets illimités.",
    activeTitle: "Votre abonnement est actif",
    activeSubtext:
      "Vous avez accès à toutes les fonctionnalités et aux téléchargements PDF illimités.",
    subscriptionIdLabel: "ID d'abonnement",
    emailLabel: "E-mail associé",
    validUntilLabel: "Valable jusqu'au",
    openAnalyzer: "Ouvrir l'analyseur de conversations",
    continueBack: "Reprendre là où vous étiez",
    returning: "C'est prêt — retour à votre page…",
    returningToPdf: "C'est prêt — retour à votre page pour créer votre PDF…",
    openWrapped: "Ouvrir WhatsApp Wrapped",
    managePortal: "Gérer l'abonnement",
    openingPortal: "Ouverture…",
    logout: "Se déconnecter",
    logoutConfirm: "Voulez-vous vraiment vous déconnecter ?",
    activating:
      "Paiement reçu — activation de votre abonnement en cours. Cela prend quelques secondes.",
    linkErrorHint:
      "Renouvelez ci-dessous, ou vérifiez à nouveau avec l'e-mail et l'ID d'abonnement de votre reçu.",
    planTier: "Accès Pro",
    firstMonth: "premier mois",
    followOn: "puis {price} / mois",
    billing: "Facturation",
    monthly: "Mensuel",
    yearly: "Annuel",
    yearlySave: "jusqu'à {percent} % d'économie",
    perYear: "pour un an",
    yearlyNote:
      "{month} par mois, {percent} % de moins qu'en payant chaque mois. Après cette année, {price} par mois jusqu'à l'annulation.",
    planLabel: "Formule",
    ultraTitle: "Notre IA la plus puissante",
    ultraText:
      "Tout ce que contient Pro, avec {n} analyses IA et réponses du coach par jour. Vos {strong} premières analyses de chaque jour sont rédigées par notre modèle d'IA le plus puissant.",
    ultraCta: "Passer à Ultra",
    upgradeTitle: "Essayez Ultra pour {price} le premier mois",
    upgradeText:
      "Soit {off} de réduction pour les abonnés Pro, puis {price} / mois. Votre Pro se termine à la fin du mois déjà payé et n'est pas renouvelé.",
    fromAiTitle: "Votre lecture vous attend",
    fromAiText:
      "Abonnez-vous et vous y revenez directement : le rapport complet est créé aussitôt.",
    fromPdfTitle: "Votre PDF vous attend",
    fromPdfText:
      "Abonnez-vous et vous revenez directement à votre discussion : son PDF complet est créé aussitôt.",
    aiReadingTitle: "La lecture complète de l'IA",
    aiReadingText:
      "Le profil de chaque personne et tous les schémas, sujets et moments que l'aperçu gratuit garde pour lui. Pour chaque conversation que vous apportez.",
    aiCoachTitle: "Le coach IA",
    aiCoachText:
      "Posez des questions sur votre conversation et faites-vous aider pour répondre. Lectures et réponses du coach au total : jusqu'à {n} par jour.",
    pdfTitle: "PDF complets illimités",
    pdfText:
      "Des historiques entiers avec chaque message, sa date et son heure, à garder ou à imprimer. Autant qu'il vous en faut.",
    wrappedTitle: "L'expérience WhatsApp Wrapped complète",
    wrappedText:
      "Débloquez toutes les diapositives, l'analyse des émotions, les phrases favorites et les stories à partager.",
    wrappedAiTitle: "{cards} cartes IA pour ton Wrapped",
    wrappedAiText:
      "Quel emoji es-tu, votre message de l’année, votre année en film : écrit par l’IA à partir de votre chat, pour chaque Wrapped que tu crées.",
    privacyTitle: "Privé par conception",
    privacyText:
      "Votre conversation est lue dans votre navigateur. Pour l'IA, les noms des participants, numéros, e-mails et liens sont remplacés avant tout envoi. Les autres noms cités dans les messages restent. Nous ne stockons pas votre conversation, et le fournisseur d'IA ne s'en sert pas pour s'entraîner.",
    compareTitle: "Aperçu gratuit ou Pro",
    compareFree: "Aperçu",
    comparePro: "Pro",
    compareChartsFree: "Graphiques",
    compareTitlesFree: "Titres",
    compare_people: "Qui est qui",
    compare_dynamics: "Votre façon d'échanger",
    compare_topics: "Vos sujets de conversation",
    compare_highlights: "Moments mémorables",
    compare_coach: "Coach IA",
    compare_pdf: "PDF complet de la conversation",
    compareAll: "Tout",
    compareCoachFree: "Quelques réponses par jour",
    compareCoachPro: "Jusqu'à {n} par jour",
    comparePdfFree: "{price} l'unité",
    comparePdfPro: "Illimités",
    redirecting: "Redirection vers Stripe…",
    secureTag:
      "🔒 Paiement Stripe chiffré en 256 bits. Annulable à tout moment.",
    restoreTitle: "Restaurer ou vérifier un accès existant",
    restoreText:
      "Déjà abonné ? Saisissez votre e-mail et votre ID d'abonnement (indiqué dans l'e-mail de reçu) pour l'activer sur cet appareil. Les abonnements souscrits avant le passage à Stripe fonctionnent toujours : utilisez l'ID PayPal qui commence par I-.",
    emailFieldLabel: "Adresse e-mail",
    verifying: "Vérification…",
    verifyCta: "Vérifier l'accès",
    forgotIdLink: "ID d'abonnement oublié ? Me l'envoyer par e-mail",
    forgotIdNeedEmail:
      "Saisis ton e-mail ci-dessus, puis touche à nouveau « ID d'abonnement oublié ? ».",
    forgotIdSent:
      "Si nous trouvons un abonnement pour cet e-mail, nous venons d'y envoyer son ID et le lien de connexion. Vérifie aussi tes spams.",
    forgotIdTooMany: "Trop de demandes. Réessaie dans une heure.",
    verifySuccess: "Abonnement vérifié avec succès !",
    errorMissingFields:
      "Veuillez saisir votre e-mail et votre ID d'abonnement.",
    errorVerifyFailed: "L'abonnement n'a pas pu être vérifié.",
    errorUnexpected: "Une erreur inattendue s'est produite.",
    errorCheckout: "Impossible de démarrer le paiement. Veuillez réessayer.",
    errorPortalMissing: "E-mail ou ID d'abonnement manquant.",
    errorPortalFailed: "Impossible d'ouvrir le portail client.",
  },
  wrappedVideo: {
    label:
      "Les Awards du groupe familial : Ben présente et Mamie gagne avec leur WhatsApp Wrapped",
    note: "Vidéo générée par IA, en anglais sous-titrée en français. Mamie et Ben n'existent pas, et leur discussion est inventée.",
  },
  wrappedAiTeaser: {
    // The line under the features on /wrapped/ (pages/wrapped/index.vue).
    landingLead:
      "Envie de plus que des chiffres ? L'IA lit la même conversation et vous dit qui fait le plus d'efforts, quelle est l'ambiance et ce qui revient.",
    landingLink: "Analyse de conversation WhatsApp par IA",
  },
  wrapped: {
    heroTitle: "WhatsApp Wrapped {currentYear}",
    heroSubtitle:
      "Votre année sur WhatsApp, résumée en aperçus fascinants! Découvrez vos amis de chat préférés, les heures les plus actives et des faits amusants sur vos conversations.",
    analyzeSafely:
      "Analysez vos chats en toute sécurité: Tout le traitement se fait localement dans votre navigateur, vos données ne quittent jamais votre appareil.",
    ctaButton: "Commencer",
    featuresTitle: "Qu'y a-t-il dans votre WhatsApp Wrapped?",
    featuresList: {
      topChatters:
        "📊 Principaux Interlocuteurs: Voyez avec qui vous avez le plus parlé cette année.",
      peakTimes:
        "⏰ Heures de Pointe: Découvrez quand vous êtes le plus actif.",
      mostUsedEmojis:
        "😂 Emojis les Plus Utilisés: Découvrez quels emojis vous utilisez le plus.",
      messageInsights:
        "💬 Aperçus des Messages: Consultez le nombre de messages, de mots et les tendances au fil du temps.",
      groupChats:
        "👥 Chats de Groupe: Plongez dans la dynamique de groupe et découvrez qui parle le plus.",
    },
    ctaSectionTitle: "Découvrez Votre Histoire WhatsApp",
    ctaSectionText:
      "Curieux de savoir qui vous a le plus envoyé de messages cette année ou quel est votre emoji préféré? Découvrez des faits amusants, des modèles cachés et des statistiques fascinantes en un clic.",
    funFactsTitle: "Faits Amusants sur WhatsApp",
    funFactsIntro:
      "Saviez-vous que la personne moyenne envoie plus de 42 messages par jour sur WhatsApp? Ou que les emojis représentent plus de 20% des messages?",
    funFactsList: {
      longestChat:
        "🎉 La conversation de groupe la plus longue a duré plus de 36 heures d'affilée!",
      topEmoji:
        "😂 Emoji le plus utilisé en {currentYear}: Le visage riant aux larmes!",
      busiestDay:
        "📅 Le jour le plus chargé sur WhatsApp de l'année: Le réveillon du Nouvel An.",
    },
    howToExportTitle: "Comment exporter votre chat WhatsApp",
    howToExport: {
      iPhoneTitle: "Sur iPhone:",
      iPhoneStep1:
        "Ouvrez WhatsApp et accédez au chat ou au groupe de chat que vous souhaitez exporter.",
      iPhoneStep2:
        "Appuyez sur le nom du chat en haut, faites défiler vers le bas et sélectionnez Exporter le chat.",
      iPhoneStep3:
        "Choisissez Sans média et enregistrez le fichier localement.",
      androidTitle: "Sur Android:",
      androidStep1:
        "Ouvrez WhatsApp et accédez au chat ou au groupe de chat que vous souhaitez exporter.",
      androidStep2:
        "Appuyez sur les trois points en haut à droite, puis sur Plus > Exporter le chat.",
      androidStep3:
        "Choisissez Sans média et enregistrez le fichier sur votre appareil.",
    },
    testimonial1:
      "WhatsApp Wrapped m'a donné une toute nouvelle perspective sur mes conversations. J'ai été surpris de voir mes heures les plus actives et avec qui j'ai le plus parlé. C'est amusant et perspicace !",
    testimonial2:
      "J'ai adoré les statistiques des emojis ! C'est une façon amusante de réfléchir à mes chats et de voir comment mes relations ont évolué au fil de l'année.",
  },
  titleGoogle: "WhatsAnalyze - The WhatsApp Chat Analyzer",
  metaDescription:
    "L'analyseur WhatsApp le plus populaire ✓ Offre maintenant des chats de groupe ✓ Révèle le caractère de vos amis ✓ Statistiques gratuites et exportation des chats au format PDF. Commencez maintenant !",
  metaDescriptionWhatsExport:
    "L'analyseur WhatsApp le plus populaire ✓ Maintenant avec l'exportation des chats en PDF ✓ Révéler le caractère de vos amis ✓ Statistiques gratuites. Commencez maintenant !",
  metaDescriptionSignal:
    "Passez de WhatsApp à Signal ✓ Transférez vos discussions de groupe ✓ Créez des sauvegardes ✓ Statistiques gratuites et exportation des discussions au format PDF. Commencez maintenant !",
  backupWhatsApp: "Sauvegarder vos données WhatsApp",
  exportAsPDF: "Enregistrez votre chat au format PDF",
  convertToPDF: "Convertissez vos données WhatsApp exportées en PDF",
  ctaBullets:
    "✓ Chats de groupe ✓ Créer un chat PDF ✓ Confidentialité en premier",
  getFreePDFPreview: "Obtenez votre PDF gratuit en avant-première",
  generateYourChatPDF: "Générer le PDF de votre chat",
  getChatBeautiful:
    "Obtenez votre chat sous la forme d'un magnifique PDF avec des informations révélatrices et des faits intéressants. Smileys les plus utilisés, partage de la parole, et bien plus encore ...",
  analyzeMyChat: "Analyser mon chat",
  analyzeYourOwnWhatsapp: "Analysez vos propres données WhatsApp",
  analyzeInSeconds: "Analysez votre chat WhatsApp",
  revealInsights:
    "Obtenez des informations sur <strong>vos chats</strong> - Désormais avec des graphiques plus intéressants, des <strong>statistiques gratuites</strong> et l'exportation complète au <strong>format PDF</strong>",
  interestedAbout:
    "Intéressé par vos propres données de chat ? Plongez dans vos données !",
  analyzeYourChat: "Commencer",
  analyzeYourChatTitle:
    "Exemple de chat - Désormais, les chats de groupe sont également pris en charge",
  analyzeYourChatLong:
    "Analysez votre chat, révélez des faits inconnus et surprenez vos amis en leur donnant un aperçu d'une conversation d'un an.",
  donateWithPaypal: "Faire un don avec PayPal",
  didWeMake: "Votre image est en cours de création",
  imageReady: "Votre image est prête",
  saveImage: "Enregistrer l'image",
  imageFailed: "L'image n'a pas pu être créée. Veuillez réessayer.",
  preparingAnalysis: "Préparation de votre analyse…",
  buyUsCoffee:
    "WhatsAnalyze est gratuit. S'il vous a aidé, un don le fait vivre.",
  getResults:
    "Vous obtiendrez tous les résultats sous la forme d'une image exactement telle qu'elle est présentée sur votre appareil. La génération peut prendre un certain temps.",
  headerTextFeaturesTable:
    "Caractéristiques et solutions des outils d'exportation PDF",
  goToPDF: "Télécharger le PDF",
  downloadPDF: "Téléchargez votre Chat au format PDF",
  pdfMediaIncluded: "{found} fichiers multimédias sur {total} inclus",
  pdfMediaMissing:
    "Absents de votre export : {missing} des fichiers auxquels la discussion fait référence. Le PDF peut les lister, mais pas les montrer. Pour les inclure, exportez à nouveau la discussion dans WhatsApp avec « Inclure les médias ».",
  // The PDF can't draw this chat's letters yet (utils/pdf/scriptGap.js).
  pdfScript: {
    title: "Le PDF ne sait pas encore imprimer la langue de cette discussion",
    languages: "Pas encore dans la police du PDF : {languages}",
    body: "L'aperçu utilise les polices de votre appareil, c'est pourquoi il s'affiche correctement. Le PDF utilise sa propre police, qui n'a pas encore les lettres de cette langue : vos messages y seraient vides. C'est pourquoi nous ne proposons pas le PDF pour cette discussion pour le moment.",
    imageHint:
      "Enregistrer vos résultats en image fonctionne : utilisez « {button} » plus haut.",
    toolNote:
      "L'aperçu ci-dessous s'affiche bien, mais le PDF imprimerait vos messages vides. Le téléchargement n'est donc pas encore proposé pour cette discussion.",
    names:
      "Il manque à la police du PDF des lettres de ces noms. Le PDF affiche donc : {names}",
  },
  pdfStyleCourtHint:
    "Transcription sobre en noir et blanc avec empreinte d'intégrité, index des pièces et bloc de signature : pour les tribunaux et les administrations.",
  pdfStyleCourtFeature1: "Lignes numérotées avec horodatage exact",
  pdfStyleCourtFeature2:
    "Empreinte SHA-256 de votre fichier d'export sur la page de garde",
  pdfStyleCourtFeature3:
    "Index des pièces listant chaque fichier joint avec son empreinte",
  pdfStyleCourtFeature4:
    "Marge de reliure, « Page X sur Y » et bloc de signature",
  fullChat: "Votre chat complet",
  tabItemiOS1:
    "<span>Sur l'iPhone, <b>ouvrez</b> WhatsApp et le <b>chat</b> ou le <b>groupe de chat</b> que vous souhaitez exporter > en haut, <b>tapez</b> sur le <b>nom</b> du chat.</span>",
  tabItemiOS2:
    "<span>Dans les informations sur le chat, faites défiler la page jusqu'en bas.</span>",
  tabItemiOS3: "<span>Appuyez sur <b>Exporter la discussion</b>.</span>",
  tabItemiOS4: "<span>Choisissez <b>Sans médias</b>.</span>",
  tabItemiOS5:
    "<span>Cliquez sur <b>Enregistrer dans les fichiers</b> pour l'enregistrer sur votre iPhone.</span>",
  tabItemiOS6:
    "<span>Enfin, sélectionnez <b>Sur mon iPhone</b> et <b>enregistrez</b> pour l'enregistrer localement.</span>",
  tabItemiOS7:
    "<span>Enfin, vous pouvez sélectionner votre fichier .zip exporté pour l'analyser.</span>",
  tabItemAndroid1:
    "<span>Sur votre téléphone Android, ouvrez ce site Web dans <b>Chrome</b> et appuyez sur le bouton <b>Ajouter à l'écran</b> d'accueil et appuyez sur Installer.</span>",
  tabItemAndroid2:
    "<span>Ouvrez <b>WhatsApp</b> et tapez sur la discussion que vous souhaitez exporter > tapez sur les <b>trois points</b> dans le coin supérieur droit.</span>",
  tabItemAndroid3: "<span>Dans le nouveau menu, tapez sur <b>Plus</b></span>",
  tabItemAndroid4: "<span>Appuyez sur <b>Exporter la discussion</b>.</span>",
  tabItemAndroid5:
    "<span>Choisissez <b>Sans médias</b> ou <b>Joindre médias</b> si vous souhaitez inclure vos images et autres fichiers dans l'exportation.</span>",
  tabItemAndroid6:
    "<span>Dans la vue de partage, appuyez sur <b>WhatsAnalyze</b> ou, si vous avez sauté l'étape 1, envoyez-le à vous-même par <b>e-mail</b> ou sauvegardez-le sur <b>Google Drive</b>.</span>",
  selectFile: "Sélectionner le fichier dans la boîte ci-dessus",
  messages: "Messages",
  totalWords: "Nombre total de mots :",
  mostUsedEmojie: "Emojis les plus utilisés :",
  longestMessage: "Message le plus long :",
  uniqueWords: "Wordstock (mots uniques utilisés) :",
  avgWords: "Nombre moyen de mots par message :",
  firstMessage: "premier message",
  lastMessage: "Dernier message",
  youChatted: "Vous avez discuté pendant",
  days: "Jours",
  messagesTotal: "Messages au total",
  faqWhatsapp: "FAQ sur les chats WhatsApp",
  privacyFAQTitle: "Mes données de chat sont-elles vraiment privées ?",
  privacyFAQContent:
    "Oui. Les statistiques sont calculées dans votre navigateur, et votre conversation est enregistrée uniquement sur cet appareil pour que vous puissiez y revenir. Elle n’est jamais stockée sur nos serveurs. Seules deux choses quittent votre appareil, et seulement si vous le choisissez : l’IA dans le cloud reçoit un extrait anonymisé (noms des participants remplacés, numéros de téléphone, e-mails et liens retirés), et un lien de partage conserve une copie chiffrée des résultats, jamais la conversation elle-même. Vous pouvez oublier les conversations enregistrées à tout moment et inspecter le code source ouvert sur GitHub.",
  howToExport: "Comment exporter votre chat WhatsApp",
  howToExportLong:
    "          Tout le monde peut facilement exporter son chat WhatsApp ou son chat de groupe. Ouvrir\n          WhatsApp sur l'appareil avec lequel vous êtes actuellement connecté > Cliquee sur le\n          chat > Allez dans les paramètres des chats > Faites défiler vers le bas et appuyez sur Exporter le chat. >\n          Choisir d'exporter avec ou sans support.",
  howToGroup: "Comment exporter votre chat de groupe WhatsApp",
  howToExportOn: "Comment exporter votre chat sur",
  howToGroupLong:
    "L'exportation de votre discussion de groupe WhatsApp fonctionne comme une discussion normale. Ouvrir up\n          Utilisez WhatsApp avec l'appareil avec lequel vous êtes connecté. Accéder au chat\n          et appuyez sur \"Plus\", puis sur Exporter le chat. Vous pouvez maintenant choisir d'exporter\n          le chat avec ou sans média.",
  howToArchiveiOS: "Comment archiver tous les chats WhatsApp sur iOS ?",
  howToArchiveiOSLong:
    'Sur iOS, vous pouvez archiver vos discussions WhatsApp en ouvrant WhatsApp puis\n          tapez sur "Paramètres" dans la barre de navigation. Tapez sur "Chats" puis sur "Archives".\n          tous les Chats.',
  howToArchiveAndroid: "Comment archiver tous les chats WhatsApp sur Android",
  howToArchiveAndroidLong:
    'Sur Android, ouvrez WhatsApp puis tapez sur l\'icône à trois points en haut.\n          dans le coin droit. Tapez sur "Paramètres" puis sur "Chats". Dans la nouvelle vue, tapez sur\n          "Historique des chats" et "Archiver tous les chats".',
  howToBackupiOS:
    "Comment sauvegarder le chat WhatsApp sur iOS, y compris iOS 14 ?",
  howToBackupiOSLong:
    'En sauvegardant votre chat WhatsApp sur votre iPhone, vous pouvez charger votre\n          vers un nouvel appareil. Ouvrez WhatsApp, tapez sur "Paramètres" à\n          dans le coin inférieur droit. Tapez ensuite sur "Chats" et "Sauvegarde des chats"\n          appuyez sur "Sauvegarder maintenant"',
  howToBackupAndroid: "Comment sauvegarder le chat WhatsApp sur Android",
  howToBackupAndroidLong:
    'Pour sauvegarder le chat WhatsApp sur votre appareil Android, appuyez sur les trois points.\n          en haut à droite de votre écran. Tapez sur "Paramètres", puis sur "Chats".\n          Appuyez ensuite sur "Chat backup" et sur le bouton "Back Up" de l\'écran suivant.',
  howToTransferSignal:
    "Comment transférer des conversations de groupe WhatsApp vers Signal ?\n",
  howToTransferSignalLong:
    "Créez un groupe dans Signal avec vos contacts WhatsApp, puis cliquez sur le bouton\n          ou sur les trois points en haut à droite. Dans la vue Paramètres, tapez sur\n          sur le lien du groupe, copiez le lien. Enfin, allez sur WhatsApp et collez le lien.\n          dans la boîte de dialogue du groupe que vous souhaitez migrer.",
  howToTransferTelegram: "Comment transférer WhatsApp vers Telegram",
  howToTransferTelegramLong:
    "Open the chat you want to transfer in WhatsApp and tap on the three-dots at the top right corner. Select Export Chat and in the Share menu select Telegram. You can choose to export with or without media. You can repeat this step for all chats you would like to transfer.",
  howToTransferToIphone: "Comment transférer WhatsApp d'Android à Iphone",
  howToTransferToIphoneLong:
    "Il n'existe actuellement aucun moyen simple de transférer vos chats entre les systèmes d'exploitation. Le plus simple est d'archiver les chats que vous souhaitez conserver au format PDF et d'en recommencer un nouveau.",
  fileWrong:
    "<strong>Mauvais format de fichier !</strong> <br />Importez le fichier <strong>.txt</strong> ou <strong>.zip</strong> que vous obtenez en exportant votre discussion.",
  shareTargetMissing:
    "<strong>La discussion partagée n'est pas arrivée.</strong> <br />Partagez-la à nouveau depuis WhatsApp ou importez ici le fichier <strong>.txt</strong> ou <strong>.zip</strong> exporté.",
  fileDrop: "Déposez votre fichier maintenant !",
  fileDone: "<strong>C'est fait!</strong> Regardez votre analyse ci-dessous.",
  fileSuccess:
    "<strong>Faite glisser</strong> ou <strong>selectionner</strong>",
  fileSelect:
    '<strong style="text-decoration: underline">Selectionner </strong>',
  fileAnother: "un autre fichier pour l'analyser.",
  fileZip: "votre fichier WhatsApp .zip ou .txt dans cette espace.",
  fileProcessing: "<strong>Analise en cours</strong> de votre fichier...",
  love: "Fabriqué avec ❤️ par quatre amis.",
  openSource:
    "Ce projet est <b>open-source</b> tout le code est <b>public</b> sur\n      <b>GitHub</b>",
  pageNameSignal: "Comment passer de WhatsApp à Signal",
  pageNameExport: "Comment exporter votre chat WhatsApp",
  addToHomescreen: "ajouter à l'écran d'accueil",
  people: "Les gens",
  changeView: "Changer de point de vue",
  groupChat:
    "Sélectionnez le nombre de participants à afficher individuellement. Tous les autres sont regroupés.",
  groupInfo:
    'Si vous sélectionnez "2", seules les deux personnes ayant envoyé le plus de messages sont affichées.\n        individuellement. Les autres sont regroupés sous l\'appellation "Autres"',
  infoSec:
    '<b>Aucune</b> donnée de <b>chat</b> n’est envoyée à un serveur. Tout fonctionne <b>localement</b> dans votre navigateur pour garantir la confidentialité. <a href="#faq-privacy" class="black--text">En savoir plus sur la confidentialité.</a>',
  infoPriv:
    'C\'est un projet <b>open-source</b> et tous le code est <b>public</b> sur\n      <b>github</b>. <a\n        class="black--text"\n        target="_blank"\n        href="https://github.com/SpiritFour/whatsanalyze"\n      >\n        Vérifiez vous-même.\n      </a>',
  examplePDF: "Exemple de PDF à partir d'une exportation de chat :",
  exampleDataLabel: "Données d'exemple",
  haveALook:
    "Jetez un coup d'œil à ce graphique de notre conversation, généré par whatsanalyze.com.",
  testimonialHeadline:
    "Analysez vos chats et\n      <strong> obtenir des informations sur les données</strong>",
  jennifer:
    "La visualisation du chat de mes amis a révélé beaucoup de choses sur notre relation. J'ai toujours pensé que c'était moi qui envoyais le plus de messages. C'est vraiment sympa de voir tous ces faits amusants sur notre histoire. Je pense qu'il faut continuer et ajouter d'autres belles images.",
  lara: "C'est incroyable de voir tout l'historique de WhatsApp en un coup d'œil. J'ai des chats qui remontent à plusieurs années et voir comment la relation est reflétée dans le chat est incroyable. J'aime le fait que mes fichiers ne soient pas téléchargés et que l'application fonctionne directement dans mon navigateur.",
  says: "says",
  about: "A propos",
  impressumLanguageNote:
    "Les mentions légales, les conditions d'achat et d'abonnement, les informations sur la rétractation et la politique de confidentialité sont les originaux allemands juridiquement contraignants. Une traduction anglaise suit le texte allemand des conditions d'achat et de la rétractation. Les autres conditions d'utilisation sont en anglais.",
  withdrawal: {
    button: "Renoncer au contrat ici",
    title: "Renoncer au contrat",
    metaDescription:
      "Vous avez acheté Pro, Ultra ou un PDF et changé d'avis ? Rétractez-vous en ligne dans les 14 jours. Vous recevez un accusé de réception par e-mail.",
    intro:
      "Vous avez 14 jours après l'achat pour vous rétracter, sans donner de motif. Remplissez le formulaire et confirmez-le. Vous recevez aussitôt un accusé de réception par e-mail.",
    nameLabel: "Votre nom",
    emailLabel: "Adresse e-mail pour l'accusé de réception",
    emailHint:
      "De préférence celle utilisée pour payer, afin que nous retrouvions votre achat.",
    purchaseLabel: "Qu'avez-vous acheté ?",
    pdf: "Export PDF",
    pdfNote:
      "Si vous avez accepté avant de payer que le PDF soit fourni immédiatement, le droit de rétractation a pris fin à ce moment-là. Vous pouvez quand même envoyer le formulaire : nous vérifions chaque cas.",
    referenceLabel: "ID d'abonnement ou date d'achat (facultatif)",
    referenceHint:
      "L'ID commence par « sub_ » et figure dans votre e-mail de confirmation.",
    next: "Continuer",
    reviewTitle: "Vérifier et confirmer",
    change: "Modifier",
    confirm: "Confirmer la rétractation",
    sending: "Envoi en cours…",
    doneTitle: "Nous avons reçu votre rétractation",
    doneText:
      "Reçue le {time}. Nous envoyons un accusé de réception à {email}.",
    doneNext:
      "Nous vérifions votre achat et vous répondons par e-mail. Si un remboursement vous est dû, vous le recevrez dans les 14 jours, par le moyen de paiement que vous avez utilisé.",
    error:
      "Cela n'a pas fonctionné. Réessayez ou envoyez votre rétractation par e-mail à {email}. Elle est tout aussi valable.",
    cancelNote:
      "Vous voulez seulement éviter le prochain paiement ? Résiliez alors votre abonnement. Vous gardez l'accès jusqu'à la fin de la période payée.",
    infoLink: "Lire les informations sur la rétractation",
  },
  cancellation: {
    button: "Résilier vos contrats ici",
    title: "Résilier votre contrat",
    metaDescription:
      "Résiliez WhatsAnalyze Pro ou Ultra en ligne, sans vous connecter. Vous recevez aussitôt une confirmation par e-mail.",
    contractLabel: "Quel contrat voulez-vous résilier ?",
    referenceLabel: "ID d'abonnement (facultatif)",
    emailLabel: "Adresse e-mail",
    emailHint:
      "De préférence celle utilisée pour payer. La confirmation y est aussi envoyée.",
    kindLabel: "Type de résiliation",
    ordinary: "Résiliation ordinaire",
    goodCause: "Résiliation extraordinaire pour motif grave",
    reasonLabel: "Motif de la résiliation",
    endLabel: "Quand le contrat doit-il prendre fin ?",
    earliest: "Dès que possible",
    onDate: "À une date précise",
    dateLabel: "Date",
    confirm: "résilier maintenant",
    doneTitle: "Nous avons reçu votre résiliation",
    doneText:
      "Reçue le {time}. Nous envoyons un e-mail à {email}. Lisez-le : il indique quand votre contrat prend fin ou ce dont nous avons encore besoin de votre part.",
    save: "Enregistrer la résiliation",
    error:
      "Cela n'a pas fonctionné. Réessayez ou envoyez votre résiliation par e-mail à {email}. Elle est tout aussi valable.",
    // /cancel-confirm, behind the link in the mail.
    confirmPage: {
      title: "Cette résiliation vient-elle de vous ?",
      text: "Confirmez que cette résiliation vient bien de vous. Ce n'est qu'ensuite que nous mettrons fin à votre abonnement, avec la période déjà payée. Sans votre confirmation, il continue sans changement.",
      button: "Oui, c'est moi qui ai résilié",
      doneTitle: "C'est fait, merci",
      expired:
        "Ce lien ne fonctionne plus ou est incomplet. Vous pouvez renvoyer le formulaire : avec votre ID d'abonnement, aucun lien n'est nécessaire ; sans lui, vous en recevrez un nouveau. Ou répondez simplement à notre e-mail.",
      error:
        "Cela n'a pas fonctionné : rien n'a encore été résilié. Réessayez ou répondez simplement à notre e-mail.",
    },
  },
  checkoutConsent: {
    missing: "Veuillez cocher cette case pour continuer.",
    withdrawalInfo: "Informations sur la rétractation",
    terms: "Conditions d'achat",
  },
  aboutPoints:
    "Nous sommes un groupe <b>d'amis d'université</b>. Nous avons récemment quitté WhatsApp et nous voulions analyser l'évolution de nos chats au fil des ans. <br /> <br /> Comme <b>les étudiants en informatique</b> sont paranoïaques et pensent qu'ils peuvent tout faire mieux, nous avons naturellement voulu construire une solution nous-mêmes, où <b>aucune donnée personnelle</b> n'est partagée ou rendue publique.",
  exampleGraphSubtitle1:
    "John et Jane sont probablement ceux qui écrivent le plus à 4 heures du matin...",
  exampleGraphSubtitle2: "...et John écrit un peu plus que Jane.",
  pdfCustomizeTitle: "Envie d'un autre style ?",
  pdfCustomizeLink:
    "Personnaliser ce PDF : styles, polices, couverture et plus →",
  pdfMadeLocally:
    "Créé sur cet appareil : votre discussion n'est jamais envoyée.",
  pdfStatusCharts: "Dessin de vos graphiques…",
  voicePage: {
    title: "Transcrire les messages vocaux de tes conversations",
    description:
      "Transcris les messages vocaux de WhatsApp, Signal, Telegram, Facebook Messenger et Instagram avec Pro. Lis les transcriptions dans l’aperçu et enregistre-les dans le PDF.",
    heroSubtitle:
      "Lis les messages vocaux de ta conversation en texte et enregistre-les dans ton PDF. Avec Pro.",
    example: {
      first: "Je suis à la gare. Je prends quelque chose pour le dîner ?",
      second:
        "Juste un peu de pain, s’il te plaît. Les pâtes sont presque prêtes !",
    },
    pdfLink: "Transcription des messages vocaux",
    cta: "Ouvrir l’outil PDF",
    stepsTitle: "Comment transcrire les messages vocaux",
    privacyTitle: "Transcription sur ton appareil",
    privacy:
      "Ton navigateur traite l’audio sur ton appareil. Choisis la langue parlée ou laisse le modèle la détecter.",
    courtNote:
      "Le PDF de preuves répertorie les pièces jointes d’origine. Utilise le PDF standard de la conversation pour y inclure les transcriptions.",
    steps: {
      export: {
        title: "Exporter avec les fichiers audio",
        text: "Importe le ZIP de l’exportation avec ses fichiers audio. S’il contient plusieurs conversations, choisis celle qui t’intéresse.",
      },
      transcribe: {
        title: "Transcrire avec Pro",
        text: "Ouvre la section des messages vocaux et lance la transcription. Garde l’onglet ouvert pendant le traitement.",
      },
      review: {
        title: "Lire et enregistrer",
        text: "Vérifie le texte sous chaque message vocal dans l’aperçu, puis télécharge le PDF avec les transcriptions.",
      },
    },
  },
  voiceTranscript: {
    needsMedia:
      "Leur audio n’est pas chargé : cette discussion a été restaurée sans ses médias. Déposez à nouveau l’export (.zip avec médias) pour les transcrire.",
    title: "Messages vocaux en texte",
    count: "Cette discussion contient {count} messages vocaux.",
    description:
      "Écrivez dans votre PDF ce qui a été dit sous chacun d’eux. Transcrits sur cet appareil, en français, anglais, espagnol, allemand et bien d’autres langues : rien n’est envoyé.",
    downloadNote:
      "La première transcription télécharge un modèle vocal d’environ {size} Mo. Votre navigateur peut le réutiliser.",
    language: "Langue",
    auto: "Détection automatique",
    model: "Modèle",
    modelBase: "Standard ({size} Mo)",
    modelSmall: "Plus précis ({size} Mo)",
    suggestAccurate:
      "Pour le français, « Plus précis » fait environ deux fois moins d’erreurs. Le téléchargement est plus lourd et c’est plus long.",
    start: "Transcrire {count} messages vocaux",
    unlock: "Débloquer avec Pro",
    stop: "Arrêter",
    downloading: "Téléchargement du modèle vocal… {percent} %",
    starting: "Démarrage du modèle vocal…",
    progress: "Transcription du message vocal {done} sur {total}",
    estimating: "calcul du temps restant…",
    timeLeft: "encore environ {time}",
    keepOpen:
      "Fonctionne sur cet appareil. Gardez cet onglet ouvert ; ce qui est fait est conservé si vous arrêtez.",
    done: "{count} messages vocaux sur {total} transcrits : ils sont dans votre PDF.",
    failed:
      "{count} messages vocaux n’ont donné aucune transcription. Vous pouvez réessayer ou conserver l’audio dans la conversation.",
    error:
      "La transcription s’est arrêtée de façon inattendue. Réessayez, ou téléchargez le PDF sans elle.",
    promptTitle: "Inclure les messages vocaux en texte ?",
    promptBody:
      "{count} messages vocaux n’ont pas encore de transcription. Ils peuvent être transcrits sur cet appareil, avec ce qui a été dit imprimé sous chacun.",
    promptYes: "Transcrire, puis télécharger",
    promptNo: "Télécharger sans",
    counting: "Mesure des messages vocaux…",
    estimate:
      "{audio} d’audio : en général environ {time} sur un ordinateur, plus sur un téléphone. Vous verrez où ça en est.",
    seconds: "{count} s",
    minutes: "{count} min",
  },
  pdfStatusPreparing: "Préparation de vos messages et photos…",
  pdfStatusPages: "Mise en page… {percent} %",
  purchaseConfirming: "Paiement reçu — confirmation de ton achat…",
  purchaseBuilding: "Merci ! Création de ton PDF…",
  purchaseNeedsMedia: "Payé. Encore une étape pour vos messages vocaux",
  purchaseNeedsMediaHint:
    "Cette discussion est revenue sans son audio. Déposez à nouveau l’export (.zip avec médias) : les messages vocaux sont transcrits et votre PDF est créé juste après.",
  purchaseReady: "Ton PDF est prêt",
  purchaseReadyHint:
    "Il a été enregistré sur ton appareil. Tu peux le télécharger à nouveau avec « Télécharger maintenant ».",
  purchaseFailed: "Ton paiement est passé, mais le PDF n’a pas pu être créé",
  purchaseFailedHint: "Appuie sur « Télécharger maintenant » pour réessayer.",
  pdfPrintReadyHint:
    "Votre PDF est prêt : touchez à nouveau pour l'imprimer ou le partager.",
  pdfSaveOpen: "Enregistrer le PDF",
  pdfSaveReadyHint:
    "Ton PDF est prêt : touche à nouveau, puis « Enregistrer dans Fichiers ».",
  purchaseReadyTapHint:
    "Touche « Enregistrer le PDF », puis « Enregistrer dans Fichiers ».",
  pdfAssembling:
    "Assemblage des pages… pour une longue discussion, cela peut prendre quelques secondes.",
  waitingForPDF:
    "La génération du PDF peut prendre un certain temps, parfois jusqu'à 10 minutes, en fonction de votre appareil. Veuillez faire preuve de patience.",
  chatTimeline: "Chronologie du Chat",
  messagesPerDay: "Messages par Jour",
  messagesPer: "Messages par",
  person: "Personne",
  hour: "Heure",
  timeOfDay: "Heure du Jour",
  month: "Mois",
  weekday: "Jour de la Semaine",
  wordCloud: "Nuage de Mots",
  downloadAllGraphs: "Télécharger tous les graphiques en une seule fois !",
  shareWithFriends:
    "Partagez-les avec vos amis, tout cela gratuitement, rien que pour vous ❤️️",
  downloadResults: "Télécharger les résultats",
  shareLinkCtaTitle: "Partagez votre analyse avec un lien",
  shareLinkCtaSubtitle:
    "Seuls les graphiques de cette page sont partagés. Vos messages ne sont pas envoyés et ne peuvent pas être lus depuis le lien.",
  shareLinkTitle: "Mon analyse de conversation WhatsApp",
  shareLinkCreateAndShare: "Créer le lien et partager",
  shareLinkCreateAndCopy: "Créer le lien et copier",
  shareLinkCopied: "Lien copié dans le presse-papiers",
  shareLinkShared: "Lien partagé",
  shareLinkError: "Le lien n'a pas pu être créé. Veuillez réessayer.",
  shareLinkTooLarge:
    "Cette analyse est trop grande pour être partagée par lien. Vous pouvez toujours partager les graphiques en images.",
  shareLinkInviteText:
    "Regarde à quoi ressemble notre conversation ! Analyse la tienne aussi — elle est lue directement sur ton téléphone.",
  sharedHighlightsLoading: "Ouverture de l'analyse partagée…",
  sharedHighlightsMissing: "Cette analyse n'est pas disponible",
  sharedHighlightsErrorText:
    "Le lien est peut-être incomplet ou l'analyse a été supprimée.",
  sharedHighlightsCtaTitle: "Curieux de votre propre conversation ?",
  sharedHighlightsCtaText:
    "Analysez-la directement dans votre navigateur. Vos messages restent sur votre appareil, sauf si vous interrogez l'IA dans le cloud ou les partagez.",
  sharedHighlightsCtaButton: "Analyser ma conversation",
  socialCardOverviewKicker: "Notre conversation",
  socialCardOverviewTitle: "Toute l'histoire en chiffres",
  socialCardMessages: "Messages",
  socialCardDays: "Jours",
  socialCardPeople: "Personnes",
  socialCardPerDay: "Par jour",
  socialCardDuelKicker: "Le duel",
  socialCardDuelTitle: "Qui parle le plus ?",
  socialCardRankingKicker: "Le classement",
  socialCardRankingTitle: "Qui parle le plus ?",
  socialCardVoiceNotes: "Messages vocaux",
  socialCardClockKicker: "Tout au long du jour",
  socialCardClockTitle: "Couche-tard contre lève-tôt",
  socialCardNightOwl: "Couche-tard",
  socialCardEarlyBird: "Lève-tôt",
  socialCardEmojiKicker: "Podium des emojis",
  socialCardEmojiTitle: "Emojis les plus utilisés",
  socialCardWordsKicker: "Mots signatures",
  socialCardWordsTitle: "Les mots qu'eux seuls utilisent",
  socialCardShowAll: "Tout afficher ({count})",
  socialCardMore: "+{count} de plus",
  lookingFor: "Recherche de",
  pdfDownload: "Téléchargement PDF",
  loadingMedia:
    "Chargement de vos <span>images</span>, <span>vidéos</span> et <span>documents</span>",
  downloadFreePreviewPDF: "Télécharger un <b>aperçu gratuit</b> du PDF",
  downloadFullChatPDF: "Télécharger le <b>PDF complet</b> de la conversation",
  downloadExcerptPDF: "Télécharger l'<b>extrait</b> en PDF",
  popupTitle: "Débloquer le PDF complet",
  popupSubtitle:
    "Abonnez-vous pour toutes vos discussions, ou payez une fois pour celle-ci.",
  popupInfo:
    "Paiement sécurisé avec Stripe. Le PDF se télécharge dès que le paiement est confirmé.",
  downloadNow: "Télécharger maintenant",
  bestValue: "Recommandé",
  popupFirstMonth: "premier mois",
  popupSubscriptionPerk:
    "La lecture complète de l'IA et le coach IA pour chaque discussion, et les PDF complets de toutes.",
  popupSubscriptionTerms: "Puis {price}/mois. Résiliable à tout moment.",
  popupSubscriptionMore: "Voir tout ce que Pro comprend",
  popupOneTimePerk: "Cette discussion uniquement. Sans compte ni abonnement.",
  closeButton: "Fermer",
  pricingTitle: "Choisissez votre plan",
  pricingSubtitle: "Choisissez un plan adapté à vos besoins.",
  freeTierTitle: "Offre Gratuite",
  freeTierDescription: "Résultats limités et téléchargement d'aperçu unique.",
  chooseFreeTier: "Choisissez Gratuit",
  oneTimeTitle: "Paiement Unique",
  oneTimeDescription:
    "Téléchargez un rapport PDF complet de votre chat. Pour seulement {price}.",
  chooseOneTime: "Acheter maintenant",
  subscriptionTitle: "Abonnement Mensuel",
  subscriptionDescription:
    "La lecture complète de l'IA et le coach pour chaque discussion, et des PDF complets illimités. Premier mois à {price}, puis {monthlyPrice} par mois.",
  subscriptionPriceFirstMonth: "{price} Premier Mois",
  subscriptionPriceAfter: "{price}/mois",
  chooseSubscription: "Abonnez-vous maintenant",
  then: "puis",
  toolsHub: {
    supportTitle: "Cela semble sérieux. Vous n’avez pas à gérer cela seul·e.",
    supportText:
      "Si vous ou quelqu’un d’autre êtes en danger, appelez tout de suite le numéro d’urgence local (112). Pour un soutien gratuit et confidentiel, trouvez une ligne d’écoute dans votre pays sur findahelpline.com (en France : 3114).",
    headerTools: "Outils",
    seoTitle: "Outils et utilitaires WhatsApp – WhatsAnalyze",
    seoDescription:
      "Découvrez des outils WhatsApp individuels et rapides. Du suivi de l'inactivité au comptage des messages et temps de réponse : dans votre navigateur, IA dans le cloud en option.",
    ogTitle: "Outils et utilitaires WhatsApp – WhatsAnalyze",
    ogDescription:
      "Outils dédiés pour WhatsApp. Découvrez qui a envoyé le dernier message et analysez les temps de pause sans téléversement.",
    heroEyebrow: "Outils et utilitaires WhatsApp",
    heroTitle: "Des outils ciblés pour vos conversations WhatsApp",
    heroSubtitle:
      "Des outils rapides et ciblés qui lisent votre conversation dans votre navigateur. Obtenez des réponses précises sur vos échanges. Seule l'IA dans le cloud, si vous l'interrogez, reçoit des extraits.",
    heroCta: "Ouvrir le suivi d'inactivité",
    heroNote:
      "Statistiques dans le navigateur · IA dans le cloud en option · Gratuit et open source",
    heroCardBadge: "Outil disponible",
    heroCardTitle: "Qui a envoyé le dernier message ?",
    heroCardDesc:
      "Calculez la durée du silence, les temps de réponse et découvrez les plus longues pauses dans vos échanges.",
    heroCardBtn: "Essayer le suivi d'inactivité →",
    sectionToolsEyebrow: "Outils disponibles et à venir",
    sectionToolsTitle: "Choisissez ce que vous souhaitez mesurer",
    sectionToolsText:
      "Chaque outil s'exécute directement dans votre navigateur. Sans inscription, sans transfert de données vers un serveur.",
    toolInactivityTitle: "Inactivité et dernier message",
    toolInactivityText:
      "Découvrez qui a envoyé le dernier message, calculez le temps de réponse et repérez les pauses historiques.",
    toolAiTitle: "Analyseur de chats IA",
    toolAiText:
      "Laissez l'IA décrire votre conversation : le rôle de chacun, votre façon d'échanger, vos sujets et vos meilleurs moments. Sur votre appareil ou dans le cloud.",
    toolPdfTitle: "Discussion WhatsApp en PDF",
    toolPdfText:
      "Votre discussion telle qu'elle apparaît sur votre téléphone : iPhone ou Android, clair ou sombre, ou économe en encre pour le papier. Prévisualisez, imprimez ou téléchargez le PDF.",
    toolCourtTitle: "PDF pour preuve juridique",
    toolCourtText:
      "Mettez en forme vos conversations en transcriptions PDF recevables avec horodatages précis.",
    toolRelationshipTitle: "Preuve de relation pour visa",
    toolRelationshipText:
      "Générez des chronologies vérifiées et des graphiques de fréquence d'échanges pour les dossiers de visa.",
    toolCounterTitle: "Compteur de messages et lignes",
    toolCounterText:
      "Comptez les lignes, le volume de messages par personne et la part de parole dans les groupes.",
    toolVocabularyTitle: "Compteur de mots et vocabulaire",
    toolVocabularyText:
      "Découvrez le nombre total de mots, la longueur moyenne des phrases et la richesse du vocabulaire.",
    toolHeatmapTitle: "Heures de pointe et carte thermique",
    toolHeatmapText:
      "Analysez les moments les plus actifs sur 24 heures et comparez les habitudes de jour et de nuit.",
    toolViewerTitle: "Lecteur de discussions et recherche",
    toolViewerText:
      "Ouvrez une discussion exportée et lisez-la comme dans l'appli. Cherchez, filtrez par personne ou par date et allez à n'importe quel jour.",
    previousTool: "Outil précédent ({group})",
    nextTool: "Outil suivant ({group})",
    openTool: "Ouvrir l'outil",
    comingSoon: "Bientôt disponible",
    sectionPillarsEyebrow: "Confidentialité dès la conception",
    sectionPillarsTitle:
      "Pourquoi les outils locaux sans serveur sont essentiels",
    sectionPillarsText:
      "Vos échanges personnels sont intimes. C'est pourquoi votre conversation reste sur votre appareil, sauf si vous interrogez l'IA dans le cloud ou la partagez.",
    pillar1Title: "100 % privé dans le navigateur",
    pillar1Text:
      "Les statistiques et les PDF sont créés sur votre appareil. Des extraits de la conversation ne sont envoyés que si vous interrogez l'IA dans le cloud.",
    pillar2Title: "Zéro configuration, résultats instantanés",
    pillar2Text:
      "Aucun compte requis, aucune application à installer. Déposez simplement votre fichier exporté.",
    pillar3Title: "Open source et vérifiable",
    pillar3Text:
      "Code source transparent et auditable sur GitHub. Vous gardez la maîtrise totale de vos données privées.",
    sectionStepsEyebrow: "Comment ça marche",
    sectionStepsTitle: "De l'export du chat aux résultats en quelques secondes",
    step1Title: "Exporter votre chat WhatsApp",
    step1Text:
      "Exportez n'importe quelle discussion individuelle ou de groupe sans médias depuis WhatsApp sur votre téléphone.",
    step2Title: "Choisir un micro-outil",
    step2Text:
      "Sélectionnez la question à laquelle vous voulez répondre : inactivité, volume de messages ou temps de réponse.",
    step3Title: "Obtenir des réponses immédiates",
    step3Text:
      "Consultez immédiatement vos indicateurs ou passez à l'analyseur complet de WhatsApp.",
    guideLink: "Guide détaillé pour exporter WhatsApp",
    ctaTitle: "Vous préférez une vue complète sur un seul tableau de bord ?",
    ctaButton: "Lancer l'analyseur complet de WhatsApp",
    ctaNote:
      "Explorez tous les graphiques, nuages de mots, histoires Wrapped et exportez des livres PDF soignés.",
    disclaimer:
      "WhatsAnalyze est un projet open source indépendant sans affiliation, approbation ou parrainage par WhatsApp ou Meta.",
    analyticsGroupTitle: "Analyses et métriques de discussion",
    analyticsGroupDesc:
      "Des outils ciblés dans le navigateur pour mesurer les dynamiques, les volumes de messages, le vocabulaire et les heures d'échange.",
    courtGroupTitle: "Exports PDF et preuves juridiques",
    courtGroupDesc:
      "Transcriptions PDF recevables en justice et chronologies certifiées pour les démarches consulaires et judiciaires.",
    situationsGroupTitle: "Comprendre ce qui se passe",
    toolSameFightText:
      "Voyez ce qui revient dans vos disputes et trouvez des idées pour en parler autrement.",
    toolTextingFirstText:
      "Qui lance vos conversations, et à quelle vitesse chacun répond.",
    toolLosingInterestText:
      "Temps de réponse, plus longs silences et où vous en êtes, présentés calmement.",
    toolWhatToReplyText:
      "Transformez votre brouillon en une réponse plus calme et plus claire, qui vous ressemble.",
    toolNewYearText:
      "Une liste de résolutions pour chacun de vous et pour vous deux, d'après ce que votre chat montre vraiment.",
  },
  homeLanding: {
    // The hero title; {messenger} is heroMessenger, a line of its own
    // that names each supported app in turn
    // (components/landing/MessengerWord.vue).
    heroTitle: "Analysez votre {messenger}",
    heroMessenger: "chat {messenger}",
    worksWith: "Fonctionne avec",
    howToExport: "Comment exporter une discussion {messenger}",
    wrappedButton: "Voir votre story",
    wrappedNav: "Wrapped — Le chat en story",
    heroEyebrow: "Analyseur de chat WhatsApp",
    heroSubtitle:
      "Voyez qui écrit le plus, quand et à quel sujet. Votre conversation est lue dans votre navigateur et reste sur votre appareil, sauf si vous interrogez l'IA dans le cloud ou la partagez.",
    resultsEyebrow: "Votre conversation",
    resultsTitle: "Votre analyse",
    sampleResultsTitle: "Analyse de la conversation d’exemple",
    sampleOwnChat: "Essayer avec votre conversation",
    previewEyebrow: "Ce que vous obtenez",
    previewTitle: "Ces graphiques racontent votre histoire",
    previewFree: "Gratuit, 100 % privé sur votre appareil.",
    previewText:
      "Messages par heure, temps de parole, nuages de mots, anecdotes et plus encore.",
    statsHowTitle: "Les statistiques de votre conversation, sans l'envoyer",
    statsHowText:
      "Votre navigateur lit le fichier et fait tous les calculs. Votre conversation reste sur votre appareil.",
    statsHow1Title: "Calculé sur votre appareil",
    statsHow1Text:
      "Votre conversation est ouverte et analysée directement dans votre navigateur. Pour les statistiques, aucun serveur et aucune IA ne la lit.",
    statsHow2Title: "Tous les graphiques gratuits",
    statsHow2Text:
      "Qui écrit le plus, à quels moments, vos mots et emojis, des anecdotes et plus encore. Sans compte.",
    statsHow3Title: "Pour toutes les conversations",
    statsHow3Text:
      "Couples, meilleurs amis, famille ou groupes, depuis WhatsApp, Instagram, Telegram et d'autres messageries.",
    wrappedEyebrow: "Nouveau cette année",
    pdfEyebrow: "Export PDF",
    pdfText:
      "Transformez toute la conversation en un document propre et imprimable : les statistiques d'abord, puis chaque message.",
    pressTitle: "Recommandé par la presse et par nos lecteurs",
    faqEyebrow: "Bon à savoir",
    aboutEyebrow: "Qui nous sommes",
    ctaTitle: "Prêt à découvrir votre conversation ?",
    // The feature row along the foot of the home page's first screen
    // (components/landing/HomeFeatures.vue)
    features: {
      label: "Ce que tu obtiens",
      pdfTitle: "Chat en PDF",
      pdfText: "Chaque message, prêt à imprimer et à garder.",
      aiEyebrow: "Idée cadeau par l'IA",
      aiQuestion: "Quel serait le meilleur cadeau pour ton interlocuteur ?",
      aiCta: "Demande à l'IA",
      chartsTitle: "Graphiques et stats",
      chartsText: "Qui écrit le plus, quand et sur quoi.",
      newYearEyebrow: "Bilan du Nouvel An par l'IA",
      newYearQuestion: "Créer de bonnes résolutions pour votre relation",
      newYearCta: "Demande à l'IA",
    },
  },
  metaJsonRequired:
    "Choisis JSON lors de l’export depuis Facebook, Messenger ou Instagram, puis ouvre le fichier JSON ou ZIP.",
  telegramJsonRequired:
    "Choisis le format JSON dans Telegram Desktop et importe result.json ou le dossier d’exportation compressé.",
  // components/ChatUploadBox.vue: something else than a chat was picked.
  wrongFile: {
    photo:
      "C’est une photo ou une capture d’écran, pas un fichier de discussion.",
    video: "C’est une vidéo, pas un fichier de discussion.",
    audio: "C’est un fichier audio, pas un fichier de discussion.",
    pdf: "C’est un PDF, pas un fichier de discussion.",
    metaHtml: "Cet export est en HTML, mais il nous faut du JSON.",
    metaHtmlNext:
      "Demandez-le à nouveau : Exporter vos informations → Créer une exportation → Exporter sur mon appareil. Réglez le format sur JSON, et non HTML, avant de lancer l’export.",
    brokenZip:
      "Impossible d’ouvrir ce fichier ZIP. Il est peut-être incomplet.",
    brokenZipNext:
      "Exportez à nouveau la discussion, attendez que le fichier soit entièrement enregistré, puis choisissez-le ici.",
    noChatZip: "Ce fichier ZIP ne contient aucune discussion.",
    nextWhatsapp:
      "Dans WhatsApp, ouvrez la discussion, choisissez Exporter la discussion, enregistrez le fichier et choisissez-le ici.",
    next: "Exportez la discussion depuis {messenger}, enregistrez le fichier et choisissez-le ici.",
    showSteps: "Voir comment l’exporter",
    pickAnother: "Choisir un autre fichier",
  },
  toolDropzone: {
    localEngine: "MOTEUR LOCAL DU NAVIGATEUR",
    zeroCloud: "AUCUNE TRANSMISSION CLOUD",
    private: "100 % PRIVÉ",
    aiCloud: "IA CLOUD : ANONYMISÉ UNIQUEMENT",
    aiTraining: "NON UTILISÉ POUR L’ENTRAÎNEMENT",
    dropTitle: "Glissez votre export de chat WhatsApp ici",
    dropSubtitle:
      "Exports WhatsApp, Signal, Telegram, Facebook Messenger, Instagram, LINE et KakaoTalk",
    selectFile: "Sélectionner le fichier",
    trySample: "Essayer avec un exemple",
    sampleFailed:
      "Impossible de charger l'exemple. Vérifiez votre connexion et réessayez.",
    analyzingTitle: "Analyse des pauses de conversation...",
    analyzingSubtitle:
      "Calcul des horodatages, temps de réponse et temps d'inactivité",
    switchFile: "Changer de fichier",
    messagesAnalyzedIn: "{count} messages • analysés en {time} ms",
    messagesRestored: "{count} messages • sans nouvel import",
    dismiss: "Fermer",
    exportHelp: {
      open: "Comment obtenir le fichier de ma discussion ?",
      title: "Obtenir le fichier de votre discussion {messenger}",
      intro:
        "Cela prend environ une minute. Suivez les étapes sur votre téléphone, puis revenez sur cette page.",
      remember:
        "En enregistrant le fichier, notez le dossier, par exemple Sur mon iPhone ou Téléchargements. Vous l’y choisirez dans un instant.",
      cantFind: "Vous ne trouvez pas le fichier ?",
      tipIphone:
        "iPhone : touchez Sélectionner le fichier, puis Parcourir, et ouvrez le dossier où vous l’avez enregistré. Un fichier dans iCloud Drive se télécharge quand vous le touchez.",
      tipUnzipped:
        "Si votre téléphone a décompressé le fichier, ouvrez le dossier et choisissez le fichier .txt qu’il contient.",
      tipAndroid:
        "Android : regardez dans Téléchargements. Ou ajoutez ce site à votre écran d’accueil ; vous pourrez alors partager l’export directement vers WhatsAnalyze.",
      tipComputer:
        "Sur un ordinateur : exportez sur votre téléphone, envoyez-vous le fichier (e-mail, AirDrop ou cloud), enregistrez-le, puis déposez-le dans la zone.",
      afterError:
        "Vous ne savez pas quel fichier choisir ? Voyez comment l’exporter",
      close: "Fermer",
      introOther:
        "Suivez les étapes dans l’application, puis revenez sur cette page.",
      platforms: {
        iphone: "iPhone",
        android: "Android",
        phone: "Sur le téléphone",
        computer: "Sur un ordinateur",
      },
      jsonFormat:
        "Réglez le format sur JSON, et non HTML. Nous ne pouvons pas ouvrir un export HTML, et un nouveau peut prendre plusieurs jours.",
      guides: {
        signal: {
          iphone: [
            "Ouvrez Signal, touchez votre photo de profil en haut à gauche, puis Paramètres.",
            "Touchez Conversations, puis Exporter les chats, et confirmez avec Face ID, Touch ID ou votre code.",
            "Choisissez l’export sans médias. Avec les médias, les photos et messages vocaux sont gardés.",
            "Choisissez un dossier dans l’app Fichiers, par exemple Sur mon iPhone, et confirmez.",
            "Une fois l’export terminé, revenez ici, touchez Sélectionner le fichier et ouvrez le dossier signal-export.",
            "Choisissez main.jsonl, puis la discussion voulue. L’export contient toutes vos discussions ; seule celle choisie est analysée.",
          ],
          android: [
            "Ouvrez Signal, touchez votre photo de profil, puis Paramètres.",
            "Touchez Conversations, puis Exporter l’historique, et déverrouillez avec votre empreinte, votre visage ou le verrouillage d’écran.",
            "Choisissez l’export sans médias. Avec les médias, les photos et messages vocaux sont gardés.",
            "Choisissez le dossier Téléchargements et autorisez Signal à l’utiliser.",
            "Une fois l’export terminé, revenez ici, touchez Sélectionner le fichier et ouvrez le dossier signal-export dans Téléchargements.",
            "Choisissez main.jsonl, puis la discussion voulue. Pas d’Exporter l’historique ? Mettez Signal à jour dans le Play Store.",
          ],
        },
        telegram: {
          computer: [
            "Telegram n’exporte les discussions que dans Telegram Desktop (desktop.telegram.org), sur ordinateur. Installez-le et connectez-vous.",
            "Ouvrez la discussion et choisissez ⋮ → Exporter l’historique de la discussion.",
            "Comme format, choisissez JSON lisible par machine. Ajoutez les photos ou messages vocaux si vous le souhaitez.",
            "Cliquez sur Exporter et attendez la fin.",
            "Revenez ici et choisissez result.json. Pour garder les médias, compressez tout le dossier d’export et choisissez le ZIP.",
          ],
        },
        facebook: {
          any: [
            "Dans Facebook, ouvrez l’Espace Comptes depuis les paramètres, ou allez sur accountscenter.facebook.com dans un navigateur.",
            "Choisissez Vos informations et autorisations → Exporter vos informations. Certains comptes affichent Télécharger vos informations.",
            "Choisissez Créer une exportation, votre profil Facebook, puis Exporter sur mon appareil.",
            "Sélectionnez Messages et la période, et réglez le format sur JSON, et non HTML. Choisissez ensuite Commencer l’exportation.",
            "Facebook prépare le fichier et vous prévient quand il est prêt, ce qui peut prendre du temps. Téléchargez ensuite le ZIP.",
            "Revenez ici, choisissez le ZIP, puis la discussion.",
          ],
        },
        instagram: {
          any: [
            "Dans Instagram, ouvrez votre profil, touchez ☰ et ouvrez l’Espace Comptes, ou allez sur accountscenter.instagram.com dans un navigateur.",
            "Choisissez Vos informations et autorisations → Exporter vos informations. Certains comptes affichent Télécharger vos informations.",
            "Choisissez Créer une exportation, votre profil Instagram, puis Exporter sur mon appareil.",
            "Sélectionnez Messages et la période, et réglez le format sur JSON, et non HTML. Choisissez ensuite Commencer l’exportation.",
            "Instagram prépare le fichier et vous prévient quand il est prêt, ce qui peut prendre du temps. Téléchargez ensuite le ZIP.",
            "Revenez ici, choisissez le ZIP, puis la discussion.",
          ],
        },
        line: {
          phone: [
            "Ouvrez la conversation dans LINE et touchez ≡ en haut.",
            "Touchez Paramètres → Exporter l’historique de discussion. Certaines versions affichent Autres paramètres → Exporter l’historique de discussion.",
            "Enregistrez le fichier .txt sur votre téléphone ou envoyez-le-vous.",
            "Revenez ici, touchez Sélectionner le fichier et choisissez le fichier .txt.",
          ],
        },
        kakaotalk: {
          phone: [
            "Ouvrez la discussion dans KakaoTalk, touchez ≡ puis l’icône ⚙.",
            "Touchez Exporter les messages. Texte seul donne un fichier .txt ; en enregistrant tous les messages, photos et vidéos s’ajoutent dans un ZIP.",
            "Enregistrez le fichier sur votre téléphone ou envoyez-le-vous.",
            "Revenez ici, touchez Sélectionner le fichier et choisissez le .txt ou le ZIP.",
          ],
          computer: [
            "KakaoTalk pour Windows exporte une discussion en fichier .txt, KakaoTalk pour Mac en fichier .csv.",
            "Exportez la discussion dans l’application, puis déposez le fichier dans la zone ici.",
          ],
        },
      },
    },
  },
  chatChooser: {
    title: "Quelle discussion ?",
    intro:
      "Cet export contient plusieurs discussions. Choisissez celle à ouvrir : elle reste sur cet appareil.",
    messages: "{count} messages",
  },
  uploadFlow: {
    cloudPrivateLine: "IA dans le cloud · Anonymisée",
    skip: "Passer à l’import",
    reportTitle: "Vois les statistiques de ton chat {messenger}",
    direct: "Clique pour importer directement",
    showSample: "Voir d’abord un exemple",
    optionalAiPrivateLine: "Privé sur l'appareil · IA cloud en option",
    privateLine: "100 % privé – rien n'est mis en ligne",
    aiPrivateLine: "IA gratuite sur ton appareil · IA cloud en option",
    tryNow: "Analyse ton chat",
    titles: {
      viewer: "Ouvre et lis ta discussion {messenger}",
      beforeSwitch:
        "Enregistre ta conversation {messenger} en PDF avant de changer",
      voice: "Transforme tes messages vocaux {messenger} en texte",
      ai: "Obtiens ton rapport IA {messenger}",
      pdf: "Transforme ton chat {messenger} en PDF",
      court: "Obtiens ton chat {messenger} en PDF de preuve",
      words: "Compte les mots de ton chat {messenger}",
      messages: "Compte les messages de ton chat {messenger}",
      heatmap: "Vois tes heures de pointe sur {messenger}",
      inactivity: "Obtiens ton rapport d’inactivité {messenger}",
      textingFirst: "Vois qui écrit en premier dans ton chat {messenger}",
      losingInterest: "Compare vos délais de réponse sur {messenger}",
      whatToReply: "Rédige une réponse à un message {messenger}",
      sameFight: "Repère les schémas de vos disputes sur {messenger}",
      brandon: "Compare vos styles d'écriture sur {messenger}",
      wrapped: "Obtiens ton {messenger} Wrapped",
      newYear: "Trouve tes bonnes résolutions dans ton chat {messenger}",
    },
    ctas: {
      viewer: "Ouvrir ma discussion",
      beforeSwitch: "Enregistrer en PDF",
      voice: "Transcrire mes vocaux",
      ai: "Analyser avec l’IA",
      pdf: "Créer mon PDF",
      court: "Créer mon PDF de preuve",
      wrapped: "Créer mon Wrapped",
    },
    ctaAnother: "Utiliser un autre chat",
    sample: "Voir un exemple",
    sampleWrapped: "Voir un exemple de Wrapped",
    progress: "{step} sur {total}",
    back: "Retour",
    close: "Fermer",
    appTitle: "D’où vient votre conversation ?",
    appText: "Nous vous montrons comment obtenir le fichier.",
    stepsTitle: "Obtenez le fichier de votre conversation {messenger}",
    haveFile: "J’ai mon fichier",
    pickTitle: "Choisissez le fichier de la conversation",
    pickText: "Le fichier que vous venez d’enregistrer.",
    stepsAgain: "Revoir les étapes",
    privacy:
      "Lu dans votre navigateur. Votre conversation reste sur votre appareil, sauf si vous interrogez l'IA dans le cloud ou la partagez.",
    reading: "Lecture de {count} messages…",
    read: "{count} messages lus",
  },
  whoAreYou: {
    title: "Lequel, c’est toi ?",
    text: "Pour que tes messages apparaissent comme les tiens : dans le chat, le PDF, l’IA et Wrapped. Seulement sur cet appareil.",
    textReply:
      "Pour que la réponse soit écrite comme la tienne. Seulement sur cet appareil.",
    skip: "Passer",
  },
  // The hub (pages/chats.vue): every saved chat and what was done with it
  hub: {
    resultsMissing:
      "Cette discussion n'est pas enregistrée sur cet appareil. Importez-la à nouveau pour voir ses résultats.",
    seoTitle: "Vos conversations",
    lead: "1 conversation, enregistrée sur cet appareil | {n} conversations, enregistrées sur cet appareil",
    leftOff: "Là où vous vous êtes arrêté",
    continue: "Continuer",
    messages: "{count} messages",
    chipReadings: "1 analyse | {n} analyses",
    chipQuestions: "1 question | {n} questions",
    chipPictures: "1 image | {n} images",
    chipPdfs: "1 PDF | {n} PDF",
    addTitle: "Ajouter une conversation",
    addText:
      "Déposez un export de conversation. Il est enregistré sur cet appareil, comme chaque import.",
    storage: "Stockage et confidentialité",
    empty:
      "Aucune conversation n'est encore enregistrée sur cet appareil. Importez-en une et elle apparaîtra ici.",
    youAre: "Vous êtes {name}",
    askTitle: "Interrogez votre conversation",
    askText: "Votre question ouvre l'analyse IA de cette conversation.",
    askLabel: "Votre question",
    askPlaceholder: "Quand avons-nous…",
    askButton: "Demander",
    tileReading: "Analyse IA",
    tileReadingLatest: "La dernière, du {date}",
    tileReadingNone: "Laissez l'IA lire cette conversation",
    tileStats: "Chiffres",
    tileStatsText: "Graphiques et statistiques",
    tilePdf: "PDF",
    tilePdfText: "La conversation en document",
    tileWrapped: "Wrapped",
    tileWrappedText: "Votre année en récit",
    everything: "Tout jusqu'ici",
    everythingText: "Rouvrez n'importe quel élément.",
    undated: "Date non conservée",
    itemFirstUpload: "Premier import",
    itemUpload: "Nouvel export",
    itemUploadTitle: "{count} messages, {range}",
    itemReading: "Analyse",
    itemCoach: "Question",
    itemCoachMore:
      "1 autre question dans cet échange | {n} autres questions dans cet échange",
    itemPicture: "Image à partager",
    itemPictureTitle: "L'image de votre analyse",
    itemWrapped: "Wrapped",
    itemWrappedTitle: "Wrapped {year} créé",
    itemPdf: "PDF",
    itemCourt: "Document pour le tribunal",
    itemVisa: "Document pour le visa",
    itemPdfPreview: "Aperçu gratuit, {range}",
    itemPdfFull: "PDF complet, {range}",
    itemVoice: "Messages vocaux",
    itemVoiceTitle: "Transcrits en texte",
    itemReplyTitle: "Aide à la réponse avec toute la conversation",
    known: "Ce que nous savons jusqu'ici",
    knownText:
      "Utilisé pour chaque réponse et chaque lecture dans le cloud de cette conversation, anonymisé comme elle. Vous pouvez le corriger ou le retirer.",
    knownEmpty:
      "Rien pour l'instant. Ce qu'une lecture par l'IA découvre sur cette conversation apparaîtra ici.",
    knownManage: "Gérer",
    knownDone: "Terminé",
    knownFromReading: "De la lecture du {date}",
    knownByYou: "Ajouté par vous",
    knownRemove: "Retirer",
    knownEdit: "Corriger ce constat",
  },
  chatUpdate: {
    title: "C'est ta discussion avec {name}",
    text: "{count} nouveau message depuis le {date}. | {count} nouveaux messages depuis le {date}.",
    kept: "Tes analyses, conversations et images restent.",
    renamed:
      "« {name} » s'appelle « {saved} » dans la discussion enregistrée : la même personne, qui garde ce nom.",
    update: "Mettre à jour {name}",
    separate: "Garder comme discussion séparée",
  },
  library: {
    toResults: "Tous les résultats",
    saved: "Enregistré sur cet appareil",
    dontKeep: "Ne pas garder",
    notKept: "Non enregistré sur cet appareil",
    keep: "Le garder",
    notKeptUnavailable:
      "Ce navigateur ne le permet pas ici, dans une fenêtre privée par exemple. La conversation reste ouverte jusqu'à la fermeture de cet onglet.",
    notKeptFull:
      "Le stockage de cet appareil est plein. La conversation reste ouverte jusqu'à la fermeture de cet onglet.",
    panelOpen: "Ce qui est enregistré sur cet appareil",
    yourChats: "Vos conversations",
    open: "Ouvrir",
    more: "Plus d’options",
    continueIn: "Continuer dans {tool}",
    forget: "Oublier",
    forgetConfirm: "Oublier « {name} » sur cet appareil ?",
    cancel: "Annuler",
    showAll: "Tout afficher ({count})",
    peopleMore: "{names} et {count} de plus",
    openedAgo: "ouverte {time}",
    useSaved: "Utiliser une conversation enregistrée",
    useAnother: "Utiliser une autre conversation enregistrée",
    runOnChat: "Essayez avec votre conversation avec {name}",
    runOnGroup: "Essayez avec {name}",
    offerNote: "Enregistrée sur cet appareil · sans nouvel import",
    panelTitle: "Enregistré sur cet appareil",
    panelIntro:
      "Vos conversations restent dans ce navigateur pour que vous puissiez y revenir sans les importer à nouveau. Elles restent sur cet appareil, sauf si vous interrogez l'IA dans le cloud ou les partagez, et ne sont jamais stockées sur nos serveurs.",
    panelShared:
      "Toute personne qui utilise ce navigateur peut les ouvrir. Sur un appareil partagé, oubliez-les quand vous avez terminé.",
    forgetThis: "Oublier cette conversation",
    storageTitle: "Stockage",
    storageChats: "Vos conversations enregistrées occupent {size}.",
    storageSite:
      "Tout ce que ce site conserve ici : {used} sur {quota} disponibles.",
    persisted: "Ce navigateur les conserve de manière fiable.",
    notPersisted:
      "Ce navigateur peut les effacer s'il manque de place ou après des semaines sans visite.",
    persistButton: "Demander au navigateur de les conserver",
    persistDenied:
      "Le navigateur a refusé. Un fichier de sauvegarde est la copie toujours en sécurité.",
    iosHint:
      "Sur iPhone et iPad, Safari efface les données d'un site après quelques semaines sans visite. Pour garder vos conversations, ajoutez WhatsAnalyze à l'écran d'accueil : touchez Partager, puis « Sur l'écran d'accueil ».",
    backupTitle: "Sauvegarde",
    backupText:
      "Téléchargez toutes vos conversations enregistrées dans un seul fichier. Pour les restaurer, déposez le fichier sur ce panneau ou sur une zone d'import.",
    backupDownload: "Télécharger la sauvegarde",
    backupRestore: "Restaurer une sauvegarde",
    backupDownloaded: "Conversations dans la sauvegarde : {count}",
    backupRestored: "Conversations restaurées depuis la sauvegarde : {count}",
    backupInvalid: "Ce fichier n'est pas une sauvegarde WhatsAnalyze.",
    forgetTitle: "Oublier",
    autoForget: "Oublier les conversations non ouvertes depuis 90 jours",
    autoForgetText:
      "Vérifié à chaque retour. Un navigateur ne peut rien effacer tant que le site est fermé.",
    forgetAll: "Tout oublier",
    forgetAllConfirm:
      "Oublier toutes les conversations, analyses et échanges enregistrés sur cet appareil ? C'est irréversible.",
    readingsTitle: "Analyses précédentes",
    readingGeneral: "Analyse générale",
    ranLocal: "Sur cet appareil",
    ranCloud: "Cloud",
    ranPreview: "Aperçu cloud",
  },
  // The AI examples on the landing pages (components/ai/AiExamples.vue)
  aiExamples: {
    title: "Vous lui plaisez ? Demandez à votre conversation.",
    text: "Conversation d'exemple ci-dessous.",
    where:
      "L'analyse IA se fait gratuitement sur votre appareil ou avec l'IA cloud, plus puissante (Pro).",
    pick: "Choisissez une question",
    asks: "{name} demande",
    sample: "Conversation d'exemple",
    open: "Afficher l'analyse complète",
    openCharts: "Afficher tous les graphiques",
    note: "Voici une lecture Pro complète de l'IA cloud. Sans Pro, vous recevez un aperçu gratuit, avec la réponse et les premiers graphiques, ou une lecture complète mais plus simple avec l'IA sur votre appareil.",
  },
  // The two views of the results (components/charts/Results.vue)
  resultsTabs: {
    label: "Vos résultats",
    statistics: "Statistiques",
    ai: "Analyse IA",
  },
  askAiCard: {
    sent: "Choisir une question envoie la discussion à l'IA (Anthropic ou OpenAI), anonymisée d'abord sur ton appareil.",
    title: "Interrogez l'IA sur cette conversation",
    text: "Au-delà des chiffres : laissez l'IA lire cette conversation et répondre à votre question. Elle est d'abord anonymisée sur votre appareil, sans nouvel envoi.",
  },
  // The lens card on the analyzer results (components/charts/ResultsLenses.vue)
  resultsLenses: {
    title: "Regardez de plus près",
    text: "Calculé à partir de l'heure d'envoi de chaque message, sur votre appareil.",
  },
  toolsAi: {
    autoSend: "Envoi à l'IA dans {n} s",
    autoSendCancel: "Annuler",
    // A reading sent to the other person in the chat (AiSendReading.vue, AiSentReading.vue)
    sendButton: "Envoyer à {name}",
    sendButtonAnyone: "Envoyer cette analyse",
    sendPreparing: "Création du lien privé…",
    sendPreviewMessage: "Votre message WhatsApp à {name}",
    sendPreviewPage: "Ce que {name} verra en ouvrant le lien",
    sendWhatsApp: "Envoyer sur WhatsApp",
    sendBack: "Retour",
    sendDone:
      "WhatsApp s'ouvre : choisissez-y votre conversation avec {name} et envoyez.",
    shareTitle: "Faites suivre cette analyse",
    shareTextPlain: "Envoie l'analyse complète par un lien privé.",
    shareButton: "Partager le lien",
    shareCopy: "Copier le lien",
    shareCopiedCard:
      "Lien copié. Colle-le dans un chat et la carte s'affichera en aperçu.",
    shareDrawing: "Ta carte est en train d'être dessinée…",
    shareRetry: "Réessayer",
    shareCardRefused:
      "Ce chat ne peut pas être dessiné, mais le lien fonctionne.",
    sharePrivacyCard:
      "Toute personne ayant le lien voit l'image et sa phrase pendant 30 jours. L'analyse elle-même reste chiffrée de bout en bout.",
    sharePrivacyPlain:
      "Le lien est chiffré de bout en bout : seule une personne qui a le lien complet peut l'ouvrir.",
    shareMessage: "Ce qu'une IA voit dans notre chat :",
    sharePreviewAbout:
      "Une IA a lu notre chat : qui est qui, comment on se parle et de quoi. Touche pour voir l'analyse complète.",
    imageKicker: "Notre chat, selon l'IA",
    coverDrawing: "Ton image arrive…",
    coverReady: "Ton image est prête",
    coverWhole: "La voir en entier",
    coverLocked: "Ton image est incluse dans Pro",
    coverShare: "Partager",
    passOnText:
      "Envoyez-la à {name}, qui verra exactement cette analyse et pourra obtenir la sienne. Ou partagez le lien avec qui vous voulez.",
    passOnTextAnyone:
      "Envoyez-la à l'autre personne, qui verra exactement cette analyse et pourra obtenir la sienne. Ou partagez le lien avec qui vous voulez.",
    passOnLink:
      "Partagez le lien avec qui vous voulez : on y voit exactement cette analyse.",
    coverFailed: "L'image n'a pas pu être dessinée.",
    coverNoMore: "Vous avez dessiné les images du jour. D'autres demain.",
    bubbleNow: "maintenant",
    coverDrawnBy:
      "OpenAI la dessine à partir des rôles, de l'ambiance, des sujets et d'un moment de l'analyse, jamais des noms ni des messages du chat.",
    imageAlt: "Une illustration du chat : {vibe}",
    sendFineprint:
      "Le lien est chiffré : seule une personne disposant du lien complet peut l'ouvrir. Il contient cette analyse, pas la conversation elle-même.",
    sendMessageBetter:
      "J'ai demandé à une IA comment on pourrait mieux communiquer, à partir de notre conversation WhatsApp. Voilà ce qu'elle a dit : {link}",
    sendMessageNone:
      "J'ai fait lire notre conversation WhatsApp à une IA. Voilà ce qu'elle y a vu : {link}",
    sentEyebrow: "Partagé avec vous",
    sentTitle: "{name} a partagé une analyse de votre conversation",
    sentTextBetter:
      "{name} a demandé à une IA comment vous pourriez mieux communiquer tous les deux, à partir de votre conversation WhatsApp. Voici l'analyse que {name} a reçue, sans modification.",
    sentTextNone:
      "{name} a fait lire à une IA votre conversation WhatsApp à deux. Voici l'analyse que {name} a reçue, sans modification.",
    sentNote:
      "C'est ce qu'une IA a lu dans la conversation, pas quelque chose que {name} a écrit.",
    sentCtaTitle: "Obtenez votre propre analyse de cette conversation",
    sentCtaText:
      "Vous avez la même conversation sur votre téléphone. Exportez-la depuis WhatsApp et voyez ce que l'IA y lit. Votre première analyse est un aperçu gratuit, et la conversation est anonymisée sur votre appareil avant qu'une IA ne la voie.",
    sentCtaUpload: "Essayer avec ma propre conversation",
    sentCtaSample: "Voir d'abord la conversation d'exemple",
    cloudAllowance: "Encore {remaining} analyses cloud sur {limit} aujourd'hui",
    cloudAllowanceOut:
      "Vous avez utilisé les analyses cloud du jour — nouvelles demain.",
    faq6Q:
      "Dois-je retirer quelque chose avant d'utiliser l'IA dans le cloud ?",
    faq6A:
      "Les noms des participants, numéros de téléphone, e-mails, liens et numéros de compte (IBAN) sont remplacés automatiquement avant tout envoi. Les autres noms cités dans les messages restent. En revanche, les mots de passe, codes PIN et autres secrets écrits dans une conversation ne peuvent pas être détectés de façon fiable. Si votre conversation en contient, utilisez l'IA sur l'appareil, ou ouvrez d'abord « Voir exactement ce que recevrait l'IA dans le cloud » pour vérifier.",
    askTitle: "Personnalisez (facultatif)",
    askMeLabel: "Lequel est vous ?",
    askLabel: "Que voulez-vous savoir ?",
    ask_into: "L'autre personne est-elle intéressée par moi ?",
    ask_arguments: "Qui a les arguments les plus convaincants ?",
    ask_worried: "Y a-t-il quelque chose qui devrait m'inquiéter ?",
    ask_gift: "Quel serait un bon cadeau pour l'autre personne ?",
    ask_effort: "Qui fait le plus d'efforts dans cette conversation ?",
    ask_better: "Comment pourrions-nous mieux communiquer ?",
    askCustom: "Poser votre propre question",
    askCustomPlaceholder:
      "p. ex. Pourquoi nos conversations s'essoufflent-elles toujours ?",
    askNeedsMe:
      "Choisissez d'abord qui vous êtes, pour que l'IA sache qui pose la question.",
    askAboutBoth:
      "Cette analyse parle de vous deux en vous nommant, pour que vous puissiez ensuite l'envoyer à {name}.",
    askBackgroundLabel: "Que devrait savoir l'IA ?",
    askBackgroundPlaceholder:
      "p. ex. On s'est séparés en juillet, mais on se parle encore tous les jours.",
    askBackgroundNote:
      "Ce que la conversation ne montre pas : ce que vous êtes l'un pour l'autre, ce qui s'est passé en dehors. Les noms des participants, numéros et liens sont retirés, comme dans la conversation.",
    progressKeepOpen:
      "Gardez cette page ouverte : changer d'app met l'IA en pause.",
    reportCoverage: "{total} messages, {from} – {to} · l'IA en a lu {read}",
    reportCoverageParts:
      "{total} messages, {from} – {to} · l'IA en a lu {read} en {parts} parties",
    progressRead: "Lecture de votre conversation : partie {part} sur {total}",
    progressWrite: "Rédaction de votre rapport…",
    localCrashed:
      "La dernière fois, cet appareil a manqué de mémoire avec l'IA locale et la page s'est rechargée. Vous pouvez réessayer après avoir fermé d'autres applications et onglets, ou utiliser l'IA dans le cloud, qui fonctionne sur tous les téléphones.",
    progressDownload:
      "Téléchargement du modèle d'IA (une seule fois) : {done} sur {total} Mo",
    progressEta: "Encore environ {time}",
    progressEtaPending: "Estimation du temps restant…",
    progressPrepare:
      "Préparation de l'IA sur votre appareil, rien de plus à télécharger…",
    stage_download: "Téléchargement",
    stage_prepare: "Préparation",
    stage_read: "Lecture",
    localDownloaded: "Déjà téléchargé sur cet appareil",
    dataTitle: "Télécharger {gb} Go en données mobiles ?",
    dataTextCellular:
      "Vous semblez être en données mobiles. L'IA sur l'appareil nécessite un téléchargement unique d'environ {gb} Go, qui peut épuiser votre forfait ou entraîner des frais. Connectez-vous d'abord au Wi-Fi si possible.",
    dataTextUnknown:
      "Nous ne pouvons pas savoir si vous êtes en Wi-Fi. L'IA sur l'appareil nécessite un téléchargement unique d'environ {gb} Go ; en données mobiles, cela peut épuiser votre forfait ou entraîner des frais.",
    dataContinue: "Télécharger quand même",
    dataCancel: "Attendre le Wi-Fi",
    seoTitle: "Analyse de conversation WhatsApp par IA – Essai gratuit",
    seoDescription:
      "Analysez votre conversation WhatsApp avec l'IA : lui plaisez-vous, qui fait le plus d'efforts, qu'est-ce qui revient ? Anonymisée sur votre appareil. Essai gratuit.",
    ogTitle: "Analyse de conversation WhatsApp par IA",
    ogDescription:
      "Laissez l'IA lire votre conversation WhatsApp et vous dire qui est qui, comment vous échangez et de quoi vous parlez — en privé sur votre appareil ou dans le cloud.",
    heroEyebrow: "Analyse de chat par IA",
    heroTitle: "Analyse de conversation WhatsApp par IA",
    heroSubtitle:
      "Voyez comment chacun écrit et revivez les meilleurs moments de votre conversation.",
    heroNote:
      "IA gratuite sur ton appareil · L'IA cloud ne reçoit que des extraits anonymisés",
    chooseEyebrow: "Votre rapport IA",
    askedLabel: "Votre question",
    askChange: "Changer la question ou ajouter du contexte",
    chooseTitle: "Laissez l'IA lire votre conversation",
    chooseText:
      "Votre navigateur anonymise la conversation avant tout envoi. L'IA dans le cloud fonctionne sur n'importe quel téléphone et donne les réponses les plus fines. Vous préférez que rien ne quitte votre appareil ? Utilisez le mode privé ci-dessous.",
    privateTitle: "Mode privé",
    privateDownload:
      "Fonctionne sur cet appareil, environ {gb} Go à télécharger",
    privateDownloaded: "Fonctionne sur cet appareil, déjà téléchargé",
    privateUnavailable: "Fonctionne sur cet appareil, indisponible ici",
    privateEnglish:
      "L'analyse sera en anglais : le petit modèle de l'appareil n'écrit que quelques langues",
    localTitle: "Ou lancez-la sur cet appareil",
    localTag: "CONFIDENTIALITÉ MAXIMALE · FONCTIONNE HORS LIGNE",
    localPro1: "Rien ne quitte votre appareil, même pas anonymisé",
    localPro2: "Gratuit, sans compte",
    localPro3: "Fonctionne hors ligne une fois le modèle téléchargé",
    localCon1: "Un gros téléchargement unique : environ {gb} Go",
    localCon2:
      "Nécessite un téléphone ou un ordinateur récent, et peut ne pas fonctionner sur tous les appareils",
    localCon3:
      "Petit modèle : analyse plus simple, et une longue conversation est lue en plusieurs parties, ce qui prend quelques minutes",
    localButton: "Analyser sur cet appareil",
    localUnsupported:
      "Votre navigateur ne prend pas en charge WebGPU, nécessaire à l'IA locale. Essayez la dernière version de Chrome, Edge ou Safari, ou utilisez l'IA dans le cloud.",
    localUnsupportedDevice:
      "Cet appareil ne peut pas exécuter l'IA sur l'appareil pour le moment. L'IA dans le cloud fonctionne sur n'importe quel téléphone.",
    cloudTitle: "IA cloud anonymisée",
    cloudTag: "RECOMMANDÉ · MEILLEURE QUALITÉ",
    cloudTagPreview: "RECOMMANDÉ · APERÇU GRATUIT",
    cloudPro1:
      "Anonymisée d'abord sur votre appareil : chaque personne de la conversation devient « Person A », « Person B »…, et les numéros de téléphone, e-mails, liens et IBAN sont supprimés avant tout envoi",
    cloudPro2:
      "Un modèle d'IA de pointe : une analyse bien plus fine et plus juste",
    cloudPro3:
      "Fonctionne sur n'importe quel téléphone, prêt en 30 secondes environ",
    cloudPro4:
      "Lit jusqu'à environ 10 000 messages d'un coup, soit la plupart des conversations en entier",
    cloudPro4Preview:
      "Gratuit, sans compte : le résumé, la réponse à votre question et un premier aperçu de chaque section",
    cloudCon1:
      "Les extraits anonymisés quittent votre appareil : notre fournisseur d'IA (Anthropic ou OpenAI) les traite",
    cloudCon2: "Le rapport complet fait partie de l'abonnement WhatsAnalyze",
    cloudButton: "Obtenir mon rapport IA",
    cloudSubscribe: "S'abonner pour le rapport complet",
    cloudPreviewButton: "Obtenir mon aperçu IA gratuit",
    error_preview_used:
      "Vous avez déjà utilisé l'aperçu gratuit du jour. Abonnez-vous pour le rapport complet, ou réessayez demain.",
    fallbackLocal:
      "Inutile d'attendre : lancez plutôt l'analyse sur cet appareil. C'est gratuit, et rien ne quitte votre appareil.",
    lockedTitle: "Avec Pro",
    lockedPro1: "La lecture complète, sur toute ta discussion",
    lockedPro2: "Le coach, pour chaque question ensuite",
    lockedPro3: "Aide à la réponse : quoi répondre",
    lockedPro4: "L'image à partager de ta lecture",
    lockedPro5: "Relis-la plus tard, quand ta discussion avance",
    previewPartial:
      "L'aperçu lit une partie de cette discussion. La lecture complète la lit en entier.",
    previewPartialLong:
      "L'aperçu lit une partie de cette discussion. La lecture complète en lit quatre fois plus.",
    lockedButton: "Débloquer le rapport complet",
    cloudConsent:
      "Les noms des participants, numéros de téléphone, e-mails et liens sont remplacés avant l'envoi. Les autres noms cités dans les messages restent. Nous ne conservons pas votre conversation et le fournisseur ne s'en sert pas pour l'entraînement.",
    cloudConsentKnown:
      "Ce que les lectures précédentes de cette conversation ont trouvé est envoyé avec, anonymisé de la même façon. Vous pouvez en retirer chaque élément dans « Vos conversations ».",
    builtOn:
      "S'appuie sur 1 constat de lectures précédentes | S'appuie sur {n} constats de lectures précédentes",
    coachSentKnown: "Constats de lectures précédentes, envoyés avec :",
    previewToggle: "Voir exactement ce que recevrait l'IA dans le cloud",
    previewText:
      "Voici tout ce qui est envoyé. Les vrais noms sont remis en place sur votre appareil à l'arrivée de la réponse.",
    progressLocal: "L'IA lit votre conversation sur votre appareil…",
    progressCloud:
      "L'IA lit votre conversation… cela prend environ 20 secondes.",
    error_local:
      "L'IA locale n'a pas pu démarrer. Réessayez, ou utilisez l'IA dans le cloud.",
    error_local_unsupported:
      "Ce navigateur ne peut pas encore faire tourner l'IA locale. Essayez la dernière version de Chrome ou d'Edge, ou utilisez l'IA dans le cloud.",
    error_local_memory:
      "L'IA locale a manqué de mémoire. Fermez d'autres onglets et réessayez, ou utilisez l'IA dans le cloud.",
    error_cloud:
      "L'IA dans le cloud est indisponible pour le moment. Réessayez dans une minute.",
    error_not_subscribed:
      "Votre abonnement n'a pas pu être vérifié. Reconnectez-vous sur la page d'abonnement.",
    error_daily_limit:
      "Vous avez atteint la limite quotidienne d'analyses dans le cloud. Réessayez demain.",
    error_local_invalid:
      "L'IA locale s'est embrouillée avec cette conversation. Réessayez, ou utilisez l'IA dans le cloud pour de meilleurs résultats.",
    error_no_messages:
      "Nous n'avons trouvé aucun message texte à analyser dans cette conversation.",
    error_local_gpu:
      "Le pilote graphique n'a pas pu démarrer l'IA locale. Redémarrer le navigateur aide souvent ; sinon, utilisez l'IA dans le cloud.",
    error_local_network:
      "La connexion a été coupée pendant le téléchargement du modèle d'IA. Vérifiez votre connexion et réessayez : le téléchargement reprend là où il s'est arrêté. Ou utilisez l'IA dans le cloud.",
    error_local_storage:
      "Il n'y a pas assez d'espace libre sur cet appareil pour le modèle d'IA. Libérez de l'espace et réessayez, ou utilisez l'IA dans le cloud.",
    error_preview_cap:
      "Tous les aperçus gratuits dans le cloud du jour ont été utilisés. Abonnez-vous pour le rapport complet, ou réessayez demain.",
    localUnsupportedGpu:
      "Le pilote graphique n'a pas pu démarrer l'IA locale. Redémarrer le navigateur peut aider ; l'IA dans le cloud fonctionne tout de suite.",
    localUnsupportedStorage:
      "L'IA locale a besoin d'environ {gb} Go d'espace libre, et cet appareil ne les a pas pour le moment. Libérez de l'espace, ou utilisez l'IA dans le cloud.",
    fallbackSends:
      "L'IA locale n'a rien envoyé de votre conversation. Si vous touchez ce bouton, des messages de votre conversation quittent votre appareil et vont à notre IA dans le cloud (Anthropic ou OpenAI).",
    localRetry: "Réessayer sur cet appareil",
    computerText:
      "Vous préférez que cela reste privé ? Essayez sur un ordinateur. Il faudra y ouvrir WhatsAnalyze et charger à nouveau votre conversation. Il faut une version récente de Chrome, Edge ou Safari, environ 1,5 Go d'espace libre et une puce graphique assez puissante : cela ne marche donc pas sur tous les ordinateurs.",
    computerLink: "Envoyer le lien à mon ordinateur",
    fallbackPreview: "Essayer plutôt l'aperçu gratuit dans le cloud",
    fallbackCloud: "Analyser plutôt dans le cloud",
    dataUseCloud: "Utiliser plutôt l'IA dans le cloud",
    progressRetry:
      "La connexion a été coupée. Reprise du téléchargement là où il s'est arrêté…",
    reportCloud: "ANALYSÉ PAR L'IA DANS LE CLOUD",
    reportLocal: "ANALYSÉ SUR VOTRE APPAREIL",
    reportTitle: "Ce que l'IA voit dans votre conversation",
    peopleTitle: "Qui est qui",
    dynamicsTitle: "Votre façon d'échanger",
    topicsTitle: "Vos sujets de conversation",
    highlightsTitle: "Moments mémorables",
    reportDisclaimer:
      "L'IA voit des tendances dans ce que vous avez écrit, pas dans ce qui s'est passé hors ligne. Touchez une citation pour la vérifier vous-même.",
    whyTitle: "Pourquoi nous le pensons",
    nextStepsTitle: "Qu'en faire",
    stepTry: "Essayer",
    stepAsk: "Demander au coach",
    stepWatch: "Surveiller",
    remindButton: "Me le rappeler dans 4 semaines",
    remindDone: "C'est noté. Les rappels arrivent bientôt.",
    badgeStarts: "Qui commence",
    badgeReply: "Réponse typique",
    pace_week: "Messages par semaine",
    pace_month: "Messages par mois",
    pace_quarter: "Messages par trimestre",
    badgeEarlier: "Avant",
    badgeRecent: "3 derniers mois",
    lockedQuotes: "1 message cité | {n} messages cités",
    lockedMoments: "1 autre moment | {n} autres moments",
    lockedWhy: "Pourquoi : {n} points",
    lockedSteps: "1 à essayer · 1 à demander au coach · 1 à surveiller",
    ratingQuestion: "Est-ce que ça sonne juste ?",
    ratingUp: "Oui, ça sonne juste",
    ratingDown: "Non, pas vraiment",
    ratingThanks: "Merci pour votre avis.",
    ratingReason_generic: "Trop général",
    ratingReason_wrong: "Faux",
    ratingReason_nothing_new: "Rien de nouveau",
    ratingReason_too_short: "Trop court",
    tryCloud: "Comparer avec l'IA dans le cloud",
    // The reading's charts
    storyTitle: "Votre histoire jusqu’ici",
    storyTap: "touchez un moment",
    moodTitle: "L’ambiance, mois par mois",
    moodSub: "compté dans ce que vous avez écrit",
    moodLaughs: "rires",
    moodWarm: "mots doux",
    moodSorrys: "excuses",
    changedTitle: "Ce qui a changé récemment",
    changedSub: "les 3 derniers mois par rapport à avant",
    changedSame: "pareil,",
    changedReply: "Réponse typique : {name}",
    changedLaughs: "Rires par mois",
    changedStarts: "Conversations lancées : {name}",
    scoreTitle: "Vous deux",
    scoreSub: "compatibilité, d’après vos messages",
    scoreLabel: "Compatibilité : {n} sur 100",
    scoreWarmth: "Chaleur",
    scoreWarmthWhy: "Des mots doux ou des rires dans {n} % de vos messages",
    scoreRepair: "Réconciliation",
    scoreRepairWhy:
      "{n} excuses sur {total} suivies d’un mot doux ou d’un rire dans la journée",
    scoreBalance: "Équilibre",
    scalesTitle: "Styles d’écriture",
    scalesSub: "d’après vos messages",
    scale_direct_from: "Le dit franchement",
    scale_direct_to: "Le suggère",
    scale_reply_from: "Répond vite",
    scale_reply_to: "Répond tard",
    scale_planner_from: "Prévoit",
    scale_planner_to: "Improvise",
    scale_emoji_from: "Beaucoup d’emojis",
    scale_emoji_to: "Texte seul",
    balanceTitle: "Qui porte quoi",
    balance_starts: "Lance la conversation",
    balance_messages: "Messages",
    balance_questions: "Pose des questions",
    balance_sorry: "S’excuse",
    balance_laughs: "Rit",
    balanceNote: "3 derniers mois ; le trait noir montre la période d’avant.",
    balanceWhole: "Toute la discussion, trop peu récemment : {rows}.",
    attachment_secure: "Sécure",
    attachment_anxious: "Anxieux",
    attachment_avoidant: "Évitant",
    anotherTitle: "Essayez une autre discussion",
    anotherText:
      "Meilleurs amis, famille, le groupe qui ne dort jamais : chaque discussion a son histoire.",
    anotherButton: "Choisir une autre discussion",
    coachTitle: "Demande à ton chat",
    coachText:
      "Pose n'importe quelle question sur ce chat et vois les messages sur lesquels repose chaque réponse. Ou colle un message que tu vas envoyer et obtiens une version plus calme et plus claire.",
    coachSuggestions: "Essaie de demander :",
    coachRead: "{messages} messages lus dans {conversations} conversations",
    coachSeeSent: "voir ce qui a été envoyé",
    coachSentNote:
      "Ta question et ces extraits ont été envoyés à OpenAI pour y répondre. Les noms des participants ont d'abord été remplacés sur ton appareil. Les autres noms restent, et le remplacement peut manquer des surnoms ou des noms écrits autrement.",
    coachSentQuestion: "Ta question, telle qu'elle a été envoyée :",
    coachSentExcerpts: "Extraits choisis pour cette question :",
    coachSentSample: "L'échantillon envoyé avec chaque question :",
    coachCite: "Ouvrir le message de {name}, {date}",
    coachChatTitle: "Dans le chat",
    coachClose: "Fermer",
    coachNudgeTitle: "C'était ta dernière question gratuite aujourd'hui",
    coachNudgeText:
      "Continue à poser tes questions avec Pro : plus de questions et d'analyses chaque jour, chacune lisant une plus grande partie de ton chat.",
    coachNudgeButton: "Continuer avec Pro",
    suggest_none_1: "De quoi parlons-nous le plus ?",
    suggest_none_2: "Quel a été notre moment le plus drôle ?",
    suggest_none_3: "Comment notre chat a-t-il changé avec le temps ?",
    suggest_into_1:
      "Quand l'autre personne a-t-elle semblé la plus intéressée par moi ?",
    suggest_into_2: "Ses réponses ont-elles changé ces derniers temps ?",
    suggest_into_3: "Que fait-elle quand je ne donne pas de nouvelles ?",
    suggest_arguments_1: "Comment nos disputes commencent-elles d'habitude ?",
    suggest_arguments_2: "Comment nous réconcilions-nous après une dispute ?",
    suggest_arguments_3: "Sur quoi portait notre dernière dispute ?",
    suggest_worried_1: "Qu'est-ce qui a changé ces dernières semaines ?",
    suggest_worried_2: "Y a-t-il un schéma dont nous devrions parler ?",
    suggest_worried_3:
      "De quoi l'autre personne semble-t-elle avoir besoin de ma part ?",
    suggest_gift_1: "Qu'a-t-elle dit aimer ou vouloir ?",
    suggest_gift_2: "Quels lieux ou projets l'ont enthousiasmée ?",
    suggest_gift_3: "Quelles petites choses la rendent heureuse ?",
    suggest_effort_1: "Qui propose le plus souvent des projets ?",
    suggest_effort_2: "Qui pose le plus de questions à l'autre ?",
    suggest_effort_3:
      "L'un de nous a-t-il commencé à faire moins d'efforts à un moment ?",
    suggest_better_1: "Où est-ce qu'on se comprend mal ?",
    suggest_better_2: "Qu'est-ce qu'on fait bien quand on se parle ?",
    suggest_better_3:
      "Qu'est-ce que je pourrais dire autrement la prochaine fois ?",
    suggest_topic: "Qu'avons-nous dit à propos de « {topic} » ?",
    coach_ask: "Poser une question",
    coach_reply: "Aide-moi à répondre",
    coachPlaceholder_ask:
      "ex. Pourquoi nos disputes dégénèrent-elles toujours ?",
    coachPlaceholder_reply: "Colle le message que tu veux envoyer…",
    coach_play: "Préparer une conversation",
    coachPlaceholder_play:
      "ex. Demain, je veux dire que je n'ai pas l'impression d'être une priorité.",
    coachPlayIntro:
      "Écris ce que tu comptes dire. L'IA regarde comment l'autre personne a réagi à des choses semblables dans ce chat et te dit à quoi t'attendre. Elle ne peut pas en être sûre.",
    coachPlayGateTitle: "Prépare une conversation avant de l'avoir",
    coachPlayGateText:
      "Écris ce que tu comptes dire : notre IA la plus puissante te dit comment l'autre personne pourrait réagir, d'après ses réactions passées dans ce chat, et comment le dire pour que ça passe mieux. Inclus dans Ultra.",
    coachNotePlay:
      "Utilise notre modèle d'IA le plus puissant, quelques fois par jour.",
    coachNotePlayLeft:
      "Utilise notre modèle d'IA le plus puissant. Encore possible aujourd'hui : {n}.",
    error_play_daily_limit:
      "Tu as préparé toutes les conversations possibles pour aujourd'hui. Tu pourras recommencer demain ; d'ici là, tu peux continuer à poser des questions.",
    error_play_cap:
      "La limite du jour pour préparer des conversations est atteinte pour tout le monde. Réessaie demain.",
    coachSend: "Envoyer",
    coachThinking: "Je réfléchis à votre conversation…",
    coachNoteLocal:
      "Fonctionne sur ton appareil et se souvient des derniers messages.",
    coachNoteCloud: "Chaque message utilise une de tes analyses cloud du jour.",
    coachNoteFree:
      "Aperçu gratuit : quelques réponses cloud par jour. Avec Pro, tu en as plus.",
    coachNoteFreeLeft:
      "Encore {n} réponses cloud gratuites aujourd’hui. Avec Pro, tu en as plus.",
    sampleButton: "Voir l'analyse de l'IA",
    sampleNote:
      "Conversation d'exemple : ses analyses IA ont été faites à l'avance, c'est donc gratuit et votre aperçu gratuit reste pour votre propre conversation.",
    sampleCustom:
      "Votre propre question demande votre propre conversation. Avec l'exemple, choisissez l'une des questions ci-dessus.",
    progressSample: "L'IA lit la conversation d'exemple…",
    sampleReport:
      "Voici l'analyse complète de la conversation d'exemple, préparée à l'avance.",
    sampleOwnChat: "Essayer avec votre conversation",
    sampleYoursTitle: "À vous : que raconterait votre conversation ?",
    sampleYoursText:
      "Exportez votre conversation depuis WhatsApp en quelques gestes et choisissez le fichier. Votre première analyse est un aperçu gratuit, prêt en 20 secondes environ, et la conversation est anonymisée sur votre appareil avant qu'une IA ne la voie.",
    sampleYoursButton: "Choisir mon fichier de conversation",
    sampleYoursGuide: "Pas encore d'export ? Voici comment faire",
    sampleNoteLocal:
      "Conversation d'exemple : les analyses du mode privé ont été faites à l'avance avec son modèle, il n'y a donc rien à télécharger pour l'essayer.",
    privateSample: "Exemple prêt, sans téléchargement",
    sampleReportLocal:
      "Voici ce que le modèle du mode privé ({model}) a écrit sur la conversation d'exemple, préparé à l'avance et non retouché. Avec votre propre conversation, il se télécharge une fois (environ {gb} Go) et la lit sur votre appareil.",
    compareLocal: "Comparer avec le mode privé",
    coachSampleIntro: "Essaie l'une de celles-ci :",
    coachSampleDraft: "Brouillon de {name}",
    coachNoteSample:
      "Conversation d'exemple : ces réponses ont été préparées à l'avance. Avec ta propre conversation, tu peux tout demander.",
    error_coach_free_used:
      "Tu as utilisé tes réponses gratuites du jour. Reviens demain, ou passe à Pro pour en avoir plus chaque jour.",
    error_coach_local_unchanged:
      "Sur cet appareil, l’IA n’a pas réussi à réécrire ce brouillon. Précise un peu ce que tu veux faire passer, ou utilise le coach dans le cloud.",
    coachSupportTitle: "Cela semble sérieux. Tu n'as pas à gérer ça seul·e.",
    coachSupportText:
      "Si toi ou quelqu'un d'autre êtes en danger, appelle tout de suite le numéro d'urgence local (112). Pour un soutien gratuit et confidentiel, trouve une ligne d'écoute dans ton pays sur findahelpline.com (en France : 3114).",
    coachWhoAmI: "Qui es-tu dans ce chat ?",
    coachReplyTo: "À quels messages réponds-tu ?",
    coachPickHint: "Touche le message auquel tu réponds.",
    coachYouAre: "Tu es",
    coachYouArePick: "choisis d'abord un message",
    coachNotInChat: "Je ne suis pas dans ce chat",
    coachYou: "toi",
    coachOlder: "Voir les messages plus anciens",
    coachPartOf: "Je fais partie de ce chat",
    coachGateHint:
      "C'est fait pour les chats auxquels tu participes. Si l'IA sait qui tu es, elle répond de ton point de vue.",
    coachSupportTitle_minor: "Ici, il faut un adulte de confiance, pas une IA.",
    coachSupportText_minor:
      "Si quelqu'un de moins de 18 ans reçoit des messages romantiques ou sexuels d'un adulte, ou qu'on lui demande de garder le secret, d'envoyer des photos ou de se voir, ce n'est jamais de sa faute. Garde les messages, parles-en à un adulte de confiance et appelle le 119 (gratuit, 24 h/24). Si quelqu'un est en danger maintenant, appelle le 17 ou le 112.",
    fullAnalyzer: "Voir toutes les statistiques et graphiques →",
    howEyebrow: "Comment ça marche",
    howTitle: "L'analyse par IA sans livrer votre conversation",
    howText:
      "Votre conversation est lue dans votre navigateur. Une IA ne voit jamais qu'un court résumé anonymisé.",
    how1Title: "Anonymisé sur votre appareil",
    how1Text:
      "Avant qu'une IA ne voie votre conversation, les noms des participants deviennent « Person A », « Person B », et les numéros de téléphone, e-mails et liens sont supprimés. Les vrais noms ne réapparaissent que sur votre écran.",
    how2Title: "Vous choisissez l'IA",
    how2Text:
      "Faites tourner un modèle ouvert compact directement dans votre navigateur, ou un modèle cloud de premier plan pour l'analyse la plus fine.",
    how3Title: "Pour toutes les conversations",
    how3Text:
      "Couples, meilleurs amis, groupes de famille ou discussions de travail : l'IA décrit les rôles, la dynamique, les sujets et les temps forts dans votre langue.",
    stepsEyebrow: "Étape par étape",
    stepsTitle: "Comment exporter votre conversation WhatsApp",
    step1Title: "Ouvrez la conversation",
    step1Text:
      "Dans WhatsApp, ouvrez la conversation ou le groupe et touchez son nom en haut.",
    step2Title: "Exportez sans médias",
    step2Text:
      "Faites défiler, touchez « Exporter la discussion » et choisissez « Sans médias ».",
    step3Title: "Importez-la ici",
    step3Text:
      "Enregistrez le fichier et déposez-le dans le cadre ci-dessus. Il est lu dans votre navigateur.",
    guideLink: "Guide d'export détaillé pour iPhone et Android",
    faqTitle: "Questions fréquentes",
    faq1Q: "Puis-je analyser une conversation avec l’IA gratuitement ?",
    faq1A:
      "Oui. L'IA dans le cloud vous offre un aperçu gratuit sans compte : le résumé, la réponse à votre question et un premier aperçu de chaque section. Le rapport complet dans le cloud fait partie de l'abonnement WhatsAnalyze. Le mode sur votre appareil est entièrement gratuit et sans compte : un petit modèle d'IA se télécharge une fois dans votre navigateur et analyse la conversation localement, sur les appareils capables de le faire tourner.",
    faq2Q: "Ma conversation est-elle envoyée quand j'utilise l'IA ?",
    faq2A:
      "Avec l'IA sur votre appareil, rien n'est envoyé. Avec l'IA dans le cloud, seuls des extraits anonymisés le sont : votre navigateur remplace d'abord les noms des participants par des repères et supprime numéros, e-mails et liens, et vous pouvez voir exactement ce qui est envoyé avant de commencer. Nous ne le conservons pas et notre fournisseur d'IA ne s'en sert pas pour l'entraînement.",
    faq3Q: "Quels modèles d'IA utilisez-vous ?",
    faq3A:
      "Sur votre appareil : un petit modèle ouvert qui tourne dans votre navigateur via WebGPU — Qwen 3.5 (2B) sur ordinateur, Llama 3.2 (1B) sur téléphone. Dans le cloud : un modèle récent d'Anthropic (Claude) ou d'OpenAI (GPT), celui qui donne les meilleurs résultats du moment.",
    faq4Q: "Que me dit l'IA sur ma conversation ?",
    faq4A:
      "Un résumé et l'ambiance générale, le rôle et le style d'écriture de chacun, votre façon d'échanger (qui relance, équilibre, chaleur), vos sujets récurrents et quelques moments mémorables.",
    faq5Q: "Pourquoi l'IA locale ne fonctionne-t-elle pas sur mon téléphone ?",
    faq5A:
      "Elle a besoin de WebGPU et d'environ 1 Go de mémoire libre pour le modèle d'IA. Les iPhone récents (iOS 26 ou plus) et la plupart des téléphones Android récents avec Chrome en sont capables, les appareils plus anciens non ; fermer d'autres applications aide. L'IA dans le cloud fonctionne partout.",
    faq7Q: "Puis-je analyser une conversation WhatsApp avec ChatGPT ?",
    faq7A:
      "Vous pouvez coller ou importer une conversation exportée dans ChatGPT ou un autre chatbot, mais il la reçoit alors telle quelle : avec les vrais noms, les numéros de téléphone et tout le reste. WhatsAnalyze est fait pour exactement cela. Votre navigateur remplace les noms des participants, numéros, e-mails et liens avant qu'une IA ne voie la conversation, l'IA dans le cloud lit jusqu'à environ 10 000 messages d'un coup, et la réponse arrive sous forme de rapport sur l'ambiance, le rôle de chacun, votre façon d'échanger et ce qui revient. Ou gardez tout sur votre appareil avec l'IA locale.",
    faq8Q: "Comment fonctionne l'analyse de conversation par IA ?",
    faq8A:
      "Exportez la conversation dans WhatsApp (« Sans médias » suffit) et déposez ici le fichier .zip ou .txt. Votre navigateur le lit et l'anonymise. Choisissez une question, par exemple si vous lui plaisez ou qui fait le plus d'efforts, et où l'IA tourne : anonymisée dans le cloud, prête en 30 secondes environ, ou sur votre propre appareil. L'IA lit alors la conversation et rédige un rapport : un résumé, l'ambiance, le rôle de chacun, votre façon d'échanger, vos sujets récurrents et la réponse à votre question.",
    ctaTitle: "Prêt à voir votre conversation avec les yeux de l'IA ?",
    ctaButton: "Importer votre conversation",
    ctaNote: "Confidentiel par conception · Vous choisissez où tourne l'IA",
    ask_newyear: "Créer de bonnes résolutions pour votre relation",
    prompt_newyear:
      "Quelles bonnes résolutions pour notre chat ? Regarde : répond-on quand l'autre nous sollicite, comment on accueille les bonnes nouvelles, qui commence, projets jamais faits, frictions récurrentes, merci et soutien, meilleurs moments, objectifs cités. Des résolutions pour chacun et ensemble.",
    suggest_newyear_1:
      "Qu'avions-nous prévu cette année sans jamais le faire ?",
    suggest_newyear_2:
      "Quand nous sommes-nous sentis le plus proches cette année ?",
    suggest_newyear_3: "Que devrions-nous laisser derrière nous cette année ?",
    sampleSeasonal:
      "Cette question demande votre propre conversation : les analyses de l'exemple ont été préparées pour les autres questions.",
    proOnlyTag: "AVEC PRO · LECTURE COMPLÈTE",
    proOnlyNote:
      "La lecture du Nouvel An fait partie de Pro. Pas d'aperçu gratuit pour cette question.",
    proOnlyButton: "Débloquer avec Pro",
    resolutionsTogether: "Ensemble",
    error_pro_only: "Cette question fait partie de Pro.",
  },
  toolsInactivity: {
    breadcrumbHome: "WhatsAnalyze",
    breadcrumbTools: "Outils",
    breadcrumbCurrent: "Suivi d'inactivité",
    seoTitle:
      "Qui a envoyé le dernier message ? Suivi d'inactivité WhatsApp – WhatsAnalyze",
    seoDescription:
      "Outil gratuit d'inactivité WhatsApp. Découvrez qui a envoyé le dernier message, calculez la durée du silence et mesurez les temps de réponse en toute confidentialité.",
    ogTitle: "Qui a envoyé le dernier message ? Suivi d'inactivité WhatsApp",
    ogDescription:
      "Vérifiez qui a envoyé le dernier message WhatsApp et combien de temps la conversation est restée en pause sans transfert de données.",
    heroEyebrow: "Outil WhatsApp gratuit",
    heroTitle:
      "Qui a envoyé le dernier message ? Suivi d'inactivité et de pauses",
    heroSubtitle:
      "Découvrez qui a envoyé le dernier message, mesurez le temps écoulé et analysez les pauses historiques.",
    heroNote: "Gratuit · Sans compte",
    reportEyebrow: "Résultats en direct",
    reportTitle: "Rapport d'inactivité de la conversation",
    reportText:
      "Calculé directement à partir des horodatages dans la mémoire locale de votre navigateur.",
    status_active: "Échanges actifs",
    status_dormant: "Calme depuis quelques jours",
    status_inactive: "Perte de rythme / Réponses lentes",
    status_ghosted: "Inactivité prolongée / Aucune réponse",
    statusBadge_active: "Actif",
    statusBadge_dormant: "Calme",
    statusBadge_inactive: "Inactif",
    statusBadge_ghosted: "Gelé",
    lastMessageSentBy: "DERNIER MESSAGE ENVOYÉ PAR",
    metricLongestSilence: "PLUS LONG SILENCE",
    metricRevivedBy: "Relancé par {name}",
    metricTopInitiator: "INITIATEUR PRINCIPAL",
    metricStartedConversations: "A démarré {pct} % des conversations",
    metricFastestReply: "RÉPONSE LA PLUS RAPIDE",
    metricTotalMessages: "TOTAL DES MESSAGES",
    metricOverDays: "Sur {days} jours",
    participantsTitle: "Activité et temps de réponse par participant",
    participantsCount: "{count} PARTICIPANTS",
    colParticipant: "Participant",
    colMessages: "Messages",
    colShare: "Part",
    colAverageReply: "Temps moyen",
    colLastActive: "Dernière activité",
    colLastMessage: "Dernier message",
    gapsTitle: "Plus longues périodes de silence (pauses)",
    gapsBadge: "PLUS LONGS SILENCES HISTORIQUES",
    ofSilence: "de silence",
    silenceBrokenBy: "Silence brisé par {name} :",
    hookEyebrow: "Au-delà de l'inactivité",
    hookTitle: "Vous ne voyez pour l'instant que 1 % de vos données",
    hookText:
      "WhatsAnalyze transforme l'ensemble de votre conversation en graphiques interactifs, métriques de réponse et rétrospective annuelle Wrapped. 100 % privé.",
    hookButton: "Lancer l'analyseur complet de WhatsApp →",
    hookNote: "Passage immédiat · Aucun renvoi de fichier · Gratuit",
    methodologyEyebrow: "Méthodologie et précision",
    methodologyTitle: "Comment l'inactivité et les réponses sont mesurées",
    methodologyText:
      "Contrairement au statut en ligne basique de WhatsApp, les journaux exportés offrent un historique fiable à la minute près.",
    methodCard1Title: "Mesure exacte du silence",
    methodCard1Text:
      "Le temps écoulé est calculé à partir du dernier message pour distinguer les échanges continus des pauses durables.",
    methodCard2Title: "Temps de réponse réciproques",
    methodCard2Text:
      "La vitesse moyenne mesure uniquement les réponses réelles entre interlocuteurs en écartant les nuits sans message.",
    methodCard3Title: "Pauses de plus de 6 heures",
    methodCard3Text:
      "Tout silence supérieur à 6 heures est classé comme rupture d'échange pour savoir qui relance naturellement la discussion.",
    stepsEyebrow: "Guide étape par étape",
    stepsTitle: "Comment exporter votre chat WhatsApp",
    step1Title: "Ouvrir la discussion dans WhatsApp",
    step1Text:
      "Ouvrez n'importe quel échange individuel ou de groupe sur iOS ou Android et appuyez sur le nom en haut.",
    step2Title: "Exporter la discussion sans médias",
    step2Text:
      "Faites défiler vers le bas, choisissez 'Exporter la discussion' puis 'Sans médias' pour une analyse instantanée.",
    step3Title: "Déposer le fichier dans l'outil",
    step3Text:
      "Glissez le fichier .txt ou .zip exporté dans la zone ci-dessus pour afficher immédiatement les données.",
    guideLink: "Guide détaillé pour exporter WhatsApp",
    faqTitle: "Foire aux questions",
    faq1Q: "Puis-je voir qui a envoyé le dernier message dans un groupe ?",
    faq1A:
      "Oui. L'outil répertorie tous les participants avec l'horodatage de leur dernier message, montrant qui s'est arrêté de répondre en premier.",
    faq2Q: "Mes messages sont-ils enregistrés sur un serveur ?",
    faq2A:
      "Non. Tous les calculs ont lieu dans la mémoire locale de votre navigateur. Rien ne quitte votre appareil.",
    faq3Q: "Qu'est-ce qui caractérise une pause dans la discussion ?",
    faq3A:
      "Une pause de conversation commence dès que plus de 6 heures s'écoulent entre deux messages consécutifs.",
    faq4Q: "Est-ce compatible avec les exports Android et iPhone ?",
    faq4A:
      "Oui. Le parseur gère tous les formats de date WhatsApp sur iOS, Android et WhatsApp Web.",
    ctaTitle: "Prêt à mesurer l'inactivité de votre discussion ?",
    ctaButton: "Analyser ma discussion maintenant",
    ctaNote: "100 % privé · Aucun envoi sur serveur · Sans inscription",
    disclaimer:
      "WhatsAnalyze est un projet open source indépendant sans affiliation, approbation ou parrainage par WhatsApp ou Meta.",
    hookCard1Title: "Répartition de l'activité sur 24h",
    hookCard1Text:
      "Découvrez quand vous échangez le plus : du café du matin aux discussions nocturnes.",
    hookCard2Title: "Nuages d'emojis et de mots",
    hookCard2Text:
      "Identifiez les emojis et expressions récurrentes qui caractérisent vos échanges.",
    hookCard3Title: "Dynamique des premiers répondants",
    hookCard3Text:
      "Analyse détaillée de qui lance les sujets, envoie des messages doubles et répond le plus vite.",
    hookCard4Title: "Histoire WhatsApp Wrapped",
    hookCard4Text:
      "Transformez vos échanges en une rétrospective interactive prête à être partagée.",
  },
  situationNewYear: {
    navLabel: "Bonnes résolutions",
    seoTitle:
      "Bonnes résolutions {year} d'après votre conversation | WhatsAnalyze",
    seoDescription:
      "Laisse l'IA lire ton chat WhatsApp et lister des résolutions du Nouvel An pour chacun de vous et pour vous deux : objectifs personnels et objectifs pour votre relation. Avec Pro, anonymisé pour l'IA.",
    ogTitle: "Créer de bonnes résolutions pour votre relation",
    ogDescription:
      "Sept questions issues de la recherche sur les relations, répondues à partir de votre chat, avec une liste de résolutions pour chacun de vous et pour vous deux.",
    heroTitle: "Créer de bonnes résolutions pour votre relation",
    heroSubtitle:
      "L'IA lit votre chat à la recherche de sept choses qui font durer une relation ou une amitié, puis liste des résolutions pour chacun de vous et pour vous deux : des objectifs personnels tirés de ce dont vous parlez, et des objectifs pour la façon dont vous vous traitez.",
    heroNote:
      "Avec Pro · Sur vous deux, pour que tu puisses l'envoyer · L'IA ne reçoit que des extraits anonymisés",
    continueButton: "Trouver nos résolutions",
    exportGuide: "Comment exporter une conversation WhatsApp ?",
    checksEyebrow: "Ce que l'IA vérifie",
    checksTitle: "Sept questions, avec les réponses de votre conversation",
    checksText:
      "Chacune vient de la recherche sur les relations ou d'un bilan de fin d'année classique, et chacune se voit vraiment dans une conversation. L'IA la cherche, puis vous laisse une question à méditer.",
    asksYou: "Puis elle vous demande",
    check1Title: "Les appels trouvent-ils une réponse ?",
    check1Text:
      "Quand l'un de vous partage quelque chose ou cherche l'attention de l'autre, l'autre répond-il ? Les couples qui se tournent vers ces petites sollicitations restent bien plus souvent ensemble (Gottman).",
    check1Ask: "Quels messages ai-je laissés sans réponse cette année ?",
    check2Title: "Comment les bonnes nouvelles sont-elles accueillies ?",
    check2Text:
      "Accueillir les bonnes nouvelles de l'autre avec un vrai intérêt rapproche, au-delà du soutien dans les moments difficiles (Gable et Reis).",
    check2Ask:
      "Quand l'autre m'a annoncé quelque chose de génial, ai-je posé des questions ?",
    check3Title: "Qui commence ?",
    check3Text:
      "Qui lance les conversations, et si cet équilibre a changé au fil de l'année.",
    check3Ask: "Devrais-je écrire en premier plus souvent ?",
    check4Title: "Les projets restés en l'air",
    check4Text:
      "« Il faudrait vraiment qu'on… » : les voyages, appels et retrouvailles dont vous avez parlé sans jamais les faire.",
    check4Ask: "Lesquels voulons-nous vraiment faire l'an prochain ?",
    check5Title: "Ce qui revient sans cesse",
    check5Text:
      "Un sujet qui crée des frictions encore et encore mérite sa propre résolution.",
    check5Ask: "Que ferions-nous autrement la prochaine fois qu'il revient ?",
    check6Title: "Merci et soutien",
    check6Text:
      "À quelle fréquence vous vous remerciez et vous complimentez, et qui était là dans les moments difficiles.",
    check6Ask:
      "Pour quoi ai-je envie de remercier l'autre avant la fin de l'année ?",
    check7Title: "Les meilleurs moments",
    check7Text:
      "Quand vous avez le plus ri et vous êtes sentis le plus proches : ce qui marche mérite d'être refait.",
    check7Ask: "Comment vivre plus de moments comme ceux-là l'an prochain ?",
    exampleEyebrow: "Exemple",
    exampleTitle: "À quoi ressemble une analyse",
    exampleText:
      "Un chat inventé dans la vraie mise en page : des résolutions pour chacun de vous et pour vous deux, chacune tirée de ce que montre le chat.",
    exampleAnswer:
      "Votre chat est chaleureux et plein de blagues, mais les projets glissent toujours. Quatre résolutions pour l'année prochaine : par laquelle commencez-vous ?",
    exampleVibe: "Beaucoup de rires, trop de projets reportés",
    exampleSummary:
      "Deux personnes qui s'apprécient visiblement, répondent vite et plaisantent beaucoup, et qui ont parlé six fois du même week-end sans jamais le réserver.",
    exampleResolution1Title: "S'inscrire au semi-marathon",
    exampleResolution1Text:
      "Mia en a parlé en avril, en mai et en septembre. Les inscriptions ouvrent en janvier.",
    exampleResolution2Title: "Écrire en premier un soir par semaine",
    exampleResolution2Text:
      "À l'automne, c'est surtout Mia qui lançait les conversations. Un soir par semaine, c'est Sam qui commence.",
    exampleResolution3Title: "Réserver le week-end au lac",
    exampleResolution3Text:
      "Il est revenu six fois entre mars et octobre. Choisissez une date en janvier.",
    exampleBadge: "Exemple inventé",
    faqTitle: "Questions sur le bilan du Nouvel An",
    faq1Q: "Comment l'IA trouve-t-elle des résolutions dans une conversation ?",
    faq1A:
      "Elle lit votre chat selon les sept points ci-dessus et liste des résolutions pour chacun de vous et pour vous deux : des objectifs personnels que vous évoquez dans le chat, et des objectifs pour la façon dont vous vous traitez. Chacune vient de ce que montre le chat. Si le chat n'en montre pas assez, elle le dit au lieu de deviner.",
    faq2Q: "Puis-je envoyer le résultat à l'autre personne ?",
    faq2A:
      "Oui, dans une conversation à deux. L'analyse parle de vous deux en vous nommant plutôt que de s'adresser à un seul côté, vous pouvez donc l'envoyer à l'autre personne sur WhatsApp.",
    faq3Q: "Ça marche aussi avec les amis et la famille ?",
    faq3A:
      "Oui. Les sept questions conviennent à toute conversation : un partenaire, un meilleur ami, un parent, un frère ou une sœur, et aussi les groupes.",
    faq4Q: "Ma conversation est-elle envoyée en ligne ?",
    faq4A:
      "Ton chat reste sur ton appareil. Pour la lecture, seuls des extraits anonymisés sont envoyés à l'IA dans le cloud (noms des participants remplacés ; numéros, e-mails, liens et IBAN supprimés), et notre fournisseur d'IA ne s'en sert pas pour l'entraînement.",
    faq5Q: "Est-ce gratuit ?",
    faq5A:
      "Non : la lecture du Nouvel An fait partie de Pro ({price}/mois) et d'Ultra. Les statistiques du chat restent gratuites, tout comme l'aperçu gratuit pour les autres questions à l'IA.",
    ctaTitle: "Commencez la nouvelle année par un regard en arrière, ensemble",
    ctaButton: "Trouver nos résolutions",
    ctaNote: "Avec Pro · Sur vous deux · Anonymisé pour l'IA",
    exampleResolution4Title: "Poser une question de plus",
    exampleResolution4Text:
      "Les bonnes nouvelles recevaient souvent un rapide « top ! » et rien de plus. Une question de plus en fait une conversation.",
    privacy2Title: "Les statistiques restent ici",
    privacy2Text:
      "Les graphiques et les chiffres sont calculés dans ton navigateur. Rien de ce qu'ils lisent ne quitte ton appareil.",
    privacy3Title: "Anonymisé pour l'IA",
    privacy3Text:
      "Pour la lecture, seuls des extraits anonymisés partent vers l'IA dans le cloud : noms des participants remplacés ; numéros, e-mails, liens et IBAN supprimés. Le fournisseur d'IA ne s'en sert pas pour l'entraînement.",
  },
  situationSameFight: {
    navLabel: "Toujours la même dispute ?",
    seoTitle:
      "Toujours la même dispute ? Comprendre votre conversation WhatsApp",
    seoDescription:
      "Pourquoi se dispute-t-on toujours pour les mêmes choses ? Laissez une IA lire votre conversation WhatsApp, repérer les moments qui se répètent et suggérer comment en parler autrement. Sans reproches ni verdict, gratuit sur votre appareil.",
    ogTitle: "Toujours la même dispute ?",
    ogDescription:
      "Laissez une IA lire votre conversation WhatsApp et montrer le schéma derrière la dispute qui revient sans cesse, sans décider qui a raison.",
    heroEyebrow: "Des disputes par message ?",
    heroTitle: "Toujours la même dispute ?",
    heroSubtitle:
      "Déposez votre conversation WhatsApp et l'IA répond à une question : comment pourrions-nous mieux communiquer ? Elle s'appuie sur des moments de vos propres messages et suggère ce que vous pourriez essayer tous les deux, sans décider qui a raison.",
    heroNote:
      "IA gratuite sur ton appareil · L'IA cloud ne reçoit que des extraits anonymisés",
    continueButton: "Continuer avec cette conversation",
    exportGuide: "Comment exporter une conversation WhatsApp ?",
    showEyebrow: "Ce que votre conversation peut montrer",
    showTitle:
      "Vous vous souvenez du ressenti. Votre conversation, du déroulé.",
    showText:
      "Quand vous avez écrit, qui a écrit en premier, combien de temps les réponses ont pris : voilà ce que WhatsAnalyze lit et compte vraiment dans votre export.",
    show1Title: "Une analyse de votre façon de parler",
    show1Text:
      "L'IA répond à « Comment pourrions-nous mieux communiquer ? » en quelques phrases, en s'appuyant sur des moments de votre conversation et en suggérant ce que chacun pourrait essayer.",
    show2Title: "Quand vous vous écrivez",
    show2Text:
      "Une carte thermique sur 24 heures de votre conversation, et la part des messages que chacun écrit la nuit. Si vos conversations les plus difficiles ont lieu tard, vous verrez quelle part de vos échanges se passe à ces heures-là.",
    show2Link: "Ouvrir la carte thermique",
    show3Title: "Qui lance les conversations",
    show3Text:
      "Après six heures de silence ou plus, qui écrit en premier ? Compté pour chacun, en part de toutes vos conversations.",
    show3Link: "Voir qui commence",
    show4Title: "La rapidité de vos réponses",
    show4Text:
      "Le temps que chacun met en moyenne à répondre, et qui répond le plus vite.",
    show4Link: "Voir les temps de réponse",
    show5Title: "Les plus longs silences",
    show5Text:
      "Les trois plus longues périodes de silence de votre conversation, quand elles ont eu lieu et qui a écrit en premier ensuite.",
    show5Link: "Voir les silences",
    show6Title: "De l'aide pour le prochain message",
    show6Text:
      "Après une analyse complète, posez des questions sur votre conversation, ou collez un message que vous vous apprêtez à envoyer pour en obtenir une version plus calme et plus claire, avec vos propres mots.",
    exampleEyebrow: "Un exemple",
    exampleTitle: "À quoi peut ressembler une analyse",
    exampleText:
      "Inventé pour cette page, pour que vous voyiez à quoi ça ressemble : l'IA nomme un schéma, s'appuie sur des moments précis et vous suggère une prochaine étape à tous les deux.",
    exampleBadge: "Exemple · Nora et Tom sont fictifs",
    exampleVibe: "Très proches, avec un point de friction",
    exampleSummary:
      "Nora et Tom s'écrivent toute la journée, surtout à propos de projets, de dîners et d'amis. Le ton est tendre et taquin, avec une tension qui revient sans cesse : les changements de programme de dernière minute. En général, c'est oublié le lendemain matin.",
    exampleAnswer:
      "Vos désaccords commencent souvent de la même façon : un projet change en fin de journée, l'un de vous l'apprend par message, et les réponses raccourcissent à partir de là. Nora pose souvent une question directe et Tom répond par une blague, ce que chacun de vous semble interpréter différemment. Les échanges qui s'apaisent vite sont ceux où quelqu'un dit ce qu'il a ressenti (« J'avais hâte d'être à ce soir ») plutôt que ce qui n'a pas marché. Vous pourriez fixer vos projets plus tôt dans la journée et, quand une conversation commence à tourner en rond, proposer de vous appeler.",
    exampleDynamic1Title: "Les soirées s'échauffent",
    exampleDynamic1Text:
      "Les échanges qui tournent en rond ont surtout lieu après 23 h, quand vous répondez tous les deux par messages courts et rapides.",
    exampleDynamic2Title: "Chacun fait un pas vers l'autre",
    exampleDynamic2Text:
      "Après une journée de silence, Tom écrit généralement en premier avec une blague, et Nora enchaîne en lui demandant comment s'est passée sa journée.",
    exampleDraft: "Laisse tomber. Tu fais toujours ça.",
    exampleRewrite:
      "J'avais vraiment hâte d'être à ce soir, alors je suis déçue. On peut choisir une autre soirée cette semaine ?",
    exampleWhy:
      "Pourquoi : « Tu fais toujours ça » relance souvent la même dispute dans cette conversation. Dire ce que vous ressentez et proposer une prochaine étape donne à Tom quelque chose à quoi répondre.",
    limitsEyebrow: "Des limites honnêtes",
    limitsTitle: "Ce qu'elle peut vous dire, et ce qu'elle ne peut pas",
    limit1Title: "Des schémas, pas des verdicts",
    limit1Text:
      "L'IA s'appuie sur des moments précis et suggère des pistes. Elle ne décide ni qui a raison ni qui est en tort, et ce n'est ni une thérapie ni un conseil professionnel.",
    limit2Title: "Seulement ce qui est dans la conversation",
    limit2Text:
      "Les appels, le ton de la voix et ce qui s'est passé en vrai ne figurent pas dans un export, et l'IA peut mal comprendre l'ironie ou le contexte. Prenez-la comme un point de vue et confrontez-la à ce que vous savez.",
    limit3Title: "Une conversation courte en dit peu",
    limit3Text:
      "Quelques dizaines de messages ou une mauvaise semaine ne font pas un schéma. Plus votre export couvre d'historique, plus il y a d'éléments sur lesquels s'appuyer. S'il n'y en a pas assez, l'IA a pour consigne de le dire.",
    privacyEyebrow: "Privé par défaut",
    privacyTitle: "Les messages de l'autre y sont aussi",
    privacyText:
      "Une conversation contient les mots de l'autre personne autant que les vôtres. Voici donc exactement où elle va.",
    privacy1Title: "Enregistrée sur cet appareil uniquement",
    privacy1Text:
      "Par défaut, votre conversation est conservée dans ce navigateur, sur cet appareil, pour que vous puissiez y revenir. Vous pouvez choisir de ne pas la garder, ou l'oublier quand vous voulez.",
    privacy2Title: "Les statistiques et l'IA sur l'appareil restent ici",
    privacy2Text:
      "Les statistiques et l'IA sur l'appareil fonctionnent dans votre navigateur. Rien de ce qu'elles lisent ne quitte votre appareil.",
    privacy3Title: "Anonymisée pour le cloud",
    privacy3Text:
      "Si vous choisissez l'IA dans le cloud, aperçu gratuit compris, seuls des extraits anonymisés sont envoyés : noms des participants remplacés ; numéros de téléphone, e-mails, liens et IBAN supprimés. Le fournisseur d'IA ne s'en sert pas pour entraîner ses modèles.",
    supportEyebrow: "Quand c'est plus qu'une dispute",
    supportTitle: "Si les disputes vous font peur",
    supportText:
      "Si quelqu'un vous menace, vous contrôle ou vous fait sentir en danger, une analyse de conversation n'est pas l'aide qu'il vous faut, et vous n'avez pas à affronter ça seul·e. Quand une conversation ou un message évoque des violences, des menaces ou l'automutilation, le coach IA est conçu pour s'arrêter et vous orienter vers de l'aide.",
    supportLink: "Trouver une ligne d'écoute dans votre pays",
    faqTitle: "Questions fréquentes",
    faq1Q: "Pourquoi se dispute-t-on toujours pour les mêmes choses ?",
    faq1A:
      "Souvent, le sujet change mais le déroulé reste le même : le même genre de moment déclenche la dispute, et chacun réagit comme la dernière fois. Cette page ne peut pas vous dire pourquoi avec certitude, mais votre conversation peut montrer quand ça arrive le plus souvent et comment les messages s'enchaînent, ce qui vous donne quelque chose de concret dont parler ensemble.",
    faq2Q: "Va-t-elle me dire qui a raison ?",
    faq2A:
      "Non. Elle est faite pour montrer le schéma, pas pour désigner un gagnant. On demande à l'IA comment vous pourriez mieux communiquer, et elle répond avec des moments de votre conversation et des idées pour vous deux. Elle ne juge personne et peut mal interpréter le contexte.",
    faq3Q: "Peut-elle m'aider à écrire le prochain message ?",
    faq3A:
      "Oui. Sous une analyse, « Aide-moi à répondre » prend un message que vous êtes sur le point d'envoyer et propose une version plus calme et plus claire qui garde ce que vous voulez dire, avec une courte note sur ce qui a changé. C'est vous qui décidez quoi envoyer. Après une analyse sur votre appareil, cela fonctionne gratuitement sur place ; après l'aperçu gratuit dans le cloud, vous avez quelques réponses gratuites par jour, et Pro vous en donne plus.",
    faq4Q: "Est-ce gratuit ?",
    faq4A:
      "Les statistiques et l'analyse IA sur l'appareil sont gratuites et sans compte, tout comme les questions de suivi après une analyse sur l'appareil. Sans abonnement, vous pouvez aussi essayer un court aperçu gratuit dans le cloud, avec quelques réponses gratuites du coach par jour. L'analyse complète dans le cloud et plus de réponses dans le cloud chaque jour font partie de Pro ({price}/mois).",
    faq5Q: "Ma conversation est-elle envoyée ?",
    faq5A:
      "Pas pour les statistiques ni pour l'IA sur l'appareil : elles fonctionnent dans votre navigateur et rien de ce qu'elles lisent ne quitte votre appareil. Par défaut, la conversation est conservée dans ce navigateur pour que vous puissiez y revenir ; vous pouvez choisir de ne pas la garder, ou l'oublier à tout moment. Si vous choisissez l'IA dans le cloud, seuls des extraits anonymisés sont envoyés (noms des participants remplacés ; numéros de téléphone, e-mails, liens et IBAN supprimés), et notre fournisseur d'IA ne s'en sert pas pour l'entraînement. Avant de commencer, vous pouvez voir exactement ce qui serait envoyé.",
    faq6Q: "Ça marche aussi pour les disputes entre amis ou en famille ?",
    faq6A:
      "Oui. N'importe quelle conversation WhatsApp exportée fonctionne, avec votre partenaire, un ami, vos parents ou vos frères et sœurs, et aussi les groupes. L'IA décrit comment les personnes qui y participent se parlent, quelles qu'elles soient.",
    faq7Q: "Combien de messages faut-il ?",
    faq7A:
      "Plus il y a d'historique, mieux c'est. Quelques dizaines de messages ou une seule semaine difficile ne montrent pas de schéma. Exportez toute la conversation sans médias ; une longue conversation ne pose pas de problème.",
    ctaTitle: "Voir le schéma, puis en parler ensemble",
    ctaButton: "Analyser ma conversation",
    ctaNote: "Gratuit sur votre appareil · Sans compte · Sans verdict",
    disclaimer:
      "WhatsAnalyze est indépendant et n'est pas affilié à WhatsApp ni à Meta. Une analyse par IA est un point de vue pour prendre du recul, pas une thérapie ni un conseil professionnel.",
  },
  // The choices above the court PDF (components/tools/CourtDocumentOptions.vue)
  courtOptions: {
    title: "De quelle partie avez-vous besoin ?",
    whole: "Toute la discussion",
    period: "Une période",
    tip: "Ajoutez quelques jours avant et après. Cela montre le contexte.",
    count: "{count} messages",
    countOne: "1 message",
    pages: "{messages}, environ {pages} pages",
    reversed: "Le premier jour est après le dernier.",
    empty:
      "Aucun message dans cette période. La discussion va du {from} au {to}.",
    all: "Cette période couvre toute la discussion.",
    excerptNote:
      "Le document précise qu'il s'agit d'un extrait. Les numéros des messages sont ceux de la discussion complète.",
    language: "Langue du document",
    languageHint: "Les messages restent dans leur langue d'origine.",
  },
  courtEvidence: {
    videoLabel: "Comment une discussion WhatsApp devient un PDF numéroté",
    videoNote:
      "Vidéo générée par IA, en anglais sous-titrée en français. La personne n'est pas réelle.",
    mediaNotLoaded:
      "Vos fichiers multimédias ne sont pas chargés : la discussion a été restaurée depuis cette session du navigateur, qui ne conserve que les messages. Déposez à nouveau l'export .zip pour que l'index des pièces les inclue et calcule leur empreinte.",
    seoTitle: "Conversation WhatsApp comme preuve en justice : PDF numéroté",
    seoDescription:
      "Votre conversation WhatsApp en PDF : lignes numérotées, horodatage exact, page de garde avec empreinte SHA-256, index des pièces. Aperçu gratuit, sans envoi.",
    heroEyebrow: "Export de discussion certifié",
    heroTitle:
      '<span class="landing-hero__title-line">Votre chat.</span><span class="landing-hero__title-line">Noir sur blanc.</span>',
    heroSubtitle:
      "Chaque message, expéditeur et horodatage, dans l'ordre, dans un PDF propre.",
    heroCta: "Créer votre PDF",
    heroNote: "Aperçu gratuit · Sans inscription · Sans envoi sur un serveur",
    heroFeature1: "Lignes numérotées",
    heroFeature2: "Horodatage exact",
    heroFeature3: "Empreinte SHA-256",
    heroFeature4: "Index des pièces",
    heroFeature5: "Page de garde",
    exampleBadge: "Document d'exemple · Alex et Sam sont fictifs",
    uploadTitle: "Déposez votre export. Téléchargez le PDF.",
    pillar1Title: "Rien ne quitte votre appareil",
    pillar1Text:
      "Votre discussion est traitée localement dans votre navigateur. Vos messages ne sont jamais envoyés sur un serveur.",
    pillar2Title: "Complet et chronologique",
    pillar2Text:
      "Tous les messages dans l'ordre avec expéditeur et heure précise — bien plus fiable qu'un collage de captures d'écran.",
    pillar3Title: "Prêt en quelques minutes",
    pillar3Text:
      "Exportez votre discussion, glissez le fichier et téléchargez le document. Aucun compte requis.",
    docEyebrow: "Le document",
    docTitle: "Chaque message. Chaque horodatage.",
    docText:
      "Les tribunaux ont besoin de savoir qui a écrit quoi et quand. Les captures d'écran sont faciles à contester, une transcription ordonnée ne l'est pas.",
    docCard1Title: "Ordre chronologique",
    docCard1Text:
      "Les messages apparaissent exactement dans leur ordre d'envoi, du premier au dernier jour.",
    docCard2Title: "Expéditeur et heure sur chaque message",
    docCard2Text:
      "Chaque intervention est numérotée et mentionne l'expéditeur ainsi que la date et l'heure, exactement comme dans votre export.",
    docCard3Title: "Présentation sobre et lisible",
    docCard3Text:
      "Pas de bulles de discussion encombrantes : une mise en page d'acte prête à être imprimée.",
    docCard4Title: "Vérifiable par SHA-256",
    docCard4Text:
      "La page de garde contient l'empreinte de votre fichier d'export et de chaque pièce jointe : chacun peut vérifier que rien n'a été modifié.",
    casesEyebrow: "Cas d'usage",
    casesTitle: "Quand vous avez besoin de faits indiscutables.",
    casesText:
      "Que ce soit pour le droit de la famille, des accords financiers ou des litiges contractuels : le contexte intégral fait foi.",
    case1Title: "Affaires familiales et garde d'enfants",
    case1Text:
      "Attestez des accords de visite, des échanges sur les pensions alimentaires et de la vie quotidienne.",
    case2Title: "Créances et accords financiers",
    case2Text:
      "Prouvez des promesses de remboursement, des prêts entre particuliers et des reconnaissances de dette écrites.",
    case3Title: "Litiges professionnels et commerciaux",
    case3Text:
      "Présentez les instructions de travail, les confirmations de commande et les délais convenus.",
    privacyEyebrow: "Confidentialité et sécurité",
    privacyTitle: "Vos données privées restent entre vos mains.",
    privacyText:
      "WhatsAnalyze s'exécute à 100 % dans votre navigateur. Aucun texte de chat, image ou audio n'est transmis à nos serveurs.",
    stepsTitle: "Votre document prêt pour la justice en 3 étapes simples",
    step1Title: "Exporter le chat depuis WhatsApp",
    step1Text:
      "Ouvrez la discussion, appuyez sur le nom du contact, choisissez 'Exporter la discussion' et sélectionnez 'Sans médias'.",
    step2Title: "Déposer sur WhatsAnalyze",
    step2Text:
      "Glissez le fichier .txt ou .zip exporté dans le cadre de cette page. Le traitement s'effectue sur votre appareil.",
    step3Title: "Générer et télécharger le PDF",
    step3Text:
      "Vérifiez l'aperçu chronologique et téléchargez votre dossier PDF prêt à être remis à votre avocat ou au juge.",
    stepsGuideLink: "Guide détaillé d'exportation WhatsApp",
    quotesTitle: "Témoignages d'utilisateurs",
    quote1Text:
      "J'ai utilisé le PDF comme preuve dans une affaire de harcèlement. La chronologie claire des messages et des appels a facilité le travail de mon avocat.",
    quote2Text:
      "Nous devions prouver que notre mariage est réel : des messages quotidiens pendant des années. L'export en disait plus que n'importe quel certificat.",
    faqTitle: "Foire aux questions",
    faq1Q: "Le document PDF est-il recevable en justice ?",
    faq1A:
      "Oui, les transcriptions chronologiques complètes avec horodatages et expéditeurs constituent des pièces écrites valables et reconnues pour étayer vos déclarations.",
    faq2Q: "Mes messages sont-ils conservés par WhatsAnalyze ?",
    faq2A:
      "Non. Tout est exécuté localement dans la mémoire de votre navigateur. Rien n'est stocké ni transmis à distance.",
    faq3Q: "Faut-il exporter avec ou sans les fichiers multimédias ?",
    faq3A:
      "Pour les pièces écrites, l'export sans médias est recommandé : il est beaucoup plus rapide et parfaitement structuré pour le texte.",
    faq4Q: "Puis-je exporter une discussion de groupe ?",
    faq4A:
      "Oui, le système distingue parfaitement chaque participant et organise toutes les prises de parole par ordre chronologique.",
    faq5Q: "Comment imprimer des messages WhatsApp pour un tribunal ?",
    faq5A:
      "Exportez la discussion depuis WhatsApp, ouvrez le fichier ici et imprimez le PDF, ou enregistrez-le et envoyez-le à votre avocat. Chaque ligne est numérotée, ce qui permet de renvoyer à un message précis. Demandez à votre avocat ce que le tribunal doit recevoir.",
    faqCostQ: "Combien ça coûte ?",
    faqCostA:
      "Analyser ta conversation et prévisualiser le PDF est gratuit. Télécharger le document complet est un achat unique de {price} — sans abonnement ni compte.",
    ctaTitle: "Prêt à créer votre dossier de preuves ?",
    ctaButton: "Créer le PDF maintenant",
    ctaNote:
      "100 % confidentiel dans votre navigateur · Sans compte · Aperçu gratuit",
    disclaimer:
      "WhatsAnalyze est un projet indépendant et open source, sans lien avec WhatsApp ou Meta.",
    quote2Attribution: "Utilisateur de WhatsAnalyze, entretien de visa",
    quote1Attribution: "Utilisateur de WhatsAnalyze, affaire de harcèlement",
    caseLinkText: "En savoir plus",
    case4Text:
      "Les accords verbaux vivent souvent dans les chats. Transformez-les en un document que vous pouvez remettre.",
    case4Title: "Litiges professionnels et contractuels",
  },
  brandonAlt: {
    exampleBadge: "Exemple de rapport · Anna et Ben sont fictifs",
    exampleQuestion: "Qui s'investit le plus dans ce chat ?",
    exampleAnswer:
      "Surtout Anna. Elle lance environ deux tiers de vos conversations et pose la plupart des questions. Mais Ben répond vite et chaleureusement, et organise la plupart de vos sorties : l'effort est réel des deux côtés, simplement différent.",
    exampleVibe: "Projets & blagues internes",
    exampleSummary:
      "Anna et Ben se tiennent au courant toute la journée, entre projets du week-end et blagues récurrentes. Le ton est chaleureux et taquin, et les petits désaccords se règlent vite.",
    navLabel: "Alternative à What Brandon Thinks",
    seoTitle: "What Brandon Thinks est-il sûr ? Avis, prix et alternative",
    seoDescription:
      "Une société française le gère. Votre conversation va sur ses serveurs et est supprimée dans les 7 jours après votre dernier rapport. Avis, prix et alternative gratuite.",
    heroTitle:
      "What Brandon Thinks lit votre conversation sur ses serveurs. Nous pouvons la lire sur votre téléphone, gratuitement.",
    heroSubtitle:
      "Alternative gratuite : l'IA lit l'ambiance, le rôle de chacun et les efforts dans votre conversation WhatsApp, sans payer par rapport.",
    heroCta: "Essayer l'analyse IA gratuite",
    heroNote:
      "IA gratuite sur ton appareil · L'IA cloud ne reçoit que des extraits anonymisés",
    compareEyebrow: "Comparaison",
    compareTitle: "WhatsAnalyze vs. What Brandon Thinks",
    compareText:
      "Les deux lisent une conversation exportée et vous disent ce qu'elle révèle de la relation. Ils diffèrent par le prix et par l'endroit où part votre conversation.",
    row1Label: "Prix",
    row1Us:
      "Statistiques gratuites et IA gratuite sur l'appareil. Pro pour l'IA cloud plus poussée : {price}/mois",
    row1Them:
      "Le début du premier rapport est gratuit ; les rapports complets ont un prix selon le pays, affiché au paiement. Abonnement : 26,99 €/mois",
    row2Label: "Où tourne l'IA",
    row2Us:
      "Dans votre navigateur, sur votre appareil (gratuit), ou anonymisée dans le cloud si vous le choisissez",
    row2Them: "Dans le cloud : Anthropic, Google Gemini ou OpenRouter",
    row3Label: "Envoi de la conversation",
    row3Us: "Inutile : le mode sur l'appareil lit le fichier localement",
    row3Them:
      "Obligatoire : votre export ou un enregistrement d'écran part sur ses serveurs",
    row4Label: "Conversations conservées",
    row4Us: "Aucune. Nous ne conservons jamais votre conversation",
    row4Them: "Supprimées dans les 7 jours suivant votre dernier rapport",
    row5Label: "Compte",
    row5Us: "Inutile",
    row5Them: "Connexion par e-mail avec un code à 6 chiffres",
    row6Label: "Anonymisée avant l'IA",
    row6Us:
      "Oui : les noms des participants, numéros, e-mails et liens sont remplacés sur votre appareil",
    row6Them: "Non mentionné dans sa politique de confidentialité",
    sourceLead:
      "D'après les propres pages de What Brandon Thinks, lues le {date} :",
    safeEyebrow: "Sécurité",
    safeTitle: "What Brandon Thinks est-il sûr ?",
    safeText:
      "Il est exploité par une société française immatriculée, publie une politique de confidentialité, encaisse les paiements via Stripe et supprime les conversations envoyées dans les 7 jours suivant votre dernier rapport. La différence, c'est l'endroit où va votre conversation. Voici ce que chaque service dit de lui-même.",
    safeThemTitle: "What Brandon Thinks",
    safeThem1:
      "Votre conversation est envoyée sur ses serveurs (Supabase et Vercel) et chiffrée pendant l'envoi et le stockage.",
    safeThem2:
      "Les conversations envoyées sont supprimées dans les 7 jours suivant votre dernier rapport, et chaque nouveau rapport payant relance ce délai. Les rapports sont conservés jusqu'à ce que vous les supprimiez.",
    safeThem3:
      "Les rapports sont rédigés avec Anthropic, Google Gemini ou OpenRouter. Le service dit que ni lui ni ces fournisseurs n'entraînent d'IA avec votre conversation.",
    safeThem4:
      "Sa politique de confidentialité ne dit pas que les noms ou les numéros de téléphone sont retirés avant que l'IA ne lise la conversation.",
    safeThem5:
      "Il partage des données limitées avec des plateformes publicitaires, comme un hash de votre e-mail et vos achats, pour mesurer ses publicités.",
    safeThem6:
      "Il est exploité par L4Forge SAS en France, le RGPD s'applique donc.",
    safeUsTitle: "WhatsAnalyze",
    safeUs1:
      "Votre conversation est lue dans votre navigateur. Les statistiques et l'IA sur l'appareil n'envoient rien nulle part.",
    safeUs2:
      "Pour l'IA dans le cloud, votre navigateur transforme d'abord les noms des participants en « Person A » et « Person B » et retire numéros, e-mails, liens et IBAN. Vous voyez exactement ce qui est envoyé avant de commencer.",
    safeUs3:
      "Nous ne conservons pas votre conversation, et notre fournisseur d'IA (Anthropic ou OpenAI) ne s'en sert pas pour l'entraînement.",
    safeUs4:
      "Une conversation que vous enregistrez reste dans votre navigateur, pas sur nos serveurs. Oubliez-la d'un geste.",
    priceEyebrow: "Prix",
    priceTitle: "Prix, version gratuite et codes promo",
    priceCard1Title: "Combien ça coûte",
    priceCard1Text:
      "Un rapport What Brandon Thinks se paie une fois et n'a pas de prix unique : il dépend de votre pays et de votre conversation, et s'affiche sur la page de paiement. L'Ultimate Report coûte 44,99 €. La Brandon Subscription coûte 26,99 € par mois pour quatre rapports, un Ultimate Report mensuel et des messages à Brandon. WhatsAnalyze : les statistiques et l'IA sur l'appareil sont gratuites, Pro coûte {price} par mois.",
    priceCard2Title: "Version gratuite",
    priceCard2Text:
      "Votre premier rapport What Brandon Thinks commence gratuitement, sans carte : vous lisez le début, en général un cinquième à un quart, et payez pour lire la suite. Chez WhatsAnalyze, les statistiques et l'IA sur l'appareil sont entièrement gratuites, et l'IA dans le cloud vous donne un aperçu gratuit.",
    priceCard3Title: "Codes promo et de réduction",
    priceCard3Text:
      "Nous n'avons trouvé aucun code promo ni de réduction sur le site de What Brandon Thinks. Il vous offre un rapport gratuit pour chaque ami parrainé qui débloque le sien, et certaines offres incluent un code à usage unique pour un rapport gratuit. Nous ne pouvons pas garantir les codes publiés sur d'autres sites. WhatsAnalyze n'a besoin d'aucun code.",
    coachEyebrow: "Ask Brandon",
    coachTitle: "Ask Brandon ou le coach IA de WhatsAnalyze",
    coachText:
      "Les deux vous permettent de continuer à parler de votre conversation après le rapport.",
    coachThemTitle: "Brandon sur WhatsApp",
    coachThem1:
      "Vous écrivez à Brandon directement sur WhatsApp, à propos de tout.",
    coachThem2:
      "C'est inclus dans la Brandon Subscription (26,99 € par mois), avec 30 messages par jour.",
    coachThem3:
      "Il est ouvert progressivement depuis novembre 2026, à quelques personnes à la fois, il n'est donc peut-être pas encore disponible pour vous.",
    coachUsTitle: "Coach IA de WhatsAnalyze",
    coachUs1:
      "Juste sous votre lecture par IA : posez n'importe quelle question sur la conversation, ou collez un message que vous allez envoyer et obtenez une version plus calme et plus claire.",
    coachUs2:
      "Quelques réponses dans le cloud par jour sont gratuites et Pro vous en donne plus. Sur votre appareil, c'est gratuit.",
    coachUs3:
      "Anonymisé comme la lecture avant que l'IA dans le cloud ne voie quoi que ce soit.",
    privacyEyebrow: "Confidentialité chez WhatsAnalyze",
    privacyTitle:
      "Votre conversation contient aussi les messages de quelqu'un d'autre",
    privacyText:
      "Une conversation exportée contient les mots de l'autre personne, pas seulement les vôtres. L'endroit le plus sûr pour l'analyser est un endroit qu'elle ne quitte jamais.",
    pillar1Title: "Tourne sur votre appareil",
    pillar1Text:
      "Le modèle d'IA gratuit se télécharge une fois et tourne dans votre navigateur. Votre conversation est lue en mémoire et rien n'est envoyé.",
    pillar2Title: "Anonymisée pour le cloud",
    pillar2Text:
      "Si vous choisissez l'IA cloud, les noms des participants deviennent « Personne A » et « Personne B » et les numéros, e-mails et liens sont retirés d'abord. Les noms ne sont rétablis que sur votre appareil.",
    pillar3Title: "Seulement sur votre appareil",
    pillar3Text:
      "Votre conversation est enregistrée dans votre navigateur pour que vous puissiez y revenir, jamais sur nos serveurs, et nous n'entraînons aucun modèle avec. Oubliez-la d'un geste quand vous voulez.",
    faqTitle: "Questions sur le changement",
    faq1Q: "Existe-t-il une version gratuite de What Brandon Thinks ?",
    faq1A:
      "What Brandon Thinks vous laisse lire gratuitement le début de votre premier rapport, en général un cinquième à un quart, et fait payer la suite. Les statistiques et l'analyse IA sur l'appareil de WhatsAnalyze sont entièrement gratuites, sans compte et sans limite de conversations.",
    faq2Q: "What Brandon Thinks est-il sûr ?",
    faq2A:
      "Il est exploité par L4Forge SAS, une société française. Il dit chiffrer les conversations pendant l'envoi et le stockage, supprimer les conversations envoyées dans les 7 jours suivant votre dernier rapport et ne pas s'en servir pour entraîner d'IA. Votre conversation part tout de même sur ses serveurs. Si vous préférez ne rien envoyer du tout, l'IA sur l'appareil de WhatsAnalyze la lit dans votre navigateur et n'envoie rien.",
    faq3Q: "WhatsAnalyze est-il vraiment gratuit ?",
    faq3A:
      "Oui. Les statistiques et l'IA sur l'appareil sont gratuites. Pro ({price}/mois) ajoute l'analyse IA cloud plus poussée et des exports PDF illimités ; vous n'en avez besoin que si vous voulez cela.",
    faq4Q: "Quelles conversations puis-je analyser ?",
    faq4A:
      "Toute conversation WhatsApp que vous exportez, depuis iPhone ou Android, individuelle ou de groupe, dans n'importe quelle langue. Exportez-la sans médias et déposez le fichier .zip ou .txt dans l'analyseur.",
    faq5Q: "Que disent les avis sur What Brandon Thinks ?",
    faq5A:
      "Son propre site montre des captures d'écran envoyées par des utilisateurs. Sur les pages que nous y avons lues, nous n'avons trouvé ni note en étoiles ni lien vers un site d'avis indépendant. Avant de payer, cherchez aussi des avis ailleurs et lisez le début gratuit de votre rapport.",
    ctaTitle: "Analysez votre conversation en privé, gratuitement",
    ctaButton: "Lancer l'analyse IA",
    ctaNote: "Sans compte · Aucun envoi en mode sur l'appareil",
    disclaimer:
      "What Brandon Thinks est une marque de son propriétaire respectif. WhatsAnalyze n'y est pas affilié et n'est pas approuvé par lui. Les analyses IA servent à la réflexion et ne constituent pas un conseil professionnel.",
  },
  relationshipProof: {
    seoTitle:
      "Prouvez votre relation avec vos chats WhatsApp – Visa et immigration – WhatsAnalyze",
    seoDescription:
      "Transformez des années de messages WhatsApp en un PDF clair : horodatages, statistiques et échanges quotidiens qui attestent d'une relation authentique. 100 % privé.",
    heroEyebrow: "Preuve de relation",
    heroTitle:
      '<span class="landing-hero__title-line">Des années de « bonjour 😘 ».</span><span class="landing-hero__title-line">Un document.</span>',
    heroSubtitle:
      "Votre historique de conversation comme preuve claire pour un visa ou un entretien d'immigration.",
    heroCta: "Créer votre PDF",
    heroNote: "Aperçu gratuit · Sans compte · Sans envoi sur un serveur",
    uploadTitle: "Déposez votre export. Téléchargez votre preuve.",
    lawyersTitle: "Pour les avocats en droit des étrangers",
    lawyersText:
      "C'est le même document que notre PDF de preuve en justice : lignes numérotées, horodatage exact, empreinte SHA-256 et index des pièces, pour citer un message précis dans un dossier.",
    lawyersLink: "Voir le PDF de preuve en justice",
    statsEyebrow: "La vue d'ensemble",
    statsTitle: "Une constance impossible à inventer.",
    statsText:
      "Les officiers d'immigration recherchent des contacts réguliers et naturels sur la durée. Vos statistiques de chat le prouvent d'un coup d'œil.",
    stat1Title: "Échanges au fil du temps",
    stat1Text:
      "Un décompte des messages mois par mois montre des contacts année après année.",
    stat2Title: "Du premier au dernier message",
    stat2Text:
      "Le document prouve la date exacte de vos premiers échanges et leur continuité ininterrompue.",
    stat3Title: "Conversations du quotidien",
    stat3Text:
      "Des salutations matinales et des échanges quotidiens qui attestent d'une complicité réelle.",
    stat4Title: "Partage équilibré",
    stat4Text:
      "La répartition des messages prouve un investissement mutuel sincère des deux côtés.",
    casesEyebrow: "Pour quelles démarches",
    casesTitle: "Conçu pour répondre aux exigences des consulats.",
    casesText:
      "Les services d'immigration du monde entier demandent des preuves tangibles de contacts ininterrompus.",
    case1Title: "Visas de conjoint et mariage",
    case1Text:
      "Attestez d'une vie de couple suivie et de communications constantes avant et après le mariage.",
    case2Title: "Visas de fiancé(e) et concubinage",
    case2Text:
      "Présentez l'évolution naturelle de votre relation et vos projets de vie commune.",
    case3Title: "Regroupement familial et recours",
    case3Text:
      "Apportez un dossier probant en cas de demande de preuves complémentaires.",
    privacyEyebrow: "Confidentialité totale",
    privacyTitle: "Vos conversations intimes restent strictly privées.",
    privacyText:
      "Traitement 100 % local dans votre navigateur. Aucun message ni média n'est envoyé sur un serveur distant.",
    stepsTitle: "Votre dossier de relation en 3 étapes",
    step1Title: "Exporter le chat WhatsApp",
    step1Text:
      "Ouvrez la discussion du couple, choisissez 'Exporter la discussion' et sélectionnez 'Sans médias'.",
    step2Title: "Analyser dans le navigateur",
    step2Text:
      "Déposez votre fichier dans le cadre de cette page. Le traitement s'effectue sur votre appareil.",
    step3Title: "Télécharger le rapport PDF",
    step3Text:
      "Obtenez un document PDF soigné et probant, prêt à être joint à votre dossier d'immigration.",
    stepsGuideLink: "Guide détaillé pour l'export",
    faqTitle: "Foire aux questions",
    faq1Q: "Ce document est-il reconnu par les ambassades et consulats ?",
    faq1A:
      "Oui, les graphiques de régularité et les extraits chronologiques horodatés sont très appréciés pour démontrer la sincérité du lien.",
    faq2Q: "Dois-je inclure des années complètes de discussion ?",
    faq2A:
      "Vous pouvez intégrer la totalité des échanges ou présenter des synthèses de fréquence avec des périodes choisies.",
    faq3Q: "Mes messages privés sont-ils protégés ?",
    faq3A:
      "Absolument. Aucune donnée ne quitte votre appareil : tout s'exécute dans la mémoire de votre navigateur.",
    faq4Q: "Combien de temps prend la génération ?",
    faq4A:
      "Quelques secondes seulement, même pour des conversations comprenant des dizaines de milliers de messages.",
    faq5Q: "Comment imprimer des messages WhatsApp pour une demande de visa ?",
    faq5A:
      "Exportez la discussion, ouvrez le fichier ici et imprimez le PDF. Chaque message indique l'expéditeur, la date et l'heure. Beaucoup d'autorités préfèrent une sélection à la discussion entière : vérifiez ce que demande la vôtre.",
    faqCostQ: "Combien ça coûte ?",
    faqCostA:
      "Analyser ta conversation et prévisualiser le PDF est gratuit. Télécharger le document complet est un achat unique de {price} — sans abonnement ni compte.",
    ctaTitle: "Prêt à prouver votre histoire d'amour ?",
    ctaButton: "Créer le rapport maintenant",
    ctaNote: "100 % dans votre navigateur · Sans inscription · Aperçu gratuit",
    disclaimer:
      "WhatsAnalyze est un projet indépendant sans affiliation avec les autorités d'immigration, WhatsApp ou Meta.",
    caseLinkText: "Les chats comme preuve en justice",
    case4Text:
      "Déjà marié·e ? Montrez les conversations quotidiennes derrière les papiers, aux autorités ou devant un tribunal.",
    case4Title: "Plus qu'un certificat",
  },
  pageNameCourt: "Chats WhatsApp comme preuve en justice",
  pageNameRelationship: "Prouver votre relation avec vos chats",
  pageNameInactivity: "Suivi d'inactivité et dernier message",
  toolsMessageCounter: {
    seoTitle: "Compteur de messages et statistiques WhatsApp – WhatsAnalyze",
    seoDescription:
      "Statistiques WhatsApp gratuites : messages par personne, part de chacun, messages par jour, lignes et jour le plus actif. Dans votre navigateur, sans envoi.",
    ogTitle: "Compteur de messages et statistiques WhatsApp – WhatsAnalyze",
    ogDescription:
      "Statistiques WhatsApp gratuites : messages par personne, part de chacun, messages par jour, lignes et jour le plus actif. Dans votre navigateur, sans envoi.",
    heroEyebrow: "Outil WhatsApp gratuit",
    heroTitle: "Compteur de messages et de lignes WhatsApp",
    heroSubtitle: "Voyez qui écrit le plus, et quand.",
    heroNote: "Gratuit · Sans compte",
    reportEyebrow: "Métriques en direct",
    reportTitle: "Volume de messages et répartition des lignes",
    reportText:
      "Calculé directement à partir de votre export dans la mémoire locale de votre navigateur.",
    metricTotalMessages: "TOTAL DES MESSAGES",
    metricTotalLines: "TOTAL DES LIGNES",
    metricDailyAverage: "MESSAGES / JOUR",
    metricBusiestDay: "JOUR LE PLUS ACTIF",
    captionMessagesOverDays: "Sur {days} jours au total",
    captionLinesPerMsg: "Moyenne de {avg} lignes par message",
    captionLinesPerMsgOne: "Une ligne par message",
    captionDailyAvg: "Rythme quotidien d'échanges",
    captionDayRecord: "{count} messages envoyés",
    participantsTitle: "Répartition des messages par participant",
    participantsCount: "{count} PARTICIPANTS",
    colParticipant: "Participant",
    colMessages: "Messages",
    colShare: "Part",
    colLines: "Lignes",
    colChars: "Caractères",
    hookEyebrow: "Bien plus qu'un simple compteur",
    hookTitle: "Envie de nuages de mots et d'une rétrospective Wrapped ?",
    hookText:
      "WhatsAnalyze transforme l'ensemble de votre chat en graphiques interactifs et rétrospective annuelle. 100 % privé.",
    hookButton: "Lancer l'analyseur complet de WhatsApp →",
    hookNote: "Passage immédiat · Aucun renvoi de fichier · Gratuit",
    stepsEyebrow: "Guide étape par étape",
    stepsTitle: "Comment compter les messages de votre discussion",
    step1Title: "Exporter la discussion WhatsApp",
    step1Text:
      "Dans WhatsApp, ouvrez les options du chat, appuyez sur 'Exporter la discussion' et choisissez 'Sans médias'.",
    step2Title: "Déposer le fichier ici",
    step2Text:
      "Glissez le fichier .txt ou .zip exporté dans la zone ci-dessus. Le traitement s'effectue en quelques millisecondes.",
    step3Title: "Consulter vos statistiques",
    step3Text:
      "Découvrez la part de parole de chacun, le total des lignes écrites et votre journée record.",
    guideLink: "Guide détaillé pour exporter WhatsApp",
    faqTitle: "Foire aux questions",
    faq1Q: "Peut-on analyser de grands groupes ?",
    faq1A:
      "Oui. L'outil prend en charge les discussions privées ainsi que les groupes de plusieurs dizaines de membres.",
    faq2Q: "Comment sont comptées les lignes multiples ?",
    faq2A:
      "Chaque message est comptabilisé individuellement et les retours à la ligne sont additionnés pour donner le total des lignes.",
    faq3Q: "Mes messages sont-ils envoyés sur un serveur ?",
    faq3A:
      "Non, tout le calcul a lieu dans la mémoire locale de votre navigateur. Rien n'est transmis à distance.",
    faq4Q: "Est-ce compatible avec Android et iPhone ?",
    faq4A:
      "Oui, tous les formats de date WhatsApp sur iOS, Android et Web sont automatiquement reconnus.",
    ctaTitle: "Prêt à compter les messages de votre discussion ?",
    ctaButton: "Compter mes messages maintenant",
    ctaNote: "100 % privé · Aucun envoi sur serveur · Sans inscription",
    disclaimer:
      "WhatsAnalyze est un projet open source indépendant sans affiliation, approbation ou parrainage par WhatsApp ou Meta.",
  },
  situationTextingFirst: {
    navLabel: "Toujours vous qui écrivez en premier ?",
    seoTitle: "C'est toujours vous qui écrivez en premier sur WhatsApp ?",
    seoDescription:
      "C'est toujours moi qui écris en premier ? Voyez qui lance les conversations dans votre discussion WhatsApp et à quelle vitesse chacun répond. Gratuit, sur votre appareil.",
    heroEyebrow: "Qui lance la conversation",
    heroTitle: "C'est toujours vous qui écrivez en premier ?",
    heroSubtitle: "Comparez la vitesse de réponse de chacun.",
    heroNote: "Gratuit · Sans compte",
    offerLabel:
      "Demander qui fait le plus d'efforts dans votre conversation avec {name}",
    resultsEyebrow: "Votre discussion en chiffres",
    resultsTitle: "Qui commence, et à quelle vitesse chacun répond",
    resultsText:
      "Lisez les deux ensemble. Lancer moins de conversations mais répondre en quelques minutes, c'est aussi un effort.",
    resultsFew:
      "Conversations jusqu'ici : {count}. C'est encore trop peu pour en tirer grand-chose.",
    resultsHow:
      "Une conversation est lancée par la personne qui écrit en premier après au moins six heures de silence. Le temps de réponse est la moyenne du temps que met chaque personne à répondre à quelqu'un d'autre, en comptant les réponses arrivées en moins de 24 heures.",
    numbersStarted: "des conversations lancées",
    numbersStartedOf: "{count} conversations sur {total}",
    numbersReply: "Réponse moyenne",
    numbersNoReplies: "Pas encore de réponse",
    numbersLast: "Dernier message",
    numbersMessages: "Messages",
    numbersMore: "Autres personnes dans cette discussion : {count}",
    nextTitle: "Envie d'aller au-delà des horaires ?",
    nextText:
      "L'IA peut lire les messages eux-mêmes et répondre à « Qui fait le plus d'efforts dans cette conversation ? ». Votre discussion est déjà ouverte : rien à importer à nouveau.",
    nextButton: "Demander qui fait le plus d'efforts",
    nextNote:
      "Gratuit sur votre appareil, ou en aperçu cloud gratuit qui n'envoie que des extraits anonymisés.",
    showEyebrow: "Ce que votre discussion peut montrer",
    showTitle: "Les chiffres derrière l'impression",
    showText:
      "Tout est calculé à partir de votre discussion exportée, dans votre navigateur.",
    show1Title: "Qui lance les conversations",
    show1Text:
      "La part des conversations lancées par chaque personne, et leur nombre. Une nouvelle conversation commence après six heures de silence.",
    show2Title: "À quelle vitesse chacun répond",
    show2Text:
      "Le temps de réponse moyen de chaque personne, juste à côté de sa part : lancer moins et répondre vite apparaissent tous les deux.",
    show3Title: "Qui a écrit en dernier, et quand",
    show3Text:
      "Quand chacun a envoyé son dernier message, et combien de messages chaque personne a écrits.",
    show4Title: "Ce que disent les messages",
    show4Text:
      "Pour aller plus loin, l'IA lit la discussion elle-même et répond à « Qui fait le plus d'efforts dans cette conversation ? » avec des mots simples.",
    exampleEyebrow: "Un exemple",
    exampleTitle: "Mia commence plus souvent. Leo répond plus vite.",
    exampleText:
      "Deux personnes inventées, pour montrer comment lire les chiffres. Mia lance environ deux tiers de leurs conversations ; Leo répond le plus souvent en quelques minutes. Aucun de ces chiffres ne dit qui tient le plus à l'autre.",
    exampleCaption: "Exemple · Mia et Leo sont inventés",
    exampleVibe: "Des échanges simples, au quotidien",
    exampleSummary:
      "Mia et Leo s'écrivent presque tous les jours : projets pour le week-end, histoires de boulot et une blague récurrente sur les plantes de Leo.",
    exampleAnswer:
      "Les deux, chacun à sa manière. Mia ouvre la plupart des conversations, souvent avec un projet ou une question sur la journée de Leo. Leo en lance moins, mais répond en quelques minutes et pose les questions qui font durer la conversation. Si Mia aimerait que Leo écrive en premier plus souvent, ça vaut la peine de le lui dire. La discussion ne peut pas trancher à leur place.",
    limitsEyebrow: "Des limites honnêtes",
    limitsTitle: "Qui écrit en premier, ce n'est pas toute l'histoire",
    limitsText:
      "Les chiffres montrent une tendance dans une discussion. Ils ne mesurent pas à quel point quelqu'un tient à vous, et ne disent pas si une amitié ou une relation est à sens unique.",
    limit1Title: "Chacun son style",
    limit1Text:
      "Certains organisent et prennent des nouvelles. D'autres lancent rarement la conversation, mais répondent vite et chaleureusement. Les deux font partie du lien.",
    limit2Title: "La vie se passe aussi hors de la discussion",
    limit2Text:
      "Les horaires de travail, les fuseaux horaires, les appels et le temps passé ensemble n'apparaissent pas dans un export WhatsApp.",
    limit3Title: "Des tendances, pas des verdicts",
    limit3Text:
      "Une part de 70 % décrit ce qui s'est passé dans cette discussion. Ce que ça signifie, c'est à vous d'en décider, et peut-être d'en parler.",
    limit4Title: "Une discussion courte en dit peu",
    limit4Text:
      "Quelques semaines ou quelques dizaines de conversations peuvent pencher d'un côté comme de l'autre. Plus la discussion est longue, plus les chiffres ont de sens.",
    supportTitle: "Quand il s'agit de plus qu'une discussion",
    privacyEyebrow: "Privé dès la conception",
    privacyTitle: "Votre discussion reste la vôtre",
    privacy1Title: "Calculé sur votre appareil",
    privacy1Text:
      "Les chiffres sont calculés dans votre navigateur. Votre discussion n'est envoyée nulle part pour les obtenir.",
    privacy2Title: "Enregistrée ici, si vous le souhaitez",
    privacy2Text:
      "Par défaut, votre discussion est enregistrée uniquement sur cet appareil, pour que vous puissiez y revenir sans nouvel import. Touchez « Ne pas garder » pour annuler, ou oubliez-la quand vous voulez.",
    privacy3Title: "L'IA, selon vos choix",
    privacy3Text:
      "Avec l'IA sur l'appareil, votre discussion ne quitte jamais votre appareil. L'aperçu cloud gratuit n'envoie que des extraits anonymisés (noms des participants remplacés ; numéros de téléphone, e-mails, liens et IBAN supprimés), et le fournisseur d'IA ne s'en sert pas pour entraîner ses modèles.",
    stepsTitle: "Comment vérifier votre discussion",
    step1Title: "Exportez la discussion",
    step1Text:
      "Dans WhatsApp, ouvrez la discussion, touchez son nom en haut, puis « Exporter la discussion » et « Sans médias ».",
    step2Title: "Déposez-la ici",
    step2Text:
      "Glissez le fichier dans le cadre en haut de cette page, ou choisissez-le. Il est lu dans votre navigateur.",
    step3Title: "Lisez les deux chiffres",
    step3Text:
      "Regardez ensemble qui commence et à quelle vitesse chacun répond. Si vous le souhaitez, demandez à l'IA l'histoire qui se cache derrière.",
    stepsGuide: "Guide d'export détaillé pour iPhone et Android",
    faqTitle: "Questions fréquentes",
    faq1Q: "Comment savoir si c'est toujours moi qui écris en premier ?",
    faq1A:
      "Exportez la discussion WhatsApp et déposez-la dans le cadre de cette page. La page compte qui a écrit en premier dans chaque conversation et affiche la part de chaque personne à côté de sa vitesse de réponse. Une nouvelle conversation commence dès que quelqu'un écrit après au moins six heures de silence.",
    faq2Q:
      "C'est toujours moi qui écris en premier : est-ce une amitié à sens unique ?",
    faq2A:
      "Pas forcément. Certaines personnes aiment lancer la conversation, d'autres savent mieux répondre, et le travail, les fuseaux horaires et le temps passé ensemble comptent aussi. Les chiffres aident à repérer une tendance ; savoir si elle vous semble juste, c'est une question à aborder ensemble.",
    faq3Q: "Qu'est-ce qui compte comme lancer une conversation ?",
    faq3A:
      "Le premier message de la discussion, et chaque message envoyé après au moins six heures sans aucun message. Le temps de réponse est la moyenne du temps que met chaque personne à répondre à quelqu'un d'autre, en comptant les réponses arrivées en moins de 24 heures.",
    faq4Q: "Ma discussion est-elle envoyée quelque part ?",
    faq4A:
      "Pas pour les chiffres : ils sont calculés dans votre navigateur. Par défaut, votre discussion est enregistrée uniquement sur cet appareil, et vous pouvez annuler cela. Si vous interrogez l'IA, avec l'IA sur l'appareil tout reste sur votre appareil, et l'aperçu cloud gratuit n'envoie que des extraits anonymisés (noms des participants remplacés ; numéros de téléphone, e-mails, liens et IBAN supprimés). Le fournisseur d'IA ne s'en sert pas pour l'entraînement.",
    faq5Q: "Ça marche avec les amis, la famille et les groupes ?",
    faq5A:
      "Oui, avec toute discussion WhatsApp que vous pouvez exporter. Dans un groupe, chaque personne a sa propre part de conversations lancées et son propre temps de réponse.",
    faq6Q: "Est-ce gratuit ?",
    faq6A:
      "Les chiffres de cette page sont gratuits et sans compte. La lecture par IA est gratuite sur votre appareil, et l'IA cloud propose un aperçu gratuit. Le rapport cloud complet fait partie de WhatsAnalyze Pro ({price}/mois).",
    ctaTitle: "Voyez qui lance les conversations dans votre discussion",
    ctaButton: "Vérifier ma discussion",
    ctaNote: "Gratuit · Sans compte · Calculé sur votre appareil",
    disclaimer:
      "WhatsAnalyze montre des tendances dans une discussion, pas des verdicts sur des personnes ou des relations. C'est un projet open source indépendant sans affiliation, approbation ou parrainage par WhatsApp ou Meta.",
  },
  toolsWordCounter: {
    seoTitle: "Compteur de mots et de vocabulaire WhatsApp – WhatsAnalyze",
    seoDescription:
      "Découvrez le nombre de mots, la richesse du vocabulaire, la taille moyenne des messages et les mots les plus utilisés sur WhatsApp. 100 % privé.",
    ogTitle: "Compteur de mots et de vocabulaire WhatsApp – WhatsAnalyze",
    ogDescription:
      "Analysez le nombre de mots et les termes récurrents de vos conversations WhatsApp sans aucun transfert de données.",
    heroEyebrow: "Outil WhatsApp gratuit",
    heroTitle: "Compteur de mots et de vocabulaire WhatsApp",
    heroSubtitle:
      "Voyez combien de mots différents vous utilisez et lesquels reviennent le plus.",
    heroNote: "Gratuit · Sans compte",
    reportEyebrow: "Métriques lexicales",
    reportTitle: "Analyse du vocabulaire et des mots du chat",
    reportText:
      "Calculé directement à partir de votre discussion dans la mémoire locale de votre navigateur.",
    metricTotalWords: "TOTAL DES MOTS",
    metricUniqueWords: "VOCABULAIRE UNIQUE",
    metricAvgWords: "MOYENNE MOTS / MSG",
    metricLongestMessage: "MESSAGE LE PLUS LONG",
    captionUniqueRatio: "{count} mots distincts employés",
    captionAvgPace: "Longueur moyenne des phrases",
    captionLongestBy: "Par {author} ({words} mots)",
    topWordsTitle: "Mots les plus fréquents dans la discussion",
    topWordsSubtitle: "Filtrage automatique des mots courants actif",
    participantsTitle: "Répartition du vocabulaire par participant",
    participantsCount: "{count} PARTICIPANTS",
    colParticipant: "Participant",
    colWords: "Mots",
    colUniqueWords: "Mots uniques",
    colAvgWords: "Mots/Message",
    colShare: "Part",
    hookEyebrow: "Bien plus qu'un simple décompte",
    hookTitle: "Explorez des nuages de mots et votre Wrapped",
    hookText:
      "WhatsAnalyze génère des nuages de mots visuels, des courbes d'activité et une rétrospective annuelle Wrapped. 100 % privé.",
    hookButton: "Lancer l'analyseur complet de WhatsApp →",
    hookNote: "Passage immédiat · Aucun renvoi de fichier · Gratuit",
    stepsEyebrow: "Guide étape par étape",
    stepsTitle: "Comment analyser les mots de votre discussion",
    step1Title: "Exporter la discussion WhatsApp",
    step1Text:
      "Ouvrez le chat, appuyez sur le nom en haut, sélectionnez 'Exporter la discussion' et 'Sans médias'.",
    step2Title: "Déposer le fichier",
    step2Text:
      "Glissez le fichier .txt ou .zip exporté ci-dessus. L'analyse s'effectue en quelques millisecondes.",
    step3Title: "Explorer vos mots",
    step3Text:
      "Découvrez vos mots les plus fréquents, le volume total et votre message record.",
    guideLink: "Guide détaillé pour exporter WhatsApp",
    faqTitle: "Foire aux questions",
    faq1Q: "Comment la richesse du vocabulaire est-elle calculée ?",
    faq1A:
      "Nous recensons chaque mot distinct utilisé dans la conversation pour mesurer la diversité du langage employé.",
    faq2Q: "Les mots de liaison courants sont-ils exclus ?",
    faq2A:
      "Oui, un filtre automatique écarte les mots grammaticaux usuels pour faire ressortir les termes les plus significatifs.",
    faq3Q: "Mes messages sont-ils enregistrés ?",
    faq3A:
      "Non, tout le traitement s'effectue en local dans la mémoire de votre navigateur.",
    faq4Q: "L'outil gère-t-il le français ?",
    faq4A:
      "Parfaitement, ainsi que l'anglais, l'espagnol, l'allemand, l'italien et bien d'autres langues.",
    ctaTitle: "Prêt à explorer les mots de votre discussion ?",
    ctaButton: "Compter mes mots maintenant",
    ctaNote: "100 % privé · Aucun envoi sur serveur · Sans inscription",
    disclaimer:
      "WhatsAnalyze est un projet open source indépendant sans affiliation, approbation ou parrainage par WhatsApp ou Meta.",
  },
  situationLosingInterest: {
    navLabel: "Son intérêt pour vous diminue ?",
    appName: "Temps de réponse et silences sur WhatsApp",
    seoTitle: "Il ou elle perd intérêt ? Vos temps de réponse sur WhatsApp",
    seoDescription:
      "Des réponses de plus en plus lentes, moins de messages qu'avant ? Voyez le temps de réponse moyen de chacun, les plus longs silences et qui écrit en premier. Gratuit et privé, sur votre appareil.",
    heroEyebrow: "Des réponses de plus en plus lentes ?",
    heroTitle: "Son intérêt pour vous diminue ?",
    heroSubtitle:
      "Réponses plus lentes, moins de messages, silences plus longs : on imagine vite le pire. Les horodatages de votre conversation montrent ce qui a vraiment changé, et quand, pour que vous puissiez le regarder calmement avant de tirer des conclusions.",
    heroNote: "Gratuit · Sans compte",
    offerLabel: "Interrogez l'IA sur votre conversation avec {name}",
    resultEyebrow: "Votre conversation",
    resultTitle: "Ce que montre votre conversation",
    resultText:
      "Calculé sur votre appareil à partir de l'heure de chaque message. Des constats, pas un verdict.",
    resultNowLabel: "Où en sont les choses",
    resultNow: "Dernier message envoyé {time} par {name}.",
    resultNowNote:
      "Compté jusqu'à aujourd'hui. Si vous avez exporté la conversation il y a un moment, elle paraîtra plus calme qu'elle ne l'est.",
    status_active: "Il y a eu des messages ces deux derniers jours.",
    status_dormant:
      "C'est calme depuis quelques jours, ce qui est courant pendant une semaine chargée.",
    status_inactive: "C'est calme depuis plus d'une semaine.",
    status_ghosted: "C'est calme depuis plus d'un mois.",
    resultPeopleTitle: "Personne par personne",
    resultReply: "Réponse moyenne",
    resultReplyNone: "Trop peu de réponses",
    resultStarted: "A écrit en premier",
    resultMessages: "Messages",
    resultMorePeople: "Et {count} autres personnes dans ce groupe.",
    resultPeopleNote:
      "Réponse moyenne : le temps que met quelqu'un à répondre à l'autre, en ne comptant que les réponses en moins d'un jour. A écrit en premier : combien de fois quelqu'un a relancé la conversation après six heures de silence ou plus.",
    resultGapsTitle: "Les plus longs silences",
    resultGapEnded: "Ensuite, {name} a écrit en premier",
    resultSpan: "{count} messages sur {days} jours",
    resultAiButton: "Interroger l'IA sur cette conversation",
    resultAiNote:
      "Elle répond à « Y a-t-il quelque chose qui devrait m'inquiéter ? » et vous demande d'abord lequel des participants vous êtes. Inutile d'ajouter à nouveau la conversation.",
    resultTimelineLink: "Voir vos messages au fil du temps",
    showEyebrow: "Ce que votre conversation peut montrer",
    showTitle: "Les faits derrière l'impression",
    showText: "Tout est compté à partir de votre export. Rien n'est deviné.",
    show1Title: "Le temps de réponse de chacun",
    show1Text:
      "Le temps que met chacun, en moyenne, à répondre à l'autre. Seules les réponses en moins d'un jour comptent, pour qu'un long silence ne fausse pas tout.",
    show2Title: "Les plus longs silences",
    show2Text:
      "Les trois plus longs silences de la conversation, quand ils ont eu lieu, et qui a écrit en premier ensuite.",
    show3Title: "Qui écrit en premier",
    show3Text:
      "Après six heures ou plus sans message, qui relance la conversation, en pourcentage pour chacun.",
    show4Title: "Où vous en êtes aujourd'hui",
    show4Text: "Quand le dernier message a été envoyé, et par qui.",
    show5Title: "Les messages au fil du temps",
    show5Text:
      "L'analyse complète trace vos messages jour après jour, du premier au dernier, pour voir si quelque chose a changé, et quand.",
    show5Link: "Ouvrir l'analyse",
    exampleEyebrow: "Un exemple",
    exampleTitle: "La conversation de Sam et Alex, en chiffres",
    exampleText:
      "Des chiffres inventés pour deux personnes fictives, présentés comme le sera votre propre conversation.",
    exampleBadge: "Exemple · Sam et Alex sont fictifs",
    exampleReadingTitle: "À lire avec calme",
    exampleNote1:
      "Alex met plus de temps à répondre en moyenne, et lance pourtant presque la moitié des conversations. Répondre plus lentement ne veut pas dire avoir moins d'intérêt.",
    exampleNote2:
      "Le plus long silence a duré quatre jours en août. Un voyage ? Une semaine chargée ? Les chiffres ne peuvent pas le dire, et ne prétendent pas le savoir.",
    exampleNote3:
      "Rien ici ne dit ce que l'un ou l'autre ressent. Si Sam se pose des questions, en parler avec Alex en apprendra plus que n'importe quel graphique.",
    limitsEyebrow: "Avant d'en tirer des conclusions",
    limitsTitle: "Des réponses plus lentes ont souvent des raisons ordinaires",
    limitsText:
      "Un mois chargé au travail, des examens, des vacances, une semaine stressante, une nouvelle habitude comme couper les notifications : tout cela se voit dans une conversation sous forme de réponses plus lentes et de pauses plus longues.",
    limit1Title: "Des constats, pas des verdicts",
    limit1Text:
      "Les chiffres montrent quand et à quelle fréquence il y a eu des messages, jamais pourquoi. Ils ne peuvent pas dire ce que quelqu'un ressent ou veut.",
    limit2Title: "Une courte conversation en dit peu",
    limit2Text:
      "Avec seulement quelques semaines de messages, une semaine chargée fait bouger toutes les moyennes. Plus la conversation est longue, plus les chiffres ont du sens.",
    limit3Title: "Une conversation n'est pas tout",
    limit3Text:
      "Les appels, le temps passé ensemble et les autres applis n'apparaissent pas dans un export. Écrire moins peut simplement vouloir dire se parler davantage ailleurs.",
    limit4Title: "Parler plutôt que compter",
    limit4Text:
      "Si quelque chose semble différent, un simple « Tout va bien ? Nos discussions me manquent » vous en dira souvent plus que n'importe quelle statistique, et passera mieux sans les chiffres comme preuve.",
    supportTitle:
      "Quand l'inquiétude pèse trop, ou quand on ne se sent pas en sécurité",
    aiEyebrow: "Un second regard",
    aiTitle: "Demandez à l'IA ce qu'elle voit",
    aiText:
      "Les horodatages ne disent pas tout. L'IA lit les messages eux-mêmes et répond à une question : « Y a-t-il quelque chose qui devrait m'inquiéter ? » Elle vous demande d'abord lequel des participants vous êtes, et s'en souvient pour la prochaine fois.",
    aiCard1Title: "Gratuite, sur votre appareil",
    aiCard1Text:
      "L'IA sur l'appareil fonctionne dans votre navigateur. Votre conversation ne quitte pas votre appareil.",
    aiCard2Title: "Ou un aperçu gratuit dans le cloud",
    aiCard2Text:
      "Seuls des extraits anonymisés sont envoyés : les noms des participants sont remplacés, et les numéros de téléphone, e-mails, liens et numéros de compte (IBAN) sont supprimés. Le fournisseur d'IA ne s'en sert pas pour entraîner ses modèles.",
    aiCard3Title: "Là quand vous revenez",
    aiCard3Text:
      "Votre conversation est enregistrée sur cet appareil, pour que vous puissiez la rouvrir plus tard sans nouvel import. Choisissez « Ne pas garder » si vous préférez.",
    aiButton: "Interroger l'IA",
    faqTitle: "Questions fréquentes",
    faq1Q: "Des réponses plus lentes veulent-elles dire qu'on perd intérêt ?",
    faq1A:
      "Pas à elles seules. Les réponses ralentissent pour toutes sortes de raisons : le travail, les examens, un voyage, la santé, le stress, ou simplement une nouvelle habitude avec le téléphone. Les chiffres montrent ce qui a changé et quand. Le pourquoi, seule l'autre personne peut vous le dire.",
    faq2Q: "Comment le temps de réponse moyen est-il calculé ?",
    faq2A:
      "Chaque fois qu'une personne répond à l'autre en moins de 24 heures, le temps entre les deux messages compte comme une réponse, et la moyenne est affichée pour chacun. Les pauses de plus d'un jour comptent comme des silences.",
    faq3Q: "Puis-je voir si les réponses ont ralenti récemment ?",
    faq3A:
      "Cette page montre les moyennes sur toute la conversation, et quand ont eu lieu les plus longs silences. Pour voir comment le nombre de messages a évolué, ouvrez l'analyse complète : sa chronologie montre vos messages jour après jour, du premier au dernier.",
    faq4Q: "Ma conversation est-elle envoyée quelque part ?",
    faq4A:
      "Non. Les chiffres de cette page sont calculés dans votre navigateur, sur votre appareil. La conversation est enregistrée sur cet appareil pour que vous puissiez la rouvrir plus tard, et vous pouvez choisir de ne pas la garder, ou l'oublier, à tout moment. Ce n'est que si vous choisissez l'IA dans le cloud, aperçu gratuit compris, que des extraits anonymisés sont envoyés : noms des participants remplacés, numéros de téléphone, e-mails, liens et numéros de compte (IBAN) supprimés. Le fournisseur d'IA ne s'en sert pas pour entraîner ses modèles.",
    faq5Q: "Dois-je montrer ces chiffres à l'autre personne ?",
    faq5A:
      "Nous vous suggérons plutôt de commencer par ce que vous ressentez. Les statistiques peuvent sonner comme un reproche, alors qu'un simple « Nos discussions me manquent, tout va bien ? » invite à une réponse sincère.",
    faq6Q: "Quelles conversations fonctionnent ?",
    faq6A:
      "Toute conversation WhatsApp que vous exportez, depuis un iPhone ou un Android, à deux ou en groupe, dans n'importe quelle langue. Exportez-la sans médias et déposez le fichier .zip ou .txt dans la zone en haut de cette page.",
    ctaTitle: "Voyez ce qui a vraiment changé",
    ctaButton: "Vérifier votre conversation",
    ctaNote: "Gratuit · Sans compte · Calculé sur votre appareil",
    disclaimer:
      "WhatsAnalyze est un projet indépendant, sans lien avec WhatsApp ni Meta. Les chiffres décrivent des schémas dans une conversation. Ils ne peuvent pas dire ce que quelqu'un ressent ou veut, et ne remplacent pas une vraie discussion.",
  },
  toolsChatHeatmap: {
    seoTitle: "Heures de pointe et carte thermique 24h WhatsApp – WhatsAnalyze",
    seoDescription:
      "Analysez les heures les plus actives de vos chats WhatsApp sur 24h. Comparez jour et nuit 100 % confidentiel dans votre navigateur.",
    ogTitle: "Heures de pointe et carte thermique 24h WhatsApp – WhatsAnalyze",
    ogDescription:
      "Découvrez les heures les plus actives et la répartition jour/nuit de vos échanges sans téléversement.",
    heroEyebrow: "Outil WhatsApp gratuit",
    heroTitle: "Heures de pointe et carte thermique 24h WhatsApp",
    heroSubtitle:
      "Trouvez vos heures les plus actives et voyez combien vous écrivez la nuit.",
    heroNote: "Gratuit · Sans compte",
    reportEyebrow: "Métriques d'activité",
    reportTitle: "Rapport d'activité sur 24 heures et carte thermique",
    reportText:
      "Calculé directement à partir des horodatages de votre discussion dans la mémoire locale de votre navigateur.",
    metricPeakHour: "HEURE DE POINTE",
    metricPeakDay: "JOUR LE PLUS ACTIF",
    metricDaytime: "ACTIVITÉ EN JOURNÉE",
    metricNighttime: "ACTIVITÉ NOCTURNE",
    captionPeakCount: "{count} messages à l'heure de pointe",
    captionPeakDayPct: "{pct} % de tous les messages",
    captionDayHours: "6h00 – 22h00",
    captionNightHours: "22h00 – 6h00",
    chartTitle: "Répartition de l'activité sur 24 heures",
    chartSubtitle: "Messages envoyés par heure de la journée",
    participantsTitle: "Répartition jour/nuit par participant",
    participantsCount: "{count} PARTICIPANTS",
    colParticipant: "Participant",
    colPeakHour: "Heure de pointe",
    colDayShare: "Part de jour",
    colNightShare: "Part de nuit",
    colTotal: "Messages totaux",
    hookEyebrow: "Bien plus que des heures d'activité",
    hookTitle: "Explorez des courbes sur 365 jours et votre Wrapped",
    hookText:
      "WhatsAnalyze transforme l'ensemble de votre conversation en graphiques interactifs et rétrospective Wrapped. 100 % privé.",
    hookButton: "Lancer l'analyseur complet de WhatsApp →",
    hookNote: "Passage immédiat · Aucun renvoi de fichier · Gratuit",
    stepsEyebrow: "Guide étape par étape",
    stepsTitle: "Comment analyser les heures de votre discussion",
    step1Title: "Exporter la discussion WhatsApp",
    step1Text:
      "Ouvrez le chat, appuyez sur le nom en haut, sélectionnez 'Exporter la discussion' et 'Sans médias'.",
    step2Title: "Déposer le fichier",
    step2Text:
      "Glissez le fichier .txt ou .zip exporté ci-dessus. L'analyse des horodatages s'exécute en quelques millisecondes.",
    step3Title: "Explorer la carte thermique",
    step3Text:
      "Découvrez vos heures de pointe et repérez qui envoie des messages tard le soir.",
    guideLink: "Guide détaillé pour exporter WhatsApp",
    faqTitle: "Foire aux questions",
    faq1Q: "Comment sont définies les périodes de jour et de nuit ?",
    faq1A:
      "La journée correspond à la tranche 6h00–22h00. La nuit correspond à la tranche 22h00–6h00.",
    faq2Q: "Les fuseaux horaires sont-ils pris en compte ?",
    faq2A:
      "Les heures du fichier correspondent au fuseau horaire de l'appareil qui a généré l'export.",
    faq3Q: "Puis-je voir qui écrit le plus la nuit ?",
    faq3A:
      "Oui. Le tableau détaille le pourcentage exact de messages diurnes et nocturnes pour chaque participant.",
    faq4Q: "Mes données quittent-elles mon appareil ?",
    faq4A:
      "Non, tous les calculs sont effectués en local dans la mémoire de votre navigateur.",
    ctaTitle: "Prêt à découvrir vos heures les plus actives ?",
    ctaButton: "Analyser les horaires maintenant",
    ctaNote: "100 % privé · Aucun envoi sur serveur · Sans inscription",
    disclaimer:
      "WhatsAnalyze est un projet open source indépendant sans affiliation, approbation ou parrainage par WhatsApp ou Meta.",
  },
  situationWhatToReply: {
    exampleCtaButton: "Importer toute la conversation",
    exampleStart: "Obtiens ta réponse",
    forLabel: "De qui est-il ?",
    for_partner: "Partenaire",
    for_friend: "Ami·e",
    for_family: "Famille",
    for_work: "Travail",
    for_other: "Autre",
    exampleWholeChat: "Avec tout le chat",
    againText:
      "Cette réponse ne connaissait qu’un message. Avec tout le chat, elle sait ce qui s’est passé entre vous et comment tu écris d’habitude.",
    wholeChat1: "Plus précise : elle sait ce qui s'est passé entre vous",
    wholeChat2: "Dans votre style : elle écrit comme vous écrivez d'habitude",
    wholeChat3: "Plus juste : elle sait comment l'autre réagit",
    upsellTitle: "Importer plutôt toute la conversation ?",
    upsellYes: "Oui, importer ma conversation",
    upsellNo: "Non, juste ce message",
    pastePro: "Plus de réponses avec Pro",
    pasteAgain: "Une autre version",
    pasteCopied: "Copié ✓",
    pasteCopy: "Copier",
    pasteDraftToggle: "J'ai déjà un brouillon",
    pasteMessageLabel: "Le ou les messages reçus",
    pasteMessagePlaceholder: "Collez le message ici",
    pasteDraftLabel: "Votre brouillon (facultatif)",
    pasteDraftPlaceholder: "Ce que vous voulez dire, à peu près",
    pasteButton: "Suggérer une réponse",
    mode_paste: "Coller un message",
    mode_chat: "Tout le chat",
    chatMessages: "{n} messages",
    chatChange: "Changer",
    pasteThinking: "Rédaction de la réponse…",
    pasteNote:
      "Les noms des expéditeurs, numéros, e-mails et liens sont retirés avant. Quelques réponses gratuites par jour.",
    navLabel: "Quoi répondre ?",
    seoTitle:
      "Quoi répondre ? Collez le message, recevez une réponse – WhatsAnalyze",
    seoDescription:
      "Collez le message reçu et obtenez tout de suite une suggestion de réponse, sans exporter la conversation. Ajoutez votre brouillon et l'IA le rend plus calme et plus clair. Pour une réponse qui connaît toute votre conversation WhatsApp, importez-la.",
    ogTitle: "Quoi répondre ? Collez le message, recevez une réponse",
    ogDescription:
      "Collez le message reçu et obtenez tout de suite une suggestion de réponse, sans exporter la conversation. Ajoutez votre brouillon et l'IA le rend plus calme et plus clair. Pour une réponse qui connaît toute votre conversation WhatsApp, importez-la.",
    heroTitle: "Quoi répondre ?",
    heroSubtitle: "Collez le message et recevez une réponse prête à envoyer.",
    offerChat: "De l'aide pour répondre à {name}",
    offerGroup: "De l'aide pour répondre dans {name}",
    exampleBadge: "Exemples · toutes les personnes sont fictives",
    exampleHeading: "À quoi peut ressembler une réponse",
    exampleReplyLabel: "Réponse suggérée",
    faqTitle: "Questions sur l'aide pour répondre",
    privacyLine:
      "Ta conversation est lue dans ton navigateur et enregistrée seulement sur cet appareil.",
    faq1Q: "Que répondre à un message ? L’IA peut-elle m’aider ?",
    faq1A:
      "Oui. Colle le message reçu et obtiens une réponse prête à envoyer, avec une courte explication. Ajoute ton brouillon, et tu le récupères plus calme et plus clair.",
    faq2Q: "C’est gratuit ?",
    faq2A:
      "Oui : quelques réponses à un message collé sont gratuites chaque jour, et quelques réponses à partir de tout le chat aussi. Pro ({price} par mois) t’en donne plus.",
    faq3Q: "Mon message ou ma conversation sont-ils envoyés ?",
    faq3A:
      "Pour un message collé, seuls le message et ton brouillon sont envoyés, sans les noms des expéditeurs, numéros, e-mails et liens. Une conversation entière est lue dans ton navigateur, et seuls des extraits anonymisés vont à l’IA dans le cloud ; le fournisseur ne s’entraîne pas dessus. Pour ne pas la garder sur cet appareil, choisis « {dontKeep} » dans « {chat} ».",
    faq4Q: "Et si le message parle de quelque chose de grave ?",
    faq4A:
      "Si un message ou ton brouillon évoque des violences, des menaces ou de l’automutilation, aucune réponse n’est écrite. {support}",
    faq5Q: "Dois-je exporter la conversation ?",
    faq5A:
      "Non. Colle le message et obtiens une réponse tout de suite. Importe toute la conversation si tu veux des réponses dans ton style, qui savent ce qui s’est passé entre vous.",
    ctaTitle: "Trouvez les mots, puis faites-les vôtres",
    ctaButton: "Coller un message",
    disclaimer:
      "WhatsAnalyze est un projet indépendant, sans lien avec WhatsApp ni Meta. Les suggestions du coach servent à réfléchir et ne sont pas un conseil professionnel.",
  },
  pageNameMessages: "Compteur de messages et de lignes WhatsApp",
  pageNameWords: "Compteur de mots et de vocabulaire WhatsApp",
  pageNameHeatmap: "Heures de pointe et carte thermique 24h WhatsApp",
  brandonPromo: {
    navLabel: "Code promo What Brandon Thinks",
    seoTitle:
      "Code promo What Brandon Thinks {year} : ce qui marche vraiment – WhatsAnalyze",
    seoDescription:
      "Vous cherchez un code promo What Brandon Thinks ? Nous n'avons trouvé aucun code public valable. Voici ce qui fait vraiment économiser : une analyse IA gratuite du chat, et Pro à {intro} le premier mois au lieu de {price}.",
    heroTitle:
      "Vous cherchez un code promo What Brandon Thinks ? Voici une meilleure offre.",
    heroSubtitle:
      "Nous n'avons trouvé aucun code public What Brandon Thinks qui fonctionne, et ceux des sites de coupons ne sont pas vérifiés. WhatsAnalyze lit votre chat avec l'IA gratuitement, et Pro ne coûte que {intro} le premier mois.",
    heroCta: "Ou essayez d'abord l'analyse IA gratuite",
    heroNote:
      "Aucun code nécessaire · Sans compte · En mode gratuit, votre chat ne quitte jamais votre appareil",
    dealLabel: "Aucun code nécessaire",
    dealTitle: "Premier mois de WhatsAnalyze Pro",
    dealOff: "−{percent} %",
    dealTerms:
      "Ensuite {price}/mois, résiliable à tout moment. Appliqué automatiquement au paiement.",
    dealButton: "Pro pour {intro}",
    dealPdf:
      "Vous voulez seulement le PDF ? Le PDF complet du chat coûte {pdf} au lieu de {pdfList}, une seule fois.",
    optionsEyebrow: "Vos options",
    optionsTitle: "Payer moins, ou rien du tout",
    optionsText:
      "Pas besoin de code secret. Voici les moyens que nous avons pu vérifier, du moins cher au plus cher.",
    option1Title: "Analyse IA gratuite sur WhatsAnalyze",
    option1Text:
      "L'ambiance de votre chat, qui fait des efforts, vos sujets récurrents. Elle tourne dans votre navigateur : gratuite, sans compte, sans limite de chats.",
    option2Title: "Pro à {intro} le premier mois",
    option2Text:
      "L'analyse IA cloud plus approfondie et des exports PDF illimités, à −{percent} % le premier mois. Rien à copier ni à saisir.",
    option2Link: "Voir Pro",
    option1Link: "Essayer gratuitement",
    option3Title: "L'aperçu gratuit de What Brandon Thinks",
    option3Text:
      "Son site montre une partie de votre rapport avant le paiement. Pas besoin de code pour cela.",
    option4Title: "Le programme de parrainage de What Brandon Thinks",
    option4Text:
      "D'après sa FAQ, vous recevez un rapport gratuit pour chaque ami qui débloque le sien.",
    uploadTitle: "Commencez par l'analyse gratuite",
    faqTitle: "Questions sur les codes promo",
    faq1Q: "Existe-t-il un code promo What Brandon Thinks ?",
    faq1A:
      "Nous n'avons trouvé aucun code public qui fonctionne. Il n'y en a aucun sur son propre site, et les codes listés sur les sites de coupons ne sont pas vérifiés. Les moyens de payer moins que nous avons pu confirmer sont son aperçu gratuit et son programme de parrainage, ou une alternative gratuite comme WhatsAnalyze.",
    faq2Q: "Ai-je besoin d'un code pour la réduction WhatsAnalyze ?",
    faq2A:
      "Non. Le premier mois de Pro coûte {intro} au lieu de {price}, et le paiement l'applique automatiquement. Rien à copier ni à saisir.",
    faq3Q: "Que se passe-t-il après le premier mois ?",
    faq3A:
      "Pro se renouvelle à {price}/mois. Vous pouvez résilier à tout moment avant le renouvellement.",
    faq4Q: "WhatsAnalyze est-il gratuit sans Pro ?",
    faq4A:
      "Oui. Les statistiques du chat et l'analyse IA sur l'appareil sont gratuites, sans compte et sans limite sur le nombre de chats analysés. Pro ajoute l'IA cloud plus approfondie et des exports PDF illimités.",
    compareLink: "Comparer WhatsAnalyze et What Brandon Thinks côte à côte",
    ctaTitle: "Pas besoin de chercher un code : Pro pour {intro}",
    ctaNote: "Aucun code nécessaire · Résiliable à tout moment",
  },
  rating: "La note est obligatoire",
  email: "L'adresse e-mail doit être valide",
  name: "Le nom est obligatoire",
  messageReceived: "Nous avons bien reçu votre message !",
  cardText:
    "Vous avez un retour pour nous ? Quelque chose n'a pas fonctionné ? Vous avez des idées d'amélioration ? Dites-le-nous !",
  writeUs: "Écrivez-nous !",
  // The chat viewer (pages/tools/chat-viewer.vue)
  toolsChatViewer: {
    seoTitle: "Lecteur de discussion WhatsApp : ouvrir, lire, rechercher",
    seoDescription:
      "Ouvrez une discussion WhatsApp exportée (.txt ou .zip) et lisez-la comme dans l'appli. Recherche dans tous les messages, filtres par personne ou date. Gratuit.",
    heroTitle: "Ouvrir et lire une discussion WhatsApp exportée",
    heroSubtitle:
      "Déposez le .txt ou le .zip. Lisez la discussion comme dans l'appli, cherchez dedans et allez à n'importe quel jour.",
    chatLabel: "Messages de cette discussion",
    search: "Rechercher dans la discussion",
    clearSearch: "Effacer la recherche",
    searching: "Recherche…",
    hits: "{current} sur {total}",
    noHits: "Aucun résultat",
    next: "Résultat suivant",
    previous: "Résultat précédent",
    showList: "Voir la liste",
    hideList: "Masquer la liste",
    results: "Résultats de la recherche",
    filter: "Filtrer",
    person: "Personne",
    everyone: "Tout le monde",
    from: "Du",
    to: "Au",
    media: "Photos et vidéos",
    links: "Liens",
    voice: "Messages vocaux",
    documents: "Documents",
    show: "Voir les messages",
    clearFilters: "Effacer les filtres",
    jump: "Aller à une date",
    count: "{count} messages",
    countFiltered: "{count} messages sur {total}",
    wholeChat: "Toute la discussion en",
    pdf: "PDF",
    court: "Pour la justice",
    nothing: "Aucun message avec « {query} »",
    nothingFiltered: "Aucun message ne correspond à ces filtres",
    filtersOn: "Seuls les messages filtrés ont été parcourus.",
    voiceNotSearched:
      "1 message vocal n'a pas été parcouru : la recherche ne trouve que du texte. | {n} messages vocaux n'ont pas été parcourus : la recherche ne trouve que du texte.",
    featuresTitle: "Ce que vous pouvez faire",
    feature1Title: "Lire comme dans l'appli",
    feature1Text:
      "Les messages en bulles, avec le jour au-dessus. Les photos et messages vocaux y sont aussi si vous avez exporté la discussion avec les médias.",
    feature2Title: "Retrouver ce message précis",
    feature2Text:
      "Chaque résultat est surligné et listé avec son auteur et sa date. Touchez-le pour y aller.",
    feature3Title: "Affiner",
    feature3Text:
      "Affichez une personne, une période, ou seulement les photos, liens, messages vocaux ou documents.",
    faqTitle: "Questions sur l'ouverture d'une discussion",
    faq1Q: "Comment ouvrir le fichier .txt d'une discussion WhatsApp ?",
    faq1A:
      "Choisissez ci-dessus le fichier .txt, ou le .zip tel que WhatsApp l'a enregistré. Inutile de le décompresser.",
    faq2Q: "Puis-je voir les photos et les messages vocaux ?",
    faq2A:
      "Oui, si vous avez exporté la discussion avec les médias. Choisissez alors le .zip : il contient les photos et les messages vocaux. Un export sans médias ne contient que le texte.",
    faq3Q: "Ma discussion est-elle envoyée quelque part ?",
    faq3A:
      "Non. Le fichier est lu dans votre navigateur. La discussion est enregistrée uniquement sur cet appareil, pour que vous puissiez la rouvrir, et vous pouvez la supprimer à tout moment.",
    faq4Q: "Est-ce réservé aux discussions WhatsApp ?",
    faq4A:
      "Non. Les exports de Signal, Telegram, Messenger, Instagram, LINE et KakaoTalk s'ouvrent aussi.",
    guideLink: "Comment exporter une discussion WhatsApp",
    ctaTitle: "Retrouvez le message que vous cherchez",
    ctaButton: "Ouvrir ma discussion",
    ctaNote: "100 % privé · Aucun envoi sur serveur · Sans inscription",
    disclaimer:
      "WhatsAnalyze est un projet open source indépendant sans affiliation, approbation ou parrainage par WhatsApp ou Meta.",
  },
  // "Question first" (utils/questionFirst.js), a preview behind a switch
  questionFirst: {
    heading: "Envie de mieux comprendre quelqu'un ?",
    whoTitle: "Avec qui est cette conversation ?",
    whoText: "Choisissez ensuite ce que vous voulez savoir.",
    who_crush: "Mon crush",
    who_partner: "Mon couple",
    who_ex: "Mon ex",
    who_friend: "Une amitié",
    who_family: "Famille",
    who_other: "Quelqu'un d'autre",
    who_group: "Une conversation de groupe",
    whatTitle: "Que voulez-vous savoir ?",
    whatText: "Choisissez-en jusqu'à {n}.",
    proAll: "Avec Pro, vous recevez toutes les réponses tout de suite.",
    youWant: "Vous voulez savoir :",
    fileRead:
      "Votre fichier est lu sur cet appareil. Du texte de la conversation n'est envoyé que si vous interrogez l'IA.",
    asking:
      "Poser la question envoie du texte de la conversation à l'IA (Anthropic ou OpenAI).",
    amount:
      "Pour une conversation courte, c'est tout le texte ; pour une plus longue, des extraits de l'ensemble.",
    replaced:
      "Avant cela, votre appareil remplace les noms de celles et ceux qui écrivent dans la conversation, les numéros de téléphone, les e-mails et les liens. Les autres noms cités dans les messages restent.",
    stored:
      "Nous ne conservons pas votre conversation et le fournisseur ne s'en sert pas pour entraîner ses modèles.",
    saved:
      "Votre conversation est enregistrée uniquement sur cet appareil, pour que vous puissiez y revenir, et jamais sur nos serveurs. Un lien de partage contient une copie chiffrée des résultats, jamais la conversation elle-même. Vous pouvez supprimer les conversations enregistrées à tout moment.",
    howTitle: "Ce que l'IA peut lire",
    cloudCon:
      "Du texte de votre conversation quitte votre appareil : notre fournisseur d'IA (Anthropic ou OpenAI) le traite",
    choose:
      "L'IA cloud fonctionne sur tous les téléphones et donne les réponses les plus approfondies.",
    choosePrivate:
      "Vous préférez que rien ne quitte votre appareil ? Utilisez le mode privé ci-dessous.",
    free_pro:
      "Vous avez utilisé vos {n} réponses gratuites, la prochaine nécessite Pro.",
    free_tomorrow: "Votre prochaine réponse gratuite est pour demain.",
    free_tomorrowLast: "Votre dernière réponse gratuite est pour demain.",
    free_first:
      "Une réponse est gratuite aujourd'hui, la suivante demain et la dernière après-demain.",
    free_second: "Une réponse est gratuite aujourd'hui, et encore une demain.",
    free_last: "Une réponse est gratuite aujourd'hui, c'est votre dernière.",
    uses: "Cette question utilise votre réponse gratuite du jour. La prochaine est pour demain.",
    usesLast:
      "Cette question utilise votre dernière réponse gratuite. Ensuite, il vous faut Pro.",
    nowWithPro: "Avec Pro, vous pouvez demander maintenant.",
    alsoList: "Aussi sur votre liste",
    messagesTitle: "Vos messages au fil du temps",
    messagesNote: "Messages par jour, comptés sur votre appareil.",
    startsTitle: "Qui écrit en premier",
    startsNote:
      "Conversations lancées par chaque personne après au moins 6 heures de silence. Comptées sur votre appareil. Le premier et le dernier point peuvent couvrir une période plus courte que les autres.",
    startsLine: "{name} a lancé {n} conversations sur {all}.",
    repliesTitle: "La rapidité de vos réponses",
    repliesNote:
      "Temps de réponse habituel, jusqu'à 24 heures. Calculé sur votre appareil.",
    repliesLine: "{name} : en général {time}",
    needsOwnChat:
      "Cette question nécessite votre propre conversation : les réponses de l'exemple ont été écrites à l'avance.",
    chartOnly:
      "Cela ne suffit pas à répondre à votre question. L'IA lit aussi les messages eux-mêmes.",
    aiReads: "Pour répondre, l'IA lit les messages eux-mêmes.",
    seeMine: "Voir ma réponse",
    getMine: "Obtenir ma réponse",
    getFree: "Obtenir ma réponse gratuite du jour",
    getPro: "Obtenir ma réponse maintenant avec Pro",
    needsYours: "Nécessite votre conversation",
    freeToday: "Gratuit aujourd'hui",
    freeTomorrow: "Gratuit demain",
    withPro: "Avec Pro",
    askThis: "Poser cette question maintenant",
    notNow: "Pas maintenant",
    sampleCan: "L'exemple peut répondre à",
    seeAnswer: "Voir la réponse",
    yourQuestions: "Vos questions",
    answered: "✓ Répondu",
    open: "En attente",
    androidShare:
      "<span>Dans la vue de partage, enregistrez le fichier, par exemple sur <b>Google Drive</b>, ou envoyez-le à vous-même par <b>e-mail</b>.</span>",
    androidInstall:
      "Facultatif : ajoutez WhatsAnalyze à l'écran d'accueil depuis le menu de Chrome. La prochaine fois, vous pourrez y partager une conversation directement.",
    q1: "Lequel de mes messages a fait le plus plaisir à l'autre personne ?",
    q1_name: "Lequel de mes messages a fait le plus plaisir à {name} ?",
    q2: "Est-ce que je plais à l'autre personne ?",
    q2_name: "Est-ce que je plais à {name} ?",
    q4: "L'autre personne perd-elle de l'intérêt ?",
    q4_name: "Est-ce que {name} perd de l'intérêt ?",
    q6: "Comment surprendre l'autre personne ?",
    q6_name: "Comment surprendre {name} ?",
    q7: "Comment pouvons-nous mieux nous parler ?",
    q7_name: "Comment pouvons-nous mieux nous parler, {name} et moi ?",
    q8: "Sur quoi nous disputons-nous sans cesse, et comment arrêter ?",
    q8_name:
      "Sur quoi nous disputons-nous sans cesse, {name} et moi, et comment arrêter ?",
    q11: "Que puis-je en apprendre et faire autrement ?",
    q12: "Comment reconquérir l'autre personne ?",
    q12_name: "Comment reconquérir {name} ?",
    q13: "Devrais-je réécrire à l'autre personne ?",
    q13_name: "Devrais-je réécrire à {name} ?",
    q14: "À quel moment cela a-t-il commencé à mal tourner ?",
    q15: "Qu'est-ce qui rend notre amitié spéciale ?",
    q15_name: "Qu'est-ce qui rend mon amitié avec {name} spéciale ?",
    q16: "Cette amitié est-elle à sens unique ?",
    q16_name: "Mon amitié avec {name} est-elle à sens unique ?",
    q17: "Est-ce que j'agace l'autre personne ?",
    q17_name: "Est-ce que j'agace {name} ?",
    q18: "Comment me rapprocher de l'autre personne ?",
    q18_name: "Comment me rapprocher de {name} ?",
    q19: "Sur quoi nous comprenons-nous mal ?",
    q19_name: "Sur quoi nous comprenons-nous mal, {name} et moi ?",
    q21: "Que pense vraiment l'autre personne de moi ?",
    q21_name: "Que pense vraiment {name} de moi ?",
    q22: "Y a-t-il quelque chose qui devrait m'inquiéter ?",
    q23: "Quel serait un joli cadeau pour l'autre personne ?",
    q23_name: "Quel serait un joli cadeau pour {name} ?",
    q25: "Comment puis-je mieux communiquer ?",
    q31: "Qui fait vivre le groupe ?",
    q32: "Quel est mon rôle dans le groupe ?",
    q33: "Qui s'entend le mieux ici ?",
    q34: "Le groupe s'éteint-il peu à peu ?",
    otherLabel: "Qui est-ce ? (facultatif)",
    nothing: "Rien de particulier",
    peopleTitle: "Qui écrit combien",
    peopleNote: "Messages par personne, comptés sur votre appareil.",
  },
};
