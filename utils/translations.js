export const messages = {
  en: {
    // The document title is the one piece of every page that was never
    // localised: /de/ and /fr/ shipped English titles into Google's index.
    seo: {
      homeTitle: "WhatsApp Chat Analyzer with AI – Free Stats – WhatsAnalyze",
      homeDescription:
        "Free WhatsApp chat statistics, made in your browser: who writes most, when you talk, your words and emojis. Then ask the AI about it or save it as a PDF.",
      exportGuideTitle:
        "How to Export a WhatsApp Chat: iPhone, Android, Web & PDF",
      exportGuideDescription:
        "Export any WhatsApp chat in a few taps on iPhone, Android, WhatsApp Web, Windows or Mac. What Export chat does, if anyone is told, and what to do if it's missing.",
      pdfGuideTitle: "Export WhatsApp Chat to PDF – with Photos, Free Preview",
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
    // The Signal export guide and analyzer (components/landing/SignalPage.vue).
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
      heroCta: "Already exported? Open your chat",
      checkedNote: "Steps checked against WhatsApp's Help Center on {date}",
      phoneTitle: "Step by step on iPhone and Android",
      explainerCta: "Got the file? Open it here",
      computerLink: "On a computer? Steps for WhatsApp Web, Windows and Mac",
      nextEyebrow: "Next step",
      nextTitle: "Open your export right here",
      nextText:
        "Drop the .zip or .txt file below. It is read in your browser, not uploaded. Then pick what you want to see.",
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
      heroSubtitle:
        "Your chat as it looks on your phone, as a PDF to print, keep or send. Pick iPhone or Android, light or dark, or a style that saves ink. Made in your browser, nothing uploaded.",
      heroCta: "Make my PDF",
      heroNote: "Free preview · Full PDF {price} once · No account",
      exampleAlt: "Pages of a PDF made from an example WhatsApp chat",
      uploadTitle: "Drop your export, get the PDF",
      uploadText:
        "Open a chat export from WhatsApp, Signal, Telegram, Facebook Messenger or Instagram. The PDF is made in your browser.",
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
      cover: {
        eyebrow: "WhatsApp chat",
        messages: "messages",
        days: "days",
        people: "people",
        badge: "Free preview · first {count} messages",
        footer:
          "Made in your browser with WhatsAnalyze. Your chat was never uploaded.",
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
          "Everything at WhatsAnalyze runs in your browser. Your chats are never uploaded.",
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
      privacyTitle: "Private by design",
      privacyText:
        "Your chat is read in your browser. For the AI, names, phone numbers, emails and links are replaced before anything is sent. We don't store your chat, and the AI provider doesn't train on it.",
      compareTitle: "Free preview or Pro",
      compareFree: "Free preview",
      comparePro: "Pro",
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
      verifySuccess: "Subscription successfully verified!",
      errorMissingFields: "Please enter both email and subscription ID.",
      errorVerifyFailed: "Subscription could not be verified.",
      errorUnexpected: "An unexpected error occurred.",
      errorCheckout: "Unable to start checkout. Please try again.",
      errorPortalMissing: "Missing email or subscription ID.",
      errorPortalFailed: "Failed to open customer portal.",
    },
    courtEvidence: {
      mediaNotLoaded:
        "Your media files are not loaded: the chat was restored from this browser session, which keeps only the messages. Drop the .zip export again so the exhibit index can include and hash them.",
      seoTitle:
        "WhatsApp Chat as Court Evidence – Clean PDF Export – WhatsAnalyze",
      seoDescription:
        "Turn a WhatsApp chat into a clean, chronological PDF with every message and timestamp. Processed 100% in your browser — no upload, no account.",
      heroEyebrow: "Court-ready chat export",
      heroTitle:
        '<span class="landing-hero__title-line">Your chat.</span><span class="landing-hero__title-line">In black and white.</span>',
      heroSubtitle:
        "Turn a WhatsApp export into a clean, chronological PDF — every message, every sender, every timestamp. Created entirely on your device.",
      heroCta: "Create your PDF",
      heroNote: "Free preview · No account · No server upload",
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
        "Each entry is numbered, attributed and timestamped, down to the second.",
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
      seoTitle:
        "Is What Brandon Thinks Safe? Price, Codes & a Free Alternative",
      seoDescription:
        "Is What Brandon Thinks safe, what does it cost, is there a free version or a promo code? Answers from its own pages, next to WhatsAnalyze's free AI chat analysis.",
      heroTitle:
        "Brandon reads your chat on his servers. We read it on your phone, for free.",
      heroSubtitle:
        "Get an AI read of your WhatsApp chat — the vibe, each person's role, who puts in the effort, your recurring topics — without paying per report and without uploading your chat to anyone's server.",
      heroCta: "Try the free AI analysis",
      heroNote:
        "Free on-device AI · No account · Your chat never leaves your device",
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
      row3Them:
        "Required: your export or a screen recording goes to its servers",
      row4Label: "Stored chats",
      row4Us: "None. We never store your chat",
      row4Them: "Deleted within 7 days of your latest report",
      row5Label: "Account",
      row5Us: "Not needed",
      row5Them: "Email sign-in with a 6-digit code",
      row6Label: "Anonymized before the AI",
      row6Us:
        "Yes: names, numbers, emails and links are replaced on your device",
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
        "For the cloud AI, your browser first turns names into “Person A” and “Person B” and removes phone numbers, emails, links and IBANs. You can see exactly what is sent before you start.",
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
      coachUs3:
        "Anonymized like the reading before the cloud AI sees anything.",
      privacyEyebrow: "Privacy at WhatsAnalyze",
      privacyTitle: "Your chat holds someone else's messages too",
      privacyText:
        "An exported chat contains the other person's words, not just yours. The safest place to analyze it is a place it never leaves.",
      pillar1Title: "Runs on your device",
      pillar1Text:
        "The free AI model downloads once and runs in your browser. Your chat is read in memory and nothing is uploaded.",
      pillar2Title: "Anonymized for the cloud",
      pillar2Text:
        'If you pick the cloud AI, names become "Person A" and "Person B" and phone numbers, emails and links are removed first. Names are restored only on your device.',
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
        "For visa applications and immigration interviews: turn your chat history into clear evidence of a genuine, ongoing relationship.",
      heroCta: "Create your PDF",
      heroNote: "Free preview · No account · No server upload",
      uploadTitle: "Drop your export. Download your evidence.",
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
      faq3Q:
        "Our chat isn't in the official language. Do we need a translation?",
      faq3A:
        "Many authorities require certified translations of selected passages. A chronological PDF gives your translator — and the officer — a clean, referenceable source.",
      faq4Q: "Is our chat uploaded anywhere?",
      faq4A:
        "No. Everything runs locally in your browser — your messages never leave your device. The project is open source.",
      faqCostQ: "What does it cost?",
      faqCostA:
        "Analyzing your chat and previewing the PDF is free. Downloading the complete document is a one-time purchase of {price} — no subscription, no account.",
      ctaTitle: "Show them it's real.",
      ctaButton: "Analyze your chat now",
      ctaNote: "Free preview · 100% private",
      disclaimer:
        "WhatsAnalyze is not an immigration adviser or law firm. Requirements vary by country and case — always confirm them with your lawyer or the relevant authority.",
    },
    // The closing slide of /wrapped/results, leading on to the AI analyzer.
    wrappedAiTeaser: {
      text: "Pick a question, then add the same chat export on the next page.",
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
        topChatters:
          "📊 Top Chatters: See who you talked to the most this year.",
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
    known: "Known from:",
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
    analyzeInSeconds: "Analyze your WhatsApp Chat in Seconds",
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
    pdfStyleCourtHint:
      "Sober black-and-white transcript with integrity hash, exhibit index and signature page — made for courts and authorities.",
    pdfStyleCourtFeature1:
      "Numbered lines with exact timestamps (YYYY-MM-DD HH:mm:ss)",
    pdfStyleCourtFeature2:
      "SHA-256 fingerprint of your export file on the cover page",
    pdfStyleCourtFeature3:
      "Exhibit index listing every attachment with its own hash",
    pdfStyleCourtFeature4:
      "Binding margin, “Page X of Y” and a signature block",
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
      "Yes. The statistics are worked out in your browser, and your chat is saved on this device only, so you can come back to it. It is never stored on our servers. Only two things ever leave your device, and only when you choose them: the cloud AI receives an anonymized excerpt (names replaced, phone numbers, emails and links removed), and a share link stores an encrypted copy of the results, never the chat itself. You can forget saved chats at any time, and inspect the open-source code on GitHub.",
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
      "The imprint and the privacy policy below are the legally binding German originals, as German law requires. The terms of service are in English.",
    // The analytics banner (components/ConsentBanner.vue) and its footer link.
    consent: {
      title: "Analytics cookies",
      text: "May we use Google Analytics to see how the site is used? It sets cookies and sends usage data to Google, also in the USA. Never what’s in your chats. Change it anytime under “Cookie settings” in the footer.",
      policyLink: "Privacy policy",
      accept: "Accept",
      reject: "Reject",
      settings: "Cookie settings",
      currentGranted: "Currently: accepted.",
      currentDenied: "Currently: rejected.",
    },
    aboutPoints:
      "We are a group of <b>university friends</b>. We recently all left WhatsApp and wanted to analyze how our chats had evolved over the years. <br /> <br /> As <b>Computer Science students</b> we are paranoid and think we can do everything better, so we naturally wanted to build a solution ourselves, where <b>no personal data</b> is shared or made public.",
    exampleGraphSubtitle1:
      "John and Jane probably write the most in the afternoon...",
    exampleGraphSubtitle2:
      "...and John writes a little more overall than Jane.",
    pdfCustomizeTitle: "Want a different look?",
    pdfCustomizeLink: "Customise this PDF: styles, fonts, cover and more →",
    pdfMadeLocally: "Made on this device: your chat is never uploaded.",
    pdfStatusCharts: "Drawing your charts…",
    voicePage: {
      title: "Transcribe chat voice messages",
      description:
        "Transcribe voice notes from WhatsApp, Signal, Telegram, Facebook Messenger and Instagram with Pro. Read the transcripts in the chat preview and save them in your PDF.",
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
    purchaseFailed:
      "Your payment went through, but the PDF could not be created",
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
      "Look what our chat looks like! Analyze yours too — it never leaves your phone.",
    sharedHighlightsLoading: "Opening the shared results…",
    sharedHighlightsMissing: "These results are not available",
    sharedHighlightsErrorText:
      "The link may be incomplete or the results may have been removed.",
    sharedHighlightsCtaTitle: "Curious about your own chat?",
    sharedHighlightsCtaText:
      "Analyze it right in your browser. Your messages are never uploaded.",
    sharedHighlightsCtaButton: "Analyze my chat",
    socialCardOverviewKicker: "Our chat",
    socialCardOverviewTitle: "The whole story in numbers",
    socialCardMessages: "Messages",
    socialCardDays: "Days",
    socialCardPeople: "People",
    socialCardPerDay: "Per day",
    socialCardDuelKicker: "The duel",
    socialCardDuelTitle: "Who talks more?",
    socialCardVoiceNotes: "Voice notes",
    socialCardClockKicker: "Around the clock",
    socialCardClockTitle: "Night owl vs. early bird",
    socialCardNightOwl: "Night owl",
    socialCardEarlyBird: "Early bird",
    socialCardEmojiKicker: "Emoji podium",
    socialCardEmojiTitle: "Most used emojis",
    socialCardWordsKicker: "Signature words",
    socialCardWordsTitle: "Words only they use",
    lookingFor: "Looking for",
    pdfDownload: "PDF download",
    loadingMedia:
      "Loading your <span>images</span>, <span>videos</span> and <span>documents</span>",
    downloadFreePreviewPDF: "Download <b>free preview</b> PDF",
    downloadFullChatPDF: "Download <b>full chat</b> PDF",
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
    toolsHub: {
      supportTitle: "This sounds serious. You don't have to handle it alone.",
      supportText:
        "If you or someone else is in danger, call your local emergency number now. For free, confidential support from a trained person, find a helpline in your country at findahelpline.com.",
      headerTools: "Tools",
      seoTitle: "WhatsApp Tools & Utilities Suite – WhatsAnalyze",
      seoDescription:
        "Explore individual, fast, and 100% private WhatsApp chat tools. From inactivity tracking and message counting to response latencies — processed entirely in your browser.",
      ogTitle: "WhatsApp Tools & Utilities Suite – WhatsAnalyze",
      ogDescription:
        "Single-purpose, fast WhatsApp tools. Check who texted last, count messages, and inspect silence gaps without uploading data.",
      heroEyebrow: "WhatsApp Tools & Utilities",
      heroTitle: "Single-Purpose Tools for Your WhatsApp Chats",
      heroSubtitle:
        "Fast, focused, client-side utilities. Answer specific questions about your conversations with zero server upload and complete privacy.",
      heroCta: "Open Inactivity Tracker",
      heroNote: "100% client-side · Zero server upload · Free & open source",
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
      openTool: "Open Tool",
      comingSoon: "Coming Soon",
      sectionPillarsEyebrow: "Private By Design",
      sectionPillarsTitle: "Why Local-Only Chat Tools Matter",
      sectionPillarsText:
        "Your personal conversations are sensitive. That's why we never transmit your data across external networks.",
      pillar1Title: "100% In-Browser Privacy",
      pillar1Text:
        "No chat text, timestamps, or media files are ever transmitted to a server. All computation happens locally in your device's memory.",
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
    },
    homeLanding: {
      // The hero title; {messenger} is heroMessenger, a line of its own
      // that names the selected app
      // (components/landing/MessengerWord.vue).
      heroTitle: "Analyze your {messenger} in Seconds",
      heroMessenger: "{messenger} Chat",
      worksWith: "Works with",
      howToExport: "How to export your {messenger} chat",
      wrappedButton: "See Your Story",
      wrappedNav: "Wrapped — Chat as a Story",
      heroEyebrow: "WhatsApp Chat Analyzer",
      heroSubtitle:
        "Drop in your chat export and see who talks most, when you write and what you write about. Everything is read in your browser — nothing is uploaded.",
      resultsEyebrow: "Your Chat",
      resultsTitle: "Your Analysis",
      sampleResultsTitle: "Sample chat analysis",
      sampleOwnChat: "Try with your chat",
      previewEyebrow: "What You Get",
      previewTitle: "Charts That Tell the Story of Your Chat",
      previewText:
        "Messages per hour, share of speech, word clouds and fun facts. This is a real chat, analyzed exactly the way yours will be.",
      wrappedEyebrow: "New This Year",
      pdfEyebrow: "PDF Export",
      pdfText:
        "Turn the whole conversation into a clean, printable document — the statistics up front and every message behind them.",
      pressTitle: "Trusted by the Press and by Our Readers",
      faqEyebrow: "Good to Know",
      aboutEyebrow: "Who We Are",
      ctaTitle: "Ready to See Your Own Chat?",
    },
    metaJsonRequired:
      "In Facebook, Messenger or Instagram, select JSON when requesting your export, then open the JSON file or ZIP.",
    telegramJsonRequired:
      "Choose Machine-readable JSON in Telegram Desktop and upload result.json or the zipped export folder.",
    toolDropzone: {
      localEngine: "LOCAL CLIENT ENGINE",
      zeroCloud: "ZERO CLOUD TRANSMISSION",
      private: "100% PRIVATE",
      aiCloud: "CLOUD AI: ANONYMIZED ONLY",
      aiTraining: "NOT USED FOR TRAINING",
      dropTitle: "Drop your WhatsApp chat export here",
      dropSubtitle:
        "WhatsApp, Signal, Telegram, Facebook Messenger and Instagram exports",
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
    },
    // components/ChatChooser.vue: an export holding several chats (Signal's).
    chatChooser: {
      title: "Which chat?",
      intro:
        "This export holds several chats. Pick the one to open — it stays on this device.",
      messages: "{count} messages",
    },
    library: {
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
      headerButton: "Your chats on this device",
      panelTitle: "Saved on this device",
      panelIntro:
        "Your chats are kept in this browser so you can come back to them without uploading again. They never leave this device and are never stored on our servers.",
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
    askAiCard: {
      title: "Ask AI about this chat",
      text: "Go beyond the numbers: let AI read this chat and answer your question. It's anonymized on your device first, with no new upload.",
    },
    // The lens card on the analyzer results (components/charts/ResultsLenses.vue)
    resultsLenses: {
      title: "Look closer",
      text: "Answered from when each message was sent, counted on your device.",
    },
    toolsAi: {
      // A reading sent to the other person in the chat (AiSendReading.vue, AiSentReading.vue)
      sendTitle: "Send this reading to {name}",
      sendTitleAnyone: "Send this reading to the other person",
      sendText:
        "It's about how you both talk, not about one side, so it's one you can share. They see exactly this reading, and can then get their own.",
      sendWho: "Which one are you?",
      sendButton: "Send this to {name}",
      sendButtonAnyone: "Send this reading",
      sendPreparing: "Making the private link…",
      sendPreviewMessage: "Your WhatsApp message to {name}",
      sendPreviewPage: "What {name} sees when opening the link",
      sendWhatsApp: "Send in WhatsApp",
      sendBack: "Back",
      sendDone:
        "WhatsApp is opening: pick your chat with {name} there and send it.",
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
        'Names, phone numbers, emails, links and bank account numbers (IBANs) are replaced automatically before anything is sent. Passwords, PINs and other secrets typed into a chat can\'t be recognised reliably, though. If your chat contains any, use the on-device AI, or open "See exactly what the cloud AI would receive" and check first.',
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
        "Anything the chat doesn't show, like who you are to each other or what happened outside it. Names, numbers and links are removed, as in the chat.",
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
        "Upload your exported chat and let AI describe your conversation: the vibe, each person's role and style, how you interact, your recurring topics and best moments.",
      heroNote:
        "Anonymized on your device before any AI sees it · Free preview, no account · Or keep it all on your device",
      chooseEyebrow: "Step 2 · Your AI report",
      chooseTitle: "Let the AI read your chat",
      chooseText:
        "Your browser anonymizes the chat before anything is sent. The cloud AI works on any phone and gives the deepest answers. Prefer that nothing leaves your device? Use private mode below.",
      privateTitle: "Private mode",
      privateDownload: "Runs on this device, about {gb} GB download",
      privateDownloaded: "Runs on this device, already downloaded",
      privateUnavailable: "Runs on this device, not available here",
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
      lockedTitle: "The full report has more",
      lockedButton: "Unlock the full report",
      cloudConsent:
        "Names, phone numbers, emails and links are replaced before sending. We don't store your chat, and the provider doesn't train on it.",
      previewToggle: "See exactly what the cloud AI would receive",
      previewText:
        "This is everything that is sent. Real names are swapped back in on your device once the answer arrives.",
      progressLocal: "The AI is reading your chat on your device…",
      progressCloud:
        "The AI is reading your chat… this takes about 20 seconds.",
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
        "AI can misread context and irony. Take this as a fun perspective, not a verdict.",
      tryCloud: "Compare with the cloud AI",
      coachTitle: "Ask your chat",
      coachText:
        "Ask anything about this chat and see the messages each answer comes from. Or paste a message you're about to send and get a calmer, clearer version.",
      coachSuggestions: "Try asking:",
      coachRead: "Read {messages} messages from {conversations} conversations",
      coachSeeSent: "see what was sent",
      coachSentNote:
        "Your question and these excerpts went to OpenAI to answer it. Names were replaced on your device first; renaming can miss nicknames or names written differently.",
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
      coachSend: "Send",
      coachThinking: "Thinking about your chat…",
      coachNoteLocal:
        "Runs on your device and remembers the last few messages.",
      coachNoteCloud: "Each message uses one of today's cloud analyses.",
      coachNoteFree:
        "Free preview: a few cloud replies a day. Pro gives you more.",
      coachNoteFreeLeft:
        "{n} free cloud replies left today. Pro gives you more.",
      sampleButton: "Show the AI reading",
      sampleNote:
        "Sample chat: its AI readings were made in advance, so this is free and your free preview stays for your own chat.",
      sampleCustom:
        "Your own question needs your own chat. With the sample, pick one of the questions above.",
      progressSample: "The AI is reading the sample chat…",
      sampleReport:
        "This is the sample chat's full reading, prepared in advance.",
      sampleOwnChat: "Try it with my own chat",
      sampleYoursTitle: "Your turn: what would your chat say?",
      sampleYoursText:
        "Export your chat from WhatsApp in a few taps and pick the file. Your first reading is a free preview, ready in about 20 seconds, and the chat is anonymized on your device before any AI sees it.",
      sampleYoursButton: "Choose my chat file",
      sampleYoursGuide: "No export yet? Here's how",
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
        "Before any AI sees your chat, names become “Person A”, “Person B”, and phone numbers, emails and links are removed. Real names are restored only on your screen.",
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
      faq1Q: "Is there a free AI WhatsApp chat analyzer?",
      faq1A:
        "Yes. The cloud AI gives you a free preview without an account: the summary, the answer to your question and a first look at each section. The full cloud report is part of the WhatsAnalyze subscription. The on-device mode is free in full and needs no account: a small AI model downloads once into your browser and analyzes the chat locally, on devices that can run it.",
      faq2Q: "Is my chat uploaded when I use AI?",
      faq2A:
        "With on-device AI, nothing is uploaded at all. With cloud AI, only anonymized excerpts are sent: your browser replaces names with placeholders and removes phone numbers, emails and links first, and you can see exactly what is sent before you start. We don't store it, and our AI provider doesn't use it for training.",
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
        "You can paste or upload an exported chat into ChatGPT or another chatbot, but it then receives the chat as it is: real names, phone numbers and all. WhatsAnalyze is made for this one job. Your browser replaces names, phone numbers, emails and links before any AI sees the chat, the cloud AI reads up to about 10,000 messages in one go, and the answer comes as a report on the vibe, each person's role, how you interact and what keeps coming up. Or keep it all on your device with the on-device AI.",
      faq8Q: "How does AI chat analysis work?",
      faq8A:
        "Export the chat in WhatsApp (“Without media” is enough) and drop the .zip or .txt file here. Your browser reads the file and anonymizes it. Pick a question, such as whether they're into you or who puts in more effort, and choose where the AI runs: anonymized in the cloud, ready in about 30 seconds, or on your own device. The AI then reads the chat and writes a report: a summary, the vibe, each person's role, how you interact, your recurring topics and the answer to your question.",
      ctaTitle: "Ready to see your chat through the eyes of AI?",
      ctaButton: "Upload your chat",
      ctaNote: "Private by design · You choose where the AI runs",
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
      heroNote: "100% client-side · Zero server upload · Free & open source",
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
        "Unlike WhatsApp's basic online status, exported chat logs provide millisecond-accurate conversation history.",
      methodCard1Title: "Millisecond-Accurate Silence",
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
      heroNote:
        "Free on your device · No account · The cloud AI only ever sees anonymized excerpts",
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
        "If you choose the cloud AI, the free preview included, only anonymized excerpts are sent: names replaced; phone numbers, emails, links and IBANs removed. The AI provider doesn't train on them.",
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
        "Not for the statistics or the on-device AI: they run in your browser, and nothing they read leaves your device. By default the chat is saved in this browser so you can come back to it; you can choose not to keep it, or forget it at any time. If you choose the cloud AI, only anonymized excerpts are sent (names replaced; phone numbers, emails, links and IBANs removed), and our AI provider doesn't train on them. You can see exactly what would be sent before you start.",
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
      seoTitle: "WhatsApp Message & Line Counter – WhatsAnalyze",
      seoDescription:
        "Count total messages, lines, and characters in your WhatsApp chat. Inspect speech shares and busiest chat days 100% privately in your browser.",
      ogTitle: "WhatsApp Message & Line Counter – WhatsAnalyze",
      ogDescription:
        "Fast, 100% private WhatsApp message and line counter. Discover who texts more and your all-time busiest chat days.",
      heroEyebrow: "Free WhatsApp Tool",
      heroTitle: "WhatsApp Message & Line Counter",
      heroSubtitle:
        "Discover total message volume, line counts, character distributions, and see who texts the most in your conversations.",
      heroNote: "100% client-side · Zero server upload · Free & open source",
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
      heroSubtitle:
        "When it feels like every conversation starts with you, your chat can show how it really goes: who starts, and how quickly each of you replies. Side by side, counted on your device.",
      heroNote: "Free · No account · The numbers never leave your device",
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
      showText:
        "All of it is counted from your exported chat, in your browser.",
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
        "With the on-device AI, your chat never leaves your device. The free cloud preview sends only anonymized excerpts (names replaced; phone numbers, emails, links and IBANs removed), and the AI provider doesn't train on them.",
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
        "Not for the numbers: they're counted in your browser. Your chat is saved only on this device by default, and you can undo that. If you ask the AI, the on-device AI keeps everything on your device, and the free cloud preview sends only anonymized excerpts (names replaced; phone numbers, emails, links and IBANs removed). The AI provider doesn't train on them.",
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
      heroSubtitle:
        "Analyze total words, unique vocabulary richness, longest messages, and the signature words defining your conversations.",
      heroNote: "100% client-side · Zero server upload · Free & open source",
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
      heroNote: "Free · No account · The numbers are worked out on your device",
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
        "Only anonymized excerpts are sent: names are replaced, and phone numbers, emails, links and bank account numbers (IBANs) are removed. The AI provider doesn't train on them.",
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
        "No. The numbers on this page are worked out in your browser, on your device. The chat is saved on this device so you can open it again later, and you can choose not to keep it, or forget it, at any time. Only if you choose the cloud AI, its free preview included, are anonymized excerpts sent: names replaced, and phone numbers, emails, links and bank account numbers (IBANs) removed. The AI provider doesn't train on them.",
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
        "Discover when your conversations come alive throughout the 24 hours of the day. Compare daytime vs nighttime messaging patterns.",
      heroNote: "100% client-side · Zero server upload · Free & open source",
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
      navLabel: "What should I reply?",
      seoTitle:
        "What Should I Reply? AI Reply Help for WhatsApp – WhatsAnalyze",
      seoDescription:
        "Not sure how to respond to this text, or what to text back? An AI that has read your WhatsApp chat turns your rough draft into a calmer, clearer reply in your own voice. Free on supported devices.",
      ogTitle: "What should I reply? Help with your WhatsApp reply",
      ogDescription:
        "Drop your WhatsApp chat and get help with the reply: a calmer, clearer version of what you want to say, from an AI that has read your chat.",
      heroEyebrow: "Help with a reply",
      heroTitle: "What should I reply?",
      heroSubtitle:
        "The message is open and you don't know how to answer. Drop your chat, and an AI that has read it helps you find the words: write what you want to say and get a calmer, clearer version in your voice, with a note on why.",
      heroNote:
        "Free on your device · A few free cloud replies a day · More with Pro",
      continueButton: "Get help replying with this chat",
      offerChat: "Get help replying to {name}",
      offerGroup: "Get help replying in {name}",
      exampleEyebrow: "An example",
      exampleTitle: "What the help looks like",
      exampleText:
        "Tom finally writes back after a quiet week. Mia's first draft says how she feels, with a jab. The coach keeps the feeling and drops the jab.",
      exampleBadge: "Example · Mia and Tom are fictional",
      exampleIncoming:
        "Sorry I went quiet this week, work was a lot. Still on for Saturday?",
      exampleDraft: "Oh, so you're alive. Sure, whatever.",
      exampleReply:
        "Good to hear from you! Honestly, I missed you this week. Saturday works, same place as always?",
      exampleWhy:
        "Why: your draft says you felt left out, and that's worth saying. In your chat, Tom opens up when you say how you feel, while sarcasm has usually been followed by a quiet day. This keeps your point and gives him something to answer.",
      showEyebrow: "What your chat can show",
      showTitle: "Help that knows how you two talk",
      showText:
        "The AI coach works from your chat, not from a template: anonymized excerpts, and the AI reading it opens under.",
      show1Title: "The way you write",
      show1Text:
        "The reading describes your chat's tone and how each of you writes, so a suggestion can sound like your chat.",
      show2Title: "Your draft, calmer and clearer",
      show2Text:
        "Write what you want to say. The coach keeps what you mean and gives it back calmer and clearer, in your voice.",
      show3Title: "A note on why",
      show3Text:
        "Every suggestion comes with a short note on what changed and why, pointing at how your chat usually goes.",
      show4Title: "Questions about the message",
      show4Text:
        "Not sure what a message means? Ask. The coach points at moments in your chat, and it's built to say so when the chat doesn't tell.",
      stepsEyebrow: "How to get there",
      stepsTitle: "From your chat to a reply",
      step1Title: "Drop your chat",
      step1Text:
        "Export the chat from WhatsApp without media, after the message you want to answer has arrived, and drop it above. It's read in your browser.",
      step2Title: "Get a reading",
      step2Text:
        "The coach opens under an AI reading of your chat. Run it free on your device if your browser can, or in the cloud: the free preview comes with a few free coach replies a day, and Pro gives you more.",
      step3Title: "Ask, or draft your reply",
      step3Text:
        "Under the reading, pick “{reply}”, write what you'd like to say and get a calmer, clearer version. Or pick “{ask}” to talk the message through first.",
      plansTitle: "What's free, and what needs Pro",
      plan1Title: "On your device: free",
      plan1Text:
        "The reading and the coach run in your browser after a one-time model download, and nothing leaves your device. It needs WebGPU: a recent computer, most recent Android phones with Chrome, or an iPhone on iOS 26 or later. The model is small, so its answers are simpler.",
      plan2Title: "Free cloud preview",
      plan2Text:
        "A taste of the reading from a stronger AI, made from anonymized excerpts, plus a few free coach replies a day.",
      plan3Title: "Pro: {price} a month",
      plan3Text:
        "The full cloud reading and the coach in the cloud, on any phone. Each message to the coach uses one of the day's cloud analyses.",
      ownWordsEyebrow: "Your words",
      ownWordsTitle: "Send it in your own words",
      ownWordsText:
        "A suggestion is a starting point, not a script. People notice when a message doesn't sound like the person who sent it, and a reply that reads as machine-written can land differently. Keep what helps, change what doesn't, and send it the way you'd say it.",
      limitsEyebrow: "Honest limits",
      limitsTitle: "What it can't do",
      limit1Title: "Patterns, not verdicts",
      limit1Text:
        "The coach can say how your chat usually goes. It can't know what the other person feels, or what they'll do next.",
      limit2Title: "Only what was written",
      limit2Text:
        "The AI reads excerpts from across your chat, always including the latest messages. Voice notes, photos and stickers aren't read, and the on-device model reads less than the cloud one.",
      limit3Title: "A short chat says little",
      limit3Text:
        "With only a few messages there isn't much to go on, and suggestions come closer to general advice.",
      limit4Title: "AI gets things wrong",
      limit4Text:
        "It can miss irony, inside jokes or anything that happened outside the chat. You know your situation best.",
      privacyEyebrow: "Private by default",
      privacyTitle: "Your chat stays yours",
      privacyText:
        "An exported chat holds the other person's messages too, so it's handled with care.",
      privacy1Title: "Saved only on this device",
      privacy1Text:
        "Your chat is saved in this browser so you can come back to it, never on our servers. Don't want that? Choose “{dontKeep}” under the upload box.",
      privacy2Title: "On-device AI stays on the device",
      privacy2Text:
        "With the free on-device AI, your chat, its reading and what you write to the coach never leave your device.",
      privacy3Title: "Anonymized for the cloud",
      privacy3Text:
        "The cloud AI gets only anonymized excerpts and what you write to the coach: the chat's names are replaced, and phone numbers, emails, links and IBANs removed. The AI provider doesn't train on them.",
      supportEyebrow: "When it's serious",
      supportTitle: "Some messages need more than a good reply",
      supportText:
        "If your chat or your question points to abuse, threats or self-harm, the coach doesn't write a reply. It shows support resources instead. It can't catch everything, so if you feel unsafe, reach out now.",
      supportDevice:
        "On a shared device, choose “{dontKeep}” under the upload box so the chat isn't kept in this browser. A saved chat can be forgotten at any time from “{saved}”.",
      faqTitle: "Questions about getting help with a reply",
      faq1Q: "Can AI tell me what to reply?",
      faq1A:
        "It can help you get there. Write a rough version of what you want to say, and the coach gives it back calmer and clearer, in your voice and your chat's usual tone, with a short note on what changed. Or ask it about the message first. The reply is still yours: change anything that doesn't sound like you before you send it.",
      faq2Q: "Is it free?",
      faq2A:
        "Yes. On your device, the reading and the coach run free in your browser, if it supports WebGPU. In the cloud, the free preview shows part of a reading and comes with a few free coach replies a day, on any phone. With Pro ({price} a month) you get the full reading and more coach replies each day.",
      faq3Q: "Does the AI see the message I just got?",
      faq3A:
        "Only if it's in your export, so export the chat after the message arrived. The AI reads excerpts from across the chat and always includes the most recent messages. If you saved the chat before the message came in, export it again. You can also paste the message into your question.",
      faq4Q: "Is my chat uploaded?",
      faq4A:
        "Your chat is read in your browser and saved only on this device, which you can undo. With the on-device AI, nothing leaves your device. With the cloud AI, only anonymized excerpts and what you write to the coach are sent: the chat's names are replaced, and phone numbers, emails, links and IBANs removed. The AI provider doesn't train on them.",
      faq5Q: "Will the coach remember our conversation?",
      faq5A:
        "If the chat is saved on this device, the conversation is kept with the reading it followed, so it's still there when you come back. Forget the chat, and the conversation goes with it.",
      faq6Q: "What if the message is about something serious?",
      faq6A:
        "If your chat or your question points to abuse, threats or self-harm, the coach doesn't write a reply; it shows support resources instead. If you or someone else is in danger, call your local emergency number now.",
      ctaTitle: "Find the words, then make them yours",
      ctaButton: "Drop your chat",
      ctaNote:
        "Read in your browser · Saved only on this device, unless you say no",
      disclaimer:
        "WhatsAnalyze is an independent project, not affiliated with WhatsApp or Meta. The coach's suggestions are for reflection, not professional advice.",
    },
    pageNameMessages: "WhatsApp Message & Line Counter",
    pageNameWords: "WhatsApp Word & Vocabulary Counter",
    pageNameHeatmap: "WhatsApp Peak Chat Hours & 24h Heatmap",
  },
  de: {
    // The document title is the one piece of every page that was never
    // localised: /de/ and /fr/ shipped English titles into Google's index.
    seo: {
      homeTitle:
        "WhatsApp Chat Analyse mit KI – Statistik gratis – WhatsAnalyze",
      homeDescription:
        "Kostenlose WhatsApp-Statistik direkt im Browser: wer am meisten schreibt, wann ihr schreibt, eure Wörter und Emojis. Dann die KI fragen oder als PDF speichern.",
      exportGuideTitle:
        "WhatsApp-Chat exportieren: iPhone, Android, PC, Web & PDF",
      exportGuideDescription:
        "WhatsApp-Chat exportieren auf iPhone, Android, WhatsApp Web, Windows oder Mac: Was „Chat exportieren“ macht, ob jemand davon erfährt und was hilft, wenn es fehlt.",
      pdfGuideTitle: "WhatsApp-Chat als PDF exportieren – mit Fotos",
      pdfGuideDescription:
        "Mach aus einem exportierten WhatsApp-Chat ein PDF mit allen Nachrichten, Fotos und Statistiken. Direkt im Browser, ohne Upload. Vorschau kostenlos.",
      signalTitle: "WhatsAnalyze - Von WhatsApp zu Signal wechseln",
      signalDescription:
        "Wechsle von WhatsApp zu Signal, übertrage Gruppenchats und erstelle Backups.",
      signalGuideTitle:
        "Signal-Chat exportieren auf iPhone und Android – Schritt für Schritt",
      signalGuideDescription:
        "Signal kann deine Chats jetzt exportieren. So geht es auf iPhone und Android, mit oder ohne Medien, und so öffnest du den Export für Statistiken, KI oder PDF.",
      signalAnalyzerTitle:
        "Signal-Chat-Analyse – Statistiken, KI und PDF kostenlos – WhatsAnalyze",
      signalAnalyzerDescription:
        "Öffne deinen Signal-Export: wer am meisten schreibt, wann ihr schreibt, eure Wörter und Emojis. Frag die KI oder mach ein PDF. Dein Export bleibt auf dem Gerät; Cloud-KI ist optional.",
    },
    signalPages: {
      navAnalyzer: "Signal-Chat-Analyse",
      dropTitle: "Zieh deinen Signal-Export hierher",
      checkedNote: "Schritte zuletzt aktualisiert am {date}",
      nextTitle: "Dann such dir aus, was du sehen willst",
      nextText:
        "Signal exportiert alle Chats zusammen. Öffne die Datei im Browser und wähle einen Chat für die Analyse. Teile die ursprüngliche main.jsonl oder ZIP-Datei nicht: Die Auswahl entfernt keine anderen Chats.",
      ctaNote:
        "Im Browser gelesen · .zip oder main.jsonl · Statistiken kostenlos",
    },
    exportGuidePage: {
      heroCta: "Schon exportiert? Chat hier öffnen",
      checkedNote:
        "Schritte am {date} mit dem WhatsApp-Hilfebereich abgeglichen",
      phoneTitle: "Schritt für Schritt auf iPhone und Android",
      explainerCta: "Datei da? Hier öffnen",
      computerLink: "Am Computer? Schritte für WhatsApp Web, Windows und Mac",
      nextEyebrow: "Nächster Schritt",
      nextTitle: "Öffne deinen Export direkt hier",
      nextText:
        "Zieh die .zip- oder .txt-Datei hierher. Sie wird in deinem Browser gelesen, nicht hochgeladen. Dann wähle, was du sehen willst.",
      cardOpen: "Öffnen",
      cardContinue: "Mit diesem Chat weiter",
      cardStatsTitle: "Chat-Statistiken",
      cardStatsText:
        "Wer am meisten schreibt, wann ihr schreibt, eure häufigsten Wörter und Emojis. Kostenlos.",
      cardAiTitle: "KI-Chat-Analyse",
      cardAiText:
        "Die KI beantwortet deine Frage zum Chat: wer sich mehr Mühe gibt, die Stimmung, wiederkehrende Themen. Auf deinem Gerät oder anonymisiert in der Cloud.",
      cardPdfTitle: "Chat als PDF",
      cardPdfText:
        "Das ganze Gespräch als druckbares PDF, mit Fotos, wenn du sie mitexportiert hast. Vorschau kostenlos, vollständiges PDF einmalig {price}.",
      cardCourtTitle: "Beweis-PDF fürs Gericht",
      cardCourtText:
        "Nummerierte Zeilen, genaue Zeitstempel und ein SHA-256-Fingerabdruck – für Anwälte und Gerichte.",
      ctaTitle: "Export fertig? Öffne ihn hier",
      ctaButton: "Meine Chat-Datei öffnen",
      ctaNote:
        "Wird im Browser gelesen · .zip oder .txt · Statistiken kostenlos",
    },
    pdfPage: {
      navLabel: "WhatsApp-Chat als PDF",
      heroTitle: "WhatsApp-Chat als PDF exportieren",
      heroSubtitle:
        "Dein Chat, wie er auf deinem Handy aussieht, als PDF zum Ausdrucken, Aufbewahren oder Verschicken. Wähle iPhone oder Android, hell oder dunkel, oder einen tintensparenden Stil. Direkt im Browser erstellt, ohne Upload.",
      heroCta: "PDF erstellen",
      heroNote:
        "Vorschau kostenlos · Vollständiges PDF einmalig {price} · Kein Konto",
      exampleAlt: "Seiten eines PDFs aus einem Beispiel-WhatsApp-Chat",
      uploadTitle: "Export hineinziehen, PDF bekommen",
      uploadText:
        "Öffne einen Chat-Export aus WhatsApp, Signal, Telegram, Facebook Messenger oder Instagram. Das PDF wird in deinem Browser erstellt.",
      guideLink: "Noch kein Export? So exportierst du einen WhatsApp-Chat",
      contentsEyebrow: "Was drinsteht",
      contentsTitle: "Dein Chat, wie du ihn kennst",
      card1Title: "Das ganze Gespräch",
      card1Text:
        "Jede Nachricht mit Absender, Datum und Uhrzeit, in der richtigen Reihenfolge – und die Fotos daneben, wenn du mit Medien exportiert hast.",
      card2Title: "Sieht aus wie auf dem Handy",
      card2Text:
        "Wähle iPhone oder Android, hell oder dunkel. Sprechblasen, Datumsanzeigen und Uhrzeiten sehen aus wie gewohnt.",
      card3Title: "Gemacht für Papier",
      card3Text:
        "Ein tintensparender Stil zum Drucken, Seitenzahlen auf jedem Blatt und ein Drucken-Button, der den Chat direkt an deinen Drucker schickt.",
      stepsTitle: "In drei Schritten",
      step1Title: "Chat exportieren",
      step1Text:
        "Öffne den Chat in WhatsApp und wähle „Chat exportieren“. Mit Medien, wenn das PDF die Fotos zeigen soll.",
      step2Title: "Hier hineinziehen",
      step2Text:
        "Die .zip- oder .txt-Datei öffnet sich in deinem Browser, nichts wird hochgeladen.",
      step3Title: "PDF herunterladen",
      step3Text:
        "Die Vorschau mit den ersten 100 Nachrichten ist kostenlos. Der ganze Chat kostet einmalig {price}.",
      courtEyebrow: "Für Anwälte und Gerichte",
      courtTitle: "Brauchst du den Chat als Beweis?",
      courtText:
        "Das Beweis-PDF ist ein schlichtes Schwarz-Weiß-Protokoll: nummerierte Zeilen, genaue Zeitstempel, ein SHA-256-Fingerabdruck deines Exports und ein Anlagenverzeichnis.",
      courtButton: "Zum Beweis-PDF",
      faqTitle: "Fragen zum PDF",
      faq1Q: "Kann WhatsApp einen Chat als PDF exportieren?",
      faq1A:
        "Nein. WhatsApp exportiert einen Chat als .zip- oder .txt-Datei. WhatsAnalyze macht daraus ein PDF, direkt in deinem Browser.",
      faq2Q: "Ist es kostenlos?",
      faq2A:
        "Die Vorschau mit den ersten 100 Nachrichten ist kostenlos. Das vollständige PDF des ganzen Chats kostet einmalig {price}, und mit Pro lädst du so viele herunter, wie du willst.",
      faq3Q: "Wird mein Chat irgendwo hochgeladen?",
      faq3A:
        "Nein. Die Datei wird in deinem Browser gelesen und das PDF dort erstellt. Bezahlt wird das vollständige PDF über Stripe, dein Chat ist daran nicht beteiligt.",
      faq4Q: "Sind Fotos dabei?",
      faq4A:
        "Ja, wenn du den Chat mit Medien exportierst: Die Fotos stehen im PDF neben ihren Nachrichten. Ohne Medien bekommst du ein PDF des Textes.",
      faq5Q: "Geht das auch mit Gruppenchats und auf dem iPhone?",
      faq5A:
        "Ja. Jeder Einzel- oder Gruppenchat geht, exportiert auf iPhone, Android, WhatsApp Web, Windows oder Mac.",
      ctaTitle: "Dein Chat als PDF",
      ctaButton: "PDF erstellen",
      ctaNote: "Vorschau kostenlos · Im Browser erstellt",
      analysisLink: "Auch Diagramme und Statistiken? Zum Analyse-PDF",
    },
    pdfTool: {
      styleTitle: "Stil",
      style: {
        iphone_light: "iPhone hell",
        iphone_dark: "iPhone dunkel",
        android_light: "Android hell",
        android_dark: "Android dunkel",
        ink: "Tintensparend",
        custom: "Eigene",
        romance: "Romantik",
        vintage: "Vintage",
        midnight: "Mitternacht",
        pastel: "Pastell",
        contrast: "Hoher Kontrast",
      },
      adjustTitle: "Anpassen",
      pointOfView: "Perspektive",
      pointOfViewHint:
        "Auf wessen Handy der Chat gezeigt wird: deren Nachrichten stehen rechts.",
      textSize: "Schriftgröße",
      size: {
        s: "S",
        m: "M",
        l: "L",
      },
      showTimes: "Uhrzeiten anzeigen",
      showMedia: "Fotos anzeigen",
      showNames: "Namen über den Nachrichten (Gruppenchats)",
      printPreparing: "Wird vorbereitet…",
      printOpen: "PDF zum Drucken öffnen",
      print: "Drucken",
      printHint:
        "Druckt die kostenlose Vorschau (erste 100 Nachrichten), genau wie im PDF.",
      printHintFull: "Druckt den ganzen Chat, genau wie im PDF.",
      previewRange: "Nachrichten {start}–{end} von {total}",
      previewMedia: "Erstes Foto oder erste Sprachnachricht",
      previewPrevious: "Zurück",
      previewNext: "Weiter",
      subtitle: "{count} Nachrichten · {from} – {to}",
      previewNotice:
        "Vorschau: {shown} von {total} Nachrichten. Das vollständige PDF enthält alle.",
      mediaNotLoaded:
        "Fotos werden nicht angezeigt: Dieser Chat wurde ohne seine Medien wiederhergestellt. Lege den Export erneut ab, um sie einzubeziehen.",
      cover: {
        eyebrow: "WhatsApp-Chat",
        messages: "Nachrichten",
        days: "Tage",
        people: "Personen",
        badge: "Kostenlose Vorschau · erste {count} Nachrichten",
        footer:
          "Mit WhatsAnalyze in deinem Browser erstellt. Dein Chat wurde nie hochgeladen.",
      },
      outro: {
        title: "Das war die Vorschau",
        missingLabel: "weitere Nachrichten sind nicht in dieser Vorschau",
        progress: "{shown} von {total} Nachrichten gezeigt",
        ctaTitle: "Hol dir den ganzen Chat als PDF",
        ctaText:
          "Jede Nachricht und jedes Foto, im Stil deiner Wahl. Einmalig {price}, ohne Konto, ohne Abo.",
        moreTitle: "Mehr von WhatsAnalyze",
        analysisTitle: "Chat-Analyse",
        analysisText:
          "Wer mehr schreibt, wann ihr schreibt, eure Emojis und Lieblingswörter, als Diagramme.",
        aiTitle: "KI-Chat-Analyse",
        aiText:
          "Frag, was dein Chat über eure Beziehung verrät, und bekomm ehrliche Antworten.",
        courtTitle: "Beweis-PDF für Gerichte",
        courtText:
          "Ein nummeriertes Protokoll mit genauen Zeitstempeln und SHA-256-Fingerabdrücken, für Anwälte und Gerichte.",
        wrappedTitle: "WhatsApp Wrapped",
        wrappedText:
          "Dein Chat-Jahr als Story zum Teilen mit den Menschen darin.",
        privacy:
          "Bei WhatsAnalyze läuft alles in deinem Browser. Deine Chats werden nie hochgeladen.",
      },
      design: {
        pro: "Pro",
        proNote:
          "Pro-Designs siehst du hier zum Ausprobieren. Dein PDF bekommt sie mit dem vollständigen PDF.",
        colorsTitle: "Deine Farben",
        color: {
          page: "Hintergrund",
          bubbleIn: "Ihre Nachrichten",
          bubbleOut: "Deine Nachrichten",
          accent: "Akzent",
        },
        backgroundTitle: "Hintergrund",
        pattern: {
          none: "Keiner",
          dots: "Punkte",
          hearts: "Herzen",
          stars: "Sterne",
          grid: "Raster",
          waves: "Wellen",
          confetti: "Konfetti",
          photo: "Dein Foto",
        },
        choosePhoto: "Foto auswählen",
        dim: "Foto aufhellen",
        coverTitle: "Titelseite",
        backgroundPeek: "Herzen, Sterne, Wellen … oder dein eigenes Foto",
        avatarsPeek: "Ihre Fotos statt Initialen",
        coverPeek: "Titel, Widmung, Farbe und Foto",
        coverHeading: "Titel",
        coverDedication: "Widmung",
        coverDedicationPlaceholder: "Zu unserem 5. Jahrestag",
        coverColor: "Farbe der Titelseite",
        coverColorReset: "Farbe des Stils verwenden",
        coverPhoto: "Titelfoto",
        coverPhotoUpload: "Foto hochladen",
        coverFaces: "Profilkreise",
        coverFacesHint: "Initialen oder die Profilbilder, die du wählst",
        coverFacesChoose: "Profilbilder wählen →",
        removePhoto: "Foto entfernen",
        coverPreviewLabel: "Titelseite",
        fontTitle: "Schrift",
        avatarsTitle: "Profilbilder",
        avatarsHint:
          "Erscheinen statt der Initialen in den Kreisen oben im Chat.",
        avatarChoose: "Auswählen",
        avatarUpload: "Profilbild für {name} auswählen",
        avatarRemove: "Profilbild von {name} entfernen",
        bookCompact: "Kompakt",
        bookCompactHint:
          "Monate mit wenigen Nachrichten gehen auf derselben Seite weiter.",
        proDownloadNote:
          "Dein Design nutzt Pro-Optionen. Die kostenlose Vorschau wird im Standard-Aussehen gedruckt, das vollständige PDF hat dein Design.",
        fontsHidden:
          "Schriften, denen Buchstaben dieses Chats fehlen, sind ausgeblendet, damit nichts als Lücke gedruckt wird.",
        font: {
          default: "Standard",
          serif: "Buch",
          rounded: "Rund",
          typewriter: "Schreibmaschine",
        },
        book: "Buch-Layout",
        bookHint: "Ein Kapitel pro Monat, mit dem Monat auf jeder Seite.",
      },
      hideSystem:
        "WhatsApp-Hinweise ausblenden (Beitritte, verpasste Anrufe, Verschlüsselung)",
      analysisPages: "Analyse-Seiten: Diagramme und Fun Facts",
      analysis: {
        title: "Euer Chat in Zahlen",
        perDay: "Nachrichten pro Tag",
        busiestDay: "aktivster Tag",
        busiestHour: "aktivste Stunde",
        perPerson: "Nachrichten pro Person",
        timeline: "Nachrichten im Zeitverlauf",
        timeOfDay: "Nachrichten nach Tageszeit",
        weekdays: "Nachrichten nach Wochentag",
        funFacts: "Fun Facts",
        words: "Wörter",
        wordsPerMessage: "Wörter pro Nachricht",
        uniqueWords: "verschiedene Wörter",
        longestMessage: "Zeichen in der längsten Nachricht",
        others: "Andere",
      },
      paper: "Papier",
      paperSize: {
        a4: "A4",
        letter: "Letter",
        a5: "A5",
      },
      dateRange: "Nur diese Tage",
      dateFrom: "Von",
      dateTo: "Bis",
      dateReset: "Alle Tage",
      dateLastMonth: "Letzter Monat",
      dateLast3Months: "Letzte 3 Monate",
      dateLastYear: "Letztes Jahr",
      resetDesign: "Alle Einstellungen zurücksetzen",
      tabs: {
        look: "Aussehen",
        design: "Design",
        content: "Inhalt",
      },
      layoutTitle: "Text und Papier",
      empty:
        "An diesen Tagen gibt es keine Nachrichten. Wähle andere Tage oder alle Tage, um den Chat zu sehen.",
      tabsLabel: "Einstellungen",
      previewTabsLabel: "Vorschau",
      previewRegion: "Chat-Vorschau",
    },
    subscribePage: {
      title: "Sieh alles, was die KI in deinem Chat gefunden hat",
      subtitle:
        "Pro öffnet die vollständige KI-Auswertung jedes Chats: jede Person, jedes Muster, jeden Moment. Mit dem KI-Coach und unbegrenzten Chat-PDFs.",
      activeTitle: "Dein Abo ist aktiv",
      activeSubtext:
        "Du hast vollen Zugriff auf alle Funktionen und unbegrenzte PDF-Downloads.",
      subscriptionIdLabel: "Abo-ID",
      emailLabel: "Verknüpfte E-Mail",
      validUntilLabel: "Gültig bis",
      openAnalyzer: "Chat-Analyse öffnen",
      continueBack: "Weiter, wo du warst",
      returning: "Alles bereit – du wirst zurückgebracht …",
      returningToPdf:
        "Alles bereit – wir bringen dich zurück und erstellen dein PDF …",
      openWrapped: "WhatsApp Wrapped öffnen",
      managePortal: "Abo verwalten",
      openingPortal: "Wird geöffnet …",
      logout: "Abmelden",
      logoutConfirm: "Möchtest du dich wirklich abmelden?",
      activating:
        "Zahlung erhalten — dein Abo wird aktiviert. Das dauert ein paar Sekunden.",
      linkErrorHint:
        "Verlängere unten oder verifiziere erneut mit der E-Mail und der Abo-ID aus deiner Bestätigungsmail.",
      planTier: "Pro-Zugang",
      firstMonth: "erster Monat",
      followOn: "danach {price} / Monat",
      fromAiTitle: "Deine Auswertung wartet auf dich",
      fromAiText:
        "Schließ das Abo ab, und du landest direkt wieder dort – der vollständige Bericht wird sofort erstellt.",
      fromPdfTitle: "Dein PDF wartet auf dich",
      fromPdfText:
        "Schließ das Abo ab, und du landest direkt wieder bei deinem Chat – sein vollständiges PDF wird sofort erstellt.",
      aiReadingTitle: "Die vollständige KI-Auswertung",
      aiReadingText:
        "Das Profil jeder Person und alle Muster, Themen und Momente, die die kostenlose Vorschau zurückhält. Für jeden Chat, den du mitbringst.",
      aiCoachTitle: "Der KI-Coach",
      aiCoachText:
        "Stell Rückfragen zu deinem Chat und hol dir Hilfe bei der Antwort. Auswertungen und Coach-Antworten zusammen: bis zu {n} am Tag.",
      pdfTitle: "Unbegrenzte vollständige Chat-PDFs",
      pdfText:
        "Ganze Chatverläufe mit jeder Nachricht samt Datum und Uhrzeit, zum Aufbewahren oder Ausdrucken. So viele du brauchst.",
      wrappedTitle: "Das komplette WhatsApp Wrapped",
      wrappedText:
        "Alle Wrapped-Folien, Gefühlsanalysen, Top-Sätze und teilbare Storys freischalten.",
      privacyTitle: "Privat von Grund auf",
      privacyText:
        "Dein Chat wird in deinem Browser gelesen. Für die KI werden Namen, Telefonnummern, E-Mails und Links ersetzt, bevor etwas gesendet wird. Wir speichern deinen Chat nicht, und der KI-Anbieter trainiert nicht damit.",
      compareTitle: "Kostenlose Vorschau oder Pro",
      compareFree: "Vorschau",
      comparePro: "Pro",
      compare_people: "Wer ist wer",
      compare_dynamics: "Wie ihr miteinander umgeht",
      compare_topics: "Worüber ihr redet",
      compare_highlights: "Unvergessliche Momente",
      compare_coach: "KI-Coach",
      compare_pdf: "Vollständiges Chat-PDF",
      compareAll: "Alle",
      compareCoachFree: "Ein paar Antworten am Tag",
      compareCoachPro: "Bis zu {n} am Tag",
      comparePdfFree: "{price} pro PDF",
      comparePdfPro: "Unbegrenzt",
      redirecting: "Weiterleitung zu Stripe …",
      secureTag:
        "🔒 Verschlüsselter Stripe-Checkout mit 256 Bit. Jederzeit kündbar.",
      restoreTitle: "Bestehenden Zugang wiederherstellen oder prüfen",
      restoreText:
        "Schon Abonnent? Gib deine E-Mail und deine Abo-ID (aus der Bestätigungsmail) ein, um dieses Gerät freizuschalten. Abos von vor dem Wechsel zu Stripe funktionieren weiterhin — nutze dafür die PayPal-ID, die mit I- beginnt.",
      emailFieldLabel: "E-Mail-Adresse",
      verifying: "Wird geprüft …",
      verifyCta: "Zugang prüfen",
      verifySuccess: "Abo erfolgreich verifiziert!",
      errorMissingFields: "Bitte gib E-Mail und Abo-ID ein.",
      errorVerifyFailed: "Das Abo konnte nicht verifiziert werden.",
      errorUnexpected: "Ein unerwarteter Fehler ist aufgetreten.",
      errorCheckout:
        "Der Checkout konnte nicht gestartet werden. Bitte versuche es erneut.",
      errorPortalMissing: "E-Mail oder Abo-ID fehlt.",
      errorPortalFailed: "Das Kundenportal konnte nicht geöffnet werden.",
    },
    courtEvidence: {
      mediaNotLoaded:
        "Deine Mediendateien sind nicht geladen: Der Chat wurde aus dieser Browser-Sitzung wiederhergestellt, die nur die Nachrichten behält. Zieh den .zip-Export noch einmal hinein, damit das Beweismittelverzeichnis sie aufnehmen und prüfen kann.",
      seoTitle:
        "WhatsApp-Chat als Beweismittel vor Gericht – sauberes PDF – WhatsAnalyze",
      seoDescription:
        "Verwandle deinen WhatsApp-Chat in ein sauberes, chronologisches PDF – jede Nachricht mit Absender und Zeitstempel. 100 % im Browser, ohne Upload.",
      heroEyebrow: "Gerichtsfester Chat-Export",
      heroTitle:
        '<span class="landing-hero__title-line">Dein Chat.</span><span class="landing-hero__title-line">Schwarz auf weiß.</span>',
      heroSubtitle:
        "Mach aus deinem WhatsApp-Export ein sauberes, chronologisches PDF – jede Nachricht, jeder Absender, jeder Zeitstempel. Erstellt komplett auf deinem Gerät.",
      heroCta: "PDF erstellen",
      heroNote: "Kostenlose Vorschau · Kein Konto · Kein Server-Upload",
      exampleBadge: "Beispieldokument · Alex und Sam sind erfunden",
      uploadTitle: "Export ablegen. PDF herunterladen.",
      pillar1Title: "Nichts verlässt dein Gerät",
      pillar1Text:
        "Dein Chat wird lokal in deinem Browser verarbeitet. Deine Nachrichten werden nie an einen Server geschickt.",
      pillar2Title: "Vollständig und chronologisch",
      pillar2Text:
        "Jede Nachricht in der richtigen Reihenfolge, mit Absender und Zeitstempel – keine Screenshot-Collage.",
      pillar3Title: "Fertig in Minuten",
      pillar3Text:
        "Chat exportieren, Datei ablegen, Dokument herunterladen. Ganz ohne Konto.",
      docEyebrow: "Das Dokument",
      docTitle: "Jede Nachricht. Jeder Zeitstempel.",
      docText:
        "Vor Gericht zählt, wer wann was geschrieben hat. Screenshots lassen sich leicht anzweifeln – ein sauberes, geordnetes Protokoll nicht.",
      docCard1Title: "Chronologische Reihenfolge",
      docCard1Text:
        "Nachrichten erscheinen genau so, wie sie passiert sind – vom ersten bis zum letzten Tag.",
      docCard2Title: "Absender und Uhrzeit an jeder Nachricht",
      docCard2Text:
        "Jeder Eintrag ist nummeriert, zugeordnet und sekundengenau mit Zeitstempel versehen.",
      docCard3Title: "Druckfertige A4-Seiten",
      docCard3Text:
        "Ein paginiertes PDF, das sich leicht drucken, abheften und in einer Verhandlung zitieren lässt.",
      docCard4Title: "Prüfbar per SHA-256",
      docCard4Text:
        "Das Deckblatt enthält Prüfsummen deiner Exportdatei und jedes Anhangs – so kann jeder nachprüfen, dass nichts verändert wurde.",
      casesEyebrow: "Für ernste Situationen gebaut",
      casesTitle: "Wenn ein Chat zum Beweis wird.",
      casesText:
        "Nutzer:innen haben WhatsAnalyze-PDFs bereits in echten Verfahren eingereicht.",
      case1Title: "Belästigung und Drohungen",
      case1Text:
        "Dokumentiere wiederholte Nachrichten und Anrufe – für eine Gewaltschutzanordnung oder Anzeige.",
      case2Title: "Scheidung und Sorgerecht",
      case2Text:
        "Lege Absprachen, Vorfälle und Gespräche vor dem Familiengericht vor – im Zusammenhang.",
      case3Title: "Echte Beziehung",
      case3Text:
        "Zeig, dass eine Ehe täglich gelebt wird und nicht nur auf dem Papier steht – für Visum und Behörden.",
      case4Title: "Arbeits- und Vertragsstreit",
      case4Text:
        "Mündliche Absprachen leben oft im Chat. Mach daraus ein Dokument, das du übergeben kannst.",
      caseLinkText: "Mehr erfahren",
      privacyEyebrow: "Privatsphäre",
      privacyTitle: "Zu sensibel für die Cloud. Deshalb nutzen wir keine.",
      privacyText:
        "Beweise sind die privatesten Daten, die du besitzt. WhatsAnalyze läuft komplett in deinem Browser: kein Upload, kein Konto, kein Server, der deinen Chat leaken könnte. Der Code ist Open Source.",
      stepsTitle: "In drei Schritten zum Dokument.",
      step1Title: "Chat exportieren",
      step1Text:
        "Öffne den Chat in WhatsApp und wähle „Chat exportieren“. „Ohne Medien“ reicht.",
      step2Title: "Datei ablegen",
      step2Text:
        "Zieh die .txt- oder .zip-Datei in das Feld auf dieser Seite. Sie bleibt auf deinem Gerät.",
      step3Title: "PDF herunterladen",
      step3Text:
        "Sieh dir das Dokument kostenlos in der Vorschau an und lade den kompletten Chat als PDF.",
      stepsGuideLink: "Ausführliche Export-Anleitung",
      quotesTitle: "Schon in echten Verfahren verwendet.",
      quote1Text:
        "Ich habe das PDF als Beweis in einem Belästigungsfall verwendet. Mit der klaren Zeitleiste aus Nachrichten und Anrufen konnte meine Anwältin sofort arbeiten.",
      quote1Attribution: "WhatsAnalyze-Nutzerin, Belästigungsfall",
      quote2Text:
        "Wir mussten zeigen, dass unsere Ehe echt ist – tägliche Nachrichten über Jahre. Der Export hat mehr gesagt als jede Urkunde.",
      quote2Attribution: "WhatsAnalyze-Nutzer, Visumstermin",
      faqTitle: "Fragen, beantwortet.",
      faq1Q: "Akzeptiert ein Gericht dieses PDF?",
      faq1A:
        "Nutzer:innen haben WhatsAnalyze-Exporte bereits erfolgreich in Belästigungs-, Familien- und Visumsverfahren eingereicht. Die Anforderungen unterscheiden sich je nach Gericht und Land – kläre das immer mit deiner Anwältin oder deinem Anwalt. Der Export enthält, was Gerichte typischerweise verlangen: wer wann was geschrieben hat.",
      faq2Q: "Reichen Screenshots nicht aus?",
      faq2A:
        "Screenshots sind schwer zu lesen, leicht aus dem Zusammenhang zu reißen und mühsam zu ordnen. Ein einziges chronologisches Dokument mit Absendern und Zeitstempeln ist für Anwälte und Richter deutlich einfacher zu prüfen.",
      faq3Q: "Wird mein Chat irgendwohin hochgeladen?",
      faq3A:
        "Nein. Analyse und PDF entstehen lokal in deinem Browser. Deine Nachrichten berühren nie unsere Server – das Projekt ist Open Source, jeder kann das überprüfen.",
      faq4Q: "Kann ich einen Gruppenchat exportieren?",
      faq4A:
        "Ja. Jede Person wird einzeln erkannt und alle Nachrichten stehen in exakter zeitlicher Reihenfolge.",
      faqCostQ: "Was kostet das?",
      faqCostA:
        "Chat analysieren und PDF-Vorschau sind kostenlos. Der Download des kompletten Dokuments ist ein Einmalkauf für {price} – ohne Abo, ohne Konto.",
      ctaTitle: "Bring es schwarz auf weiß.",
      ctaButton: "Jetzt Chat analysieren",
      ctaNote: "Kostenlose Vorschau · 100 % privat",
      disclaimer:
        "WhatsAnalyze ist ein Analyse- und Formatierungs-Tool, keine Rechtsberatung. Ob ein Beweis zugelassen wird, hängt von Gericht und Land ab – kläre die Anforderungen immer mit Anwalt oder Gericht.",
    },
    brandonAlt: {
      exampleBadge: "Beispielbericht · Anna & Ben sind fiktiv",
      exampleQuestion: "Wer steckt mehr Mühe in diesen Chat?",
      exampleAnswer:
        "Vor allem Anna. Sie beginnt etwa zwei Drittel eurer Gespräche und stellt die meisten Nachfragen. Ben antwortet aber herzlich und schnell und plant die meisten Treffen, die Mühe ist also auf beiden Seiten echt, nur unterschiedlich verteilt.",
      exampleVibe: "Pläne & Insider-Witze",
      exampleSummary:
        "Anna und Ben halten sich den ganzen Tag auf dem Laufenden und mischen Wochenendpläne mit Running Gags. Der Ton ist herzlich und neckisch, kleine Meinungsverschiedenheiten sind schnell vergessen.",
      navLabel: "What Brandon Thinks Alternative",
      seoTitle: "Ist What Brandon Thinks sicher? Preis, Codes & Alternative",
      seoDescription:
        "Ist What Brandon Thinks sicher, was kostet es, gibt es eine Gratis-Version oder Promo-Codes? Antworten von seinen eigenen Seiten, neben der KI-Analyse von WhatsAnalyze.",
      heroTitle:
        "Brandon liest deinen Chat auf seinen Servern. Wir lesen ihn auf deinem Handy, kostenlos.",
      heroSubtitle:
        "Lass die KI deinen WhatsApp-Chat lesen – die Stimmung, die Rolle jeder Person, wer sich mehr Mühe gibt, eure wiederkehrenden Themen – ohne pro Bericht zu zahlen und ohne deinen Chat auf fremde Server hochzuladen.",
      heroCta: "Kostenlose KI-Analyse starten",
      heroNote:
        "Kostenlose KI auf deinem Gerät · Kein Konto · Dein Chat verlässt nie dein Gerät",
      compareEyebrow: "Im Vergleich",
      compareTitle: "WhatsAnalyze vs. What Brandon Thinks",
      compareText:
        "Beide lesen einen exportierten Chat und sagen dir, was er über die Beziehung verrät. Der Unterschied: was es kostet und wohin dein Chat geht.",
      row1Label: "Preis",
      row1Us:
        "Kostenlose Statistiken und kostenlose KI auf dem Gerät. Pro für die tiefere Cloud-KI: {price}/Monat",
      row1Them:
        "Der Anfang des ersten Berichts ist gratis; volle Berichte kosten je nach Land, Preis an der Kasse. Abo: 26,99 €/Monat",
      row2Label: "Wo die KI läuft",
      row2Us:
        "In deinem Browser, auf deinem Gerät (kostenlos), oder anonymisiert in der Cloud, wenn du willst",
      row2Them: "In der Cloud: Anthropic, Google Gemini oder OpenRouter",
      row3Label: "Chat hochladen",
      row3Us: "Nicht nötig: Der Gerätemodus liest die Datei lokal",
      row3Them:
        "Erforderlich: Dein Export oder eine Bildschirmaufnahme geht auf deren Server",
      row4Label: "Gespeicherte Chats",
      row4Us: "Keine. Wir speichern deinen Chat nie",
      row4Them: "Gelöscht innerhalb von 7 Tagen nach deinem letzten Bericht",
      row5Label: "Konto",
      row5Us: "Nicht nötig",
      row5Them: "Anmeldung per E-Mail mit 6-stelligem Code",
      row6Label: "Anonymisiert, bevor die KI liest",
      row6Us:
        "Ja: Namen, Nummern, E-Mails und Links werden auf deinem Gerät ersetzt",
      row6Them: "In der Datenschutzerklärung nicht erwähnt",
      sourceLead:
        "Von den eigenen Seiten von What Brandon Thinks, gelesen am {date}:",
      safeEyebrow: "Sicherheit",
      safeTitle: "Ist What Brandon Thinks sicher?",
      safeText:
        "Dahinter steht eine eingetragene französische Firma. Sie veröffentlicht eine Datenschutzerklärung, nimmt Zahlungen über Stripe an und löscht hochgeladene Chats innerhalb von 7 Tagen nach deinem letzten Bericht. Der Unterschied ist, wohin dein Chat geht. So beschreiben sich beide Dienste selbst.",
      safeThemTitle: "What Brandon Thinks",
      safeThem1:
        "Dein Chat wird auf deren Server (Supabase und Vercel) hochgeladen und auf dem Weg dorthin und bei der Speicherung verschlüsselt.",
      safeThem2:
        "Hochgeladene Chats werden innerhalb von 7 Tagen nach deinem letzten Bericht gelöscht; jeder neue bezahlte Bericht startet die Frist neu. Berichte bleiben, bis du sie löschst.",
      safeThem3:
        "Die Berichte schreiben Anthropic, Google Gemini oder OpenRouter. Laut What Brandon Thinks trainieren weder der Dienst noch diese Anbieter KI mit deinem Chat.",
      safeThem4:
        "Die Datenschutzerklärung sagt nicht, dass Namen oder Telefonnummern entfernt werden, bevor die KI den Chat liest.",
      safeThem5:
        "Der Dienst gibt begrenzte Daten an Werbeplattformen weiter, etwa eine gehashte E-Mail-Adresse und deine Käufe, um seine Werbung zu messen.",
      safeThem6:
        "Betreiber ist L4Forge SAS in Frankreich, es gilt also die DSGVO.",
      safeUsTitle: "WhatsAnalyze",
      safeUs1:
        "Dein Chat wird in deinem Browser gelesen. Die Statistiken und die KI auf deinem Gerät schicken nichts weg.",
      safeUs2:
        "Für die Cloud-KI macht dein Browser vorher aus Namen „Person A“ und „Person B“ und entfernt Telefonnummern, E-Mails, Links und IBANs. Du siehst vor dem Start genau, was gesendet wird.",
      safeUs3:
        "Wir speichern deinen Chat nicht, und unser KI-Anbieter (Anthropic oder OpenAI) trainiert nicht damit.",
      safeUs4:
        "Ein gespeicherter Chat bleibt in deinem Browser, nicht auf unseren Servern. Mit einem Tipp vergisst du ihn.",
      priceEyebrow: "Preis",
      priceTitle: "Preis, Gratis-Version und Promo-Codes",
      priceCard1Title: "Was es kostet",
      priceCard1Text:
        "Ein Bericht von What Brandon Thinks wird einmal bezahlt und hat keinen festen Preis: Er hängt von deinem Land und deinem Chat ab und steht auf der Bezahlseite. Der Ultimate Report kostet 44,99 €. Das Brandon-Abo kostet 26,99 € im Monat für vier Berichte, einen monatlichen Ultimate Report und Nachrichten an Brandon. WhatsAnalyze: Statistiken und die KI auf dem Gerät sind kostenlos, Pro kostet {price} im Monat.",
      priceCard2Title: "Gratis-Version",
      priceCard2Text:
        "Dein erster Bericht bei What Brandon Thinks startet gratis, ohne Karte: Du liest den Anfang, meist ein Fünftel bis ein Viertel, und zahlst für den Rest. Bei WhatsAnalyze sind die Statistiken und die KI auf dem Gerät komplett kostenlos, und die Cloud-KI gibt dir eine kostenlose Vorschau.",
      priceCard3Title: "Promo- und Rabattcodes",
      priceCard3Text:
        "Auf der eigenen Website von What Brandon Thinks haben wir keine Promo- oder Rabattcodes gefunden. Es gibt einen Gratis-Bericht für jede geworbene Person, die ihren Bericht freischaltet, und manche Angebote enthalten einen Einmal-Code für einen Gratis-Bericht. Für Codes auf anderen Seiten können wir nicht bürgen. WhatsAnalyze braucht keinen Code.",
      coachEyebrow: "Ask Brandon",
      coachTitle: "Ask Brandon vs. der KI-Coach von WhatsAnalyze",
      coachText:
        "Mit beiden kannst du nach dem Bericht weiter über deinen Chat reden.",
      coachThemTitle: "Brandon auf WhatsApp",
      coachThem1: "Du schreibst Brandon direkt auf WhatsApp, über alles.",
      coachThem2:
        "Das gehört zum Brandon-Abo (26,99 € im Monat), mit 30 Nachrichten am Tag.",
      coachThem3:
        "Es wird seit November 2026 nach und nach freigeschaltet, deshalb ist es für dich vielleicht noch nicht verfügbar.",
      coachUsTitle: "KI-Coach von WhatsAnalyze",
      coachUs1:
        "Direkt unter deiner KI-Auswertung: Frag alles über den Chat, oder füg eine Nachricht ein, die du gleich schicken willst, und bekomm eine ruhigere, klarere Version.",
      coachUs2:
        "Ein paar Cloud-Antworten am Tag sind kostenlos, Pro gibt dir mehr. Auf deinem Gerät ist es kostenlos.",
      coachUs3:
        "Anonymisiert wie die Auswertung, bevor die Cloud-KI etwas sieht.",
      privacyEyebrow: "Datenschutz bei WhatsAnalyze",
      privacyTitle:
        "Dein Chat enthält auch die Nachrichten einer anderen Person",
      privacyText:
        "Ein exportierter Chat enthält nicht nur deine Worte, sondern auch die des anderen. Am sichersten analysierst du ihn dort, wo er nie weggeht.",
      pillar1Title: "Läuft auf deinem Gerät",
      pillar1Text:
        "Das kostenlose KI-Modell wird einmal geladen und läuft in deinem Browser. Dein Chat wird im Speicher gelesen, nichts wird hochgeladen.",
      pillar2Title: "Anonymisiert für die Cloud",
      pillar2Text:
        "Wählst du die Cloud-KI, werden Namen zu „Person A“ und „Person B“, Telefonnummern, E-Mails und Links werden vorher entfernt. Die Namen werden nur auf deinem Gerät wieder eingesetzt.",
      pillar3Title: "Nur auf deinem Gerät",
      pillar3Text:
        "Dein Chat wird in deinem Browser gespeichert, damit du zu ihm zurückkommen kannst, nie auf unseren Servern, und wir trainieren keine Modelle damit. Vergiss ihn mit einem Tipp, wann immer du willst.",
      faqTitle: "Fragen zum Wechsel",
      faq1Q: "Gibt es eine kostenlose Version von What Brandon Thinks?",
      faq1A:
        "Bei What Brandon Thinks liest du den Anfang deines ersten Berichts kostenlos, meist ein Fünftel bis ein Viertel, und zahlst für den Rest. Die Statistiken und die KI-Analyse auf dem Gerät von WhatsAnalyze sind komplett kostenlos, ohne Konto und ohne Limit, wie viele Chats du analysierst.",
      faq2Q: "Ist What Brandon Thinks sicher?",
      faq2A:
        "Betreiber ist L4Forge SAS, eine französische Firma. Laut eigenen Angaben verschlüsselt der Dienst Chats auf dem Weg und bei der Speicherung, löscht hochgeladene Chats innerhalb von 7 Tagen nach deinem letzten Bericht und trainiert keine KI damit. Dein Chat landet aber auf deren Servern. Wenn du gar keinen Chat hochladen möchtest: Die KI von WhatsAnalyze liest ihn auf deinem Gerät in deinem Browser und schickt nichts weg.",
      faq3Q: "Ist WhatsAnalyze wirklich kostenlos?",
      faq3A:
        "Ja. Chat-Statistiken und die KI auf dem Gerät sind kostenlos. Pro ({price}/Monat) bringt die tiefere Cloud-KI-Analyse und unbegrenzte PDF-Exporte – das brauchst du nur, wenn du das willst.",
      faq4Q: "Welche Chats kann ich analysieren?",
      faq4A:
        "Jeden WhatsApp-Chat, den du exportierst, von iPhone oder Android, Einzel- oder Gruppenchat, in jeder Sprache. Exportiere ihn ohne Medien und zieh die .zip- oder .txt-Datei in den Analyzer.",
      ctaTitle: "Analysiere deinen Chat privat und kostenlos",
      ctaButton: "KI-Analyse starten",
      ctaNote: "Kein Konto · Kein Upload im Gerätemodus",
      disclaimer:
        "What Brandon Thinks ist eine Marke des jeweiligen Inhabers. WhatsAnalyze ist damit weder verbunden noch wird es davon unterstützt. KI-Analysen dienen der Reflexion, nicht als professionelle Beratung.",
    },
    brandonPromo: {
      navLabel: "What Brandon Thinks Gutscheincode",
      seoTitle:
        "What Brandon Thinks Gutscheincode {year}: Was wirklich funktioniert – WhatsAnalyze",
      seoDescription:
        "Auf der Suche nach einem What Brandon Thinks Gutscheincode? Wir haben keinen funktionierenden öffentlichen Code gefunden. So sparst du wirklich: kostenlose KI-Chatanalyse und Pro im ersten Monat für {intro} statt {price}.",
      heroTitle:
        "Du suchst einen What Brandon Thinks Gutscheincode? Hier ist ein besseres Angebot.",
      heroSubtitle:
        "Wir haben keinen öffentlichen Code für What Brandon Thinks gefunden, der funktioniert, und die Codes auf Gutscheinseiten sind nicht geprüft. WhatsAnalyze liest deinen Chat kostenlos mit KI, und Pro kostet im ersten Monat nur {intro}.",
      heroCta: "Oder erst die kostenlose KI-Analyse testen",
      heroNote:
        "Kein Code nötig · Kein Konto · Im kostenlosen Modus verlässt dein Chat nie dein Gerät",
      dealLabel: "Kein Code nötig",
      dealTitle: "Erster Monat WhatsAnalyze Pro",
      dealOff: "−{percent} %",
      dealTerms:
        "Danach {price}/Monat, jederzeit kündbar. Wird beim Bezahlen automatisch abgezogen.",
      dealButton: "Pro für {intro} holen",
      dealPdf:
        "Nur das PDF? Das komplette Chat-PDF kostet einmalig {pdf} statt {pdfList}.",
      optionsEyebrow: "Deine Möglichkeiten",
      optionsTitle: "Weniger zahlen, oder gar nichts",
      optionsText:
        "Kein geheimer Code nötig. Das sind die Wege, die wir bestätigen konnten, die günstigsten zuerst.",
      option1Title: "Kostenlose KI-Analyse bei WhatsAnalyze",
      option1Text:
        "Die Stimmung eures Chats, wer sich mehr Mühe gibt, eure wiederkehrenden Themen. Läuft in deinem Browser: kostenlos, ohne Konto, ohne Limit.",
      option2Title: "Pro für {intro} im ersten Monat",
      option2Text:
        "Die ausführliche Cloud-KI-Analyse und unbegrenzte PDF-Exporte, {percent} % günstiger im ersten Monat. Nichts zu kopieren oder einzugeben.",
      option2Link: "Pro ansehen",
      option1Link: "Kostenlos testen",
      option3Title: "Die kostenlose Vorschau von What Brandon Thinks",
      option3Text:
        "Die Seite zeigt einen Teil deines Berichts, bevor du zahlst. Dafür brauchst du keinen Code.",
      option4Title: "Das Empfehlungsprogramm von What Brandon Thinks",
      option4Text:
        "Laut der FAQ bekommst du für jede Person, die ihren Bericht freischaltet, einen kostenlosen Bericht.",
      uploadTitle: "Starte mit der kostenlosen Analyse",
      faqTitle: "Fragen zum Gutscheincode",
      faq1Q: "Gibt es einen Gutscheincode für What Brandon Thinks?",
      faq1A:
        "Wir haben keinen öffentlichen Code gefunden, der funktioniert. Auf der eigenen Website haben wir keinen gefunden, und die Codes auf Gutscheinseiten sind nicht geprüft. Bestätigen konnten wir die kostenlose Vorschau und das Empfehlungsprogramm, oder eine kostenlose Alternative wie WhatsAnalyze.",
      faq2Q: "Brauche ich einen Code für den WhatsAnalyze-Rabatt?",
      faq2A:
        "Nein. Der erste Monat Pro kostet {intro} statt {price}, und der Rabatt wird beim Bezahlen automatisch abgezogen. Du musst nichts kopieren oder eingeben.",
      faq3Q: "Was passiert nach dem ersten Monat?",
      faq3A:
        "Pro verlängert sich für {price}/Monat. Du kannst jederzeit vor der Verlängerung kündigen.",
      faq4Q: "Ist WhatsAnalyze ohne Pro kostenlos?",
      faq4A:
        "Ja. Chat-Statistiken und die KI-Analyse auf deinem Gerät sind kostenlos, ohne Konto und ohne Limit. Pro bringt die ausführliche Cloud-KI und unbegrenzte PDF-Exporte.",
      compareLink: "WhatsAnalyze und What Brandon Thinks im direkten Vergleich",
      ctaTitle: "Spar dir die Codesuche: Pro für {intro}",
      ctaNote: "Kein Code nötig · Jederzeit kündbar",
    },
    relationshipProof: {
      seoTitle:
        "Beziehung nachweisen mit WhatsApp-Chats – Beweise für Visum & Behörden",
      seoDescription:
        "Mach aus Jahren von WhatsApp-Nachrichten ein klares PDF – Zeitstempel, Statistiken und Alltagsgespräche, die eine echte Beziehung belegen. 100 % privat.",
      heroEyebrow: "Beziehungsnachweis",
      heroTitle:
        '<span class="landing-hero__title-line">Jahre voller „Guter Morgen 😘“.</span><span class="landing-hero__title-line">Ein Dokument.</span>',
      heroSubtitle:
        "Für Visumsanträge und Behördentermine: Verwandle euren Chatverlauf in einen klaren Nachweis einer echten, gelebten Beziehung.",
      heroCta: "PDF erstellen",
      heroNote: "Kostenlose Vorschau · Kein Konto · Kein Server-Upload",
      uploadTitle: "Export ablegen. Nachweis herunterladen.",
      statsEyebrow: "Das ganze Bild",
      statsTitle: "Beständigkeit kann man nicht faken.",
      statsText:
        "Behörden achten auf regelmäßigen, natürlichen Kontakt über lange Zeit. Genau das zeigen eure Chat-Statistiken – auf einen Blick.",
      stat1Title: "Nachrichten im Zeitverlauf",
      stat1Text:
        "Eine Aufstellung eurer Nachrichten Monat für Monat zeigt Kontakt, Jahr für Jahr.",
      stat2Title: "Von der ersten bis zur letzten Nachricht",
      stat2Text:
        "Das Dokument zeigt, wann euer Gespräch begann – und dass es nie aufgehört hat.",
      stat3Title: "Beide Seiten schreiben",
      stat3Text:
        "Nachrichtenzahlen pro Person zeigen einen echten Dialog – keine Einbahnstraße.",
      stat4Title: "Dokumentierter Alltag",
      stat4Text:
        "Das vollständige Protokoll zeigt, was keine Urkunde kann: Alltag, Pläne und Fürsorge.",
      casesEyebrow: "Einsatzbereiche",
      casesTitle: "Für Momente, die über eure Zukunft entscheiden.",
      casesText:
        "Ein Chatverlauf ergänzt Urkunden und Fotos um das, was am schwersten zu fälschen ist: gelebte Kommunikation.",
      case1Title: "Verlobten- und Ehegattenvisum",
      case1Text:
        "Zeigt laufende Kommunikation vor und nach euren Treffen – eine Kernanforderung in Visumsverfahren.",
      case2Title: "Familiennachzug",
      case2Text:
        "Belegt, dass eure Beziehung über Grenzen und Zeitzonen hinweg täglich gelebt wird.",
      case3Title: "Aufenthalt und Einbürgerung",
      case3Text:
        "Zeigt bei Interviews und Verlängerungen Kommunikation über die gesamte Dauer eurer Ehe.",
      case4Title: "Mehr als ein Papier",
      case4Text:
        "Schon verheiratet? Zeigt die täglichen Gespräche hinter den Papieren – gegenüber Behörden oder vor Gericht.",
      caseLinkText: "Chats als Beweismittel",
      privacyEyebrow: "Privatsphäre",
      privacyTitle: "Eure Nachrichten sind niemandes Sache. Auch nicht unsere.",
      privacyText:
        "WhatsAnalyze läuft komplett in eurem Browser: kein Upload, kein Konto, kein Server. Ihr entscheidet, was ins PDF kommt und wer es sieht. Der Code ist Open Source.",
      stepsTitle: "In drei Schritten zu euren Beweisen.",
      step1Title: "Chat exportieren",
      step1Text:
        "Öffnet den Chat in WhatsApp und wählt „Chat exportieren“. „Ohne Medien“ reicht.",
      step2Title: "Datei ablegen",
      step2Text:
        "Zieht die .txt- oder .zip-Datei in das Feld auf dieser Seite. Sie bleibt auf eurem Gerät.",
      step3Title: "PDF herunterladen",
      step3Text:
        "Seht euch das Dokument kostenlos in der Vorschau an und ladet den kompletten Chat als PDF.",
      stepsGuideLink: "Ausführliche Export-Anleitung",
      faqTitle: "Fragen, beantwortet.",
      faq1Q: "Reicht ein Chat-Export für einen Visumsantrag?",
      faq1A:
        "Kein einzelnes Dokument reicht. Behörden wollen ein Paket: Urkunden, Fotos, Reisedokumente – und Nachweise der laufenden Kommunikation. Ein sauberes Chat-PDF ist einer der stärksten Wege, Letzteres zu zeigen.",
      faq2Q: "Worauf achten Behörden wirklich?",
      faq2A:
        "Auf Beständigkeit und Echtheit: regelmäßige Nachrichten über den gesamten Zeitraum, natürliche Alltagsgespräche und Kommunikation rund um Besuche und Meilensteine.",
      faq3Q:
        "Unser Chat ist nicht in der Amtssprache. Brauchen wir eine Übersetzung?",
      faq3A:
        "Viele Behörden verlangen beglaubigte Übersetzungen ausgewählter Passagen. Ein chronologisches PDF gibt eurer Übersetzerin – und der Behörde – eine saubere, zitierbare Quelle.",
      faq4Q: "Wird unser Chat irgendwohin hochgeladen?",
      faq4A:
        "Nein. Alles läuft lokal in eurem Browser – eure Nachrichten verlassen euer Gerät nie. Das Projekt ist Open Source.",
      faqCostQ: "Was kostet das?",
      faqCostA:
        "Chat analysieren und PDF-Vorschau sind kostenlos. Der Download des kompletten Dokuments ist ein Einmalkauf für {price} – ohne Abo, ohne Konto.",
      ctaTitle: "Zeigt, dass es echt ist.",
      ctaButton: "Jetzt Chat analysieren",
      ctaNote: "Kostenlose Vorschau · 100 % privat",
      disclaimer:
        "WhatsAnalyze ist keine Migrationsberatung und keine Kanzlei. Die Anforderungen unterscheiden sich je nach Land und Fall – klärt sie immer mit eurer Anwältin, eurem Anwalt oder der zuständigen Behörde.",
    },
    wrappedAiTeaser: {
      text: "Wähle eine Frage und lade auf der nächsten Seite denselben Chat-Export hoch.",
      // The line under the features on /wrapped/ (pages/wrapped/index.vue).
      landingLead:
        "Mehr als Zahlen? Die KI liest denselben Chat und sagt dir, wer sich mehr Mühe gibt, wie die Stimmung ist und was immer wieder Thema ist.",
      landingLink: "WhatsApp Chat Analyse mit KI",
    },
    wrapped: {
      heroTitle: "WhatsApp Wrapped {currentYear}",
      heroSubtitle:
        "Ihr WhatsApp-Jahr, zusammengefasst in faszinierenden Einblicken! Entdecken Sie Ihre besten Chat-Freunde, aktivsten Zeiten und lustige Fakten über Ihre Gespräche.",
      analyzeSafely:
        "Analysieren Sie Ihre Chats sicher: Die Verarbeitung erfolgt vollständig lokal in Ihrem Browser—Ihre Daten verlassen niemals Ihr Gerät.",
      ctaButton: "Jetzt starten",
      featuresTitle: "Was ist in Ihrem WhatsApp Wrapped?",
      featuresList: {
        topChatters:
          "📊 Top-Chatter: Sehen Sie, mit wem Sie dieses Jahr am meisten gesprochen haben.",
        peakTimes:
          "⏰ Spitzenzeiten: Entdecken Sie, wann Sie am aktivsten sind.",
        mostUsedEmojis:
          "😂 Meistgenutzte Emojis: Finden Sie heraus, welche Emojis Sie am meisten nutzen.",
        messageInsights:
          "💬 Nachrichten-Insights: Sehen Sie Nachrichtenanzahl, Wortanzahl und Muster im Laufe der Zeit.",
        groupChats:
          "👥 Gruppenchats: Tauchen Sie in Gruppendynamik ein und entdecken Sie, wer am meisten spricht.",
      },
      ctaSectionTitle: "Entdecken Sie Ihre WhatsApp-Geschichte",
      ctaSectionText:
        "Neugierig, mit wem Sie dieses Jahr am meisten geschrieben haben oder welches Ihr meistgenutztes Emoji ist? Entdecken Sie lustige Fakten, versteckte Muster und spannende Einblicke in Ihre WhatsApp-Chats mit nur einem Klick.",
      funFactsTitle: "Lustige Fakten über WhatsApp-Chats",
      funFactsIntro:
        "Wussten Sie, dass der durchschnittliche Nutzer über 42 Nachrichten pro Tag auf WhatsApp sendet? Oder dass Emojis über 20% aller Nachrichten ausmachen?",
      funFactsList: {
        longestChat:
          "🎉 Längste Gruppenchats dauerten über 36 Stunden ununterbrochen!",
        topEmoji:
          "😂 Meistgenutztes Emoji {currentYear}? Das lachende Gesicht mit Freudentränen!",
        busiestDay: "📅 Der geschäftigste WhatsApp-Tag des Jahres: Silvester.",
      },
      howToExportTitle: "So exportieren Sie Ihren WhatsApp-Chat",
      howToExport: {
        iPhoneTitle: "Auf dem iPhone:",
        iPhoneStep1:
          "Öffnen Sie WhatsApp und gehen Sie zu dem Chat oder Gruppenchat, den Sie exportieren möchten.",
        iPhoneStep2:
          "Tippen Sie oben auf den Namen des Chats, scrollen Sie nach unten und wählen Sie Chat exportieren.",
        iPhoneStep3:
          "Wählen Sie Ohne Medien und speichern Sie die Datei lokal.",
        androidTitle: "Auf Android:",
        androidStep1:
          "Öffnen Sie WhatsApp und gehen Sie zu dem Chat oder Gruppenchat, den Sie exportieren möchten.",
        androidStep2:
          "Tippen Sie oben rechts auf die drei Punkte und dann auf Mehr > Chat exportieren.",
        androidStep3:
          "Wählen Sie Ohne Medien und speichern Sie die Datei auf Ihrem Gerät.",
      },
      testimonial1:
        "WhatsApp Wrapped hat mir eine völlig neue Perspektive auf meine Gespräche gegeben. Ich war überrascht, meine aktivsten Zeiten und Kontakte zu sehen. Es ist lustig und aufschlussreich!",
      testimonial2:
        "Ich liebe die Emoji-Statistiken! Es ist eine unterhaltsame Art, meine Chats zu reflektieren und zu sehen, wie sich meine Beziehungen im Laufe des Jahres entwickelt haben.",
    },
    titleGoogle: "WhatsAnalyze - The WhatsApp Chat Analyzer",
    metaDescription:
      "WhatsApp Analyzer ✓ Jetzt mit Gruppenchats ✓ Enthülle den Charakter deiner Freunde ✓ Kostenlose Statistiken und PDF chat export - Starte jetzt!",
    metaDescriptionWhatsExport:
      "Beliebtester WhatsApp Analyzer ✓ Jetzt mit PDF chat export ✓ Enthülle den Charakter deiner Freunde ✓ Kostenlose Statistiken. Get Started now!",
    metaDescriptionSignal:
      "Wechsel von WhatsApp zu Signal ✓ Übertrage deine Gruppenchats ✓ Erstelle Backups",
    writeUs: "Schreibe uns!",
    cardText:
      "Hast du Feedback für uns? Hat etwas nicht funktioniert? Hast du Verbesserungsvorschläge? Lass es uns wissen!",
    messageReceived: "Wir haben deine Nachricht erhalten!",
    name: "Name fehlt",
    email: "E-Mail muss gültig sein",
    rating: "Bewertung fehlt",
    nown: "Bekannt aus:",
    ctaBullets:
      "✓ Gruppen Chats ✓ Erstelle ein PDF aus deinem Chat ✓ Privat und Sicher",
    backupWhatsApp: "Backup deine WhatsApp Daten",
    exportAsPDF: "Speichere deinen Chat als PDF",
    convertToPDF: "Konvertiere deinen exportierten WhatsApp Chat zu PDF",
    getFreePDFPreview: "Hole dir eine kostenlose PDF-Vorschau",
    generateYourChatPDF: "Erzeuge Dein Chat-PDF",
    getChatBeautiful:
      "Erhalte deinen Chat als schönes PDF mit aufschlussreichen Einblicken und interessanten Fakten. Meistverwendete Smileys, Share of Speech und vieles mehr ...",
    analyzeMyChat: "Chat jetzt Analysieren",
    analyzeYourOwnWhatsapp: "Analysiere deinen eigenen WhatsApp-Daten",
    analyzeInSeconds: "Analysiere dein WhatsApp Chat in Sekunden",
    revealInsights:
      "Erhalte Einblicke in <strong>deine Chats</strong> - Jetzt mit noch mehr Graphen, <strong>gratis Statistiken</strong> und kompleten <strong>PDF export</strong>",
    interestedAbout:
      "Interessiert an deinen eigenen Chat-Daten? Take deep dive in your data!",
    analyzeYourChat: "Jetzt starten",
    analyzeYourChatTitle:
      "Chat Beispiel Analyse - Jetzt auch für Gruppen Chats",
    analyzeYourChatLong:
      "Analysiere deinen Chat, decken unbekannte Fakten auf und überraschen deine Freunde mit Einblicken in deine Kommunikation.",
    donateWithPaypal: "Mit PayPal spenden",
    didWeMake: "Dein Bild wird erstellt",
    imageReady: "Dein Bild ist fertig",
    saveImage: "Bild speichern",
    imageFailed:
      "Das Bild konnte nicht erstellt werden. Bitte versuche es erneut.",
    preparingAnalysis: "Deine Analyse wird vorbereitet…",
    buyUsCoffee:
      "WhatsAnalyze ist kostenlos. Wenn es dir geholfen hat, hält eine Spende es am Laufen.",
    getResults:
      "Du erhältst alle Ergebnisse als Bild, genau wie auf deinem Gerät dargestellt. Die Generierung kann eine Weile dauern.",
    headerTextFeaturesTable: "Eigenschaften und Lösungen der PDF-Export-Tools",
    goToPDF: "Gehe zum PDF-Download",
    downloadPDF: "Den Chat als PDF herunterladen",
    pdfMediaIncluded: "{found} von {total} Mediendateien enthalten",
    pdfMediaMissing:
      "In deinem Export fehlen {missing} der Dateien, auf die der Chat verweist. Das PDF kann sie nur auflisten, nicht zeigen. Um sie aufzunehmen, exportiere den Chat in WhatsApp erneut mit „Medien einbeziehen“.",
    pdfStyleCourtHint:
      "Nüchternes Schwarz-Weiß-Protokoll mit Integritäts-Hash, Beweismittelverzeichnis und Unterschriftenfeld – für Gerichte und Behörden.",
    pdfStyleCourtFeature1:
      "Nummerierte Zeilen mit exakten Zeitstempeln (JJJJ-MM-TT HH:mm:ss)",
    pdfStyleCourtFeature2:
      "SHA-256-Prüfsumme deiner Exportdatei auf dem Deckblatt",
    pdfStyleCourtFeature3:
      "Beweismittelverzeichnis mit eigener Prüfsumme je Anhang",
    pdfStyleCourtFeature4: "Heftrand, „Seite X von Y“ und Unterschriftenfeld",
    fullChat: "Dein vollständiger Chat",
    tabItemiOS1:
      "<span>Auf dem iPhone öffne <b>WhatsApp</b> und den <b>Chat</b> oder <b>Gruppenchat</b>, den Du exportieren möchtest > oben <b>tippe auf</b> den <b>Name</b> des Chats.</span>",
    tabItemiOS2: "<span>In der Chat-Info ganz nach unten blättern.</span>",
    tabItemiOS3: "<span>Tippe auf <b>Chat exportieren</b>.</span>",
    tabItemiOS4: "<span>Wähle <b >Ohne Medien</b>.</span>",
    tabItemiOS5:
      "<span>Tippe auf <b>Speichern in Dateien</b>, um es auf deinem iPhone zu speichern.</span>",
    tabItemiOS6:
      "<span>Schließlich wähle <b >Auf meinem iPhone</b> und <b >Speichern</b>, um es lokal zu speichern.</span>",
    tabItemiOS7:
      "<span>Zuletzt kannst Du deine exportierte .zip-Datei auswählen, um sie zu analysieren.</span>",
    tabItemAndroid1:
      "<span>Auf deinem Android-Telefon öffne diese Website in <b>Chrome</b>, tippe auf die Schaltfläche <b>Zum Homescreen hinzufügen</b> und drücke auf installieren</span>",
    tabItemAndroid2:
      "<span>Öffne <b>WhatsApp</b> und tippe auf den Chat, den Du exportieren möchtest > tippe auf die <b>drei Punkte</b> in der oberen rechten Ecke.</span>",
    tabItemAndroid3: "<span>Tippe im neuen Menü auf <b>Mehr</b>.</span>",
    tabItemAndroid4: "<span>Tippe auf <b>Chat exportieren</b>.</span>",
    tabItemAndroid5:
      "<span>Wähle <b>Ohne Medien</b> oder <b>Einschließlich Medien</b>, wenn du deine Bilder und andere Dateien mitexportieren möchtest.</span>",
    tabItemAndroid6:
      "<span>Tippe jetzt in der Teilen-Ansicht auf <b>WhatsAnalyze</b>. Hast du Schritt 1 übersprungen, schick die Datei per <b>E-Mail</b> an dich selbst oder speichere sie in <b>Google Drive</b>.</span>",
    selectFile: "Datei über obige Box auswählen.",
    messages: "Nachrichten",
    totalWords: "Total words:",
    mostUsedEmojie: "Meist verwendete Emojis:",
    longestMessage: "Längste Nachricht:",
    uniqueWords: "Wortbestand (einzigartig verwendete Wörter):",
    avgWords: "Durchschnittliche Wörter pro Nachricht:",
    firstMessage: "erste Nachricht",
    lastMessage: "Letzte Nachricht",
    youChatted: "Du hast gechattet für",
    days: "Tage",
    messagesTotal: "Nachrichten insgesamt",
    faqWhatsapp: "FAQs zu WhatsApp-Chats",
    privacyFAQTitle: "Sind meine Chat-Daten wirklich privat?",
    privacyFAQContent:
      "Ja. Die Statistiken werden in Ihrem Browser berechnet, und Ihr Chat wird nur auf diesem Gerät gespeichert, damit Sie zu ihm zurückkehren können. Auf unseren Servern wird er nie gespeichert. Nur zwei Dinge verlassen Ihr Gerät, und nur wenn Sie sie wählen: Die Cloud-KI erhält einen anonymisierten Auszug (Namen ersetzt, Telefonnummern, E-Mail-Adressen und Links entfernt), und ein Teilen-Link speichert eine verschlüsselte Kopie der Ergebnisse, nie den Chat selbst. Gespeicherte Chats können Sie jederzeit vergessen, und den Open-Source-Code können Sie auf GitHub einsehen.",
    howToExport: "Wie man seinen WhatsApp-Chat exportiert",
    howToExportOn: "Exportiere deinen Chat",
    howToExportLong:
      "          Jeder kann ganz einfach seinen WhatsApp-Chat oder Gruppenchat exportieren. Open\n          WhatsApp auf dem Gerät, mit dem Du gerade eingeloggt sind > Tippe auf den\n Chat > Gehe zu den Chats-Einstellungen > Scrolle nach unten und tippe auf Chat exportieren >\n          Exportiere mit oder ohne Medien.",
    howToGroup: "So exportierst Du deinen WhatsApp-Gruppenchat",
    howToGroupLong:
      'Das Exportieren deines WhatsApp-Gruppenchats funktioniert wie ein normaler Chat. Öffne up\n          WhatsApp mit dem Gerä. Gehe auf den Chat\n und tippe auf "Mehr" und dann auf "Chat exportieren". Du können nun wählen, ob Du\n" + " den Chat mit oder ohne Medien exportieren mötest.',
    howToArchiveiOS: "So archivierst alle WhatsApp-Chats auf iOS",
    howToArchiveiOSLong:
      'Auf iOS kannst du Deine WhatsApp-Chats archivieren, indem Du WhatsApp öffnest und in der Navigationsleiste auf "Einstellungen" tippen. Tippe auf Chats und dann auf Archivieren\n          Alle Chats.',
    howToArchiveAndroid: "So archivierst alle WhatsApp-Chats auf Android",
    howToArchiveAndroidLong:
      'Öffne unter Android WhatsApp und tippe dann auf das Drei-Punkte-Symbol in der oberen\n in der rechten Ecke. Tippe auf "Einstellungen" und dann auf "Chats". In der neuen Ansicht tippe auf\n "Chatverlauf" und "Alle Chats archivieren".',
    howToBackupiOS: "So sichernst WhatsApp-Chats auf iOS einschließlich iOS 14",
    howToBackupiOSLong:
      'Indem Du deinen WhatsApp-Chat auf deinem iPhone sicherst, kannst du deinen Account einfach auf ein neues Gerät übertragen. Öffnen WhatsApp, tippe auf "Einstellungen" in\n in der rechten unteren Ecke. Tippe dann auf "Chats" und "Chat-Backup" neben\n drücke auf "Jetzt sichern"',
    howToBackupAndroid: "How to Backup WhatsApp chat on Android",
    howToBackupAndroidLong:
      'Um den WhatsApp-Chat auf deinem Android-Gerät zu sichern, tippe auf die drei Punkte\n oben rechts auf deinem Bildschirm. Tippe auf "Einstellungen" und dann auf "Chats".\n Tippe anschließend auf "Chat-Backup" und auf dem nächsten Bildschirm auf die Schaltfläche "Backup"',
    howToTransferSignal: "Wie übertrage ich WhatsApp-Gruppenchats auf Signal\n",
    howToTransferSignalLong:
      "Erstelle eine Gruppe in Signal mit deinen WhatsApp-Kontakten, klicke nun auf die\n Gruppe oder auf die drei Punkte oben rechts. In der Ansicht Einstellungen tippen\n auf Gruppenlink und kopiere den Link. Zum Schluss gehe zu WhatsApp und fügen den Link\n in das Chatfeld der Gruppe ein, die migrieren möchten.",
    howToTransferTelegram: "Wie man WhatsApp zu Telegram überträgt",
    howToTransferTelegramLong:
      "Öffne den Chat, den Du übertragen möchten, in WhatsApp und tippe auf die drei Punkte oben rechts in der Ecke. Wähle Du Chat exportieren und im Menü Teilen wähle Du Telegram. Du kannst wählen, ob Medien (Bilder/Videos) exportieren werden. Du kannst diesen Schritt für alle Chats wiederholen, die Du übertragen willst.",
    howToTransferToIphone: "Wie man WhatsApp von Android auf Iphone überträgt",
    howToTransferToIphoneLong:
      "Es gibt derzeit keine einfache Möglichkeit, deine Chats zwischen den Betriebssystemen zu übertragen, am einfachsten ist es, deine Chats, die Du behalten willst, als PDF zu archivieren und neu zu starten.",
    fileWrong:
      "<strong>Falsches Dateiformat!</strong> <br />          Bitte lade die <strong>.txt</strong> oder <strong>.zip</strong> Datei hoch\n, die Du beim Exportieren deines Chats erhältst!",
    fileDrop: "Datei jetzt ablegen!",
    fileDone: "<strong>Fertig!</strong> Schaue dir deine Analyse unten an.",
    fileSuccess: "<strong>Ziehe</strong> oder <strong>wähle</strong>",
    fileSelect: '<strong style="text-decoration: underline">Wähle</strong>',
    fileAnother: "eine andere Datei, um sie zu analysieren.",
    fileZip: "deine WhatsApp-.zip- oder .txt-Datei in dieses Feld.",
    fileProcessing: "<strong>Verarbeitung</strong> deiner Datei...",
    love: "Gemacht mit ❤️ von vier Freunden.",
    openSource:
      "Dieses Projekt ist <b>open-source</b> und der gesamte Code ist <b>öffentlich</b> auf <b>GitHub</b>",
    pageNameSignal: "Wie man von WhatsApp zu Signal wechselt",
    pageNameExport: "So exportierst Du deinen WhatsApp-Chat",
    pageNameCourt: "WhatsApp-Chats als Beweismittel",
    pageNameRelationship: "Beziehung mit Chats nachweisen",
    addToHomescreen: "Zum Homescreen hinzufügen",
    people: "Leute",
    changeView: "Blickwinkel ändern",
    groupChat:
      "Wähle die Anzahl der Teilnehmer aus, die einzeln angezeigt werden sollen. Alle anderen werden in einer Gruppe zusammengefasst.",
    groupInfo:
      'Wenn Du "2" wählst, werden nur die beiden Personen mit den meisten Nachrichten angezeigt einzeln. Die anderen werden als "Andere" gruppiert.',
    infoSec:
      '<b>Keine</b> Chat-<b>Daten</b> werden an einen Server gesendet. Alles wird <b>lokal</b> in Ihrem Browser ausgeführt, um die Privatsphäre zu gewährleisten. <a href="#faq-privacy" class="black--text">Weitere Informationen zum Datenschutz.</a>',
    infoPriv:
      'Dieses Projekt ist <b>open-source</b> und der gesamte Code ist <b>öffentlich</b> auf\n      <b>github</b>. <a\n class="black--text"\n target="_blank"\n href="https://github.com/SpiritFour/whatsanalyze"\n      >\n        Überprüfen es selbst.\n      </a>',
    examplePDF: "Beispiel-PDF aus einem Chat-Export:",
    exampleDataLabel: "Beispieldaten",
    haveALook:
      "Schaue dir diese Grafik unserer Konversation an, die von whatsanalyze.com generiert wurde.",
    testimonialHeadline:
      "Analysiere deine Chats und\n      <strong> erhalte Dateneinblicke aus erster Hand</strong>",
    jennifer:
      "Die Visualisierung der Chats meiner Freunde hat viel über unsere Beziehung enthüllt. Ich dachte immer, dass ich diejenige bin, die mehr Nachrichten verschickt. Wirklich schön, all diese lustigen Fakten über unsere Geschichte zu sehen. Mache weiter so und füge mehr schöne Visualisierungen hinzu.",
    lara: "Erstaunlich, eine ganze WhatsApp-Historie auf einen Blick zu sehen. Ich habe Chats, die mehrere Jahre zurückreichen, zu sehen, wie sich die Beziehung im Chat widerspiegelt, ist erstaunlich. Ich liebe es, dass meine Dateien nicht hochgeladen werden und dass es direkt in meinem Browser läuft.",
    says: "sagt",
    about: "Über die Macher",
    impressumLanguageNote:
      "Impressum und Datenschutzerklärung sind die rechtlich verbindlichen deutschen Originale. Die Nutzungsbedingungen sind auf Englisch.",
    consent: {
      title: "Analyse-Cookies",
      text: "Dürfen wir mit Google Analytics messen, wie die Seite genutzt wird? Das setzt Cookies und überträgt Nutzungsdaten an Google, auch in die USA. Nie Inhalte deiner Chats. Jederzeit änderbar unter „Datenschutz-Einstellungen“ ganz unten.",
      policyLink: "Datenschutzerklärung",
      accept: "Akzeptieren",
      reject: "Ablehnen",
      settings: "Datenschutz-Einstellungen",
      currentGranted: "Aktuell: akzeptiert.",
      currentDenied: "Aktuell: abgelehnt.",
    },
    aboutPoints:
      "Wir sind eine Gruppe von <b>Universitätsfreunden</b>. Da wir vor kurzem alle WhatsApp verlassen haben, wollten wir analysieren, wie sich unsere Chats über die Jahre entwickelt haben. <br /> <br />Da <b>Informatikstudenten</b> paranoid sind und denken, dass sie alles besser können, wollten wir natürlich selbst eine Lösung bauen, bei der <b>keine persönlichen Daten</b> geteilt oder öffentlich gemacht werden.",
    exampleGraphSubtitle1:
      "John und Jane schreiben wohl am meisten um 4 Uhr Nachmittags...",
    exampleGraphSubtitle2:
      "...und John schreibt insgesamt etwas mehr als Jane.",
    pdfCustomizeTitle: "Lieber ein anderer Look?",
    pdfCustomizeLink: "PDF anpassen: Stile, Schriften, Titelseite und mehr →",
    pdfMadeLocally:
      "Auf diesem Gerät erstellt: dein Chat wird nie hochgeladen.",
    pdfStatusCharts: "Deine Diagramme werden gezeichnet …",
    voicePage: {
      title: "Sprachnachrichten aus Chats transkribieren",
      description:
        "Transkribiere Sprachnachrichten aus WhatsApp, Signal, Telegram, Facebook Messenger und Instagram mit Pro. Lies die Transkripte in der Chatvorschau und speichere sie im PDF.",
      pdfLink: "Sprachnachrichten transkribieren",
      cta: "Chat-PDF-Tool öffnen",
      stepsTitle: "So transkribierst du Sprachnachrichten",
      privacyTitle: "Transkription auf deinem Gerät",
      privacy:
        "Dein Browser verarbeitet die Audiodateien lokal. Wähle die gesprochene Sprache oder lass sie automatisch erkennen.",
      courtNote:
        "Das Beweis-PDF führt die Originalanhänge auf. Für Transkripte im Gespräch verwende das normale Chat-PDF.",
      steps: {
        export: {
          title: "Mit Audiodateien exportieren",
          text: "Lade die Export-ZIP mit ihren Audiodateien hoch. Wenn der Export mehrere Unterhaltungen enthält, wähle den gewünschten Chat.",
        },
        transcribe: {
          title: "Mit Pro transkribieren",
          text: "Öffne den Bereich für Sprachnachrichten und starte die Transkription. Lass den Tab dabei geöffnet.",
        },
        review: {
          title: "Lesen und speichern",
          text: "Prüfe den Text unter den Sprachnachrichten in der Vorschau und lade das Chat-PDF mit den Transkripten herunter.",
        },
      },
    },
    voiceTranscript: {
      needsMedia:
        "Ihr Audio ist nicht geladen: Dieser Chat wurde ohne Medien wiederhergestellt. Lege den Export (.zip mit Medien) erneut ab, um sie zu transkribieren.",
      title: "Sprachnachrichten als Text",
      count: "Dieser Chat hat {count} Sprachnachrichten.",
      description:
        "Schreibe im PDF unter jede, was gesagt wurde. Transkribiert auf diesem Gerät, auf Deutsch, Englisch, Spanisch und vielen weiteren Sprachen: nichts wird hochgeladen.",
      downloadNote:
        "Bei der ersten Transkription wird ein Sprachmodell von etwa {size} MB geladen. Dein Browser kann es wiederverwenden.",
      language: "Sprache",
      auto: "Automatisch erkennen",
      model: "Modell",
      modelBase: "Standard ({size} MB)",
      modelSmall: "Genauer ({size} MB)",
      suggestAccurate:
        "Für Französisch macht „Genauer“ etwa halb so viele Fehler. Der Download ist größer und es dauert länger.",
      start: "{count} Sprachnachrichten transkribieren",
      unlock: "Mit Pro freischalten",
      stop: "Stopp",
      downloading: "Sprachmodell wird geladen … {percent} %",
      starting: "Sprachmodell wird gestartet …",
      progress: "Sprachnachricht {done} von {total} wird transkribiert",
      estimating: "Restzeit wird berechnet …",
      timeLeft: "noch etwa {time}",
      keepOpen:
        "Läuft auf diesem Gerät. Lass diesen Tab offen; Fertiges bleibt erhalten, wenn du stoppst.",
      done: "{count} von {total} Sprachnachrichten transkribiert: Sie sind in deinem PDF.",
      failed:
        "{count} Sprachnachrichten ergaben kein Transkript. Du kannst es erneut versuchen oder sie als Audio im Chat behalten.",
      error:
        "Die Transkription wurde unerwartet beendet. Versuche es erneut oder lade das PDF ohne sie.",
      promptTitle: "Sprachnachrichten als Text aufnehmen?",
      promptBody:
        "{count} Sprachnachrichten haben noch keine Abschrift. Sie können auf diesem Gerät transkribiert werden, und unter jeder steht dann, was gesagt wurde.",
      promptYes: "Transkribieren, dann herunterladen",
      promptNo: "Ohne herunterladen",
      counting: "Sprachnachrichten werden gemessen …",
      estimate:
        "{audio} Audio: meist etwa {time} am Computer, auf dem Handy länger. Du siehst, wie weit es ist.",
      seconds: "{count} Sek.",
      minutes: "{count} Min.",
    },
    pdfStatusPreparing: "Nachrichten und Fotos werden vorbereitet …",
    pdfStatusPages: "Seiten werden gesetzt … {percent} %",
    purchaseConfirming: "Zahlung erhalten – dein Kauf wird bestätigt …",
    purchaseBuilding: "Danke! Dein PDF wird erstellt …",
    purchaseNeedsMedia: "Bezahlt. Noch ein Schritt für deine Sprachnachrichten",
    purchaseNeedsMediaHint:
      "Dieser Chat kam ohne sein Audio zurück. Lege den Export (.zip mit Medien) erneut ab: Die Sprachnachrichten werden transkribiert und dein PDF gleich danach erstellt.",
    purchaseReady: "Dein PDF ist fertig",
    purchaseReadyHint:
      "Es wurde auf deinem Gerät gespeichert. Mit „Jetzt herunterladen“ kannst du es erneut laden.",
    purchaseFailed:
      "Deine Zahlung ist eingegangen, aber das PDF konnte nicht erstellt werden",
    purchaseFailedHint:
      "Tippe auf „Jetzt herunterladen“, um es erneut zu versuchen.",
    pdfPrintReadyHint:
      "Dein PDF ist fertig: tippe noch einmal, um es zu drucken oder zu teilen.",
    pdfSaveOpen: "PDF speichern",
    pdfSaveReadyHint:
      "Dein PDF ist fertig: tippe noch einmal, dann auf „In Dateien sichern“.",
    purchaseReadyTapHint:
      "Tippe auf „PDF speichern“, dann auf „In Dateien sichern“.",
    pdfAssembling:
      "Die Seiten werden zusammengesetzt … bei einem langen Chat kann das ein paar Sekunden dauern.",
    waitingForPDF:
      "Die Generierung des PDFs kann etwas dauern, manchmal bis zu 10 Minuten, abhängig von Ihrem Gerät. Bitte habe Geduld.",
    chatTimeline: "Chat-Zeitstrahl",
    messagesPerDay: "Nachrichten pro Tag",
    messagesPer: "Nachrichten pro",
    person: "Person",
    hour: "Stunde",
    timeOfDay: "Tageszeit",
    month: "Monat",
    weekday: "Wochentag",
    wordCloud: "Wortwolke",
    downloadAllGraphs: "Alle Graphen auf einmal herunterladen!",
    shareWithFriends:
      "Teilen es mit Deinen Freunden. Kostenlos nur für Dich ❤️️",
    downloadResults: "Ergebnisse herunterladen",
    shareLinkCtaTitle: "Teile Deine Auswertung per Link",
    shareLinkCtaSubtitle:
      "Geteilt werden nur die Grafiken auf dieser Seite. Deine Nachrichten werden nicht hochgeladen und lassen sich aus dem Link nicht lesen.",
    shareLinkTitle: "Meine WhatsApp-Chat-Auswertung",
    shareLinkCreateAndShare: "Link erstellen und teilen",
    shareLinkCreateAndCopy: "Link erstellen und kopieren",
    shareLinkCopied: "Link in die Zwischenablage kopiert",
    shareLinkShared: "Link geteilt",
    shareLinkError:
      "Der Link konnte nicht erstellt werden. Bitte versuche es erneut.",
    shareLinkTooLarge:
      "Diese Auswertung ist zu groß für einen Link. Du kannst die Grafiken weiterhin als Bilder teilen.",
    shareLinkInviteText:
      "Schau mal, wie unser Chat aussieht! Analysiere Deinen auch – er verlässt Dein Handy nie.",
    sharedHighlightsLoading: "Geteilte Auswertung wird geöffnet…",
    sharedHighlightsMissing: "Diese Auswertung ist nicht verfügbar",
    sharedHighlightsErrorText:
      "Der Link ist vielleicht unvollständig oder die Auswertung wurde entfernt.",
    sharedHighlightsCtaTitle: "Neugierig auf Deinen eigenen Chat?",
    sharedHighlightsCtaText:
      "Analysiere ihn direkt im Browser. Deine Nachrichten werden nie hochgeladen.",
    sharedHighlightsCtaButton: "Meinen Chat analysieren",
    socialCardOverviewKicker: "Unser Chat",
    socialCardOverviewTitle: "Die ganze Geschichte in Zahlen",
    socialCardMessages: "Nachrichten",
    socialCardDays: "Tage",
    socialCardPeople: "Personen",
    socialCardPerDay: "Pro Tag",
    socialCardDuelKicker: "Das Duell",
    socialCardDuelTitle: "Wer schreibt mehr?",
    socialCardVoiceNotes: "Sprachnachrichten",
    socialCardClockKicker: "Rund um die Uhr",
    socialCardClockTitle: "Nachteule gegen Frühaufsteher",
    socialCardNightOwl: "Nachteule",
    socialCardEarlyBird: "Frühaufsteher",
    socialCardEmojiKicker: "Emoji-Podium",
    socialCardEmojiTitle: "Meistgenutzte Emojis",
    socialCardWordsKicker: "Typische Wörter",
    socialCardWordsTitle: "Wörter, die nur sie nutzen",
    lookingFor: "Suche nach",
    pdfDownload: "PDF-Download",
    loadingMedia:
      "Wir laden deine <span>Bilder</span>, <span>Videos</span> und <span>Dokumente</span>",
    downloadFreePreviewPDF: "Kostenlose <b>PDF-Vorschau</b> herunterladen",
    downloadFullChatPDF: "<b>Vollständiges</b> Chat-PDF herunterladen",
    popupTitle: "Vollständiges PDF freischalten",
    popupSubtitle: "Mit dem Abo für jeden Chat, oder einmal für diesen.",
    popupInfo:
      "Sichere Zahlung über Stripe. Das PDF wird heruntergeladen, sobald die Zahlung bestätigt ist.",
    downloadNow: "Jetzt herunterladen",
    bestValue: "Empfohlen",
    popupFirstMonth: "im ersten Monat",
    popupSubscriptionPerk:
      "Die vollständige KI-Auswertung und der KI-Coach für jeden Chat, dazu vollständige PDFs von allen.",
    popupSubscriptionTerms: "Danach {price}/Monat. Jederzeit kündbar.",
    popupSubscriptionMore: "Alles ansehen, was Pro enthält",
    popupOneTimePerk: "Nur dieser Chat. Kein Konto, kein Abo.",
    closeButton: "Schließen",
    pricingTitle: "Wählen Sie Ihren Plan",
    pricingSubtitle:
      "Wählen Sie einen Plan, der Ihren Bedürfnissen entspricht.",
    freeTierTitle: "Kostenlose Stufe",
    freeTierDescription:
      "Begrenzte Ergebnisse und einmaliger Vorschau-Download.",
    chooseFreeTier: "Kostenlos auswählen",
    oneTimeTitle: "Einmalige Zahlung",
    oneTimeDescription:
      "Laden Sie einen vollständigen PDF-Bericht Ihres Chats herunter. Für nur {price}.",
    chooseOneTime: "Jetzt kaufen",
    subscriptionTitle: "Monatliches Abonnement",
    subscriptionDescription:
      "Die vollständige KI-Auswertung und der KI-Coach für jeden Chat, dazu unbegrenzt vollständige PDFs. Der erste Monat kostet {price}, danach {monthlyPrice} pro Monat.",
    subscriptionPriceFirstMonth: "{price} im ersten Monat",
    subscriptionPriceAfter: "{price}/Monat",
    chooseSubscription: "Jetzt abonnieren",
    then: "dann",
    toolsHub: {
      supportTitle: "Das klingt ernst. Damit musst du nicht allein sein.",
      supportText:
        "Wenn du oder jemand anderes in Gefahr ist, ruf sofort den Notruf (112). Kostenlose, vertrauliche Hilfe bekommst du z. B. bei der Telefonseelsorge (0800 111 0 111) oder über findahelpline.com für dein Land.",
      headerTools: "Tools",
      seoTitle: "WhatsApp Tools & Dienstprogramme – WhatsAnalyze",
      seoDescription:
        "Entdecke einzelne, schnelle und 100 % private WhatsApp-Chat-Tools. Von Inaktivitäts-Tracking und Nachrichtenzählung bis zu Antwortzeiten – komplett im Browser berechnet.",
      ogTitle: "WhatsApp Tools & Dienstprogramme – WhatsAnalyze",
      ogDescription:
        "Fokussierte WhatsApp-Tools. Prüfe, wer zuletzt geschrieben hat, zähle Nachrichten und analysiere Funkstille ohne Datenupload.",
      heroEyebrow: "WhatsApp Tools & Dienstprogramme",
      heroTitle: "Fokussierte Tools für deine WhatsApp-Chats",
      heroSubtitle:
        "Schnelle, spezialisierte Tools direkt im Browser. Beantworte konkrete Fragen zu deinen Chats – ohne Server-Upload und mit vollständiger Privatsphäre.",
      heroCta: "Inaktivitäts-Tracker öffnen",
      heroNote:
        "100 % im Browser · Kein Server-Upload · Kostenlos & Open Source",
      heroCardBadge: "Live-Tool",
      heroCardTitle: "Wer hat zuletzt geschrieben?",
      heroCardDesc:
        "Berechne die verstrichene Stille, Antwortzeiten und finde die längsten Gesprächspausen in deinem Chat.",
      heroCardBtn: "Inaktivitäts-Tracker testen →",
      sectionToolsEyebrow: "Verfügbare & kommende Tools",
      sectionToolsTitle: "Und weitere Tools",
      sectionToolsText:
        "Jedes Tool läuft direkt in deinem Browser. Keine Registrierung, keine Datenübertragung an Server.",
      toolInactivityTitle: "Inaktivität & Letzte Nachricht",
      toolInactivityText:
        "Finde heraus, wer zuletzt geschrieben hat, berechne Antwortzeiten und erkenne historische Funkstille-Phasen.",
      toolAiTitle: "KI-Chat-Analyse",
      toolAiText:
        "Lass die KI deinen Chat beschreiben: die Rolle jeder Person, wie ihr miteinander umgeht, eure Themen und besten Momente. Auf deinem Gerät oder in der Cloud.",
      toolPdfTitle: "WhatsApp-Chat als PDF",
      toolPdfText:
        "Dein Chat, wie er auf dem Handy aussieht: iPhone oder Android, hell oder dunkel, oder tintensparend für Papier. Vorschau ansehen, drucken oder als PDF laden.",
      toolCourtTitle: "Gerichtsfester Beweis-PDF",
      toolCourtText:
        "Formatiere WhatsApp-Chats in gerichtsfeste, manipulationssichere PDF-Protokolle mit exakten Zeitstempeln.",
      toolRelationshipTitle: "Beziehungsnachweis für Visa",
      toolRelationshipText:
        "Erstelle chronologische Verläufe, Häufigkeitsdiagramme und lückenlose Kommunikationsnachweise für Behörden.",
      toolCounterTitle: "Nachrichten- & Zeilenzähler",
      toolCounterText:
        "Zähle Zeilen, Nachrichtenvolumen pro Person und Gesprächsanteile in Einzel- und Gruppen-Chats.",
      toolVocabularyTitle: "Wort- & Wortschatzzähler",
      toolVocabularyText:
        "Entdecke Gesamtwortzahlen, durchschnittliche Satzlängen und Wortschatzvielfalt in deinen Chats.",
      toolHeatmapTitle: "Aktivitätszeiten & Heatmap",
      toolHeatmapText:
        "Analysiere, wann die Aktivität im 24-Stunden-Verlauf am höchsten ist. Vergleiche Tag- und Nachtmuster.",
      openTool: "Tool öffnen",
      comingSoon: "In Kürze verfügbar",
      sectionPillarsEyebrow: "Privatsphäre an erster Stelle",
      sectionPillarsTitle: "Warum rein lokale Chat-Tools wichtig sind",
      sectionPillarsText:
        "Deine privaten Chats sind vertraulich. Deshalb übertragen wir niemals Daten über externe Netzwerke.",
      pillar1Title: "100 % im Browser geschützt",
      pillar1Text:
        "Keine Chattexte, Zeitstempel oder Mediendateien werden jemals an einen Server übertragen. Alles wird lokal verarbeitet.",
      pillar2Title: "Sofortige Ergebnisse ohne Setup",
      pillar2Text:
        "Keine Registrierung, keine App-Installation. Datei ablegen und Auswertung in Millisekunden sehen.",
      pillar3Title: "Open Source & nachprüfbar",
      pillar3Text:
        "Transparenter, quelloffener Code auf GitHub. Deine privaten Unterhaltungen bleiben vollkommen unter deiner Kontrolle.",
      sectionStepsEyebrow: "So funktioniert's",
      sectionStepsTitle: "Vom Chat-Export zur Erkenntnis in Sekunden",
      step1Title: "WhatsApp-Chat exportieren",
      step1Text:
        "Exportiere einen beliebigen Einzel- oder Gruppenchat ohne Medien in WhatsApp auf deinem iPhone oder Android-Smartphone.",
      step2Title: "Micro-Tool auswählen",
      step2Text:
        "Wähle die passende Frage aus – Inaktivität, Nachrichtenanzahl oder Antwortgeschwindigkeit.",
      step3Title: "Sofort private Antworten erhalten",
      step3Text:
        "Sieh dir deine Metriken sofort an oder wechsle nahtlos zum vollständigen WhatsApp-Analyzer.",
      guideLink: "Ausführliche WhatsApp-Export-Anleitung",
      ctaTitle: "Lieber das Gesamtbild in einem Dashboard?",
      ctaButton: "Vollständige WhatsApp-Analyse starten",
      ctaNote:
        "Erlebe alle Diagramme, Wortwolken, Wrapped-Storys und exportiere hochwertige PDF-Bücher.",
      disclaimer:
        "WhatsAnalyze ist ein unabhängiges Open-Source-Projekt und steht in keiner Verbindung zu WhatsApp oder Meta.",
      analyticsGroupTitle: "Gesprächs- & Chat-Analysen",
      analyticsGroupDesc:
        "Fokussierte Tools im Browser für Gesprächsdynamik, Nachrichtenanzahl, Wortschatz und Aktivitätszeiten.",
      courtGroupTitle: "PDF-Exporte & rechtliche Nachweise",
      courtGroupDesc:
        "Gerichtsfeste PDF-Protokolle und verifizierte Kommunikationszeitachsen für Justiz und Behörden.",
      situationsGroupTitle: "Verstehen, was los ist",
      toolSameFightText:
        "Sieh, was in euren Streits immer wiederkommt, und hol dir Ideen, anders zu reden.",
      toolTextingFirstText:
        "Wer eure Gespräche beginnt und wie schnell ihr jeweils antwortet.",
      toolLosingInterestText:
        "Antwortzeiten, die längsten Funkstillen und wo ihr gerade steht, in Ruhe aufbereitet.",
      toolWhatToReplyText:
        "Mach aus deinem Entwurf eine ruhigere, klarere Antwort, die trotzdem nach dir klingt.",
    },
    homeLanding: {
      // The hero title; {messenger} is heroMessenger, a line of its own
      // that names each supported app in turn
      // (components/landing/MessengerWord.vue).
      heroTitle: "Analysiere deinen {messenger} in Sekunden",
      heroMessenger: "{messenger}-Chat",
      worksWith: "Funktioniert mit",
      howToExport: "So exportierst du einen {messenger}-Chat",
      wrappedButton: "Zeig mir meine Story",
      wrappedNav: "Wrapped — Chat als Story",
      heroEyebrow: "WhatsApp Chat-Analyse",
      heroSubtitle:
        "Wer schreibt am meisten? Wann, wann und wie oft? Speichere das Ergebnis oder sogar den ganzen Chat als PDF.",
      resultsEyebrow: "Dein Chat",
      resultsTitle: "Deine Analyse",
      sampleResultsTitle: "Analyse des Beispiel-Chats",
      sampleOwnChat: "Mit deinem Chat ausprobieren",
      previewEyebrow: "Das bekommst du",
      previewTitle: "Analysiere deine Chats",
      previewText:
        "Nachrichten pro Stunde, Redeanteile, Wortwolken und Fun Facts und vieles mehr.",
      wrappedEyebrow: "Neu in diesem Jahr",
      pdfEyebrow: "PDF-Export",
      pdfText:
        "Mach aus dem ganzen Gespräch ein sauberes, druckbares Dokument – die Statistiken vorne und jede Nachricht dahinter.",
      pressTitle: "Empfohlen von der Presse und unseren Leserinnen und Lesern",
      faqEyebrow: "Gut zu wissen",
      aboutEyebrow: "Wer wir sind",
      ctaTitle: "Bereit für deinen eigenen Chat?",
    },
    metaJsonRequired:
      "Wähle für deinen Export aus Facebook, Messenger oder Instagram das JSON-Format und öffne die JSON- oder ZIP-Datei.",
    telegramJsonRequired:
      "Wähle in Telegram Desktop maschinenlesbares JSON und lade result.json oder den gezippten Exportordner hoch.",
    toolDropzone: {
      localEngine: "LOKAL IM BROWSER",
      zeroCloud: "KEINE CLOUD-ÜBERTRAGUNG",
      private: "100 % PRIVAT",
      aiCloud: "CLOUD-KI: NUR ANONYMISIERT",
      aiTraining: "NICHT FÜRS TRAINING GENUTZT",
      dropTitle: "Ziehe deinen WhatsApp-Chat-Export hierher",
      dropSubtitle:
        "Exporte aus WhatsApp, Signal, Telegram, Facebook Messenger und Instagram",
      selectFile: "Chat-Datei auswählen",
      trySample: "Mit Beispiel-Chat testen",
      sampleFailed:
        "Der Beispiel-Chat konnte nicht geladen werden. Prüfe deine Verbindung und versuch es noch einmal.",
      analyzingTitle: "Analysiere Gesprächspausen...",
      analyzingSubtitle:
        "Berechne Zeitstempel, Antwortzeiten und Aktivitätsmuster",
      switchFile: "Datei wechseln",
      messagesAnalyzedIn: "{count} Nachrichten • analysiert in {time} ms",
      messagesRestored: "{count} Nachrichten • kein neuer Upload nötig",
      dismiss: "Schließen",
    },
    chatChooser: {
      title: "Welcher Chat?",
      intro:
        "Dieser Export enthält mehrere Chats. Wähle den, den du öffnen willst – er bleibt auf diesem Gerät.",
      messages: "{count} Nachrichten",
    },
    library: {
      saved: "Auf diesem Gerät gespeichert",
      dontKeep: "Nicht behalten",
      notKept: "Nicht auf diesem Gerät gespeichert",
      keep: "Behalten",
      notKeptUnavailable:
        "Dieser Browser erlaubt es hier nicht, zum Beispiel in einem privaten Fenster. Der Chat bleibt offen, bis du diesen Tab schließt.",
      notKeptFull:
        "Der Speicher dieses Geräts ist voll. Der Chat bleibt offen, bis du diesen Tab schließt.",
      panelOpen: "Was auf diesem Gerät gespeichert ist",
      yourChats: "Deine Chats",
      open: "Öffnen",
      continueIn: "Weiter in {tool}",
      forget: "Vergessen",
      forgetConfirm: "„{name}“ auf diesem Gerät vergessen?",
      cancel: "Abbrechen",
      showAll: "Alle anzeigen ({count})",
      peopleMore: "{names} und {count} weitere",
      openedAgo: "geöffnet {time}",
      useSaved: "Gespeicherten Chat verwenden",
      useAnother: "Anderen gespeicherten Chat verwenden",
      runOnChat: "Für deinen Chat mit {name} ausprobieren",
      runOnGroup: "Für {name} ausprobieren",
      offerNote: "Auf diesem Gerät gespeichert · kein neuer Upload",
      headerButton: "Deine Chats auf diesem Gerät",
      panelTitle: "Auf diesem Gerät gespeichert",
      panelIntro:
        "Deine Chats bleiben in diesem Browser, damit du ohne neuen Upload zu ihnen zurückkommen kannst. Sie verlassen dieses Gerät nie und werden nie auf unseren Servern gespeichert.",
      panelShared:
        "Jeder, der diesen Browser benutzt, kann sie öffnen. Auf einem geteilten Gerät vergiss sie, wenn du fertig bist.",
      forgetThis: "Diesen Chat vergessen",
      storageTitle: "Speicher",
      storageChats: "Deine gespeicherten Chats belegen {size}.",
      storageSite:
        "Alles, was diese Website hier speichert: {used} von {quota} verfügbar.",
      persisted: "Dieser Browser bewahrt sie zuverlässig auf.",
      notPersisted:
        "Dieser Browser kann sie löschen, wenn der Speicher knapp wird oder nach Wochen ohne Besuch.",
      persistButton: "Browser bitten, sie zu behalten",
      persistDenied:
        "Der Browser hat sich dagegen entschieden. Eine Sicherungsdatei ist die Kopie, die immer sicher ist.",
      iosHint:
        "Auf iPhone und iPad löscht Safari die Daten einer Website nach einigen Wochen ohne Besuch. Damit deine Chats bleiben, füge WhatsAnalyze zum Home-Bildschirm hinzu: Tippe auf Teilen und dann auf „Zum Home-Bildschirm“.",
      backupTitle: "Sicherung",
      backupText:
        "Lade alle gespeicherten Chats als eine Datei herunter. Zum Wiederherstellen zieh die Datei auf dieses Fenster oder auf ein Upload-Feld.",
      backupDownload: "Sicherung herunterladen",
      backupRestore: "Sicherung wiederherstellen",
      backupDownloaded: "Chats in der Sicherung: {count}",
      backupRestored: "Aus der Sicherung wiederhergestellte Chats: {count}",
      backupInvalid: "Diese Datei ist keine WhatsAnalyze-Sicherung.",
      forgetTitle: "Vergessen",
      autoForget: "Chats vergessen, die 90 Tage nicht geöffnet wurden",
      autoForgetText:
        "Wird bei jedem Besuch geprüft. Ein Browser kann nichts löschen, während die Website geschlossen ist.",
      forgetAll: "Alles vergessen",
      forgetAllConfirm:
        "Alle gespeicherten Chats, Auswertungen und Gespräche auf diesem Gerät vergessen? Das lässt sich nicht rückgängig machen.",
      readingsTitle: "Frühere Auswertungen",
      readingGeneral: "Allgemeine Auswertung",
      ranLocal: "Auf diesem Gerät",
      ranCloud: "Cloud",
      ranPreview: "Cloud-Vorschau",
    },
    askAiCard: {
      title: "Frag die KI zu diesem Chat",
      text: "Mehr als Zahlen: Lass die KI diesen Chat lesen und deine Frage beantworten. Er wird vorher auf deinem Gerät anonymisiert, ohne neuen Upload.",
    },
    // The lens card on the analyzer results (components/charts/ResultsLenses.vue)
    resultsLenses: {
      title: "Genauer hinsehen",
      text: "Beantwortet aus den Sendezeiten der Nachrichten, gezählt auf deinem Gerät.",
    },
    toolsAi: {
      // A reading sent to the other person in the chat (AiSendReading.vue, AiSentReading.vue)
      sendTitle: "Schick diese Auswertung an {name}",
      sendTitleAnyone: "Schick diese Auswertung an die andere Person",
      sendText:
        "Sie handelt davon, wie ihr beide miteinander redet, nicht von einer Seite – deshalb kannst du sie teilen. Die andere Person sieht genau diese Auswertung und kann danach ihre eigene bekommen.",
      sendWho: "Wer davon bist du?",
      sendButton: "An {name} schicken",
      sendButtonAnyone: "Auswertung schicken",
      sendPreparing: "Privater Link wird erstellt…",
      sendPreviewMessage: "Deine WhatsApp-Nachricht an {name}",
      sendPreviewPage: "Was {name} beim Öffnen des Links sieht",
      sendWhatsApp: "In WhatsApp senden",
      sendBack: "Zurück",
      sendDone:
        "WhatsApp öffnet sich: Wähl dort deinen Chat mit {name} und schick sie ab.",
      sendFineprint:
        "Der Link ist verschlüsselt: Nur wer den ganzen Link hat, kann ihn öffnen. Er enthält diese Auswertung, nicht den Chat selbst.",
      sendMessageBetter:
        "Ich habe eine KI gefragt, wie wir besser kommunizieren könnten, anhand unseres WhatsApp-Chats. Das hat sie gesagt: {link}",
      sendMessageNone:
        "Ich habe eine KI unseren WhatsApp-Chat lesen lassen. Das hat sie darin gesehen: {link}",
      sentEyebrow: "Mit dir geteilt",
      sentTitle: "{name} hat eine Auswertung eures Chats geteilt",
      sentTextBetter:
        "{name} hat eine KI gefragt, wie ihr beide besser kommunizieren könntet, anhand eures WhatsApp-Chats. Das ist die Auswertung, die {name} bekommen hat, unverändert.",
      sentTextNone:
        "{name} hat eine KI euren WhatsApp-Chat lesen lassen. Das ist die Auswertung, die {name} bekommen hat, unverändert.",
      sentNote:
        "Das hat eine KI im Chat gelesen – nichts davon hat {name} geschrieben.",
      sentCtaTitle: "Hol dir deine eigene Auswertung dieses Chats",
      sentCtaText:
        "Du hast denselben Chat auf deinem Handy. Exportiere ihn aus WhatsApp und sieh, was die KI darin liest. Deine erste Auswertung ist eine kostenlose Vorschau, und der Chat wird auf deinem Gerät anonymisiert, bevor eine KI ihn sieht.",
      sentCtaUpload: "Mit meinem eigenen Chat ausprobieren",
      sentCtaSample: "Erst den Beispiel-Chat ansehen",
      cloudAllowance: "Heute noch {remaining} von {limit} Cloud-Analysen",
      cloudAllowanceOut:
        "Die heutigen Cloud-Analysen sind aufgebraucht – morgen gibt's neue.",
      faq6Q: "Sollte ich vor der Cloud-KI etwas aus dem Chat entfernen?",
      faq6A:
        "Namen, Telefonnummern, E-Mails, Links und Kontonummern (IBANs) werden vor dem Senden automatisch ersetzt. Passwörter, PINs und andere Geheimnisse, die im Chat stehen, lassen sich aber nicht zuverlässig erkennen. Wenn dein Chat so etwas enthält, nutze die KI auf dem Gerät – oder öffne vorher „Genau ansehen, was die Cloud-KI bekommen würde“ und prüfe es.",
      askTitle: "Persönlicher machen (optional)",
      askMeLabel: "Wer davon bist du?",
      askLabel: "Was willst du wissen?",
      ask_into: "Steht die andere Person auf mich?",
      ask_arguments: "Wer hat die überzeugenderen Argumente?",
      ask_worried: "Gibt es etwas, worüber ich mir Sorgen machen sollte?",
      ask_gift: "Was wäre ein gutes Geschenk für die andere Person?",
      ask_effort: "Wer gibt sich in diesem Chat mehr Mühe?",
      ask_better: "Wie könnten wir besser kommunizieren?",
      askCustom: "Eigene Frage stellen",
      askCustomPlaceholder: "z. B. Warum schlafen unsere Gespräche immer ein?",
      askNeedsMe: "Wähl zuerst aus, wer du bist, damit die KI weiß, wer fragt.",
      askAboutBoth:
        "Diese Auswertung handelt von euch beiden, mit Namen: So kannst du sie danach an {name} schicken.",
      askBackgroundLabel: "Was sollte die KI wissen?",
      askBackgroundPlaceholder:
        "z. B. Wir haben uns im Juli getrennt, schreiben aber noch jeden Tag.",
      askBackgroundNote:
        "Alles, was der Chat nicht zeigt, etwa was ihr füreinander seid oder was außerhalb passiert ist. Namen, Nummern und Links werden entfernt, wie im Chat.",
      progressKeepOpen:
        "Lass diese Seite offen – beim App-Wechsel pausiert die KI.",
      reportCoverage:
        "{total} Nachrichten, {from} – {to} · die KI hat {read} davon gelesen",
      reportCoverageParts:
        "{total} Nachrichten, {from} – {to} · die KI hat {read} davon in {parts} Teilen gelesen",
      progressRead: "Dein Chat wird gelesen: Teil {part} von {total}",
      progressWrite: "Dein Bericht wird geschrieben …",
      localCrashed:
        "Beim letzten Mal ist diesem Gerät mit der KI auf dem Gerät der Speicher ausgegangen, und die Seite wurde neu geladen. Schließ andere Apps und Tabs und versuch es noch einmal – oder nutze die Cloud-KI, die auf jedem Handy läuft.",
      progressDownload:
        "KI-Modell wird heruntergeladen (nur einmal): {done} von {total} MB",
      progressEta: "Noch etwa {time}",
      progressEtaPending: "Restzeit wird berechnet …",
      progressPrepare:
        "KI wird auf deinem Gerät vorbereitet, ohne weiteren Download …",
      stage_download: "Herunterladen",
      stage_prepare: "Vorbereiten",
      stage_read: "Lesen",
      localDownloaded: "Auf diesem Gerät schon heruntergeladen",
      dataTitle: "{gb} GB über mobile Daten laden?",
      dataTextCellular:
        "Du scheinst mobile Daten zu nutzen. Die KI auf dem Gerät braucht einen einmaligen Download von etwa {gb} GB – das kann dein Datenvolumen aufbrauchen oder extra kosten. Verbinde dich wenn möglich zuerst mit WLAN.",
      dataTextUnknown:
        "Wir können nicht erkennen, ob du im WLAN bist. Die KI auf dem Gerät braucht einen einmaligen Download von etwa {gb} GB – über mobile Daten kann das dein Datenvolumen aufbrauchen oder extra kosten.",
      dataContinue: "Trotzdem laden",
      dataCancel: "Auf WLAN warten",
      seoTitle: "WhatsApp Chat Analyse mit KI – Chat auswerten, gratis testen",
      seoDescription:
        "WhatsApp-Chat mit KI analysieren: Steht die Person auf dich, wer gibt sich mehr Mühe, was wiederholt sich? Vorher auf deinem Gerät anonymisiert. Gratis testen.",
      ogTitle: "KI WhatsApp Chat Analyse",
      ogDescription:
        "Lass die KI deinen WhatsApp-Chat lesen und dir sagen, wer wer ist, wie ihr miteinander umgeht und worüber ihr redet – privat auf deinem Gerät oder in der Cloud.",
      heroEyebrow: "KI-Chat-Analyse",
      heroTitle: "WhatsApp Chat Analyse mit KI",
      heroSubtitle:
        "Lade deinen exportierten Chat hoch und lass die KI euer Gespräch beschreiben: die Stimmung, Rolle und Stil jeder Person, wie ihr miteinander umgeht, eure wiederkehrenden Themen und besten Momente.",
      heroNote:
        "Auf deinem Gerät anonymisiert, bevor eine KI ihn sieht · Kostenlose Vorschau, ohne Konto · Oder alles auf deinem Gerät behalten",
      chooseEyebrow: "Schritt 2 · Dein KI-Bericht",
      chooseTitle: "Lass die KI deinen Chat lesen",
      chooseText:
        "Dein Browser anonymisiert den Chat, bevor irgendetwas gesendet wird. Die Cloud-KI läuft auf jedem Handy und liefert die tiefsten Antworten. Soll gar nichts dein Gerät verlassen? Dann nutze unten den privaten Modus.",
      privateTitle: "Privater Modus",
      privateDownload: "Läuft auf diesem Gerät, etwa {gb} GB Download",
      privateDownloaded: "Läuft auf diesem Gerät, schon heruntergeladen",
      privateUnavailable: "Läuft auf diesem Gerät, hier nicht verfügbar",
      localTitle: "Stattdessen auf diesem Gerät ausführen",
      localTag: "MAXIMALE PRIVATSPHÄRE · FUNKTIONIERT OFFLINE",
      localPro1: "Nichts verlässt dein Gerät – nicht einmal anonymisiert",
      localPro2: "Kostenlos, kein Konto nötig",
      localPro3: "Funktioniert offline, sobald das Modell geladen ist",
      localCon1: "Ein großer einmaliger Download: etwa {gb} GB",
      localCon2:
        "Braucht ein aktuelles Handy oder einen Computer und läuft eventuell nicht auf jedem Gerät",
      localCon3:
        "Kleines Modell: einfachere Einblicke, und ein langer Chat wird in Teilen gelesen, was ein paar Minuten dauert",
      localButton: "Auf diesem Gerät analysieren",
      localUnsupported:
        "Dein Browser unterstützt kein WebGPU, das die KI auf dem Gerät braucht. Probier die neueste Version von Chrome, Edge oder Safari oder nutze die Cloud-KI.",
      localUnsupportedDevice:
        "Dieses Gerät kann die KI gerade nicht selbst ausführen. Die Cloud-KI läuft auf jedem Handy.",
      cloudTitle: "Anonymisierte Cloud-KI",
      cloudTag: "EMPFOHLEN · BESTE QUALITÄT",
      cloudTagPreview: "EMPFOHLEN · KOSTENLOSE VORSCHAU",
      cloudPro1:
        "Erst auf deinem Gerät anonymisiert: Alle im Chat werden zu „Person A“, „Person B“ …, und Telefonnummern, E-Mails, Links und IBANs werden entfernt, bevor irgendetwas gesendet wird",
      cloudPro2:
        "Ein KI-Modell auf dem neuesten Stand: deutlich tiefere, genauere Einblicke",
      cloudPro3: "Funktioniert auf jedem Handy, fertig in etwa 30 Sekunden",
      cloudPro4:
        "Liest bis zu etwa 10.000 Nachrichten auf einmal – bei den meisten Chats alles",
      cloudPro4Preview:
        "Kostenlos, ohne Konto: die Zusammenfassung, die Antwort auf deine Frage und ein erster Blick auf jeden Abschnitt",
      cloudCon1:
        "Die anonymisierten Auszüge verlassen dein Gerät: Unser KI-Anbieter (Anthropic oder OpenAI) verarbeitet sie",
      cloudCon2: "Der vollständige Bericht ist Teil des WhatsAnalyze-Abos",
      cloudButton: "Meinen KI-Bericht erstellen",
      cloudSubscribe: "Für den vollständigen Bericht abonnieren",
      cloudPreviewButton: "Kostenlose KI-Vorschau erstellen",
      error_preview_used:
        "Du hast die kostenlose Vorschau für heute schon genutzt. Abonniere für den vollständigen Bericht oder versuch es morgen wieder.",
      fallbackLocal:
        "Du musst nicht warten: Führ die Analyse stattdessen auf diesem Gerät aus. Das ist kostenlos, und nichts verlässt dein Gerät.",
      lockedTitle: "Der vollständige Bericht enthält mehr",
      lockedButton: "Vollständigen Bericht freischalten",
      cloudConsent:
        "Namen, Telefonnummern, E-Mails und Links werden vor dem Senden ersetzt. Wir speichern deinen Chat nicht, und der Anbieter trainiert nicht damit.",
      previewToggle: "Genau ansehen, was die Cloud-KI bekommen würde",
      previewText:
        "Das ist alles, was gesendet wird. Die echten Namen werden erst auf deinem Gerät wieder eingesetzt, wenn die Antwort da ist.",
      progressLocal: "Die KI liest deinen Chat auf deinem Gerät …",
      progressCloud: "Die KI liest deinen Chat … das dauert etwa 20 Sekunden.",
      error_local:
        "Die KI auf dem Gerät konnte nicht starten. Versuch es noch einmal oder nutz die Cloud-KI.",
      error_local_unsupported:
        "Dieser Browser kann die KI auf dem Gerät noch nicht ausführen. Probier das aktuelle Chrome oder Edge oder nutz die Cloud-KI.",
      error_local_memory:
        "Der KI auf dem Gerät ist der Speicher ausgegangen. Schließ andere Tabs und versuch es noch einmal oder nutz die Cloud-KI.",
      error_cloud:
        "Die Cloud-KI ist gerade nicht erreichbar. Bitte versuch es in einer Minute noch einmal.",
      error_not_subscribed:
        "Dein Abo konnte nicht bestätigt werden. Bitte melde dich auf der Abo-Seite erneut an.",
      error_daily_limit:
        "Du hast das heutige Limit für Cloud-Analysen erreicht. Bitte versuch es morgen wieder.",
      error_local_invalid:
        "Die KI auf dem Gerät ist bei diesem Chat durcheinandergekommen. Versuch es noch einmal oder nutze die Cloud-KI für bessere Ergebnisse.",
      error_no_messages:
        "In diesem Chat haben wir keine Textnachrichten zum Analysieren gefunden.",
      error_local_gpu:
        "Dein Grafiktreiber konnte die KI auf dem Gerät nicht starten. Ein Neustart des Browsers hilft oft – oder nutz die Cloud-KI.",
      error_local_network:
        "Beim Herunterladen des KI-Modells ist die Verbindung abgebrochen. Prüf deine Verbindung und versuch es noch einmal: Der Download macht da weiter, wo er aufgehört hat. Oder nutz die Cloud-KI.",
      error_local_storage:
        "Auf diesem Gerät ist nicht genug Speicherplatz für das KI-Modell frei. Schaff etwas Platz und versuch es noch einmal oder nutz die Cloud-KI.",
      error_preview_cap:
        "Die kostenlosen Cloud-Vorschauen für heute sind alle vergeben. Abonniere für den vollständigen Bericht oder versuch es morgen wieder.",
      localUnsupportedGpu:
        "Dein Grafiktreiber konnte die KI auf dem Gerät nicht starten. Ein Neustart des Browsers kann helfen – die Cloud-KI funktioniert sofort.",
      localUnsupportedStorage:
        "Die KI auf dem Gerät braucht etwa {gb} GB freien Speicherplatz, und so viel ist auf diesem Gerät gerade nicht frei. Schaff Platz oder nutz die Cloud-KI.",
      fallbackPreview: "Stattdessen die kostenlose Cloud-Vorschau testen",
      fallbackCloud: "Stattdessen in der Cloud analysieren",
      dataUseCloud: "Stattdessen die Cloud-KI nutzen",
      progressRetry:
        "Die Verbindung ist abgebrochen. Der Download macht gleich da weiter, wo er aufgehört hat …",
      reportCloud: "VON DER CLOUD-KI ANALYSIERT",
      reportLocal: "AUF DEINEM GERÄT ANALYSIERT",
      reportTitle: "Was die KI in deinem Chat sieht",
      peopleTitle: "Wer ist wer",
      dynamicsTitle: "Wie ihr miteinander umgeht",
      topicsTitle: "Worüber ihr redet",
      highlightsTitle: "Unvergessliche Momente",
      reportDisclaimer:
        "KI kann Zusammenhänge und Ironie falsch verstehen. Nimm das als unterhaltsame Perspektive, nicht als Urteil.",
      tryCloud: "Mit der Cloud-KI vergleichen",
      coachTitle: "Frag deinen Chat",
      coachText:
        "Frag alles zu diesem Chat und sieh die Nachrichten, auf denen jede Antwort beruht. Oder füge eine Nachricht ein, die du senden willst, und erhalte eine ruhigere, klarere Version.",
      coachSuggestions: "Frag zum Beispiel:",
      coachRead:
        "{messages} Nachrichten aus {conversations} Gesprächen gelesen",
      coachSeeSent: "sieh, was gesendet wurde",
      coachSentNote:
        "Deine Frage und diese Ausschnitte gingen an OpenAI, um sie zu beantworten. Namen wurden vorher auf deinem Gerät ersetzt; dabei können Spitznamen oder anders geschriebene Namen durchrutschen.",
      coachSentQuestion: "Deine Frage, wie sie gesendet wurde:",
      coachSentExcerpts: "Für diese Frage ausgewählte Ausschnitte:",
      coachSentSample: "Die Stichprobe, die mit jeder Frage gesendet wird:",
      coachCite: "Nachricht von {name} vom {date} öffnen",
      coachChatTitle: "Im Chat",
      coachClose: "Schließen",
      coachNudgeTitle: "Das war heute deine letzte kostenlose Frage",
      coachNudgeText:
        "Frag mit Pro weiter: mehr Fragen und Auswertungen jeden Tag, und jede liest mehr von deinem Chat.",
      coachNudgeButton: "Mit Pro weiterfragen",
      suggest_none_1: "Worüber reden wir am meisten?",
      suggest_none_2: "Was war unser lustigster Moment?",
      suggest_none_3: "Wie hat sich unser Chat mit der Zeit verändert?",
      suggest_into_1:
        "Wann wirkte die andere Person am meisten an mir interessiert?",
      suggest_into_2: "Antwortet die andere Person in letzter Zeit anders?",
      suggest_into_3: "Was passiert, wenn ich mich mal nicht melde?",
      suggest_arguments_1: "Wie fangen unsere Streits meistens an?",
      suggest_arguments_2: "Wie vertragen wir uns nach einem Streit?",
      suggest_arguments_3: "Worum ging es in unserem letzten Streit?",
      suggest_worried_1: "Was hat sich in den letzten Wochen verändert?",
      suggest_worried_2: "Gibt es ein Muster, über das wir reden sollten?",
      suggest_worried_3: "Was scheint die andere Person von mir zu brauchen?",
      suggest_gift_1: "Was hat sich die andere Person mal gewünscht?",
      suggest_gift_2: "Für welche Orte oder Pläne hat sie sich begeistert?",
      suggest_gift_3: "Über welche kleinen Dinge freut sie sich?",
      suggest_effort_1: "Wer schlägt öfter Pläne vor?",
      suggest_effort_2: "Wer stellt dem anderen mehr Fragen?",
      suggest_effort_3:
        "Hat sich einer von uns irgendwann weniger Mühe gegeben?",
      suggest_better_1: "Wo verstehen wir uns falsch?",
      suggest_better_2: "Was machen wir gut, wenn wir schreiben?",
      suggest_better_3: "Was könnte ich nächstes Mal anders sagen?",
      suggest_topic: "Was haben wir über „{topic}“ geschrieben?",
      coach_ask: "Frage stellen",
      coach_reply: "Hilf mir beim Antworten",
      coachPlaceholder_ask: "z. B. Warum eskalieren unsere Streits immer?",
      coachPlaceholder_reply: "Füge die Nachricht ein, die du senden willst…",
      coachSend: "Senden",
      coachThinking: "Denke über euren Chat nach…",
      coachNoteLocal:
        "Läuft auf deinem Gerät und merkt sich die letzten Nachrichten.",
      coachNoteCloud:
        "Jede Nachricht zählt als eine deiner heutigen Cloud-Analysen.",
      coachNoteFree:
        "Kostenlose Vorschau: ein paar Cloud-Antworten pro Tag. Mit Pro bekommst du mehr.",
      coachNoteFreeLeft:
        "Heute noch {n} kostenlose Cloud-Antworten. Mit Pro bekommst du mehr.",
      sampleButton: "KI-Auswertung zeigen",
      sampleNote:
        "Beispiel-Chat: Seine KI-Auswertungen wurden vorab erstellt. Das ist kostenlos, und deine kostenlose Vorschau bleibt für deinen eigenen Chat.",
      sampleCustom:
        "Eine eigene Frage braucht deinen eigenen Chat. Wähle beim Beispiel eine der Fragen oben.",
      progressSample: "Die KI liest den Beispiel-Chat …",
      sampleReport:
        "Das ist die vollständige Auswertung des Beispiel-Chats, vorab erstellt.",
      sampleOwnChat: "Mit meinem eigenen Chat ausprobieren",
      sampleYoursTitle: "Jetzt du: Was würde dein Chat erzählen?",
      sampleYoursText:
        "Exportiere deinen Chat mit ein paar Fingertipps aus WhatsApp und wähle die Datei aus. Deine erste Auswertung ist eine kostenlose Vorschau, fertig in etwa 20 Sekunden, und der Chat wird auf deinem Gerät anonymisiert, bevor eine KI ihn sieht.",
      sampleYoursButton: "Meine Chat-Datei wählen",
      sampleYoursGuide: "Noch kein Export? So geht's",
      coachSampleIntro: "Probier eins davon:",
      coachSampleDraft: "Entwurf von {name}",
      coachNoteSample:
        "Beispiel-Chat: Diese Antworten wurden vorab erstellt. Mit deinem eigenen Chat kannst du alles fragen.",
      error_coach_free_used:
        "Deine kostenlosen Antworten für heute sind aufgebraucht. Komm morgen wieder oder hol dir Pro für mehr Antworten pro Tag.",
      error_coach_local_unchanged:
        "Auf diesem Gerät konnte die KI den Entwurf nicht umschreiben. Schreib etwas genauer, was du sagen willst, oder nutze den Coach in der Cloud.",
      coachSupportTitle: "Das klingt ernst. Damit musst du nicht allein sein.",
      coachSupportText:
        "Wenn du oder jemand anderes in Gefahr ist, ruf sofort den Notruf (112). Kostenlose, vertrauliche Hilfe bekommst du z. B. bei der Telefonseelsorge (0800 111 0 111) oder über findahelpline.com für dein Land.",
      coachWhoAmI: "Wer davon bist du?",
      coachPartOf: "Ich bin Teil dieses Chats",
      coachGateHint:
        "Das ist für Chats, in denen du selbst schreibst. Wenn die KI weiß, wer du bist, antwortet sie aus deiner Sicht.",
      coachSupportTitle_minor:
        "Hier braucht es eine erwachsene Vertrauensperson, keine KI.",
      coachSupportText_minor:
        "Wenn jemand unter 18 von einer erwachsenen Person romantische oder sexuelle Nachrichten bekommt oder um Geheimhaltung, Fotos oder ein Treffen gebeten wird, ist das nie seine oder ihre Schuld. Heb die Nachrichten auf, sprich mit einer erwachsenen Person, der du vertraust, und ruf die Nummer gegen Kummer an (116 111, kostenlos und anonym). Ist gerade jemand in Gefahr, ruf die 110.",
      fullAnalyzer: "Alle Statistiken und Diagramme ansehen →",
      howEyebrow: "So funktioniert's",
      howTitle: "KI-Einblicke, ohne deinen Chat herzugeben",
      howText:
        "Dein Chat wird in deinem Browser gelesen. Eine KI sieht immer nur einen kurzen, anonymisierten Auszug.",
      how1Title: "Auf deinem Gerät anonymisiert",
      how1Text:
        "Bevor eine KI deinen Chat sieht, werden Namen zu „Person A“, „Person B“, und Telefonnummern, E-Mails und Links werden entfernt. Die echten Namen erscheinen nur auf deinem Bildschirm wieder.",
      how2Title: "Du wählst die KI",
      how2Text:
        "Lass ein kompaktes offenes Modell komplett in deinem Browser laufen oder ein führendes Cloud-Modell für die scharfsinnigste Analyse.",
      how3Title: "Für jeden Chat",
      how3Text:
        "Paare, beste Freunde, Familiengruppen oder Arbeitschats – die KI beschreibt Rollen, Dynamik, Themen und Highlights in deiner Sprache.",
      stepsEyebrow: "Schritt für Schritt",
      stepsTitle: "So exportierst du deinen WhatsApp-Chat",
      step1Title: "Chat öffnen",
      step1Text:
        "Öffne in WhatsApp den Chat oder die Gruppe und tippe oben auf den Namen.",
      step2Title: "Ohne Medien exportieren",
      step2Text:
        "Scroll nach unten, tippe auf „Chat exportieren“ und wähle „Ohne Medien“.",
      step3Title: "Hier hochladen",
      step3Text:
        "Speichere die Datei und zieh sie in das Feld oben. Sie wird in deinem Browser gelesen.",
      guideLink: "Ausführliche Export-Anleitung für iPhone und Android",
      faqTitle: "Häufige Fragen",
      faq1Q: "Gibt es eine kostenlose KI-Analyse für WhatsApp-Chats?",
      faq1A:
        "Ja. Die Cloud-KI gibt dir eine kostenlose Vorschau ohne Konto: die Zusammenfassung, die Antwort auf deine Frage und einen ersten Blick auf jeden Abschnitt. Der vollständige Cloud-Bericht ist Teil des WhatsAnalyze-Abos. Der Modus auf deinem Gerät ist komplett kostenlos und braucht kein Konto: Ein kleines KI-Modell wird einmal in deinen Browser geladen und analysiert den Chat lokal, auf Geräten, die das schaffen.",
      faq2Q: "Wird mein Chat hochgeladen, wenn ich die KI nutze?",
      faq2A:
        "Mit der KI auf deinem Gerät wird gar nichts hochgeladen. Mit der Cloud-KI werden nur anonymisierte Auszüge gesendet: Dein Browser ersetzt vorher Namen durch Platzhalter und entfernt Telefonnummern, E-Mails und Links, und du kannst vor dem Start genau sehen, was gesendet wird. Wir speichern nichts davon, und unser KI-Anbieter nutzt es nicht zum Training.",
      faq3Q: "Welche KI-Modelle nutzt ihr?",
      faq3A:
        "Auf deinem Gerät: ein kleines offenes Modell, das per WebGPU in deinem Browser läuft – Qwen 3.5 (2B) auf Computern, Llama 3.2 (1B) auf Handys. In der Cloud: ein aktuelles Modell von Anthropic (Claude) oder OpenAI (GPT), je nachdem, welches gerade die besten Ergebnisse liefert.",
      faq4Q: "Was sagt mir die KI über meinen Chat?",
      faq4A:
        "Eine Zusammenfassung und die Grundstimmung, Rolle und Schreibstil jeder Person, wie ihr miteinander umgeht (wer anfängt, Ausgewogenheit, Nähe), eure wiederkehrenden Themen und ein paar unvergessliche Momente.",
      faq5Q: "Warum läuft die KI auf meinem Handy nicht?",
      faq5A:
        "Sie braucht WebGPU und etwa 1 GB freien Speicher für das KI-Modell. Aktuelle iPhones (ab iOS 26) und die meisten neueren Android-Handys mit Chrome schaffen das, ältere Geräte nicht; andere Apps zu schließen hilft. Die Cloud-KI funktioniert überall.",
      faq7Q: "Kann ich einen WhatsApp-Chat mit ChatGPT analysieren?",
      faq7A:
        "Du kannst einen exportierten Chat in ChatGPT oder einen anderen Chatbot kopieren oder hochladen. Der bekommt den Chat dann so, wie er ist: mit echten Namen, Telefonnummern und allem anderen. WhatsAnalyze ist genau für diese Aufgabe gemacht. Dein Browser ersetzt Namen, Telefonnummern, E-Mails und Links, bevor eine KI den Chat sieht, die Cloud-KI liest bis zu etwa 10.000 Nachrichten auf einmal, und die Antwort kommt als Bericht über die Stimmung, die Rolle jeder Person, wie ihr miteinander umgeht und was immer wieder Thema ist. Oder alles bleibt auf deinem Gerät, mit der KI, die direkt dort läuft.",
      faq8Q: "Wie funktioniert die KI-Chat-Analyse?",
      faq8A:
        "Exportiere den Chat in WhatsApp („Ohne Medien“ reicht) und zieh die .zip- oder .txt-Datei hierher. Dein Browser liest die Datei und anonymisiert sie. Wähle eine Frage, zum Beispiel ob die Person auf dich steht oder wer sich mehr Mühe gibt, und wo die KI läuft: anonymisiert in der Cloud, fertig in etwa 30 Sekunden, oder auf deinem eigenen Gerät. Die KI liest dann den Chat und schreibt einen Bericht: Zusammenfassung, Stimmung, die Rolle jeder Person, wie ihr miteinander umgeht, eure wiederkehrenden Themen und die Antwort auf deine Frage.",
      ctaTitle: "Bereit, deinen Chat mit den Augen der KI zu sehen?",
      ctaButton: "Chat hochladen",
      ctaNote: "Privat by Design · Du entscheidest, wo die KI läuft",
    },
    toolsInactivity: {
      breadcrumbHome: "WhatsAnalyze",
      breadcrumbTools: "Tools",
      breadcrumbCurrent: "Inaktivitäts-Tracker",
      seoTitle:
        "Wer hat zuletzt geschrieben? WhatsApp Inaktivitäts- & Pausen-Tracker – WhatsAnalyze",
      seoDescription:
        "Kostenloser WhatsApp-Inaktivitäts-Checker. Finde heraus, wer die letzte Nachricht gesendet hat, berechne Antwortzeiten und erkenne Funkstille 100 % privat im Browser.",
      ogTitle: "Wer hat zuletzt geschrieben? WhatsApp Inaktivitäts-Tracker",
      ogDescription:
        "Prüfe, wer die letzte WhatsApp-Nachricht gesendet hat, wie lange die Pause andauert und wie schnell geantwortet wird.",
      heroEyebrow: "Kostenloses WhatsApp-Tool",
      heroTitle: "Wer hat zuletzt geschrieben? Inaktivitäts- & Pausen-Tracker",
      heroSubtitle:
        "Finde heraus, wer die letzte Nachricht gesendet hat, berechne Antwortzeiten und erkenne historische Funkstille-Phasen.",
      heroNote:
        "100 % im Browser · Kein Server-Upload · Kostenlos & Open Source",
      reportEyebrow: "Echtzeit-Erkenntnisse",
      reportTitle: "Bericht zu Chat-Inaktivität & Pausen",
      reportText:
        "Direkt aus den Zeitstempeln im Speicher deines Browsers berechnet.",
      status_active: "Aktive Unterhaltung",
      status_dormant: "Ruhig seit wenigen Tagen",
      status_inactive: "Einschlafend / Lange Antwortzeiten",
      status_ghosted: "Langzeit-inaktiv / Funkstille",
      statusBadge_active: "Aktiv",
      statusBadge_dormant: "Ruhig",
      statusBadge_inactive: "Inaktiv",
      statusBadge_ghosted: "Eingefroren",
      lastMessageSentBy: "LETZTE NACHRICHT VON",
      metricLongestSilence: "LÄNGSTE FUNKSTILLE",
      metricRevivedBy: "Beendet durch {name}",
      metricTopInitiator: "HAUPT-INITIATOR",
      metricStartedConversations: "Begann {pct} % der Unterhaltungen",
      metricFastestReply: "SCHNELLSTE ANTWORTZEIT",
      metricTotalMessages: "NACHRICHTEN GESAMT",
      metricOverDays: "Über {days} Tage",
      participantsTitle: "Aktivität & Antwortzeiten nach Teilnehmer",
      participantsCount: "{count} TEILNEHMER",
      colParticipant: "Teilnehmer",
      colMessages: "Nachrichten",
      colShare: "Anteil",
      colAverageReply: "Ø Antwortzeit",
      colLastActive: "Zuletzt aktiv",
      colLastMessage: "Letzte Nachricht",
      gapsTitle: "Längste Funkstille-Phasen (Chat-Pausen)",
      gapsBadge: "LÄNGSTE HISTORISCHE PAUSEN",
      ofSilence: "Funkstille",
      silenceBrokenBy: "Funkstille beendet durch {name}:",
      hookEyebrow: "Mehr als nur Inaktivität",
      hookTitle: "Du siehst bisher nur 1 % deiner Chat-Daten",
      hookText:
        "WhatsAnalyze verwandelt deine gesamte Konversation in interaktive Grafiken, Antwort-Metriken und ein persönliches WhatsApp Wrapped. 100 % privat im Browser.",
      hookButton: "Vollständige WhatsApp-Analyse starten →",
      hookNote: "Direkter Wechsel · Kein erneuter Upload nötig · Kostenlos",
      methodologyEyebrow: "Methodik & Präzision",
      methodologyTitle: "So werden Inaktivität & Antwortmuster gemessen",
      methodologyText:
        "Anders als der einfache Online-Status von WhatsApp liefern exportierte Chat-Logs minutengenaue historische Fakten.",
      methodCard1Title: "Präzise Stilleberechnung",
      methodCard1Text:
        "Die verstrichene Zeit wird minutengenau ab der letzten Nachricht berechnet, um aktive Phasen von echter Funkstille zu unterscheiden.",
      methodCard2Title: "Echte Antwortzeiten",
      methodCard2Text:
        "Die Antwortgeschwindigkeit misst gezielt direkte Erwiderungen und filtert natürliche Nacht- und Tagespausen heraus.",
      methodCard3Title: "6-Stunden-Gesprächspausen",
      methodCard3Text:
        "Pausen von über 6 Stunden gelten als Gesprächsunterbrechung. So wird ermittelt, wer Chats regelmäßig neu entfacht.",
      stepsEyebrow: "Schritt-für-Schritt-Anleitung",
      stepsTitle: "So exportierst du deinen WhatsApp-Chat",
      step1Title: "Chat in WhatsApp öffnen",
      step1Text:
        "Öffne einen beliebigen Einzel- oder Gruppenchat auf iOS oder Android und tippe oben auf den Kontaktnamen.",
      step2Title: "Chat ohne Medien exportieren",
      step2Text:
        "Scrolle nach unten, wähle 'Chat exportieren' und tippe auf 'Ohne Medien' für schnelle Analyse.",
      step3Title: "Datei im Tracker ablegen",
      step3Text:
        "Ziehe die erzeugte .txt- oder .zip-Datei in das obige Feld, um die Inaktivitätsmetriken sofort zu sehen.",
      guideLink: "Ausführliche WhatsApp-Export-Anleitung",
      faqTitle: "Häufig gestellte Fragen",
      faq1Q: "Kann ich sehen, wer in Gruppenchats zuletzt geschrieben hat?",
      faq1A:
        "Ja. Das Inaktivitäts-Tool listet alle Teilnehmer mit ihrem individuellen letzten Zeitstempel auf. Du siehst sofort, wer verstummt ist und wer das letzte Wort hatte.",
      faq2Q: "Werden meine Chatdaten gespeichert oder hochgeladen?",
      faq2A:
        "Nein. Alle Berechnungen laufen ausschließlich im lokalen Speicher deines Browsers ab. Kein Text verlässt jemals dein Gerät.",
      faq3Q: "Was definiert eine Chat-Pause oder Funkstille?",
      faq3A:
        "Eine Gesprächspause liegt vor, wenn zwischen zwei aufeinanderfolgenden Nachrichten mehr als 6 Stunden vergehen.",
      faq4Q: "Funktioniert das sowohl mit Android- als auch iPhone-Exporten?",
      faq4A:
        "Ja. Der Parser unterstützt alle Datumsformate von WhatsApp auf iOS, Android und WhatsApp Web.",
      ctaTitle: "Bereit, die Inaktivität deines Chats zu prüfen?",
      ctaButton: "Jetzt Chat prüfen",
      ctaNote:
        "100 % privat · Kein Server-Upload · Keine Registrierung erforderlich",
      disclaimer:
        "WhatsAnalyze ist ein unabhängiges Open-Source-Projekt und steht in keiner Verbindung zu WhatsApp oder Meta.",
      hookCard1Title: "24h-Aktivitätsverlauf",
      hookCard1Text:
        "Finde heraus, wann ihr am meisten schreibt – vom morgendlichen Kaffee bis spät in die Nacht.",
      hookCard2Title: "Emoji- & Wortwolken",
      hookCard2Text:
        "Entdecke, welche Emojis und Redewendungen eure Unterhaltungsdynamik prägen.",
      hookCard3Title: "Antwort- & Initiator-Dynamik",
      hookCard3Text:
        "Detaillierte Übersicht, wer Themen anstößt, doppelt schreibt und am schnellsten antwortet.",
      hookCard4Title: "WhatsApp Wrapped Story",
      hookCard4Text:
        "Verwandle deinen Chat in einen interaktiven Jahresrückblick zum Teilen mit Freunden.",
    },
    situationSameFight: {
      navLabel: "Immer der gleiche Streit?",
      seoTitle: "Immer der gleiche Streit? Euren WhatsApp-Chat verstehen",
      seoDescription:
        "Immer wieder Streit über WhatsApp, und immer um dasselbe? Eine KI liest euren Chat, zeigt Momente, die sich wiederholen, und schlägt vor, wie ihr anders reden könnt. Ohne Schuldfrage, kostenlos auf deinem Gerät.",
      ogTitle: "Warum streiten wir immer wieder über dasselbe?",
      ogDescription:
        "Lass eine KI euren WhatsApp-Chat lesen und das Muster hinter dem Streit zeigen, den ihr immer wieder habt, ohne zu entscheiden, wer recht hat.",
      heroEyebrow: "Streit über WhatsApp?",
      heroTitle: "Warum streiten wir immer wieder über dasselbe?",
      heroSubtitle:
        "Leg deinen WhatsApp-Chat hier ab, und die KI beantwortet eine Frage: Wie könnten wir besser kommunizieren? Sie zeigt auf Momente aus euren eigenen Nachrichten und schlägt vor, was ihr beide versuchen könntet, ohne zu entscheiden, wer recht hat.",
      heroNote:
        "Kostenlos auf deinem Gerät · Ohne Konto · Die Cloud-KI sieht nur anonymisierte Auszüge",
      continueButton: "Mit diesem Chat weiter",
      exportGuide: "Wie exportiere ich einen WhatsApp-Chat?",
      showEyebrow: "Was dein Chat zeigen kann",
      showTitle:
        "Du weißt noch, wie es sich angefühlt hat. Dein Chat weiß, wie es gelaufen ist.",
      showText:
        "Wann ihr geschrieben habt, wer zuerst geschrieben hat, wie lange die Antworten gedauert haben: Das liest und zählt WhatsAnalyze wirklich in deinem Export.",
      show1Title: "Eine Auswertung, wie ihr miteinander redet",
      show1Text:
        "Die KI beantwortet „Wie könnten wir besser kommunizieren?“ in ein paar Sätzen, zeigt auf Momente aus eurem Chat und schlägt vor, was ihr beide versuchen könntet.",
      show2Title: "Wann ihr euch schreibt",
      show2Text:
        "Eine 24-Stunden-Heatmap eures Chats und wie viel jede Person nachts schreibt. Wenn eure schwierigsten Gespräche spät stattfinden, siehst du, wie viel von eurem Chat dann läuft.",
      show2Link: "Heatmap öffnen",
      show3Title: "Wer das Gespräch anfängt",
      show3Text:
        "Wer schreibt nach sechs Stunden Ruhe oder mehr zuerst? Für jede Person gezählt, als Anteil an all euren Gesprächen.",
      show3Link: "Sehen, wer anfängt",
      show4Title: "Wie schnell ihr antwortet",
      show4Text:
        "Wie lange jede Person im Schnitt zum Antworten braucht und wer meist schneller antwortet.",
      show4Link: "Antwortzeiten ansehen",
      show5Title: "Die längste Funkstille",
      show5Text:
        "Die drei längsten stillen Phasen in eurem Chat, wann sie waren und wer danach zuerst geschrieben hat.",
      show5Link: "Funkstille ansehen",
      show6Title: "Hilfe bei der nächsten Nachricht",
      show6Text:
        "Nach einer vollständigen Auswertung kannst du Fragen zu eurem Chat stellen oder eine Nachricht einfügen, die du gleich schicken willst, und bekommst eine ruhigere, klarere Version in deinen eigenen Worten.",
      exampleEyebrow: "Ein Beispiel",
      exampleTitle: "So kann eine Auswertung aussehen",
      exampleText:
        "Für diese Seite erfunden, damit du siehst, wie es aussieht: Die KI benennt ein Muster, zeigt auf Momente und schlägt euch beiden einen nächsten Schritt vor.",
      exampleBadge: "Beispiel · Nora und Tom sind erfunden",
      exampleVibe: "Eng verbunden, mit einem Dauerthema",
      exampleSummary:
        "Nora und Tom schreiben sich den ganzen Tag, meistens über Pläne, Abendessen und Freunde. Der Ton ist herzlich und neckisch, mit einer Spannung, die immer wiederkommt: kurzfristig geänderte Pläne. Meist ist sie am nächsten Morgen verflogen.",
      exampleAnswer:
        "Eure Meinungsverschiedenheiten fangen meist gleich an: Ein Plan ändert sich spät am Tag, einer von euch erfährt es per Nachricht, und ab da werden die Antworten kürzer. Nora stellt meist eine direkte Frage, und Tom antwortet mit einem Witz, was ihr offenbar unterschiedlich versteht. Schnell wieder gut wird es, wenn jemand sagt, wie es sich angefühlt hat („Ich hatte mich auf heute Abend gefreut“), statt was schiefgelaufen ist. Ihr könntet Pläne früher am Tag festmachen und, wenn sich ein Gespräch im Kreis dreht, lieber vorschlagen zu telefonieren.",
      exampleDynamic1Title: "Abends wird es hitzig",
      exampleDynamic1Text:
        "Das Hin und Her, das sich im Kreis dreht, passiert meist nach 23 Uhr, wenn ihr beide mit kurzen Nachrichten in schneller Folge antwortet.",
      exampleDynamic2Title: "Beide gehen wieder aufeinander zu",
      exampleDynamic2Text:
        "Nach einem stillen Tag schreibt meist Tom zuerst, mit einem Witz, und Nora greift ihn mit einer Frage nach seinem Tag auf.",
      exampleDraft: "Vergiss es. Das machst du immer so.",
      exampleRewrite:
        "Ich hatte mich wirklich auf heute Abend gefreut und bin enttäuscht. Können wir uns einen anderen Abend diese Woche aussuchen?",
      exampleWhy:
        "Warum: „Das machst du immer“ startet in diesem Chat oft denselben Streit neu. Wenn du sagst, wie es dir geht, und einen nächsten Schritt anbietest, hat Tom etwas, worauf er antworten kann.",
      limitsEyebrow: "Ehrliche Grenzen",
      limitsTitle: "Was es dir sagen kann und was nicht",
      limit1Title: "Muster, keine Urteile",
      limit1Text:
        "Die KI zeigt auf Momente und schlägt vor, was ihr versuchen könntet. Sie entscheidet nicht, wer recht hat oder schuld ist, und sie ist keine Therapie und keine professionelle Beratung.",
      limit2Title: "Nur, was im Chat steht",
      limit2Text:
        "Anrufe, Tonfall und was ihr persönlich erlebt habt, stehen in keinem Export, und eine KI kann Ironie oder Zusammenhänge falsch verstehen. Nimm es als eine Sichtweise und gleich sie mit dem ab, was du weißt.",
      limit3Title: "Ein kurzer Chat sagt wenig",
      limit3Text:
        "Ein paar Dutzend Nachrichten oder eine schlechte Woche sind noch kein Muster. Je mehr Verlauf dein Export abdeckt, desto mehr gibt es, worauf sie sich stützen kann. Reicht es nicht, soll die KI das auch sagen.",
      privacyEyebrow: "Standardmäßig privat",
      privacyTitle: "Die Nachrichten der anderen Person stecken auch drin",
      privacyText:
        "Ein Chat enthält nicht nur deine Worte, sondern auch die der anderen Person. Darum hier genau, wo er landet.",
      privacy1Title: "Nur auf diesem Gerät gespeichert",
      privacy1Text:
        "Standardmäßig wird dein Chat in diesem Browser auf diesem Gerät gespeichert, damit du zurückkommen kannst. Du kannst dich dagegen entscheiden oder ihn jederzeit vergessen.",
      privacy2Title: "Statistiken und KI auf dem Gerät bleiben hier",
      privacy2Text:
        "Die Statistiken und die KI auf dem Gerät laufen in deinem Browser. Nichts, was sie lesen, verlässt dein Gerät.",
      privacy3Title: "Anonymisiert für die Cloud",
      privacy3Text:
        "Wenn du die Cloud-KI wählst, auch die kostenlose Vorschau, werden nur anonymisierte Auszüge gesendet: Namen ersetzt, Telefonnummern, E-Mails, Links und IBANs entfernt. Der KI-Anbieter trainiert nicht damit.",
      supportEyebrow: "Wenn es mehr ist als Streit",
      supportTitle: "Wenn dir Streit Angst macht",
      supportText:
        "Wenn dich jemand bedroht, kontrolliert oder dir das Gefühl gibt, nicht sicher zu sein, ist eine Chat-Analyse nicht die Hilfe, die du brauchst, und du musst damit nicht allein sein. Wenn ein Chat oder eine Nachricht auf Missbrauch, Drohungen oder Selbstverletzung hindeutet, ist der KI-Coach darauf ausgelegt, aufzuhören und dich stattdessen an Hilfe zu verweisen.",
      supportLink: "Hilfe in deinem Land finden",
      faqTitle: "Häufige Fragen",
      faq1Q: "Warum haben wir immer wieder den gleichen Streit?",
      faq1A:
        "Oft wechselt das Thema, aber der Ablauf bleibt: Die gleiche Art von Moment löst ihn aus, und ihr reagiert beide so wie beim letzten Mal. Woran das bei euch liegt, kann diese Seite nicht sicher sagen. Dein Chat kann aber zeigen, wann es meist passiert und wie die Nachrichten verlaufen, und das gibt euch etwas Konkretes, über das ihr gemeinsam reden könnt.",
      faq2Q: "Sagt mir die KI, wer recht hat?",
      faq2A:
        "Nein. Es geht um das Muster, nicht darum, wer gewinnt. Die KI wird gefragt, wie ihr besser kommunizieren könntet, und antwortet mit Momenten aus eurem Chat und Ideen für euch beide. Sie urteilt über niemanden und kann Zusammenhänge falsch verstehen.",
      faq3Q: "Hilft sie mir, die nächste Nachricht zu schreiben?",
      faq3A:
        "Ja. Unter einer Auswertung macht „Hilf mir beim Antworten“ aus einer Nachricht, die du gleich schicken willst, eine ruhigere, klarere Version, die bei dem bleibt, was du meinst, mit einer kurzen Notiz, was sich geändert hat. Du entscheidest, was du schickst. Nach einer Auswertung auf deinem Gerät läuft das dort kostenlos; nach der kostenlosen Cloud-Vorschau hast du ein paar kostenlose Antworten pro Tag, mit Pro mehr.",
      faq4Q: "Ist das kostenlos?",
      faq4A:
        "Die Statistiken und die KI-Auswertung auf dem Gerät sind kostenlos und ohne Konto, ebenso die Rückfragen nach einer Auswertung auf dem Gerät. Ohne Abo kannst du außerdem eine kurze kostenlose Cloud-Vorschau ausprobieren, mit ein paar kostenlosen Coach-Antworten pro Tag. Die vollständige Cloud-Auswertung und mehr Cloud-Antworten pro Tag gehören zu Pro ({price}/Monat).",
      faq5Q: "Wird mein Chat hochgeladen?",
      faq5A:
        "Nicht für die Statistiken und die KI auf dem Gerät: Sie laufen in deinem Browser, und nichts, was sie lesen, verlässt dein Gerät. Standardmäßig wird der Chat in diesem Browser gespeichert, damit du zurückkommen kannst; du kannst dich dagegen entscheiden oder ihn jederzeit vergessen. Wenn du die Cloud-KI wählst, werden nur anonymisierte Auszüge gesendet (Namen ersetzt; Telefonnummern, E-Mails, Links und IBANs entfernt), und unser KI-Anbieter trainiert nicht damit. Bevor du startest, kannst du genau sehen, was gesendet würde.",
      faq6Q: "Funktioniert das auch bei Streit mit Freunden oder Familie?",
      faq6A:
        "Ja. Jeder WhatsApp-Chat, den du exportierst, funktioniert: mit Partner oder Partnerin, Freunden, Eltern oder Geschwistern, auch Gruppenchats. Die KI beschreibt, wie die Leute darin miteinander reden, wer auch immer sie sind.",
      faq7Q: "Wie viel Chat braucht es?",
      faq7A:
        "Je mehr Verlauf, desto besser. Ein paar Dutzend Nachrichten oder eine einzige schwierige Woche zeigen noch kein Muster. Exportiere den ganzen Chat ohne Medien; auch ein langer Chat ist kein Problem.",
      ctaTitle: "Erst das Muster sehen, dann gemeinsam darüber reden",
      ctaButton: "Meinen Chat auswerten",
      ctaNote: "Kostenlos auf deinem Gerät · Ohne Konto · Ohne Urteil",
      disclaimer:
        "WhatsAnalyze ist unabhängig und nicht mit WhatsApp oder Meta verbunden. Eine KI-Auswertung ist eine Sichtweise zum Nachdenken, keine Therapie und keine professionelle Beratung.",
    },
    pageNameInactivity: "WhatsApp Inaktivität & Letzte Nachricht",
    toolsMessageCounter: {
      seoTitle: "WhatsApp Nachrichten- & Zeilenzähler – WhatsAnalyze",
      seoDescription:
        "Zähle Nachrichten, Zeilen und Zeichen in deinem WhatsApp-Chat. Erfahre, wer mehr schreibt und wann euer aktivster Tag war – 100 % privat im Browser.",
      ogTitle: "WhatsApp Nachrichten- & Zeilenzähler – WhatsAnalyze",
      ogDescription:
        "Schneller, 100 % privater WhatsApp-Nachrichtenzähler. Finde heraus, wer mehr schreibt und entdecke euren Rekord-Tag.",
      heroEyebrow: "Kostenloses WhatsApp-Tool",
      heroTitle: "WhatsApp Nachrichten- & Zeilenzähler",
      heroSubtitle:
        "Erfahre das gesamte Nachrichtenvolumen, Zeilenanzahlen, Zeichenverteilungen und wer die meisten Nachrichten in deinen Chats sendet.",
      heroNote:
        "100 % im Browser · Kein Server-Upload · Kostenlos & Open Source",
      reportEyebrow: "Echtzeit-Metriken",
      reportTitle: "Nachrichtenvolumen & Zeilenverteilung",
      reportText:
        "Direkt aus deinem WhatsApp-Export im lokalen Speicher deines Browsers berechnet.",
      metricTotalMessages: "NACHRICHTEN GESAMT",
      metricTotalLines: "ZEILEN GESAMT",
      metricDailyAverage: "NACHRICHTEN / TAG",
      metricBusiestDay: "AKTIVSTER CHAT-TAG",
      captionMessagesOverDays: "Über {days} Tage",
      captionLinesPerMsg: "Durchschnittlich {avg} Zeilen / Nachricht",
      captionLinesPerMsgOne: "Eine Zeile pro Nachricht",
      captionDailyAvg: "Tägliches Nachrichtentempo",
      captionDayRecord: "{count} Nachrichten gesendet",
      participantsTitle: "Nachrichtenanteile der Teilnehmer",
      participantsCount: "{count} TEILNEHMER",
      colParticipant: "Teilnehmer",
      colMessages: "Nachrichten",
      colShare: "Anteil",
      colLines: "Zeilen",
      colChars: "Zeichen",
      hookEyebrow: "Mehr als nur Zählen",
      hookTitle: "Bereit für Wortwolken, Zeitverläufe & Wrapped?",
      hookText:
        "WhatsAnalyze verwandelt deinen Chat in interaktive Grafiken, Antwort-Metriken und ein persönliches WhatsApp Wrapped. 100 % privat im Browser.",
      hookButton: "Vollständige WhatsApp-Analyse starten →",
      hookNote: "Direkter Wechsel · Kein erneuter Upload nötig · Kostenlos",
      stepsEyebrow: "Schritt-für-Schritt-Anleitung",
      stepsTitle: "So zählst du deine WhatsApp-Nachrichten",
      step1Title: "WhatsApp-Chat exportieren",
      step1Text:
        "Öffne WhatsApp, wähle den gewünschten Chat, tippe auf 'Chat exportieren' und wähle 'Ohne Medien'.",
      step2Title: "Datei hier ablegen",
      step2Text:
        "Ziehe die erzeugte .txt- oder .zip-Datei in das obige Feld. Die Berechnung erfolgt lokal in Millisekunden.",
      step3Title: "Ergebnisse sofort sehen",
      step3Text:
        "Sieh dir Gesprächsanteile, Zeilenzahlen und euren allzeitigen Rekordtag direkt an.",
      guideLink: "Ausführliche WhatsApp-Export-Anleitung",
      faqTitle: "Häufig gestellte Fragen",
      faq1Q: "Können auch große Gruppenchats gezählt werden?",
      faq1A:
        "Ja. Das Tool verarbeitet sowohl Einzelchats als auch Gruppen mit vielen Teilnehmern und hunderttausenden Nachrichten.",
      faq2Q: "Wie werden mehrzeilige Nachrichten gezählt?",
      faq2A:
        "Einzelne Nachrichten mit Absätzen werden präzise in Nachrichtenanzahl und Gesamtextzeilen aufgeschlüsselt.",
      faq3Q: "Werden meine Chatdaten hochgeladen?",
      faq3A:
        "Niemals. Die gesamte Analyse läuft im Speicher deines Browsers. Kein Text verlässt dein Gerät.",
      faq4Q: "Funktioniert das mit iPhone- und Android-Exporten?",
      faq4A:
        "Ja. Alle gängigen Datums- und Zeitformate von iOS, Android und WhatsApp Web werden automatisch erkannt.",
      ctaTitle: "Bereit, deine Nachrichten zu zählen?",
      ctaButton: "Jetzt Nachrichten zählen",
      ctaNote:
        "100 % privat · Kein Server-Upload · Keine Registrierung erforderlich",
      disclaimer:
        "WhatsAnalyze ist ein unabhängiges Open-Source-Projekt und steht in keiner Verbindung zu WhatsApp oder Meta.",
    },
    situationTextingFirst: {
      navLabel: "Schreibst du immer zuerst?",
      seoTitle: "Schreibst du immer zuerst? Wer im WhatsApp-Chat anfängt",
      seoDescription:
        "Ich schreibe immer zuerst – ist die Freundschaft einseitig? Sieh, wer in deinem WhatsApp-Chat Gespräche beginnt und wie schnell ihr antwortet. Kostenlos, auf deinem Gerät.",
      heroEyebrow: "Wer das Gespräch beginnt",
      heroTitle: "Schreibst du immer zuerst?",
      heroSubtitle:
        "Wenn es sich anfühlt, als ginge jedes Gespräch von dir aus, zeigt dein Chat, wie es wirklich ist: wer anfängt und wie schnell ihr jeweils antwortet. Nebeneinander, auf deinem Gerät gezählt.",
      heroNote:
        "Kostenlos · Ohne Konto · Die Zahlen verlassen dein Gerät nicht",
      offerLabel: "Frag, wer sich in deinem Chat mit {name} mehr Mühe gibt",
      resultsEyebrow: "Dein Chat in Zahlen",
      resultsTitle: "Wer anfängt und wie schnell ihr antwortet",
      resultsText:
        "Lies beides zusammen. Wer seltener anfängt, aber innerhalb von Minuten antwortet, gibt sich auch Mühe.",
      resultsFew:
        "Bisher gezählte Gespräche: {count}. Das ist noch zu wenig, um viel daraus zu lesen.",
      resultsHow:
        "Ein Gespräch beginnt, wer nach mindestens sechs Stunden Ruhe als Erstes schreibt. Die Antwortzeit ist der Durchschnitt, wie lange jemand braucht, um jemand anderem zu antworten. Gezählt werden Antworten innerhalb eines Tages.",
      numbersStarted: "der Gespräche begonnen",
      numbersStartedOf: "{count} von {total} Gesprächen",
      numbersReply: "Ø Antwortzeit",
      numbersNoReplies: "Noch keine Antworten",
      numbersLast: "Letzte Nachricht",
      numbersMessages: "Nachrichten",
      numbersMore: "Weitere Personen in diesem Chat: {count}",
      nextTitle: "Mehr als nur Uhrzeiten?",
      nextText:
        "Die KI kann die Nachrichten selbst lesen und beantworten: „Wer gibt sich in diesem Chat mehr Mühe?“ Dein Chat ist schon geöffnet, du musst nichts neu hochladen.",
      nextButton: "Fragen, wer sich mehr Mühe gibt",
      nextNote:
        "Kostenlos auf deinem Gerät oder als kostenlose Cloud-Vorschau, die nur anonymisierte Auszüge sendet.",
      showEyebrow: "Was dein Chat zeigen kann",
      showTitle: "Die Zahlen hinter dem Gefühl",
      showText:
        "Alles wird aus deinem exportierten Chat gezählt, in deinem Browser.",
      show1Title: "Wer Gespräche beginnt",
      show1Text:
        "Der Anteil jeder Person an den Gesprächen und wie viele sie begonnen hat. Ein neues Gespräch beginnt nach sechs Stunden Ruhe.",
      show2Title: "Wie schnell ihr antwortet",
      show2Text:
        "Die durchschnittliche Antwortzeit jeder Person direkt neben ihrem Anteil. So sieht man beides: seltener anfangen und schnell antworten.",
      show3Title: "Wer zuletzt geschrieben hat",
      show3Text:
        "Wann ihr jeweils zuletzt geschrieben habt und wie viele Nachrichten von jeder Person stammen.",
      show4Title: "Was in den Nachrichten steht",
      show4Text:
        "Wenn du mehr willst, liest die KI den Chat selbst und beantwortet „Wer gibt sich in diesem Chat mehr Mühe?“ in klaren Worten.",
      exampleEyebrow: "Ein Beispiel",
      exampleTitle: "Mia fängt öfter an. Leo antwortet schneller.",
      exampleText:
        "Zwei ausgedachte Personen, um zu zeigen, wie man die Zahlen liest. Mia beginnt etwa zwei Drittel der Gespräche, Leo antwortet meist innerhalb von Minuten. Keine der beiden Zahlen sagt, wem mehr am anderen liegt.",
      exampleCaption: "Beispiel · Mia und Leo sind ausgedacht",
      exampleVibe: "Entspanntes Hin und Her im Alltag",
      exampleSummary:
        "Mia und Leo schreiben sich fast täglich: Pläne fürs Wochenende, Geschichten von der Arbeit und ein Running Gag über Leos Zimmerpflanzen.",
      exampleAnswer:
        "Beide, nur auf verschiedene Weise. Mia beginnt die meisten Gespräche, oft mit einem Plan oder einer Frage zu Leos Tag. Leo fängt seltener an, antwortet aber innerhalb von Minuten und stellt die Rückfragen, die ein Gespräch am Laufen halten. Wenn Mia sich wünscht, dass Leo öfter zuerst schreibt, lohnt es sich, das anzusprechen. Der Chat kann das nicht für die beiden entscheiden.",
      limitsEyebrow: "Ehrliche Grenzen",
      limitsTitle: "Wer zuerst schreibt, ist nicht die ganze Geschichte",
      limitsText:
        "Die Zahlen zeigen ein Muster in einem Chat. Sie messen nicht, wie viel jemandem an dir liegt, und sie sagen dir nicht, ob eine Freundschaft oder Beziehung einseitig ist.",
      limit1Title: "Menschen sind verschieden",
      limit1Text:
        "Manche planen und melden sich. Andere fangen selten an, antworten aber schnell und herzlich. Beides gehört dazu, wenn man in Kontakt bleibt.",
      limit2Title: "Das Leben passiert auch außerhalb des Chats",
      limit2Text:
        "Arbeitszeiten, Zeitzonen, Anrufe und gemeinsame Zeit tauchen in einem WhatsApp-Export nicht auf.",
      limit3Title: "Muster, keine Urteile",
      limit3Text:
        "Ein Anteil von 70 % beschreibt, was in diesem Chat passiert ist. Was das bedeutet, entscheidest du, und vielleicht sprecht ihr darüber.",
      limit4Title: "Ein kurzer Chat sagt wenig",
      limit4Text:
        "Ein paar Wochen oder ein paar Dutzend Gespräche können in jede Richtung kippen. Je länger der Chat, desto mehr sagen die Zahlen.",
      supportTitle: "Wenn es um mehr geht als einen Chat",
      privacyEyebrow: "Privat von Anfang an",
      privacyTitle: "Dein Chat bleibt deiner",
      privacy1Title: "Auf deinem Gerät gezählt",
      privacy1Text:
        "Die Zahlen werden in deinem Browser berechnet. Dein Chat wird dafür nirgendwohin gesendet.",
      privacy2Title: "Hier gespeichert, wenn du willst",
      privacy2Text:
        "Standardmäßig wird dein Chat nur auf diesem Gerät gespeichert, damit du ohne neuen Upload zurückkommen kannst. Mit „Nicht behalten“ machst du das rückgängig, und vergessen kannst du ihn jederzeit.",
      privacy3Title: "KI zu deinen Bedingungen",
      privacy3Text:
        "Mit der KI auf deinem Gerät verlässt dein Chat das Gerät nicht. Die kostenlose Cloud-Vorschau sendet nur anonymisierte Auszüge (Namen ersetzt; Telefonnummern, E-Mails, Links und IBANs entfernt), und der KI-Anbieter trainiert nicht damit.",
      stepsTitle: "So prüfst du deinen Chat",
      step1Title: "Chat exportieren",
      step1Text:
        "Öffne in WhatsApp den Chat, tippe oben auf den Namen, dann auf „Chat exportieren“ und „Ohne Medien“.",
      step2Title: "Hier ablegen",
      step2Text:
        "Zieh die Datei in das Feld oben auf dieser Seite oder wähle sie aus. Sie wird in deinem Browser gelesen.",
      step3Title: "Beide Zahlen lesen",
      step3Text:
        "Schau dir zusammen an, wer anfängt und wie schnell ihr antwortet. Wenn du magst, frag die KI nach der Geschichte dahinter.",
      stepsGuide: "Ausführliche Export-Anleitung für iPhone und Android",
      faqTitle: "Häufige Fragen",
      faq1Q: "Wie finde ich heraus, ob ich immer zuerst schreibe?",
      faq1A:
        "Exportiere den WhatsApp-Chat und zieh ihn in das Feld auf dieser Seite. Die Seite zählt, wer in jedem Gespräch zuerst geschrieben hat, und zeigt den Anteil jeder Person neben ihrer Antwortzeit. Ein neues Gespräch beginnt, sobald jemand nach mindestens sechs Stunden Ruhe schreibt.",
      faq2Q:
        "Ich schreibe immer zuerst – ist das eine einseitige Freundschaft?",
      faq2A:
        "Nicht für sich allein. Manche fangen gern Gespräche an, andere können besser antworten, und Arbeit, Zeitzonen und gemeinsame Zeit spielen auch mit. Die Zahlen helfen dir, ein Muster zu sehen. Ob es sich fair anfühlt, könnt nur ihr beide klären.",
      faq3Q: "Was zählt als Beginn eines Gesprächs?",
      faq3A:
        "Die erste Nachricht des Chats und jede Nachricht nach mindestens sechs Stunden ohne Nachrichten. Die Antwortzeit ist der Durchschnitt, wie lange jemand braucht, um jemand anderem zu antworten. Gezählt werden Antworten innerhalb eines Tages.",
      faq4Q: "Wird mein Chat hochgeladen?",
      faq4A:
        "Nicht für die Zahlen: Die werden in deinem Browser gezählt. Dein Chat wird standardmäßig nur auf diesem Gerät gespeichert, und das kannst du rückgängig machen. Wenn du die KI fragst, bleibt mit der KI auf deinem Gerät alles auf deinem Gerät, und die kostenlose Cloud-Vorschau sendet nur anonymisierte Auszüge (Namen ersetzt; Telefonnummern, E-Mails, Links und IBANs entfernt). Der KI-Anbieter trainiert nicht damit.",
      faq5Q: "Funktioniert das auch mit Freunden, Familie und Gruppenchats?",
      faq5A:
        "Ja, mit jedem WhatsApp-Chat, den du exportieren kannst. In einer Gruppe bekommt jede Person ihren eigenen Anteil an begonnenen Gesprächen und ihre eigene Antwortzeit.",
      faq6Q: "Ist das kostenlos?",
      faq6A:
        "Die Zahlen auf dieser Seite sind kostenlos und brauchen kein Konto. Die KI-Auswertung ist auf deinem Gerät kostenlos, und für die Cloud-KI gibt es eine kostenlose Vorschau. Der vollständige Cloud-Bericht ist Teil von WhatsAnalyze Pro ({price}/Monat).",
      ctaTitle: "Sieh, wer in deinem Chat die Gespräche beginnt",
      ctaButton: "Meinen Chat prüfen",
      ctaNote: "Kostenlos · Ohne Konto · Auf deinem Gerät gezählt",
      disclaimer:
        "WhatsAnalyze zeigt Muster in einem Chat, keine Urteile über Menschen oder Beziehungen. Es ist ein unabhängiges Open-Source-Projekt und steht in keiner Verbindung zu WhatsApp oder Meta.",
    },
    toolsWordCounter: {
      seoTitle: "WhatsApp Wort- & Wortschatzzähler – WhatsAnalyze",
      seoDescription:
        "Entdecke Gesamtwortzahlen, Wortschatzvielfalt, durchschnittliche Nachrichtenlängen und die häufigsten Wörter in deinen WhatsApp-Chats 100 % privat.",
      ogTitle: "WhatsApp Wort- & Wortschatzzähler – WhatsAnalyze",
      ogDescription:
        "Analysiere Wortzahlen, Wortschatzvielfalt und die häufigsten Wörter deiner WhatsApp-Chats ohne Datenupload.",
      heroEyebrow: "Kostenloses WhatsApp-Tool",
      heroTitle: "WhatsApp Wort- & Wortschatzzähler",
      heroSubtitle:
        "Analysiere Gesamtwortzahlen, Wortschatzvielfalt, Rekordnachrichten und die prägenden Begriffe eurer Unterhaltungen.",
      heroNote:
        "100 % im Browser · Kein Server-Upload · Kostenlos & Open Source",
      reportEyebrow: "Wortschatz-Metriken",
      reportTitle: "Wort- & Wortschatz-Analyse",
      reportText:
        "Direkt aus deinem Chat im lokalen Speicher deines Browsers berechnet.",
      metricTotalWords: "WÖRTER GESAMT",
      metricUniqueWords: "WORTSCHATZ-VIELFALT",
      metricAvgWords: "DURCHSCHN. WÖRTER / MSG",
      metricLongestMessage: "LÄNGSTE NACHRICHT",
      captionUniqueRatio: "{count} verschiedene Einzelwörter",
      captionAvgPace: "Durchschnittliche Satzlänge",
      captionLongestBy: "Von {author} ({words} Wörter)",
      topWordsTitle: "Häufigste Wörter im Chat",
      topWordsSubtitle: "Automatische Filterung von Füllwörtern aktiv",
      participantsTitle: "Wortschatz-Analyse pro Teilnehmer",
      participantsCount: "{count} TEILNEHMER",
      colParticipant: "Teilnehmer",
      colWords: "Wörter",
      colUniqueWords: "Einzelwörter",
      colAvgWords: "Wörter/Nachricht",
      colShare: "Anteil",
      hookEyebrow: "Mehr als nur Wörter zählen",
      hookTitle: "Entdecke Wortwolken & Jahresrückblicke",
      hookText:
        "WhatsAnalyze generiert interaktive Wortwolken, 24h-Aktivitätskurven und personalisierte Wrapped-Storys. 100 % privat im Browser.",
      hookButton: "Vollständige WhatsApp-Analyse starten →",
      hookNote: "Direkter Wechsel · Kein erneuter Upload nötig · Kostenlos",
      stepsEyebrow: "Schritt-für-Schritt-Anleitung",
      stepsTitle: "So analysierst du den Wortschatz deines Chats",
      step1Title: "WhatsApp-Chat exportieren",
      step1Text:
        "Öffne den Chat, tippe auf den Kontaktnamen, wähle 'Chat exportieren' und tippe auf 'Ohne Medien'.",
      step2Title: "Chat-Datei ablegen",
      step2Text:
        "Ziehe die .txt- oder .zip-Datei in das obige Feld. Die Wortschatzanalyse startet sofort im Browser.",
      step3Title: "Wortschatz entdecken",
      step3Text:
        "Sieh dir eure Lieblingswörter, Wortzahlen und die längste verfasste Nachricht an.",
      guideLink: "Ausführliche WhatsApp-Export-Anleitung",
      faqTitle: "Häufig gestellte Fragen",
      faq1Q: "Wie wird die Wortschatzvielfalt berechnet?",
      faq1A:
        "Jedes unterschiedliche Wort, das im Chat verwendet wird, wird gezählt. Dies zeigt die sprachliche Vielfalt eurer Unterhaltung.",
      faq2Q: "Werden Füllwörter wie 'und', 'der', 'die' herausgefiltert?",
      faq2A:
        "Ja. Bei den Top-Wörtern werden typische Füllwörter gefiltert, damit die tatsächlich aussagekräftigen Begriffe sichtbar werden.",
      faq3Q: "Verlassen meine Nachrichten mein Gerät?",
      faq3A:
        "Nein. Die gesamte Textzerlegung und Frequenzzählung findet lokal im Speicher deines Browsers statt.",
      faq4Q: "Funktioniert das auch für mehrsprachige Chats?",
      faq4A:
        "Ja. Das Tool verarbeitet Chats auf Deutsch, Englisch, Spanisch, Französisch, Portugiesisch, Italienisch und vielen weiteren Sprachen.",
      ctaTitle: "Bereit, euren Wortschatz zu analysieren?",
      ctaButton: "Jetzt Wörter zählen",
      ctaNote:
        "100 % privat · Kein Server-Upload · Keine Registrierung erforderlich",
      disclaimer:
        "WhatsAnalyze ist ein unabhängiges Open-Source-Projekt und steht in keiner Verbindung zu WhatsApp oder Meta.",
    },
    situationLosingInterest: {
      navLabel: "Lässt das Interesse nach?",
      appName: "WhatsApp-Antwortzeiten und Funkstille prüfen",
      seoTitle:
        "Verliert er oder sie das Interesse? WhatsApp-Antwortzeiten ansehen",
      seoDescription:
        "Antwortet die andere Person immer später oder schreibt weniger als früher? Sieh dir an, wie schnell jede Person im Schnitt antwortet, die längsten Funkstillen und wer zuerst schreibt. Kostenlos und privat auf deinem Gerät.",
      heroEyebrow: "Antworten kommen immer später?",
      heroTitle: "Lässt das Interesse nach?",
      heroSubtitle:
        "Längere Antwortzeiten, weniger Nachrichten, längere Funkstille: Da denkt man schnell das Schlimmste. Die Zeitstempel deines Chats zeigen, was sich wirklich verändert hat und wann, damit du es dir in Ruhe ansehen kannst, bevor du Schlüsse ziehst.",
      heroNote:
        "Kostenlos · Kein Konto · Die Zahlen werden auf deinem Gerät berechnet",
      offerLabel: "Frag die KI zu deinem Chat mit {name}",
      resultEyebrow: "Dein Chat",
      resultTitle: "Was dein Chat zeigt",
      resultText:
        "Auf deinem Gerät aus den Sendezeiten der Nachrichten berechnet. Muster, kein Urteil.",
      resultNowLabel: "Stand heute",
      resultNow: "Die letzte Nachricht kam {time} von {name}.",
      resultNowNote:
        "Bis heute gerechnet. Wenn du den Chat schon vor einer Weile exportiert hast, wirkt er ruhiger, als er ist.",
      status_active: "In den letzten zwei Tagen gab es Nachrichten.",
      status_dormant:
        "Seit ein paar Tagen ist es ruhig, in einer vollen Woche ganz normal.",
      status_inactive: "Seit über einer Woche ist es ruhig.",
      status_ghosted: "Seit über einem Monat ist es ruhig.",
      resultPeopleTitle: "Person für Person",
      resultReply: "Antwortzeit im Schnitt",
      resultReplyNone: "Zu wenige Antworten",
      resultStarted: "Hat zuerst geschrieben",
      resultMessages: "Nachrichten",
      resultMorePeople: "Und {count} weitere Personen in dieser Gruppe.",
      resultPeopleNote:
        "Antwortzeit im Schnitt: wie lange jemand braucht, um der anderen Person zu antworten. Gezählt werden nur Antworten innerhalb eines Tages. Hat zuerst geschrieben: wie oft jemand den Chat nach sechs Stunden oder mehr Ruhe wieder aufgenommen hat.",
      resultGapsTitle: "Die längsten Funkstillen",
      resultGapEnded: "Danach hat {name} zuerst geschrieben",
      resultSpan: "{count} Nachrichten über {days} Tage",
      resultAiButton: "Frag die KI zu diesem Chat",
      resultAiNote:
        "Sie beantwortet „Gibt es etwas, worüber ich mir Sorgen machen sollte?“ und fragt vorher, wer von euch du bist. Du musst den Chat nicht noch einmal hinzufügen.",
      resultTimelineLink: "Deine Nachrichten im Zeitverlauf ansehen",
      showEyebrow: "Was dein Chat zeigen kann",
      showTitle: "Die Fakten hinter dem Gefühl",
      showText:
        "Alles hier wird aus deinem Export gezählt. Nichts wird geraten.",
      show1Title: "Antwortzeiten, für jede Person",
      show1Text:
        "Wie lange jede Person im Schnitt braucht, um der anderen zu antworten. Es zählen nur Antworten innerhalb eines Tages, damit eine einzelne lange Pause das Bild nicht verzerrt.",
      show2Title: "Die längsten Funkstillen",
      show2Text:
        "Die drei längsten Pausen im Chat, wann sie waren und wer danach zuerst geschrieben hat.",
      show3Title: "Wer zuerst schreibt",
      show3Text:
        "Wer das Gespräch nach sechs Stunden oder mehr ohne Nachricht wieder aufnimmt, als Anteil für jede Person.",
      show4Title: "Wo ihr gerade steht",
      show4Text: "Wann die letzte Nachricht kam und von wem.",
      show5Title: "Nachrichten im Zeitverlauf",
      show5Text:
        "Die vollständige Analyse zeigt deine Nachrichten Tag für Tag, von der ersten bis zur letzten. So siehst du, ob sich etwas verändert hat und wann.",
      show5Link: "Zur Analyse",
      exampleEyebrow: "Ein Beispiel",
      exampleTitle: "So liest sich der Chat von Sam und Alex",
      exampleText:
        "Ausgedachte Zahlen für zwei erfundene Personen, so dargestellt wie später dein eigener Chat.",
      exampleBadge: "Beispiel · Sam und Alex sind erfunden",
      exampleReadingTitle: "In Ruhe gelesen",
      exampleNote1:
        "Alex antwortet im Schnitt langsamer und beginnt trotzdem fast die Hälfte der Gespräche. Langsamer heißt nicht weniger interessiert.",
      exampleNote2:
        "Die längste Funkstille dauerte im August vier Tage. Ein Urlaub? Eine stressige Woche? Die Zahlen können es nicht sagen, und sie tun auch nicht so.",
      exampleNote3:
        "Nichts davon sagt, wie sich die beiden fühlen. Wenn Sam sich Gedanken macht, bringt ein Gespräch mit Alex mehr als jedes Diagramm.",
      limitsEyebrow: "Bevor du zu viel hineinliest",
      limitsTitle: "Langsamere Antworten haben meist ganz normale Gründe",
      limitsText:
        "Ein voller Monat im Job, Prüfungen, Urlaub, eine stressige Woche, eine neue Gewohnheit wie stummgeschaltete Benachrichtigungen: All das zeigt sich im Chat als langsamere Antworten und längere Pausen.",
      limit1Title: "Muster, keine Urteile",
      limit1Text:
        "Die Zahlen zeigen, wann und wie oft es Nachrichten gab, aber nie, warum. Was jemand fühlt oder vorhat, können sie nicht sagen.",
      limit2Title: "Ein kurzer Chat sagt wenig",
      limit2Text:
        "Bei nur ein paar Wochen Nachrichten verschiebt eine volle Woche jeden Durchschnitt. Je länger der Chat, desto mehr bedeuten die Zahlen.",
      limit3Title: "Ein Chat ist nicht das ganze Bild",
      limit3Text:
        "Anrufe, gemeinsame Zeit und andere Apps tauchen in einem Export nicht auf. Weniger schreiben kann auch heißen, woanders mehr zu reden.",
      limit4Title: "Reden hilft mehr als Zählen",
      limit4Text:
        "Wenn sich etwas anders anfühlt, sagt ein freundliches „Ist alles okay? Ich vermisse unsere Gespräche“ meist mehr als jede Statistik, und es kommt ohne Zahlen als Beweis besser an.",
      supportTitle:
        "Wenn dich das sehr belastet oder du dich nicht sicher fühlst",
      aiEyebrow: "Ein zweiter Blick",
      aiTitle: "Frag die KI, was sie sieht",
      aiText:
        "Zeitstempel verraten nur so viel. Die KI liest die Nachrichten selbst und beantwortet eine Frage: „Gibt es etwas, worüber ich mir Sorgen machen sollte?“ Vorher fragt sie, wer von euch du bist, und merkt es sich fürs nächste Mal.",
      aiCard1Title: "Kostenlos, auf deinem Gerät",
      aiCard1Text:
        "Die KI auf dem Gerät läuft in deinem Browser. Dein Chat verlässt dein Gerät nicht.",
      aiCard2Title: "Oder eine kostenlose Cloud-Vorschau",
      aiCard2Text:
        "Gesendet werden nur anonymisierte Auszüge: Namen werden ersetzt, Telefonnummern, E-Mail-Adressen, Links und Kontonummern (IBAN) entfernt. Der KI-Anbieter trainiert nicht damit.",
      aiCard3Title: "Da, wenn du wiederkommst",
      aiCard3Text:
        "Dein Chat wird auf diesem Gerät gespeichert, damit du ihn später ohne neuen Upload wieder öffnen kannst. Wähle „Nicht behalten“, wenn du das nicht möchtest.",
      aiButton: "KI fragen",
      faqTitle: "Häufige Fragen",
      faq1Q:
        "Heißt eine langsamere Antwort, dass jemand das Interesse verliert?",
      faq1A:
        "Für sich allein nicht. Antworten werden aus allen möglichen Gründen langsamer: Arbeit, Prüfungen, Reisen, Gesundheit, Stress oder einfach eine neue Handy-Gewohnheit. Die Zahlen zeigen, was sich verändert hat und wann. Warum, kann dir nur die andere Person sagen.",
      faq2Q: "Wie wird die durchschnittliche Antwortzeit berechnet?",
      faq2A:
        "Jedes Mal, wenn eine Person der anderen innerhalb von 24 Stunden antwortet, zählt die Zeit zwischen den beiden Nachrichten als Antwort. Der Durchschnitt davon wird für jede Person angezeigt. Pausen von mehr als einem Tag zählen stattdessen als Funkstille.",
      faq3Q:
        "Sehe ich, ob die Antworten in letzter Zeit langsamer geworden sind?",
      faq3A:
        "Diese Seite zeigt Durchschnitte für den ganzen Chat und wann die längsten Funkstillen waren. Wie sich die Zahl der Nachrichten über die Zeit verändert hat, zeigt die vollständige Analyse: Ihr Zeitstrahl zeigt deine Nachrichten Tag für Tag, von der ersten bis zur letzten.",
      faq4Q: "Wird mein Chat irgendwo hochgeladen?",
      faq4A:
        "Nein. Die Zahlen auf dieser Seite werden in deinem Browser berechnet, auf deinem Gerät. Der Chat wird auf diesem Gerät gespeichert, damit du ihn später wieder öffnen kannst. Du kannst jederzeit festlegen, dass er nicht behalten wird, oder ihn vergessen. Nur wenn du die Cloud-KI wählst, auch ihre kostenlose Vorschau, werden anonymisierte Auszüge gesendet: Namen ersetzt, Telefonnummern, E-Mail-Adressen, Links und Kontonummern (IBAN) entfernt. Der KI-Anbieter trainiert nicht damit.",
      faq5Q: "Soll ich der Person die Zahlen zeigen?",
      faq5A:
        "Wir würden eher damit anfangen, wie es dir geht. Statistiken klingen schnell nach Vorwurf, ein einfaches „Ich vermisse unsere Gespräche, ist alles okay?“ lädt dagegen zu einer ehrlichen Antwort ein.",
      faq6Q: "Welche Chats funktionieren?",
      faq6A:
        "Jeder WhatsApp-Chat, den du exportierst, von iPhone oder Android, Einzel- oder Gruppenchat, in jeder Sprache. Exportiere ihn ohne Medien und zieh die .zip- oder .txt-Datei in das Feld oben auf dieser Seite.",
      ctaTitle: "Sieh dir an, was sich wirklich verändert hat",
      ctaButton: "Chat prüfen",
      ctaNote: "Kostenlos · Kein Konto · Auf deinem Gerät berechnet",
      disclaimer:
        "WhatsAnalyze ist ein unabhängiges Projekt und steht in keiner Verbindung zu WhatsApp oder Meta. Die Zahlen beschreiben Muster in einem Chat. Was jemand fühlt oder vorhat, können sie nicht sagen, und sie ersetzen kein Gespräch miteinander.",
    },
    toolsChatHeatmap: {
      seoTitle: "WhatsApp Aktivitätszeiten & 24h-Heatmap – WhatsAnalyze",
      seoDescription:
        "Finde heraus, wann deine WhatsApp-Chats im 24-Stunden-Verlauf am aktivsten sind. Vergleiche Tag- und Nachtaktivität 100 % privat im Browser.",
      ogTitle: "WhatsApp Aktivitätszeiten & 24h-Heatmap – WhatsAnalyze",
      ogDescription:
        "Analysiere Spitzenzeiten und Tag- vs. Nachtaktivität deiner WhatsApp-Chats ohne Server-Upload.",
      heroEyebrow: "Kostenloses WhatsApp-Tool",
      heroTitle: "WhatsApp Aktivitätszeiten & 24h-Heatmap",
      heroSubtitle:
        "Entdecke, zu welchen Uhrzeiten eure Unterhaltung am lebendigsten ist. Vergleiche Tag- und Nachtmuster auf einen Blick.",
      heroNote:
        "100 % im Browser · Kein Server-Upload · Kostenlos & Open Source",
      reportEyebrow: "Aktivitäts-Metriken",
      reportTitle: "24-Stunden-Aktivität & Heatmap-Bericht",
      reportText:
        "Direkt aus deinen Chat-Zeitstempeln im lokalen Speicher deines Browsers berechnet.",
      metricPeakHour: "AKTIVSTE UHRZEIT",
      metricPeakDay: "AKTIVSTER WOCHENTAG",
      metricDaytime: "TAGESAKTIVITÄT",
      metricNighttime: "NACHTAKTIVITÄT",
      captionPeakCount: "{count} Nachrichten zur Spitzenzeit",
      captionPeakDayPct: "{pct} % aller Nachrichten",
      captionDayHours: "6:00 – 22:00 Uhr",
      captionNightHours: "22:00 – 6:00 Uhr",
      chartTitle: "24-Stunden-Aktivitätsverlauf",
      chartSubtitle: "Gesendete Nachrichten nach Tagesstunde",
      participantsTitle: "Tag-/Nacht-Verteilung nach Teilnehmer",
      participantsCount: "{count} TEILNEHMER",
      colParticipant: "Teilnehmer",
      colPeakHour: "Spitzenzeit",
      colDayShare: "Taganteil",
      colNightShare: "Nachtanteil",
      colTotal: "Nachrichten gesamt",
      hookEyebrow: "Mehr als nur Uhrzeiten",
      hookTitle: "Entdecke 365-Tage-Verläufe & Antwortzeiten",
      hookText:
        "WhatsAnalyze verwandelt deinen gesamten Chat in interaktive Kurven, Antwort-Metriken und ein persönliches WhatsApp Wrapped. 100 % privat im Browser.",
      hookButton: "Vollständige WhatsApp-Analyse starten →",
      hookNote: "Direkter Wechsel · Kein erneuter Upload nötig · Kostenlos",
      stepsEyebrow: "Schritt-für-Schritt-Anleitung",
      stepsTitle: "So analysierst du die Aktivitätszeiten deines Chats",
      step1Title: "WhatsApp-Chat exportieren",
      step1Text:
        "Öffne den Chat, tippe auf den Kontaktnamen, wähle 'Chat exportieren' und tippe auf 'Ohne Medien'.",
      step2Title: "Datei ablegen",
      step2Text:
        "Ziehe die .txt- oder .zip-Datei in das obige Feld. Die Zeitstempelanalyse erfolgt in Millisekunden.",
      step3Title: "Heatmap erkunden",
      step3Text:
        "Sieh dir Spitzenzeiten an und finde heraus, wer besonders spät nachts noch aktiv ist.",
      guideLink: "Ausführliche WhatsApp-Export-Anleitung",
      faqTitle: "Häufig gestellte Fragen",
      faq1Q: "Wie sind Tag- und Nachtzeiten definiert?",
      faq1A:
        "Als Tageszeit gilt der Zeitraum von 6:00 bis 22:00 Uhr. Nachtzeit umfasst 22:00 bis 6:00 Uhr.",
      faq2Q: "Werden Zeitzonen berücksichtigt?",
      faq2A:
        "Die Zeitstempel im Chat-Export spiegeln die Zeitzone des Smartphones wider, auf dem der Export erstellt wurde.",
      faq3Q: "Kann ich sehen, wer nachts am meisten schreibt?",
      faq3A:
        "Ja. Die Teilnehmer-Tabelle schlüsselt für jede Person die prozentuale Tag- und Nachtaktivität auf.",
      faq4Q: "Verlassen Zeitstempel mein Gerät?",
      faq4A:
        "Nein. Alle Berechnungen laufen lokal im Browser ab. Keine Daten werden an Server gesendet.",
      ctaTitle: "Bereit, eure aktivsten Stunden zu entdecken?",
      ctaButton: "Jetzt Aktivität analysieren",
      ctaNote:
        "100 % privat · Kein Server-Upload · Keine Registrierung erforderlich",
      disclaimer:
        "WhatsAnalyze ist ein unabhängiges Open-Source-Projekt und steht in keiner Verbindung zu WhatsApp oder Meta.",
    },
    situationWhatToReply: {
      navLabel: "Was soll ich antworten?",
      seoTitle:
        "Was soll ich antworten? KI-Hilfe für deine WhatsApp-Antwort – WhatsAnalyze",
      seoDescription:
        "Was antworte ich darauf? Eine KI, die euren WhatsApp-Chat gelesen hat, macht aus deinem Entwurf eine ruhigere, klarere Antwort in deinem Ton. Kostenlos auf unterstützten Geräten.",
      ogTitle: "Was soll ich antworten? Hilfe bei deiner WhatsApp-Antwort",
      ogDescription:
        "Lade deinen WhatsApp-Chat und hol dir Hilfe bei der Antwort: eine ruhigere, klarere Fassung von dem, was du sagen willst, von einer KI, die euren Chat gelesen hat.",
      heroEyebrow: "Hilfe beim Antworten",
      heroTitle: "Was soll ich antworten?",
      heroSubtitle:
        "Die Nachricht ist offen, und dir fehlen die Worte. Lade euren Chat, und eine KI, die ihn gelesen hat, hilft dir weiter: Schreib, was du sagen willst, und bekomm eine ruhigere, klarere Fassung in deinem Ton, mit einer kurzen Erklärung.",
      heroNote:
        "Kostenlos auf deinem Gerät, wenn dein Browser es kann · Ein paar kostenlose Cloud-Antworten pro Tag · Mehr mit Pro",
      continueButton: "Mit diesem Chat Hilfe beim Antworten holen",
      offerChat: "Hilfe beim Antworten an {name}",
      offerGroup: "Hilfe beim Antworten in {name}",
      exampleEyebrow: "Ein Beispiel",
      exampleTitle: "So sieht die Hilfe aus",
      exampleText:
        "Tom meldet sich nach einer stillen Woche. Mias erster Entwurf sagt, wie es ihr geht, mit einem Seitenhieb. Der Coach behält das Gefühl und lässt den Seitenhieb weg.",
      exampleBadge: "Beispiel · Mia und Tom sind erfunden",
      exampleIncoming:
        "Sorry, dass ich diese Woche so still war, auf der Arbeit war viel los. Steht Samstag noch?",
      exampleDraft: "Ach, du lebst ja noch. Klar, von mir aus.",
      exampleReply:
        "Schön, von dir zu hören! Ehrlich gesagt hast du mir diese Woche gefehlt. Samstag passt, am üblichen Ort?",
      exampleWhy:
        "Warum: Dein Entwurf sagt, dass du dich vergessen gefühlt hast, und das darf ruhig gesagt werden. In eurem Chat geht Tom darauf ein, wenn du sagst, wie es dir geht, während auf Sarkasmus meist ein stiller Tag folgte. So bleibt deine Botschaft, und er hat etwas, worauf er antworten kann.",
      showEyebrow: "Was dein Chat zeigen kann",
      showTitle: "Hilfe, die weiß, wie ihr miteinander schreibt",
      showText:
        "Der KI-Coach arbeitet mit eurem Chat, nicht mit einer Vorlage: mit anonymisierten Ausschnitten und der KI-Auswertung, unter der er sich öffnet.",
      show1Title: "Wie ihr schreibt",
      show1Text:
        "Die Auswertung beschreibt den Ton eures Chats und den Schreibstil jeder Person, damit ein Vorschlag nach eurem Chat klingt.",
      show2Title: "Dein Entwurf, ruhiger und klarer",
      show2Text:
        "Schreib, was du sagen willst. Der Coach behält, was du meinst, und gibt es dir ruhiger und klarer zurück, in deinem Ton.",
      show3Title: "Eine kurze Erklärung",
      show3Text:
        "Zu jedem Vorschlag sagt er kurz, was sich geändert hat und warum, mit Blick darauf, wie euer Chat meistens läuft.",
      show4Title: "Fragen zur Nachricht",
      show4Text:
        "Du weißt nicht, wie eine Nachricht gemeint ist? Frag. Der Coach verweist auf Momente in eurem Chat und soll es sagen, wenn der Chat darauf keine Antwort gibt.",
      stepsEyebrow: "So kommst du hin",
      stepsTitle: "Vom Chat zur Antwort",
      step1Title: "Chat hochladen",
      step1Text:
        "Exportiere den Chat in WhatsApp ohne Medien, nachdem die Nachricht da ist, auf die du antworten willst, und zieh ihn oben in das Feld. Er wird in deinem Browser gelesen.",
      step2Title: "Auswertung holen",
      step2Text:
        "Der Coach erscheint unter einer KI-Auswertung eures Chats. Lass ihn kostenlos auf deinem Gerät laufen, wenn dein Browser das kann, oder in der Cloud: Zur kostenlosen Vorschau gehören ein paar kostenlose Coach-Antworten pro Tag, mit Pro bekommst du mehr.",
      step3Title: "Fragen oder Antwort entwerfen",
      step3Text:
        "Wähl unter der Auswertung „{reply}“, schreib, was du sagen möchtest, und bekomm eine ruhigere, klarere Fassung. Oder wähl „{ask}“, um die Nachricht erst einmal durchzusprechen.",
      plansTitle: "Was kostenlos ist und was Pro braucht",
      plan1Title: "Auf deinem Gerät: kostenlos",
      plan1Text:
        "Auswertung und Coach laufen nach einem einmaligen Modell-Download in deinem Browser, und nichts verlässt dein Gerät. Dafür braucht es WebGPU: einen aktuellen Computer, die meisten neueren Android-Handys mit Chrome oder ein iPhone ab iOS 26. Das Modell ist klein, seine Antworten fallen einfacher aus.",
      plan2Title: "Kostenlose Cloud-Vorschau",
      plan2Text:
        "Ein Teil der Auswertung von einer stärkeren KI, aus anonymisierten Auszügen, dazu ein paar kostenlose Coach-Antworten pro Tag.",
      plan3Title: "Pro: {price} im Monat",
      plan3Text:
        "Die volle Auswertung und der Coach in der Cloud, auf jedem Handy. Jede Nachricht an den Coach zählt als eine der Cloud-Analysen des Tages.",
      ownWordsEyebrow: "Deine Worte",
      ownWordsTitle: "Schick es in deinen eigenen Worten",
      ownWordsText:
        "Ein Vorschlag ist ein Anfang, kein Drehbuch. Menschen merken, wenn eine Nachricht nicht nach der Person klingt, die sie schickt, und eine Antwort, die nach Maschine klingt, kann anders ankommen. Behalte, was hilft, ändere, was nicht passt, und schick es so, wie du es sagen würdest.",
      limitsEyebrow: "Ehrliche Grenzen",
      limitsTitle: "Was es nicht kann",
      limit1Title: "Muster, keine Urteile",
      limit1Text:
        "Der Coach kann sagen, wie euer Chat meistens läuft. Was die andere Person fühlt oder als Nächstes tut, kann er nicht wissen.",
      limit2Title: "Nur, was geschrieben wurde",
      limit2Text:
        "Die KI liest Ausschnitte aus dem ganzen Chat, immer mit den neuesten Nachrichten. Sprachnachrichten, Fotos und Sticker liest sie nicht, und das Modell auf dem Gerät liest weniger als das in der Cloud.",
      limit3Title: "Ein kurzer Chat sagt wenig",
      limit3Text:
        "Bei wenigen Nachrichten hat der Coach wenig, woran er sich halten kann, und Vorschläge werden allgemeiner.",
      limit4Title: "KI liegt auch mal daneben",
      limit4Text:
        "Sie kann Ironie, Insider-Witze oder alles übersehen, was außerhalb des Chats passiert ist. Deine Situation kennst du am besten.",
      privacyEyebrow: "Privat von Anfang an",
      privacyTitle: "Dein Chat bleibt deiner",
      privacyText:
        "Ein exportierter Chat enthält auch die Nachrichten der anderen Person. Deshalb wird er sorgsam behandelt.",
      privacy1Title: "Nur auf diesem Gerät gespeichert",
      privacy1Text:
        "Dein Chat wird in diesem Browser gespeichert, damit du wiederkommen kannst, nie auf unseren Servern. Willst du das nicht? Wähl unter dem Upload-Feld „{dontKeep}“.",
      privacy2Title: "KI auf dem Gerät bleibt auf dem Gerät",
      privacy2Text:
        "Mit der kostenlosen KI auf deinem Gerät verlassen dein Chat, die Auswertung und was du dem Coach schreibst nie dein Gerät.",
      privacy3Title: "Anonymisiert für die Cloud",
      privacy3Text:
        "Die Cloud-KI bekommt nur anonymisierte Ausschnitte und was du dem Coach schreibst: Die Namen aus dem Chat werden ersetzt, Telefonnummern, E-Mails, Links und IBANs entfernt. Der KI-Anbieter trainiert nicht damit.",
      supportEyebrow: "Wenn es ernst ist",
      supportTitle: "Manche Nachrichten brauchen mehr als eine gute Antwort",
      supportText:
        "Wenn dein Chat oder deine Frage auf Gewalt, Drohungen oder Selbstverletzung hindeutet, schreibt der Coach keine Antwort, sondern zeigt Hilfsangebote. Er erkennt nicht alles. Wenn du dich nicht sicher fühlst, hol dir jetzt Hilfe.",
      supportDevice:
        "Auf einem geteilten Gerät wählst du unter dem Upload-Feld „{dontKeep}“, dann wird der Chat in diesem Browser nicht behalten. Einen gespeicherten Chat kannst du jederzeit über „{saved}“ vergessen.",
      faqTitle: "Fragen zur Hilfe beim Antworten",
      faq1Q: "Kann mir eine KI sagen, was ich antworten soll?",
      faq1A:
        "Sie kann dir helfen, dahin zu kommen. Schreib grob, was du sagen willst, und der Coach gibt es dir ruhiger und klarer zurück, in deinem Ton und dem üblichen Ton eures Chats, mit einer kurzen Erklärung, was sich geändert hat. Oder frag ihn zuerst zur Nachricht. Die Antwort bleibt deine: Ändere alles, was nicht nach dir klingt, bevor du sie abschickst.",
      faq2Q: "Ist das kostenlos?",
      faq2A:
        "Ja. Auf deinem Gerät laufen Auswertung und Coach kostenlos im Browser, wenn er WebGPU unterstützt. In der Cloud zeigt die kostenlose Vorschau einen Teil der Auswertung und bringt ein paar kostenlose Coach-Antworten pro Tag mit, auf jedem Handy. Mit Pro ({price} im Monat) bekommst du die vollständige Auswertung und mehr Coach-Antworten pro Tag.",
      faq3Q: "Sieht die KI die Nachricht, die ich gerade bekommen habe?",
      faq3A:
        "Nur wenn sie in deinem Export steckt. Exportiere den Chat also, nachdem die Nachricht angekommen ist. Die KI liest Ausschnitte aus dem ganzen Chat und nimmt die neuesten Nachrichten immer mit. Hast du den Chat gespeichert, bevor die Nachricht kam, exportiere ihn neu. Du kannst die Nachricht auch in deine Frage kopieren.",
      faq4Q: "Wird mein Chat hochgeladen?",
      faq4A:
        "Dein Chat wird in deinem Browser gelesen und nur auf diesem Gerät gespeichert, und das kannst du rückgängig machen. Mit der KI auf dem Gerät verlässt nichts dein Gerät. Mit der Cloud-KI werden nur anonymisierte Ausschnitte und deine Nachrichten an den Coach gesendet: Die Namen aus dem Chat werden ersetzt, Telefonnummern, E-Mails, Links und IBANs entfernt. Der KI-Anbieter trainiert nicht damit.",
      faq5Q: "Merkt sich der Coach unser Gespräch?",
      faq5A:
        "Wenn der Chat auf diesem Gerät gespeichert ist, wird das Gespräch mit der Auswertung aufbewahrt, auf die es folgte. Es ist also noch da, wenn du wiederkommst. Vergisst du den Chat, verschwindet auch das Gespräch.",
      faq6Q: "Und wenn es in der Nachricht um etwas Ernstes geht?",
      faq6A:
        "Wenn dein Chat oder deine Frage auf Gewalt, Drohungen oder Selbstverletzung hindeutet, schreibt der Coach keine Antwort, sondern zeigt Hilfsangebote. Wenn du oder jemand anderes in Gefahr ist, ruf sofort den Notruf (112) an.",
      ctaTitle: "Finde die Worte, und mach sie zu deinen",
      ctaButton: "Chat hochladen",
      ctaNote:
        "Gelesen in deinem Browser · Nur auf diesem Gerät gespeichert, wenn du willst",
      disclaimer:
        "WhatsAnalyze ist ein unabhängiges Projekt und nicht mit WhatsApp oder Meta verbunden. Die Vorschläge des Coaches sind zum Nachdenken gedacht, nicht als professionelle Beratung.",
    },
    pageNameMessages: "WhatsApp Nachrichten- & Zeilenzähler",
    pageNameWords: "WhatsApp Wort- & Wortschatzzähler",
    pageNameHeatmap: "WhatsApp Aktivitätszeiten & 24h-Heatmap",
  },
  es: {
    // The document title is the one piece of every page that was never
    // localised: /de/ and /fr/ shipped English titles into Google's index.
    seo: {
      homeTitle: "WhatsAnalyze - El analizador de chats de WhatsApp",
      homeDescription:
        "El analizador de WhatsApp más popular. Descubre las estadísticas de tus chats y exporta tu conversación en PDF sin subir tus datos.",
      exportGuideTitle: "Exportar chat de WhatsApp: iPhone, Android, Web y PDF",
      exportGuideDescription:
        "Exporta un chat de WhatsApp en iPhone, Android, WhatsApp Web, Windows o Mac: qué hace «Exportar chat», si la otra persona se entera y qué hacer si no aparece.",
      pdfGuideTitle: "Exportar chat de WhatsApp a PDF, con fotos",
      pdfGuideDescription:
        "Convierte un chat de WhatsApp exportado en un PDF con todos los mensajes, las fotos y estadísticas. Se crea en tu navegador, sin subir nada. Vista previa gratis.",
      signalTitle: "WhatsAnalyze - Cómo pasar de WhatsApp a Signal",
      signalDescription:
        "Pasa de WhatsApp a Signal, transfiere chats de grupo y crea copias de seguridad.",
    },
    exportGuidePage: {
      heroCta: "¿Ya lo exportaste? Abre tu chat",
      checkedNote:
        "Pasos comprobados con el Servicio de ayuda de WhatsApp el {date}",
      phoneTitle: "Paso a paso en iPhone y Android",
      explainerCta: "¿Tienes el archivo? Ábrelo aquí",
      computerLink: "¿En el ordenador? Pasos para WhatsApp Web, Windows y Mac",
      nextEyebrow: "Siguiente paso",
      nextTitle: "Abre tu exportación aquí mismo",
      nextText:
        "Suelta aquí el archivo .zip o .txt. Se lee en tu navegador, no se sube a ningún sitio. Luego elige qué quieres ver.",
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
      heroSubtitle:
        "Tu chat tal como se ve en tu móvil, en un PDF para imprimir, guardar o enviar. Elige iPhone o Android, claro u oscuro, o un estilo que ahorra tinta. Creado en tu navegador, sin subir nada.",
      heroCta: "Crear mi PDF",
      heroNote:
        "Vista previa gratis · PDF completo por {price}, pago único · Sin cuenta",
      exampleAlt:
        "Páginas de un PDF creado a partir de un chat de WhatsApp de ejemplo",
      uploadTitle: "Suelta tu exportación y obtén el PDF",
      uploadText:
        "Abre una exportación de WhatsApp, Signal, Telegram, Facebook Messenger o Instagram. El PDF se crea en tu navegador.",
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
      cover: {
        eyebrow: "Chat de WhatsApp",
        messages: "mensajes",
        days: "días",
        people: "personas",
        badge: "Vista previa gratuita · primeros {count} mensajes",
        footer:
          "Creado en tu navegador con WhatsAnalyze. Tu chat nunca se subió.",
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
          "En WhatsAnalyze todo funciona en tu navegador. Tus chats nunca se suben.",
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
      privacyTitle: "Privado desde el diseño",
      privacyText:
        "Tu chat se lee en tu navegador. Para la IA, los nombres, teléfonos, correos y enlaces se sustituyen antes de enviar nada. No guardamos tu chat y el proveedor de IA no lo usa para entrenar.",
      compareTitle: "Vista previa gratuita o Pro",
      compareFree: "Vista previa",
      comparePro: "Pro",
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
      verifySuccess: "¡Suscripción verificada correctamente!",
      errorMissingFields: "Introduce el correo y el ID de suscripción.",
      errorVerifyFailed: "No se ha podido verificar la suscripción.",
      errorUnexpected: "Se ha producido un error inesperado.",
      errorCheckout: "No se ha podido iniciar el pago. Inténtalo de nuevo.",
      errorPortalMissing: "Falta el correo o el ID de suscripción.",
      errorPortalFailed: "No se ha podido abrir el portal de clientes.",
    },
    courtEvidence: {
      mediaNotLoaded:
        "Tus archivos multimedia no están cargados: el chat se restauró de esta sesión del navegador, que solo guarda los mensajes. Vuelve a soltar la exportación .zip para que el índice de anexos los incluya y calcule su hash.",
      seoTitle:
        "Chat de WhatsApp como prueba en juicio – PDF limpio – WhatsAnalyze",
      seoDescription:
        "Convierte un chat de WhatsApp en un PDF limpio y cronológico con cada mensaje y su marca de tiempo. 100 % en tu navegador, sin subir nada.",
      heroEyebrow: "Exportación lista para el juzgado",
      heroTitle:
        '<span class="landing-hero__title-line">Tu chat.</span><span class="landing-hero__title-line">Negro sobre blanco.</span>',
      heroSubtitle:
        "Convierte tu exportación de WhatsApp en un PDF limpio y cronológico: cada mensaje, cada remitente, cada marca de tiempo. Creado íntegramente en tu dispositivo.",
      heroCta: "Crear tu PDF",
      heroNote: "Vista previa gratis · Sin cuenta · Sin subida a servidores",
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
        "Cada entrada está numerada, atribuida y fechada al segundo.",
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
      seoTitle: "¿Es seguro What Brandon Thinks? Precio, códigos y alternativa",
      seoDescription:
        "¿Es seguro What Brandon Thinks, cuánto cuesta, hay versión gratis o código? Respuestas de sus propias páginas, junto al análisis con IA gratis de WhatsAnalyze.",
      heroTitle:
        "Brandon lee tu chat en sus servidores. Nosotros lo leemos en tu móvil, gratis.",
      heroSubtitle:
        "Obtén una lectura de tu chat de WhatsApp con IA (el ambiente, el papel de cada persona, quién pone más esfuerzo, vuestros temas recurrentes) sin pagar por informe y sin subir tu chat al servidor de nadie.",
      heroCta: "Probar el análisis con IA gratis",
      heroNote:
        "IA gratis en tu dispositivo · Sin cuenta · Tu chat nunca sale de tu dispositivo",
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
        "Sí: nombres, números, correos y enlaces se sustituyen en tu dispositivo",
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
      safeThem6:
        "Lo gestiona L4Forge SAS en Francia, así que se aplica el RGPD.",
      safeUsTitle: "WhatsAnalyze",
      safeUs1:
        "Tu chat se lee en tu navegador. Las estadísticas y la IA en tu dispositivo no envían nada a ningún sitio.",
      safeUs2:
        "Para la IA en la nube, tu navegador convierte antes los nombres en «Person A» y «Person B» y elimina teléfonos, correos, enlaces e IBAN. Ves exactamente qué se envía antes de empezar.",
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
        "Si eliges la IA en la nube, los nombres pasan a ser «Persona A» y «Persona B» y antes se eliminan teléfonos, correos y enlaces. Los nombres solo se restauran en tu dispositivo.",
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
        "Para solicitudes de visado y entrevistas de inmigración: convierte tu historial de chat en una prueba clara de una relación genuina y continua.",
      heroCta: "Crear tu PDF",
      heroNote: "Vista previa gratis · Sin cuenta · Sin subida a servidores",
      uploadTitle: "Suelta tu exportación. Descarga tu prueba.",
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
      faqCostQ: "¿Cuánto cuesta?",
      faqCostA:
        "Analizar tu chat y ver la vista previa del PDF es gratis. Descargar el documento completo es una compra única de {price}: sin suscripción y sin cuenta.",
      ctaTitle: "Demuestra que es real.",
      ctaButton: "Analiza tu chat ahora",
      ctaNote: "Vista previa gratis · 100 % privado",
      disclaimer:
        "WhatsAnalyze no es un asesor de inmigración ni un despacho de abogados. Los requisitos varían según el país y el caso: confírmalos siempre con tu abogado o la autoridad correspondiente.",
    },
    wrappedAiTeaser: {
      text: "Elige una pregunta y sube la misma exportación del chat en la página siguiente.",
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
        mostUsedEmojis:
          "😂 Emojis Más Usados: Descubre cuáles emojis usas más.",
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
    known: "Conocido por:",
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
    analyzeInSeconds: "Analiza tu chat de WhatsApp en segundos",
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
    pdfStyleCourtHint:
      "Transcripción sobria en blanco y negro con hash de integridad, índice de anexos y espacio para la firma: para juzgados y autoridades.",
    pdfStyleCourtFeature1:
      "Líneas numeradas con marcas de tiempo exactas (AAAA-MM-DD HH:mm:ss)",
    pdfStyleCourtFeature2:
      "Huella SHA-256 de tu archivo de exportación en la portada",
    pdfStyleCourtFeature3:
      "Índice de anexos con el hash de cada archivo adjunto",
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
      "Sí. Las estadísticas se calculan en tu navegador, y tu chat se guarda solo en este dispositivo para que puedas volver a él. Nunca se guarda en nuestros servidores. Solo dos cosas salen de tu dispositivo, y solo si tú lo eliges: la IA en la nube recibe un extracto anonimizado (nombres sustituidos y sin teléfonos, correos ni enlaces), y un enlace para compartir guarda una copia cifrada de los resultados, nunca el chat. Puedes olvidar los chats guardados cuando quieras e inspeccionar el código abierto en GitHub.",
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
    howToTransferSignal:
      "Cómo transferir chats de grupo de WhatsApp a Signal\n",
    howToTransferSignalLong:
      "Crea un grupo en Signal con tus contactos de WhatsApp, ahora haz clic en el\n          grupo o en los tres puntos en la parte superior derecha. En la vista Configuración, toque\n          en el enlace del grupo copie el enlace. Finalmente ve a WhatsApp y pega el enlace.\n          en el cuadro de chat del grupo que desea migrar.",
    howToTransferTelegram: "Cómo transferir WhatsApp a Telegram",
    howToTransferTelegramLong:
      "Abra el chat que desea transferir en WhatsApp y toque los tres puntos en la esquina superior derecha. Seleccione Exportar chat y en el menú Compartir seleccione Telegram. Puede elegir exportar con o sin medios. Puede repetir este paso para todos los chats que te gustaría transferir.",
    howToTransferToIphone: "Cómo transferir WhatsApp de Android a Iphone",
    howToTransferToIphoneLong:
      "Actualmente no existe una manera fácil de transferir sus chats entre los sistemas operativos, la más fácil es archivar los chats que le gustaría conservar como PDF y comenzar de nuevo.",
    fileWrong:
      "<strong>¡Formato de archivo incorrecto!</strong> <br />\n          Please upload the <strong>.txt</strong> or<strong>.zip</strong> file\n          you get when exporting your chat!",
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
      "El aviso legal y la política de privacidad que siguen son los originales alemanes jurídicamente vinculantes, tal y como exige la ley alemana. Las condiciones de uso están en inglés.",
    consent: {
      title: "Cookies de análisis",
      text: "¿Podemos usar Google Analytics para ver cómo se usa la web? Instala cookies y envía datos de uso a Google, también en EE. UU. Nunca el contenido de tus chats. Puedes cambiarlo en «Configuración de cookies», al pie de la página.",
      policyLink: "Política de privacidad",
      accept: "Aceptar",
      reject: "Rechazar",
      settings: "Configuración de cookies",
      currentGranted: "Ahora: aceptadas.",
      currentDenied: "Ahora: rechazadas.",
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
      "¡Mira cómo es nuestro chat! Analiza el tuyo también: nunca sale de tu teléfono.",
    sharedHighlightsLoading: "Abriendo el análisis compartido…",
    sharedHighlightsMissing: "Este análisis no está disponible",
    sharedHighlightsErrorText:
      "Puede que el enlace esté incompleto o que el análisis se haya eliminado.",
    sharedHighlightsCtaTitle: "¿Tienes curiosidad por tu propio chat?",
    sharedHighlightsCtaText:
      "Analízalo en tu navegador. Tus mensajes nunca se suben.",
    sharedHighlightsCtaButton: "Analizar mi chat",
    socialCardOverviewKicker: "Nuestro chat",
    socialCardOverviewTitle: "Toda la historia en números",
    socialCardMessages: "Mensajes",
    socialCardDays: "Días",
    socialCardPeople: "Personas",
    socialCardPerDay: "Al día",
    socialCardDuelKicker: "El duelo",
    socialCardDuelTitle: "¿Quién habla más?",
    socialCardVoiceNotes: "Notas de voz",
    socialCardClockKicker: "A todas horas",
    socialCardClockTitle: "Búho nocturno vs. madrugador",
    socialCardNightOwl: "Búho nocturno",
    socialCardEarlyBird: "Madrugador",
    socialCardEmojiKicker: "Podio de emojis",
    socialCardEmojiTitle: "Emojis más usados",
    socialCardWordsKicker: "Palabras propias",
    socialCardWordsTitle: "Palabras que solo usan ellos",
    lookingFor: "Buscando",
    pdfDownload: "Descarga de PDF",
    loadingMedia:
      "Cargando tus <span>imágenes</span>, <span>videos</span> y <span>documentos</span>",
    downloadFreePreviewPDF: "Descargar <b>vista previa gratuita</b> del PDF",
    downloadFullChatPDF: "Descargar <b>PDF completo</b> del chat",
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
    freeTierDescription:
      "Resultados limitados y descarga de vista previa única.",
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
        "Explora herramientas individuales, rápidas y 100 % privadas para chats de WhatsApp. Desde inactividad y conteo de mensajes hasta latencias de respuesta en tu navegador.",
      ogTitle: "Herramientas y utilidades para WhatsApp – WhatsAnalyze",
      ogDescription:
        "Herramientas específicas para WhatsApp. Revisa quién envió el último mensaje, cuenta mensajes y analiza pausas sin subir datos.",
      heroEyebrow: "Herramientas y utilidades para WhatsApp",
      heroTitle: "Herramientas específicas para tus chats de WhatsApp",
      heroSubtitle:
        "Utilidades rápidas y enfocadas que se ejecutan en tu navegador. Responde preguntas específicas sobre tus conversaciones sin subir datos a servidores y con total privacidad.",
      heroCta: "Abrir rastreador de inactividad",
      heroNote:
        "100 % en el navegador · Sin subida a servidores · Gratis y de código abierto",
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
      openTool: "Abrir herramienta",
      comingSoon: "Próximamente",
      sectionPillarsEyebrow: "Privacidad por diseño",
      sectionPillarsTitle: "Por qué importan las herramientas 100 % locales",
      sectionPillarsText:
        "Tus conversaciones personales son privadas. Por eso nunca transferimos tus datos fuera de tu dispositivo.",
      pillar1Title: "100 % privacidad en el navegador",
      pillar1Text:
        "Ningún texto, marca de tiempo o archivo multimedia se envía jamás a un servidor. Todo se procesa localmente.",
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
    },
    homeLanding: {
      // The hero title; {messenger} is heroMessenger, a line of its own
      // that names each supported app in turn
      // (components/landing/MessengerWord.vue).
      heroTitle: "Analiza tu {messenger} en segundos",
      heroMessenger: "chat de {messenger}",
      worksWith: "Funciona con",
      howToExport: "Cómo exportar un chat de {messenger}",
      wrappedButton: "Ver tu historia",
      wrappedNav: "Wrapped — Tu chat como historia",
      heroEyebrow: "Analizador de chats de WhatsApp",
      heroSubtitle:
        "Sube tu chat exportado y descubre quién habla más, cuándo escribís y de qué. Todo se lee en tu navegador: no se sube nada.",
      resultsEyebrow: "Tu chat",
      resultsTitle: "Tu análisis",
      sampleResultsTitle: "Análisis del chat de ejemplo",
      sampleOwnChat: "Probar con tu chat",
      previewEyebrow: "Esto es lo que obtienes",
      previewTitle: "Gráficos que cuentan la historia de tu chat",
      previewText:
        "Mensajes por hora, reparto de la conversación, nubes de palabras y datos curiosos. Es un chat real, analizado igual que lo será el tuyo.",
      wrappedEyebrow: "Nuevo este año",
      pdfEyebrow: "Exportar a PDF",
      pdfText:
        "Convierte toda la conversación en un documento limpio y listo para imprimir: las estadísticas delante y cada mensaje detrás.",
      pressTitle: "Con la confianza de la prensa y de quienes nos leen",
      faqEyebrow: "Conviene saberlo",
      aboutEyebrow: "Quiénes somos",
      ctaTitle: "¿Listo para ver tu propio chat?",
    },
    metaJsonRequired:
      "Selecciona JSON al solicitar la exportación en Facebook, Messenger o Instagram y abre el archivo JSON o ZIP.",
    telegramJsonRequired:
      "Elige el formato JSON en Telegram Desktop y sube result.json o la carpeta de exportación comprimida.",
    toolDropzone: {
      localEngine: "MOTOR LOCAL EN NAVEGADOR",
      zeroCloud: "SIN TRANSMISIÓN A LA NUBE",
      private: "100 % PRIVADO",
      aiCloud: "IA EN LA NUBE: SOLO ANONIMIZADO",
      aiTraining: "NO SE USA PARA ENTRENAR",
      dropTitle: "Arrastra aquí tu exportación de WhatsApp",
      dropSubtitle:
        "Exportaciones de WhatsApp, Signal, Telegram, Facebook Messenger e Instagram",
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
    },
    chatChooser: {
      title: "¿Qué chat?",
      intro:
        "Esta exportación contiene varios chats. Elige el que quieres abrir: se queda en este dispositivo.",
      messages: "{count} mensajes",
    },
    library: {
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
      headerButton: "Tus chats en este dispositivo",
      panelTitle: "Guardado en este dispositivo",
      panelIntro:
        "Tus chats se guardan en este navegador para que puedas volver a ellos sin subirlos de nuevo. Nunca salen de este dispositivo y nunca se guardan en nuestros servidores.",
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
      backupInvalid:
        "Este archivo no es una copia de seguridad de WhatsAnalyze.",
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
    askAiCard: {
      title: "Pregúntale a la IA sobre este chat",
      text: "Más allá de los números: deja que la IA lea este chat y responda tu pregunta. Primero se anonimiza en tu dispositivo, sin volver a subirlo.",
    },
    // The lens card on the analyzer results (components/charts/ResultsLenses.vue)
    resultsLenses: {
      title: "Míralo más de cerca",
      text: "Respondido a partir de la hora de cada mensaje, contado en tu dispositivo.",
    },
    toolsAi: {
      // A reading sent to the other person in the chat (AiSendReading.vue, AiSentReading.vue)
      sendTitle: "Envía este análisis a {name}",
      sendTitleAnyone: "Envía este análisis a la otra persona",
      sendText:
        "Trata de cómo habláis los dos, no de una sola parte, así que puedes compartirlo. La otra persona ve exactamente este análisis y después puede obtener el suyo.",
      sendWho: "¿Quién de ellos eres tú?",
      sendButton: "Enviar a {name}",
      sendButtonAnyone: "Enviar este análisis",
      sendPreparing: "Creando el enlace privado…",
      sendPreviewMessage: "Tu mensaje de WhatsApp para {name}",
      sendPreviewPage: "Lo que verá {name} al abrir el enlace",
      sendWhatsApp: "Enviar por WhatsApp",
      sendBack: "Volver",
      sendDone:
        "Se está abriendo WhatsApp: elige allí tu chat con {name} y envíalo.",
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
      cloudAllowance:
        "Te quedan {remaining} de {limit} análisis en la nube hoy",
      cloudAllowanceOut:
        "Has usado los análisis en la nube de hoy: mañana tendrás nuevos.",
      faq6Q: "¿Debo quitar algo antes de usar la IA en la nube?",
      faq6A:
        "Los nombres, teléfonos, correos, enlaces y números de cuenta (IBAN) se sustituyen automáticamente antes de enviar nada. Pero las contraseñas, PIN y otros datos secretos escritos en un chat no se pueden detectar de forma fiable. Si tu chat contiene alguno, usa la IA en tu dispositivo, o abre antes «Ver exactamente lo que recibiría la IA en la nube» y revísalo.",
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
      askNeedsMe:
        "Elige primero quién eres, para que la IA sepa quién pregunta.",
      askAboutBoth:
        "Este análisis habla de los dos por vuestro nombre, para que después puedas enviárselo a {name}.",
      askBackgroundLabel: "¿Qué debería saber la IA?",
      askBackgroundPlaceholder:
        "p. ej. Lo dejamos en julio, pero seguimos hablando cada día.",
      askBackgroundNote:
        "Lo que el chat no muestra, como vuestra relación o lo que pasó fuera del chat. Los nombres, números y enlaces se eliminan, igual que en el chat.",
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
        "Sube tu chat exportado y deja que la IA describa vuestra conversación: el ambiente, el papel y el estilo de cada persona, cómo os relacionáis, vuestros temas recurrentes y mejores momentos.",
      heroNote:
        "Anonimizado en tu dispositivo antes de que lo vea una IA · Vista previa gratis, sin cuenta · O todo en tu dispositivo",
      chooseEyebrow: "Paso 2 · Tu informe de IA",
      chooseTitle: "Deja que la IA lea tu chat",
      chooseText:
        "Tu navegador anonimiza el chat antes de enviar nada. La IA en la nube funciona en cualquier móvil y da las respuestas más profundas. ¿Prefieres que nada salga de tu dispositivo? Usa el modo privado de abajo.",
      privateTitle: "Modo privado",
      privateDownload: "Funciona en este dispositivo, unos {gb} GB de descarga",
      privateDownloaded: "Funciona en este dispositivo, ya descargado",
      privateUnavailable: "Funciona en este dispositivo, no disponible aquí",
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
      lockedTitle: "El informe completo tiene más",
      lockedButton: "Desbloquear el informe completo",
      cloudConsent:
        "Los nombres, teléfonos, correos y enlaces se sustituyen antes del envío. No guardamos tu chat y el proveedor no lo usa para entrenar.",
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
        "La IA puede malinterpretar el contexto y la ironía. Tómalo como una perspectiva divertida, no como un veredicto.",
      tryCloud: "Comparar con la IA en la nube",
      coachTitle: "Pregúntale a tu chat",
      coachText:
        "Pregunta lo que quieras sobre este chat y mira los mensajes en los que se basa cada respuesta. O pega un mensaje que vas a enviar y recibe una versión más tranquila y clara.",
      coachSuggestions: "Prueba a preguntar:",
      coachRead: "Leídos {messages} mensajes de {conversations} conversaciones",
      coachSeeSent: "ver lo que se envió",
      coachSentNote:
        "Tu pregunta y estos fragmentos se enviaron a OpenAI para responderla. Antes, los nombres se cambiaron en tu dispositivo; el cambio puede no detectar apodos o nombres escritos de otra forma.",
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
      sampleOwnChat: "Probar con mi propio chat",
      sampleYoursTitle: "Te toca: ¿qué contaría tu chat?",
      sampleYoursText:
        "Exporta tu chat desde WhatsApp en unos toques y elige el archivo. Tu primer análisis es una vista previa gratuita, lista en unos 20 segundos, y el chat se anonimiza en tu dispositivo antes de que ninguna IA lo vea.",
      sampleYoursButton: "Elegir mi archivo de chat",
      sampleYoursGuide: "¿Aún no lo has exportado? Así se hace",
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
        "Antes de que ninguna IA vea tu chat, los nombres pasan a ser «Person A», «Person B», y se eliminan teléfonos, correos y enlaces. Los nombres reales solo vuelven a aparecer en tu pantalla.",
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
      faq1Q: "¿Existe un analizador de chats de WhatsApp con IA gratis?",
      faq1A:
        "Sí. La IA en la nube te da una vista previa gratis sin cuenta: el resumen, la respuesta a tu pregunta y un primer vistazo a cada sección. El informe completo en la nube forma parte de la suscripción de WhatsAnalyze. El modo en tu dispositivo es totalmente gratis y no necesita cuenta: un pequeño modelo de IA se descarga una vez en tu navegador y analiza el chat localmente, en los dispositivos que pueden ejecutarlo.",
      faq2Q: "¿Se sube mi chat cuando uso la IA?",
      faq2A:
        "Con la IA en tu dispositivo no se sube nada. Con la IA en la nube solo se envían fragmentos anonimizados: tu navegador sustituye antes los nombres por marcadores y elimina teléfonos, correos y enlaces, y puedes ver exactamente qué se envía antes de empezar. No lo guardamos y nuestro proveedor de IA no lo usa para entrenar.",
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
        "Puedes pegar o subir un chat exportado a ChatGPT u otro chatbot, pero entonces lo recibe tal cual: con nombres reales, números de teléfono y todo lo demás. WhatsAnalyze está hecho justo para esto. Tu navegador sustituye nombres, teléfonos, correos y enlaces antes de que ninguna IA vea el chat, la IA en la nube lee hasta unos 10.000 mensajes de una vez y la respuesta llega como un informe sobre el ambiente, el papel de cada persona, cómo os relacionáis y lo que se repite. O hazlo todo en tu dispositivo con la IA local.",
      faq8Q: "¿Cómo funciona el análisis de chats con IA?",
      faq8A:
        "Exporta el chat en WhatsApp («Sin archivos» basta) y arrastra aquí el archivo .zip o .txt. Tu navegador lo lee y lo anonimiza. Elige una pregunta, por ejemplo si le gustas o quién se esfuerza más, y dónde se ejecuta la IA: anonimizada en la nube, lista en unos 30 segundos, o en tu propio dispositivo. Después la IA lee el chat y escribe un informe: un resumen, el ambiente, el papel de cada persona, cómo os relacionáis, vuestros temas recurrentes y la respuesta a tu pregunta.",
      ctaTitle: "¿Listo para ver tu chat con los ojos de la IA?",
      ctaButton: "Sube tu chat",
      ctaNote: "Privado por diseño · Tú eliges dónde se ejecuta la IA",
    },
    toolsInactivity: {
      breadcrumbHome: "WhatsAnalyze",
      breadcrumbTools: "Herramientas",
      breadcrumbCurrent: "Rastreador de inactividad",
      seoTitle:
        "¿Quién escribió al final? Rastreador de inactividad de WhatsApp – WhatsAnalyze",
      seoDescription:
        "Comprobador gratuito de inactividad de WhatsApp. Descubre quién envió el último mensaje, calcula el tiempo de silencio y analiza tiempos de respuesta 100 % privado.",
      ogTitle:
        "¿Quién escribió al final? Rastreador de inactividad de WhatsApp",
      ogDescription:
        "Comprueba quién envió el último mensaje de WhatsApp y cuánto tiempo lleva inactiva la conversación sin subir datos.",
      heroEyebrow: "Herramienta gratuita para WhatsApp",
      heroTitle: "¿Quién escribió al final? Rastreador de inactividad",
      heroSubtitle:
        "Descubre quién envió el último mensaje, calcula el tiempo transcurrido, mide respuestas y analiza pausas.",
      heroNote:
        "100 % en el navegador · Sin subida a servidores · Gratis y de código abierto",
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
      methodologyTitle:
        "Cómo se miden la inactividad y los turnos de respuesta",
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
    situationSameFight: {
      navLabel: "¿Siempre la misma discusión?",
      seoTitle:
        "¿Siempre discutimos por lo mismo? Entiende tu chat de WhatsApp",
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
        "Gratis en tu dispositivo · Sin cuenta · La IA en la nube solo ve extractos anonimizados",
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
        "Si eliges la IA en la nube, incluida la vista previa gratis, solo se envían extractos anonimizados: nombres sustituidos y teléfonos, correos, enlaces e IBAN eliminados. El proveedor de IA no entrena con ellos.",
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
        "No para las estadísticas ni para la IA en tu dispositivo: funcionan en tu navegador y nada de lo que leen sale de tu dispositivo. Por defecto, el chat se guarda en este navegador para que puedas volver a él; puedes elegir no guardarlo u olvidarlo cuando quieras. Si eliges la IA en la nube, solo se envían extractos anonimizados (nombres sustituidos; teléfonos, correos, enlaces e IBAN eliminados), y nuestro proveedor de IA no entrena con ellos. Antes de empezar puedes ver exactamente qué se enviaría.",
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
      seoTitle: "Contador de mensajes y líneas de WhatsApp – WhatsAnalyze",
      seoDescription:
        "Cuenta mensajes, líneas y caracteres de tu chat de WhatsApp. Descubre quién escribe más y el día más activo 100 % privado en tu navegador.",
      ogTitle: "Contador de mensajes y líneas de WhatsApp – WhatsAnalyze",
      ogDescription:
        "Contador rápido y privado para WhatsApp. Descubre quién envía más mensajes y tus récords de conversación.",
      heroEyebrow: "Herramienta gratuita para WhatsApp",
      heroTitle: "Contador de mensajes y líneas de WhatsApp",
      heroSubtitle:
        "Descubre el volumen total de mensajes, líneas de texto, caracteres y qué participante escribe más en tus conversaciones.",
      heroNote:
        "100 % en el navegador · Sin subida a servidores · Gratis y de código abierto",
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
      heroSubtitle:
        "Si sientes que todas las conversaciones empiezan por ti, tu chat puede mostrar cómo es de verdad: quién empieza y lo rápido que responde cada uno. Lado a lado, contado en tu dispositivo.",
      heroNote: "Gratis · Sin cuenta · Los números no salen de tu dispositivo",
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
      showText:
        "Todo se cuenta a partir de tu chat exportado, en tu navegador.",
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
        "Con la IA en tu dispositivo, tu chat nunca sale de él. La vista previa gratuita en la nube solo envía fragmentos anonimizados (nombres sustituidos; teléfonos, correos, enlaces e IBAN eliminados), y el proveedor de IA no entrena con ellos.",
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
        "No para los números: se cuentan en tu navegador. Por defecto, tu chat se guarda solo en este dispositivo, y puedes deshacerlo. Si preguntas a la IA, con la IA en tu dispositivo todo se queda en tu dispositivo, y la vista previa gratuita en la nube solo envía fragmentos anonimizados (nombres sustituidos; teléfonos, correos, enlaces e IBAN eliminados). El proveedor de IA no entrena con ellos.",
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
        "Analiza el recuento total de palabras, vocabulario único, los mensajes más largos y las palabras que definen tus conversaciones.",
      heroNote:
        "100 % en el navegador · Sin subida a servidores · Gratis y de código abierto",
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
      heroNote:
        "Gratis · Sin cuenta · Los números se calculan en tu dispositivo",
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
        "Solo se envían fragmentos anonimizados: los nombres se sustituyen y se eliminan teléfonos, correos, enlaces y números de cuenta (IBAN). El proveedor de IA no entrena con ellos.",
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
      faq3Q:
        "¿Puedo ver si las respuestas se han vuelto más lentas últimamente?",
      faq3A:
        "Esta página muestra las medias de todo el chat y cuándo fueron los silencios más largos. Para ver cómo cambió el número de mensajes con el tiempo, abre el análisis completo: su cronología muestra tus mensajes día a día, del primero al último.",
      faq4Q: "¿Se sube mi chat a algún sitio?",
      faq4A:
        "No. Los números de esta página se calculan en tu navegador, en tu dispositivo. El chat se guarda en este dispositivo para que puedas volver a abrirlo, y puedes decidir no guardarlo u olvidarlo cuando quieras. Solo si eliges la IA en la nube, incluida su vista previa gratuita, se envían fragmentos anonimizados: nombres sustituidos y teléfonos, correos, enlaces y números de cuenta (IBAN) eliminados. El proveedor de IA no entrena con ellos.",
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
        "Descubre en qué momentos del día se intensifica vuestra conversación y compara actividad diurna y nocturna de un vistazo.",
      heroNote:
        "100 % en el navegador · Sin subida a servidores · Gratis y de código abierto",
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
      navLabel: "¿Qué le respondo?",
      seoTitle:
        "¿Qué le respondo? Ayuda con tu respuesta de WhatsApp – WhatsAnalyze",
      seoDescription:
        "¿No sabes qué responder a ese mensaje? Una IA que ha leído tu chat de WhatsApp convierte tu borrador en una respuesta más tranquila y clara, con tu propia voz. Gratis en dispositivos compatibles.",
      ogTitle: "¿Qué le respondo? Ayuda con tu respuesta de WhatsApp",
      ogDescription:
        "Sube tu chat de WhatsApp y recibe ayuda con la respuesta: una versión más tranquila y clara de lo que quieres decir, de una IA que ha leído tu chat.",
      heroEyebrow: "Ayuda para responder",
      heroTitle: "¿Qué le respondo?",
      heroSubtitle:
        "Tienes el mensaje delante y no sabes cómo contestar. Sube tu chat y una IA que lo ha leído te ayuda a encontrar las palabras: escribe lo que quieres decir y recibe una versión más tranquila y clara, con tu voz y una nota sobre el porqué.",
      heroNote:
        "Gratis en tu dispositivo, si tu navegador puede ejecutarlo · Algunas respuestas gratis en la nube al día · Más con Pro",
      continueButton: "Pedir ayuda para responder con este chat",
      offerChat: "Ayuda para responder a {name}",
      offerGroup: "Ayuda para responder en {name}",
      exampleEyebrow: "Un ejemplo",
      exampleTitle: "Así es la ayuda",
      exampleText:
        "Tom vuelve a escribir tras una semana en silencio. El primer borrador de Mia dice cómo se siente, con una pulla. El coach conserva el sentimiento y quita la pulla.",
      exampleBadge: "Ejemplo · Mia y Tom son ficticios",
      exampleIncoming:
        "Perdona que haya estado tan callado esta semana, el trabajo me ha desbordado. ¿Seguimos con lo del sábado?",
      exampleDraft: "Vaya, sigues vivo. Vale, lo que sea.",
      exampleReply:
        "¡Qué bien saber de ti! La verdad es que te he echado de menos esta semana. El sábado me va bien, ¿en el sitio de siempre?",
      exampleWhy:
        "Por qué: tu borrador dice que te sentiste de lado, y eso vale la pena decirlo. En vuestro chat, Tom se abre cuando dices cómo te sientes, mientras que tras el sarcasmo solía venir un día de silencio. Así mantienes tu mensaje y le das algo a lo que responder.",
      showEyebrow: "Lo que tu chat puede mostrar",
      showTitle: "Ayuda que conoce vuestra forma de hablar",
      showText:
        "El coach de IA trabaja con tu chat, no con una plantilla: fragmentos anonimizados y la lectura de IA bajo la que se abre.",
      show1Title: "Cómo escribís",
      show1Text:
        "La lectura describe el tono de vuestro chat y cómo escribe cada uno, para que una sugerencia suene a vuestro chat.",
      show2Title: "Tu borrador, más tranquilo y claro",
      show2Text:
        "Escribe lo que quieres decir. El coach mantiene lo que quieres transmitir y te lo devuelve más tranquilo y claro, con tu voz.",
      show3Title: "Una nota sobre el porqué",
      show3Text:
        "Cada sugerencia trae una nota breve sobre qué cambió y por qué, señalando cómo suele ir vuestro chat.",
      show4Title: "Preguntas sobre el mensaje",
      show4Text:
        "¿No sabes qué quiere decir un mensaje? Pregunta. El coach señala momentos de tu chat y está hecho para decírtelo cuando el chat no da la respuesta.",
      stepsEyebrow: "Cómo llegar",
      stepsTitle: "De tu chat a una respuesta",
      step1Title: "Sube tu chat",
      step1Text:
        "Exporta el chat desde WhatsApp sin archivos multimedia, cuando ya haya llegado el mensaje que quieres responder, y arrástralo arriba. Se lee en tu navegador.",
      step2Title: "Obtén una lectura",
      step2Text:
        "El coach aparece debajo de un análisis con IA de vuestro chat. Úsalo gratis en tu dispositivo, si tu navegador puede, o en la nube: la vista previa gratis incluye algunas respuestas gratis del coach al día, y con Pro tienes más.",
      step3Title: "Pregunta o escribe tu borrador",
      step3Text:
        "Bajo la lectura, elige «{reply}», escribe lo que te gustaría decir y recibe una versión más tranquila y clara. O elige «{ask}» para hablar antes del mensaje.",
      plansTitle: "Qué es gratis y qué necesita Pro",
      plan1Title: "En tu dispositivo: gratis",
      plan1Text:
        "La lectura y el coach funcionan en tu navegador tras una descarga única del modelo, y nada sale de tu dispositivo. Necesita WebGPU: un ordenador reciente, la mayoría de los Android recientes con Chrome o un iPhone con iOS 26 o posterior. El modelo es pequeño, así que sus respuestas son más sencillas.",
      plan2Title: "Vista previa gratis en la nube",
      plan2Text:
        "Una muestra del análisis de una IA más potente, hecha con fragmentos anonimizados, más algunas respuestas gratis del coach al día.",
      plan3Title: "Pro: {price} al mes",
      plan3Text:
        "La lectura completa y el coach en la nube, en cualquier móvil. Cada mensaje al coach usa uno de los análisis en la nube del día.",
      ownWordsEyebrow: "Tus palabras",
      ownWordsTitle: "Envíalo con tus propias palabras",
      ownWordsText:
        "Una sugerencia es un punto de partida, no un guion. La gente nota cuando un mensaje no suena a quien lo envía, y una respuesta que parece escrita por una máquina puede sentar distinto. Quédate con lo que te sirva, cambia lo que no, y envíalo como tú lo dirías.",
      limitsEyebrow: "Límites honestos",
      limitsTitle: "Lo que no puede hacer",
      limit1Title: "Patrones, no veredictos",
      limit1Text:
        "El coach puede decir cómo suele ir vuestro chat. No puede saber qué siente la otra persona ni qué hará después.",
      limit2Title: "Solo lo que está escrito",
      limit2Text:
        "La IA lee fragmentos de todo el chat, siempre con los mensajes más recientes. No lee notas de voz, fotos ni stickers, y el modelo del dispositivo lee menos que el de la nube.",
      limit3Title: "Un chat corto dice poco",
      limit3Text:
        "Con pocos mensajes hay poco en qué apoyarse, y las sugerencias se acercan a consejos generales.",
      limit4Title: "La IA se equivoca",
      limit4Text:
        "Puede pasar por alto la ironía, las bromas internas o cualquier cosa que pasara fuera del chat. Tu situación la conoces tú mejor que nadie.",
      privacyEyebrow: "Privado por defecto",
      privacyTitle: "Tu chat sigue siendo tuyo",
      privacyText:
        "Un chat exportado también contiene los mensajes de la otra persona, así que se trata con cuidado.",
      privacy1Title: "Guardado solo en este dispositivo",
      privacy1Text:
        "Tu chat se guarda en este navegador para que puedas volver, nunca en nuestros servidores. ¿No quieres? Elige «{dontKeep}» bajo la zona de subida.",
      privacy2Title: "La IA del dispositivo se queda en el dispositivo",
      privacy2Text:
        "Con la IA gratuita en tu dispositivo, tu chat, su lectura y lo que escribes al coach nunca salen de tu dispositivo.",
      privacy3Title: "Anonimizado para la nube",
      privacy3Text:
        "La IA en la nube solo recibe fragmentos anonimizados y lo que escribes al coach: se sustituyen los nombres del chat y se eliminan teléfonos, correos, enlaces e IBAN. El proveedor de IA no entrena con ellos.",
      supportEyebrow: "Cuando es serio",
      supportTitle: "Algunos mensajes necesitan más que una buena respuesta",
      supportText:
        "Si tu chat o tu pregunta apuntan a maltrato, amenazas o autolesiones, el coach no escribe una respuesta: muestra recursos de ayuda. No lo detecta todo, así que si no te sientes a salvo, busca ayuda ahora.",
      supportDevice:
        "En un dispositivo compartido, elige «{dontKeep}» bajo la zona de subida para que el chat no se guarde en este navegador. Un chat guardado se puede olvidar en cualquier momento desde «{saved}».",
      faqTitle: "Preguntas sobre la ayuda para responder",
      faq1Q: "¿Puede una IA decirme qué responder?",
      faq1A:
        "Puede ayudarte a llegar. Escribe una versión aproximada de lo que quieres decir y el coach te la devuelve más tranquila y clara, con tu voz y el tono habitual de vuestro chat, y una nota breve sobre qué cambió. O pregúntale primero por el mensaje. La respuesta sigue siendo tuya: cambia lo que no suene a ti antes de enviarla.",
      faq2Q: "¿Es gratis?",
      faq2A:
        "Sí. En tu dispositivo, el análisis y el coach funcionan gratis en el navegador, si admite WebGPU. En la nube, la vista previa gratis muestra parte del análisis e incluye algunas respuestas gratis del coach al día, en cualquier móvil. Con Pro ({price} al mes) tienes el análisis completo y más respuestas del coach cada día.",
      faq3Q: "¿Ve la IA el mensaje que me acaba de llegar?",
      faq3A:
        "Solo si está en tu exportación, así que exporta el chat después de que llegue el mensaje. La IA lee fragmentos de todo el chat e incluye siempre los mensajes más recientes. Si guardaste el chat antes de que llegara, expórtalo de nuevo. También puedes pegar el mensaje en tu pregunta.",
      faq4Q: "¿Se sube mi chat?",
      faq4A:
        "Tu chat se lee en tu navegador y se guarda solo en este dispositivo, y puedes deshacerlo. Con la IA del dispositivo, nada sale de él. Con la IA en la nube, solo se envían fragmentos anonimizados y lo que escribes al coach: se sustituyen los nombres del chat y se eliminan teléfonos, correos, enlaces e IBAN. El proveedor de IA no entrena con ellos.",
      faq5Q: "¿Recuerda el coach nuestra conversación?",
      faq5A:
        "Si el chat está guardado en este dispositivo, la conversación se guarda junto a la lectura a la que siguió, así que sigue ahí cuando vuelves. Si olvidas el chat, la conversación se va con él.",
      faq6Q: "¿Y si el mensaje trata de algo serio?",
      faq6A:
        "Si tu chat o tu pregunta apuntan a maltrato, amenazas o autolesiones, el coach no escribe una respuesta, sino que muestra recursos de ayuda. Si tú u otra persona estáis en peligro, llama ahora al número de emergencias (112 en Europa).",
      ctaTitle: "Encuentra las palabras y hazlas tuyas",
      ctaButton: "Sube tu chat",
      ctaNote:
        "Se lee en tu navegador · Guardado solo en este dispositivo, si quieres",
      disclaimer:
        "WhatsAnalyze es un proyecto independiente, sin relación con WhatsApp ni Meta. Las sugerencias del coach son para reflexionar, no asesoramiento profesional.",
    },
    pageNameMessages: "Contador de mensajes y líneas de WhatsApp",
    pageNameWords: "Contador de palabras y vocabulario de WhatsApp",
    pageNameHeatmap: "Horas pico y mapa de calor 24h de WhatsApp",
  },
  pt: {
    // The document title is the one piece of every page that was never
    // localised: /de/ and /fr/ shipped English titles into Google's index.
    seo: {
      homeTitle: "WhatsAnalyze - O analisador de conversas do WhatsApp",
      homeDescription:
        "O analisador de WhatsApp mais popular. Descobre as estatísticas das tuas conversas e exporta o teu chat em PDF sem carregar os teus dados.",
      exportGuideTitle:
        "Exportar conversa do WhatsApp: iPhone, Android, Web e PDF",
      exportGuideDescription:
        "Exporte uma conversa do WhatsApp no iPhone, Android, WhatsApp Web, Windows ou Mac: o que faz «Exportar conversa», se alguém é avisado e o que fazer se faltar.",
      pdfGuideTitle: "Exportar conversa do WhatsApp para PDF, com fotos",
      pdfGuideDescription:
        "Transforme uma conversa exportada do WhatsApp em um PDF com todas as mensagens, as fotos e estatísticas. Criado no seu navegador, sem upload. Prévia grátis.",
      signalTitle: "WhatsAnalyze - Como mudar do WhatsApp para o Signal",
      signalDescription:
        "Muda do WhatsApp para o Signal, transfere conversas de grupo e cria cópias de segurança.",
    },
    exportGuidePage: {
      heroCta: "Já exportou? Abra sua conversa",
      checkedNote:
        "Passos conferidos na Central de Ajuda do WhatsApp em {date}",
      phoneTitle: "Passo a passo no iPhone e no Android",
      explainerCta: "Já tem o arquivo? Abra aqui",
      computerLink: "No computador? Passos para WhatsApp Web, Windows e Mac",
      nextEyebrow: "Próximo passo",
      nextTitle: "Abra sua exportação aqui mesmo",
      nextText:
        "Solte aqui o arquivo .zip ou .txt. Ele é lido no seu navegador, não é enviado para lugar nenhum. Depois escolha o que quer ver.",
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
      heroSubtitle:
        "A sua conversa como aparece no telemóvel, num PDF para imprimir, guardar ou enviar. Escolha iPhone ou Android, claro ou escuro, ou um estilo que poupa tinta. Criado no seu navegador, sem envios.",
      heroCta: "Criar meu PDF",
      heroNote:
        "Prévia grátis · PDF completo por {price}, pagamento único · Sem conta",
      exampleAlt:
        "Páginas de um PDF criado a partir de uma conversa de exemplo do WhatsApp",
      uploadTitle: "Solte sua exportação e receba o PDF",
      uploadText:
        "Abra uma exportação do WhatsApp, Signal, Telegram, Facebook Messenger ou Instagram. O PDF é criado no seu navegador.",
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
      cover: {
        eyebrow: "Conversa do WhatsApp",
        messages: "mensagens",
        days: "dias",
        people: "pessoas",
        badge: "Pré-visualização gratuita · primeiras {count} mensagens",
        footer:
          "Criado no seu navegador com o WhatsAnalyze. A sua conversa nunca foi enviada.",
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
          "No WhatsAnalyze tudo corre no seu navegador. As suas conversas nunca são enviadas.",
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
      privacyTitle: "Privado por natureza",
      privacyText:
        "Sua conversa é lida no seu navegador. Para a IA, nomes, telefones, e-mails e links são substituídos antes de qualquer envio. Não guardamos sua conversa, e o provedor de IA não a usa para treinamento.",
      compareTitle: "Prévia gratuita ou Pro",
      compareFree: "Prévia",
      comparePro: "Pro",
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
      verifySuccess: "Assinatura verificada com sucesso!",
      errorMissingFields: "Digite o e-mail e o ID da assinatura.",
      errorVerifyFailed: "Não foi possível verificar a assinatura.",
      errorUnexpected: "Ocorreu um erro inesperado.",
      errorCheckout: "Não foi possível iniciar o pagamento. Tente de novo.",
      errorPortalMissing: "Falta o e-mail ou o ID da assinatura.",
      errorPortalFailed: "Não foi possível abrir o portal do cliente.",
    },
    analyzeYourChat: "Começar",
    wrappedAiTeaser: {
      text: "Escolha uma pergunta e envie a mesma exportação da conversa na página seguinte.",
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
    conhecido: "Conhecido de:",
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
    analyzeInSeconds: "Analise seu bate-papo do WhatsApp em segundos",
    revealInsights:
      "Obtenha informações sobre <strong>seus bate-papos</strong> - Agora com gráficos mais interessantes, <strong>estatísticas gratuitas</strong> e completo<strong> Exportação de PDF</strong>",
    interestedAbout:
      "Interessado em seus próprios dados de bate-papo? Dê um mergulho profundo em seus dados!",
    analyseYourChat: "Comece a usar",
    analyseYourChatTitle:
      "Exemplo de bate-papo - Agora também oferece suporte a bate-papos em grupo",
    analyseYourChatLong:
      "Analise seu bate-papo, revele fatos desconhecidos e surpreenda seus amigos com insights sobre conversas de um ano inteiro",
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
    pdfStyleCourtHint:
      "Transcrição sóbria a preto e branco com hash de integridade, índice de anexos e campo de assinatura: para tribunais e autoridades.",
    pdfStyleCourtFeature1:
      "Linhas numeradas com data e hora exatas (AAAA-MM-DD HH:mm:ss)",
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
      "Sim. As estatísticas são calculadas no seu navegador, e a sua conversa fica guardada apenas neste dispositivo para que possa voltar a ela. Nunca é guardada nos nossos servidores. Só duas coisas saem do seu dispositivo, e só se as escolher: a IA na nuvem recebe um excerto anonimizado (nomes substituídos e sem números de telefone, emails nem links), e um link de partilha guarda uma cópia encriptada dos resultados, nunca a conversa. Pode esquecer as conversas guardadas quando quiser e consultar o código aberto no GitHub.",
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
    howToTransferToIphone:
      "Como transferir o WhatsApp do Android para o Iphone",
    howToTransferToIphoneLong:
      "Atualmente não existe uma maneira fácil de transferir seus chats entre os sistemas operacionais, o mais fácil é arquivar os chats que você deseja manter como PDF e começar novos.",
    fileWrong:
      "<strong>Formato de arquivo errado!</strong> <br />\n Por favor, faça upload do arquivo <strong>.txt</strong> ou<strong>.zip</strong> que\n você obteve ao exportar seu chat!",
    fileDrop: "Solte o arquivo agora!",
    fileDone: "<strong>Concluído!</strong> Veja sua análise abaixo.",
    fileSuccess: "<strong>Arraste</strong> ou <strong>selecione</strong>",
    fileSelect:
      '<strong style="text-decoration: underline">Selecione </strong>',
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
      "O aviso legal e a política de privacidade abaixo são os originais alemães juridicamente vinculativos, conforme exige a lei alemã. Os termos de utilização estão em inglês.",
    consent: {
      title: "Cookies de análise",
      text: "Podemos usar o Google Analytics para ver como o site é usado? Define cookies e envia dados de utilização à Google, também nos EUA. Nunca o conteúdo das conversas. Pode mudar isto em «Definições de cookies», no rodapé.",
      policyLink: "Política de privacidade",
      accept: "Aceitar",
      reject: "Rejeitar",
      settings: "Definições de cookies",
      currentGranted: "Atualmente: aceites.",
      currentDenied: "Atualmente: rejeitados.",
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
    pdfMadeLocally:
      "Criado neste dispositivo: a tua conversa nunca é carregada.",
    pdfStatusCharts: "A desenhar os teus gráficos…",
    voicePage: {
      title: "Transcreve mensagens de voz das tuas conversas",
      description:
        "Transcreve mensagens de voz do WhatsApp, Signal, Telegram, Facebook Messenger e Instagram com o Pro. Lê as transcrições na pré-visualização e guarda-as no PDF.",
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
      "Olha como é a nossa conversa! Analise a sua também — ela nunca sai do seu celular.",
    sharedHighlightsLoading: "Abrindo a análise compartilhada…",
    sharedHighlightsMissing: "Esta análise não está disponível",
    sharedHighlightsErrorText:
      "O link pode estar incompleto ou a análise pode ter sido removida.",
    sharedHighlightsCtaTitle: "Curioso sobre a sua própria conversa?",
    sharedHighlightsCtaText:
      "Analise direto no navegador. Suas mensagens nunca são enviadas.",
    sharedHighlightsCtaButton: "Analisar minha conversa",
    socialCardOverviewKicker: "Nosso chat",
    socialCardOverviewTitle: "A história toda em números",
    socialCardMessages: "Mensagens",
    socialCardDays: "Dias",
    socialCardPeople: "Pessoas",
    socialCardPerDay: "Por dia",
    socialCardDuelKicker: "O duelo",
    socialCardDuelTitle: "Quem fala mais?",
    socialCardVoiceNotes: "Áudios",
    socialCardClockKicker: "24 horas por dia",
    socialCardClockTitle: "Coruja vs. madrugador",
    socialCardNightOwl: "Coruja",
    socialCardEarlyBird: "Madrugador",
    socialCardEmojiKicker: "Pódio dos emojis",
    socialCardEmojiTitle: "Emojis mais usados",
    socialCardWordsKicker: "Palavras típicas",
    socialCardWordsTitle: "Palavras que só eles usam",
    lookingFor: "Procurando por",
    pdfDownload: "Download de PDF",
    loadingMedia:
      "Carregando suas <span>imagens</span>, <span>vídeos</span> e <span>documentos</span>",
    downloadFreePreviewPDF: "Baixar <b>prévia gratuita</b> do PDF",
    downloadFullChatPDF: "Baixar <b>PDF completo</b> do chat",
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
        "Ferramentas individuais, rápidas e 100% privadas para conversas do WhatsApp. De rastreamento de inatividade a contagem de mensagens e tempos de resposta.",
      ogTitle: "Ferramentas e utilitários para WhatsApp – WhatsAnalyze",
      ogDescription:
        "Ferramentas focadas para WhatsApp. Veja quem mandou a última mensagem e analise pausas sem envio de dados.",
      heroEyebrow: "Ferramentas e utilitários para WhatsApp",
      heroTitle: "Ferramentas específicas para suas conversas do WhatsApp",
      heroSubtitle:
        "Utilitários rápidos e focados executados no navegador. Responda a perguntas específicas sobre suas conversas com zero upload para servidores e privacidade total.",
      heroCta: "Abrir rastreador de inatividade",
      heroNote:
        "100% no navegador · Zero envio para servidor · Gratuito e código aberto",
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
      openTool: "Abrir ferramenta",
      comingSoon: "Em breve",
      sectionPillarsEyebrow: "Privacidade por padrão",
      sectionPillarsTitle: "Por que ferramentas 100% locais são importantes",
      sectionPillarsText:
        "Suas conversas são confidenciais. Por isso nunca transmitimos seus dados pela rede.",
      pillar1Title: "100% no navegador e seguro",
      pillar1Text:
        "Nenhum texto de mensagem, horário ou mídia é enviado a servidores. Todo o cálculo ocorre no seu dispositivo.",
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
    },
    homeLanding: {
      // The hero title; {messenger} is heroMessenger, a line of its own
      // that names each supported app in turn
      // (components/landing/MessengerWord.vue).
      heroTitle: "Analise seu {messenger} em segundos",
      heroMessenger: "bate-papo do {messenger}",
      worksWith: "Funciona com",
      howToExport: "Como exportar uma conversa do {messenger}",
      wrappedButton: "Ver a sua história",
      wrappedNav: "Wrapped — A conversa como história",
      heroEyebrow: "Analisador de conversas do WhatsApp",
      heroSubtitle:
        "Envie a exportação da sua conversa e veja quem fala mais, quando escrevem e sobre o quê. Tudo é lido no seu navegador — nada é enviado.",
      resultsEyebrow: "A sua conversa",
      resultsTitle: "A sua análise",
      sampleResultsTitle: "Análise da conversa de exemplo",
      sampleOwnChat: "Experimentar com a tua conversa",
      previewEyebrow: "O que você recebe",
      previewTitle: "Gráficos que contam a história da sua conversa",
      previewText:
        "Mensagens por hora, partilha da conversa, nuvens de palavras e curiosidades. É uma conversa real, analisada tal como a sua será.",
      wrappedEyebrow: "Novo este ano",
      pdfEyebrow: "Exportação em PDF",
      pdfText:
        "Transforme toda a conversa num documento limpo e pronto a imprimir — as estatísticas à frente e cada mensagem a seguir.",
      pressTitle: "Com a confiança da imprensa e de quem nos lê",
      faqEyebrow: "Bom saber",
      aboutEyebrow: "Quem somos",
      ctaTitle: "Pronto para ver a sua própria conversa?",
    },
    metaJsonRequired:
      "Seleciona JSON ao pedir a exportação no Facebook, Messenger ou Instagram e abre o ficheiro JSON ou ZIP.",
    telegramJsonRequired:
      "Escolhe o formato JSON no Telegram Desktop e carrega result.json ou a pasta de exportação em ZIP.",
    toolDropzone: {
      localEngine: "MOTOR LOCAL NO NAVEGADOR",
      zeroCloud: "SEM TRANSMISSÃO PARA NUVEM",
      private: "100% PRIVADO",
      aiCloud: "IA NA NUVEM: SÓ ANONIMIZADO",
      aiTraining: "NÃO USADO PARA TREINO",
      dropTitle: "Arraste sua exportação do WhatsApp aqui",
      dropSubtitle:
        "Exportações do WhatsApp, Signal, Telegram, Facebook Messenger e Instagram",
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
    },
    chatChooser: {
      title: "Qual conversa?",
      intro:
        "Esta exportação tem várias conversas. Escolha a que quer abrir — ela fica neste dispositivo.",
      messages: "{count} mensagens",
    },
    library: {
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
      headerButton: "As suas conversas neste dispositivo",
      panelTitle: "Guardado neste dispositivo",
      panelIntro:
        "As suas conversas ficam guardadas neste navegador para que possa voltar a elas sem as carregar de novo. Nunca saem deste dispositivo e nunca são guardadas nos nossos servidores.",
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
    askAiCard: {
      title: "Pergunte à IA sobre esta conversa",
      text: "Para além dos números: deixe a IA ler esta conversa e responder à sua pergunta. Primeiro é anonimizada no seu dispositivo, sem novo envio.",
    },
    // The lens card on the analyzer results (components/charts/ResultsLenses.vue)
    resultsLenses: {
      title: "Olhe mais de perto",
      text: "Respondido a partir da hora de cada mensagem, contado no seu dispositivo.",
    },
    toolsAi: {
      // A reading sent to the other person in the chat (AiSendReading.vue, AiSentReading.vue)
      sendTitle: "Envie esta análise a {name}",
      sendTitleAnyone: "Envie esta análise à outra pessoa",
      sendText:
        "Fala de como os dois conversam, não de um só lado, por isso pode partilhá-la. A outra pessoa vê exatamente esta análise e depois pode obter a sua.",
      sendWho: "Qual deles é você?",
      sendButton: "Enviar a {name}",
      sendButtonAnyone: "Enviar esta análise",
      sendPreparing: "A criar o link privado…",
      sendPreviewMessage: "A sua mensagem de WhatsApp para {name}",
      sendPreviewPage: "O que {name} vê ao abrir o link",
      sendWhatsApp: "Enviar pelo WhatsApp",
      sendBack: "Voltar",
      sendDone:
        "O WhatsApp está a abrir: escolha lá a sua conversa com {name} e envie.",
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
      cloudAllowance:
        "Restam-lhe {remaining} de {limit} análises na nuvem hoje",
      cloudAllowanceOut:
        "Já usou as análises na nuvem de hoje — amanhã há novas.",
      faq6Q: "Devo remover algo antes de usar a IA na nuvem?",
      faq6A:
        "Nomes, números de telefone, e-mails, links e números de conta (IBAN) são substituídos automaticamente antes de qualquer envio. Mas palavras-passe, PIN e outros segredos escritos numa conversa não podem ser detetados de forma fiável. Se a sua conversa tiver algum, use a IA no dispositivo, ou abra antes «Ver exatamente o que a IA na nuvem receberia» e verifique.",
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
      askNeedsMe:
        "Escolha primeiro quem é você, para a IA saber quem pergunta.",
      askAboutBoth:
        "Esta análise fala de vocês dois pelo nome, para que depois você possa enviá-la a {name}.",
      askBackgroundLabel: "O que a IA deveria saber?",
      askBackgroundPlaceholder: "p. ex. Namoramos à distância há dois anos.",
      askBackgroundNote:
        "O que a conversa não mostra, como a relação entre vocês ou o que aconteceu fora dela. Nomes, números e links são removidos, tal como na conversa.",
      progressKeepOpen:
        "Mantenha esta página aberta — mudar de app pausa a IA.",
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
        "Carregue a sua conversa exportada e deixe a IA descrevê-la: o ambiente, o papel e o estilo de cada pessoa, como interagem, os vossos temas recorrentes e melhores momentos.",
      heroNote:
        "Anonimizada no seu dispositivo antes de qualquer IA a ver · Pré-visualização grátis, sem conta · Ou tudo no seu dispositivo",
      chooseEyebrow: "Passo 2 · O seu relatório de IA",
      chooseTitle: "Deixe a IA ler a sua conversa",
      chooseText:
        "O seu navegador anonimiza a conversa antes de enviar seja o que for. A IA na nuvem funciona em qualquer telemóvel e dá as respostas mais profundas. Prefere que nada saia do seu dispositivo? Use o modo privado abaixo.",
      privateTitle: "Modo privado",
      privateDownload: "Corre neste dispositivo, cerca de {gb} GB a transferir",
      privateDownloaded: "Corre neste dispositivo, já transferido",
      privateUnavailable: "Corre neste dispositivo, indisponível aqui",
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
      cloudPro3:
        "Funciona em qualquer telemóvel, pronto em cerca de 30 segundos",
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
      lockedTitle: "O relatório completo tem mais",
      lockedButton: "Desbloquear o relatório completo",
      cloudConsent:
        "Nomes, números de telefone, e-mails e links são substituídos antes do envio. Não guardamos a sua conversa e o fornecedor não a usa para treino.",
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
        "A IA pode interpretar mal o contexto e a ironia. Veja isto como uma perspetiva divertida, não como um veredito.",
      tryCloud: "Comparar com a IA na nuvem",
      coachTitle: "Pergunte ao seu chat",
      coachText:
        "Pergunte o que quiser sobre esta conversa e veja as mensagens em que cada resposta se baseia. Ou cole uma mensagem que você vai enviar e receba uma versão mais calma e clara.",
      coachSuggestions: "Experimente perguntar:",
      coachRead: "Lidas {messages} mensagens de {conversations} conversas",
      coachSeeSent: "ver o que foi enviado",
      coachSentNote:
        "Sua pergunta e estes trechos foram enviados à OpenAI para respondê-la. Antes, os nomes foram trocados no seu dispositivo; a troca pode deixar passar apelidos ou nomes escritos de outro jeito.",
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
      suggest_worried_2:
        "Existe algum padrão sobre o qual deveríamos conversar?",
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
      coachSend: "Enviar",
      coachThinking: "Pensando na sua conversa…",
      coachNoteLocal: "Roda no seu dispositivo e lembra as últimas mensagens.",
      coachNoteCloud:
        "Cada mensagem usa uma das suas análises na nuvem de hoje.",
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
      sampleOwnChat: "Experimentar com a minha conversa",
      sampleYoursTitle: "É a sua vez: o que diria a sua conversa?",
      sampleYoursText:
        "Exporte a sua conversa do WhatsApp em poucos toques e escolha o ficheiro. A sua primeira análise é uma pré-visualização grátis, pronta em cerca de 20 segundos, e a conversa é anonimizada no seu dispositivo antes de qualquer IA a ver.",
      sampleYoursButton: "Escolher o ficheiro da conversa",
      sampleYoursGuide: "Ainda não exportou? Veja como",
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
        "Antes de qualquer IA ver a sua conversa, os nomes passam a «Person A», «Person B», e números de telefone, e-mails e links são removidos. Os nomes reais só reaparecem no seu ecrã.",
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
      faq1Q: "Existe um analisador de conversas do WhatsApp com IA grátis?",
      faq1A:
        "Sim. A IA na nuvem dá-lhe uma pré-visualização grátis sem conta: o resumo, a resposta à sua pergunta e um primeiro olhar sobre cada secção. O relatório completo na nuvem faz parte da subscrição do WhatsAnalyze. O modo no seu dispositivo é totalmente grátis e não precisa de conta: um pequeno modelo de IA é transferido uma vez para o seu navegador e analisa a conversa localmente, nos dispositivos que o conseguem executar.",
      faq2Q: "A minha conversa é enviada quando uso a IA?",
      faq2A:
        "Com a IA no seu dispositivo, nada é enviado. Com a IA na nuvem, só são enviados excertos anonimizados: o seu navegador substitui primeiro os nomes por marcadores e remove números, e-mails e links, e pode ver exatamente o que é enviado antes de começar. Não o guardamos e o nosso fornecedor de IA não o usa para treino.",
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
        "Pode colar ou carregar uma conversa exportada no ChatGPT ou noutro chatbot, mas ele recebe a conversa tal como está: com nomes reais, números de telefone e tudo o resto. O WhatsAnalyze é feito precisamente para isto. O seu navegador substitui nomes, números, e-mails e links antes de qualquer IA ver a conversa, a IA na nuvem lê até cerca de 10 000 mensagens de uma vez e a resposta chega como um relatório sobre o ambiente, o papel de cada pessoa, como interagem e o que se repete. Ou faça tudo no seu dispositivo com a IA local.",
      faq8Q: "Como funciona a análise de conversas com IA?",
      faq8A:
        "Exporte a conversa no WhatsApp («Sem multimédia» chega) e arraste para aqui o ficheiro .zip ou .txt. O seu navegador lê o ficheiro e anonimiza-o. Escolha uma pergunta, por exemplo se a outra pessoa gosta de si ou quem se esforça mais, e onde a IA corre: anonimizada na nuvem, pronta em cerca de 30 segundos, ou no seu próprio dispositivo. A IA lê então a conversa e escreve um relatório: um resumo, o ambiente, o papel de cada pessoa, como interagem, os vossos temas recorrentes e a resposta à sua pergunta.",
      ctaTitle: "Pronto para ver a sua conversa pelos olhos da IA?",
      ctaButton: "Carregar a conversa",
      ctaNote: "Privado por conceção · Escolhe onde a IA corre",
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
      heroNote:
        "100% no navegador · Zero envio para servidor · Gratuito e código aberto",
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
      methodologyTitle:
        "Como a inatividade e os turnos de resposta são medidos",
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
        "Grátis no seu dispositivo · Sem conta · A IA na nuvem só vê trechos anonimizados",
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
        "Se você escolher a IA na nuvem, incluindo a prévia grátis, só são enviados trechos anonimizados: nomes substituídos e números de telefone, e-mails, links e IBAN removidos. O provedor de IA não treina com eles.",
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
        "Não para as estatísticas nem para a IA no dispositivo: elas funcionam no seu navegador e nada do que leem sai do seu dispositivo. Por padrão, a conversa fica salva neste navegador para você voltar a ela; você pode escolher não salvar ou apagá-la a qualquer momento. Se escolher a IA na nuvem, só são enviados trechos anonimizados (nomes substituídos; números de telefone, e-mails, links e IBAN removidos), e nosso provedor de IA não treina com eles. Antes de começar, você pode ver exatamente o que seria enviado.",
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
    courtEvidence: {
      mediaNotLoaded:
        "Seus arquivos de mídia não estão carregados: a conversa foi restaurada desta sessão do navegador, que guarda apenas as mensagens. Solte a exportação .zip novamente para que o índice de anexos os inclua e calcule o hash.",
      seoTitle:
        "Conversa do WhatsApp como prova judicial – Exportação em PDF limpo – WhatsAnalyze",
      seoDescription:
        "Converta uma conversa do WhatsApp em um PDF limpo e cronológico com todas as mensagens e horários. 100% no navegador, sem upload.",
      heroEyebrow: "Exportação de conversa para a justiça",
      heroTitle:
        '<span class="landing-hero__title-line">Sua conversa.</span><span class="landing-hero__title-line">Preto no branco.</span>',
      heroSubtitle:
        "Transforme uma exportação do WhatsApp em um PDF cronológico e claro: cada mensagem, cada remetente, cada horário. Gerado diretamente no seu aparelho.",
      heroCta: "Criar seu PDF",
      heroNote:
        "Pré-visualização gratuita · Sem cadastro · Sem upload para servidores",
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
        "Cada entrada é numerada, com remetente e data e hora exatas ao segundo.",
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
        "O advogado elogiou a organização do PDF. Muito mais convincente do que centenas de capturas de tela soltas.",
      quote1Author: "Usuário verificado, processo de família",
      quote2Text:
        "Em 5 minutos tive todo o histórico de 2 anos formatado com datas e horas. Economizou horas de trabalho.",
      quote2Author: "Usuária verificada, cobrança extrajudicial",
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
      faqCostQ: "Quanto custa?",
      faqCostA:
        "Analisar a tua conversa e ver a pré-visualização do PDF é grátis. Descarregar o documento completo é uma compra única de {price} — sem subscrição e sem conta.",
      ctaTitle: "Pronto para criar seu documento comprobatório?",
      ctaButton: "Criar PDF agora",
      ctaNote:
        "100% seguro no navegador · Sem cadastro · Pré-visualização grátis",
      disclaimer:
        "O WhatsAnalyze é um projeto de código aberto independente e não possui vínculo com o WhatsApp ou a Meta.",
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
      seoTitle: "What Brandon Thinks é seguro? Preço, códigos e alternativa",
      seoDescription:
        "O What Brandon Thinks é seguro, quanto custa, há versão grátis ou código promocional? Respostas das suas próprias páginas, ao lado da análise com IA do WhatsAnalyze.",
      heroTitle:
        "O Brandon lê a sua conversa nos servidores dele. Nós lemo-la no seu telemóvel, grátis.",
      heroSubtitle:
        "Obtenha uma leitura da sua conversa do WhatsApp com IA (o ambiente, o papel de cada pessoa, quem se esforça mais, os temas recorrentes) sem pagar por relatório e sem enviar a conversa para o servidor de ninguém.",
      heroCta: "Experimentar a análise com IA grátis",
      heroNote:
        "IA grátis no seu dispositivo · Sem conta · A sua conversa nunca sai do seu dispositivo",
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
        "Sim: nomes, números, e-mails e links são substituídos no seu dispositivo",
      row6Them: "Não referido na política de privacidade",
      sourceLead:
        "Das próprias páginas do What Brandon Thinks, lidas a {date}:",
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
        "Para a IA na nuvem, o seu navegador transforma primeiro os nomes em «Person A» e «Person B» e remove números, e-mails, links e IBAN. Vê exatamente o que é enviado antes de começar.",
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
        "Se escolher a IA na nuvem, os nomes passam a «Pessoa A» e «Pessoa B» e números de telefone, e-mails e links são removidos antes. Os nomes só são repostos no seu dispositivo.",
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
        "Para pedidos de visto e entrevistas de imigração: transforme o histórico da sua conversa em prova clara de um relacionamento genuíno e contínuo.",
      heroCta: "Criar seu PDF",
      heroNote:
        "Pré-visualização gratuita · Sem cadastro · Sem upload para servidores",
      uploadTitle: "Solte a exportação. Baixe a sua prova.",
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
      faqCostQ: "Quanto custa?",
      faqCostA:
        "Analisar a tua conversa e ver a pré-visualização do PDF é grátis. Descarregar o documento completo é uma compra única de {price} — sem subscrição e sem conta.",
      ctaTitle: "Pronto para comprovar sua história de amor?",
      ctaButton: "Criar relatório agora",
      ctaNote: "100% no navegador · Sem cadastro · Pré-visualização grátis",
      disclaimer:
        "O WhatsAnalyze é um projeto independente e não tem vínculo com autoridades de imigração, WhatsApp ou Meta.",
    },
    pageNameCourt: "Conversas do WhatsApp como prova na justiça",
    pageNameRelationship: "Comprovação de relacionamento com chats",
    pageNameInactivity: "Rastreador de inatividade e última mensagem",
    toolsMessageCounter: {
      seoTitle: "Contador de mensagens e linhas do WhatsApp – WhatsAnalyze",
      seoDescription:
        "Conte mensagens, linhas e caracteres da sua conversa do WhatsApp. Veja quem manda mais mensagens 100% no navegador.",
      ogTitle: "Contador de mensagens e linhas do WhatsApp – WhatsAnalyze",
      ogDescription:
        "Contador rápido e 100% privado para WhatsApp. Descubra quem fala mais e o dia recorde da conversa.",
      heroEyebrow: "Ferramenta gratuita para WhatsApp",
      heroTitle: "Contador de mensagens e linhas do WhatsApp",
      heroSubtitle:
        "Descubra o volume total de mensagens, contagem de linhas e veja quem mais conversa no chat.",
      heroNote:
        "100% no navegador · Zero envio para servidor · Gratuito e código aberto",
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
      heroSubtitle:
        "Quando parece que é sempre você quem puxa assunto, a conversa do WhatsApp pode mostrar como as coisas realmente são: quem começa e com que rapidez cada um responde. Lado a lado, contado no seu dispositivo.",
      heroNote: "Grátis · Sem conta · Os números não saem do seu dispositivo",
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
        "Com a IA no dispositivo, a sua conversa nunca sai dele. A prévia grátis na nuvem envia só trechos anonimizados (nomes substituídos; telefones, e-mails, links e IBANs removidos), e o provedor de IA não treina com eles.",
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
        "Não para os números: eles são contados no seu navegador. Por padrão, a sua conversa fica guardada só neste dispositivo, e você pode desfazer isso. Se perguntar à IA, com a IA no dispositivo tudo fica no seu dispositivo, e a prévia grátis na nuvem envia só trechos anonimizados (nomes substituídos; telefones, e-mails, links e IBANs removidos). O provedor de IA não treina com eles.",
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
        "Analise o volume total de palavras, riqueza do vocabulário, maiores mensagens e termos mais usados.",
      heroNote:
        "100% no navegador · Zero envio para servidor · Gratuito e código aberto",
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
      seoTitle:
        "Está perdendo o interesse? Veja o tempo de resposta no WhatsApp",
      seoDescription:
        "Está demorando cada vez mais para responder ou mandando menos mensagens? Veja o tempo médio de resposta de cada pessoa, os silêncios mais longos e quem escreve primeiro. Grátis e privado, no seu dispositivo.",
      heroEyebrow: "As respostas estão demorando mais?",
      heroTitle: "Está perdendo o interesse?",
      heroSubtitle:
        "Respostas mais lentas, menos mensagens, silêncios mais longos: é fácil pensar no pior. Os horários das mensagens da sua conversa mostram o que realmente mudou e quando, para você olhar com calma antes de tirar conclusões.",
      heroNote:
        "Grátis · Sem conta · Os números são calculados no seu dispositivo",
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
        "Só trechos anonimizados são enviados: os nomes são substituídos e telefones, e-mails, links e números de conta bancária (IBAN) são removidos. O provedor de IA não treina com eles.",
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
        "Não. Os números desta página são calculados no seu navegador, no seu dispositivo. A conversa fica guardada neste dispositivo para você abrir de novo depois, e você pode escolher não guardá-la ou esquecê-la quando quiser. Só se você escolher a IA na nuvem, incluindo a prévia grátis, são enviados trechos anonimizados: nomes substituídos e telefones, e-mails, links e números de conta bancária (IBAN) removidos. O provedor de IA não treina com eles.",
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
      seoTitle:
        "Horários de pico e mapa de calor 24h do WhatsApp – WhatsAnalyze",
      seoDescription:
        "Analise quando suas conversas do WhatsApp atingem o pico nas 24 horas do dia. Compare dia vs noite 100% no navegador.",
      ogTitle:
        "Horários de pico e mapa de calor 24h do WhatsApp – WhatsAnalyze",
      ogDescription:
        "Descubra os horários de pico e a distribuição dia vs noite da sua conversa sem envio de dados.",
      heroEyebrow: "Ferramenta gratuita para WhatsApp",
      heroTitle: "Horários de pico e mapa de calor 24h do WhatsApp",
      heroSubtitle:
        "Descubra em quais momentos do dia a conversa mais esquenta. Compare padrões de dia e noite num relance.",
      heroNote:
        "100% no navegador · Zero envio para servidor · Gratuito e código aberto",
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
      navLabel: "O que responder?",
      seoTitle:
        "O que responder? Ajuda com a sua resposta no WhatsApp – WhatsAnalyze",
      seoDescription:
        "Não sabe o que responder a esta mensagem? Uma IA que leu a sua conversa do WhatsApp transforma o seu rascunho numa resposta mais calma e clara, com a sua voz. Grátis em dispositivos compatíveis.",
      ogTitle: "O que responder? Ajuda com a sua resposta no WhatsApp",
      ogDescription:
        "Envie sua conversa do WhatsApp e receba ajuda com a resposta: uma versão mais calma e clara do que você quer dizer, de uma IA que leu a conversa.",
      heroEyebrow: "Ajuda para responder",
      heroTitle: "O que responder?",
      heroSubtitle:
        "A mensagem está aberta e você não sabe como responder. Envie a conversa e uma IA que a leu ajuda você a encontrar as palavras: escreva o que quer dizer e receba uma versão mais calma e clara, com a sua voz e uma nota sobre o porquê.",
      heroNote:
        "Grátis no seu dispositivo, se o navegador conseguir executar · Algumas respostas grátis na nuvem por dia · Mais com o Pro",
      continueButton: "Pedir ajuda para responder com esta conversa",
      offerChat: "Ajuda para responder a {name}",
      offerGroup: "Ajuda para responder em {name}",
      exampleEyebrow: "Um exemplo",
      exampleTitle: "Como é a ajuda",
      exampleText:
        "Tom volta a escrever depois de uma semana calado. O primeiro rascunho da Mia diz como ela se sente, com uma alfinetada. O coach mantém o sentimento e tira a alfinetada.",
      exampleBadge: "Exemplo · Mia e Tom são fictícios",
      exampleIncoming:
        "Desculpa ter andado tão calado esta semana, o trabalho foi demais. Sábado ainda está de pé?",
      exampleDraft: "Olha quem apareceu. Pode ser, tanto faz.",
      exampleReply:
        "Que bom ter notícias! Para ser sincera, senti saudades esta semana. Sábado dá, no lugar de sempre?",
      exampleWhy:
        "Porquê: o seu rascunho diz que se sentiu posta de lado, e isso merece ser dito. Na conversa, o Tom abre-se quando diz como se sente, enquanto depois do sarcasmo costumava vir um dia de silêncio. Assim a sua mensagem fica, e ele tem algo a que responder.",
      showEyebrow: "O que a sua conversa pode mostrar",
      showTitle: "Ajuda que conhece o tom da vossa conversa",
      showText:
        "O coach de IA trabalha com a sua conversa, não com um modelo pronto: trechos anonimizados e a leitura da IA logo acima dele.",
      show1Title: "Como escrevem",
      show1Text:
        "A leitura descreve o tom da conversa e como cada pessoa escreve, para que uma sugestão soe como a sua conversa.",
      show2Title: "O seu rascunho, mais calmo e claro",
      show2Text:
        "Escreva o que quer dizer. O coach mantém a sua intenção e responde com uma versão mais calma e clara, com a sua voz.",
      show3Title: "Uma nota sobre o porquê",
      show3Text:
        "Cada sugestão vem com uma nota breve sobre o que mudou e porquê, com base no rumo habitual da conversa.",
      show4Title: "Perguntas sobre a mensagem",
      show4Text:
        "Não sabe o que uma mensagem quer dizer? Pergunte. O coach aponta para momentos da conversa e foi feito para avisar quando a conversa não dá a resposta.",
      stepsEyebrow: "Como chegar lá",
      stepsTitle: "Da conversa à resposta",
      step1Title: "Envie a conversa",
      step1Text:
        "Exporte a conversa no WhatsApp sem mídia, depois de chegar a mensagem a que quer responder, e arraste-a para a caixa acima. É lida no seu navegador.",
      step2Title: "Obtenha uma leitura",
      step2Text:
        "O coach aparece abaixo de uma análise com IA da sua conversa. Use grátis no seu dispositivo, se o navegador conseguir, ou na nuvem: a prévia grátis vem com algumas respostas grátis do coach por dia, e com o Pro você recebe mais.",
      step3Title: "Pergunte ou escreva o rascunho",
      step3Text:
        "Sob a leitura, escolha “{reply}”, escreva o que gostaria de dizer e receba uma versão mais calma e clara. Ou escolha “{ask}” para falar primeiro sobre a mensagem.",
      plansTitle: "O que é grátis e o que precisa do Pro",
      plan1Title: "No seu dispositivo: grátis",
      plan1Text:
        "A leitura e o coach funcionam no seu navegador após um download único do modelo, e nada sai do seu dispositivo. Precisa de WebGPU: um computador recente, a maioria dos Android recentes com Chrome ou um iPhone com iOS 26 ou posterior. O modelo é pequeno, por isso as respostas são mais simples.",
      plan2Title: "Pré-visualização grátis na nuvem",
      plan2Text:
        "Uma amostra da análise de uma IA mais poderosa, feita com trechos anonimizados, mais algumas respostas grátis do coach por dia.",
      plan3Title: "Pro: {price} por mês",
      plan3Text:
        "A leitura completa e o coach na nuvem, em qualquer telefone. Cada mensagem ao coach conta como uma das análises na nuvem do dia.",
      ownWordsEyebrow: "As suas palavras",
      ownWordsTitle: "Envie-a com as suas próprias palavras",
      ownWordsText:
        "Uma sugestão é um ponto de partida, não uma fórmula. As pessoas notam quando uma mensagem não soa a quem a envia, e uma resposta que parece escrita por uma máquina pode ser recebida de outra forma. Fique com o que ajuda, mude o que não serve e envie-a como a diria.",
      limitsEyebrow: "Limites honestos",
      limitsTitle: "O que ele não consegue fazer",
      limit1Title: "Padrões, não veredictos",
      limit1Text:
        "O coach pode dizer como a conversa costuma acontecer. Ele não tem como saber o que a outra pessoa sente nem o que ela vai fazer em seguida.",
      limit2Title: "Só o que foi escrito",
      limit2Text:
        "A IA lê trechos da conversa inteira, sempre com as mensagens mais recentes. Ela não lê mensagens de voz, fotos nem figurinhas, e o modelo do dispositivo lê menos do que o da nuvem.",
      limit3Title: "Uma conversa curta diz pouco",
      limit3Text:
        "Com poucas mensagens há pouco em que se apoiar, e as sugestões ficam mais próximas de conselhos gerais.",
      limit4Title: "A IA também erra",
      limit4Text:
        "Ela pode não entender ironia, piadas internas ou tudo o que aconteceu fora da conversa. Quem conhece melhor a sua situação é você.",
      privacyEyebrow: "Privado desde o início",
      privacyTitle: "A sua conversa continua sua",
      privacyText:
        "Uma conversa exportada também contém as mensagens da outra pessoa, por isso é tratada com cuidado.",
      privacy1Title: "Guardada só neste dispositivo",
      privacy1Text:
        "A sua conversa fica guardada neste navegador para que possa voltar, nunca nos nossos servidores. Não quer? Escolha “{dontKeep}” por baixo da caixa de upload.",
      privacy2Title: "A IA no dispositivo fica no dispositivo",
      privacy2Text:
        "Com a IA grátis no seu dispositivo, a conversa, a leitura e o que escreve ao coach nunca saem do seu dispositivo.",
      privacy3Title: "Anonimizado para a nuvem",
      privacy3Text:
        "A IA na nuvem só recebe trechos anonimizados e o que você escreve para o coach: os nomes da conversa são substituídos e os números de telefone, e-mails, links e IBANs são removidos. O provedor de IA não os usa para treino.",
      supportEyebrow: "Quando é sério",
      supportTitle:
        "Algumas mensagens precisam de mais do que uma boa resposta",
      supportText:
        "Se a conversa ou a sua pergunta apontarem para abuso, ameaças ou automutilação, o coach não escreve uma resposta: mostra recursos de apoio. Não reconhece tudo, por isso, se não se sente em segurança, procure ajuda agora.",
      supportDevice:
        "Num dispositivo que outras pessoas usam, escolha “{dontKeep}” por baixo da caixa de upload para que a conversa não fique guardada neste navegador. Uma conversa guardada pode ser esquecida a qualquer momento em “{saved}”.",
      faqTitle: "Perguntas sobre a ajuda para responder",
      faq1Q: "A IA consegue me dizer o que responder?",
      faq1A:
        "Pode ajudar a chegar lá. Escreva uma versão aproximada do que quer dizer e o coach responde com uma versão mais calma e clara, com a sua voz e o tom habitual da conversa, e uma nota breve sobre o que mudou. Ou pergunte-lhe primeiro sobre a mensagem. A resposta continua a ser sua: mude o que não soar a si antes de a enviar.",
      faq2Q: "É grátis?",
      faq2A:
        "Sim. No seu dispositivo, a análise e o coach rodam grátis no navegador, se ele suportar WebGPU. Na nuvem, a prévia grátis mostra parte da análise e vem com algumas respostas grátis do coach por dia, em qualquer celular. Com o Pro ({price} por mês), você recebe a análise completa e mais respostas do coach por dia.",
      faq3Q: "A IA vê a mensagem que acabei de receber?",
      faq3A:
        "Só se ela estiver na sua exportação, então exporte a conversa depois que a mensagem chegar. A IA lê trechos da conversa inteira e sempre inclui as mensagens mais recentes. Se você salvou a conversa antes de a mensagem chegar, exporte de novo. Você também pode colar a mensagem na sua pergunta.",
      faq4Q: "A minha conversa é enviada para algum servidor?",
      faq4A:
        "A conversa é lida no seu navegador e salva só neste dispositivo, o que você pode desfazer. Com a IA no dispositivo, nada sai dele. Com a IA na nuvem, só são enviados trechos anonimizados e o que você escreve para o coach: os nomes da conversa são substituídos e os números de telefone, e-mails, links e IBANs são removidos. O provedor de IA não os usa para treino.",
      faq5Q: "O coach lembra-se do que lhe escrevi?",
      faq5A:
        "Se a conversa estiver guardada neste dispositivo, o que escreveu ao coach fica guardado com a leitura a que se seguiu, por isso continua lá quando voltar. Se esquecer a conversa, isso também desaparece.",
      faq6Q: "E se a mensagem for sobre algo sério?",
      faq6A:
        "Se a conversa ou a sua pergunta apontarem para abuso, ameaças ou automutilação, o coach não escreve uma resposta: mostra recursos de apoio. Se você ou outra pessoa estiver em perigo, ligue agora para o número de emergência local.",
      ctaTitle: "Encontre as palavras e torne-as suas",
      ctaButton: "Carregar a conversa",
      ctaNote:
        "Lida no seu navegador · Guardada só neste dispositivo, se quiser",
      disclaimer:
        "O WhatsAnalyze é um projeto independente, sem ligação ao WhatsApp nem à Meta. As sugestões do coach servem para refletir e não são aconselhamento profissional.",
    },
    pageNameMessages: "Contador de mensagens e linhas do WhatsApp",
    pageNameWords: "Contador de palavras e vocabulário do WhatsApp",
    pageNameHeatmap: "Horários de pico e mapa de calor 24h do WhatsApp",
  },
  fr: {
    // The document title is the one piece of every page that was never
    // localised: /de/ and /fr/ shipped English titles into Google's index.
    seo: {
      homeTitle: "WhatsAnalyze - L'analyseur de conversations WhatsApp",
      homeDescription:
        "L'analyseur WhatsApp le plus populaire. Découvrez les statistiques de vos conversations et exportez votre chat en PDF sans envoyer vos données.",
      exportGuideTitle:
        "Exporter une discussion WhatsApp : iPhone, Android, Web, PDF",
      exportGuideDescription:
        "Exportez une discussion WhatsApp sur iPhone, Android ou WhatsApp Web : ce que fait « Exporter la discussion », si quelqu'un est prévenu et que faire s'il manque.",
      pdfGuideTitle: "Exporter une discussion WhatsApp en PDF, avec photos",
      pdfGuideDescription:
        "Transformez une discussion WhatsApp exportée en PDF avec tous les messages, les photos et des statistiques. Créé dans votre navigateur, sans envoi. Aperçu gratuit.",
      signalTitle: "WhatsAnalyze - Comment passer de WhatsApp à Signal",
      signalDescription:
        "Passez de WhatsApp à Signal, transférez vos groupes et créez des sauvegardes.",
    },
    exportGuidePage: {
      heroCta: "Déjà exporté ? Ouvrez votre discussion",
      checkedNote: "Étapes vérifiées le {date} sur les Pages d'aide WhatsApp",
      phoneTitle: "Pas à pas sur iPhone et Android",
      explainerCta: "Vous avez le fichier ? Ouvrez-le ici",
      computerLink:
        "Sur ordinateur ? Les étapes pour WhatsApp Web, Windows et Mac",
      nextEyebrow: "Étape suivante",
      nextTitle: "Ouvrez votre export ici même",
      nextText:
        "Déposez ci-dessous le fichier .zip ou .txt. Il est lu dans votre navigateur, pas envoyé. Choisissez ensuite ce que vous voulez voir.",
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
      ctaNote:
        "Lu dans votre navigateur · .zip ou .txt · Statistiques gratuites",
    },
    pdfPage: {
      navLabel: "Discussion WhatsApp en PDF",
      heroTitle: "Exporter une discussion WhatsApp en PDF",
      heroSubtitle:
        "Votre discussion telle qu'elle apparaît sur votre téléphone, en PDF à imprimer, garder ou envoyer. Choisissez iPhone ou Android, clair ou sombre, ou un style qui économise l'encre. Créé dans votre navigateur, rien n'est envoyé.",
      heroCta: "Créer mon PDF",
      heroNote:
        "Aperçu gratuit · PDF complet {price} en achat unique · Sans compte",
      exampleAlt:
        "Pages d'un PDF créé à partir d'une discussion WhatsApp d'exemple",
      uploadTitle: "Déposez votre export, obtenez le PDF",
      uploadText:
        "Ouvrez un export de WhatsApp, Signal, Telegram, Facebook Messenger ou Instagram. Le PDF est créé dans votre navigateur.",
      guideLink:
        "Pas encore d'export ? Comment exporter une discussion WhatsApp",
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
      printHintFull:
        "Imprime toute la discussion, exactement comme dans le PDF.",
      previewRange: "Messages {start}–{end} sur {total}",
      previewMedia: "Première photo ou premier message vocal",
      previewPrevious: "Précédent",
      previewNext: "Suivant",
      subtitle: "{count} messages · {from} – {to}",
      previewNotice:
        "Aperçu : {shown} messages sur {total}. Le PDF complet les contient tous.",
      mediaNotLoaded:
        "Les photos ne s'affichent pas : cette discussion a été restaurée sans ses fichiers. Déposez à nouveau l'export pour les inclure.",
      cover: {
        eyebrow: "Discussion WhatsApp",
        messages: "messages",
        days: "jours",
        people: "personnes",
        badge: "Aperçu gratuit · {count} premiers messages",
        footer:
          "Créé dans votre navigateur avec WhatsAnalyze. Votre discussion n'a jamais été envoyée.",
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
          "Chez WhatsAnalyze, tout fonctionne dans votre navigateur. Vos discussions ne sont jamais envoyées.",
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
        coverFacesHint:
          "Initiales, ou les photos de profil que vous choisissez",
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
      privacyTitle: "Privé par conception",
      privacyText:
        "Votre conversation est lue dans votre navigateur. Pour l'IA, les noms, numéros, e-mails et liens sont remplacés avant tout envoi. Nous ne stockons pas votre conversation, et le fournisseur d'IA ne s'en sert pas pour s'entraîner.",
      compareTitle: "Aperçu gratuit ou Pro",
      compareFree: "Aperçu",
      comparePro: "Pro",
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
      verifySuccess: "Abonnement vérifié avec succès !",
      errorMissingFields:
        "Veuillez saisir votre e-mail et votre ID d'abonnement.",
      errorVerifyFailed: "L'abonnement n'a pas pu être vérifié.",
      errorUnexpected: "Une erreur inattendue s'est produite.",
      errorCheckout: "Impossible de démarrer le paiement. Veuillez réessayer.",
      errorPortalMissing: "E-mail ou ID d'abonnement manquant.",
      errorPortalFailed: "Impossible d'ouvrir le portail client.",
    },
    wrappedAiTeaser: {
      text: "Choisissez une question, puis ajoutez le même export de la conversation à la page suivante.",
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
    known: "Connu pour :",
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
    analyzeInSeconds: "Analysez votre chat WhatsApp en quelques secondes",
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
    pdfStyleCourtHint:
      "Transcription sobre en noir et blanc avec empreinte d'intégrité, index des pièces et bloc de signature : pour les tribunaux et les administrations.",
    pdfStyleCourtFeature1:
      "Lignes numérotées avec horodatage exact (AAAA-MM-JJ HH:mm:ss)",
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
      "Oui. Les statistiques sont calculées dans votre navigateur, et votre conversation est enregistrée uniquement sur cet appareil pour que vous puissiez y revenir. Elle n’est jamais stockée sur nos serveurs. Seules deux choses quittent votre appareil, et seulement si vous le choisissez : l’IA dans le cloud reçoit un extrait anonymisé (noms remplacés, numéros de téléphone, e-mails et liens retirés), et un lien de partage conserve une copie chiffrée des résultats, jamais la conversation elle-même. Vous pouvez oublier les conversations enregistrées à tout moment et inspecter le code source ouvert sur GitHub.",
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
      "<strong>Mauvais format de ficher !</strong> <br />\n          Formats autorisés <strong>.txt</strong> or<strong>.zip</strong> \n          que vous obtenez lorsque vous exportez votre chat!",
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
      "Les mentions légales et la politique de confidentialité ci-dessous sont les originaux allemands juridiquement contraignants, comme l'exige la loi allemande. Les conditions d'utilisation sont en anglais.",
    consent: {
      title: "Cookies de mesure d'audience",
      text: "Pouvons-nous mesurer l'audience avec Google Analytics ? Il dépose des cookies et envoie des données d'utilisation à Google, aussi aux États-Unis. Jamais le contenu de vos discussions. Modifiable via « Paramètres des cookies », en bas de page.",
      policyLink: "Politique de confidentialité",
      accept: "Accepter",
      reject: "Refuser",
      settings: "Paramètres des cookies",
      currentGranted: "Actuellement : acceptés.",
      currentDenied: "Actuellement : refusés.",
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
      "Regarde à quoi ressemble notre conversation ! Analyse la tienne aussi — elle ne quitte jamais ton téléphone.",
    sharedHighlightsLoading: "Ouverture de l'analyse partagée…",
    sharedHighlightsMissing: "Cette analyse n'est pas disponible",
    sharedHighlightsErrorText:
      "Le lien est peut-être incomplet ou l'analyse a été supprimée.",
    sharedHighlightsCtaTitle: "Curieux de votre propre conversation ?",
    sharedHighlightsCtaText:
      "Analysez-la directement dans votre navigateur. Vos messages ne sont jamais envoyés.",
    sharedHighlightsCtaButton: "Analyser ma conversation",
    socialCardOverviewKicker: "Notre conversation",
    socialCardOverviewTitle: "Toute l'histoire en chiffres",
    socialCardMessages: "Messages",
    socialCardDays: "Jours",
    socialCardPeople: "Personnes",
    socialCardPerDay: "Par jour",
    socialCardDuelKicker: "Le duel",
    socialCardDuelTitle: "Qui parle le plus ?",
    socialCardVoiceNotes: "Messages vocaux",
    socialCardClockKicker: "Tout au long du jour",
    socialCardClockTitle: "Couche-tard contre lève-tôt",
    socialCardNightOwl: "Couche-tard",
    socialCardEarlyBird: "Lève-tôt",
    socialCardEmojiKicker: "Podium des emojis",
    socialCardEmojiTitle: "Emojis les plus utilisés",
    socialCardWordsKicker: "Mots signatures",
    socialCardWordsTitle: "Les mots qu'eux seuls utilisent",
    lookingFor: "Recherche de",
    pdfDownload: "Téléchargement PDF",
    loadingMedia:
      "Chargement de vos <span>images</span>, <span>vidéos</span> et <span>documents</span>",
    downloadFreePreviewPDF: "Télécharger un <b>aperçu gratuit</b> du PDF",
    downloadFullChatPDF: "Télécharger le <b>PDF complet</b> de la conversation",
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
        "Découvrez des outils WhatsApp individuels, rapides et 100 % confidentiels. Du suivi de l'inactivité au comptage des messages et temps de réponse, directement dans votre navigateur.",
      ogTitle: "Outils et utilitaires WhatsApp – WhatsAnalyze",
      ogDescription:
        "Outils dédiés pour WhatsApp. Découvrez qui a envoyé le dernier message et analysez les temps de pause sans téléversement.",
      heroEyebrow: "Outils et utilitaires WhatsApp",
      heroTitle: "Des outils ciblés pour vos conversations WhatsApp",
      heroSubtitle:
        "Des utilitaires rapides et ciblés exécutés dans votre navigateur. Obtenez des réponses précises sur vos échanges sans aucun envoi vers un serveur et en toute confidentialité.",
      heroCta: "Ouvrir le suivi d'inactivité",
      heroNote:
        "100 % dans le navigateur · Aucun envoi sur serveur · Gratuit et open source",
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
      openTool: "Ouvrir l'outil",
      comingSoon: "Bientôt disponible",
      sectionPillarsEyebrow: "Confidentialité dès la conception",
      sectionPillarsTitle:
        "Pourquoi les outils locaux sans serveur sont essentiels",
      sectionPillarsText:
        "Vos échanges personnels sont intimes. C'est pourquoi nous ne transmettons aucune donnée sur des réseaux externes.",
      pillar1Title: "100 % privé dans le navigateur",
      pillar1Text:
        "Aucun texte de message, horodatage ou fichier média n'est envoyé vers un serveur. Tout est calculé sur votre appareil.",
      pillar2Title: "Zéro configuration, résultats instantanés",
      pillar2Text:
        "Aucun compte requis, aucune application à installer. Déposez simplement votre fichier exporté.",
      pillar3Title: "Open source et vérifiable",
      pillar3Text:
        "Code source transparent et auditable sur GitHub. Vous gardez la maîtrise totale de vos données privées.",
      sectionStepsEyebrow: "Comment ça marche",
      sectionStepsTitle:
        "De l'export du chat aux résultats en quelques secondes",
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
    },
    homeLanding: {
      // The hero title; {messenger} is heroMessenger, a line of its own
      // that names each supported app in turn
      // (components/landing/MessengerWord.vue).
      heroTitle: "Analysez votre {messenger} en quelques secondes",
      heroMessenger: "chat {messenger}",
      worksWith: "Fonctionne avec",
      howToExport: "Comment exporter une discussion {messenger}",
      wrappedButton: "Voir votre story",
      wrappedNav: "Wrapped — Le chat en story",
      heroEyebrow: "Analyseur de chat WhatsApp",
      heroSubtitle:
        "Déposez votre export de conversation et voyez qui écrit le plus, à quelle heure et à quel sujet. Tout est lu dans votre navigateur : rien n'est envoyé.",
      resultsEyebrow: "Votre conversation",
      resultsTitle: "Votre analyse",
      sampleResultsTitle: "Analyse de la conversation d’exemple",
      sampleOwnChat: "Essayer avec votre conversation",
      previewEyebrow: "Ce que vous obtenez",
      previewTitle: "Des graphiques qui racontent votre conversation",
      previewText:
        "Messages par heure, temps de parole, nuages de mots et anecdotes. Une vraie conversation, analysée exactement comme le sera la vôtre.",
      wrappedEyebrow: "Nouveau cette année",
      pdfEyebrow: "Export PDF",
      pdfText:
        "Transformez toute la conversation en un document propre et imprimable : les statistiques d'abord, puis chaque message.",
      pressTitle: "Recommandé par la presse et par nos lecteurs",
      faqEyebrow: "Bon à savoir",
      aboutEyebrow: "Qui nous sommes",
      ctaTitle: "Prêt à découvrir votre conversation ?",
    },
    metaJsonRequired:
      "Choisis JSON lors de l’export depuis Facebook, Messenger ou Instagram, puis ouvre le fichier JSON ou ZIP.",
    telegramJsonRequired:
      "Choisis le format JSON dans Telegram Desktop et importe result.json ou le dossier d’exportation compressé.",
    toolDropzone: {
      localEngine: "MOTEUR LOCAL DU NAVIGATEUR",
      zeroCloud: "AUCUNE TRANSMISSION CLOUD",
      private: "100 % PRIVÉ",
      aiCloud: "IA CLOUD : ANONYMISÉ UNIQUEMENT",
      aiTraining: "NON UTILISÉ POUR L’ENTRAÎNEMENT",
      dropTitle: "Glissez votre export de chat WhatsApp ici",
      dropSubtitle:
        "Exports WhatsApp, Signal, Telegram, Facebook Messenger et Instagram",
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
    },
    chatChooser: {
      title: "Quelle discussion ?",
      intro:
        "Cet export contient plusieurs discussions. Choisissez celle à ouvrir : elle reste sur cet appareil.",
      messages: "{count} messages",
    },
    library: {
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
      headerButton: "Vos conversations sur cet appareil",
      panelTitle: "Enregistré sur cet appareil",
      panelIntro:
        "Vos conversations restent dans ce navigateur pour que vous puissiez y revenir sans les importer à nouveau. Elles ne quittent jamais cet appareil et ne sont jamais stockées sur nos serveurs.",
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
    askAiCard: {
      title: "Interrogez l'IA sur cette conversation",
      text: "Au-delà des chiffres : laissez l'IA lire cette conversation et répondre à votre question. Elle est d'abord anonymisée sur votre appareil, sans nouvel envoi.",
    },
    // The lens card on the analyzer results (components/charts/ResultsLenses.vue)
    resultsLenses: {
      title: "Regardez de plus près",
      text: "Calculé à partir de l'heure d'envoi de chaque message, sur votre appareil.",
    },
    toolsAi: {
      // A reading sent to the other person in the chat (AiSendReading.vue, AiSentReading.vue)
      sendTitle: "Envoyer cette analyse à {name}",
      sendTitleAnyone: "Envoyer cette analyse à l'autre personne",
      sendText:
        "Elle porte sur votre façon de vous parler tous les deux, pas sur un seul côté : vous pouvez donc la partager. L'autre personne voit exactement cette analyse, puis peut obtenir la sienne.",
      sendWho: "Lequel est vous ?",
      sendButton: "Envoyer à {name}",
      sendButtonAnyone: "Envoyer cette analyse",
      sendPreparing: "Création du lien privé…",
      sendPreviewMessage: "Votre message WhatsApp à {name}",
      sendPreviewPage: "Ce que {name} verra en ouvrant le lien",
      sendWhatsApp: "Envoyer sur WhatsApp",
      sendBack: "Retour",
      sendDone:
        "WhatsApp s'ouvre : choisissez-y votre conversation avec {name} et envoyez.",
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
      cloudAllowance:
        "Encore {remaining} analyses cloud sur {limit} aujourd'hui",
      cloudAllowanceOut:
        "Vous avez utilisé les analyses cloud du jour — nouvelles demain.",
      faq6Q:
        "Dois-je retirer quelque chose avant d'utiliser l'IA dans le cloud ?",
      faq6A:
        "Les noms, numéros de téléphone, e-mails, liens et numéros de compte (IBAN) sont remplacés automatiquement avant tout envoi. En revanche, les mots de passe, codes PIN et autres secrets écrits dans une conversation ne peuvent pas être détectés de façon fiable. Si votre conversation en contient, utilisez l'IA sur l'appareil, ou ouvrez d'abord « Voir exactement ce que recevrait l'IA dans le cloud » pour vérifier.",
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
        "Ce que la conversation ne montre pas : ce que vous êtes l'un pour l'autre, ce qui s'est passé en dehors. Les noms, numéros et liens sont retirés, comme dans la conversation.",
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
        "Importez votre conversation exportée et laissez l'IA la décrire : l'ambiance, le rôle et le style de chacun, votre façon d'échanger, vos sujets récurrents et vos meilleurs moments.",
      heroNote:
        "Anonymisée sur votre appareil avant qu'une IA ne la voie · Aperçu gratuit, sans compte · Ou tout sur votre appareil",
      chooseEyebrow: "Étape 2 · Votre rapport IA",
      chooseTitle: "Laissez l'IA lire votre conversation",
      chooseText:
        "Votre navigateur anonymise la conversation avant tout envoi. L'IA dans le cloud fonctionne sur n'importe quel téléphone et donne les réponses les plus fines. Vous préférez que rien ne quitte votre appareil ? Utilisez le mode privé ci-dessous.",
      privateTitle: "Mode privé",
      privateDownload:
        "Fonctionne sur cet appareil, environ {gb} Go à télécharger",
      privateDownloaded: "Fonctionne sur cet appareil, déjà téléchargé",
      privateUnavailable: "Fonctionne sur cet appareil, indisponible ici",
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
      lockedTitle: "Le rapport complet contient plus",
      lockedButton: "Débloquer le rapport complet",
      cloudConsent:
        "Les noms, numéros de téléphone, e-mails et liens sont remplacés avant l'envoi. Nous ne conservons pas votre conversation et le fournisseur ne s'en sert pas pour l'entraînement.",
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
        "L'IA peut mal interpréter le contexte et l'ironie. Voyez-y un regard amusant, pas un verdict.",
      tryCloud: "Comparer avec l'IA dans le cloud",
      coachTitle: "Demande à ton chat",
      coachText:
        "Pose n'importe quelle question sur ce chat et vois les messages sur lesquels repose chaque réponse. Ou colle un message que tu vas envoyer et obtiens une version plus calme et plus claire.",
      coachSuggestions: "Essaie de demander :",
      coachRead: "{messages} messages lus dans {conversations} conversations",
      coachSeeSent: "voir ce qui a été envoyé",
      coachSentNote:
        "Ta question et ces extraits ont été envoyés à OpenAI pour y répondre. Les noms ont d'abord été remplacés sur ton appareil ; le remplacement peut manquer des surnoms ou des noms écrits autrement.",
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
      coachSend: "Envoyer",
      coachThinking: "Je réfléchis à votre conversation…",
      coachNoteLocal:
        "Fonctionne sur ton appareil et se souvient des derniers messages.",
      coachNoteCloud:
        "Chaque message utilise une de tes analyses cloud du jour.",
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
      sampleOwnChat: "Essayer avec ma propre conversation",
      sampleYoursTitle: "À vous : que raconterait votre conversation ?",
      sampleYoursText:
        "Exportez votre conversation depuis WhatsApp en quelques gestes et choisissez le fichier. Votre première analyse est un aperçu gratuit, prêt en 20 secondes environ, et la conversation est anonymisée sur votre appareil avant qu'une IA ne la voie.",
      sampleYoursButton: "Choisir mon fichier de conversation",
      sampleYoursGuide: "Pas encore d'export ? Voici comment faire",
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
      coachPartOf: "Je fais partie de ce chat",
      coachGateHint:
        "C'est fait pour les chats auxquels tu participes. Si l'IA sait qui tu es, elle répond de ton point de vue.",
      coachSupportTitle_minor:
        "Ici, il faut un adulte de confiance, pas une IA.",
      coachSupportText_minor:
        "Si quelqu'un de moins de 18 ans reçoit des messages romantiques ou sexuels d'un adulte, ou qu'on lui demande de garder le secret, d'envoyer des photos ou de se voir, ce n'est jamais de sa faute. Garde les messages, parles-en à un adulte de confiance et appelle le 119 (gratuit, 24 h/24). Si quelqu'un est en danger maintenant, appelle le 17 ou le 112.",
      fullAnalyzer: "Voir toutes les statistiques et graphiques →",
      howEyebrow: "Comment ça marche",
      howTitle: "L'analyse par IA sans livrer votre conversation",
      howText:
        "Votre conversation est lue dans votre navigateur. Une IA ne voit jamais qu'un court résumé anonymisé.",
      how1Title: "Anonymisé sur votre appareil",
      how1Text:
        "Avant qu'une IA ne voie votre conversation, les noms deviennent « Person A », « Person B », et les numéros de téléphone, e-mails et liens sont supprimés. Les vrais noms ne réapparaissent que sur votre écran.",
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
      faq1Q:
        "Existe-t-il un analyseur de conversations WhatsApp par IA gratuit ?",
      faq1A:
        "Oui. L'IA dans le cloud vous offre un aperçu gratuit sans compte : le résumé, la réponse à votre question et un premier aperçu de chaque section. Le rapport complet dans le cloud fait partie de l'abonnement WhatsAnalyze. Le mode sur votre appareil est entièrement gratuit et sans compte : un petit modèle d'IA se télécharge une fois dans votre navigateur et analyse la conversation localement, sur les appareils capables de le faire tourner.",
      faq2Q: "Ma conversation est-elle envoyée quand j'utilise l'IA ?",
      faq2A:
        "Avec l'IA sur votre appareil, rien n'est envoyé. Avec l'IA dans le cloud, seuls des extraits anonymisés le sont : votre navigateur remplace d'abord les noms par des repères et supprime numéros, e-mails et liens, et vous pouvez voir exactement ce qui est envoyé avant de commencer. Nous ne le conservons pas et notre fournisseur d'IA ne s'en sert pas pour l'entraînement.",
      faq3Q: "Quels modèles d'IA utilisez-vous ?",
      faq3A:
        "Sur votre appareil : un petit modèle ouvert qui tourne dans votre navigateur via WebGPU — Qwen 3.5 (2B) sur ordinateur, Llama 3.2 (1B) sur téléphone. Dans le cloud : un modèle récent d'Anthropic (Claude) ou d'OpenAI (GPT), celui qui donne les meilleurs résultats du moment.",
      faq4Q: "Que me dit l'IA sur ma conversation ?",
      faq4A:
        "Un résumé et l'ambiance générale, le rôle et le style d'écriture de chacun, votre façon d'échanger (qui relance, équilibre, chaleur), vos sujets récurrents et quelques moments mémorables.",
      faq5Q:
        "Pourquoi l'IA locale ne fonctionne-t-elle pas sur mon téléphone ?",
      faq5A:
        "Elle a besoin de WebGPU et d'environ 1 Go de mémoire libre pour le modèle d'IA. Les iPhone récents (iOS 26 ou plus) et la plupart des téléphones Android récents avec Chrome en sont capables, les appareils plus anciens non ; fermer d'autres applications aide. L'IA dans le cloud fonctionne partout.",
      faq7Q: "Puis-je analyser une conversation WhatsApp avec ChatGPT ?",
      faq7A:
        "Vous pouvez coller ou importer une conversation exportée dans ChatGPT ou un autre chatbot, mais il la reçoit alors telle quelle : avec les vrais noms, les numéros de téléphone et tout le reste. WhatsAnalyze est fait pour exactement cela. Votre navigateur remplace noms, numéros, e-mails et liens avant qu'une IA ne voie la conversation, l'IA dans le cloud lit jusqu'à environ 10 000 messages d'un coup, et la réponse arrive sous forme de rapport sur l'ambiance, le rôle de chacun, votre façon d'échanger et ce qui revient. Ou gardez tout sur votre appareil avec l'IA locale.",
      faq8Q: "Comment fonctionne l'analyse de conversation par IA ?",
      faq8A:
        "Exportez la conversation dans WhatsApp (« Sans médias » suffit) et déposez ici le fichier .zip ou .txt. Votre navigateur le lit et l'anonymise. Choisissez une question, par exemple si vous lui plaisez ou qui fait le plus d'efforts, et où l'IA tourne : anonymisée dans le cloud, prête en 30 secondes environ, ou sur votre propre appareil. L'IA lit alors la conversation et rédige un rapport : un résumé, l'ambiance, le rôle de chacun, votre façon d'échanger, vos sujets récurrents et la réponse à votre question.",
      ctaTitle: "Prêt à voir votre conversation avec les yeux de l'IA ?",
      ctaButton: "Importer votre conversation",
      ctaNote: "Confidentiel par conception · Vous choisissez où tourne l'IA",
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
      heroNote:
        "100 % dans le navigateur · Aucun envoi sur serveur · Gratuit et open source",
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
        "Gratuit sur votre appareil · Sans compte · L'IA dans le cloud ne voit que des extraits anonymisés",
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
        "Si vous choisissez l'IA dans le cloud, aperçu gratuit compris, seuls des extraits anonymisés sont envoyés : noms remplacés ; numéros de téléphone, e-mails, liens et IBAN supprimés. Le fournisseur d'IA ne s'en sert pas pour entraîner ses modèles.",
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
        "Pas pour les statistiques ni pour l'IA sur l'appareil : elles fonctionnent dans votre navigateur et rien de ce qu'elles lisent ne quitte votre appareil. Par défaut, la conversation est conservée dans ce navigateur pour que vous puissiez y revenir ; vous pouvez choisir de ne pas la garder, ou l'oublier à tout moment. Si vous choisissez l'IA dans le cloud, seuls des extraits anonymisés sont envoyés (noms remplacés ; numéros de téléphone, e-mails, liens et IBAN supprimés), et notre fournisseur d'IA ne s'en sert pas pour l'entraînement. Avant de commencer, vous pouvez voir exactement ce qui serait envoyé.",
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
    courtEvidence: {
      mediaNotLoaded:
        "Vos fichiers multimédias ne sont pas chargés : la discussion a été restaurée depuis cette session du navigateur, qui ne conserve que les messages. Déposez à nouveau l'export .zip pour que l'index des pièces les inclue et calcule leur empreinte.",
      seoTitle:
        "Conversation WhatsApp comme preuve en justice – Export PDF clair – WhatsAnalyze",
      seoDescription:
        "Transformez un échange WhatsApp en un PDF chronologique propre avec chaque message et horodatage. 100 % dans le navigateur, sans envoi.",
      heroEyebrow: "Export de discussion certifié",
      heroTitle:
        '<span class="landing-hero__title-line">Votre chat.</span><span class="landing-hero__title-line">Noir sur blanc.</span>',
      heroSubtitle:
        "Transformez votre export WhatsApp en un PDF clair et chronologique : chaque message, chaque expéditeur, chaque horodatage. Créé entièrement sur votre appareil.",
      heroCta: "Créer votre PDF",
      heroNote: "Aperçu gratuit · Sans inscription · Sans envoi sur un serveur",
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
        "Chaque intervention est numérotée et mentionne l'expéditeur ainsi que la date et l'heure à la seconde près.",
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
        "Mon avocat a apprécié la clarté du PDF. Bien plus percutant que des dizaines de captures d'écran décousues.",
      quote1Author: "Utilisateur vérifié, procédure de garde",
      quote2Text:
        "En 5 minutes, 2 ans de messages étaient mis en page proprement avec les dates et les heures. Un gain de temps inestimable.",
      quote2Author: "Utilisatrice vérifiée, recouvrement de créance",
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
      faqCostQ: "Combien ça coûte ?",
      faqCostA:
        "Analyser ta conversation et prévisualiser le PDF est gratuit. Télécharger le document complet est un achat unique de {price} — sans abonnement ni compte.",
      ctaTitle: "Prêt à créer votre dossier de preuves ?",
      ctaButton: "Créer le PDF maintenant",
      ctaNote:
        "100 % confidentiel dans votre navigateur · Sans compte · Aperçu gratuit",
      disclaimer:
        "WhatsAnalyze est un projet indépendant et open source, sans lien avec WhatsApp ou Meta.",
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
      seoTitle: "What Brandon Thinks est-il sûr ? Prix, codes et alternative",
      seoDescription:
        "What Brandon Thinks est-il sûr, quel est son prix, y a-t-il une version gratuite ou un code promo ? Réponses tirées de ses pages, avec l'IA de WhatsAnalyze.",
      heroTitle:
        "Brandon lit votre conversation sur ses serveurs. Nous la lisons sur votre téléphone, gratuitement.",
      heroSubtitle:
        "Obtenez une lecture de votre conversation WhatsApp par l'IA (l'ambiance, le rôle de chacun, qui fait le plus d'efforts, vos sujets récurrents) sans payer par rapport et sans envoyer votre conversation sur le serveur de qui que ce soit.",
      heroCta: "Essayer l'analyse IA gratuite",
      heroNote:
        "IA gratuite sur votre appareil · Sans compte · Votre conversation ne quitte jamais votre appareil",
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
        "Oui : noms, numéros, e-mails et liens sont remplacés sur votre appareil",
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
        "Pour l'IA dans le cloud, votre navigateur transforme d'abord les noms en « Person A » et « Person B » et retire numéros, e-mails, liens et IBAN. Vous voyez exactement ce qui est envoyé avant de commencer.",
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
        "Si vous choisissez l'IA cloud, les noms deviennent « Personne A » et « Personne B » et les numéros, e-mails et liens sont retirés d'abord. Les noms ne sont rétablis que sur votre appareil.",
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
        "Pour vos demandes de visa et entretiens d'immigration : transformez votre historique de chat en une preuve évidente d'une relation sincère et continue.",
      heroCta: "Créer votre PDF",
      heroNote: "Aperçu gratuit · Sans compte · Sans envoi sur un serveur",
      uploadTitle: "Déposez votre export. Téléchargez votre preuve.",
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
      faqCostQ: "Combien ça coûte ?",
      faqCostA:
        "Analyser ta conversation et prévisualiser le PDF est gratuit. Télécharger le document complet est un achat unique de {price} — sans abonnement ni compte.",
      ctaTitle: "Prêt à prouver votre histoire d'amour ?",
      ctaButton: "Créer le rapport maintenant",
      ctaNote:
        "100 % dans votre navigateur · Sans inscription · Aperçu gratuit",
      disclaimer:
        "WhatsAnalyze est un projet indépendant sans affiliation avec les autorités d'immigration, WhatsApp ou Meta.",
    },
    pageNameCourt: "Chats WhatsApp comme preuve en justice",
    pageNameRelationship: "Prouver votre relation avec vos chats",
    pageNameInactivity: "Suivi d'inactivité et dernier message",
    toolsMessageCounter: {
      seoTitle: "Compteur de messages et de lignes WhatsApp – WhatsAnalyze",
      seoDescription:
        "Comptez les messages, lignes et caractères de votre chat WhatsApp. Découvrez qui écrit le plus et votre jour le plus actif, 100 % privé.",
      ogTitle: "Compteur de messages et de lignes WhatsApp – WhatsAnalyze",
      ogDescription:
        "Compteur WhatsApp rapide et 100 % privé. Découvrez qui envoie le plus de messages et vos records de discussion.",
      heroEyebrow: "Outil WhatsApp gratuit",
      heroTitle: "Compteur de messages et de lignes WhatsApp",
      heroSubtitle:
        "Découvrez le volume total de messages, le nombre de lignes et qui participe le plus à vos échanges.",
      heroNote:
        "100 % dans le navigateur · Aucun envoi sur serveur · Gratuit et open source",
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
      heroSubtitle:
        "Quand on a l'impression que chaque conversation part de soi, la discussion peut montrer ce qu'il en est vraiment : qui commence, et à quelle vitesse chacun répond. Côte à côte, calculé sur votre appareil.",
      heroNote:
        "Gratuit · Sans compte · Les chiffres ne quittent pas votre appareil",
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
        "Avec l'IA sur l'appareil, votre discussion ne quitte jamais votre appareil. L'aperçu cloud gratuit n'envoie que des extraits anonymisés (noms remplacés ; numéros de téléphone, e-mails, liens et IBAN supprimés), et le fournisseur d'IA ne s'en sert pas pour entraîner ses modèles.",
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
        "Pas pour les chiffres : ils sont calculés dans votre navigateur. Par défaut, votre discussion est enregistrée uniquement sur cet appareil, et vous pouvez annuler cela. Si vous interrogez l'IA, avec l'IA sur l'appareil tout reste sur votre appareil, et l'aperçu cloud gratuit n'envoie que des extraits anonymisés (noms remplacés ; numéros de téléphone, e-mails, liens et IBAN supprimés). Le fournisseur d'IA ne s'en sert pas pour l'entraînement.",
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
        "Analysez le volume total de mots, la richesse du vocabulaire, les messages les plus longs et les mots emblématiques de vos échanges.",
      heroNote:
        "100 % dans le navigateur · Aucun envoi sur serveur · Gratuit et open source",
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
      heroNote:
        "Gratuit · Sans compte · Les chiffres sont calculés sur votre appareil",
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
      limitsTitle:
        "Des réponses plus lentes ont souvent des raisons ordinaires",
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
        "Seuls des extraits anonymisés sont envoyés : les noms sont remplacés, et les numéros de téléphone, e-mails, liens et numéros de compte (IBAN) sont supprimés. Le fournisseur d'IA ne s'en sert pas pour entraîner ses modèles.",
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
        "Non. Les chiffres de cette page sont calculés dans votre navigateur, sur votre appareil. La conversation est enregistrée sur cet appareil pour que vous puissiez la rouvrir plus tard, et vous pouvez choisir de ne pas la garder, ou l'oublier, à tout moment. Ce n'est que si vous choisissez l'IA dans le cloud, aperçu gratuit compris, que des extraits anonymisés sont envoyés : noms remplacés, numéros de téléphone, e-mails, liens et numéros de compte (IBAN) supprimés. Le fournisseur d'IA ne s'en sert pas pour entraîner ses modèles.",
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
      seoTitle:
        "Heures de pointe et carte thermique 24h WhatsApp – WhatsAnalyze",
      seoDescription:
        "Analysez les heures les plus actives de vos chats WhatsApp sur 24h. Comparez jour et nuit 100 % confidentiel dans votre navigateur.",
      ogTitle:
        "Heures de pointe et carte thermique 24h WhatsApp – WhatsAnalyze",
      ogDescription:
        "Découvrez les heures les plus actives et la répartition jour/nuit de vos échanges sans téléversement.",
      heroEyebrow: "Outil WhatsApp gratuit",
      heroTitle: "Heures de pointe et carte thermique 24h WhatsApp",
      heroSubtitle:
        "Découvrez à quel moment de la journée vos échanges sont les plus animés. Comparez les habitudes de jour et de nuit en un coup d'œil.",
      heroNote:
        "100 % dans le navigateur · Aucun envoi sur serveur · Gratuit et open source",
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
      navLabel: "Quoi répondre ?",
      seoTitle:
        "Quoi répondre ? De l'aide pour votre réponse WhatsApp – WhatsAnalyze",
      seoDescription:
        "Vous ne savez pas quoi répondre à ce message ? Une IA qui a lu votre conversation WhatsApp transforme votre brouillon en une réponse plus calme et plus claire, dans votre style. Gratuit sur les appareils compatibles.",
      ogTitle: "Quoi répondre ? De l'aide pour votre réponse WhatsApp",
      ogDescription:
        "Importez votre conversation WhatsApp et obtenez de l'aide pour répondre : une version plus calme et plus claire de ce que vous voulez dire, par une IA qui a lu votre conversation.",
      heroEyebrow: "De l'aide pour répondre",
      heroTitle: "Quoi répondre ?",
      heroSubtitle:
        "Le message est là et vous ne savez pas comment répondre. Importez votre conversation : une IA qui l'a lue vous aide à trouver les mots. Écrivez ce que vous voulez dire et recevez une version plus calme et plus claire, dans votre style, avec une note qui explique pourquoi.",
      heroNote:
        "Gratuit sur votre appareil, si votre navigateur le permet · Quelques réponses cloud gratuites par jour · Plus avec Pro",
      continueButton: "Obtenir de l'aide pour répondre avec cette conversation",
      offerChat: "De l'aide pour répondre à {name}",
      offerGroup: "De l'aide pour répondre dans {name}",
      exampleEyebrow: "Un exemple",
      exampleTitle: "À quoi ressemble l'aide",
      exampleText:
        "Tom réécrit après une semaine de silence. Le premier brouillon de Mia dit ce qu'elle ressent, avec une pique. Le coach garde le ressenti et enlève la pique.",
      exampleBadge: "Exemple · Mia et Tom sont fictifs",
      exampleIncoming:
        "Désolé d'avoir été si silencieux cette semaine, le travail m'a débordé. Toujours partante pour samedi ?",
      exampleDraft: "Ah, tu es encore en vie. Ouais, si tu veux.",
      exampleReply:
        "Contente d'avoir de tes nouvelles ! Honnêtement, tu m'as manqué cette semaine. Samedi, ça me va, au même endroit que d'habitude ?",
      exampleWhy:
        "Pourquoi : ton brouillon dit que tu t'es sentie mise de côté, et ça mérite d'être dit. Dans votre conversation, Tom s'ouvre quand tu dis ce que tu ressens, alors que le sarcasme a souvent été suivi d'une journée de silence. Ainsi, ton message reste, et il a quelque chose à quoi répondre.",
      showEyebrow: "Ce que votre conversation peut montrer",
      showTitle: "Une aide qui sait comment vous vous parlez",
      showText:
        "Le coach IA s'appuie sur votre conversation, pas sur un modèle tout fait : des extraits anonymisés et la lecture de l'IA sous laquelle il s'ouvre.",
      show1Title: "Votre façon d'écrire",
      show1Text:
        "La lecture décrit le ton de votre conversation et la façon dont chacun écrit, pour qu'une suggestion ressemble à votre conversation.",
      show2Title: "Votre brouillon, plus calme et plus clair",
      show2Text:
        "Écrivez ce que vous voulez dire. Le coach garde ce que vous voulez exprimer et vous le rend plus calme et plus clair, dans votre style.",
      show3Title: "Une note sur le pourquoi",
      show3Text:
        "Chaque suggestion est suivie d'une courte note sur ce qui a changé et pourquoi, d'après la façon dont votre conversation se passe d'habitude.",
      show4Title: "Des questions sur le message",
      show4Text:
        "Vous ne savez pas ce qu'un message veut dire ? Demandez. Le coach renvoie à des moments de votre conversation, et il est conçu pour le dire quand la conversation ne répond pas.",
      stepsEyebrow: "Comment y arriver",
      stepsTitle: "De votre conversation à une réponse",
      step1Title: "Importez votre conversation",
      step1Text:
        "Exportez la conversation depuis WhatsApp sans médias, une fois arrivé le message auquel vous voulez répondre, puis déposez-la ci-dessus. Elle est lue dans votre navigateur.",
      step2Title: "Obtenez une lecture",
      step2Text:
        "Le coach s'affiche sous une analyse IA de votre conversation. Utilisez-le gratuitement sur votre appareil, si votre navigateur le permet, ou dans le cloud : l'aperçu gratuit inclut quelques réponses gratuites du coach par jour, et Pro vous en donne plus.",
      step3Title: "Posez une question ou écrivez un brouillon",
      step3Text:
        "Sous la lecture, choisissez « {reply} », écrivez ce que vous aimeriez dire et recevez une version plus calme et plus claire. Ou choisissez « {ask} » pour parler d'abord du message.",
      plansTitle: "Ce qui est gratuit, et ce qui demande Pro",
      plan1Title: "Sur votre appareil : gratuit",
      plan1Text:
        "La lecture et le coach tournent dans votre navigateur après un téléchargement unique du modèle, et rien ne quitte votre appareil. Il faut WebGPU : un ordinateur récent, la plupart des Android récents avec Chrome, ou un iPhone sous iOS 26 ou plus récent. Le modèle est petit, ses réponses sont donc plus simples.",
      plan2Title: "Aperçu gratuit dans le cloud",
      plan2Text:
        "Un aperçu de l'analyse par une IA plus puissante, à partir d'extraits anonymisés, avec quelques réponses gratuites du coach par jour.",
      plan3Title: "Pro : {price} par mois",
      plan3Text:
        "La lecture complète et le coach dans le cloud, sur n'importe quel téléphone. Chaque message au coach compte pour une des analyses cloud du jour.",
      ownWordsEyebrow: "Vos mots",
      ownWordsTitle: "Envoyez-la avec vos propres mots",
      ownWordsText:
        "Une suggestion est un point de départ, pas un texte à recopier. On remarque quand un message ne ressemble pas à la personne qui l'envoie, et une réponse qui semble écrite par une machine peut être reçue autrement. Gardez ce qui aide, changez ce qui ne vous ressemble pas, et envoyez-la comme vous la diriez.",
      limitsEyebrow: "Des limites honnêtes",
      limitsTitle: "Ce qu'il ne peut pas faire",
      limit1Title: "Des tendances, pas des verdicts",
      limit1Text:
        "Le coach peut dire comment votre conversation se passe d'habitude. Il ne peut pas savoir ce que l'autre personne ressent, ni ce qu'elle fera ensuite.",
      limit2Title: "Seulement ce qui a été écrit",
      limit2Text:
        "L'IA lit des extraits de toute la conversation, toujours avec les messages les plus récents. Elle ne lit ni les messages vocaux, ni les photos, ni les stickers, et le modèle sur l'appareil lit moins que celui du cloud.",
      limit3Title: "Une conversation courte en dit peu",
      limit3Text:
        "Avec peu de messages, il y a peu sur quoi s'appuyer, et les suggestions se rapprochent de conseils généraux.",
      limit4Title: "L'IA se trompe aussi",
      limit4Text:
        "Elle peut passer à côté de l'ironie, des blagues entre vous ou de tout ce qui s'est passé en dehors de la conversation. C'est vous qui connaissez le mieux votre situation.",
      privacyEyebrow: "Privé par défaut",
      privacyTitle: "Votre conversation reste la vôtre",
      privacyText:
        "Une conversation exportée contient aussi les messages de l'autre personne, elle est donc traitée avec soin.",
      privacy1Title: "Enregistrée uniquement sur cet appareil",
      privacy1Text:
        "Votre conversation est enregistrée dans ce navigateur pour que vous puissiez y revenir, jamais sur nos serveurs. Vous n'en voulez pas ? Choisissez « {dontKeep} » sous la zone d'import.",
      privacy2Title: "L'IA sur l'appareil reste sur l'appareil",
      privacy2Text:
        "Avec l'IA gratuite sur votre appareil, votre conversation, sa lecture et ce que vous écrivez au coach ne quittent jamais votre appareil.",
      privacy3Title: "Anonymisé pour le cloud",
      privacy3Text:
        "L'IA dans le cloud ne reçoit que des extraits anonymisés et ce que vous écrivez au coach : les noms de la conversation sont remplacés, les numéros de téléphone, e-mails, liens et IBAN supprimés. Le fournisseur d'IA ne s'en sert pas pour l'entraînement.",
      supportEyebrow: "Quand c'est grave",
      supportTitle: "Certains messages demandent plus qu'une bonne réponse",
      supportText:
        "Si votre conversation ou votre question évoque des violences, des menaces ou l'automutilation, le coach n'écrit pas de réponse : il affiche des ressources d'aide. Il ne repère pas tout, alors si vous ne vous sentez pas en sécurité, demandez de l'aide maintenant.",
      supportDevice:
        "Sur un appareil partagé, choisissez « {dontKeep} » sous la zone d'import pour que la conversation ne soit pas gardée dans ce navigateur. Une conversation enregistrée peut être oubliée à tout moment depuis « {saved} ».",
      faqTitle: "Questions sur l'aide pour répondre",
      faq1Q: "Une IA peut-elle me dire quoi répondre ?",
      faq1A:
        "Elle peut vous aider à y arriver. Écrivez une première version de ce que vous voulez dire, et le coach vous la rend plus calme et plus claire, dans votre style et le ton habituel de votre conversation, avec une courte note sur ce qui a changé. Ou interrogez-le d'abord sur le message. La réponse reste la vôtre : changez ce qui ne vous ressemble pas avant de l'envoyer.",
      faq2Q: "Est-ce gratuit ?",
      faq2A:
        "Oui. Sur votre appareil, l'analyse et le coach fonctionnent gratuitement dans le navigateur, s'il prend en charge WebGPU. Dans le cloud, l'aperçu gratuit montre une partie de l'analyse et inclut quelques réponses gratuites du coach par jour, sur n'importe quel téléphone. Avec Pro ({price} par mois), vous avez l'analyse complète et plus de réponses du coach chaque jour.",
      faq3Q: "L'IA voit-elle le message que je viens de recevoir ?",
      faq3A:
        "Seulement s'il est dans votre export : exportez donc la conversation après l'arrivée du message. L'IA lit des extraits de toute la conversation et inclut toujours les messages les plus récents. Si vous avez enregistré la conversation avant l'arrivée du message, exportez-la à nouveau. Vous pouvez aussi coller le message dans votre question.",
      faq4Q: "Ma conversation est-elle envoyée quelque part ?",
      faq4A:
        "Votre conversation est lue dans votre navigateur et enregistrée uniquement sur cet appareil, ce que vous pouvez annuler. Avec l'IA sur l'appareil, rien ne le quitte. Avec l'IA dans le cloud, seuls des extraits anonymisés et ce que vous écrivez au coach sont envoyés : les noms de la conversation sont remplacés, les numéros de téléphone, e-mails, liens et IBAN supprimés. Le fournisseur d'IA ne s'en sert pas pour l'entraînement.",
      faq5Q: "Le coach se souvient-il de notre échange ?",
      faq5A:
        "Si la conversation est enregistrée sur cet appareil, l'échange est gardé avec la lecture qu'il suivait, et il est encore là quand vous revenez. Si vous oubliez la conversation, l'échange part avec elle.",
      faq6Q: "Et si le message parle de quelque chose de grave ?",
      faq6A:
        "Si votre conversation ou votre question évoque des violences, des menaces ou l'automutilation, le coach n'écrit pas de réponse : il affiche des ressources d'aide. Si vous ou quelqu'un d'autre êtes en danger, appelez tout de suite le numéro d'urgence local (112).",
      ctaTitle: "Trouvez les mots, puis faites-les vôtres",
      ctaButton: "Importer ma conversation",
      ctaNote:
        "Lue dans votre navigateur · Enregistrée uniquement sur cet appareil, si vous le voulez",
      disclaimer:
        "WhatsAnalyze est un projet indépendant, sans lien avec WhatsApp ni Meta. Les suggestions du coach servent à réfléchir et ne sont pas un conseil professionnel.",
    },
    pageNameMessages: "Compteur de messages et de lignes WhatsApp",
    pageNameWords: "Compteur de mots et de vocabulaire WhatsApp",
    pageNameHeatmap: "Heures de pointe et carte thermique 24h WhatsApp",
  },
  it: {
    // The document title is the one piece of every page that was never
    // localised: /de/ and /fr/ shipped English titles into Google's index.
    seo: {
      homeTitle: "WhatsAnalyze - L'analizzatore di chat WhatsApp",
      homeDescription:
        "L'analizzatore WhatsApp più popolare. Scopri le statistiche delle tue chat ed esporta la conversazione in PDF senza caricare i tuoi dati.",
      exportGuideTitle:
        "Esportare una chat WhatsApp: iPhone, Android, Web e PDF",
      exportGuideDescription:
        "Esporta una chat WhatsApp su iPhone, Android, WhatsApp Web, Windows o Mac: cosa fa «Esporta chat», se l'altra persona lo scopre e cosa fare se l'opzione manca.",
      pdfGuideTitle: "Esportare una chat WhatsApp in PDF, con le foto",
      pdfGuideDescription:
        "Trasforma una chat WhatsApp esportata in un PDF con tutti i messaggi, le foto e le statistiche. Creato nel tuo browser, senza caricare nulla. Anteprima gratuita.",
      signalTitle: "WhatsAnalyze - Come passare da WhatsApp a Signal",
      signalDescription:
        "Passa da WhatsApp a Signal, trasferisci le chat di gruppo e crea backup.",
    },
    exportGuidePage: {
      heroCta: "Già esportata? Apri la tua chat",
      checkedNote:
        "Passaggi verificati sul Centro assistenza di WhatsApp il {date}",
      phoneTitle: "Passo per passo su iPhone e Android",
      explainerCta: "Hai il file? Aprilo qui",
      computerLink: "Dal computer? I passaggi per WhatsApp Web, Windows e Mac",
      nextEyebrow: "Passo successivo",
      nextTitle: "Apri qui la tua esportazione",
      nextText:
        "Trascina qui il file .zip o .txt. Viene letto nel tuo browser, non caricato. Poi scegli cosa vuoi vedere.",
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
      heroSubtitle:
        "La tua chat come appare sul telefono, in un PDF da stampare, conservare o inviare. Scegli iPhone o Android, chiaro o scuro, o uno stile che risparmia inchiostro. Creato nel tuo browser, senza caricare nulla.",
      heroCta: "Crea il mio PDF",
      heroNote:
        "Anteprima gratuita · PDF completo a {price} una tantum · Nessun account",
      exampleAlt: "Pagine di un PDF creato da una chat WhatsApp di esempio",
      uploadTitle: "Trascina l'esportazione, ottieni il PDF",
      uploadText:
        "Apri un’esportazione da WhatsApp, Signal, Telegram, Facebook Messenger o Instagram. Il PDF viene creato nel browser.",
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
      cover: {
        eyebrow: "Chat WhatsApp",
        messages: "messaggi",
        days: "giorni",
        people: "persone",
        badge: "Anteprima gratuita · primi {count} messaggi",
        footer:
          "Creato nel tuo browser con WhatsAnalyze. La tua chat non è mai stata caricata.",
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
          "Su WhatsAnalyze tutto funziona nel tuo browser. Le tue chat non vengono mai caricate.",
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
      privacyTitle: "Privato per scelta",
      privacyText:
        "La tua chat viene letta nel tuo browser. Per l'IA, nomi, numeri di telefono, email e link vengono sostituiti prima di qualsiasi invio. Non conserviamo la tua chat e il fornitore di IA non la usa per l'addestramento.",
      compareTitle: "Anteprima gratuita o Pro",
      compareFree: "Anteprima",
      comparePro: "Pro",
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
      verifySuccess: "Abbonamento verificato con successo!",
      errorMissingFields: "Inserisci email e ID abbonamento.",
      errorVerifyFailed: "Non è stato possibile verificare l'abbonamento.",
      errorUnexpected: "Si è verificato un errore imprevisto.",
      errorCheckout: "Impossibile avviare il pagamento. Riprova.",
      errorPortalMissing: "Email o ID abbonamento mancante.",
      errorPortalFailed: "Impossibile aprire il portale clienti.",
    },
    wrappedAiTeaser: {
      text: "Scegli una domanda e carica la stessa esportazione della chat nella pagina successiva.",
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
    known: "Conosciuto da:",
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
    analyzeInSeconds: "Analizza la tua chat WhatsApp in pochi secondi",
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
    pdfStyleCourtHint:
      "Trascrizione sobria in bianco e nero con hash di integrità, indice degli allegati e spazio per la firma: per tribunali e autorità.",
    pdfStyleCourtFeature1:
      "Righe numerate con marche temporali esatte (AAAA-MM-GG HH:mm:ss)",
    pdfStyleCourtFeature2:
      "Impronta SHA-256 del file esportato sulla copertina",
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
      "Sì. Le statistiche vengono calcolate nel tuo browser e la tua chat viene salvata solo su questo dispositivo, così puoi tornarci. Non viene mai salvata sui nostri server. Solo due cose lasciano il tuo dispositivo, e solo se lo scegli tu: l’IA nel cloud riceve un estratto anonimizzato (nomi sostituiti, numeri di telefono, email e link rimossi) e un link di condivisione conserva una copia cifrata dei risultati, mai la chat. Puoi dimenticare le chat salvate in qualsiasi momento e controllare il codice open-source su GitHub.",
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
    fileDrop: "Trascina ora il file!",
    fileDone: "<strong>Fatto!</strong> Guarda l'analisi qui sotto.",
    fileSuccess: "<strong>Trascina</strong> o <strong>seleziona</strong>",
    fileSelect:
      '<strong style="text-decoration: underline">Seleziona </strong>',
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
      "L'informativa legale e la privacy policy qui sotto sono gli originali tedeschi giuridicamente vincolanti, come richiesto dalla legge tedesca. I termini di servizio sono in inglese.",
    consent: {
      title: "Cookie di analisi",
      text: "Possiamo usare Google Analytics per capire come viene usato il sito? Imposta cookie e invia dati di utilizzo a Google, anche negli USA. Mai il contenuto delle tue chat. Puoi cambiare idea da «Impostazioni cookie», in fondo alla pagina.",
      policyLink: "Informativa sulla privacy",
      accept: "Accetta",
      reject: "Rifiuta",
      settings: "Impostazioni cookie",
      currentGranted: "Attualmente: accettati.",
      currentDenied: "Attualmente: rifiutati.",
    },
    aboutPoints:
      "Siamo un gruppo di <b>amici universitari</b>. Di recente abbiamo tutti abbandonato WhatsApp e volevamo analizzare come si sono evolute le nostre chat nel corso degli anni. <br /> <br /> Essendo <b>studenti di Informatica</b> paranoici che pensano di poter fare tutto meglio, naturalmente abbiamo voluto costruire una soluzione noi stessi, dove <b>nessun dato personale</b> viene condiviso o reso pubblico.",
    exampleGraphSubtitle1:
      "John e Jane probabilmente scrivono di più alle 4 di mattina...",
    exampleGraphSubtitle2:
      "...e John scrive un po' di più in generale rispetto a Jane.",
    pdfCustomizeTitle: "Vuoi un altro stile?",
    pdfCustomizeLink:
      "Personalizza questo PDF: stili, font, copertina e altro →",
    pdfMadeLocally:
      "Creato su questo dispositivo: la tua chat non viene mai caricata.",
    pdfStatusCharts: "Disegno dei tuoi grafici…",
    voicePage: {
      title: "Trascrivi i messaggi vocali delle tue chat",
      description:
        "Trascrivi i messaggi vocali di WhatsApp, Signal, Telegram, Facebook Messenger e Instagram con Pro. Leggi le trascrizioni nell’anteprima e salvale nel PDF.",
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
    purchaseConfirming:
      "Pagamento ricevuto: stiamo confermando il tuo acquisto…",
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
    pdfSaveReadyHint:
      "Il tuo PDF è pronto: tocca di nuovo, poi «Salva su File».",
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
    shareWithFriends:
      "Condividili con i tuoi amici, tutto gratis solo per te ❤️️",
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
      "Guarda com'è la nostra chat! Analizza anche la tua — non lascia mai il tuo telefono.",
    sharedHighlightsLoading: "Apertura dell'analisi condivisa…",
    sharedHighlightsMissing: "Questa analisi non è disponibile",
    sharedHighlightsErrorText:
      "Il link potrebbe essere incompleto o l'analisi potrebbe essere stata rimossa.",
    sharedHighlightsCtaTitle: "Curioso della tua chat?",
    sharedHighlightsCtaText:
      "Analizzala direttamente nel browser. I tuoi messaggi non vengono mai caricati.",
    sharedHighlightsCtaButton: "Analizza la mia chat",
    socialCardOverviewKicker: "La nostra chat",
    socialCardOverviewTitle: "Tutta la storia in numeri",
    socialCardMessages: "Messaggi",
    socialCardDays: "Giorni",
    socialCardPeople: "Persone",
    socialCardPerDay: "Al giorno",
    socialCardDuelKicker: "La sfida",
    socialCardDuelTitle: "Chi parla di più?",
    socialCardVoiceNotes: "Note vocali",
    socialCardClockKicker: "A tutte le ore",
    socialCardClockTitle: "Nottambulo vs. mattiniero",
    socialCardNightOwl: "Nottambulo",
    socialCardEarlyBird: "Mattiniero",
    socialCardEmojiKicker: "Podio delle emoji",
    socialCardEmojiTitle: "Emoji più usate",
    socialCardWordsKicker: "Parole tipiche",
    socialCardWordsTitle: "Parole che usano solo loro",
    lookingFor: "Cercando",
    pdfDownload: "Download PDF",
    loadingMedia:
      "Caricamento dei tuoi <span>immagini</span>, <span>video</span> e <span>documenti</span>",
    downloadFreePreviewPDF: "Scarica <b>anteprima gratuita</b> PDF",
    downloadFullChatPDF: "Scarica <b>l'intera chat</b> in PDF",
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
    freeTierDescription:
      "Risultati limitati e un download anteprima una tantum.",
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
        "Scopri singoli strumenti veloci e al 100% privati per WhatsApp. Dal monitoraggio dell'inattività al conteggio dei messaggi e tempi di risposta, tutto nel browser.",
      ogTitle: "Strumenti e utilità per WhatsApp – WhatsAnalyze",
      ogDescription:
        "Strumenti dedicati per WhatsApp. Scopri chi ha inviato l'ultimo messaggio e analizza le pause senza inviare dati.",
      heroEyebrow: "Strumenti e utilità per WhatsApp",
      heroTitle: "Strumenti dedicati per le tue chat di WhatsApp",
      heroSubtitle:
        "Utilità rapide e mirate eseguite direttamente nel browser. Rispondi a domande specifiche sulle tue conversazioni senza caricare dati su server e nella massima privacy.",
      heroCta: "Apri il tracker di inattività",
      heroNote:
        "100% nel browser · Nessun caricamento su server · Gratuito e open source",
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
      openTool: "Apri strumento",
      comingSoon: "In arrivo",
      sectionPillarsEyebrow: "Privacy fin dalla progettazione",
      sectionPillarsTitle:
        "Perché gli strumenti solo locali fanno la differenza",
      sectionPillarsText:
        "Le tue conversazioni personali sono riservate. Per questo non trasmettiamo mai i tuoi dati su reti esterne.",
      pillar1Title: "100% privacy nel browser",
      pillar1Text:
        "Nessun testo, data o file multimediale viene mai inviato a un server. Tutto viene elaborato sul tuo dispositivo.",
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
    },
    homeLanding: {
      // The hero title; {messenger} is heroMessenger, a line of its own
      // that names each supported app in turn
      // (components/landing/MessengerWord.vue).
      heroTitle: "Analizza la tua {messenger} in pochi secondi",
      heroMessenger: "chat {messenger}",
      worksWith: "Funziona con",
      howToExport: "Come esportare una chat {messenger}",
      wrappedButton: "Guarda la tua storia",
      wrappedNav: "Wrapped — La chat come storia",
      heroEyebrow: "Analizzatore di chat WhatsApp",
      heroSubtitle:
        "Carica l'esportazione della tua chat e scopri chi scrive di più, quando scrivete e di cosa. Tutto viene letto nel tuo browser: niente viene caricato.",
      resultsEyebrow: "La tua chat",
      resultsTitle: "La tua analisi",
      sampleResultsTitle: "Analisi della chat di esempio",
      sampleOwnChat: "Prova con la tua chat",
      previewEyebrow: "Cosa ottieni",
      previewTitle: "Grafici che raccontano la storia della tua chat",
      previewText:
        "Messaggi per ora, quota di conversazione, nuvole di parole e curiosità. È una chat vera, analizzata esattamente come lo sarà la tua.",
      wrappedEyebrow: "Novità di quest'anno",
      pdfEyebrow: "Esportazione PDF",
      pdfText:
        "Trasforma l'intera conversazione in un documento pulito e stampabile: prima le statistiche, poi ogni messaggio.",
      pressTitle: "Scelto dalla stampa e da chi ci legge",
      faqEyebrow: "Da sapere",
      aboutEyebrow: "Chi siamo",
      ctaTitle: "Pronto a vedere la tua chat?",
    },
    metaJsonRequired:
      "Scegli JSON quando richiedi l’esportazione da Facebook, Messenger o Instagram, poi apri il file JSON o ZIP.",
    telegramJsonRequired:
      "Scegli il formato JSON in Telegram Desktop e carica result.json o la cartella di esportazione in ZIP.",
    toolDropzone: {
      localEngine: "MOTORE LOCALE NEL BROWSER",
      zeroCloud: "NESSUN INVIO AL CLOUD",
      private: "100% PRIVATO",
      aiCloud: "IA CLOUD: SOLO ANONIMIZZATO",
      aiTraining: "NON USATO PER L’ADDESTRAMENTO",
      dropTitle: "Trascina qui l'esportazione della tua chat WhatsApp",
      dropSubtitle:
        "Esportazioni di WhatsApp, Signal, Telegram, Facebook Messenger e Instagram",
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
    },
    chatChooser: {
      title: "Quale chat?",
      intro:
        "Questa esportazione contiene più chat. Scegli quella da aprire: resta su questo dispositivo.",
      messages: "{count} messaggi",
    },
    library: {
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
      headerButton: "Le tue chat su questo dispositivo",
      panelTitle: "Salvate su questo dispositivo",
      panelIntro:
        "Le tue chat restano in questo browser, così puoi tornarci senza caricarle di nuovo. Non lasciano mai questo dispositivo e non vengono mai salvate sui nostri server.",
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
    askAiCard: {
      title: "Chiedi all'IA di questa chat",
      text: "Oltre i numeri: lascia che l'IA legga questa chat e risponda alla tua domanda. Prima viene anonimizzata sul tuo dispositivo, senza un nuovo caricamento.",
    },
    // The lens card on the analyzer results (components/charts/ResultsLenses.vue)
    resultsLenses: {
      title: "Guarda più da vicino",
      text: "Calcolato dall'ora di invio di ogni messaggio, sul tuo dispositivo.",
    },
    toolsAi: {
      // A reading sent to the other person in the chat (AiSendReading.vue, AiSentReading.vue)
      sendTitle: "Invia questa analisi a {name}",
      sendTitleAnyone: "Invia questa analisi all'altra persona",
      sendText:
        "Parla di come vi parlate tutti e due, non di una sola parte, quindi puoi condividerla. L'altra persona vede esattamente questa analisi e poi può ottenere la sua.",
      sendWho: "Chi di loro sei tu?",
      sendButton: "Invia a {name}",
      sendButtonAnyone: "Invia questa analisi",
      sendPreparing: "Creo il link privato…",
      sendPreviewMessage: "Il tuo messaggio WhatsApp per {name}",
      sendPreviewPage: "Cosa vede {name} aprendo il link",
      sendWhatsApp: "Invia su WhatsApp",
      sendBack: "Indietro",
      sendDone:
        "WhatsApp si sta aprendo: scegli lì la tua chat con {name} e invia.",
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
      cloudAllowance:
        "Ti restano {remaining} analisi nel cloud su {limit} oggi",
      cloudAllowanceOut:
        "Hai usato le analisi nel cloud di oggi: domani ne avrai di nuove.",
      faq6Q: "Devo rimuovere qualcosa prima di usare l'IA nel cloud?",
      faq6A:
        "Nomi, numeri di telefono, e-mail, link e numeri di conto (IBAN) vengono sostituiti automaticamente prima di qualsiasi invio. Password, PIN e altri dati segreti scritti in una chat però non si possono riconoscere in modo affidabile. Se la tua chat ne contiene, usa l'IA sul dispositivo, oppure apri prima «Vedi esattamente cosa riceverebbe l'IA nel cloud» e controlla.",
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
        "Ciò che la chat non mostra, come chi siete l'uno per l'altro o cosa è successo fuori dalla chat. Nomi, numeri e link vengono rimossi, come nella chat.",
      progressKeepOpen:
        "Tieni aperta questa pagina: cambiando app l'IA si mette in pausa.",
      reportCoverage:
        "{total} messaggi, {from} – {to} · l'IA ne ha letti {read}",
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
        "Carica la chat esportata e lascia che l'IA descriva la vostra conversazione: l'atmosfera, il ruolo e lo stile di ciascuno, come interagite, gli argomenti ricorrenti e i momenti migliori.",
      heroNote:
        "Anonimizzata sul tuo dispositivo prima che un'IA la veda · Anteprima gratuita, senza account · Oppure tutto sul tuo dispositivo",
      chooseEyebrow: "Passo 2 · Il tuo report IA",
      chooseTitle: "Lascia che l'IA legga la tua chat",
      chooseText:
        "Il tuo browser anonimizza la chat prima di inviare qualsiasi cosa. L'IA nel cloud funziona su qualsiasi smartphone e dà le risposte più profonde. Preferisci che nulla lasci il tuo dispositivo? Usa la modalità privata qui sotto.",
      privateTitle: "Modalità privata",
      privateDownload:
        "Funziona su questo dispositivo, circa {gb} GB da scaricare",
      privateDownloaded: "Funziona su questo dispositivo, già scaricato",
      privateUnavailable: "Funziona su questo dispositivo, non disponibile qui",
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
      lockedTitle: "Il report completo contiene di più",
      lockedButton: "Sblocca il report completo",
      cloudConsent:
        "Nomi, numeri di telefono, e-mail e link vengono sostituiti prima dell'invio. Non conserviamo la tua chat e il fornitore non la usa per l'addestramento.",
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
        "L'IA può fraintendere contesto e ironia. Prendila come una prospettiva divertente, non come un verdetto.",
      tryCloud: "Confronta con l'IA nel cloud",
      coachTitle: "Chiedi alla tua chat",
      coachText:
        "Chiedi qualsiasi cosa su questa chat e guarda i messaggi su cui si basa ogni risposta. Oppure incolla un messaggio che stai per inviare e ottieni una versione più calma e chiara.",
      coachSuggestions: "Prova a chiedere:",
      coachRead: "Letti {messages} messaggi da {conversations} conversazioni",
      coachSeeSent: "vedi cosa è stato inviato",
      coachSentNote:
        "La tua domanda e questi estratti sono stati inviati a OpenAI per rispondere. Prima i nomi sono stati sostituiti sul tuo dispositivo; la sostituzione può non cogliere soprannomi o nomi scritti in altro modo.",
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
      coachPlaceholder_ask:
        "es. Perché le nostre discussioni degenerano sempre?",
      coachPlaceholder_reply: "Incolla il messaggio che vuoi inviare…",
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
      sampleOwnChat: "Prova con la mia chat",
      sampleYoursTitle: "Tocca a te: cosa racconterebbe la tua chat?",
      sampleYoursText:
        "Esporta la tua chat da WhatsApp in pochi tocchi e scegli il file. La tua prima analisi è un'anteprima gratuita, pronta in circa 20 secondi, e la chat viene anonimizzata sul tuo dispositivo prima che un'IA la veda.",
      sampleYoursButton: "Scegli il file della mia chat",
      sampleYoursGuide: "Non l'hai ancora esportata? Ecco come",
      coachSampleIntro: "Provane una:",
      coachSampleDraft: "Bozza di {name}",
      coachNoteSample:
        "Chat di esempio: queste risposte sono state preparate in anticipo. Con la tua chat puoi chiedere qualsiasi cosa.",
      error_coach_free_used:
        "Hai usato le risposte gratuite di oggi. Torna domani, o passa a Pro per averne di più ogni giorno.",
      error_coach_local_unchanged:
        "Su questo dispositivo l’IA non è riuscita a riscrivere la bozza. Prova a spiegare meglio cosa vuoi dire, o usa il coach nel cloud.",
      coachSupportTitle:
        "Sembra una cosa seria. Non devi affrontarla da solo/a.",
      coachSupportText:
        "Se tu o qualcun altro siete in pericolo, chiama subito il numero di emergenza locale (112). Per un supporto gratuito e riservato, trova una linea d'ascolto nel tuo paese su findahelpline.com (in Italia: Telefono Amico 02 2327 2327).",
      coachWhoAmI: "Chi sei tu in questa chat?",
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
        "Prima che un'IA veda la tua chat, i nomi diventano «Person A», «Person B», e numeri di telefono, e-mail e link vengono rimossi. I nomi reali ricompaiono solo sul tuo schermo.",
      how2Title: "Scegli tu l'IA",
      how2Text:
        "Esegui un modello aperto compatto interamente nel browser, oppure un modello cloud di punta per l'analisi più acuta.",
      how3Title: "Per qualsiasi chat",
      how3Text:
        "Coppie, migliori amici, gruppi di famiglia o chat di lavoro: l'IA descrive ruoli, dinamiche, argomenti e momenti salienti nella tua lingua.",
      stepsEyebrow: "Passo dopo passo",
      stepsTitle: "Come esportare la tua chat WhatsApp",
      step1Title: "Apri la chat",
      step1Text:
        "In WhatsApp, apri la chat o il gruppo e tocca il nome in alto.",
      step2Title: "Esporta senza media",
      step2Text:
        "Scorri verso il basso, tocca «Esporta chat» e scegli «Senza media».",
      step3Title: "Caricala qui",
      step3Text:
        "Salva il file e trascinalo nel riquadro qui sopra. Viene letto nel tuo browser.",
      guideLink: "Guida dettagliata all'esportazione per iPhone e Android",
      faqTitle: "Domande frequenti",
      faq1Q: "Esiste un'analisi gratuita delle chat WhatsApp con IA?",
      faq1A:
        "Sì. L'IA nel cloud ti offre un'anteprima gratuita senza account: il riassunto, la risposta alla tua domanda e un primo sguardo a ogni sezione. Il report completo nel cloud è incluso nell'abbonamento WhatsAnalyze. La modalità sul dispositivo è completamente gratuita e senza account: un piccolo modello di IA viene scaricato una volta nel browser e analizza la chat in locale, sui dispositivi in grado di eseguirlo.",
      faq2Q: "La mia chat viene caricata quando uso l'IA?",
      faq2A:
        "Con l'IA sul dispositivo non viene caricato nulla. Con l'IA nel cloud vengono inviati solo estratti anonimizzati: il browser sostituisce prima i nomi con dei segnaposto e rimuove numeri, e-mail e link, e puoi vedere esattamente cosa viene inviato prima di iniziare. Non lo conserviamo e il nostro fornitore di IA non lo usa per l'addestramento.",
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
        "Puoi incollare o caricare una chat esportata in ChatGPT o in un altro chatbot, ma la riceve così com'è: con nomi veri, numeri di telefono e tutto il resto. WhatsAnalyze è fatto proprio per questo. Il browser sostituisce nomi, numeri, e-mail e link prima che un'IA veda la chat, l'IA nel cloud legge fino a circa 10.000 messaggi in una volta e la risposta arriva come un report sull'atmosfera, il ruolo di ciascuno, come interagite e cosa si ripete. Oppure tieni tutto sul dispositivo con l'IA locale.",
      faq8Q: "Come funziona l'analisi delle chat con l'IA?",
      faq8A:
        "Esporta la chat in WhatsApp («Senza media» basta) e trascina qui il file .zip o .txt. Il browser lo legge e lo anonimizza. Scegli una domanda, per esempio se gli piaci o chi si impegna di più, e dove gira l'IA: anonimizzata nel cloud, pronta in circa 30 secondi, oppure sul tuo dispositivo. L'IA legge poi la chat e scrive un report: un riassunto, l'atmosfera, il ruolo di ciascuno, come interagite, gli argomenti ricorrenti e la risposta alla tua domanda.",
      ctaTitle: "Pronto a vedere la tua chat con gli occhi dell'IA?",
      ctaButton: "Carica la tua chat",
      ctaNote: "Privata per progettazione · Scegli tu dove gira l'IA",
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
      heroNote:
        "100% nel browser · Nessun caricamento su server · Gratuito e open source",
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
        "Gratis sul tuo dispositivo · Senza account · L'IA nel cloud vede solo estratti anonimizzati",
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
        "Se scegli l'IA nel cloud, anteprima gratuita compresa, vengono inviati solo estratti anonimizzati: nomi sostituiti; numeri di telefono, e-mail, link e IBAN rimossi. Il fornitore di IA non li usa per l'addestramento.",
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
        "Non per le statistiche né per l'IA sul dispositivo: funzionano nel tuo browser e niente di ciò che leggono lascia il tuo dispositivo. Per impostazione predefinita la chat viene conservata in questo browser così puoi tornarci; puoi scegliere di non salvarla, o dimenticarla in qualsiasi momento. Se scegli l'IA nel cloud, vengono inviati solo estratti anonimizzati (nomi sostituiti; numeri di telefono, e-mail, link e IBAN rimossi), e il nostro fornitore di IA non li usa per l'addestramento. Prima di iniziare puoi vedere esattamente cosa verrebbe inviato.",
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
    courtEvidence: {
      mediaNotLoaded:
        "I tuoi file multimediali non sono caricati: la chat è stata ripristinata da questa sessione del browser, che conserva solo i messaggi. Trascina di nuovo l'esportazione .zip perché l'indice degli allegati li includa e ne calcoli l'hash.",
      seoTitle:
        "Chat di WhatsApp come prova legale – Esportazione PDF pulita – WhatsAnalyze",
      seoDescription:
        "Trasforma una chat di WhatsApp in un PDF cronologico e chiaro con ogni messaggio e timestamp. 100% nel browser, nessun caricamento.",
      heroEyebrow: "Esportazione chat per uso legale",
      heroTitle:
        '<span class="landing-hero__title-line">La tua chat.</span><span class="landing-hero__title-line">Nero su bianco.</span>',
      heroSubtitle:
        "Trasforma la tua esportazione di WhatsApp in un PDF pulito e cronologico: ogni messaggio, ogni mittente, ogni orario. Creato interamente sul tuo dispositivo.",
      heroCta: "Crea il tuo PDF",
      heroNote: "Anteprima gratuita · Nessun account · Nessun upload su server",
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
        "Ogni voce è numerata, attribuita e con orario preciso al secondo.",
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
        "L'avvocato ha lodato l'ordine del PDF. Molto più persuasivo rispetto a centinaia di screenshot slegati.",
      quote1Author: "Utente verificato, controversia familiare",
      quote2Text:
        "In 5 minuti avevo 2 anni di conversazioni impaginate con date e ore esatte. Ha fatto risparmiare ore di lavoro.",
      quote2Author: "Utente verificata, accordo economico",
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
      faqCostQ: "Quanto costa?",
      faqCostA:
        "Analizzare la chat e vedere l'anteprima del PDF è gratis. Scaricare il documento completo è un acquisto singolo da {price}: nessun abbonamento, nessun account.",
      ctaTitle: "Pronto a creare il tuo documento probatorio?",
      ctaButton: "Crea il PDF adesso",
      ctaNote: "100% sicuro nel browser · Nessun account · Anteprima gratuita",
      disclaimer:
        "WhatsAnalyze è un progetto indipendente e open source e non è collegato a WhatsApp o Meta.",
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
      seoTitle: "What Brandon Thinks è sicuro? Prezzo, codici e alternativa",
      seoDescription:
        "What Brandon Thinks è sicuro, quanto costa, c'è una versione gratis o un codice promo? Risposte dalle sue pagine, accanto all'analisi chat con IA di WhatsAnalyze.",
      heroTitle:
        "Brandon legge la tua chat sui suoi server. Noi la leggiamo sul tuo telefono, gratis.",
      heroSubtitle:
        "Ottieni una lettura della tua chat WhatsApp con l'IA (l'atmosfera, il ruolo di ciascuno, chi si impegna di più, gli argomenti ricorrenti) senza pagare a report e senza caricare la chat sul server di nessuno.",
      heroCta: "Prova l'analisi IA gratuita",
      heroNote:
        "IA gratuita sul tuo dispositivo · Nessun account · La tua chat non lascia mai il dispositivo",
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
        "Sì: nomi, numeri, e-mail e link vengono sostituiti sul tuo dispositivo",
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
        "Per l'IA nel cloud, il browser trasforma prima i nomi in «Person A» e «Person B» e rimuove numeri, e-mail, link e IBAN. Vedi esattamente cosa viene inviato prima di iniziare.",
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
      coachThem1:
        "Scrivi a Brandon direttamente su WhatsApp, di qualsiasi cosa.",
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
        "Se scegli l'IA nel cloud, i nomi diventano «Persona A» e «Persona B» e numeri di telefono, email e link vengono rimossi prima. I nomi vengono ripristinati solo sul tuo dispositivo.",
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
        "Per domande di visto e colloqui di immigrazione: trasforma la tua chat in una prova inequivocabile di una relazione autentica e continua.",
      heroCta: "Crea il tuo PDF",
      heroNote: "Anteprima gratuita · Nessun account · Nessun upload su server",
      uploadTitle: "Trascina l'esportazione. Scarica la tua prova.",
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
      faqCostQ: "Quanto costa?",
      faqCostA:
        "Analizzare la chat e vedere l'anteprima del PDF è gratis. Scaricare il documento completo è un acquisto singolo da {price}: nessun abbonamento, nessun account.",
      ctaTitle: "Pronto a dimostrare la vostra storia d'amore?",
      ctaButton: "Crea il report adesso",
      ctaNote: "100% nel browser · Nessun account · Anteprima gratuita",
      disclaimer:
        "WhatsAnalyze è un progetto indipendente e non è affiliato con autorità consolari, WhatsApp o Meta.",
    },
    pageNameCourt: "Chat di WhatsApp come prova legale",
    pageNameRelationship: "Dimostra la tua relazione con le chat",
    pageNameInactivity: "Tracker di inattività e ultimo messaggio",
    toolsMessageCounter: {
      seoTitle: "Contatore di messaggi e righe WhatsApp – WhatsAnalyze",
      seoDescription:
        "Conta messaggi, righe e caratteri della tua chat di WhatsApp. Scopri chi scrive di più e il giorno più attivo, 100% privato nel browser.",
      ogTitle: "Contatore di messaggi e righe WhatsApp – WhatsAnalyze",
      ogDescription:
        "Contatore rapido e privato per WhatsApp. Scopri chi invia più messaggi e i tuoi record di conversazione.",
      heroEyebrow: "Strumento WhatsApp gratuito",
      heroTitle: "Contatore di messaggi e righe WhatsApp",
      heroSubtitle:
        "Scopri il volume totale di messaggi, il conteggio delle righe e chi partecipa di più nelle tue chat.",
      heroNote:
        "100% nel browser · Nessun caricamento su server · Gratuito e open source",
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
      heroSubtitle:
        "Se ti sembra che ogni conversazione parta da te, la chat può mostrare come stanno davvero le cose: chi inizia e quanto velocemente risponde ciascuno. Fianco a fianco, calcolato sul tuo dispositivo.",
      heroNote:
        "Gratis · Senza account · I numeri non lasciano il tuo dispositivo",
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
        "Con l'IA sul dispositivo, la tua chat non lascia mai il tuo dispositivo. L'anteprima cloud gratuita invia solo estratti anonimizzati (nomi sostituiti; numeri di telefono, email, link e IBAN rimossi), e il fornitore di IA non li usa per l'addestramento.",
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
        "Non per i numeri: vengono contati nel tuo browser. Di base la tua chat viene salvata solo su questo dispositivo, e puoi annullarlo. Se chiedi all'IA, con l'IA sul dispositivo tutto resta sul tuo dispositivo, e l'anteprima cloud gratuita invia solo estratti anonimizzati (nomi sostituiti; numeri di telefono, email, link e IBAN rimossi). Il fornitore di IA non li usa per l'addestramento.",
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
        "Analizza il volume totale delle parole, la ricchezza del vocabolario, i messaggi più lunghi e i termini distintivi delle tue chat.",
      heroNote:
        "100% nel browser · Nessun caricamento su server · Gratuito e open source",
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
      seoTitle:
        "Sta perdendo interesse? Guarda i tempi di risposta su WhatsApp",
      seoDescription:
        "Risponde sempre più tardi o ti scrive meno di prima? Guarda il tempo medio di risposta di ciascuno, i silenzi più lunghi e chi riapre la conversazione. Gratis e privato, sul tuo dispositivo.",
      heroEyebrow: "Risponde sempre più tardi?",
      heroTitle: "Sta perdendo interesse?",
      heroSubtitle:
        "Risposte più lente, meno messaggi, silenzi più lunghi: è facile pensare al peggio. Gli orari dei messaggi della tua chat mostrano cosa è cambiato davvero, e quando, così puoi guardarlo con calma prima di trarre conclusioni.",
      heroNote:
        "Gratis · Nessun account · I numeri vengono calcolati sul tuo dispositivo",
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
        "Vengono inviati solo estratti anonimizzati: i nomi vengono sostituiti e numeri di telefono, email, link e numeri di conto (IBAN) vengono rimossi. Il fornitore dell'IA non li usa per l'addestramento.",
      aiCard3Title: "Lì quando torni",
      aiCard3Text:
        "La tua chat viene salvata su questo dispositivo, così puoi riaprirla più tardi senza caricarla di nuovo. Scegli «Non salvare» se preferisci di no.",
      aiButton: "Chiedi all'IA",
      faqTitle: "Domande frequenti",
      faq1Q:
        "Se risponde più lentamente, vuol dire che sta perdendo interesse?",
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
        "No. I numeri di questa pagina vengono calcolati nel tuo browser, sul tuo dispositivo. La chat viene salvata su questo dispositivo per poterla riaprire in seguito, e puoi scegliere di non salvarla, o di dimenticarla, in qualsiasi momento. Solo se scegli l'IA nel cloud, compresa l'anteprima gratuita, vengono inviati estratti anonimizzati: nomi sostituiti, numeri di telefono, email, link e numeri di conto (IBAN) rimossi. Il fornitore dell'IA non li usa per l'addestramento.",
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
      heroSubtitle:
        "Scopri in quali momenti della giornata la conversazione è più viva. Confronta le abitudini tra giorno e notte a colpo d'occhio.",
      heroNote:
        "100% nel browser · Nessun caricamento su server · Gratuito e open source",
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
      faq4A:
        "No. Tutto il calcolo avviene localmente nella memoria del browser.",
      ctaTitle: "Pronto a scoprire le vostre ore più attive?",
      ctaButton: "Analizza gli orari adesso",
      ctaNote:
        "100% privato · Nessun caricamento su server · Nessuna registrazione",
      disclaimer:
        "WhatsAnalyze è un progetto open source indipendente e non è affiliato, approvato o sponsorizzato da WhatsApp o Meta.",
    },
    situationWhatToReply: {
      navLabel: "Cosa rispondere?",
      seoTitle:
        "Cosa rispondere? Aiuto per la tua risposta su WhatsApp – WhatsAnalyze",
      seoDescription:
        "Non sai cosa rispondere a questo messaggio? Un'IA che ha letto la tua chat WhatsApp trasforma la tua bozza in una risposta più calma e chiara, con il tuo stile. Gratis sui dispositivi compatibili.",
      ogTitle: "Cosa rispondere? Aiuto per la tua risposta su WhatsApp",
      ogDescription:
        "Carica la tua chat WhatsApp e fatti aiutare con la risposta: una versione più calma e chiara di quello che vuoi dire, da un'IA che ha letto la chat.",
      heroEyebrow: "Aiuto per rispondere",
      heroTitle: "Cosa rispondere?",
      heroSubtitle:
        "Il messaggio è lì e non sai come rispondere. Carica la chat: un'IA che l'ha letta ti aiuta a trovare le parole. Scrivi quello che vuoi dire e ricevi una versione più calma e chiara, con il tuo stile e una nota sul perché.",
      heroNote:
        "Gratis sul tuo dispositivo, se il browser lo supporta · Qualche risposta gratuita nel cloud al giorno · Di più con Pro",
      continueButton: "Fatti aiutare a rispondere con questa chat",
      offerChat: "Aiuto per rispondere a {name}",
      offerGroup: "Aiuto per rispondere in {name}",
      exampleEyebrow: "Un esempio",
      exampleTitle: "Ecco com'è l'aiuto",
      exampleText:
        "Tom si rifà vivo dopo una settimana di silenzio. La prima bozza di Mia dice come si sente, con una frecciatina. Il coach tiene il sentimento e toglie la frecciatina.",
      exampleBadge: "Esempio · Mia e Tom sono inventati",
      exampleIncoming:
        "Scusa se questa settimana sono sparito, il lavoro mi ha travolto. Sabato vale ancora?",
      exampleDraft: "Ah, allora sei vivo. Sì, come ti pare.",
      exampleReply:
        "Che bello sentirti! A dire il vero questa settimana mi sei mancato. Sabato va bene, al solito posto?",
      exampleWhy:
        "Perché: la tua bozza dice che ti sei sentita messa da parte, e vale la pena dirlo. Nella vostra chat Tom si apre quando dici come ti senti, mentre dopo il sarcasmo di solito arrivava un giorno di silenzio. Così il tuo messaggio resta e lui ha qualcosa a cui rispondere.",
      showEyebrow: "Cosa può mostrare la tua chat",
      showTitle: "Un aiuto che sa come vi scrivete",
      showText:
        "Il coach IA lavora sulla tua chat, non su un modello preconfezionato: estratti anonimizzati e la lettura dell'IA sotto cui si apre.",
      show1Title: "Come scrivete",
      show1Text:
        "La lettura descrive il tono della chat e come scrive ciascuno, così un suggerimento può suonare come la vostra chat.",
      show2Title: "La tua bozza, più calma e chiara",
      show2Text:
        "Scrivi quello che vuoi dire. Il coach mantiene il senso e te lo restituisce più calmo e chiaro, con il tuo stile.",
      show3Title: "Una nota sul perché",
      show3Text:
        "Ogni suggerimento arriva con una breve nota su cosa è cambiato e perché, guardando a come va di solito la vostra chat.",
      show4Title: "Domande sul messaggio",
      show4Text:
        "Non sai cosa vuol dire un messaggio? Chiedi. Il coach rimanda a momenti della tua chat ed è pensato per dirtelo quando la chat non dà la risposta.",
      stepsEyebrow: "Come arrivarci",
      stepsTitle: "Dalla chat alla risposta",
      step1Title: "Carica la chat",
      step1Text:
        "Esporta la chat da WhatsApp senza media, dopo che è arrivato il messaggio a cui vuoi rispondere, e trascinala qui sopra. Viene letta nel tuo browser.",
      step2Title: "Ottieni una lettura",
      step2Text:
        "Il coach compare sotto un'analisi con IA della vostra chat. Usalo gratis sul tuo dispositivo, se il browser lo supporta, o nel cloud: l'anteprima gratuita include qualche risposta gratuita del coach al giorno, e con Pro ne hai di più.",
      step3Title: "Chiedi o scrivi la bozza",
      step3Text:
        "Sotto la lettura, scegli «{reply}», scrivi quello che vorresti dire e ricevi una versione più calma e chiara. Oppure scegli «{ask}» per parlare prima del messaggio.",
      plansTitle: "Cosa è gratis e cosa richiede Pro",
      plan1Title: "Sul tuo dispositivo: gratis",
      plan1Text:
        "La lettura e il coach girano nel tuo browser dopo un download unico del modello, e nulla lascia il tuo dispositivo. Serve WebGPU: un computer recente, la maggior parte degli Android recenti con Chrome o un iPhone con iOS 26 o successivo. Il modello è piccolo, quindi le risposte sono più semplici.",
      plan2Title: "Anteprima gratuita nel cloud",
      plan2Text:
        "Un assaggio dell'analisi di un'IA più potente, fatta con estratti anonimizzati, più qualche risposta gratuita del coach al giorno.",
      plan3Title: "Pro: {price} al mese",
      plan3Text:
        "La lettura completa e il coach nel cloud, su qualsiasi telefono. Ogni messaggio al coach conta come una delle analisi cloud del giorno.",
      ownWordsEyebrow: "Le tue parole",
      ownWordsTitle: "Mandala con parole tue",
      ownWordsText:
        "Un suggerimento è un punto di partenza, non un copione. Le persone si accorgono quando un messaggio non sembra di chi lo manda, e una risposta che sembra scritta da una macchina può arrivare in modo diverso. Tieni quello che aiuta, cambia quello che non ti somiglia e mandala come la diresti tu.",
      limitsEyebrow: "Limiti onesti",
      limitsTitle: "Cosa non può fare",
      limit1Title: "Tendenze, non verdetti",
      limit1Text:
        "Il coach può dire come va di solito la vostra chat. Non può sapere cosa prova l'altra persona né cosa farà dopo.",
      limit2Title: "Solo ciò che è scritto",
      limit2Text:
        "L'IA legge estratti da tutta la chat, sempre con i messaggi più recenti. Non legge messaggi vocali, foto né sticker, e il modello sul dispositivo legge meno di quello nel cloud.",
      limit3Title: "Una chat corta dice poco",
      limit3Text:
        "Con pochi messaggi c'è poco su cui basarsi, e i suggerimenti si avvicinano a consigli generici.",
      limit4Title: "L'IA sbaglia",
      limit4Text:
        "Può non cogliere l'ironia, le battute tra voi o tutto ciò che è successo fuori dalla chat. La tua situazione la conosci meglio tu.",
      privacyEyebrow: "Privato fin dall'inizio",
      privacyTitle: "La tua chat resta tua",
      privacyText:
        "Una chat esportata contiene anche i messaggi dell'altra persona, quindi viene trattata con cura.",
      privacy1Title: "Salvata solo su questo dispositivo",
      privacy1Text:
        "La tua chat viene salvata in questo browser per poterci tornare, mai sui nostri server. Non vuoi? Scegli «{dontKeep}» sotto il riquadro di caricamento.",
      privacy2Title: "L'IA sul dispositivo resta sul dispositivo",
      privacy2Text:
        "Con l'IA gratuita sul tuo dispositivo, la chat, la sua lettura e quello che scrivi al coach non lasciano mai il tuo dispositivo.",
      privacy3Title: "Anonimizzata per il cloud",
      privacy3Text:
        "L'IA nel cloud riceve solo estratti anonimizzati e quello che scrivi al coach: i nomi della chat vengono sostituiti, numeri di telefono, e-mail, link e IBAN rimossi. Il fornitore di IA non li usa per l'addestramento.",
      supportEyebrow: "Quando è una cosa seria",
      supportTitle: "Alcuni messaggi richiedono più di una buona risposta",
      supportText:
        "Se la tua chat o la tua domanda fanno pensare a violenza, minacce o autolesionismo, il coach non scrive una risposta: mostra risorse di supporto. Non riconosce tutto, quindi se non ti senti al sicuro, chiedi aiuto adesso.",
      supportDevice:
        "Su un dispositivo condiviso, scegli «{dontKeep}» sotto il riquadro di caricamento perché la chat non resti in questo browser. Una chat salvata si può dimenticare in qualsiasi momento da «{saved}».",
      faqTitle: "Domande sull'aiuto per rispondere",
      faq1Q: "Un'IA può dirmi cosa rispondere?",
      faq1A:
        "Può aiutarti ad arrivarci. Scrivi una versione grezza di quello che vuoi dire e il coach te la restituisce più calma e chiara, con il tuo stile e il tono abituale della chat, insieme a una breve nota su cosa è cambiato. Oppure chiedigli prima del messaggio. La risposta resta tua: cambia quello che non ti somiglia prima di mandarla.",
      faq2Q: "È gratis?",
      faq2A:
        "Sì. Sul tuo dispositivo, l'analisi e il coach funzionano gratis nel browser, se supporta WebGPU. Nel cloud, l'anteprima gratuita mostra parte dell'analisi e include qualche risposta gratuita del coach al giorno, su qualsiasi telefono. Con Pro ({price} al mese) hai l'analisi completa e più risposte del coach ogni giorno.",
      faq3Q: "L'IA vede il messaggio che ho appena ricevuto?",
      faq3A:
        "Solo se è nella tua esportazione, quindi esporta la chat dopo che il messaggio è arrivato. L'IA legge estratti da tutta la chat e include sempre i messaggi più recenti. Se hai salvato la chat prima che arrivasse il messaggio, esportala di nuovo. Puoi anche incollare il messaggio nella tua domanda.",
      faq4Q: "La mia chat viene caricata da qualche parte?",
      faq4A:
        "La chat viene letta nel tuo browser e salvata solo su questo dispositivo, e puoi annullarlo. Con l'IA sul dispositivo, nulla lo lascia. Con l'IA nel cloud vengono inviati solo estratti anonimizzati e quello che scrivi al coach: i nomi della chat vengono sostituiti, numeri di telefono, e-mail, link e IBAN rimossi. Il fornitore di IA non li usa per l'addestramento.",
      faq5Q: "Il coach si ricorda la nostra conversazione?",
      faq5A:
        "Se la chat è salvata su questo dispositivo, la conversazione resta insieme alla lettura a cui seguiva, quindi la ritrovi quando torni. Se dimentichi la chat, se ne va anche la conversazione.",
      faq6Q: "E se il messaggio riguarda qualcosa di serio?",
      faq6A:
        "Se la tua chat o la tua domanda fanno pensare a violenza, minacce o autolesionismo, il coach non scrive una risposta: mostra risorse di supporto. Se tu o qualcun altro siete in pericolo, chiama subito il numero di emergenza (112).",
      ctaTitle: "Trova le parole, poi falle tue",
      ctaButton: "Carica la chat",
      ctaNote:
        "Letta nel tuo browser · Salvata solo su questo dispositivo, se vuoi",
      disclaimer:
        "WhatsAnalyze è un progetto indipendente, non affiliato a WhatsApp o Meta. I suggerimenti del coach servono a riflettere e non sono una consulenza professionale.",
    },
    pageNameMessages: "Contatore di messaggi e righe WhatsApp",
    pageNameWords: "Contatore di parole e vocabolario WhatsApp",
    pageNameHeatmap: "Orari di punta e mappa termica 24h WhatsApp",
  },
};
