export default {
  // The document title is the one piece of every page that was never
  // localised: /de/ and /fr/ shipped English titles into Google's index.
  seo: {
    aboutDescription:
      "Who makes WhatsAnalyze: a group of university friends who built a chat analyzer that reads your chat on your device.",
    homeTitle: "WhatsApp Chat Analyzer with AI – Free Stats – WhatsAnalyze",
    homeDescription:
      "Free WhatsApp chat statistics, made in your browser: who writes most, when you talk, your words and emojis. Then ask the AI about it or save it as a PDF.",
    exportGuideTitle:
      "How to Export a WhatsApp Chat: iPhone, Android, Web & PDF",
    exportGuideDescription:
      "Export any WhatsApp chat in a few taps on iPhone, Android, WhatsApp Web, Windows or Mac. What Export chat does, if anyone is told, and what to do if it's missing.",
    pdfGuideTitle: "Export WhatsApp Chat to PDF: Save or Print, with Photos",
    pdfGuideDescription:
      "Turn an exported WhatsApp chat into a PDF with every message, the photos and chat statistics. Made in your browser, nothing uploaded. Free preview.",
    signalTitle: "WhatsAnalyze - How to switch from WhatsApp to Signal",
    signalDescription:
      "Switch from WhatsApp to Signal, transfer group chats, and create backups.",
    signalGuideTitle:
      "How to Export a Signal Chat on iPhone or Android – Step by Step",
    signalGuideDescription:
      "Signal can export your chats now. How to do it on iPhone and Android, with or without media, and how to open the export for stats, an AI reading or a PDF.",
    signalAnalyzerTitle:
      "Signal Chat Analyzer – Free Stats, AI and PDF – WhatsAnalyze",
    signalAnalyzerDescription:
      "Open your Signal chat export: who writes most, when you talk, your words and emojis. Ask the AI about it or make a PDF. Your export stays on your device; cloud AI is optional.",
  },
  // Not `exportGuide`: Wrapped's messages have a block of that name, and
  // i18n/i18n.config.js spreads them over these, which replaced this one.
  // The Signal export guide and analyzer.
  signalPages: {
    navAnalyzer: "Signal chat analyzer",
    dropTitle: "Drop your Signal export here",
    checkedNote: "Steps last updated on {date}",
    nextTitle: "Then pick what you want to see",
    nextText:
      "Signal exports all chats together. Open the file in your browser and pick one chat to analyze. Keep the original main.jsonl or ZIP private: picking a chat does not remove the others.",
    ctaNote: "Read in your browser · .zip or main.jsonl · Free statistics",
  },
  exportGuidePage: {
    compareEyebrow: "Other tools",
    compareTitle: "WhatsAnalyze compared with other tools",
    compareText:
      "After exporting, people also look at these tools. What each one reads, whether your chat stays on your device, what you get and what it costs.",
    compareBrandonLink: "WhatsAnalyze and What Brandon Thinks in detail",
    compareSourceLead: "From each tool's own pages, read on {date}:",
    compare: {
      reads: {
        label: "Reads",
        us: "WhatsApp's own export (.zip or .txt)",
        exporter:
          "Mainly your phone's WhatsApp database (Android, with its key) or an iPhone backup made on a computer",
        chatgpt: "An export you upload",
        brandon: "An export or a screen recording you upload",
        chatstats: "An export you upload",
      },
      local: {
        label: "Chat stays on your device",
        us: "Yes. Only the cloud AI, if you choose it, gets anonymized excerpts, processed by Anthropic or OpenAI",
        exporter: "Yes: you run it on your own computer",
        chatgpt:
          "No: uploaded to OpenAI. On Free, Plus and Pro it may be used to train models unless you turn that off",
        brandon:
          "No: uploaded to its servers, deleted within 7 days of your latest report",
        chatstats:
          "No: uploaded to its servers. AI summaries by Claude, GPT or Grok",
      },
      gets: {
        label: "What you get",
        us: "Statistics, AI answers about the chat, the chat as a PDF, a court evidence PDF",
        exporter: "Your chat history as HTML, JSON or text",
        chatgpt: "Answers to whatever you ask about the chat",
        brandon: "A report with an AI's opinion on your chat",
        chatstats: "Statistics, activity heatmaps and AI summaries",
      },
      price: {
        label: "Price",
        us: "Statistics and on-device AI free. PDF {pdfPrice} once, Pro {proPrice} a month",
        exporter: "Free and open source (MIT licence)",
        chatgpt: "Free plan: 3 file uploads a day",
        brandon:
          "No single price: depends on your country and chat, shown before you pay",
        chatstats: "Free: 3 chat uploads. Paid plans from $5 a month",
      },
    },
    heroCta: "Already exported? Open your chat",
    checkedNote: "Steps checked against WhatsApp's Help Center on {date}",
    phoneTitle: "Step by step on iPhone and Android",
    explainerCta: "Got the file? Open it here",
    computerLink: "On a computer? Steps for WhatsApp Web, Windows and Mac",
    nextEyebrow: "Next step",
    nextTitle: "Open your export right here",
    nextText:
      "Drop the .zip or .txt file below. It is read in your browser and stays on your device unless you ask the cloud AI or share it. Then pick what you want to see.",
    cardOpen: "Open",
    cardContinue: "Continue with this chat",
    cardStatsTitle: "Chat statistics",
    cardStatsText:
      "Who writes the most, when you text, your top words and emojis. Free.",
    cardAiTitle: "AI chat analysis",
    cardAiText:
      "AI answers your question about the chat: who makes more effort, the vibe, recurring topics. On your device or anonymized in the cloud.",
    cardPdfTitle: "Chat as PDF",
    cardPdfText:
      "The whole conversation as a printable PDF, with photos if you exported them. Free preview, full PDF {price} one-time.",
    cardCourtTitle: "Court evidence PDF",
    cardCourtText:
      "Numbered lines, exact timestamps and a SHA-256 fingerprint, for lawyers and courts.",
    ctaTitle: "Got your export? Open it here",
    ctaButton: "Open my chat file",
    ctaNote: "Read in your browser · .zip or .txt · Free statistics",
  },
  pdfPage: {
    navLabel: "WhatsApp chat to PDF",
    heroTitle: "Export a WhatsApp chat to PDF",
    heroSubtitle: "Looks like your chat on your phone, just as a PDF.",
    heroCta: "Make my PDF",
    heroNote: "Free preview · Full PDF {price} once · No account",
    exampleAlt: "Pages of a PDF made from an example WhatsApp chat",
    uploadTitle: "Drop your export, get the PDF",
    uploadText:
      "Open a chat export from WhatsApp, Signal, Telegram, Facebook Messenger, Instagram, LINE or KakaoTalk. The PDF is made in your browser.",
    guideLink: "No export yet? How to export a WhatsApp chat",
    contentsEyebrow: "What's inside",
    contentsTitle: "Your chat, the way you know it",
    card1Title: "The whole conversation",
    card1Text:
      "Every message with its sender, date and time, in order, and the photos next to them if you exported with media.",
    card2Title: "Looks like your phone",
    card2Text:
      "Pick iPhone or Android, light or dark. Bubbles, day markers and times look the way you know them.",
    card3Title: "Made for paper",
    card3Text:
      "An ink-saving style for printing, page numbers on every sheet, and a Print button that sends the chat straight to your printer.",
    stepsTitle: "Three steps",
    step1Title: "Export the chat",
    step1Text:
      "In WhatsApp, open the chat and choose Export chat. Include media if the PDF should show the photos.",
    step2Title: "Drop it here",
    step2Text:
      "The .zip or .txt opens in your browser, and nothing is uploaded.",
    step3Title: "Download the PDF",
    step3Text:
      "The preview with the first 100 messages is free. The whole chat is {price}, once.",
    courtEyebrow: "For lawyers and courts",
    courtTitle: "Need the chat as evidence?",
    courtText:
      "The court evidence PDF is a plain black-and-white transcript: numbered lines, exact timestamps, a SHA-256 fingerprint of your export and an exhibit list.",
    courtButton: "Court evidence PDF",
    faqTitle: "Questions about the PDF",
    faq1Q: "Can WhatsApp export a chat as a PDF?",
    faq1A:
      "No. WhatsApp exports a chat as a .zip or .txt file. WhatsAnalyze turns that file into a PDF, right in your browser.",
    faq2Q: "Is it free?",
    faq2A:
      "The preview with the first 100 messages is free. The full PDF of the whole chat costs {price} once, and Pro subscribers download as many as they like.",
    faq3Q: "Is my chat uploaded anywhere?",
    faq3A:
      "No. The file is read and the PDF is built in your browser. Paying for the full PDF goes through Stripe, and your chat is not part of it.",
    faq4Q: "Are photos included?",
    faq4A:
      "Yes, if you export the chat with media: the photos appear in the PDF next to their messages. Without media you get a PDF of the text.",
    faq5Q: "Does it work for group chats and on iPhone?",
    faq5A:
      "Yes. Any one-on-one or group chat works, exported from iPhone, Android, WhatsApp Web, Windows or Mac.",
    faq6Q: "How do I print a WhatsApp chat?",
    faq6A:
      "Export the chat, open the file here and choose Print: your printer gets the same pages as the PDF. The first 100 messages are free to print, and the ink-saving style is made for paper.",
    faq7Q: "How do I save a WhatsApp chat as a PDF on my phone?",
    faq7A:
      "In WhatsApp, open the chat, choose Export chat and save the file on your phone. Then open this page in your phone's browser, pick the file and save the PDF. You don't need an app.",
    ctaTitle: "Your chat, as a PDF",
    ctaButton: "Make my PDF",
    ctaNote: "Free preview · Made in your browser",
    analysisLink: "Want charts and statistics too? Get the analysis PDF",
  },
  pdfTool: {
    styleTitle: "Style",
    style: {
      iphone_light: "iPhone light",
      iphone_dark: "iPhone dark",
      android_light: "Android light",
      android_dark: "Android dark",
      ink: "Ink saver",
      custom: "Custom",
      romance: "Romance",
      vintage: "Vintage",
      midnight: "Midnight",
      pastel: "Pastel",
      contrast: "High contrast",
    },
    adjustTitle: "Adjust",
    pointOfView: "Point of view",
    pointOfViewHint:
      "Whose phone it is seen on: their messages are on the right.",
    textSize: "Text size",
    size: {
      s: "S",
      m: "M",
      l: "L",
    },
    showTimes: "Show times",
    showMedia: "Show photos",
    showNames: "Names above messages (group chats)",
    printPreparing: "Preparing…",
    printOpen: "Open PDF to print",
    print: "Print",
    printHint:
      "Prints the free preview (first 100 messages), exactly as in the PDF.",
    printHintFull: "Prints the whole chat, exactly as in the PDF.",
    previewRange: "Messages {start}–{end} of {total}",
    previewMedia: "First photo or voice note",
    previewPrevious: "Previous",
    previewNext: "Next",
    subtitle: "{count} messages · {from} – {to}",
    previewNotice:
      "Preview: {shown} of {total} messages. The full PDF has them all.",
    mediaNotLoaded:
      "Photos are not shown: this chat was restored without its media. Drop the export again to include them.",
    // An importer's placeholders for media it can't carry (LINE, KakaoTalk).
    media: {
      photo: "Photo omitted",
      video: "Video omitted",
      voice: "Voice message omitted",
      sticker: "Sticker omitted",
      gif: "GIF omitted",
      file: "File omitted",
      contact: "Contact omitted",
      deleted: "This message was deleted",
    },
    cover: {
      eyebrow: "{app} chat",
      messages: "messages",
      days: "days",
      people: "people",
      badge: "Free preview · first {count} messages",
      footer:
        "Made in your browser with WhatsAnalyze. Your chat was not uploaded for it.",
    },
    outro: {
      title: "That was the preview",
      missingLabel: "more messages are not in this preview",
      progress: "{shown} of {total} messages shown",
      ctaTitle: "Get the whole chat as a PDF",
      ctaText:
        "Every message and every photo, in the style you picked. {price} once, no account, no subscription.",
      moreTitle: "More from WhatsAnalyze",
      analysisTitle: "Chat analysis",
      analysisText:
        "Who writes more, when you talk, your emojis and favourite words, as charts.",
      aiTitle: "AI chat analyzer",
      aiText:
        "Ask what your chat says about the relationship, and get honest answers.",
      courtTitle: "Court evidence PDF",
      courtText:
        "A numbered transcript with exact timestamps and SHA-256 fingerprints, for lawyers and courts.",
      wrappedTitle: "WhatsApp Wrapped",
      wrappedText:
        "Your year in chat as a story to share with the people in it.",
      privacy:
        "This PDF was made in your browser. Your chat was not uploaded for it.",
    },
    design: {
      pro: "Pro",
      proNote:
        "Pro designs show here so you can try them. Your PDF carries them once you have the full PDF.",
      colorsTitle: "Your colours",
      color: {
        page: "Background",
        bubbleIn: "Their messages",
        bubbleOut: "Your messages",
        accent: "Accent",
      },
      backgroundTitle: "Background",
      pattern: {
        none: "None",
        dots: "Dots",
        hearts: "Hearts",
        stars: "Stars",
        grid: "Grid",
        waves: "Waves",
        confetti: "Confetti",
        photo: "Your photo",
      },
      choosePhoto: "Choose a photo",
      dim: "Fade the photo",
      coverTitle: "Cover",
      backgroundPeek: "Hearts, stars, waves… or your own photo",
      avatarsPeek: "Their photos instead of initials",
      coverPeek: "Title, dedication, colour and photo",
      coverHeading: "Title",
      coverDedication: "Dedication",
      coverDedicationPlaceholder: "For our 5th anniversary",
      coverColor: "Cover colour",
      coverColorReset: "Use the style's colour",
      coverPhoto: "Cover photo",
      coverPhotoUpload: "Upload a photo",
      coverFaces: "Profile circles",
      coverFacesHint: "Initials, or the profile pictures you choose",
      coverFacesChoose: "Choose profile pictures →",
      removePhoto: "Remove photo",
      coverPreviewLabel: "Cover",
      fontTitle: "Font",
      avatarsTitle: "Profile pictures",
      avatarsHint:
        "Shown in the circles at the top of the chat instead of initials.",
      avatarChoose: "Choose",
      avatarUpload: "Choose a profile picture for {name}",
      avatarRemove: "Remove the profile picture of {name}",
      bookCompact: "Compact",
      bookCompactHint: "Months with few messages continue on the same page.",
      proDownloadNote:
        "Your design uses Pro options. The free preview PDF is printed in the standard look; the full PDF has your design.",
      fontsHidden:
        "Fonts that lack some of this chat's letters are hidden, so nothing prints as gaps.",
      font: {
        default: "Standard",
        serif: "Book",
        rounded: "Rounded",
        typewriter: "Typewriter",
      },
      book: "Book layout",
      bookHint: "A chapter for each month, with the month on every page.",
    },
    hideSystem: "Hide WhatsApp notices (joins, missed calls, encryption)",
    analysisPages: "Analysis pages: charts and fun facts",
    analysis: {
      title: "Your chat in numbers",
      perDay: "messages per day",
      busiestDay: "busiest day",
      busiestHour: "busiest hour",
      perPerson: "Messages per person",
      timeline: "Messages over time",
      timeOfDay: "Messages by time of day",
      weekdays: "Messages by weekday",
      funFacts: "Fun facts",
      words: "words",
      wordsPerMessage: "words per message",
      uniqueWords: "different words",
      longestMessage: "characters in the longest message",
      others: "Others",
    },
    paper: "Paper",
    paperSize: {
      a4: "A4",
      letter: "Letter",
      a5: "A5",
    },
    dateRange: "Only these days",
    dateFrom: "From",
    dateTo: "To",
    dateReset: "All days",
    dateLastMonth: "Last month",
    dateLast3Months: "Last 3 months",
    dateLastYear: "Last year",
    resetDesign: "Reset all settings",
    tabs: {
      look: "Look",
      design: "Design",
      content: "Content",
    },
    layoutTitle: "Text and paper",
    empty:
      "No messages on these days. Choose other days, or all days, to see the chat.",
    tabsLabel: "Settings",
    previewTabsLabel: "Preview",
    previewRegion: "Chat preview",
  },
  subscribePage: {
    title: "See everything the AI found in your chat",
    subtitle:
      "Pro opens the full AI reading of every chat: every person, every pattern, every moment. With the AI coach and unlimited full chat PDFs.",
    activeTitle: "Your subscription is Active",
    activeSubtext:
      "You have full access to all features and unlimited PDF downloads.",
    subscriptionIdLabel: "Subscription ID",
    emailLabel: "Linked Email",
    validUntilLabel: "Valid Until",
    openAnalyzer: "Open Chat Analyzer",
    continueBack: "Continue where you left off",
    returning: "You're all set — taking you back…",
    returningToPdf: "You're all set — taking you back to make your PDF…",
    openWrapped: "Open WhatsApp Wrapped",
    managePortal: "Manage Subscription",
    openingPortal: "Opening...",
    logout: "Logout",
    logoutConfirm: "Do you really want to logout?",
    activating:
      "Payment received — activating your subscription. This takes a few seconds.",
    linkErrorHint:
      "Renew below, or verify again with the email and subscription ID from your receipt.",
    planTier: "Pro Access",
    firstMonth: "first month",
    followOn: "then {price} / month",
    billing: "Billing",
    monthly: "Monthly",
    yearly: "Yearly",
    yearlySave: "save up to {percent}%",
    perYear: "for a year",
    yearlyNote:
      "{month} a month, {percent}% less than paying monthly. After the year, {price} a month until you cancel.",
    planLabel: "Plan",
    ultraTitle: "Our most capable AI",
    ultraText:
      "Everything in Pro, with {n} AI readings and coach answers a day. Your first {strong} readings each day come from our most capable AI model.",
    ultraCta: "Get Ultra",
    upgradeTitle: "Try Ultra for {price} the first month",
    upgradeText:
      "That's {off} off for Pro subscribers, then {price} / month. Your Pro ends with the month you've already paid for and doesn't renew.",
    fromAiTitle: "Your reading is waiting for you",
    fromAiText:
      "Subscribe and you go straight back to it, and the full report is made right away.",
    fromPdfTitle: "Your PDF is waiting for you",
    fromPdfText:
      "Subscribe and you go straight back to your chat, and its full PDF is made right away.",
    aiReadingTitle: "The full AI reading",
    aiReadingText:
      "Every person's profile and all the patterns, topics and moments the free preview keeps back. For every chat you bring.",
    aiCoachTitle: "The AI coach",
    aiCoachText:
      "Ask follow-up questions about your chat and get help with what to reply. Readings and coach answers together: up to {n} a day.",
    pdfTitle: "Unlimited full chat PDFs",
    pdfText:
      "Whole chat histories with every message and its date and time, to keep or print. As many as you need.",
    wrappedTitle: "Complete WhatsApp Wrapped Experience",
    wrappedText:
      "Unlock all wrapped slides, emotional analytics, top phrases, and shareable stories.",
    wrappedAiTitle: "{cards} AI cards for your Wrapped",
    wrappedAiText:
      "What emoji are you, your message of the year, your year as a film: written by AI from your own chat, for every Wrapped you make.",
    privacyTitle: "Private by design",
    privacyText:
      "Your chat is read in your browser. For the AI, the names of everyone in the chat, phone numbers, emails and links are replaced before anything is sent. Other names in messages stay in. We don't store your chat, and the AI provider doesn't train on it.",
    compareTitle: "Free preview or Pro",
    compareFree: "Free preview",
    comparePro: "Pro",
    compareChartsFree: "Charts",
    compareTitlesFree: "Titles",
    compare_people: "Who's who",
    compare_dynamics: "How you interact",
    compare_topics: "What you talk about",
    compare_highlights: "Memorable moments",
    compare_coach: "AI coach",
    compare_pdf: "Full chat PDF",
    compareAll: "All",
    compareCoachFree: "A few replies a day",
    compareCoachPro: "Up to {n} a day",
    comparePdfFree: "{price} each",
    comparePdfPro: "Unlimited",
    redirecting: "Redirecting to Stripe...",
    secureTag: "🔒 Encrypted Stripe 256-bit checkout. Cancel anytime.",
    restoreTitle: "Restore or Verify Existing Access",
    restoreText:
      "Already subscribed? Enter your email and subscription ID (from your receipt email) to activate on this device. Subscriptions from before the switch to Stripe still work — use the PayPal ID that starts with I-.",
    emailFieldLabel: "Email Address",
    verifying: "Verifying...",
    verifyCta: "Verify Access",
    forgotIdLink: "Forgot your subscription ID? Email it to me",
    forgotIdNeedEmail:
      "Enter your email above, then tap “Forgot your subscription ID?” again.",
    forgotIdSent:
      "If we find a subscription for this email, we just sent its ID and login link there. Check your spam folder too.",
    forgotIdTooMany: "Too many requests. Please try again in an hour.",
    verifySuccess: "Subscription successfully verified!",
    errorMissingFields: "Please enter both email and subscription ID.",
    errorVerifyFailed: "Subscription could not be verified.",
    errorUnexpected: "An unexpected error occurred.",
    errorCheckout: "Unable to start checkout. Please try again.",
    errorPortalMissing: "Missing email or subscription ID.",
    errorPortalFailed: "Failed to open customer portal.",
  },
  // The choices above the court PDF (components/tools/CourtDocumentOptions.vue)
  courtOptions: {
    title: "Which part do you need?",
    whole: "The whole chat",
    period: "A period",
    tip: "Include a few days before and after. It shows the context.",
    count: "{count} messages",
    countOne: "1 message",
    pages: "{messages}, about {pages} pages",
    reversed: "The first day is after the last one.",
    empty: "No messages in this period. The chat runs from {from} to {to}.",
    all: "This period covers the whole chat.",
    excerptNote:
      "The document says that it is an excerpt. Its message numbers are those of the whole chat.",
    language: "Language of the document",
    languageHint: "The messages stay in their original language.",
  },
  courtEvidence: {
    videoLabel: "How a WhatsApp chat becomes a numbered PDF",
    videoNote: "AI-generated video. The person is not real.",
    mediaNotLoaded:
      "Your media files are not loaded: the chat was restored from this browser session, which keeps only the messages. Drop the .zip export again so the exhibit index can include and hash them.",
    seoTitle: "WhatsApp Chat as Court Evidence: Numbered PDF with SHA-256",
    seoDescription:
      "WhatsApp chat as a PDF transcript: numbered lines, exact timestamps, a cover page with a SHA-256 fingerprint and an exhibit index. Free preview, no upload.",
    heroEyebrow: "Court-ready chat export",
    heroTitle:
      '<span class="landing-hero__title-line">Your chat.</span><span class="landing-hero__title-line">In black and white.</span>',
    heroSubtitle:
      "Every message, sender and timestamp, in order, in one clean PDF.",
    heroCta: "Create your PDF",
    heroNote: "Free preview · No account · No server upload",
    heroFeature1: "Numbered lines",
    heroFeature2: "Exact timestamps",
    heroFeature3: "SHA-256 fingerprint",
    heroFeature4: "Exhibit index",
    heroFeature5: "Cover page",
    exampleBadge: "Example document · Alex and Sam are fictional",
    uploadTitle: "Drop your export. Download the PDF.",
    pillar1Title: "Nothing leaves your device",
    pillar1Text:
      "Your chat is processed locally in your browser. Your messages are never sent to a server.",
    pillar2Title: "Complete and chronological",
    pillar2Text:
      "Every message in order, with sender and timestamp — not a collage of screenshots.",
    pillar3Title: "Ready in minutes",
    pillar3Text:
      "Export your chat, drop the file, download the document. No account required.",
    docEyebrow: "The document",
    docTitle: "Every message. Every timestamp.",
    docText:
      "Courts need to see who wrote what, and when. Screenshots are easy to question — a clean, ordered transcript is not.",
    docCard1Title: "Chronological order",
    docCard1Text:
      "Messages appear exactly as they happened, from the first day to the last.",
    docCard2Title: "Sender and time on every message",
    docCard2Text:
      "Each entry is numbered and attributed, with the date and time exactly as in your export.",
    docCard3Title: "Print-ready A4 pages",
    docCard3Text:
      "A paginated PDF that is easy to print, file, and reference in a hearing.",
    docCard4Title: "Verifiable with SHA-256",
    docCard4Text:
      "The cover page fingerprints your export file and every attachment, so anyone can check that nothing was changed.",
    casesEyebrow: "Built for serious situations",
    casesTitle: "When a chat becomes evidence.",
    casesText:
      "Users have already submitted WhatsAnalyze PDFs in real proceedings.",
    case1Title: "Harassment and threats",
    case1Text:
      "Document repeated messages and calls for a restraining order or criminal complaint.",
    case2Title: "Divorce and custody",
    case2Text:
      "Present agreements, incidents, and conversations in family court — in context.",
    case3Title: "Genuine relationship",
    case3Text:
      "Show that a marriage is lived day by day, not just on paper — for visa and immigration cases.",
    case4Title: "Work and contract disputes",
    case4Text:
      "Verbal agreements often live in chats. Turn them into a document you can hand over.",
    caseLinkText: "Learn more",
    privacyEyebrow: "Privacy",
    privacyTitle: "Too sensitive for the cloud. So we don't use one.",
    privacyText:
      "Evidence is the most private data you own. WhatsAnalyze runs entirely in your browser: no upload, no account, no server that could leak your chat. The code is open source.",
    stepsTitle: "Three steps to your document.",
    step1Title: "Export your chat",
    step1Text:
      "In WhatsApp, open the chat and choose “Export chat”. “Without media” is fine.",
    step2Title: "Drop the file",
    step2Text:
      "Drop the .txt or .zip export into the box on this page. It stays on your device.",
    step3Title: "Download the PDF",
    step3Text:
      "Preview the document for free and download the complete chat as a PDF.",
    stepsGuideLink: "Step-by-step export guide",
    quotesTitle: "Already used in real cases.",
    quote1Text:
      "I used the PDF as evidence in a harassment case. The clear timeline of messages and calls made it easy for my lawyer to work with.",
    quote1Attribution: "WhatsAnalyze user, harassment case",
    quote2Text:
      "We had to show that our marriage is real — daily messages over years. The export said more than any certificate.",
    quote2Attribution: "WhatsAnalyze user, visa interview",
    faqTitle: "Questions, answered.",
    faq1Q: "Will a court accept this PDF?",
    faq1A:
      "Users have successfully submitted WhatsAnalyze exports in harassment, family, and visa proceedings. Requirements differ by court and country, so always confirm with your lawyer. The export preserves what courts typically ask for: who wrote what, and when.",
    faq2Q: "Aren't screenshots enough?",
    faq2A:
      "Screenshots are hard to read, easy to take out of context, and tedious to put in order. A single chronological document with senders and timestamps is far easier for lawyers and judges to review.",
    faq3Q: "Is my chat uploaded anywhere?",
    faq3A:
      "No. The analysis and the PDF are generated locally in your browser. Your messages never touch our servers — the project is open source, so anyone can verify this.",
    faq4Q: "Can I export a group chat?",
    faq4A:
      "Yes. Every participant is identified separately and all messages are laid out in exact chronological order.",
    faq5Q: "How do I print WhatsApp messages for court?",
    faq5A:
      "Export the chat from WhatsApp, open the file here and print the PDF, or save it and send it to your lawyer. Every line is numbered, so you can point to a single message. Ask your lawyer what the court wants to receive.",
    faqCostQ: "What does it cost?",
    faqCostA:
      "Analyzing your chat and previewing the PDF is free. Downloading the complete document is a one-time purchase of {price} — no subscription, no account.",
    ctaTitle: "Put it in black and white.",
    ctaButton: "Analyze your chat now",
    ctaNote: "Free preview · 100% private",
    disclaimer:
      "WhatsAnalyze is an analysis and formatting tool, not a law firm. Nothing on this page is legal advice, and admissibility varies by jurisdiction — always confirm requirements with your lawyer or court.",
  },
  brandonAlt: {
    exampleBadge: "Example report · Anna & Ben are fictional",
    exampleQuestion: "Who puts more effort into this chat?",
    exampleAnswer:
      "Mostly Anna. She starts about two thirds of your conversations and asks most of the follow-up questions. Ben replies warmly and quickly, though, and plans most of your meetups, so the effort is real on both sides, just in different ways.",
    exampleVibe: "Plans & inside jokes",
    exampleSummary:
      "Anna and Ben keep each other up to date all day, mixing weekend plans with running jokes. The tone is warm and teasing, with quick make-ups after small disagreements.",
    navLabel: "What Brandon Thinks alternative",
    seoTitle: "Is What Brandon Thinks Safe? Reviews, Price, Free Alternative",
    seoDescription:
      "A French company runs it. Your chat goes to its servers and is deleted within 7 days of your last report. Reviews, price and WhatsAnalyze, a free alternative.",
    heroTitle:
      "What Brandon Thinks reads your chat on its servers. Ours can read it on your phone, for free.",
    heroSubtitle:
      "A free alternative: AI reads your WhatsApp chat for the vibe, each person's role and who puts in the effort, without paying per report.",
    heroCta: "Try the free AI analysis",
    heroNote: "Free on-device AI · Cloud AI only gets anonymized excerpts",
    compareEyebrow: "Side by side",
    compareTitle: "WhatsAnalyze vs. What Brandon Thinks",
    compareText:
      "Both read an exported chat and tell you what it says about the relationship. They differ in what it costs and where your chat goes.",
    row1Label: "Price",
    row1Us:
      "Free statistics and free on-device AI. Pro for the deeper cloud AI: {price}/month",
    row1Them:
      "The start of your first report is free; full reports are priced at checkout, by country. Subscription: €26.99/month",
    row2Label: "Where the AI runs",
    row2Us:
      "In your browser, on your device (free), or anonymized in the cloud if you choose",
    row2Them: "In the cloud: Anthropic, Google Gemini or OpenRouter",
    row3Label: "Chat upload",
    row3Us: "Not needed: on-device mode reads the file locally",
    row3Them: "Required: your export or a screen recording goes to its servers",
    row4Label: "Stored chats",
    row4Us: "None. We never store your chat",
    row4Them: "Deleted within 7 days of your latest report",
    row5Label: "Account",
    row5Us: "Not needed",
    row5Them: "Email sign-in with a 6-digit code",
    row6Label: "Anonymized before the AI",
    row6Us:
      "Yes: the names of everyone in the chat, numbers, emails and links are replaced on your device",
    row6Them: "Not stated in its privacy policy",
    sourceLead: "From What Brandon Thinks' own pages, read on {date}:",
    safeEyebrow: "Safety",
    safeTitle: "Is What Brandon Thinks safe?",
    safeText:
      "It is run by a registered French company, publishes a privacy policy, takes payments through Stripe and deletes uploaded chats within 7 days of your latest report. The difference is where your chat goes. This is what each service says about itself.",
    safeThemTitle: "What Brandon Thinks",
    safeThem1:
      "Your chat is uploaded to its servers (Supabase and Vercel) and encrypted on the way there and while it is stored.",
    safeThem2:
      "Uploaded chats are deleted within 7 days of your latest report, and each new paid report restarts that period. Reports are kept until you delete them.",
    safeThem3:
      "Reports are written with Anthropic, Google Gemini or OpenRouter. It says neither it nor these providers train AI on your chat.",
    safeThem4:
      "Its privacy policy doesn't say that names or phone numbers are removed before the AI reads the chat.",
    safeThem5:
      "It shares limited data with advertising platforms, such as a hashed email address and your purchases, to measure its ads.",
    safeThem6: "It is run by L4Forge SAS in France, so the GDPR applies.",
    safeUsTitle: "WhatsAnalyze",
    safeUs1:
      "Your chat is read in your browser. The statistics and the on-device AI send nothing anywhere.",
    safeUs2:
      "For the cloud AI, your browser first turns the names of everyone in the chat into “Person A” and “Person B” and removes phone numbers, emails, links and IBANs. You can see exactly what is sent before you start.",
    safeUs3:
      "We don't store your chat, and our AI provider (Anthropic or OpenAI) doesn't train on it.",
    safeUs4:
      "A chat you save stays in your browser, not on our servers. Forget it with one tap.",
    priceEyebrow: "Price",
    priceTitle: "Price, free version and promo codes",
    priceCard1Title: "What it costs",
    priceCard1Text:
      "A What Brandon Thinks report is a one-time payment with no single price: it depends on your country and your chat, and you see it on the payment page. The Ultimate Report costs €44.99. The Brandon Subscription costs €26.99 a month for four reports, a monthly Ultimate Report and texting Brandon. WhatsAnalyze: statistics and the on-device AI are free, Pro is {price} a month.",
    priceCard2Title: "Free version",
    priceCard2Text:
      "Your first What Brandon Thinks report starts free, with no card: you read the beginning, usually a fifth to a quarter of it, and pay to read the rest. WhatsAnalyze's statistics and on-device AI are free in full, and the cloud AI gives you a free preview.",
    priceCard3Title: "Promo and discount codes",
    priceCard3Text:
      "We found no promo or discount codes on What Brandon Thinks' own site. It gives you a free report for every friend you refer who unlocks theirs, and some offers come with a one-use code for a free report. We can't vouch for codes listed on other sites. WhatsAnalyze needs no code.",
    coachEyebrow: "Ask Brandon",
    coachTitle: "Ask Brandon vs. the WhatsAnalyze AI coach",
    coachText: "Both let you keep talking about your chat after the report.",
    coachThemTitle: "Brandon on WhatsApp",
    coachThem1: "You text Brandon directly on WhatsApp, about anything.",
    coachThem2:
      "It is part of the Brandon Subscription (€26.99 a month), with 30 messages a day included.",
    coachThem3:
      "It has been rolling out since November 2026, to a few people at a time, so it may not be open to you yet.",
    coachUsTitle: "WhatsAnalyze AI coach",
    coachUs1:
      "Right under your AI reading: ask anything about the chat, or paste a message you're about to send and get a calmer, clearer version.",
    coachUs2:
      "A few cloud replies a day are free and Pro gives you more. On your device, it's free.",
    coachUs3: "Anonymized like the reading before the cloud AI sees anything.",
    privacyEyebrow: "Privacy at WhatsAnalyze",
    privacyTitle: "Your chat holds someone else's messages too",
    privacyText:
      "An exported chat contains the other person's words, not just yours. The safest place to analyze it is a place it never leaves.",
    pillar1Title: "Runs on your device",
    pillar1Text:
      "The free AI model downloads once and runs in your browser. Your chat is read in memory and nothing is uploaded.",
    pillar2Title: "Anonymized for the cloud",
    pillar2Text:
      'If you pick the cloud AI, the names of everyone in the chat become "Person A" and "Person B" and phone numbers, emails and links are removed first. Names are restored only on your device.',
    pillar3Title: "Kept on your device only",
    pillar3Text:
      "Your chat is saved in your browser so you can come back to it, never on our servers, and we don't train models on it. Forget it with one tap whenever you like.",
    faqTitle: "Questions about switching",
    faq1Q: "Is there a free version of What Brandon Thinks?",
    faq1A:
      "What Brandon Thinks lets you read the start of your first report for free, usually a fifth to a quarter of it, and charges for the rest. WhatsAnalyze's statistics and its on-device AI analysis are completely free, with no account and no limit on how many chats you analyze.",
    faq2Q: "Is What Brandon Thinks safe?",
    faq2A:
      "It is run by L4Forge SAS, a French company. It says it encrypts chats on the way and while stored, deletes uploaded chats within 7 days of your latest report and doesn't use them to train AI. Your chat does go to its servers, though. If you'd rather not upload a chat at all, WhatsAnalyze's on-device AI reads it inside your browser and sends nothing anywhere.",
    faq3Q: "Is WhatsAnalyze really free?",
    faq3A:
      "Yes. Chat statistics and the on-device AI are free. Pro ({price}/month) adds the deeper cloud AI analysis and unlimited PDF exports — you only need it if you want those.",
    faq4Q: "Which chats can I analyze?",
    faq4A:
      "Any WhatsApp chat you export, from iPhone or Android, one-on-one or group, in any language. Export it without media and drop the .zip or .txt file into the analyzer.",
    faq5Q: "What do reviews of What Brandon Thinks say?",
    faq5A:
      "Its own site shows screenshots sent in by users. On the pages we read there, we found no star rating and no link to an independent review site. Before you pay, look for reviews elsewhere too, and read the free start of your report.",
    ctaTitle: "Analyze your chat privately, for free",
    ctaButton: "Start the AI analysis",
    ctaNote: "No account · No upload in on-device mode",
    disclaimer:
      "What Brandon Thinks is a trademark of its respective owner. WhatsAnalyze is not affiliated with or endorsed by it. AI analyses are for reflection, not professional advice.",
  },
  brandonPromo: {
    navLabel: "What Brandon Thinks promo code",
    seoTitle:
      "What Brandon Thinks Promo Code {year}: What Actually Works – WhatsAnalyze",
    seoDescription:
      "Looking for a What Brandon Thinks promo code? We found no working public code. Here's what does save money: a free AI chat analysis, and Pro for {intro} in the first month instead of {price}.",
    heroTitle:
      "Looking for a What Brandon Thinks promo code? Here's a better deal.",
    heroSubtitle:
      "We couldn't find a public What Brandon Thinks code that works, and the ones on coupon sites aren't verified. WhatsAnalyze reads your chat with AI for free, and Pro costs just {intro} for the first month.",
    heroCta: "Or try the free AI analysis first",
    heroNote:
      "No code needed · No account · In free mode your chat never leaves your device",
    dealLabel: "No code needed",
    dealTitle: "First month of WhatsAnalyze Pro",
    dealOff: "−{percent}%",
    dealTerms:
      "Then {price}/month, cancel anytime. Applied automatically at checkout.",
    dealButton: "Get Pro for {intro}",
    dealPdf:
      "Just want the PDF? The full chat PDF is {pdf} instead of {pdfList}, once.",
    optionsEyebrow: "Your options",
    optionsTitle: "Ways to pay less, or nothing at all",
    optionsText:
      "No secret code required. These are the ways we could confirm, cheapest first.",
    option1Title: "Free AI analysis on WhatsAnalyze",
    option1Text:
      "The vibe of your chat, who puts in the effort, your recurring topics. It runs in your browser: free, no account, no limit on chats.",
    option2Title: "Pro for {intro} the first month",
    option2Text:
      "The deeper cloud AI analysis and unlimited PDF exports, {percent}% off your first month. Nothing to copy or enter.",
    option2Link: "See Pro",
    option1Link: "Try it free",
    option3Title: "What Brandon Thinks' free preview",
    option3Text:
      "Its site shows part of your report before you pay. You don't need a code for that.",
    option4Title: "What Brandon Thinks' referral program",
    option4Text:
      "According to its FAQ, you get a free report for each friend who unlocks theirs.",
    uploadTitle: "Start with the free analysis",
    faqTitle: "Promo code questions",
    faq1Q: "Is there a What Brandon Thinks promo code?",
    faq1A:
      "We didn't find a public code that works. We found none on its own site, and the codes listed on coupon sites aren't verified. The ways to pay less that we could confirm are its free preview and its referral program, or a free alternative like WhatsAnalyze.",
    faq2Q: "Do I need a code for the WhatsAnalyze discount?",
    faq2A:
      "No. Pro's first month is {intro} instead of {price}, and checkout applies it automatically. There's nothing to copy or enter.",
    faq3Q: "What happens after the first month?",
    faq3A:
      "Pro renews at {price}/month. You can cancel anytime before it renews.",
    faq4Q: "Is WhatsAnalyze free without Pro?",
    faq4A:
      "Yes. Chat statistics and the on-device AI analysis are free, with no account and no limit on how many chats you analyze. Pro adds the deeper cloud AI and unlimited PDF exports.",
    compareLink: "Compare WhatsAnalyze and What Brandon Thinks side by side",
    ctaTitle: "Skip the code hunt: Pro for {intro}",
    ctaNote: "No code needed · Cancel anytime",
  },
  relationshipProof: {
    seoTitle:
      "Prove Your Relationship with WhatsApp Chats – Visa & Immigration Evidence",
    seoDescription:
      "Turn years of WhatsApp messages into one clear PDF — timestamps, statistics, and daily conversations that show a genuine relationship. 100% private.",
    heroEyebrow: "Relationship evidence",
    heroTitle:
      '<span class="landing-hero__title-line">Years of “good morning 😘”.</span><span class="landing-hero__title-line">One document.</span>',
    heroSubtitle:
      "Your chat history as clear evidence for a visa or immigration interview.",
    heroCta: "Create your PDF",
    heroNote: "Free preview · No account · No server upload",
    uploadTitle: "Drop your export. Download your evidence.",
    lawyersTitle: "For immigration lawyers",
    lawyersText:
      "This is the same document as our court evidence PDF: numbered lines, exact timestamps, a SHA-256 fingerprint and an exhibit index, so a filing can point to a single message.",
    lawyersLink: "See the court evidence PDF",
    statsEyebrow: "The full picture",
    statsTitle: "Consistency you can't fake.",
    statsText:
      "Officers look for regular, natural contact over a long period. Your chat statistics show exactly that — at a glance.",
    stat1Title: "Messages over time",
    stat1Text:
      "A month-by-month count of your messages shows contact year after year.",
    stat2Title: "First to last message",
    stat2Text:
      "The document shows when your conversation started — and that it never stopped.",
    stat3Title: "Both sides talking",
    stat3Text:
      "Message counts per person show a real dialogue, not a one-way street.",
    stat4Title: "Everyday life, documented",
    stat4Text:
      "The full transcript shows what no certificate can: daily routines, plans, and care.",
    casesEyebrow: "Use cases",
    casesTitle: "Made for moments that decide your future.",
    casesText:
      "A chat history adds what certificates and photos can't show: a relationship lived in daily communication.",
    case1Title: "Fiancé and spouse visas",
    case1Text:
      "Show ongoing communication before and after visits — a core requirement in partner visa cases.",
    case2Title: "Family reunification",
    case2Text:
      "Demonstrate that your relationship is lived daily, across borders and time zones.",
    case3Title: "Residence and citizenship",
    case3Text:
      "Show communication across the entire duration of your marriage at interviews and renewals.",
    case4Title: "More than a certificate",
    case4Text:
      "Already married? Show the daily conversations behind the paperwork — to authorities or in court.",
    caseLinkText: "Chats as court evidence",
    privacyEyebrow: "Privacy",
    privacyTitle: "Your messages are nobody's business. Including ours.",
    privacyText:
      "WhatsAnalyze runs entirely in your browser: no upload, no account, no server. You decide what goes into the PDF and who gets to see it. The code is open source.",
    stepsTitle: "Three steps to your evidence.",
    step1Title: "Export your chat",
    step1Text:
      "In WhatsApp, open the chat and choose “Export chat”. “Without media” is fine.",
    step2Title: "Drop the file",
    step2Text:
      "Drop the .txt or .zip export into the box on this page. It stays on your device.",
    step3Title: "Download the PDF",
    step3Text:
      "Preview the document for free and download the complete chat as a PDF.",
    stepsGuideLink: "Step-by-step export guide",
    faqTitle: "Questions, answered.",
    faq1Q: "Is a chat export enough for a visa application?",
    faq1A:
      "No single document is. Authorities want a package: certificates, photos, travel records — and proof of ongoing communication. A clean chat PDF is one of the strongest ways to show the latter.",
    faq2Q: "What do officers actually look for?",
    faq2A:
      "Consistency and authenticity: regular messages over the whole period you claim, natural everyday conversations, and communication around visits and milestones.",
    faq3Q: "Our chat isn't in the official language. Do we need a translation?",
    faq3A:
      "Many authorities require certified translations of selected passages. A chronological PDF gives your translator — and the officer — a clean, referenceable source.",
    faq4Q: "Is our chat uploaded anywhere?",
    faq4A:
      "No. Everything runs locally in your browser — your messages never leave your device. The project is open source.",
    faq5Q: "How do I print WhatsApp messages for a visa application?",
    faq5A:
      "Export the chat, open the file here and print the PDF. Every message has its sender, date and time. Many authorities want a selection rather than the whole chat, so check what yours asks for.",
    faqCostQ: "What does it cost?",
    faqCostA:
      "Analyzing your chat and previewing the PDF is free. Downloading the complete document is a one-time purchase of {price} — no subscription, no account.",
    ctaTitle: "Show them it's real.",
    ctaButton: "Analyze your chat now",
    ctaNote: "Free preview · 100% private",
    disclaimer:
      "WhatsAnalyze is not an immigration adviser or law firm. Requirements vary by country and case — always confirm them with your lawyer or the relevant authority.",
  },
  // Wrapped's pointers to the AI analyzer.
  wrappedVideo: {
    // The video on /wrapped/. The voice is English, the captions are in the file.
    label:
      "The Family Group Chat Awards: Ben hosts, and Grandma wins with their WhatsApp Wrapped",
    note: "AI-generated video. Grandma and Ben are not real, and their chat is made up.",
  },
  wrappedAiTeaser: {
    // The line under the features on /wrapped/ (pages/wrapped/index.vue).
    landingLead:
      "Want more than numbers? The AI reads the same chat and tells you who puts in more effort, the vibe and what keeps coming up.",
    landingLink: "AI WhatsApp chat analyzer",
  },
  wrapped: {
    heroTitle: "WhatsApp Wrapped {currentYear}",
    heroSubtitle:
      "Your WhatsApp year, wrapped up in stunning insights! Discover your top chat buddies, most active times, and fun facts about your conversations.",
    analyzeSafely:
      "Analyze your chats safely: All processing happens locally in your browser—your data never leaves your device.",
    ctaButton: "Get Started",
    featuresTitle: "What’s in Your WhatsApp Wrapped?",
    featuresList: {
      topChatters: "📊 Top Chatters: See who you talked to the most this year.",
      peakTimes: "⏰ Peak Times: Discover when you're most active.",
      mostUsedEmojis:
        "😂 Most Used Emojis: Find out which emojis you just can't stop using.",
      messageInsights:
        "💬 Message Insights: View message counts, word counts, and patterns over time.",
      groupChats:
        "👥 Group Chats: Dive into group dynamics and uncover who's most vocal.",
    },
    ctaSectionTitle: "Discover Your WhatsApp Story",
    ctaSectionText:
      "Curious about who you’ve messaged the most this year or what your top emoji is? Uncover fun facts, hidden patterns, and engaging insights about your WhatsApp chats with just a click.",
    funFactsTitle: "Fun Facts About WhatsApp Chats",
    funFactsIntro:
      "Did you know that the average person sends over 42 messages a day on WhatsApp? Or that emojis make up over 20% of all messages?",
    funFactsList: {
      longestChat:
        "🎉 Longest group chat conversation lasted over 36 hours nonstop!",
      topEmoji:
        "😂 Most used emoji of {currentYear}? The laughing face with tears of joy!",
      busiestDay: "📅 The busiest WhatsApp day of the year: New Year's Eve.",
    },
    howToExportTitle: "How to Export Your WhatsApp Chat",
    howToExport: {
      iPhoneTitle: "On iPhone:",
      iPhoneStep1:
        "Open WhatsApp and go to the chat or group chat you want to export.",
      iPhoneStep2:
        "Tap the chat name at the top, scroll down, and select Export Chat.",
      iPhoneStep3: "Choose Without Media and save the file locally.",
      androidTitle: "On Android:",
      androidStep1:
        "Open WhatsApp and go to the chat or group chat you want to export.",
      androidStep2:
        "Tap the three dots at the top-right corner, then More > Export Chat.",
      androidStep3: "Choose Without Media and save the file to your device.",
    },
    testimonial1:
      "WhatsApp Wrapped gave me a whole new perspective on my conversations. I was surprised to see my most active times and who I talked to the most. It's fun and insightful!",
    testimonial2:
      "I loved the emoji stats! It’s a fun way to reflect on my chats and see how my relationships evolved over the year.",
  },
  titleGoogle: "WhatsAnalyze - The WhatsApp Chat Analyzer",
  metaDescription:
    "Most Popular WhatsApp Analyzer ✓ Now offering Group chats ✓ Reveal your friends character ✓ Free statistics and PDF chat export. Get Started now!",
  metaDescriptionWhatsExport:
    "Most popular WhatsApp analyzer ✓ Now with PDF chat export ✓ Reveal your friends character ✓ Free statistics. Get Started now!",
  metaDescriptionSignal:
    "Switch from WhatsApp to Signal ✓ Transfer your Group Chats ✓ Create Backups ✓ Free statistics and PDF chat export. Get Started now!",
  writeUs: "Write Us!",
  cardText:
    "Do you have feedback for us? Did something not work? Do you have suggestions for improvement? Let us know!",
  messageReceived: "We received your message!",
  name: "Name is required",
  email: "E-mail must be valid",
  rating: "Rating is required",
  backupWhatsApp: "Backup your WhatsApp Data",
  exportAsPDF: "Save your chat as PDF",
  convertToPDF: "Convert your exported WhatsApp data to PDF",
  ctaBullets: "✓ Group Chats ✓ Create your PDF Chat ✓ Privacy First",
  getFreePDFPreview: "Get your Free PDF preview",
  generateYourChatPDF: "Generate your chat PDF",
  getChatBeautiful:
    "Get your chat as a beautiful PDF with Revealing insight and interesting facts. Most Used Smileys, Share of speech, and much more ...",
  analyzeMyChat: "Analyze my chat",
  analyzeYourOwnWhatsapp: "Analyze your own WhatsApp data",
  analyzeInSeconds: "Analyze your WhatsApp Chat",
  revealInsights:
    "<strong>Instant Insights:</strong> Discover <b>who’s texting</b>  the <b>most</b>  messages, see peak activity times, and <b>uncover hidden patterns</b> in <b>your friends conversation</b> history.",
  infoSec:
    '<b>No</b> chat <b>data</b> is sent to any server. Everything runs <b>locally</b> in your browser for guaranteed privacy. <a href="#faq-privacy" class="black--text" >  Read more about privacy.</a>',
  openSource:
    "<strong>Open Source:</strong> This project is <b>open-source</b>, and all code is <b>public</b> on <b>GitHub</b>. Check it out for yourself.",
  interestedAbout:
    "Interested about your own chat data? Take deep dive in your data!",
  analyzeYourChat: "Get started",
  analyzeYourChatTitle: "Chat Example - Now also Supporting group chats",
  analyzeYourChatLong:
    "Analyze your chat, reveal unknown facts and surprise your friends with insights into year long conversation.",
  donateWithPaypal: "Donate with PayPal",
  didWeMake: "Your image is being created",
  imageReady: "Your image is ready",
  saveImage: "Save image",
  imageFailed: "The image could not be created. Please try again.",
  preparingAnalysis: "Preparing your analysis…",
  buyUsCoffee:
    "WhatsAnalyze is free to use. If it helped you, a donation keeps it running.",
  getResults:
    "You will get all results as an image exactly as presented on your device. Generating may take a while.",
  headerTextFeaturesTable: "Features & Solutions  of PDF export tools",
  goToPDF: "Go to PDF download",
  downloadPDF: "Download your Chat as PDF",
  pdfMediaIncluded: "{found} of {total} media files included",
  pdfMediaMissing:
    "Missing from your export: {missing} of the files this chat refers to. The PDF can list them but not show them. To include them, export the chat again in WhatsApp with “Include media”.",
  // The PDF can't draw this chat's letters yet (utils/pdf/scriptGap.js).
  pdfScript: {
    title: "The PDF can't print this chat's language yet",
    languages: "Not in the PDF font yet: {languages}",
    body: "The preview uses your device's fonts, so it looks right. The PDF uses its own font, which has no letters for this language yet, so your messages would come out blank. That's why we don't offer the PDF for this chat for now.",
    imageHint: "Saving your results as an image works: use “{button}” above.",
    toolNote:
      "The preview below looks right, but the PDF would print your messages blank, so the download isn't offered for this chat yet.",
    names:
      "The PDF font lacks some letters in these names, so the PDF prints: {names}",
  },
  pdfStyleCourtHint:
    "Sober black-and-white transcript with integrity hash, exhibit index and signature page — made for courts and authorities.",
  pdfStyleCourtFeature1: "Numbered lines with exact timestamps",
  pdfStyleCourtFeature2:
    "SHA-256 fingerprint of your export file on the cover page",
  pdfStyleCourtFeature3:
    "Exhibit index listing every attachment with its own hash",
  pdfStyleCourtFeature4: "Binding margin, “Page X of Y” and a signature block",
  fullChat: "Your Full Chat",
  tabItemiOS1:
    "<span>On iPhone <b>open</b> WhatsApp and the <b>chat</b> or <b>group chat</b> you would like to export > at the top <b>tap on</b> the <b>name</b> of the chat.</span>",
  tabItemiOS2: "<span>In chat info, scroll all the way to the bottom.</span>",
  tabItemiOS3: "<span>Tap on <b>Export Chat</b>.</span>",
  tabItemiOS4: "<span>Choose <b >Without Media</b>.</span>",
  tabItemiOS5:
    "<span>Tap on <b>Save to Files</b> to save it on your iPhone.</span>",
  tabItemiOS6:
    "<span>Finally select <b >On my iPhone</b> and <b >save</b> to save it locally.</span>",
  tabItemiOS7:
    "<span>At last you can select your exported .zip to be analyzed.</span>",
  tabItemAndroid1:
    "<span>On your Android phone open this Website in <b>Chrome</b> and tap on the button <b>add to Homescreen</b> and press install</span>",
  tabItemAndroid2:
    "<span>Open <b>WhatsApp</b> and tap on the chat you would like to export > tap on the <b>three-dots</b> at the top right corner.</span>",
  tabItemAndroid3: "<span>In the new menu tap on <b>More</b>.</span>",
  tabItemAndroid4: "<span>Tap on <b>Export chat</b>.</span>",
  tabItemAndroid5:
    "<span>Choose Without Media or <b>Include Media</b> if you want to include your images and other files in the export.</span>",
  tabItemAndroid6:
    "<span>Now in the sharing view tap on <b>WhatsAnalyze</b> or alternatively if you skipped step 1 send it to your self via <b>E-Mail</b> or save it to <b>Google Drive</b>.</span>",
  selectFile: "Select file via box above",
  messages: "Messages",
  totalWords: "Total words:",
  mostUsedEmojie: "Most used emojis:",
  longestMessage: "Longest message:",
  uniqueWords: "Wordstock (unique words used):",
  avgWords: "Average words per message:",
  firstMessage: "first Message",
  lastMessage: "Last Message",
  youChatted: "You chatted for",
  days: "days",
  messagesTotal: "Messages in total",
  faqWhatsapp: "FAQs about WhatsApp chats",
  privacyFAQTitle: "Is My Chat Data Really Private?",
  privacyFAQContent:
    "Yes. The statistics are worked out in your browser, and your chat is saved on this device only, so you can come back to it. It is never stored on our servers. Only two things ever leave your device, and only when you choose them: the cloud AI receives an anonymized excerpt (names of everyone in the chat replaced, phone numbers, emails and links removed), and a share link stores an encrypted copy of the results, never the chat itself. You can forget saved chats at any time, and inspect the open-source code on GitHub.",
  howToExport: "How to export your WhatsApp chat",
  howToExportLong:
    "          Everyone can easily export his WhatsApp chat or group chat. Open\n          WhatsApp on the device you are currently logged in with > Tap on the\n          chat > Go to the chats settings > Scroll down and tap on Export chat >\n          Choose to export with or without media.",
  howToGroup: "How to export your WhatsApp group chat",
  howToExportOn: "How to export your chat on",
  howToGroupLong:
    'Exporting your WhatsApp group chat works like a normal chat. Open up\n          WhatsApp with the device that you are logged in with. Go to the chat\n          and tap on "More" and then Export chat. You can now choose to export\n          the chat with or without Media.',
  howToArchiveiOS: "How to Archive all WhatsApp chats on iOS",
  howToArchiveiOSLong:
    'On iOS you can Archive your WhatsApp chats by opening WhatsApp then\n          tap on "Settings" in the Navigation bar. Tap on chats and then Archive\n          All Chats.',
  howToArchiveAndroid: "How to Archive all WhatsApp chats on Android",
  howToArchiveAndroidLong:
    'On Android open WhatsApp then tap on the three-dot icon at the top\n          right corner. Tap on "Settings" and then "Chats". On the new View tap\n          "Chat history" and "Archive all chats".',
  howToBackupiOS: "How to Backup WhatsApp chat on iOS including iOS 14",
  howToBackupiOSLong:
    'By backing up your WhatsApp chat on your iPhone you can load your\n          account to a new device easily. Open WhatsApp, tap on "Settings" at\n          the bottom-right corner. Then tap on "Chats" and "Chat Backup" next\n          press "Back Up Now"',
  howToBackupAndroid: "How to Backup WhatsApp chat on Android",
  howToBackupAndroidLong:
    'To Backup WhatsApp chat on your Android device, tap on the three-dots\n          at the top-right of your screen. Tap on "Settings and then on "Chats".\n          Next press on "Chat backup" and on the next screen "Back Up" Button',
  howToTransferSignal: "How to transfer WhatsApp Group Chats to Signal\n",
  howToTransferSignalLong:
    "Create a group in Signal with your WhatsApp contacts, now click on the\n          group or on the three-dots at the top right. In the Settings view tap\n          on group link copy the link. Finally go to WhatsApp and paste the link\n          in the chat box of the group you want to migrate.",
  howToTransferTelegram: "How to transfer WhatsApp to Telegram",
  howToTransferTelegramLong:
    "Open the chat you want to transfer in WhatsApp and tap on the three-dots at the top right corner. Select Export Chat and in the Share menu select Telegram. You can choose to export with or without media. You can repeat this step for all chats you would like to transfer.",
  howToTransferToIphone: "How to transfer WhatsApp from Android to Iphone",
  howToTransferToIphoneLong:
    "There is currently no easy way to transfer your chats between the operating systems, the easiest is to archive your chats you would like to keep as PDF and start new.",
  fileWrong:
    "<strong>Wrong file format!</strong> <br />\n          Please upload the <strong>.txt</strong> or<strong>.zip</strong> file\n          you get when exporting your chat!",
  shareTargetMissing:
    "<strong>The shared chat didn't arrive.</strong> <br />Share it from WhatsApp once more, or upload the exported <strong>.txt</strong> or <strong>.zip</strong> file here.",
  fileDrop: "Drop file now!",
  fileDone: "<strong>Done!</strong> Look at your analysis below.",
  fileSuccess: "<strong>Drag</strong> or <strong>select</strong>",
  fileSelect: '<strong style="text-decoration: underline">Select </strong>',
  fileAnother: "another file to analyze it.",
  fileZip: "your WhatsApp .zip or .txt file into this box.",
  fileProcessing: "<strong>Processing</strong> your file...",
  love: "Made with ❤️ by four friends.",
  pageNameSignal: "How to switch to Signal from WhatsApp",
  pageNameExport: "How to export your WhatsApp Chat",
  pageNameCourt: "WhatsApp chats as court evidence",
  pageNameRelationship: "Prove your relationship with chats",
  addToHomescreen: "add to Homescreen",
  people: "People",
  changeView: "Change Point of View",
  groupChat:
    "Select the number of participants to show individual.All others are grouped together.",
  groupInfo:
    'If you select "2", only the two people with the most messages are shown\n        individually. Others are grouped as "Others"',
  infoPriv:
    'This project is <b>open-source</b> and all code is <b>public</b> on\n      <b>github</b>. <a\n        class="black--text"\n        target="_blank"\n        href="https://github.com/SpiritFour/whatsanalyze"\n      >\n        Check it yourself.\n      </a>',
  examplePDF: "Example PDF from a chat export:",
  exampleDataLabel: "Example data",
  haveALook:
    "Have a look at this graph of our conversation, generated by whatsanalyze.com.",
  testimonialHeadline:
    "Analyze your chats and\n      <strong> get first hand data insights</strong>",
  jennifer:
    "Visualizing my friends chat revealed a lot about our relationship. I always though that I was the one sending more messages. Really nice to see all those fun facts about our history. Keep it going and add more beautiful visuals.",
  lara: "Amazing to see a whole WhatsApp history at a glance. I have chats going back multiple years seeing how the relationship is mirrored in the chat is amazing. I love that my files are not uploaded and that it runs directly in my browser.",
  says: "says",
  about: "About us",
  impressumLanguageNote:
    "The imprint, the terms for purchases and subscriptions, the withdrawal information and the privacy policy are the legally binding German originals. English translations of the purchase terms and the withdrawal information follow the German text. The other terms of service are in English.",
  withdrawal: {
    button: "Withdraw from contract here",
    title: "Withdraw from your contract",
    metaDescription:
      "Bought Pro, Ultra or a PDF and changed your mind? Withdraw from the contract online within 14 days. You get a receipt by email.",
    intro:
      "You have 14 days from the purchase to withdraw, without giving a reason. Fill in the form and confirm it. You get a receipt by email right away.",
    nameLabel: "Your name",
    emailLabel: "Email address for the receipt",
    emailHint: "Best the one you paid with, so we find your purchase.",
    purchaseLabel: "What did you buy?",
    pdf: "PDF export",
    pdfNote:
      "If you agreed before paying that the PDF is provided right away, the right of withdrawal ended with that. You can still send the form: we check every case.",
    referenceLabel: "Subscription ID or date of purchase (optional)",
    referenceHint:
      "The ID starts with “sub_” and is in your confirmation email.",
    next: "Continue",
    reviewTitle: "Check and confirm",
    change: "Change something",
    confirm: "Confirm withdrawal",
    sending: "Sending…",
    doneTitle: "We received your withdrawal",
    doneText: "Received on {time}. We're sending a receipt to {email}.",
    doneNext:
      "We'll check your purchase and get back to you by email. If money is due back to you, you get it within 14 days, the way you paid.",
    error:
      "That didn't work. Try again, or send your withdrawal by email to {email}. That counts just the same.",
    cancelNote:
      "Only want to stop the next payment? Then cancel your subscription. You keep access until the end of the period you paid for.",
    infoLink: "Read the withdrawal information",
  },
  cancellation: {
    button: "Cancel contracts here",
    title: "Cancel your contract",
    metaDescription:
      "Cancel WhatsAnalyze Pro or Ultra online, without logging in. You get a confirmation by email right away.",
    contractLabel: "Which contract do you want to cancel?",
    referenceLabel: "Subscription ID (optional)",
    emailLabel: "Email address",
    emailHint: "Best the one you paid with. The confirmation goes there, too.",
    kindLabel: "Type of cancellation",
    ordinary: "Ordinary cancellation",
    goodCause: "Extraordinary cancellation for good cause",
    reasonLabel: "Reason for the cancellation",
    endLabel: "When should the contract end?",
    earliest: "As soon as possible",
    onDate: "On a certain date",
    dateLabel: "Date",
    confirm: "cancel now",
    doneTitle: "We received your cancellation",
    doneText:
      "Received on {time}. We're sending an email to {email}. Please read it: it says when your contract ends, or what we still need from you.",
    save: "Save cancellation",
    error:
      "That didn't work. Try again, or send your cancellation by email to {email}. That counts just the same.",
    // /cancel-confirm, behind the link in the mail.
    confirmPage: {
      title: "Is this cancellation yours?",
      text: "Please confirm that the cancellation came from you. Only then do we end your subscription, with the period you've paid for. Without your confirmation it continues unchanged.",
      button: "Yes, I cancelled",
      doneTitle: "Done, thank you",
      expired:
        "This link no longer works or is incomplete. You can send the form again: with your subscription ID you don't need a link, without it you get a new one. Or just reply to our email.",
      error:
        "That didn't work, so nothing has been ended yet. Try again, or just reply to our email.",
    },
  },
  checkoutConsent: {
    missing: "Please tick this box to continue.",
    withdrawalInfo: "Withdrawal information",
    terms: "Purchase terms",
  },
  aboutPoints:
    "We are a group of <b>university friends</b>. We recently all left WhatsApp and wanted to analyze how our chats had evolved over the years. <br /> <br /> As <b>Computer Science students</b> we are paranoid and think we can do everything better, so we naturally wanted to build a solution ourselves, where <b>no personal data</b> is shared or made public.",
  exampleGraphSubtitle1:
    "John and Jane probably write the most in the afternoon...",
  exampleGraphSubtitle2: "...and John writes a little more overall than Jane.",
  pdfCustomizeTitle: "Want a different look?",
  pdfCustomizeLink: "Customise this PDF: styles, fonts, cover and more →",
  pdfMadeLocally: "Made on this device: your chat is never uploaded.",
  pdfStatusCharts: "Drawing your charts…",
  voicePage: {
    title: "Transcribe chat voice messages",
    description:
      "Transcribe voice notes from WhatsApp, Signal, Telegram, Facebook Messenger and Instagram with Pro. Read the transcripts in the chat preview and save them in your PDF.",
    heroSubtitle:
      "Read the voice notes in your chat as text, and save them in your PDF. With Pro.",
    example: {
      first: "I'm at the station now. Should I bring anything for dinner?",
      second: "Just some bread, please. The pasta is almost ready!",
    },
    pdfLink: "Voice message transcription",
    cta: "Open the chat PDF tool",
    stepsTitle: "How to transcribe voice messages",
    privacyTitle: "Transcription on your device",
    privacy:
      "Your audio is processed in your browser and stays on this device. Choose a spoken language or let the model detect it.",
    courtNote:
      "The court evidence PDF indexes original attachments. Use the standard chat PDF to include voice transcripts in the conversation.",
    steps: {
      export: {
        title: "Export with audio",
        text: "Upload the export ZIP with its audio files. If the export contains multiple conversations, choose the chat you want.",
      },
      transcribe: {
        title: "Transcribe with Pro",
        text: "Open Voice messages as text and start transcription. Keep the tab open while your browser processes the audio.",
      },
      review: {
        title: "Read and save",
        text: "Check the text under each voice note in the chat preview, then download the chat PDF with the transcripts included.",
      },
    },
  },
  voiceTranscript: {
    needsMedia:
      "Their audio is not loaded: this chat was restored without its media. Drop the export (.zip with media) again to transcribe them.",
    title: "Voice messages as text",
    count: "This chat has {count} voice messages.",
    description:
      "Write out what was said under each one in your PDF. Transcribed on this device in English, Spanish, German and many more languages: nothing is uploaded.",
    downloadNote:
      "The first transcription downloads a speech model of about {size} MB. Your browser can reuse the download.",
    language: "Language",
    auto: "Detect automatically",
    model: "Model",
    modelBase: "Standard ({size} MB)",
    modelSmall: "More accurate ({size} MB)",
    suggestAccurate:
      "For French, “More accurate” makes about half as many mistakes. It is a bigger download and takes longer.",
    start: "Transcribe {count} voice messages",
    unlock: "Unlock with Pro",
    stop: "Stop",
    downloading: "Downloading the speech model… {percent}%",
    starting: "Starting the speech model…",
    progress: "Transcribing voice message {done} of {total}",
    estimating: "working out the time left…",
    timeLeft: "about {time} left",
    keepOpen:
      "Runs on this device. Keep this tab open; what is done is kept if you stop.",
    done: "{count} of {total} voice messages transcribed: they are in your PDF.",
    failed:
      "{count} without a transcript. You can retry or download the PDF with those voice notes as they are.",
    error:
      "The transcription stopped unexpectedly. Try again, or download the PDF without it.",
    promptTitle: "Include voice messages as text?",
    promptBody:
      "{count} voice messages have no transcript yet. They can be transcribed on this device, and what was said printed under each one.",
    promptYes: "Transcribe, then download",
    promptNo: "Download without",
    counting: "Measuring the voice messages…",
    estimate:
      "{audio} of audio: usually about {time} on a computer, longer on a phone. You will see how far it is.",
    seconds: "{count} s",
    minutes: "{count} min",
  },
  pdfStatusPreparing: "Getting your messages and photos ready…",
  pdfStatusPages: "Laying out the pages… {percent}%",
  purchaseConfirming: "Payment received — confirming your purchase…",
  purchaseBuilding: "Thank you! Creating your PDF…",
  purchaseNeedsMedia: "Paid. One more step for your voice messages",
  purchaseNeedsMediaHint:
    "This chat came back without its audio. Drop the export (.zip with media) again: the voice messages are written out and your PDF is made right after.",
  purchaseReady: "Your PDF is ready",
  purchaseReadyHint:
    "It has been saved to your device. You can download it again with “Download now”.",
  purchaseFailed: "Your payment went through, but the PDF could not be created",
  purchaseFailedHint: "Tap “Download now” to try again.",
  pdfPrintReadyHint: "Your PDF is ready: tap again to print or share it.",
  pdfSaveOpen: "Save PDF",
  pdfSaveReadyHint: "Your PDF is ready: tap again, then “Save to Files”.",
  purchaseReadyTapHint: "Tap “Save PDF”, then “Save to Files”.",
  pdfAssembling:
    "Putting the pages together… this can take a few seconds for a long chat.",
  waitingForPDF:
    "The generation of the PDF can take some while, sometimes up to 10 minutes, depending on your device. Please be patient.",
  chatTimeline: "Chat Timeline",
  messagesPerDay: "Messages per Day",
  messagesPer: "Messages per",
  person: "Person",
  hour: "Hour",
  timeOfDay: "Time of Day",
  month: "Month",
  weekday: "Weekday",
  wordCloud: "Word Cloud",
  downloadAllGraphs: "Download all Graphs at once!",
  shareWithFriends: "Share them with your friends, all free just for you ❤️️",
  downloadResults: "Download Results",
  shareLinkCtaTitle: "Share your results with a link",
  shareLinkCtaSubtitle:
    "Only the charts on this page are shared. Your messages are not uploaded and cannot be read from the link.",
  shareLinkTitle: "My WhatsApp chat analysis",
  shareLinkCreateAndShare: "Create link and share",
  shareLinkCreateAndCopy: "Create link and copy",
  shareLinkCopied: "Link copied to your clipboard",
  shareLinkShared: "Link shared",
  shareLinkError: "The link could not be created. Please try again.",
  shareLinkTooLarge:
    "These results are too large to share as a link. You can still share the charts as images.",
  shareLinkInviteText:
    "Look what our chat looks like! Analyze yours too — it's read right on your phone.",
  sharedHighlightsLoading: "Opening the shared results…",
  sharedHighlightsMissing: "These results are not available",
  sharedHighlightsErrorText:
    "The link may be incomplete or the results may have been removed.",
  sharedHighlightsCtaTitle: "Curious about your own chat?",
  sharedHighlightsCtaText:
    "Analyze it right in your browser. Your messages stay on your device unless you ask the cloud AI or share them.",
  sharedHighlightsCtaButton: "Analyze my chat",
  socialCardOverviewKicker: "Our chat",
  socialCardOverviewTitle: "The whole story in numbers",
  socialCardMessages: "Messages",
  socialCardDays: "Days",
  socialCardPeople: "People",
  socialCardPerDay: "Per day",
  socialCardDuelKicker: "The duel",
  socialCardDuelTitle: "Who talks more?",
  socialCardRankingKicker: "The ranking",
  socialCardRankingTitle: "Who talks the most?",
  socialCardVoiceNotes: "Voice notes",
  socialCardClockKicker: "Around the clock",
  socialCardClockTitle: "Night owl vs. early bird",
  socialCardNightOwl: "Night owl",
  socialCardEarlyBird: "Early bird",
  socialCardEmojiKicker: "Emoji podium",
  socialCardEmojiTitle: "Most used emojis",
  socialCardWordsKicker: "Signature words",
  socialCardWordsTitle: "Words only they use",
  socialCardShowAll: "Show all ({count})",
  socialCardMore: "+{count} more",
  lookingFor: "Looking for",
  pdfDownload: "PDF download",
  loadingMedia:
    "Loading your <span>images</span>, <span>videos</span> and <span>documents</span>",
  downloadFreePreviewPDF: "Download <b>free preview</b> PDF",
  downloadFullChatPDF: "Download <b>full chat</b> PDF",
  downloadExcerptPDF: "Download <b>excerpt</b> as PDF",
  popupTitle: "Unlock the full PDF",
  popupSubtitle: "Subscribe for every chat, or pay once for this one.",
  popupInfo:
    "Secure checkout with Stripe. The PDF downloads as soon as the payment is confirmed.",
  downloadNow: "Download now",
  bestValue: "Best value",
  popupFirstMonth: "first month",
  popupSubscriptionPerk:
    "The full AI reading and the AI coach for every chat, plus full PDFs of all of them.",
  popupSubscriptionTerms: "Then {price}/month. Cancel anytime.",
  popupSubscriptionMore: "See everything Pro includes",
  popupOneTimePerk: "This chat only. No account, no subscription.",
  closeButton: "Close",
  pricingTitle: "Choose Your Plan",
  pricingSubtitle: "Select a plan that fits your needs.",
  freeTierTitle: "Free Tier",
  freeTierDescription: "Limited results and one-time preview download.",
  chooseFreeTier: "Choose Free",
  oneTimeTitle: "One-Time Payment",
  oneTimeDescription:
    "Download a full PDF report of your chat. For just {price}.",
  chooseOneTime: "Buy Now",
  subscriptionTitle: "Monthly Subscription",
  subscriptionDescription:
    "The full AI reading and coach for every chat, plus unlimited full PDFs. First month {price}, then {monthlyPrice} per month.",
  subscriptionPriceFirstMonth: "{price} First Month",
  subscriptionPriceAfter: "{price}/month",
  chooseSubscription: "Subscribe Now",
  then: "then",
  toolsHub: {
    supportTitle: "This sounds serious. You don't have to handle it alone.",
    supportText:
      "If you or someone else is in danger, call your local emergency number now. For free, confidential support from a trained person, find a helpline in your country at findahelpline.com.",
    headerTools: "Tools",
    seoTitle: "WhatsApp Tools & Utilities Suite – WhatsAnalyze",
    seoDescription:
      "Explore individual, fast WhatsApp chat tools. From inactivity tracking and message counting to response latencies: read in your browser, cloud AI optional.",
    ogTitle: "WhatsApp Tools & Utilities Suite – WhatsAnalyze",
    ogDescription:
      "Single-purpose, fast WhatsApp tools. Check who texted last, count messages, and inspect silence gaps without uploading data.",
    heroEyebrow: "WhatsApp Tools & Utilities",
    heroTitle: "Single-Purpose Tools for Your WhatsApp Chats",
    heroSubtitle:
      "Fast, focused tools that read your chat in your browser. Answer specific questions about your conversations. Only the cloud AI, if you ask it, gets excerpts.",
    heroCta: "Open Inactivity Tracker",
    heroNote:
      "Statistics in your browser · Cloud AI optional · Free & open source",
    heroCardBadge: "Live Micro-Tool",
    heroCardTitle: "Who Texted Last?",
    heroCardDesc:
      "Calculate elapsed silence duration, turn-taking reply latencies, and discover the longest conversation gaps in your chat.",
    heroCardBtn: "Try Inactivity Tracker →",
    sectionToolsEyebrow: "Available & Upcoming Tools",
    sectionToolsTitle: "Choose What You Want to Measure",
    sectionToolsText:
      "Every tool runs directly in your browser. No registration, no data uploaded to any server.",
    toolInactivityTitle: "Inactivity & Last Message Tracker",
    toolInactivityText:
      "Find out who sent the last message, calculate elapsed silence duration, measure reply latencies, and pinpoint historical chat gaps.",
    toolAiTitle: "AI Chat Analyzer",
    toolAiText:
      "Let AI describe your chat: each person's role, how you interact, your topics and best moments. On your device or in the cloud.",
    toolPdfTitle: "WhatsApp Chat to PDF",
    toolPdfText:
      "Your chat as it looks on your phone: iPhone or Android, light or dark, or ink-saving for paper. Preview it, print it or download the PDF.",
    toolCourtTitle: "Court & Legal Evidence PDF",
    toolCourtText:
      "Format WhatsApp chats into court-admissible, tamper-evident PDF transcripts with exact timestamps and sender verification.",
    toolRelationshipTitle: "Proof of Relationship for Visa",
    toolRelationshipText:
      "Generate verified chat timelines, messaging frequency charts, and continuous communication records for immigration petitions.",
    toolCounterTitle: "Message & Line Counter",
    toolCounterText:
      "Count raw lines, message volume distribution per person, and speech shares in 1-on-1 and group chats.",
    toolVocabularyTitle: "Word & Vocabulary Counter",
    toolVocabularyText:
      "Discover total word counts, average sentence lengths, and vocabulary richness across your conversations.",
    toolHeatmapTitle: "Peak Chat Hours & Heatmap",
    toolHeatmapText:
      "Analyze when conversation activity peaks throughout 24 hours. Compare day vs night talk patterns.",
    toolViewerTitle: "Chat Viewer & Search",
    toolViewerText:
      "Open an exported chat and read it like in the app. Search it, filter by person or date and jump to any day.",
    previousTool: "Previous tool ({group})",
    nextTool: "Next tool ({group})",
    openTool: "Open Tool",
    comingSoon: "Coming Soon",
    sectionPillarsEyebrow: "Private By Design",
    sectionPillarsTitle: "Why Local-Only Chat Tools Matter",
    sectionPillarsText:
      "Your personal conversations are sensitive. That's why your chat stays on your device unless you ask the cloud AI or share it.",
    pillar1Title: "100% In-Browser Privacy",
    pillar1Text:
      "The statistics and PDFs are made locally in your device's memory. Only if you ask the cloud AI are excerpts of the chat sent.",
    pillar2Title: "Zero Setup, Instant Results",
    pillar2Text:
      "No account registration, no app installation. Just drop your WhatsApp export file and view metrics in milliseconds.",
    pillar3Title: "Open Source & Verifiable",
    pillar3Text:
      "Transparent and independently auditable code on GitHub. Your private communications stay completely in your control.",
    sectionStepsEyebrow: "How It Works",
    sectionStepsTitle: "From Chat Export to Insights in Seconds",
    step1Title: "Export Your WhatsApp Chat",
    step1Text:
      "Export any 1-on-1 or group chat without media from WhatsApp on your iPhone or Android phone.",
    step2Title: "Choose a Micro-Tool",
    step2Text:
      "Select the specific question you want answered — inactivity, message count, or response latency.",
    step3Title: "Get Instant Private Answers",
    step3Text:
      "Inspect your metrics immediately, or seamlessly transition to the full analyzer for deep analytics.",
    guideLink: "Detailed WhatsApp Export Guide",
    ctaTitle: "Prefer the Full Picture in One Dashboard?",
    ctaButton: "Launch Full WhatsApp Analyzer",
    ctaNote:
      "Analyze all charts, word clouds, wrapped stories, and export beautiful PDF books.",
    disclaimer:
      "WhatsAnalyze is an independent open-source project and is not affiliated with, endorsed by, or sponsored by WhatsApp or Meta.",
    analyticsGroupTitle: "Chat Analytics & Metrics",
    analyticsGroupDesc:
      "Fast, focused in-browser tools to measure conversation dynamics, message counts, vocabulary, and activity hours.",
    courtGroupTitle: "PDF Exports & Legal Proof",
    courtGroupDesc:
      "Court-admissible PDF transcripts and verified relationship timelines formatted for legal proceedings and immigration petitions.",
    situationsGroupTitle: "Understand What's Going On",
    toolSameFightText:
      "See what keeps coming back in your arguments, and get ideas to talk differently.",
    toolTextingFirstText:
      "Who starts your conversations, and how fast each of you replies.",
    toolLosingInterestText:
      "Reply times, the longest silences and where things stand, laid out calmly.",
    toolWhatToReplyText:
      "Turn your draft into a calmer, clearer reply that still sounds like you.",
    toolNewYearText:
      "A list of resolutions for each of you and for you together, from what your chat really shows.",
  },
  homeLanding: {
    // The hero title; {messenger} is heroMessenger, a line of its own
    // that names the selected app
    // (components/landing/MessengerWord.vue).
    heroTitle: "Analyze your {messenger}",
    heroMessenger: "{messenger} Chat",
    worksWith: "Works with",
    howToExport: "How to export your {messenger} chat",
    wrappedButton: "See Your Story",
    wrappedNav: "Wrapped — Chat as a Story",
    heroEyebrow: "WhatsApp Chat Analyzer",
    heroSubtitle:
      "See who writes most, when, and about what. Your chat is read in your browser and stays on your device unless you ask the cloud AI or share it.",
    resultsEyebrow: "Your Chat",
    resultsTitle: "Your Analysis",
    sampleResultsTitle: "Sample chat analysis",
    sampleOwnChat: "Try with your chat",
    previewEyebrow: "What You Get",
    previewTitle: "These Charts Tell Your Story",
    previewFree: "Free, 100% private on your device.",
    previewText:
      "Messages per hour, share of speech, word clouds, fun facts and more.",
    statsHowTitle: "Chat statistics without uploading your chat",
    statsHowText:
      "Your browser reads the file and does all the counting. Your chat stays on your device.",
    statsHow1Title: "Counted on your device",
    statsHow1Text:
      "Your chat is opened and counted right in your browser. No server and no AI reads it for the statistics.",
    statsHow2Title: "All charts for free",
    statsHow2Text:
      "Who writes most, when you write, your words and emojis, fun facts and more. No account needed.",
    statsHow3Title: "Made for any chat",
    statsHow3Text:
      "Couples, best friends, family or groups, from WhatsApp, Instagram, Telegram and other messengers.",
    wrappedEyebrow: "New This Year",
    pdfEyebrow: "PDF Export",
    pdfText:
      "Turn the whole conversation into a clean, printable document — the statistics up front and every message behind them.",
    pressTitle: "Trusted by the Press and by Our Readers",
    faqEyebrow: "Good to Know",
    aboutEyebrow: "Who We Are",
    ctaTitle: "Ready to See Your Own Chat?",
    // The feature row along the foot of the home page's first screen
    // (components/landing/HomeFeatures.vue)
    features: {
      label: "What you get",
      pdfTitle: "Chat as PDF",
      pdfText: "Every message, ready to print and keep.",
      aiEyebrow: "AI gift idea",
      aiQuestion: "What would be the best present for your chat partner?",
      aiCta: "Ask the AI",
      chartsTitle: "Charts & stats",
      chartsText: "Who writes most, when, and about what.",
      newYearEyebrow: "AI New Year check",
      newYearQuestion: "Create New Year's resolutions for your relationship",
      newYearCta: "Ask the AI",
    },
  },
  metaJsonRequired:
    "In Facebook, Messenger or Instagram, select JSON when requesting your export, then open the JSON file or ZIP.",
  telegramJsonRequired:
    "Choose Machine-readable JSON in Telegram Desktop and upload result.json or the zipped export folder.",
  // components/ChatUploadBox.vue: something else than a chat was picked.
  wrongFile: {
    photo: "That's a photo or screenshot, not a chat file.",
    video: "That's a video, not a chat file.",
    audio: "That's an audio file, not a chat file.",
    pdf: "That's a PDF, not a chat file.",
    metaHtml: "This export is HTML, but we need JSON.",
    metaHtmlNext:
      "Request it again: Export your information → Create export → Export to device. Set the format to JSON, not HTML, before you start the export.",
    brokenZip: "This ZIP file can't be opened. It may be incomplete.",
    brokenZipNext:
      "Export the chat again, wait until the file is saved completely, then pick it here.",
    noChatZip: "There's no chat in this ZIP file.",
    nextWhatsapp:
      "In WhatsApp, open the chat, choose Export chat, save the file and pick it here.",
    next: "Export the chat from {messenger}, save the file and pick it here.",
    showSteps: "See how to export it",
    pickAnother: "Pick another file",
  },
  toolDropzone: {
    localEngine: "LOCAL CLIENT ENGINE",
    zeroCloud: "ZERO CLOUD TRANSMISSION",
    private: "100% PRIVATE",
    aiCloud: "CLOUD AI: ANONYMIZED ONLY",
    aiTraining: "NOT USED FOR TRAINING",
    dropTitle: "Drop your WhatsApp chat export here",
    dropSubtitle:
      "WhatsApp, Signal, Telegram, Facebook Messenger, Instagram, LINE and KakaoTalk exports",
    selectFile: "Select Chat File",
    trySample: "Try With Sample Chat",
    sampleFailed:
      "Couldn't load the sample chat. Check your connection and try again.",
    analyzingTitle: "Analyzing Conversation Gaps...",
    analyzingSubtitle:
      "Computing timestamps, response latencies, and participant inactivity",
    switchFile: "Switch File",
    messagesAnalyzedIn: "{count} messages • analyzed in {time}ms",
    messagesRestored: "{count} messages • no new upload needed",
    dismiss: "Dismiss",
    exportHelp: {
      open: "How do I get my chat file?",
      title: "Get your {messenger} chat file",
      intro:
        "It takes about a minute. Follow the steps on your phone, then come back to this page.",
      remember:
        "When you save the file, note the folder, for example On My iPhone or Downloads. You'll pick it from there in a moment.",
      cantFind: "Can't find the file?",
      tipIphone:
        "iPhone: tap Select Chat File, then Browse, and open the folder you saved it in. A file in iCloud Drive downloads when you tap it.",
      tipUnzipped:
        "If your phone unzipped the file, open the folder and pick the .txt file inside.",
      tipAndroid:
        "Android: look in Downloads. Or add this site to your home screen; then you can share the export straight to WhatsAnalyze.",
      tipComputer:
        "On a computer: export on your phone, send the file to yourself (email, AirDrop or a cloud drive), save it, then drop it in the box.",
      afterError: "Not sure which file to pick? See how to export it",
      close: "Close",
      introOther: "Follow the steps in the app, then come back to this page.",
      platforms: {
        iphone: "iPhone",
        android: "Android",
        phone: "On your phone",
        computer: "On a computer",
      },
      jsonFormat:
        "Set the format to JSON, not HTML. We can't open an HTML export, and a new one can take days.",
      guides: {
        signal: {
          iphone: [
            "Open Signal, tap your profile picture in the top left, then Settings.",
            "Tap Chats, then Export Chats, and confirm with Face ID, Touch ID or your passcode.",
            "Choose Export Without Media. Pick Export With Media to keep photos and voice notes.",
            "Tap Choose Folder, pick On My iPhone in the Files app and confirm.",
            "When Signal says Chat Export Complete, come back here, tap Select Chat File and open the signal-export folder.",
            "Pick main.jsonl, then choose the chat you want. The export holds all your chats; only the one you choose is analyzed.",
          ],
          android: [
            "Open Signal, tap your profile picture, then Settings.",
            "Tap Chats, then Export chat history, and unlock with your fingerprint, face or screen lock.",
            "Choose Export without media. Pick Export with media to keep photos and voice notes.",
            "Tap Choose folder, pick Downloads and allow Signal to use it.",
            "When it says Chat export complete, come back here, tap Select Chat File and open the signal-export folder in Downloads.",
            "Pick main.jsonl, then choose the chat you want. No Export chat history? Update Signal from the Play Store.",
          ],
        },
        telegram: {
          computer: [
            "Telegram exports chats only in Telegram Desktop (desktop.telegram.org), on a computer. Install it and log in.",
            "Open the chat and choose ⋮ → Export chat history.",
            "Under Format, choose Machine-readable JSON. Under Media, add voice messages or photos if you want them.",
            "Click Export and wait until it's done.",
            "Come back here and pick result.json. To keep the media, zip the whole export folder and pick the ZIP.",
          ],
        },
        facebook: {
          any: [
            "In Facebook, open Accounts Center from the settings, or go to accountscenter.facebook.com in a browser.",
            "Choose Your information and permissions → Export your information. Some accounts show Download your information.",
            "Choose Create export, your Facebook profile, then Export to device.",
            "Select Messages and the date range, and set the format to JSON, not HTML. Then choose Start export.",
            "Facebook prepares the file and lets you know when it's ready, which can take a while. Then download the ZIP.",
            "Come back here, pick the ZIP and choose the conversation.",
          ],
        },
        instagram: {
          any: [
            "In Instagram, open your profile, tap ☰ and open Accounts Center, or go to accountscenter.instagram.com in a browser.",
            "Choose Your information and permissions → Export your information. Some accounts show Download your information.",
            "Choose Create export, your Instagram profile, then Export to device.",
            "Select Messages and the date range, and set the format to JSON, not HTML. Then choose Start export.",
            "Instagram prepares the file and lets you know when it's ready, which can take a while. Then download the ZIP.",
            "Come back here, pick the ZIP and choose the conversation.",
          ],
        },
        line: {
          phone: [
            "Open the chat in LINE and tap ≡ in the top corner.",
            "Tap Settings → Export chat history. Some versions show Other settings → Export chat history.",
            "Save the .txt file to your phone, or send it to yourself.",
            "Come back here, tap Select Chat File and pick the .txt file.",
          ],
        },
        kakaotalk: {
          phone: [
            "Open the chat room in KakaoTalk, tap ≡, then the ⚙ settings icon.",
            "Tap Export Messages. Send text only gives a .txt file; saving all messages adds photos and videos in a ZIP.",
            "Save the file to your phone, or send it to yourself.",
            "Come back here, tap Select Chat File and pick the .txt file or the ZIP.",
          ],
          computer: [
            "KakaoTalk for Windows exports a chat room as a .txt file, KakaoTalk for Mac as a .csv file.",
            "Export the chat room in the app, then drop the file in the box here.",
          ],
        },
      },
    },
  },
  // components/ChatChooser.vue: an export holding several chats (Signal's).
  chatChooser: {
    title: "Which chat?",
    intro:
      "This export holds several chats. Pick the one to open — it stays on this device.",
    messages: "{count} messages",
  },
  uploadFlow: {
    cloudPrivateLine: "Cloud AI · Anonymized",
    skip: "Skip to upload",
    reportTitle: "See your {messenger} chat stats",
    direct: "Click to upload directly",
    showSample: "Show me a sample first",
    optionalAiPrivateLine: "Private on device · Optional cloud AI",
    privateLine: "100% private – nothing is uploaded",
    aiPrivateLine: "Free on-device AI · Optional cloud AI",
    tryNow: "Analyze your chat now",
    titles: {
      viewer: "Open and read your {messenger} chat",
      beforeSwitch: "Save your {messenger} chat as a PDF before you switch",
      voice: "Turn your {messenger} voice notes into text",
      ai: "Get your {messenger} AI chat report",
      pdf: "Turn your {messenger} chat into a PDF",
      court: "Get your {messenger} chat as an evidence PDF",
      words: "Count words in your {messenger} chat",
      messages: "Count the messages in your {messenger} chat",
      heatmap: "See your peak chat hours on {messenger}",
      inactivity: "Get your {messenger} inactivity report",
      textingFirst: "See who texts first in your {messenger} chat",
      losingInterest: "Compare your {messenger} reply times",
      whatToReply: "Draft a reply to a {messenger} message",
      sameFight: "Spot patterns in your {messenger} arguments",
      brandon: "Compare your texting styles on {messenger}",
      wrapped: "Get your {messenger} Wrapped",
      newYear: "Find New Year's resolutions in your {messenger} chat",
    },
    ctas: {
      viewer: "Open my chat",
      beforeSwitch: "Save my chat as PDF",
      voice: "Transcribe my voice notes",
      ai: "Analyze my chat with AI",
      pdf: "Create my PDF",
      court: "Create my evidence PDF",
      wrapped: "Create my Wrapped",
    },
    // With a chat already on screen: for another one
    ctaAnother: "Use another chat",
    sample: "See a sample chat",
    sampleWrapped: "See an example Wrapped",
    progress: "{step} of {total}",
    back: "Back",
    close: "Close",
    appTitle: "Where is your chat from?",
    appText: "We'll show you how to get the file.",
    stepsTitle: "Get your {messenger} chat file",
    haveFile: "I have my file",
    pickTitle: "Pick your chat file",
    pickText: "The file you just saved.",
    stepsAgain: "Show the steps again",
    privacy:
      "Read in your browser. Your chat stays on your device unless you ask the cloud AI or share it.",
    reading: "Reading {count} messages…",
    read: "{count} messages read",
  },
  whoAreYou: {
    title: "Which one is you?",
    text: "So your messages show as yours: in the chat, the PDF, the AI and Wrapped. Only on this device.",
    textReply: "So the reply is written as you. Only on this device.",
    skip: "Skip",
  },
  // The hub (pages/chats.vue): every saved chat and what was done with it
  hub: {
    resultsMissing:
      "This chat isn't saved on this device. Upload it again to see its results.",
    seoTitle: "Your chats",
    lead: "1 chat, saved on this device | {n} chats, saved on this device",
    leftOff: "Where you left off",
    continue: "Continue",
    messages: "{count} messages",
    chipReadings: "1 reading | {n} readings",
    chipQuestions: "1 question | {n} questions",
    chipPictures: "1 picture | {n} pictures",
    chipPdfs: "1 PDF | {n} PDFs",
    addTitle: "Add a chat",
    addText:
      "Drop a chat export. It is saved on this device, like every upload.",
    storage: "Storage and privacy",
    empty:
      "No chats are saved on this device yet. Upload one and it shows up here.",
    youAre: "You are {name}",
    askTitle: "Ask your chat",
    askText: "Your question opens the AI analysis of this chat.",
    askLabel: "Your question",
    askPlaceholder: "When did we…",
    askButton: "Ask",
    tileReading: "AI reading",
    tileReadingLatest: "Latest from {date}",
    tileReadingNone: "Let AI read this chat",
    tileStats: "Numbers",
    tileStatsText: "Charts and statistics",
    tilePdf: "PDF",
    tilePdfText: "The chat as a document",
    tileWrapped: "Wrapped",
    tileWrappedText: "Your year as a story",
    everything: "Everything so far",
    everythingText: "Open any of it again.",
    undated: "No date kept",
    itemFirstUpload: "First upload",
    itemUpload: "New export",
    itemUploadTitle: "{count} messages, {range}",
    itemReading: "Reading",
    itemCoach: "Question",
    itemCoachMore:
      "1 more question in this conversation | {n} more questions in this conversation",
    itemPicture: "Share picture",
    itemPictureTitle: "The picture of your reading",
    itemWrapped: "Wrapped",
    itemWrappedTitle: "Wrapped {year} made",
    itemPdf: "PDF",
    itemCourt: "Court document",
    itemVisa: "Visa document",
    itemPdfPreview: "Free preview, {range}",
    itemPdfFull: "Full PDF, {range}",
    itemVoice: "Voice messages",
    itemVoiceTitle: "Written out as text",
    itemReplyTitle: "Reply help from the whole chat",
    known: "What we know so far",
    knownText:
      "Used by every cloud answer and reading for this chat, anonymized like the chat. You can correct or remove it.",
    knownEmpty:
      "Nothing yet. What an AI reading finds about this chat shows up here.",
    knownManage: "Manage",
    knownDone: "Done",
    knownFromReading: "From the reading on {date}",
    knownByYou: "Added by you",
    knownRemove: "Remove",
    knownEdit: "Correct this finding",
  },
  chatUpdate: {
    title: "This is your chat with {name}",
    text: "{count} new message since {date}. | {count} new messages since {date}.",
    kept: "Your readings, conversations and pictures stay.",
    renamed:
      "“{name}” is “{saved}” in the saved chat: the same person, and keeps that name.",
    update: "Update {name}",
    separate: "Keep as a separate chat",
  },
  library: {
    toResults: "All results",
    saved: "Saved on this device",
    dontKeep: "Don't keep",
    notKept: "Not kept on this device",
    keep: "Keep it",
    notKeptUnavailable:
      "This browser doesn't allow it here, in a private window for example. The chat stays open until you close this tab.",
    notKeptFull:
      "This device's storage is full. The chat stays open until you close this tab.",
    panelOpen: "What's kept on this device",
    yourChats: "Your chats",
    open: "Open",
    more: "More options",
    continueIn: "Continue in {tool}",
    forget: "Forget",
    forgetConfirm: "Forget “{name}” on this device?",
    cancel: "Cancel",
    showAll: "Show all ({count})",
    peopleMore: "{names} and {count} more",
    openedAgo: "opened {time}",
    useSaved: "Use a saved chat",
    useAnother: "Use another saved chat",
    runOnChat: "Run this on your chat with {name}",
    runOnGroup: "Run this on {name}",
    offerNote: "Saved on this device · no new upload",
    panelTitle: "Saved on this device",
    panelIntro:
      "Your chats are kept in this browser so you can come back to them without uploading again. They stay on this device unless you ask the cloud AI or share them, and are never stored on our servers.",
    panelShared:
      "Anyone who uses this browser can open them. On a shared device, forget them when you're done.",
    forgetThis: "Forget this chat",
    storageTitle: "Storage",
    storageChats: "Your saved chats take up {size}.",
    storageSite:
      "Everything this site keeps here: {used} of {quota} available.",
    persisted: "This browser keeps them reliably.",
    notPersisted:
      "This browser may clear them when it runs low on space, or after weeks without a visit.",
    persistButton: "Ask the browser to keep them",
    persistDenied:
      "The browser decided not to. A backup file is the copy that is always safe.",
    iosHint:
      "On iPhone and iPad, Safari clears a site's data after a few weeks without a visit. To keep your chats, add WhatsAnalyze to your Home Screen: tap Share, then “Add to Home Screen”.",
    backupTitle: "Backup",
    backupText:
      "Download all your saved chats as one file. To restore them, drop the file on this panel or on any upload box.",
    backupDownload: "Download backup",
    backupRestore: "Restore a backup",
    backupDownloaded: "Chats in the backup: {count}",
    backupRestored: "Chats restored from the backup: {count}",
    backupInvalid: "This file isn't a WhatsAnalyze backup.",
    forgetTitle: "Forgetting",
    autoForget: "Forget chats not opened in 90 days",
    autoForgetText:
      "Checked each time you come back. A browser can't delete anything while the site is closed.",
    forgetAll: "Forget everything",
    forgetAllConfirm:
      "Forget every saved chat, reading and conversation on this device? This can't be undone.",
    readingsTitle: "Earlier readings",
    readingGeneral: "General reading",
    ranLocal: "On this device",
    ranCloud: "Cloud",
    ranPreview: "Cloud preview",
  },
  // The AI examples on the landing pages (components/ai/AiExamples.vue)
  aiExamples: {
    title: "Is this a crush? Ask your chat.",
    text: "Sample chat below.",
    where:
      "AI analysis runs for free on your device or with the stronger cloud AI (Pro).",
    pick: "Pick a question",
    asks: "{name} asks",
    sample: "Sample chat",
    open: "Show the whole reading",
    openCharts: "Show all charts",
    note: "This is a full Pro reading by cloud AI. Without Pro, you get a free preview, with the answer and the first charts, or a full but simpler reading with AI on your device.",
  },
  // The two views of the results (components/charts/Results.vue)
  resultsTabs: {
    label: "Your results",
    statistics: "Statistics",
    ai: "AI analysis",
  },
  askAiCard: {
    sent: "Picking a question sends the chat to the AI (Anthropic or OpenAI), anonymized on your device first.",
    title: "Ask AI about this chat",
    text: "Go beyond the numbers: let AI read this chat and answer your question. It's anonymized on your device first, with no new upload.",
  },
  // The lens card on the analyzer results (components/charts/ResultsLenses.vue)
  resultsLenses: {
    title: "Look closer",
    text: "Answered from when each message was sent, counted on your device.",
  },
  toolsAi: {
    autoSend: "Sending to the AI in {n} s",
    autoSendCancel: "Cancel",
    // A reading sent to the other person in the chat (AiSendReading.vue, AiSentReading.vue)
    sendButton: "Send to {name}",
    sendButtonAnyone: "Send this reading",
    sendPreparing: "Making the private link…",
    sendPreviewMessage: "Your WhatsApp message to {name}",
    sendPreviewPage: "What {name} sees when opening the link",
    sendWhatsApp: "Send in WhatsApp",
    sendBack: "Back",
    sendDone:
      "WhatsApp is opening: pick your chat with {name} there and send it.",
    shareTitle: "Pass this reading on",
    shareTextPlain: "Send the full analysis as a private link.",
    shareButton: "Share link",
    shareCopy: "Copy link",
    shareCopiedCard:
      "Link copied. Paste it in a chat and the card shows as its preview.",
    shareDrawing: "Drawing your card…",
    shareRetry: "Try again",
    shareCardRefused: "This chat can't be drawn, but the link works.",
    sharePrivacyCard:
      "Anyone with the link sees the picture and its line for 30 days. The reading itself stays end-to-end encrypted.",
    sharePrivacyPlain:
      "The link is end-to-end encrypted: only someone with the whole link can open it.",
    shareMessage: "What an AI sees in our chat:",
    sharePreviewAbout:
      "An AI read our chat: who's who, how we talk and what about. Tap for the full analysis.",
    imageKicker: "Our chat, according to AI",
    coverDrawing: "Your picture is on its way…",
    coverReady: "Your picture is ready",
    coverWhole: "See it whole",
    coverLocked: "Your picture comes with Pro",
    coverShare: "Share",
    passOnText:
      "Send it to {name}, who sees exactly this reading and can get their own. Or share the link with anyone.",
    passOnTextAnyone:
      "Send it to the other person, who sees exactly this reading and can get their own. Or share the link with anyone.",
    passOnLink: "Share the link with anyone: they see exactly this reading.",
    coverFailed: "The picture couldn't be drawn.",
    coverNoMore: "You've drawn today's pictures. More tomorrow.",
    bubbleNow: "now",
    coverDrawnBy:
      "OpenAI draws it from the reading's roles, vibe, topics and one moment, never from names or the chat's messages.",
    imageAlt: "An illustration of the chat: {vibe}",
    sendFineprint:
      "The link is encrypted, so only someone with the whole link can open it. It holds this reading, not the chat itself.",
    sendMessageBetter:
      "I asked an AI how we could communicate better, based on our WhatsApp chat. This is what it said: {link}",
    sendMessageNone:
      "I had an AI read our WhatsApp chat. This is what it saw: {link}",
    sentEyebrow: "Shared with you",
    sentTitle: "{name} shared a reading of your chat",
    sentTextBetter:
      "{name} asked an AI how the two of you could communicate better, based on your WhatsApp chat. This is the reading {name} got, unchanged.",
    sentTextNone:
      "{name} had an AI read the WhatsApp chat between the two of you. This is the reading {name} got, unchanged.",
    sentNote: "It's what an AI read in the chat, not something {name} wrote.",
    sentCtaTitle: "Get your own reading of this chat",
    sentCtaText:
      "You have the same chat on your phone. Export it from WhatsApp and see what the AI reads in it. Your first reading is a free preview, and the chat is anonymized on your device before any AI sees it.",
    sentCtaUpload: "Try it with my own chat",
    sentCtaSample: "Try the sample first",
    cloudAllowance: "{remaining} of {limit} cloud analyses left today",
    cloudAllowanceOut:
      "You've used today's cloud analyses — new ones tomorrow.",
    faq6Q: "Should I remove anything before using the cloud AI?",
    faq6A:
      'The names of everyone in the chat, phone numbers, emails, links and bank account numbers (IBANs) are replaced automatically before anything is sent. Other names in messages stay in. Passwords, PINs and other secrets typed into a chat can\'t be recognised reliably, though. If your chat contains any, use the on-device AI, or open "See exactly what the cloud AI would receive" and check first.',
    askTitle: "Make it personal (optional)",
    askMeLabel: "Which one is you?",
    askLabel: "What do you want to know?",
    ask_into: "Is the other person into me?",
    ask_arguments: "Who has the more convincing arguments?",
    ask_worried: "Is there anything I should be worried about?",
    ask_gift: "What would be a good gift for the other person?",
    ask_effort: "Who puts more effort into this chat?",
    ask_better: "How could we communicate better?",
    askCustom: "Ask your own question",
    askCustomPlaceholder: "e.g. Why do our conversations always die out?",
    askNeedsMe: "Pick which one is you first, so the AI knows who's asking.",
    askAboutBoth:
      "Written about both of you by name, so you can send it to {name} afterwards.",
    askBackgroundLabel: "What should the AI know?",
    askBackgroundPlaceholder:
      "e.g. We broke up in July but still talk every day.",
    askBackgroundNote:
      "Anything the chat doesn't show, like who you are to each other or what happened outside it. The names of everyone in the chat, numbers and links are removed, as in the chat.",
    progressKeepOpen: "Keep this page open — switching apps pauses the AI.",
    reportCoverage:
      "{total} messages, {from} – {to} · the AI read {read} of them",
    reportCoverageParts:
      "{total} messages, {from} – {to} · the AI read {read} of them in {parts} parts",
    progressRead: "Reading your chat: part {part} of {total}",
    progressWrite: "Writing your report…",
    localCrashed:
      "Last time, this device ran out of memory running the on-device AI and the page reloaded. You can try again after closing other apps and tabs, or use the cloud AI, which works on any phone.",
    progressDownload:
      "Downloading the AI model (only once): {done} of {total} MB",
    progressEta: "About {time} left",
    progressEtaPending: "Estimating time left…",
    progressPrepare:
      "Preparing the AI on your device, nothing more to download…",
    stage_download: "Downloading",
    stage_prepare: "Preparing",
    stage_read: "Reading",
    localDownloaded: "Already downloaded on this device",
    dataTitle: "Download {gb} GB on mobile data?",
    dataTextCellular:
      "You seem to be on mobile data. The on-device AI needs a one-time download of about {gb} GB, which can use up your data plan or cost extra. Connect to Wi-Fi first if you can.",
    dataTextUnknown:
      "We can't tell whether you're on Wi-Fi. The on-device AI needs a one-time download of about {gb} GB — on mobile data that can use up your data plan or cost extra.",
    dataContinue: "Download anyway",
    dataCancel: "Wait for Wi-Fi",
    seoTitle: "AI WhatsApp Chat Analyzer – AI Chat Analysis, Free Preview",
    seoDescription:
      "AI chat analysis for WhatsApp: are they into you, who puts in more effort, what keeps coming up? Anonymized on your device first. Free preview, no account.",
    ogTitle: "AI WhatsApp Chat Analyzer",
    ogDescription:
      "Let AI read your WhatsApp chat and tell you who is who, how you interact and what you talk about — privately on your device or in the cloud.",
    heroEyebrow: "AI Chat Analysis",
    heroTitle: "AI WhatsApp Chat Analyzer",
    heroSubtitle:
      "See how you each write and revisit highlights from your chat.",
    heroNote: "Free on-device AI · Cloud AI only gets anonymized excerpts",
    chooseEyebrow: "Your AI report",
    askedLabel: "Your question",
    askChange: "Change the question or add context",
    chooseTitle: "Let the AI read your chat",
    chooseText:
      "Your browser anonymizes the chat before anything is sent. The cloud AI works on any phone and gives the deepest answers. Prefer that nothing leaves your device? Use private mode below.",
    privateTitle: "Private mode",
    privateDownload: "Runs on this device, about {gb} GB download",
    privateDownloaded: "Runs on this device, already downloaded",
    privateUnavailable: "Runs on this device, not available here",
    privateEnglish:
      "The reading is in English: the small on-device model writes only a few languages",
    localTitle: "Run on this device instead",
    localTag: "MAXIMUM PRIVACY · WORKS OFFLINE",
    localPro1: "Nothing leaves your device — not even anonymized",
    localPro2: "Free, no account needed",
    localPro3: "Works offline once the model is downloaded",
    localCon1: "A large one-time download: about {gb} GB",
    localCon2:
      "Needs a recent phone or computer, and may not work on every device",
    localCon3:
      "Small model: simpler insights, and a long chat is read in parts, which takes a few minutes",
    localButton: "Analyze on this device",
    localUnsupported:
      "Your browser doesn't support WebGPU, which the on-device AI needs. Try the latest Chrome, Edge or Safari, or use the cloud AI.",
    localUnsupportedDevice:
      "This device can't run the on-device AI right now. The cloud AI works on any phone.",
    cloudTitle: "Anonymized cloud AI",
    cloudTag: "RECOMMENDED · BEST QUALITY",
    cloudTagPreview: "RECOMMENDED · FREE PREVIEW",
    cloudPro1:
      "Anonymized on your device first: everyone in the chat becomes “Person A”, “Person B”…, and phone numbers, emails, links and IBANs are removed before anything is sent",
    cloudPro2:
      "A state-of-the-art AI model: much deeper, more accurate insights",
    cloudPro3: "Works on any phone, ready in about 30 seconds",
    cloudPro4:
      "Reads up to about 10,000 messages in one go — all of most chats",
    cloudPro4Preview:
      "Free, no account needed: the summary, the answer to your question and a first look at each section",
    cloudCon1:
      "The anonymized excerpts leave your device: our AI provider (Anthropic or OpenAI) processes them",
    cloudCon2: "The full report is part of the WhatsAnalyze subscription",
    cloudButton: "Get my AI report",
    cloudSubscribe: "Subscribe for the full report",
    cloudPreviewButton: "Get my free AI preview",
    error_preview_used:
      "You've used today's free preview. Subscribe for the full report, or try again tomorrow.",
    fallbackLocal:
      "No need to wait: run it on this device instead. It's free, and nothing leaves your device.",
    lockedTitle: "With Pro",
    lockedPro1: "The full reading, across your whole chat",
    lockedPro2: "The coach, for every question after it",
    lockedPro3: "Reply help: what to write back",
    lockedPro4: "The share picture of your reading",
    lockedPro5: "Read it again later, as your chat goes on",
    previewPartial:
      "The preview reads part of this chat. The full reading reads all of it.",
    previewPartialLong:
      "The preview reads part of this chat. The full reading reads four times as much.",
    lockedButton: "Unlock the full report",
    cloudConsent:
      "The names of everyone in the chat, phone numbers, emails and links are replaced before sending. Other names in messages stay in. We don't store your chat, and the provider doesn't train on it.",
    cloudConsentKnown:
      "What earlier readings of this chat found is sent along, anonymized the same way. You can remove any of it under “Your chats”.",
    builtOn:
      "Built on 1 finding from earlier readings | Built on {n} findings from earlier readings",
    coachSentKnown: "Findings from earlier readings, sent along:",
    previewToggle: "See exactly what the cloud AI would receive",
    previewText:
      "This is everything that is sent. Real names are swapped back in on your device once the answer arrives.",
    progressLocal: "The AI is reading your chat on your device…",
    progressCloud: "The AI is reading your chat… this takes about 20 seconds.",
    error_local:
      "The on-device AI couldn't run. Try again, or use the cloud AI.",
    error_local_unsupported:
      "This browser can't run the on-device AI yet. Try the latest Chrome or Edge, or use the cloud AI.",
    error_local_memory:
      "The on-device AI ran out of memory. Close other tabs and try again, or use the cloud AI.",
    error_cloud:
      "The cloud AI is unavailable right now. Please try again in a minute.",
    error_not_subscribed:
      "Your subscription couldn't be verified. Please log in again on the subscription page.",
    error_daily_limit:
      "You've reached today's limit for cloud analyses. Please try again tomorrow.",
    error_local_invalid:
      "The on-device AI got confused by this chat. Try again, or use the cloud AI for better results.",
    error_no_messages:
      "We couldn't find any text messages to analyze in this chat.",
    error_local_gpu:
      "Your graphics driver wouldn't start the on-device AI. Restarting the browser often helps, or use the cloud AI.",
    error_local_network:
      "The connection dropped while downloading the AI model. Check your connection and try again: the download continues where it stopped. Or use the cloud AI.",
    error_local_storage:
      "There isn't enough free storage on this device for the AI model. Free up some space and try again, or use the cloud AI.",
    error_preview_cap:
      "All of today's free cloud previews have been used. Subscribe for the full report, or try again tomorrow.",
    localUnsupportedGpu:
      "Your graphics driver wouldn't start the on-device AI. Restarting the browser can help; the cloud AI works right away.",
    localUnsupportedStorage:
      "The on-device AI needs about {gb} GB of free storage, and this device doesn't have that right now. Free up space, or use the cloud AI.",
    fallbackSends:
      "The on-device AI sent nothing from your chat. If you tap this button, messages from your chat leave your device and go to our cloud AI (Anthropic or OpenAI).",
    localRetry: "Try again on this device",
    computerText:
      "Rather keep it private? Try it on a laptop or computer. You'd open WhatsAnalyze there and load your chat again. It needs a recent Chrome, Edge or Safari, about 1.5 GB of free space and a capable graphics chip, so it won't work on every computer.",
    computerLink: "Send the link to my computer",
    fallbackPreview: "Try the free cloud preview instead",
    fallbackCloud: "Analyze in the cloud instead",
    dataUseCloud: "Use the cloud AI instead",
    progressRetry:
      "The connection dropped. Picking up the download where it stopped…",
    reportCloud: "ANALYZED BY CLOUD AI",
    reportLocal: "ANALYZED ON YOUR DEVICE",
    reportTitle: "What the AI sees in your chat",
    peopleTitle: "Who's who",
    dynamicsTitle: "How you interact",
    topicsTitle: "What you talk about",
    highlightsTitle: "Memorable moments",
    reportDisclaimer:
      "The AI sees patterns in what you wrote, not what happened offline. Tap any quote to check it yourself.",
    whyTitle: "Why we think so",
    nextStepsTitle: "What to do with this",
    stepTry: "Try",
    stepAsk: "Ask the coach",
    stepWatch: "Watch",
    remindButton: "Remind me in 4 weeks",
    remindDone: "Noted. Reminders are coming soon.",
    badgeStarts: "Who starts",
    badgeReply: "Typical reply",
    pace_week: "Messages a week",
    pace_month: "Messages a month",
    pace_quarter: "Messages a quarter",
    badgeEarlier: "Earlier",
    badgeRecent: "Last 3 months",
    lockedQuotes: "1 message quoted | {n} messages quoted",
    lockedMoments: "1 more moment | {n} more moments",
    lockedWhy: "Why: {n} points",
    lockedSteps: "1 to try · 1 to ask the coach · 1 to watch",
    ratingQuestion: "Did this feel true?",
    ratingUp: "Yes, it felt true",
    ratingDown: "No, it didn't",
    ratingThanks: "Thanks for telling us.",
    ratingReason_generic: "Too generic",
    ratingReason_wrong: "Wrong",
    ratingReason_nothing_new: "Nothing new",
    ratingReason_too_short: "Too short",
    tryCloud: "Compare with the cloud AI",
    // The reading's charts
    storyTitle: "Your story so far",
    storyTap: "tap a moment",
    moodTitle: "How it felt, month by month",
    moodSub: "counted from what you wrote",
    moodLaughs: "laughs",
    moodWarm: "warm words",
    moodSorrys: "sorrys",
    changedTitle: "What changed lately",
    changedSub: "last 3 months against the time before",
    changedSame: "same,",
    changedReply: "{name}’s typical reply",
    changedLaughs: "Laughs a month",
    changedStarts: "Chats {name} starts",
    scoreTitle: "You two",
    scoreSub: "compatibility, from how you text",
    scoreLabel: "Compatibility: {n} of 100",
    scoreWarmth: "Warmth",
    scoreWarmthWhy: "Warm words or laughs in {n}% of your messages",
    scoreRepair: "Repair",
    scoreRepairWhy:
      "{n} of {total} sorrys followed by a warm word or a laugh within a day",
    scoreBalance: "Balance",
    scalesTitle: "Texting styles",
    scalesSub: "from how you text",
    scale_direct_from: "Says it straight",
    scale_direct_to: "Hints",
    scale_reply_from: "Quick replies",
    scale_reply_to: "Slow replies",
    scale_planner_from: "Plans ahead",
    scale_planner_to: "Spontaneous",
    scale_emoji_from: "Lots of emoji",
    scale_emoji_to: "Plain text",
    balanceTitle: "Who carries what",
    balance_starts: "Starts chats",
    balance_messages: "Messages",
    balance_questions: "Asks questions",
    balance_sorry: "Says sorry",
    balance_laughs: "Laughs",
    balanceNote: "Last 3 months; the black mark is before.",
    balanceWhole: "Whole chat, too few lately: {rows}.",
    attachment_secure: "Secure",
    attachment_anxious: "Anxious",
    attachment_avoidant: "Avoidant",
    anotherTitle: "Try another chat",
    anotherText:
      "Best friend, family, the group that never sleeps: every chat has its own story.",
    anotherButton: "Choose another chat",
    coachTitle: "Ask your chat",
    coachText:
      "Ask anything about this chat and see the messages each answer comes from. Or paste a message you're about to send and get a calmer, clearer version.",
    coachSuggestions: "Try asking:",
    coachRead: "Read {messages} messages from {conversations} conversations",
    coachSeeSent: "see what was sent",
    coachSentNote:
      "Your question and these excerpts went to OpenAI to answer it. The names of everyone in the chat were replaced on your device first. Other names stay in, and renaming can miss nicknames or names written differently.",
    coachSentQuestion: "Your question, as sent:",
    coachSentExcerpts: "Excerpts picked for this question:",
    coachSentSample: "The sample sent with every question:",
    coachCite: "Open the message from {name}, {date}",
    coachChatTitle: "In the chat",
    coachClose: "Close",
    coachNudgeTitle: "That was today's last free question",
    coachNudgeText:
      "Keep asking with Pro: more questions and readings every day, each one reading more of your chat.",
    coachNudgeButton: "Keep asking with Pro",
    suggest_none_1: "What do we talk about most?",
    suggest_none_2: "What was our funniest moment?",
    suggest_none_3: "How has our chat changed over time?",
    suggest_into_1: "When did they seem most into me?",
    suggest_into_2: "Have their replies changed lately?",
    suggest_into_3: "What do they do when I go quiet?",
    suggest_arguments_1: "How do our arguments usually start?",
    suggest_arguments_2: "How do we make up after a fight?",
    suggest_arguments_3: "What was our last argument about?",
    suggest_worried_1: "What has changed in the last few weeks?",
    suggest_worried_2: "Is there a pattern we should talk about?",
    suggest_worried_3: "What do they seem to need from me?",
    suggest_gift_1: "What have they said they love or want?",
    suggest_gift_2: "Which places or plans got them excited?",
    suggest_gift_3: "What small things make them happy?",
    suggest_effort_1: "Who suggests plans more often?",
    suggest_effort_2: "Who asks the other more questions?",
    suggest_effort_3: "Did one of us start trying less at some point?",
    suggest_better_1: "Where do we misunderstand each other?",
    suggest_better_2: "What do we do well when we talk?",
    suggest_better_3: "What could I say differently next time?",
    suggest_topic: "What did we say about “{topic}”?",
    coach_ask: "Ask a question",
    coach_reply: "Help me reply",
    coachPlaceholder_ask: "e.g. Why do our arguments always escalate?",
    coachPlaceholder_reply: "Paste the message you want to send…",
    coach_play: "Play it through",
    coachPlaceholder_play:
      "e.g. I want to say tomorrow that I don't feel like a priority.",
    coachPlayIntro:
      "Write what you plan to say. The AI looks at how the other person reacted to things like it in this chat and tells you what to expect. It can't know for sure.",
    coachPlayGateTitle: "Play a conversation through before you have it",
    coachPlayGateText:
      "Write what you plan to say, and our most capable AI tells you how the other person may react, going by how they reacted in this chat before, and how to say it so it may land better. Part of Ultra.",
    coachNotePlay: "Runs on our most capable AI model, a few times a day.",
    coachNotePlayLeft: "Runs on our most capable AI model. Left today: {n}.",
    error_play_daily_limit:
      "You've used all of today's play-throughs. There are more tomorrow, and you can keep asking questions until then.",
    error_play_cap:
      "Today's play-throughs are used up for everyone. Please try again tomorrow.",
    coachSend: "Send",
    coachThinking: "Thinking about your chat…",
    coachNoteLocal: "Runs on your device and remembers the last few messages.",
    coachNoteCloud: "Each message uses one of today's cloud analyses.",
    coachNoteFree:
      "Free preview: a few cloud replies a day. Pro gives you more.",
    coachNoteFreeLeft: "{n} free cloud replies left today. Pro gives you more.",
    sampleButton: "Show the AI reading",
    sampleNote:
      "Sample chat: its AI readings were made in advance, so this is free and your free preview stays for your own chat.",
    sampleCustom:
      "Your own question needs your own chat. With the sample, pick one of the questions above.",
    progressSample: "The AI is reading the sample chat…",
    sampleReport:
      "This is the sample chat's full reading, prepared in advance.",
    sampleOwnChat: "Try with your chat",
    sampleYoursTitle: "Your turn: what would your chat say?",
    sampleYoursText:
      "Export your chat from WhatsApp in a few taps and pick the file. Your first reading is a free preview, ready in about 20 seconds, and the chat is anonymized on your device before any AI sees it.",
    sampleYoursButton: "Choose my chat file",
    sampleYoursGuide: "No export yet? Here's how",
    sampleNoteLocal:
      "Sample chat: private mode's readings of it were made in advance on its model, so there's nothing to download to try it.",
    privateSample: "Sample ready, no download",
    sampleReportLocal:
      "This is what private mode's model ({model}) wrote about the sample chat, made in advance and not edited. With your own chat, it downloads once (about {gb} GB) and reads the chat on your device.",
    compareLocal: "Compare with private mode",
    coachSampleIntro: "Try one of these:",
    coachSampleDraft: "Draft from {name}",
    coachNoteSample:
      "Sample chat: these answers were made in advance. With your own chat, you can ask anything.",
    error_coach_free_used:
      "You have used today's free replies. Come back tomorrow, or get Pro for more replies each day.",
    error_coach_local_unchanged:
      "On this device the AI couldn't rewrite this draft. Try saying a little more about what you want to get across, or use the cloud coach.",
    coachSupportTitle:
      "This sounds serious. You don't have to handle it alone.",
    coachSupportText:
      "If you or someone else is in danger, call your local emergency number now. For free, confidential support from a trained person, find a helpline in your country at findahelpline.com.",
    coachWhoAmI: "Which one is you?",
    coachReplyTo: "Which messages are you replying to?",
    coachPickHint: "Tap the message you're replying to.",
    coachYouAre: "You are",
    coachYouArePick: "pick a message first",
    coachNotInChat: "I'm not in this chat",
    coachYou: "you",
    coachOlder: "Show older messages",
    coachPartOf: "I'm part of this chat",
    coachGateHint:
      "This is for chats you took part in yourself. Knowing which one is you lets the AI answer from your side.",
    coachSupportTitle_minor: "This needs a trusted adult, not an AI.",
    coachSupportText_minor:
      "If someone under 18 gets romantic or sexual messages from an adult, or is asked to keep it secret, send photos or meet up, it is never their fault. Keep the messages, tell an adult you trust, and find a child helpline in your country at findahelpline.com. If anyone is in danger right now, call your local emergency number.",
    fullAnalyzer: "See all statistics and charts →",
    howEyebrow: "How it works",
    howTitle: "AI insights without handing over your chat",
    howText:
      "Your chat is read in your browser. An AI only ever sees a short, anonymized digest.",
    how1Title: "Anonymized on your device",
    how1Text:
      "Before any AI sees your chat, the names of everyone in the chat become “Person A”, “Person B”, and phone numbers, emails and links are removed. Real names are restored only on your screen.",
    how2Title: "Your choice of AI",
    how2Text:
      "Run a compact open model entirely in your browser, or a leading cloud model for the most perceptive analysis.",
    how3Title: "Made for any chat",
    how3Text:
      "Couples, best friends, family groups or work chats — the AI describes roles, dynamics, topics and highlights in your language.",
    stepsEyebrow: "Step by step",
    stepsTitle: "How to export your WhatsApp chat",
    step1Title: "Open the chat",
    step1Text:
      "In WhatsApp, open the chat or group and tap its name at the top.",
    step2Title: "Export without media",
    step2Text: "Scroll down, tap “Export chat” and choose “Without media”.",
    step3Title: "Upload it here",
    step3Text:
      "Save the file and drop it into the box above. It is read in your browser.",
    guideLink: "Detailed export guide for iPhone and Android",
    faqTitle: "Frequently asked questions",
    faq1Q: "Can I analyze a chat with AI for free?",
    faq1A:
      "Yes. The cloud AI gives you a free preview without an account: the summary, the answer to your question and a first look at each section. The full cloud report is part of the WhatsAnalyze subscription. The on-device mode is free in full and needs no account: a small AI model downloads once into your browser and analyzes the chat locally, on devices that can run it.",
    faq2Q: "Is my chat uploaded when I use AI?",
    faq2A:
      "With on-device AI, nothing is uploaded at all. With cloud AI, only anonymized excerpts are sent: your browser replaces the names of everyone in the chat with placeholders and removes phone numbers, emails and links first, and you can see exactly what is sent before you start. We don't store it, and our AI provider doesn't use it for training.",
    faq3Q: "Which AI models do you use?",
    faq3A:
      "On your device: a small open model that runs in your browser through WebGPU — Qwen 3.5 (2B) on computers, Llama 3.2 (1B) on phones. In the cloud: a current model from Anthropic (Claude) or OpenAI (GPT), whichever gives the best results at the time.",
    faq4Q: "What does the AI tell me about my chat?",
    faq4A:
      "A summary and the overall vibe, each person's role and writing style, how you interact (who initiates, balance, warmth), your recurring topics and a few memorable moments.",
    faq5Q: "Why doesn't the on-device AI work on my phone?",
    faq5A:
      "It needs WebGPU and roughly 1 GB of free memory for the AI model. Recent iPhones (iOS 26 or later) and most recent Android phones with Chrome can run it; older devices can't, and closing other apps helps. The cloud AI works everywhere.",
    faq7Q: "Can I analyze a WhatsApp chat with ChatGPT?",
    faq7A:
      "You can paste or upload an exported chat into ChatGPT or another chatbot, but it then receives the chat as it is: real names, phone numbers and all. WhatsAnalyze is made for this one job. Your browser replaces the names of everyone in the chat, phone numbers, emails and links before any AI sees the chat, the cloud AI reads up to about 10,000 messages in one go, and the answer comes as a report on the vibe, each person's role, how you interact and what keeps coming up. Or keep it all on your device with the on-device AI.",
    faq8Q: "How does AI chat analysis work?",
    faq8A:
      "Export the chat in WhatsApp (“Without media” is enough) and drop the .zip or .txt file here. Your browser reads the file and anonymizes it. Pick a question, such as whether they're into you or who puts in more effort, and choose where the AI runs: anonymized in the cloud, ready in about 30 seconds, or on your own device. The AI then reads the chat and writes a report: a summary, the vibe, each person's role, how you interact, your recurring topics and the answer to your question.",
    ctaTitle: "Ready to see your chat through the eyes of AI?",
    ctaButton: "Upload your chat",
    ctaNote: "Private by design · You choose where the AI runs",
    ask_newyear: "Create New Year's resolutions for your relationship",
    prompt_newyear:
      "Which New Year's resolutions does our chat need? Look at: are reach-outs answered, how good news is met, who starts, plans we never did, recurring friction, thanks and support, best moments, goals someone mentions. Suggest resolutions for each of us and for us together.",
    suggest_newyear_1: "What did we plan this year and never do?",
    suggest_newyear_2: "When did we feel closest this year?",
    suggest_newyear_3: "What should we leave behind this year?",
    sampleSeasonal:
      "This question needs your own chat: the sample's readings were made for the other questions.",
    proOnlyTag: "PRO ONLY · FULL READING",
    proOnlyNote:
      "The New Year's reading is part of Pro. There is no free preview for this question.",
    proOnlyButton: "Unlock with Pro",
    resolutionsTogether: "Together",
    error_pro_only: "This question is part of Pro.",
  },
  toolsInactivity: {
    breadcrumbHome: "WhatsAnalyze",
    breadcrumbTools: "Tools",
    breadcrumbCurrent: "Inactivity Tracker",
    seoTitle:
      "Who Texted Last? WhatsApp Inactivity & Gap Tracker – WhatsAnalyze",
    seoDescription:
      "Free WhatsApp inactivity checker. Find out who sent the last message, calculate chat silence duration, detect ghosting, and analyze reply latency 100% privately in your browser.",
    ogTitle: "Who Texted Last? WhatsApp Inactivity & Gap Tracker",
    ogDescription:
      "Check who sent the last WhatsApp message, how long the conversation has been dormant, and reply latencies with zero server upload.",
    heroEyebrow: "Free WhatsApp Tool",
    heroTitle: "Who Texted Last? Inactivity & Gap Tracker",
    heroSubtitle:
      "Discover who sent the last message, calculate elapsed silence duration, measure reply latencies, and pinpoint historical conversation gaps.",
    heroNote: "Free · No account needed",
    reportEyebrow: "Live Chat Insights",
    reportTitle: "Conversation Inactivity Report",
    reportText:
      "Computed directly from your timestamps in your browser's local memory.",
    status_active: "Actively Communicating",
    status_dormant: "Quiet Since A Few Days",
    status_inactive: "Fading Out / High Latency",
    status_ghosted: "Long-Term Inactive / Dormant",
    statusBadge_active: "Active",
    statusBadge_dormant: "Quiet",
    statusBadge_inactive: "Inactive",
    statusBadge_ghosted: "Frozen",
    lastMessageSentBy: "LAST MESSAGE WAS SENT BY",
    metricLongestSilence: "LONGEST SILENCE GAP",
    metricRevivedBy: "Revived by {name}",
    metricTopInitiator: "FIRST RESPONDER",
    metricStartedConversations: "Started {pct}% of conversations",
    metricFastestReply: "FASTEST REPLY TIME",
    metricTotalMessages: "TOTAL MESSAGES",
    metricOverDays: "Over {days} days",
    participantsTitle: "Participant Activity & Latency Breakdown",
    participantsCount: "{count} PARTICIPANTS",
    colParticipant: "Participant",
    colMessages: "Messages",
    colShare: "Share",
    colAverageReply: "Average Reply",
    colLastActive: "Last Active",
    colLastMessage: "Last Message",
    gapsTitle: "Longest Silence Periods (Chat Gaps)",
    gapsBadge: "TOP HISTORICAL DORMANCIES",
    ofSilence: "of silence",
    silenceBrokenBy: "Silence broken by {name}:",
    hookEyebrow: "Beyond Basic Inactivity",
    hookTitle: "You're Seeing Only 1% of Your Chat Data",
    hookText:
      "WhatsAnalyze transforms your entire conversation into interactive charts, response metrics, and an annual Wrapped story. 100% private in your browser.",
    hookButton: "Launch Full WhatsApp Analyzer →",
    hookNote: "Instant transition · No re-upload required · Free",
    methodologyEyebrow: "Methodology & Precision",
    methodologyTitle: "How Inactivity & Turn-Taking Are Measured",
    methodologyText:
      "Unlike WhatsApp's basic online status, exported chat logs provide a conversation history accurate to the minute.",
    methodCard1Title: "Silence, Accurate to the Minute",
    methodCard1Text:
      "Elapsed time is calculated from the final message timestamp down to the minute, differentiating active exchanges from historical dormancies.",
    methodCard2Title: "Turn-Taking Response Latency",
    methodCard2Text:
      "Average reply speed is measured specifically when participants respond to each other, filtering out natural day-long pauses.",
    methodCard3Title: "6-Hour Conversation Gaps",
    methodCard3Text:
      "Silences exceeding 6 hours are classified as conversation breaks to determine who consistently revives and initiates chats.",
    stepsEyebrow: "Step-by-Step Guide",
    stepsTitle: "How to Export Your WhatsApp Chat",
    step1Title: "Open Chat in WhatsApp",
    step1Text:
      "Open any 1-on-1 or group chat on iOS or Android and tap the contact or group name at the top.",
    step2Title: "Export Chat Without Media",
    step2Text:
      "Scroll to the bottom, select 'Export Chat', and choose 'Without Media' for instant processing.",
    step3Title: "Drop File in the Tracker",
    step3Text:
      "Drop the generated .txt or .zip file into the dropzone above to view inactivity metrics immediately.",
    guideLink: "Detailed WhatsApp Export Guide",
    faqTitle: "Frequently Asked Questions",
    faq1Q: "Can I see who sent the last message in a group chat?",
    faq1A:
      "Yes. The inactivity tool lists every participant alongside their specific last message timestamp, making it easy to see who went silent first and who holds the last word.",
    faq2Q: "Is my chat data uploaded or saved anywhere?",
    faq2A:
      "No. All parsing and metric calculations execute purely in your browser's local memory. No chat text or metadata ever leaves your device.",
    faq3Q: "What defines a 'Silence Gap' or conversation break?",
    faq3A:
      "A silence gap occurs when more than 6 hours pass between two consecutive messages. The longest gaps represent historical periods of dormancy.",
    faq4Q: "Does this work with both Android and iOS exports?",
    faq4A:
      "Yes. The parser supports all WhatsApp date and timestamp conventions across iOS, Android, and WhatsApp Web exports.",
    ctaTitle: "Ready to Check Your Chat's Inactivity?",
    ctaButton: "Check Your Chat Now",
    ctaNote: "100% Private · Zero Server Upload · No Registration Required",
    disclaimer:
      "WhatsAnalyze is an independent open-source project and is not affiliated with, endorsed by, or sponsored by WhatsApp or Meta.",
    hookCard1Title: "24h Activity Distribution",
    hookCard1Text:
      "Find out when you talk the most — from morning coffee chats to late night conversations.",
    hookCard2Title: "Emoji & Word Clouds",
    hookCard2Text:
      "Discover which emojis and catchphrases define your conversation dynamic.",
    hookCard3Title: "First Responder Dynamics",
    hookCard3Text:
      "Detailed breakdown of who starts topics, double texts, and answers the fastest.",
    hookCard4Title: "WhatsApp Wrapped Story",
    hookCard4Text:
      "Turn your chat into an Instagram-story style retrospective to share with friends.",
  },
  situationNewYear: {
    navLabel: "New Year's resolutions",
    seoTitle: "New Year's Resolutions From Your Chat for {year} | WhatsAnalyze",
    seoDescription:
      "Let AI read your WhatsApp chat and list New Year's resolutions for each of you and for you together: personal goals and goals for your relationship. Part of Pro, anonymized for the AI.",
    ogTitle: "Create New Year's resolutions for your relationship",
    ogDescription:
      "Seven questions from relationship research, answered from your chat, with a list of resolutions for each of you and for you together.",
    heroTitle: "Create New Year's resolutions for your relationship",
    heroSubtitle:
      "The AI reads your chat for seven things that keep a relationship or friendship good, then lists resolutions for each of you and for you together: personal goals from what you talk about, and goals for how you treat each other.",
    heroNote:
      "Part of Pro · About both of you, so you can send it · The AI only gets anonymized excerpts",
    continueButton: "Find our resolutions",
    exportGuide: "How do I export a WhatsApp chat?",
    checksEyebrow: "What the AI checks",
    checksTitle: "Seven questions, answered from your chat",
    checksText:
      "Each comes from relationship research or a classic year-end review, and each is something a chat really shows. The AI looks for it, then leaves you a question to think about.",
    asksYou: "Then it asks you",
    check1Title: "Are reach-outs answered?",
    check1Text:
      "When one of you shares something or asks for attention, does the other respond? Couples who turn toward these small bids stay together far more often (Gottman).",
    check1Ask: "Which of their messages did I leave hanging this year?",
    check2Title: "How is good news met?",
    check2Text:
      "Meeting the other's good news with real interest builds closeness, beyond support in hard times (Gable and Reis).",
    check2Ask: "When they shared something great, did I ask more about it?",
    check3Title: "Who starts?",
    check3Text:
      "Who opens the conversations, and whether that balance shifted during the year.",
    check3Ask: "Should I be the one who reaches out first more often?",
    check4Title: "Plans that never happened",
    check4Text:
      "“We should really…”: the trips, calls and meetups you talked about and never did.",
    check4Ask: "Which of these do we actually want to do next year?",
    check5Title: "What keeps coming back",
    check5Text:
      "A topic that turns into friction again and again is worth a resolution of its own.",
    check5Ask: "What would we do differently the next time it comes up?",
    check6Title: "Thanks and support",
    check6Text:
      "How often you thank and praise each other, and who was there in the hard moments.",
    check6Ask: "What do I want to thank them for before the year ends?",
    check7Title: "The best moments",
    check7Text:
      "When you laughed most and felt closest: what works is worth doing more of.",
    check7Ask: "How do we get more moments like these next year?",
    exampleEyebrow: "Example",
    exampleTitle: "What a reading looks like",
    exampleText:
      "A made-up chat in the real layout: resolutions for each of you and for you together, each from something the chat shows.",
    exampleAnswer:
      "Your chat is warm and full of jokes, but plans keep slipping. Four resolutions for next year: which one do you start with?",
    exampleVibe: "Lots of laughs, too many postponed plans",
    exampleSummary:
      "Two people who clearly enjoy each other, answer fast and joke a lot, and who talked about the same weekend trip six times without booking it.",
    exampleResolution1Title: "Sign up for the half marathon",
    exampleResolution1Text:
      "Mia brought it up in April, May and September. Registration opens in January.",
    exampleResolution2Title: "Write first one evening a week",
    exampleResolution2Text:
      "Mia started most conversations in the autumn. One evening a week, Sam opens.",
    exampleResolution3Title: "Book the lake weekend",
    exampleResolution3Text:
      "It came up six times between March and October. Pick a date in January.",
    exampleBadge: "Made-up example",
    faqTitle: "Questions about the New Year's check",
    faq1Q: "How does the AI find resolutions in a chat?",
    faq1A:
      "It reads your chat for the seven points above and lists resolutions for each of you and for you together: personal goals you mention in the chat, and goals for how you treat each other. Each comes from something the chat shows. If the chat doesn't show enough, it says so instead of guessing.",
    faq2Q: "Can I send the result to the other person?",
    faq2A:
      "Yes, in a chat between two people. The reading is written about both of you by name rather than to one side, so you can send it to the other person on WhatsApp.",
    faq3Q: "Does it work for friends and family too?",
    faq3A:
      "Yes. The seven checks work for any chat: a partner, a best friend, a parent or a sibling, and group chats too.",
    faq4Q: "Is my chat uploaded?",
    faq4A:
      "Your chat stays on your device. For the reading, only anonymized excerpts are sent to the cloud AI (names of everyone in the chat replaced; phone numbers, emails, links and IBANs removed), and our AI provider doesn't train on them.",
    faq5Q: "Is it free?",
    faq5A:
      "No: the New Year's reading is part of Pro ({price}/month) and Ultra. The chat statistics stay free, and so does the free preview for the other AI questions.",
    ctaTitle: "Start the new year with a look back, together",
    ctaButton: "Find our resolutions",
    ctaNote: "Part of Pro · About both of you · Anonymized for the AI",
    exampleResolution4Title: "Ask one more question",
    exampleResolution4Text:
      "Good news often got a quick “nice!” and nothing more. One follow-up question turns it into a conversation.",
    privacy2Title: "The statistics stay here",
    privacy2Text:
      "The charts and numbers are counted in your browser. Nothing they read leaves your device.",
    privacy3Title: "Anonymized for the AI",
    privacy3Text:
      "For the reading, only anonymized excerpts go to the cloud AI: names of everyone in the chat replaced; phone numbers, emails, links and IBANs removed. The AI provider doesn't train on them.",
  },
  situationSameFight: {
    navLabel: "Same fight again?",
    seoTitle: "Same Fight Over and Over? Understand Your WhatsApp Chat",
    seoDescription:
      "Why do we keep having the same fight? Let AI read your WhatsApp chat, point to the moments that repeat and suggest how to talk differently. No blame, no verdicts, free on your device.",
    ogTitle: "Why do we keep having the same fight?",
    ogDescription:
      "Let AI read your WhatsApp chat and show the pattern behind the argument you keep having, without deciding who's right.",
    heroEyebrow: "Fighting over text?",
    heroTitle: "Why do we keep having the same fight?",
    heroSubtitle:
      "Drop in your WhatsApp chat and the AI answers one question: how could we communicate better? It points to moments from your own messages and suggests what you could both try, without deciding who's right.",
    heroNote: "Free on-device AI · Cloud AI only gets anonymized excerpts",
    continueButton: "Continue with this chat",
    exportGuide: "How do I export a WhatsApp chat?",
    showEyebrow: "What your chat can show",
    showTitle: "You remember how it felt. Your chat remembers how it went.",
    showText:
      "When you wrote, who wrote first, how long the replies took: these are things WhatsAnalyze really reads and counts in your export.",
    show1Title: "A reading of how you talk",
    show1Text:
      "The AI answers “How could we communicate better?” in a few sentences, pointing to moments from your chat and suggesting what each of you could try.",
    show2Title: "When you write to each other",
    show2Text:
      "A 24-hour heatmap of your chat, and how much of each person's writing happens at night. If your hardest conversations happen late, you'll see how much of your chat runs then.",
    show2Link: "Open the heatmap",
    show3Title: "Who starts the conversations",
    show3Text:
      "After six hours or more of quiet, who writes first? Counted for each of you, as a share of all your conversations.",
    show3Link: "See who starts",
    show4Title: "How quickly you reply",
    show4Text:
      "How long each of you takes to reply on average, and who tends to answer faster.",
    show4Link: "See reply times",
    show5Title: "The longest silences",
    show5Text:
      "The three longest quiet stretches in your chat, when they happened and who wrote first afterwards.",
    show5Link: "See the silences",
    show6Title: "Help with the next message",
    show6Text:
      "After a full reading, ask follow-up questions about your chat, or paste a message you're about to send and get a calmer, clearer version in your own voice.",
    exampleEyebrow: "An example",
    exampleTitle: "What a reading can look like",
    exampleText:
      "Made up for this page so you can see the shape of it: the AI names a pattern, points to moments and suggests a next step for both of you.",
    exampleBadge: "Example · Nora and Tom are fictional",
    exampleVibe: "Close, with one recurring snag",
    exampleSummary:
      "Nora and Tom write to each other all day, mostly about plans, dinner and friends. The tone is warm and teasing, with one tension that keeps coming back: last-minute changes of plan. It usually settles by the next morning.",
    exampleAnswer:
      "Your disagreements tend to start the same way: a plan changes late in the day, one of you hears about it by text, and the replies get shorter from there. Nora usually asks a direct question and Tom answers with a joke, which each of you seems to read differently. The exchanges that settle quickly are the ones where someone says how it felt (“I was looking forward to tonight”) rather than what went wrong. You could agree to settle plans earlier in the day, and when a thread starts repeating itself, suggest a call instead.",
    exampleDynamic1Title: "Evenings run hot",
    exampleDynamic1Text:
      "The back-and-forth that goes in circles mostly happens after 11 pm, when you both reply in short bursts.",
    exampleDynamic2Title: "Both of you reach back out",
    exampleDynamic2Text:
      "After a quiet day, Tom usually writes first with a joke, and Nora picks it up with a question about his day.",
    exampleDraft: "Forget it. You always do this.",
    exampleRewrite:
      "I was really looking forward to tonight, so I'm disappointed. Can we pick another evening this week?",
    exampleWhy:
      "Why: “You always” tends to restart the same argument in this chat. Saying how you feel and offering a next step gives Tom something to answer.",
    limitsEyebrow: "Honest limits",
    limitsTitle: "What it can and can't tell you",
    limit1Title: "Patterns, not verdicts",
    limit1Text:
      "The AI points to moments and suggests what to try. It doesn't decide who's right or who's to blame, and it isn't therapy or professional advice.",
    limit2Title: "Only what's in the chat",
    limit2Text:
      "Calls, tone of voice and what happened in person aren't in an export, and AI can misread irony or context. Take it as one perspective and check it against what you know.",
    limit3Title: "A short chat says little",
    limit3Text:
      "A few dozen messages or one bad week isn't a pattern. The more history your export covers, the more there is to go on. When there isn't enough, the AI is asked to say so.",
    privacyEyebrow: "Private by default",
    privacyTitle: "Their messages are in there too",
    privacyText:
      "A chat holds the other person's words as well as yours, so here is exactly where it goes.",
    privacy1Title: "Saved on this device only",
    privacy1Text:
      "By default your chat is kept in this browser, on this device, so you can come back to it. You can choose not to keep it, or forget it whenever you like.",
    privacy2Title: "Stats and on-device AI stay here",
    privacy2Text:
      "The statistics and the on-device AI run in your browser. Nothing they read leaves your device.",
    privacy3Title: "Anonymized for the cloud",
    privacy3Text:
      "If you choose the cloud AI, the free preview included, only anonymized excerpts are sent: names of everyone in the chat replaced; phone numbers, emails, links and IBANs removed. The AI provider doesn't train on them.",
    supportEyebrow: "When it's more than an argument",
    supportTitle: "If arguments leave you afraid",
    supportText:
      "If someone threatens you, controls you or makes you feel unsafe, a chat analysis isn't the help you need, and you don't have to deal with it alone. When a chat or a message points to abuse, threats or self-harm, the AI coach is built to stop and point you to support instead.",
    supportLink: "Find a helpline in your country",
    faqTitle: "Frequently asked questions",
    faq1Q: "Why do we keep having the same fight?",
    faq1A:
      "Often the topic changes but the way it unfolds doesn't: the same kind of moment sets it off, and each of you answers the way you did last time. This page can't tell you why for certain, but your chat can show when it tends to happen and how the messages go, which gives you something concrete to talk about together.",
    faq2Q: "Will it tell me who's right?",
    faq2A:
      "No. It's built to show the pattern, not to pick a winner. The AI is asked how you could communicate better, and it answers with moments from your chat and ideas for both of you. It doesn't judge anyone, and it can misread context.",
    faq3Q: "Can it help me write the next message?",
    faq3A:
      "Yes. Below a reading, “Help me reply” takes a message you're about to send and suggests a calmer, clearer version that keeps what you mean, with a short note on what changed. You decide what to send. After an on-device reading it runs on your device for free; after the free cloud preview you get a few free replies a day, and Pro gives you more.",
    faq4Q: "Is it free?",
    faq4A:
      "The statistics and the on-device AI reading are free, with no account, and so are the follow-up questions after an on-device reading. Without a subscription you can also try a short free cloud preview, with a few free coach replies a day. The full cloud reading and more cloud replies each day are part of Pro ({price}/month).",
    faq5Q: "Is my chat uploaded?",
    faq5A:
      "Not for the statistics or the on-device AI: they run in your browser, and nothing they read leaves your device. By default the chat is saved in this browser so you can come back to it; you can choose not to keep it, or forget it at any time. If you choose the cloud AI, only anonymized excerpts are sent (names of everyone in the chat replaced; phone numbers, emails, links and IBANs removed), and our AI provider doesn't train on them. You can see exactly what would be sent before you start.",
    faq6Q: "Does it work for fights with friends or family too?",
    faq6A:
      "Yes. Any WhatsApp chat you export works, whether it's with a partner, a friend, a parent or a sibling, and group chats too. The AI describes how the people in it talk to each other, whoever they are.",
    faq7Q: "How much chat does it need?",
    faq7A:
      "The more history, the better. A few dozen messages or a single rough week won't show a pattern. Export the whole chat without media; a long chat is fine.",
    ctaTitle: "See the pattern, then talk about it together",
    ctaButton: "Read my chat",
    ctaNote: "Free on your device · No account · No verdicts",
    disclaimer:
      "WhatsAnalyze is independent and not affiliated with WhatsApp or Meta. An AI reading is one perspective to reflect on, not therapy or professional advice.",
  },
  pageNameInactivity: "WhatsApp Inactivity & Last Message Tracker",
  toolsMessageCounter: {
    seoTitle: "WhatsApp Message Counter & Chat Statistics – WhatsAnalyze",
    seoDescription:
      "Free WhatsApp statistics: messages per person, each person's share, messages a day, lines, and your busiest day. Counted in your browser, nothing uploaded.",
    ogTitle: "WhatsApp Message Counter & Chat Statistics – WhatsAnalyze",
    ogDescription:
      "Free WhatsApp statistics: messages per person, each person's share, messages a day, lines, and your busiest day. Counted in your browser, nothing uploaded.",
    heroEyebrow: "Free WhatsApp Tool",
    heroTitle: "WhatsApp Message & Line Counter",
    heroSubtitle: "See who texts most and when.",
    heroNote: "Free · No account needed",
    reportEyebrow: "Live Chat Metrics",
    reportTitle: "Message Volume & Line Distribution",
    reportText:
      "Calculated directly from your WhatsApp export in your browser's local memory.",
    metricTotalMessages: "TOTAL MESSAGES",
    metricTotalLines: "TOTAL LINES",
    metricDailyAverage: "MESSAGES / DAY",
    metricBusiestDay: "BUSIEST CHAT DAY",
    captionMessagesOverDays: "Over {days} total days",
    captionLinesPerMsg: "Avg {avg} lines per message",
    captionLinesPerMsgOne: "One line per message",
    captionDailyAvg: "Daily messaging pace",
    captionDayRecord: "{count} messages sent",
    participantsTitle: "Participant Message & Speech Shares",
    participantsCount: "{count} PARTICIPANTS",
    colParticipant: "Participant",
    colMessages: "Messages",
    colShare: "Share",
    colLines: "Lines",
    colChars: "Characters",
    hookEyebrow: "Beyond Basic Counters",
    hookTitle: "Ready for Word Clouds, Timelines & Wrapped?",
    hookText:
      "WhatsAnalyze converts your entire chat into comprehensive charts, sentiment trends, and an Instagram-story style Wrapped review. 100% private in your browser.",
    hookButton: "Launch Full WhatsApp Analyzer →",
    hookNote: "Instant transition · No re-upload required · Free",
    stepsEyebrow: "Step-by-Step Guide",
    stepsTitle: "How to Count Messages in Your Chat",
    step1Title: "Export Your WhatsApp Chat",
    step1Text:
      "Open WhatsApp, go to the chat settings, select 'Export Chat' and tap 'Without Media'.",
    step2Title: "Drop Your File Here",
    step2Text:
      "Drop the exported .txt or .zip file in the dropzone above. Parsing executes locally in milliseconds.",
    step3Title: "View Message Volumes",
    step3Text:
      "Inspect message shares per person, total line counts, and all-time record chat days immediately.",
    guideLink: "Detailed WhatsApp Export Guide",
    faqTitle: "Frequently Asked Questions",
    faq1Q: "Can this count messages in large group chats?",
    faq1A:
      "Yes. The counter supports 1-on-1 chats and group chats with dozens of participants and hundreds of thousands of messages.",
    faq2Q: "How are multi-line messages counted?",
    faq2A:
      "Single messages sent with multiple line breaks are accurately separated into message units and total text line counts.",
    faq3Q: "Is my chat data uploaded to any server?",
    faq3A:
      "Never. All parsing runs entirely inside your browser's local memory. No text or data leaves your computer or phone.",
    faq4Q: "Does it support both Android and iPhone exports?",
    faq4A:
      "Yes. All standard date and timestamp formats from iOS, Android, and WhatsApp Web are automatically recognized.",
    ctaTitle: "Ready to Count Your Chat Messages?",
    ctaButton: "Count Your Messages Now",
    ctaNote: "100% Private · Zero Server Upload · No Registration Required",
    disclaimer:
      "WhatsAnalyze is an independent open-source project and is not affiliated with, endorsed by, or sponsored by WhatsApp or Meta.",
  },
  situationTextingFirst: {
    navLabel: "Always texting first?",
    seoTitle: "Always Texting First? See Who Starts Your WhatsApp Chats",
    seoDescription:
      "Am I always the one texting first? See who starts your WhatsApp conversations and how fast each of you replies, side by side. Free, and counted on your device.",
    heroEyebrow: "Who starts the conversation",
    heroTitle: "Always the one texting first?",
    heroSubtitle: "Compare how quickly you each reply.",
    heroNote: "Free · No account needed",
    offerLabel: "Ask who puts in more effort in your chat with {name}",
    resultsEyebrow: "Your chat in numbers",
    resultsTitle: "Who starts, and how fast each of you replies",
    resultsText:
      "Read the two together. Starting fewer conversations but replying within minutes is effort too.",
    resultsFew:
      "Conversations so far: {count}. That's too few to read much into yet.",
    resultsHow:
      "A conversation counts as started by whoever writes first after at least six hours of quiet. Reply time is the average time each person takes to answer someone else, counting answers within a day.",
    numbersStarted: "of conversations started",
    numbersStartedOf: "{count} of {total} conversations",
    numbersReply: "Average reply",
    numbersNoReplies: "No replies yet",
    numbersLast: "Last message",
    numbersMessages: "Messages",
    numbersMore: "Others in this chat: {count}",
    nextTitle: "Want more than the timestamps?",
    nextText:
      "The AI can read the messages themselves and answer “Who puts more effort into this chat?” Your chat is already open, so there's nothing to upload again.",
    nextButton: "Ask who puts in more effort",
    nextNote:
      "Free on your device, or as a free cloud preview that sends only anonymized excerpts.",
    showEyebrow: "What your chat can show",
    showTitle: "The numbers behind the feeling",
    showText: "All of it is counted from your exported chat, in your browser.",
    show1Title: "Who starts conversations",
    show1Text:
      "Each person's share of the conversations and how many they started. A new conversation begins after six hours of quiet.",
    show2Title: "How fast each of you replies",
    show2Text:
      "Each person's average reply time, right next to their share, so starting less and answering quickly both show.",
    show3Title: "Who wrote last, and when",
    show3Text:
      "When each of you last sent a message, and how many messages each of you has written.",
    show4Title: "What the messages say",
    show4Text:
      "If you want more, the AI reads the chat itself and answers “Who puts more effort into this chat?” in plain words.",
    exampleEyebrow: "An example",
    exampleTitle: "Mia starts more. Leo replies faster.",
    exampleText:
      "Two made-up people, to show how to read the numbers. Mia starts about two thirds of their conversations; Leo usually answers within minutes. Neither number says who cares more.",
    exampleCaption: "Example · Mia and Leo are made up",
    exampleVibe: "Easy, everyday back-and-forth",
    exampleSummary:
      "Mia and Leo write most days: weekend plans, stories from work and a running joke about Leo's houseplants.",
    exampleAnswer:
      "Both, in different ways. Mia opens most conversations, often with a plan or a question about Leo's day. Leo starts fewer, but answers within minutes and asks the follow-up questions that keep a conversation going. If Mia would like Leo to reach out first more often, that's worth saying. The chat can't settle it for them.",
    limitsEyebrow: "Honest limits",
    limitsTitle: "Who texts first isn't the whole story",
    limitsText:
      "The numbers show a pattern in one chat. They can't measure how much someone cares, and they can't tell you whether a friendship or relationship is one-sided.",
    limit1Title: "People have different styles",
    limit1Text:
      "Some people plan and reach out. Others rarely start but reply quickly and warmly. Both are part of keeping in touch.",
    limit2Title: "Life happens outside the chat",
    limit2Text:
      "Work hours, time zones, calls and time spent together don't show up in a WhatsApp export.",
    limit3Title: "Patterns, not verdicts",
    limit3Text:
      "A share of 70% describes what happened in this chat. What it means is yours to decide, and maybe to talk about.",
    limit4Title: "A short chat says little",
    limit4Text:
      "A few weeks or a few dozen conversations can tip either way. The longer the chat, the more the numbers mean.",
    supportTitle: "When it's about more than a chat",
    privacyEyebrow: "Private by design",
    privacyTitle: "Your chat stays yours",
    privacy1Title: "Counted on your device",
    privacy1Text:
      "The numbers are worked out in your browser. Your chat isn't sent anywhere to count them.",
    privacy2Title: "Saved here, if you like",
    privacy2Text:
      "By default your chat is saved only on this device, so you can come back without a new upload. Tap “Don't keep” to undo that, or forget it whenever you like.",
    privacy3Title: "AI on your terms",
    privacy3Text:
      "With the on-device AI, your chat never leaves your device. The free cloud preview sends only anonymized excerpts (names of everyone in the chat replaced; phone numbers, emails, links and IBANs removed), and the AI provider doesn't train on them.",
    stepsTitle: "How to check your chat",
    step1Title: "Export the chat",
    step1Text:
      "In WhatsApp, open the chat, tap its name at the top, then “Export chat” and “Without media”.",
    step2Title: "Drop it in",
    step2Text:
      "Drop the file into the box at the top of this page, or pick it. It's read in your browser.",
    step3Title: "Read both numbers",
    step3Text:
      "Look at who starts and how fast each of you replies together. Ask the AI for the story behind them if you like.",
    stepsGuide: "Detailed export guide for iPhone and Android",
    faqTitle: "Frequently asked questions",
    faq1Q: "How can I tell if I'm always the one texting first?",
    faq1A:
      "Export the WhatsApp chat and drop it into the box on this page. It counts who wrote first in each conversation and shows each person's share next to how quickly they reply. A new conversation starts whenever someone writes after at least six hours of quiet.",
    faq2Q: "Does always texting first mean it's a one-sided friendship?",
    faq2A:
      "Not on its own. Some people like to start conversations, others are better at answering, and work, time zones and time spent together matter too. The numbers help you see a pattern. Whether it feels fair is something only the two of you can work out.",
    faq3Q: "What counts as starting a conversation?",
    faq3A:
      "The first message of the chat, and every message sent after at least six hours without any messages. Reply time is the average time each person takes to answer someone else, counting answers within a day.",
    faq4Q: "Is my chat uploaded?",
    faq4A:
      "Not for the numbers: they're counted in your browser. Your chat is saved only on this device by default, and you can undo that. If you ask the AI, the on-device AI keeps everything on your device, and the free cloud preview sends only anonymized excerpts (names of everyone in the chat replaced; phone numbers, emails, links and IBANs removed). The AI provider doesn't train on them.",
    faq5Q: "Does it work with friends, family and group chats?",
    faq5A:
      "Yes, with any WhatsApp chat you can export. In a group, everyone gets their own share of conversations started and their own reply time.",
    faq6Q: "Is it free?",
    faq6A:
      "The numbers on this page are free and need no account. The AI reading is free on your device, and the cloud AI has a free preview. The full cloud report is part of WhatsAnalyze Pro ({price}/month).",
    ctaTitle: "See who starts the conversations in your chat",
    ctaButton: "Check my chat",
    ctaNote: "Free · No account · Counted on your device",
    disclaimer:
      "WhatsAnalyze shows patterns in a chat, not verdicts about people or relationships. It is an independent open-source project and is not affiliated with, endorsed by, or sponsored by WhatsApp or Meta.",
  },
  toolsWordCounter: {
    seoTitle: "WhatsApp Word & Vocabulary Counter – WhatsAnalyze",
    seoDescription:
      "Discover total word counts, vocabulary richness, average message lengths, and top used words in your WhatsApp chats 100% privately in your browser.",
    ogTitle: "WhatsApp Word & Vocabulary Counter – WhatsAnalyze",
    ogDescription:
      "Analyze word counts, unique vocabulary, and most frequent words in your WhatsApp chats without uploading data.",
    heroEyebrow: "Free WhatsApp Tool",
    heroTitle: "WhatsApp Word & Vocabulary Counter",
    heroSubtitle: "See how many distinct words you use and which come up most.",
    heroNote: "Free · No account needed",
    reportEyebrow: "Vocabulary Metrics",
    reportTitle: "Chat Vocabulary & Word Analysis",
    reportText:
      "Computed directly from your conversation in your browser's local memory.",
    metricTotalWords: "TOTAL WORDS",
    metricUniqueWords: "UNIQUE VOCABULARY",
    metricAvgWords: "AVG WORDS / MESSAGE",
    metricLongestMessage: "LONGEST MESSAGE",
    captionUniqueRatio: "{count} distinct words used",
    captionAvgPace: "Average sentence length",
    captionLongestBy: "By {author} ({words} words)",
    topWordsTitle: "Most Frequently Used Words",
    topWordsSubtitle: "Automatic stopword filtering applied",
    participantsTitle: "Vocabulary Breakdown by Participant",
    participantsCount: "{count} PARTICIPANTS",
    colParticipant: "Participant",
    colWords: "Words",
    colUniqueWords: "Unique Words",
    colAvgWords: "Avg Words/Msg",
    colShare: "Share",
    hookEyebrow: "Beyond Word Counts",
    hookTitle: "Explore Full Word Clouds & Sentiment Insights",
    hookText:
      "WhatsAnalyze generates full visual word clouds, 24h activity curves, and annual Wrapped stories for your conversations. 100% private.",
    hookButton: "Launch Full WhatsApp Analyzer →",
    hookNote: "Instant transition · No re-upload required · Free",
    stepsEyebrow: "Step-by-Step Guide",
    stepsTitle: "How to Count Words in Your WhatsApp Chat",
    step1Title: "Export Your WhatsApp Chat",
    step1Text:
      "Open your chat, tap the contact or group name, choose 'Export Chat' and tap 'Without Media'.",
    step2Title: "Drop Your Chat File",
    step2Text:
      "Drop the .txt or .zip export in the dropzone above. Vocabulary is parsed locally in milliseconds.",
    step3Title: "Discover Your Vocabulary",
    step3Text:
      "Inspect your top words, total word counts, and who writes the longest messages.",
    guideLink: "Detailed WhatsApp Export Guide",
    faqTitle: "Frequently Asked Questions",
    faq1Q: "How are unique words and vocabulary richness measured?",
    faq1A:
      "Every distinct word used across the chat is identified and counted, reflecting the breadth of your active vocabulary.",
    faq2Q: "Are common words like 'the', 'and', or 'in' filtered out?",
    faq2A:
      "Yes. The top words section filters out common grammatical stopwords to highlight the most meaningful words you use.",
    faq3Q: "Does any chat text leave my browser?",
    faq3A:
      "No. All text parsing, tokenization, and frequency counts happen locally inside your browser's memory.",
    faq4Q: "Can I analyze chats in languages other than English?",
    faq4A:
      "Yes. The vocabulary counter processes conversations in English, German, Spanish, French, Portuguese, Italian, and many others.",
    ctaTitle: "Ready to Analyze Your Chat's Vocabulary?",
    ctaButton: "Count Your Words Now",
    ctaNote: "100% Private · Zero Server Upload · No Registration Required",
    disclaimer:
      "WhatsAnalyze is an independent open-source project and is not affiliated with, endorsed by, or sponsored by WhatsApp or Meta.",
  },
  situationLosingInterest: {
    navLabel: "Are they losing interest?",
    appName: "WhatsApp reply time and silence check",
    seoTitle: "Losing Interest or Just Busy? Check Your WhatsApp Reply Times",
    seoDescription:
      "Replies getting slower? Texting less than before? See each person's average WhatsApp reply time, the longest silences and who writes first. Free and private, on your device.",
    heroEyebrow: "Replies getting slower?",
    heroTitle: "Are they losing interest?",
    heroSubtitle:
      "Slower replies, fewer messages, longer silences: it's easy to fear the worst. Your chat's own timestamps show what actually changed, and when, so you can look at it calmly before drawing conclusions.",
    heroNote: "Free · No account needed",
    offerLabel: "Ask the AI about your chat with {name}",
    resultEyebrow: "Your chat",
    resultTitle: "What your chat shows",
    resultText:
      "Counted on your device from when each message was sent. Patterns, not a verdict.",
    resultNowLabel: "Where things stand",
    resultNow: "The last message was {time}, from {name}.",
    resultNowNote:
      "Counted up to today. If you exported the chat a while ago, it will look quieter than it is.",
    status_active: "There have been messages in the last two days.",
    status_dormant:
      "It's been quiet for a few days, which is common in a busy week.",
    status_inactive: "It's been quiet for more than a week.",
    status_ghosted: "It's been quiet for more than a month.",
    resultPeopleTitle: "Person by person",
    resultReply: "Average reply",
    resultReplyNone: "Too few replies",
    resultStarted: "Wrote first",
    resultMessages: "Messages",
    resultMorePeople: "And {count} more people in this group.",
    resultPeopleNote:
      "Average reply: how long someone takes to answer the other, counting only replies within a day. Wrote first: how often someone picked the chat back up after six hours or more of quiet.",
    resultGapsTitle: "The longest quiet stretches",
    resultGapEnded: "{name} wrote first afterwards",
    resultSpan: "{count} messages over {days} days",
    resultAiButton: "Ask the AI about this chat",
    resultAiNote:
      "It answers “Is there anything I should be worried about?” and asks which one is you first. You won't need to add the chat again.",
    resultTimelineLink: "See your messages over time",
    showEyebrow: "What your chat can show",
    showTitle: "The facts behind the feeling",
    showText:
      "Everything here is counted from your export. Nothing is guessed.",
    show1Title: "Reply times, for each of you",
    show1Text:
      "How long each of you takes on average to answer the other. Only replies within a day count, so one long silence doesn't skew it.",
    show2Title: "The longest quiet stretches",
    show2Text:
      "The three longest silences in the chat, when they happened, and who wrote first afterwards.",
    show3Title: "Who writes first",
    show3Text:
      "After six hours or more without a message, who picks the conversation back up, as a share for each of you.",
    show4Title: "Where things stand today",
    show4Text: "When the last message was sent, and by whom.",
    show5Title: "Messages over time",
    show5Text:
      "The full analyzer draws your messages day by day, from the first to the last, so you can see whether things changed, and when.",
    show5Link: "Open the analyzer",
    exampleEyebrow: "An example",
    exampleTitle: "How Sam and Alex's chat reads",
    exampleText:
      "Made-up numbers for two fictional people, shown the way your own chat will be.",
    exampleBadge: "Example · Sam and Alex are fictional",
    exampleReadingTitle: "Reading it calmly",
    exampleNote1:
      "Alex takes longer to reply on average, and still starts almost half of their conversations. Slower and less interested aren't the same thing.",
    exampleNote2:
      "The longest silence was four days in August. A trip? A busy week? The numbers can't say, and they don't pretend to.",
    exampleNote3:
      "Nothing here says how either of them feels. If Sam is wondering, talking to Alex will tell them more than any chart.",
    limitsEyebrow: "Before you read too much into it",
    limitsTitle: "Slower replies usually have ordinary reasons",
    limitsText:
      "A busy month at work, exams, a holiday, a stressful week, a new habit like muting notifications: all of them show up in a chat as slower replies and longer pauses.",
    limit1Title: "Patterns, not verdicts",
    limit1Text:
      "The numbers show when and how often there were messages, never why. They can't tell you what anyone feels or intends.",
    limit2Title: "A short chat says little",
    limit2Text:
      "With only a few weeks of messages, one busy week moves every average. The longer the chat, the more the numbers mean.",
    limit3Title: "A chat isn't the whole picture",
    limit3Text:
      "Calls, time spent together and other apps don't appear in an export. Texting less can simply mean talking more somewhere else.",
    limit4Title: "Talking beats counting",
    limit4Text:
      "If something feels different, a kind “Is everything OK? I've missed talking to you” usually tells you more than any statistic, and it lands better without the numbers as evidence.",
    supportTitle: "If this is weighing on you, or you don't feel safe",
    aiEyebrow: "A second read",
    aiTitle: "Ask the AI what it sees",
    aiText:
      "Timestamps only go so far. The AI reads the messages themselves and answers one question: “Is there anything I should be worried about?” It asks which one is you first, and remembers it for next time.",
    aiCard1Title: "Free, on your device",
    aiCard1Text:
      "The on-device AI runs in your browser. Your chat doesn't leave your device.",
    aiCard2Title: "Or a free cloud preview",
    aiCard2Text:
      "Only anonymized excerpts are sent: the names of everyone in the chat are replaced, and phone numbers, emails, links and bank account numbers (IBANs) are removed. The AI provider doesn't train on them.",
    aiCard3Title: "There when you come back",
    aiCard3Text:
      "Your chat is saved on this device, so you can open it again later without a new upload. Choose “Don't keep” if you'd rather it wasn't.",
    aiButton: "Ask the AI",
    faqTitle: "Questions people ask",
    faq1Q: "Do slower replies mean someone is losing interest?",
    faq1A:
      "Not on their own. Replies slow down for all kinds of reasons: work, exams, travel, health, stress, or simply a new phone habit. The numbers show what changed and when. Only the other person can tell you why.",
    faq2Q: "How is the average reply time worked out?",
    faq2A:
      "Each time one of you answers the other within 24 hours, the time between the two messages counts as a reply, and the average of those is shown for each person. Pauses longer than a day count as quiet stretches instead.",
    faq3Q: "Can I see whether replies got slower recently?",
    faq3A:
      "This page shows averages for the whole chat, plus when the longest silences were. To see how the number of messages changed over time, open the full analyzer: its timeline shows your messages day by day, from the first to the last.",
    faq4Q: "Is my chat uploaded anywhere?",
    faq4A:
      "No. The numbers on this page are worked out in your browser, on your device. The chat is saved on this device so you can open it again later, and you can choose not to keep it, or forget it, at any time. Only if you choose the cloud AI, its free preview included, are anonymized excerpts sent: names of everyone in the chat replaced, and phone numbers, emails, links and bank account numbers (IBANs) removed. The AI provider doesn't train on them.",
    faq5Q: "Should I show them these numbers?",
    faq5A:
      "We'd suggest starting with how you feel instead. Statistics can sound like an accusation, while a simple “I've missed talking to you, is everything OK?” invites an honest answer.",
    faq6Q: "Which chats work?",
    faq6A:
      "Any WhatsApp chat you export, from iPhone or Android, one-on-one or group, in any language. Export it without media and drop the .zip or .txt file into the box at the top of this page.",
    ctaTitle: "See what actually changed",
    ctaButton: "Check your chat",
    ctaNote: "Free · No account · Worked out on your device",
    disclaimer:
      "WhatsAnalyze is an independent project and isn't affiliated with WhatsApp or Meta. The numbers describe patterns in a chat. They can't tell you what anyone feels or intends, and they're no substitute for talking to each other.",
  },
  toolsChatHeatmap: {
    seoTitle: "WhatsApp Peak Chat Hours & 24h Heatmap – WhatsAnalyze",
    seoDescription:
      "Analyze when your WhatsApp chats peak throughout 24 hours. Compare day vs night talk patterns and busiest days 100% privately in your browser.",
    ogTitle: "WhatsApp Peak Chat Hours & 24h Heatmap – WhatsAnalyze",
    ogDescription:
      "Discover peak chat hours and day vs night messaging distribution in your WhatsApp conversations without uploading data.",
    heroEyebrow: "Free WhatsApp Tool",
    heroTitle: "WhatsApp Peak Chat Hours & 24h Heatmap",
    heroSubtitle:
      "Find your busiest hours and see how often you text at night.",
    heroNote: "Free · No account needed",
    reportEyebrow: "Activity Metrics",
    reportTitle: "24-Hour Activity & Heatmap Report",
    reportText:
      "Computed directly from your conversation timestamps in your browser's local memory.",
    metricPeakHour: "PEAK CHAT HOUR",
    metricPeakDay: "MOST ACTIVE DAY",
    metricDaytime: "DAYTIME ACTIVITY",
    metricNighttime: "NIGHTTIME ACTIVITY",
    captionPeakCount: "{count} messages in peak hour",
    captionPeakDayPct: "{pct}% of all messages",
    captionDayHours: "6:00 AM – 10:00 PM",
    captionNightHours: "10:00 PM – 6:00 AM",
    chartTitle: "24-Hour Messaging Activity Distribution",
    chartSubtitle: "Total messages sent by hour of the day",
    participantsTitle: "Day vs. Night Split by Participant",
    participantsCount: "{count} PARTICIPANTS",
    colParticipant: "Participant",
    colPeakHour: "Peak Hour",
    colDayShare: "Daytime Share",
    colNightShare: "Nighttime Share",
    colTotal: "Total Messages",
    hookEyebrow: "Beyond Activity Hours",
    hookTitle: "Explore Full 365-Day Timelines & Response Speeds",
    hookText:
      "WhatsAnalyze transforms your entire conversation into interactive charts, response metrics, and an annual Wrapped story. 100% private in your browser.",
    hookButton: "Launch Full WhatsApp Analyzer →",
    hookNote: "Instant transition · No re-upload required · Free",
    stepsEyebrow: "Step-by-Step Guide",
    stepsTitle: "How to Analyze Your Chat's Activity Hours",
    step1Title: "Export Your WhatsApp Chat",
    step1Text:
      "Open your chat, tap the contact or group name, choose 'Export Chat' and tap 'Without Media'.",
    step2Title: "Drop Your File Here",
    step2Text:
      "Drop the .txt or .zip file in the dropzone above. Timestamp breakdown occurs in milliseconds.",
    step3Title: "View 24h Heatmaps",
    step3Text:
      "Inspect your peak hours, day vs. night patterns, and discover who texts late into the night.",
    guideLink: "Detailed WhatsApp Export Guide",
    faqTitle: "Frequently Asked Questions",
    faq1Q: "How are daytime and nighttime hours defined?",
    faq1A:
      "Daytime is defined as 6:00 AM to 10:00 PM (06:00–21:59). Nighttime covers 10:00 PM to 6:00 AM (22:00–05:59).",
    faq2Q: "Does the tool adjust for different time zones?",
    faq2A:
      "Timestamps in exported chat logs reflect the time zone of the device that created the export.",
    faq3Q: "Can I see which participant texts the most at night?",
    faq3A:
      "Yes. The breakdown table details the exact daytime vs nighttime percentage for every participant.",
    faq4Q: "Are timestamps or chat files sent to any server?",
    faq4A:
      "No. All calculation runs locally in your browser. No files or timestamps ever leave your device.",
    ctaTitle: "Ready to Discover Your Peak Chat Hours?",
    ctaButton: "Analyze Chat Hours Now",
    ctaNote: "100% Private · Zero Server Upload · No Registration Required",
    disclaimer:
      "WhatsAnalyze is an independent open-source project and is not affiliated with, endorsed by, or sponsored by WhatsApp or Meta.",
  },
  situationWhatToReply: {
    exampleCtaButton: "Upload the whole chat",
    exampleStart: "Get your reply now",
    forLabel: "Who is it from?",
    for_partner: "Partner",
    for_friend: "Friend",
    for_family: "Family",
    for_work: "Work",
    for_other: "Other",
    exampleWholeChat: "With the whole chat",
    againText:
      "This reply only knew one message. With the whole chat it knows what happened between you and how you usually write.",
    wholeChat1: "More precise: it knows what happened between you",
    wholeChat2: "In your style: it writes the way you usually write",
    wholeChat3: "A better fit: it knows how they react",
    upsellTitle: "Upload the whole chat instead?",
    upsellYes: "Yes, upload my chat",
    upsellNo: "No, just this message",
    pastePro: "More replies with Pro",
    pasteAgain: "Another version",
    pasteCopied: "Copied ✓",
    pasteCopy: "Copy",
    pasteDraftToggle: "I already have a draft",
    pasteMessageLabel: "The message(s) you got",
    pasteMessagePlaceholder: "Paste the message here",
    pasteDraftLabel: "Your draft (optional)",
    pasteDraftPlaceholder: "What you'd like to say, roughly",
    pasteButton: "Suggest a reply",
    mode_paste: "Paste a message",
    mode_chat: "Whole chat",
    chatMessages: "{n} messages",
    chatChange: "Change",
    pasteThinking: "Writing a reply…",
    pasteNote:
      "Senders' names, numbers, emails and links are removed first. A few free replies a day.",
    navLabel: "What should I reply?",
    seoTitle:
      "What Should I Reply? Paste the Message, Get a Reply – WhatsAnalyze",
    seoDescription:
      "Paste the message you got and get a suggested reply right away, no chat export needed. Add your draft and the AI makes it calmer and clearer. For a reply that knows your whole WhatsApp chat, drop the chat.",
    ogTitle: "What should I reply? Paste the message, get a reply",
    ogDescription:
      "Paste the message you got and get a suggested reply right away, no chat export needed. Add your draft and the AI makes it calmer and clearer. For a reply that knows your whole WhatsApp chat, drop the chat.",
    heroTitle: "What should I reply?",
    heroSubtitle: "Paste the message and get a reply you can send.",
    offerChat: "Get help replying to {name}",
    offerGroup: "Get help replying in {name}",
    exampleBadge: "Examples · everyone in them is fictional",
    exampleHeading: "What a reply can look like",
    exampleReplyLabel: "Suggested reply",
    faqTitle: "Questions about getting help with a reply",
    privacyLine:
      "Your chat is read in your browser and saved only on this device.",
    faq1Q: "Can AI tell me what to reply?",
    faq1A:
      "Yes. Paste the message you got and get a reply you can send, with a short note on why. Add your draft, and you get it back calmer and clearer.",
    faq2Q: "Is it free?",
    faq2A:
      "Yes: a few replies to a pasted message are free every day, and a few replies from the whole chat too. Pro ({price} a month) gives you more.",
    faq3Q: "Is my message or chat uploaded?",
    faq3A:
      "From a paste, only the message and your draft are sent, with senders' names, numbers, emails and links removed first. A whole chat is read in your browser, and only anonymized excerpts go to the cloud AI, whose provider doesn't train on them. To keep it off this device, choose “{dontKeep}” in “{chat}”.",
    faq4Q: "What if the message is about something serious?",
    faq4A:
      "If a message or your draft points to abuse, threats or self-harm, no reply is written. {support}",
    faq5Q: "Do I need to export the chat?",
    faq5A:
      "No. Paste the message and get a reply right away. Upload the whole chat if you want replies in your style that know what happened between you.",
    ctaTitle: "Find the words, then make them yours",
    ctaButton: "Paste a message",
    disclaimer:
      "WhatsAnalyze is an independent project, not affiliated with WhatsApp or Meta. The coach's suggestions are for reflection, not professional advice.",
  },
  pageNameMessages: "WhatsApp Message & Line Counter",
  pageNameWords: "WhatsApp Word & Vocabulary Counter",
  pageNameHeatmap: "WhatsApp Peak Chat Hours & 24h Heatmap",
  // The chat viewer (pages/tools/chat-viewer.vue)
  toolsChatViewer: {
    seoTitle: "WhatsApp Chat Viewer: Open, Read and Search a Chat Export",
    seoDescription:
      "Open an exported WhatsApp chat (.txt or .zip) and read it like in the app. Search every message, filter by person or date. Free, on your device.",
    heroTitle: "Open and read an exported WhatsApp chat",
    heroSubtitle:
      "Drop the .txt or .zip. Read it like in the app, search it and jump to any day.",
    chatLabel: "Messages in this chat",
    search: "Search this chat",
    clearSearch: "Clear search",
    searching: "Searching…",
    hits: "{current} of {total}",
    noHits: "No matches",
    next: "Next match",
    previous: "Previous match",
    showList: "Show list",
    hideList: "Hide list",
    results: "Search results",
    filter: "Filter",
    person: "Person",
    everyone: "Everyone",
    from: "From",
    to: "To",
    media: "Photos and videos",
    links: "Links",
    voice: "Voice messages",
    documents: "Documents",
    show: "Show messages",
    clearFilters: "Clear filters",
    jump: "Jump to a date",
    count: "{count} messages",
    countFiltered: "{count} of {total} messages",
    wholeChat: "The whole chat as",
    pdf: "PDF",
    court: "For court",
    nothing: "No message with “{query}”",
    nothingFiltered: "No messages match these filters",
    filtersOn: "Only the filtered messages were searched.",
    voiceNotSearched:
      "1 voice message wasn't searched: only text is. | {n} voice messages weren't searched: only text is.",
    featuresTitle: "What you can do with it",
    feature1Title: "Read it like in the app",
    feature1Text:
      "Messages as bubbles with the day above them. Photos and voice messages are there too, if you exported the chat with media.",
    feature2Title: "Find that one message",
    feature2Text:
      "Every match is marked and listed with its sender and date. Tap one to jump there.",
    feature3Title: "Narrow it down",
    feature3Text:
      "Show one person, a period, or only photos, links, voice messages or documents.",
    faqTitle: "Questions about opening a chat",
    faq1Q: "How do I open a WhatsApp chat .txt file?",
    faq1A:
      "Choose the .txt file above, or the .zip as WhatsApp saved it. You don't need to unpack it.",
    faq2Q: "Can I see the photos and voice messages?",
    faq2A:
      "Yes, if you exported the chat with media. Then choose the .zip file: it contains the photos and voice messages. An export without media only has the text.",
    faq3Q: "Is my chat uploaded?",
    faq3A:
      "No. The file is read in your browser. The chat is saved only on this device, so you can open it again, and you can delete it at any time.",
    faq4Q: "Does it only open WhatsApp chats?",
    faq4A:
      "No. It also opens exports from Signal, Telegram, Messenger, Instagram, LINE and KakaoTalk.",
    guideLink: "How to export a WhatsApp chat",
    ctaTitle: "Find the message you're looking for",
    ctaButton: "Open my chat",
    ctaNote: "100% Private · Zero Server Upload · No Registration Required",
    disclaimer:
      "WhatsAnalyze is an independent open-source project and is not affiliated with, endorsed by, or sponsored by WhatsApp or Meta.",
  },
  // "Question first" (utils/questionFirst.js), a preview behind a switch
  questionFirst: {
    heading: "Want to understand someone better?",
    whoTitle: "Who is this chat with?",
    whoText: "Then pick what you want to know.",
    who_crush: "My crush",
    who_partner: "My partner",
    who_ex: "My ex",
    who_friend: "A friend",
    who_family: "Family",
    who_other: "Someone else",
    who_group: "A group chat",
    whatTitle: "What do you want to know?",
    whatText: "Pick up to {n}.",
    proAll: "Pro answers all of them right away.",
    youWant: "You want to know:",
    fileRead:
      "Your file is read on this device. Only if you ask the AI is text from the chat sent.",
    asking: "Asking sends text from the chat to the AI (Anthropic or OpenAI).",
    amount:
      "For a short chat that is the whole text, for a longer one excerpts from all of it.",
    replaced:
      "Before that, your device replaces the names of everyone writing in it, phone numbers, emails and links. Other names in messages stay in.",
    stored: "We don't store your chat, and the provider doesn't train on it.",
    saved:
      "Your chat is saved on this device only, so you can come back to it, and never on our servers. A share link stores an encrypted copy of the results, never the chat itself. You can remove saved chats under “Your chats”.",
    howTitle: "What the AI gets to read",
    cloudCon:
      "Text from your chat leaves your device: our AI provider (Anthropic or OpenAI) processes it",
    choose: "The cloud AI works on any phone and gives the deepest answers.",
    choosePrivate:
      "Prefer that nothing leaves your device? Use private mode below.",
    free_pro: "You've used your {n} free answers, the next one needs Pro.",
    free_tomorrow: "Your next free answer is tomorrow.",
    free_tomorrowLast: "Your last free answer is tomorrow.",
    free_first:
      "One answer is free today, the next one tomorrow and the last one the day after.",
    free_second: "One answer is free today, and one more tomorrow.",
    free_last: "One answer is free today, your last free one.",
    uses: "Asking uses today's free answer. The next one is free tomorrow.",
    usesLast: "Asking uses your last free answer. After that you need Pro.",
    nowWithPro: "With Pro you can ask now.",
    alsoList: "Also on your list",
    messagesTitle: "Your messages over time",
    messagesNote: "Messages per day, counted on your device.",
    startsTitle: "Who texts first",
    startsNote:
      "Conversations each of you started, after at least 6 quiet hours. Counted on your device. The first and last point can cover less time than the others.",
    startsLine: "{name} started {n} of {all} conversations.",
    repliesTitle: "How fast you each reply",
    repliesNote:
      "Typical time to reply, up to 24 hours. Worked out on your device.",
    repliesLine: "{name}: usually {time}",
    needsOwnChat:
      "This question needs your own chat: the sample's answers were written in advance.",
    chartOnly:
      "This alone doesn't answer your question. The AI also reads the messages themselves.",
    aiReads: "To answer this, the AI reads the messages themselves.",
    seeMine: "See my answer",
    getMine: "Get my answer",
    getFree: "Get today's free answer",
    getPro: "Get my answer now with Pro",
    needsYours: "Needs your chat",
    freeToday: "Free today",
    freeTomorrow: "Free tomorrow",
    withPro: "With Pro",
    askThis: "Ask this question now",
    notNow: "Not now",
    sampleCan: "The sample can answer",
    seeAnswer: "See answer",
    yourQuestions: "Your questions",
    answered: "✓ Answered",
    open: "Open",
    androidShare:
      "<span>In the sharing view, save the file, for example to <b>Google Drive</b>, or send it to yourself by <b>email</b>.</span>",
    androidInstall:
      "Optional: add WhatsAnalyze to your Home screen from Chrome's menu, and next time you can share a chat straight to it.",
    q1: "Which of my messages made them happiest?",
    q1_name: "Which of my messages made {name} happiest?",
    q2: "Are they into me?",
    q2_name: "Is {name} into me?",
    q4: "Are they losing interest?",
    q4_name: "Is {name} losing interest?",
    q6: "How can I surprise them?",
    q6_name: "How can I surprise {name}?",
    q7: "How can we talk better?",
    q7_name: "How can {name} and I talk better?",
    q8: "What do we keep fighting about, and how do we stop?",
    q8_name: "What do {name} and I keep fighting about, and how do we stop?",
    q11: "What can I learn from this, and do differently?",
    q12: "How do I get them back?",
    q12_name: "How do I get {name} back?",
    q13: "Should I text them again?",
    q13_name: "Should I text {name} again?",
    q14: "When did it start going wrong?",
    q15: "What makes our friendship special?",
    q15_name: "What makes my friendship with {name} special?",
    q16: "Is this friendship one-sided?",
    q16_name: "Is my friendship with {name} one-sided?",
    q17: "Are they annoyed with me?",
    q17_name: "Is {name} annoyed with me?",
    q18: "How can I get closer to them?",
    q18_name: "How can I get closer to {name}?",
    q19: "Where do we misunderstand each other?",
    q19_name: "Where do {name} and I misunderstand each other?",
    q21: "What do they really think of me?",
    q21_name: "What does {name} really think of me?",
    q22: "Is there anything I should be worried about?",
    q23: "What would be a nice present for them?",
    q23_name: "What would be a nice present for {name}?",
    q25: "How can I communicate better?",
    q31: "Who keeps the group alive?",
    q32: "What is my role in the group?",
    q33: "Who gets along best here?",
    q34: "Is the group slowly going quiet?",
    otherLabel: "Who is it? (optional)",
    nothing: "Nothing in particular",
    peopleTitle: "Who writes how much",
    peopleNote: "Messages per person, counted on your device.",
  },
};
