export default {
  seo: {
    aboutDescription:
      "WhatsAnalyze 的團隊：一群大學朋友，打造了讓聊天內容留在你裝置上的聊天分析器。",
    homeTitle: "WhatsApp 聊天分析工具 AI 版 – 免費統計 – WhatsAnalyze",
    homeDescription:
      "免費的 WhatsApp 聊天統計，在您的瀏覽器中完成：誰最常發言、你們通常何時聊天、常用的字詞和表情符號。接著可以問 AI 相關問題，或存成 PDF。",
    exportGuideTitle: "如何匯出 WhatsApp 聊天：iPhone、Android、網頁版與 PDF",
    exportGuideDescription:
      "在 iPhone、Android、WhatsApp Web、Windows 或 Mac 上，幾個步驟就能匯出任何 WhatsApp 聊天。說明「匯出聊天」會做什麼、對方會不會收到通知，以及找不到檔案時該怎麼辦。",
    pdfGuideTitle: "將 WhatsApp 聊天匯出為 PDF – 含照片，免費預覽",
    pdfGuideDescription:
      "把匯出的 WhatsApp 聊天轉成 PDF，保留每則訊息、照片和聊天統計。在瀏覽器中製作，不會上傳任何內容。提供免費預覽。",
    signalTitle: "WhatsAnalyze - 如何從 WhatsApp 換到 Signal",
    signalDescription: "從 WhatsApp 換到 Signal，轉移群組聊天，並建立備份。",
    signalGuideTitle: "如何在 iPhone 或 Android 匯出 Signal 聊天 – 逐步說明",
    signalGuideDescription:
      "Signal 現在可以匯出聊天記錄。說明如何在 iPhone 和 Android 上操作，含或不含媒體檔案，以及如何開啟匯出檔進行統計、AI 解讀或製作 PDF。",
    signalAnalyzerTitle:
      "Signal 聊天分析工具 – 免費統計、AI 與 PDF – WhatsAnalyze",
    signalAnalyzerDescription:
      "開啟你的 Signal 聊天匯出檔：誰最常發言、你們通常何時聊天、常用的字詞和表情符號。可以問 AI 相關問題，或製作 PDF。你的匯出檔會留在裝置上；雲端 AI 是選用功能。",
  },
  signalPages: {
    navAnalyzer: "Signal 聊天分析工具",
    dropTitle: "把你的 Signal 匯出檔拖曳到這裡",
    checkedNote: "步驟最後更新於 {date}",
    nextTitle: "接著選擇你想看的內容",
    nextText:
      "Signal 會把所有聊天一起匯出。在瀏覽器中開啟檔案，然後選一個聊天來分析。請妥善保管原始的 main.jsonl 或 ZIP：選了一個聊天，不會移除其他聊天。",
    ctaNote: "在瀏覽器中讀取 · .zip 或 main.jsonl · 免費統計",
  },
  exportGuidePage: {
    compareEyebrow: "其他工具",
    compareTitle: "WhatsAnalyze 與其他工具比較",
    compareText:
      "匯出之後，很多人也會看看這些工具。每個工具讀取什麼、聊天是否留在你的裝置上、你會得到什麼，以及費用多少。",
    compareBrandonLink: "WhatsAnalyze 與 What Brandon Thinks 詳細比較",
    compareSourceLead: "依各工具自己的網頁，於 {date} 查閱：",
    compare: {
      reads: {
        label: "讀取內容",
        us: "WhatsApp 本身的匯出檔（.zip 或 .txt）",
        exporter:
          "主要是手機的 WhatsApp 資料庫（Android 需要金鑰），或在電腦上建立的 iPhone 備份",
        chatgpt: "你上傳的匯出檔",
        brandon: "你上傳的匯出檔或螢幕錄影",
        chatstats: "你上傳的匯出檔",
      },
      local: {
        label: "聊天留在你的裝置上",
        us: "是。只有在你選擇雲端 AI 時，它才會收到匿名化的片段，由 Anthropic 或 OpenAI 處理",
        exporter: "是：在你自己的電腦上執行",
        chatgpt:
          "否：上傳到 OpenAI。Free、Plus 和 Pro 方案若不關閉，可能用於訓練模型",
        brandon: "否：上傳到其伺服器，在你最後一份報告後 7 天內刪除",
        chatstats: "否：上傳到其伺服器。AI 摘要由 Claude、GPT 或 Grok 產生",
      },
      gets: {
        label: "你會得到",
        us: "統計、AI 對聊天的回答、聊天記錄 PDF、法庭證據 PDF",
        exporter: "HTML、JSON 或文字格式的聊天記錄",
        chatgpt: "針對聊天提出的任何問題的回答",
        brandon: "一份 AI 對你聊天看法的報告",
        chatstats: "統計、活動熱圖和 AI 摘要",
      },
      price: {
        label: "價格",
        us: "統計與裝置上的 AI 免費。PDF 一次性 {pdfPrice}，Pro 每月 {proPrice}",
        exporter: "免費開源（MIT 授權）",
        chatgpt: "Free 方案：每天上傳 3 個檔案",
        brandon: "沒有單一價格：依國家和聊天而定，付款前顯示",
        chatstats: "免費：上傳 3 個聊天。付費方案每月 $5 起",
      },
    },
    heroCta: "已經匯出了？開啟你的聊天",
    checkedNote: "步驟已於 {date} 對照 WhatsApp 說明中心確認",
    phoneTitle: "iPhone 和 Android 逐步說明",
    explainerCta: "已經有檔案了？在這裡開啟",
    computerLink: "在電腦上？WhatsApp 網頁版、Windows 和 Mac 的步驟",
    nextEyebrow: "下一步",
    nextTitle: "直接在這裡開啟你的匯出檔",
    nextText:
      "把下方的 .zip 或 .txt 檔案拖曳進來。檔案會在你的瀏覽器中讀取，不會上傳。然後選擇你想看的內容。",
    cardOpen: "開啟",
    cardContinue: "繼續使用這個聊天",
    cardStatsTitle: "聊天統計",
    cardStatsText:
      "誰最常發言、你們通常何時傳訊息、最常用的字詞和表情符號。免費。",
    cardAiTitle: "AI 聊天分析",
    cardAiText:
      "AI 回答你對聊天內容的問題：誰比較用心、整體氛圍、重複出現的話題。可在你的裝置上執行，或匿名後送到雲端。",
    cardPdfTitle: "聊天記錄 PDF",
    cardPdfText:
      "整段對話製成可列印的 PDF，若匯出時有包含媒體，也會附上照片。免費預覽，完整 PDF 一次性 {price}。",
    cardCourtTitle: "法庭證據 PDF",
    cardCourtText:
      "逐行編號、精確時間戳記，以及 SHA-256 指紋，適合律師和法院使用。",
    ctaTitle: "已經有匯出檔？在這裡開啟",
    ctaButton: "開啟我的聊天檔案",
    ctaNote: "在瀏覽器中讀取 · .zip 或 .txt · 免費統計",
  },
  pdfPage: {
    navLabel: "WhatsApp 聊天轉 PDF",
    heroTitle: "將 WhatsApp 聊天匯出為 PDF",
    heroSubtitle:
      "把你的聊天變成 PDF，就像在手機上看到的一樣，可以列印、保存或傳送。可選擇 iPhone 或 Android、淺色或深色，也能選省墨的樣式。在瀏覽器中製作，不會上傳任何內容。",
    heroCta: "製作我的 PDF",
    heroNote: "免費預覽 · 完整 PDF 一次性 {price} · 不需帳號",
    exampleAlt: "由範例 WhatsApp 聊天製作的 PDF 頁面",
    uploadTitle: "拖曳你的匯出檔，取得 PDF",
    uploadText:
      "開啟來自 WhatsApp、Signal、Telegram、Facebook Messenger、Instagram、LINE 或 KakaoTalk 的聊天匯出檔。PDF 會在你的瀏覽器中製作。",
    guideLink: "還沒匯出？了解如何匯出 WhatsApp 聊天",
    contentsEyebrow: "內容包括",
    contentsTitle: "你的聊天，就是你熟悉的樣子",
    card1Title: "完整的對話",
    card1Text:
      "每則訊息都依順序列出，附上發送者、日期和時間；若匯出時包含媒體，照片也會排在對應的訊息旁。",
    card2Title: "看起來就像你的手機",
    card2Text:
      "可選擇 iPhone 或 Android、淺色或深色。對話泡泡、日期標記和時間，都和你平常看到的一樣。",
    card3Title: "為紙本而設計",
    card3Text:
      "省墨的列印樣式、每頁都有頁碼，還有列印按鈕，可以直接把聊天送到印表機。",
    stepsTitle: "三個步驟",
    step1Title: "匯出聊天",
    step1Text:
      "在 WhatsApp 中開啟聊天，選擇「匯出聊天」。如果希望 PDF 顯示照片，請選擇包含媒體。",
    step2Title: "拖曳到這裡",
    step2Text: ".zip 或 .txt 檔案會在你的瀏覽器中開啟，不會上傳任何內容。",
    step3Title: "下載 PDF",
    step3Text: "前 100 則訊息的預覽免費。整段聊天為 {price}，一次性付費。",
    courtEyebrow: "給律師與法院",
    courtTitle: "需要把聊天記錄當作證據嗎？",
    courtText:
      "法庭證據 PDF 是純黑白的逐字稿：逐行編號、精確時間戳記、匯出檔的 SHA-256 指紋，以及證物清單。",
    courtButton: "法庭證據 PDF",
    faqTitle: "關於 PDF 的問題",
    faq1Q: "WhatsApp 可以把聊天匯出成 PDF 嗎？",
    faq1A:
      "不行。WhatsApp 匯出的是 .zip 或 .txt 檔案。WhatsAnalyze 會直接在你的瀏覽器中，把該檔案轉成 PDF。",
    faq2Q: "免費嗎？",
    faq2A:
      "前 100 則訊息的預覽免費。整段聊天的完整 PDF 一次性 {price}，Pro 訂閱者可以無限次下載。",
    faq3Q: "我的聊天會被上傳到任何地方嗎？",
    faq3A:
      "不會。檔案在你的瀏覽器中讀取，PDF 也在瀏覽器中製作。付費取得完整 PDF 會經過 Stripe，但你的聊天內容不會包含在付款流程中。",
    faq4Q: "會包含照片嗎？",
    faq4A:
      "會，前提是你匯出時有包含媒體：照片會出現在 PDF 中對應的訊息旁。沒有包含媒體的話，就只會得到文字的 PDF。",
    faq5Q: "群組聊天和 iPhone 也適用嗎？",
    faq5A:
      "適用。一對一或群組聊天都可以，從 iPhone、Android、WhatsApp 網頁版、Windows 或 Mac 匯出的都行。",
    ctaTitle: "你的聊天，製成 PDF",
    ctaButton: "製作我的 PDF",
    ctaNote: "免費預覽 · 在瀏覽器中製作",
    analysisLink: "也想要圖表和統計？取得分析 PDF",
  },
  pdfTool: {
    styleTitle: "樣式",
    style: {
      iphone_light: "iPhone 淺色",
      iphone_dark: "iPhone 深色",
      android_light: "Android 淺色",
      android_dark: "Android 深色",
      ink: "省墨",
      custom: "自訂",
      romance: "浪漫",
      vintage: "復古",
      midnight: "午夜",
      pastel: "粉彩",
      contrast: "高對比",
    },
    adjustTitle: "調整",
    pointOfView: "觀看角度",
    pointOfViewHint: "以誰的手機來觀看：對方傳出的訊息會放在右邊。",
    textSize: "文字大小",
    size: {
      s: "小",
      m: "中",
      l: "大",
    },
    showTimes: "顯示時間",
    showMedia: "顯示照片",
    showNames: "在訊息上方顯示名字（群組聊天）",
    printPreparing: "準備中…",
    printOpen: "開啟 PDF 以列印",
    print: "列印",
    printHint: "列印免費預覽（前 100 則訊息），與 PDF 完全相同。",
    printHintFull: "列印整段聊天，與 PDF 完全相同。",
    previewRange: "第 {start}–{end} 則，共 {total} 則",
    previewMedia: "第一張照片或語音訊息",
    previewPrevious: "上一頁",
    previewNext: "下一頁",
    subtitle: "{count} 則訊息 · {from} – {to}",
    previewNotice:
      "預覽：顯示 {total} 則中的 {shown} 則。完整 PDF 包含全部訊息。",
    mediaNotLoaded:
      "不顯示照片：這個聊天是在沒有媒體的情況下還原的。請重新拖曳匯出檔，以納入照片。",
    // An importer's placeholders for media it can't carry (LINE, KakaoTalk).
    media: {
      photo: "已省略相片",
      video: "已省略影片",
      voice: "已省略語音訊息",
      sticker: "已省略貼圖",
      gif: "已省略 GIF",
      file: "已省略檔案",
      contact: "已省略聯絡人",
      deleted: "此訊息已刪除",
    },
    cover: {
      eyebrow: "{app} 聊天",
      messages: "則訊息",
      days: "天",
      people: "人",
      badge: "免費預覽 · 前 {count} 則訊息",
      footer: "在瀏覽器中以 WhatsAnalyze 製作。你的聊天從未被上傳。",
    },
    outro: {
      title: "這就是預覽",
      missingLabel: "更多訊息不在這份預覽中",
      progress: "已顯示 {total} 則中的 {shown} 則",
      ctaTitle: "取得整段聊天的 PDF",
      ctaText:
        "每則訊息和每張照片，都採用你選的樣式。一次性 {price}，不需帳號，也沒有訂閱。",
      moreTitle: "更多 WhatsAnalyze 功能",
      analysisTitle: "聊天分析",
      analysisText:
        "誰發言較多、你們通常何時聊天、你的表情符號和常用字詞，全部以圖表呈現。",
      aiTitle: "AI 聊天分析工具",
      aiText: "問問看你的聊天反映了什麼樣的關係，並得到坦誠的回答。",
      courtTitle: "法庭證據 PDF",
      courtText:
        "附有精確時間戳記和 SHA-256 指紋的逐字稿，適合律師和法院使用。",
      wrappedTitle: "WhatsApp Wrapped",
      wrappedText: "把你的聊天年度回顧做成故事，和聊天中的那些人分享。",
      privacy:
        "WhatsAnalyze 的所有功能都在你的瀏覽器中執行。你的聊天從不被上傳。",
    },
    design: {
      pro: "Pro",
      proNote:
        "Pro 設計會顯示在這裡，方便你試用。取得完整 PDF 後，你的 PDF 就會套用這些設計。",
      colorsTitle: "你的配色",
      color: {
        page: "背景",
        bubbleIn: "對方的訊息",
        bubbleOut: "你的訊息",
        accent: "強調色",
      },
      backgroundTitle: "背景",
      pattern: {
        none: "無",
        dots: "圓點",
        hearts: "愛心",
        stars: "星星",
        grid: "格線",
        waves: "波浪",
        confetti: "彩紙",
        photo: "你的照片",
      },
      choosePhoto: "選擇照片",
      dim: "淡化照片",
      coverTitle: "封面",
      backgroundPeek: "愛心、星星、波浪… 或你自己的照片",
      avatarsPeek: "使用他們的照片，取代名字縮寫",
      coverPeek: "標題、獻詞、顏色和照片",
      coverHeading: "標題",
      coverDedication: "獻詞",
      coverDedicationPlaceholder: "獻給我們的五週年紀念",
      coverColor: "封面顏色",
      coverColorReset: "使用樣式的顏色",
      coverPhoto: "封面照片",
      coverPhotoUpload: "上傳照片",
      coverFaces: "大頭貼圓圈",
      coverFacesHint: "顯示名字縮寫，或你選擇的大頭貼",
      coverFacesChoose: "選擇大頭貼 →",
      removePhoto: "移除照片",
      coverPreviewLabel: "封面",
      fontTitle: "字型",
      avatarsTitle: "大頭貼",
      avatarsHint: "顯示在聊天頂部的圓圈中，取代名字縮寫。",
      avatarChoose: "選擇",
      avatarUpload: "為 {name} 選擇大頭貼",
      avatarRemove: "移除 {name} 的大頭貼",
      bookCompact: "緊湊",
      bookCompactHint: "訊息較少的月份會接續在同一頁。",
      proDownloadNote:
        "你的設計使用了 Pro 選項。免費預覽 PDF 會以標準樣式列印；完整 PDF 則會套用你的設計。",
      fontsHidden: "缺少此聊天部分字母的字型已隱藏，以免列印時出現空白字元。",
      font: {
        default: "標準",
        serif: "書籍",
        rounded: "圓體",
        typewriter: "打字機",
      },
      book: "書籍版面",
      bookHint: "每個月一章，每頁都顯示該月份。",
    },
    hideSystem: "隱藏 WhatsApp 通知（加入、未接來電、加密）",
    analysisPages: "分析頁面：圖表與有趣的事實",
    analysis: {
      title: "你的聊天數據",
      perDay: "每日訊息數",
      busiestDay: "最熱絡的一天",
      busiestHour: "最熱絡的時段",
      perPerson: "每人的訊息數",
      timeline: "訊息時間趨勢",
      timeOfDay: "依時段統計訊息",
      weekdays: "依星期統計訊息",
      funFacts: "有趣的事實",
      words: "字",
      wordsPerMessage: "每則訊息的字數",
      uniqueWords: "不重複的字詞",
      longestMessage: "最長訊息的字數",
      others: "其他",
    },
    paper: "紙張",
    paperSize: {
      a4: "A4",
      letter: "Letter",
      a5: "A5",
    },
    dateRange: "只顯示這些日子",
    dateFrom: "從",
    dateTo: "至",
    dateReset: "所有日子",
    dateLastMonth: "上個月",
    dateLast3Months: "最近 3 個月",
    dateLastYear: "去年",
    resetDesign: "重設所有設定",
    tabs: {
      look: "外觀",
      design: "設計",
      content: "內容",
    },
    layoutTitle: "文字與紙張",
    empty: "這些日子沒有訊息。請選擇其他日子，或選擇所有日子以查看聊天。",
    tabsLabel: "設定",
    previewTabsLabel: "預覽",
    previewRegion: "聊天預覽",
  },
  refund: {
    title: "申請退款",
    intro:
      "我們會將驗證碼寄到購買時使用的電子信箱。每件申請都由專人審核。退款後，這筆付款對應的使用權將終止。",
    send: "寄送驗證碼",
    sent: "請查看購買時使用的信箱。六位數驗證碼在 15 分鐘內有效。",
    code: "驗證碼",
    verify: "驗證購買紀錄",
    resend: "重新寄送驗證碼",
    reason: "您為什麼想申請退款？",
    select: "請選擇原因",
    note: "簡短說明（選填）",
    privacy: "最多 400 字。請勿填寫聊天內容、姓名或付款資訊。",
    submit: "送出申請",
    received: "已收到申請。審核後，我們會以電子郵件通知您結果。",
    duplicate: "我們已收到這筆付款的退款申請。請查看電子郵件以了解進度。",
    recovered: "連結已過期。我們已將新連結寄到購買時使用的信箱。",
    invalid: "請確認驗證碼或索取新的驗證碼。",
    expired: "驗證已過期，請索取新的驗證碼。",
    unavailable:
      "若您直接在網站上購買，請開啟購買確認信中的連結。若您透過 App Store 或 PayPal 購買，或連結無法使用，請聯絡客服。",
    retry: "無法確認結果。請檢查網路連線並再試一次。",
    wait: "請稍候再索取驗證碼。",
    support: "聯絡客服",
    cancel: "退款不會取消訂閱。若要停止自動續訂，請另行管理訂閱。",
    refunded: "退款後，這筆付款對應的使用權已終止。您仍可管理續訂設定。",
    pdf: "完整聊天記錄 PDF",
    subscription: "訂閱",
    renewal: "訂閱續費",
    reasons: {
      technical: "技術問題",
      dissatisfied: "不符合預期",
      accidental: "誤購",
      renewal: "非預期的續訂",
      unrecognized: "我不認得這筆付款",
      other: "其他",
    },
  },
  subscribePage: {
    title: "看看 AI 在你的聊天中發現了什麼",
    subtitle:
      "Pro 會開啟每個聊天的完整 AI 解讀：每個人、每種模式、每個時刻。另含 AI 聊天教練，以及無限次的完整聊天 PDF。",
    activeTitle: "你的訂閱已啟用",
    activeSubtext: "你可以完整使用所有功能，並無限次下載 PDF。",
    subscriptionIdLabel: "訂閱編號",
    emailLabel: "綁定的電子郵件",
    validUntilLabel: "有效期限",
    openAnalyzer: "開啟聊天分析工具",
    continueBack: "回到你停下的地方",
    returning: "一切就緒，正在帶你回去…",
    returningToPdf: "一切就緒，正在帶你回去製作 PDF…",
    openWrapped: "開啟 WhatsApp Wrapped",
    managePortal: "管理訂閱",
    openingPortal: "開啟中…",
    logout: "登出",
    logoutConfirm: "你確定要登出嗎？",
    activating: "已收到付款，正在啟用你的訂閱。這需要幾秒鐘。",
    linkErrorHint: "請在下方續訂，或使用收據中的電子郵件和訂閱編號重新驗證。",
    planTier: "Pro 權限",
    firstMonth: "第一個月",
    followOn: "之後每月 {price}",
    planLabel: "方案",
    ultraTitle: "我們最強大的 AI",
    ultraText:
      "包含 Pro 的所有功能，每天 {n} 次 AI 分析和教練回覆。每天前 {strong} 次分析由我們最強大的 AI 模型撰寫。",
    ultraCta: "取得 Ultra",
    upgradeTitle: "第一個月只要 {price} 試用 Ultra",
    upgradeText:
      "Pro 訂閱者可享 {off} 折扣，之後每月 {price}。你的 Pro 會在已付費的月份結束後終止，不會續訂。",
    fromAiTitle: "你的解讀正在等你",
    fromAiText: "訂閱後就能直接回到解讀，完整報告會立即製作。",
    fromPdfTitle: "你的 PDF 正在等你",
    fromPdfText: "訂閱後就能直接回到你的聊天，完整 PDF 會立即製作。",
    aiReadingTitle: "完整 AI 解讀",
    aiReadingText:
      "每個人的人物側寫，以及免費預覽保留不給看的所有模式、話題和時刻。適用於你加入的每個聊天。",
    aiCoachTitle: "AI 聊天教練",
    aiCoachText:
      "針對聊天內容追問，並獲得如何回覆的建議。解讀與教練回答合計每天最多 {n} 次。",
    pdfTitle: "無限次完整聊天 PDF",
    pdfText:
      "完整的聊天記錄，每則訊息都附上日期和時間，可保存或列印。想要多少就有多少。",
    wrappedTitle: "完整的 WhatsApp Wrapped 體驗",
    wrappedText:
      "解鎖所有 Wrapped 投影片、情緒分析、常用語句，以及可分享的故事。",
    privacyTitle: "以私隱為設計核心",
    privacyText:
      "你的聊天在瀏覽器中讀取。傳送給 AI 之前，會先替換名字、電話號碼、電子郵件和連結。我們不儲存你的聊天，AI 供應商也不會用它來訓練模型。",
    compareTitle: "免費預覽或 Pro",
    compareFree: "免費預覽",
    comparePro: "Pro",
    compare_people: "人物一覽",
    compare_dynamics: "你們的互動方式",
    compare_topics: "你們聊什麼",
    compare_highlights: "難忘時刻",
    compare_coach: "AI 聊天教練",
    compare_pdf: "完整聊天 PDF",
    compareAll: "全部",
    compareCoachFree: "每天幾次回覆",
    compareCoachPro: "每天最多 {n} 次",
    comparePdfFree: "每次 {price}",
    comparePdfPro: "無限次",
    redirecting: "正在前往 Stripe…",
    secureTag: "🔒 Stripe 256 位元加密結帳。隨時可取消。",
    restoreTitle: "還原或驗證現有權限",
    restoreText:
      "已經訂閱？輸入你的電子郵件和訂閱編號（來自收據郵件），即可在這台裝置上啟用。切換到 Stripe 之前的訂閱仍然有效，請使用以 I- 開頭的 PayPal 編號。",
    emailFieldLabel: "電子郵件地址",
    verifying: "驗證中…",
    verifyCta: "驗證權限",
    verifySuccess: "訂閱驗證成功！",
    errorMissingFields: "請輸入電子郵件和訂閱編號。",
    errorVerifyFailed: "無法驗證訂閱。",
    errorUnexpected: "發生未預期的錯誤。",
    errorCheckout: "無法開始結帳。請再試一次。",
    errorPortalMissing: "缺少電子郵件或訂閱編號。",
    errorPortalFailed: "無法開啟客戶入口網站。",
  },
  courtEvidence: {
    mediaNotLoaded:
      "媒體檔案未載入：此聊天是從這個瀏覽器工作階段還原的，該工作階段只保留訊息。請重新拖曳 .zip 匯出檔，讓證物索引能包含並計算媒體的雜湊值。",
    seoTitle: "WhatsApp 聊天作為法庭證據 – 乾淨的 PDF 匯出 – WhatsAnalyze",
    seoDescription:
      "把 WhatsApp 聊天轉成乾淨、依時間排序的 PDF，每則訊息和時間戳記都會保留。100% 在你的瀏覽器中處理 — 不上傳，也不需帳號。",
    heroEyebrow: "適合法庭使用的聊天匯出",
    heroTitle:
      '<span class="landing-hero__title-line">你的聊天。</span><span class="landing-hero__title-line">黑白分明。</span>',
    heroSubtitle:
      "把 WhatsApp 匯出檔轉成乾淨、依時間排序的 PDF — 每則訊息、每位發送者、每個時間戳記都在內。完全在你的裝置上製作。",
    heroCta: "製作你的 PDF",
    heroNote: "免費預覽 · 不需帳號 · 不上傳至伺服器",
    exampleBadge: "範例文件 · Alex 和 Sam 為虛構人物",
    uploadTitle: "拖曳你的匯出檔，下載 PDF。",
    pillar1Title: "沒有任何內容離開你的裝置",
    pillar1Text: "你的聊天在瀏覽器中本地處理。你的訊息從不會傳送到伺服器。",
    pillar2Title: "完整且依時間排序",
    pillar2Text:
      "每則訊息按順序排列，附上發送者和時間戳記 — 不是一堆截圖拼湊而成。",
    pillar3Title: "幾分鐘內完成",
    pillar3Text: "匯出聊天、拖曳檔案、下載文件即可。不需帳號。",
    docEyebrow: "文件內容",
    docTitle: "每則訊息，每個時間戳記。",
    docText:
      "法庭需要看清楚誰在何時說了什麼。截圖很容易被質疑 — 一份乾淨、有順序的逐字稿則不然。",
    docCard1Title: "依時間順序",
    docCard1Text: "訊息會完全依照發生的先後順序排列，從第一天到最後一天。",
    docCard2Title: "每則訊息都有發送者與時間",
    docCard2Text: "每一筆都有編號、標明發送者，並精確到秒的時間戳記。",
    docCard3Title: "適合列印的 A4 頁面",
    docCard3Text: "分頁的 PDF，方便列印、歸檔，並在聆訊時引用。",
    docCard4Title: "可用 SHA-256 驗證",
    docCard4Text:
      "封面頁會為你的匯出檔和每個附件產生指紋，任何人都可以核對內容未被更動。",
    casesEyebrow: "為嚴肅情境而設計",
    casesTitle: "當聊天成為證據。",
    casesText: "已經有用戶在實際的訴訟程序中提交過 WhatsAnalyze 製作的 PDF。",
    case1Title: "騷擾與威脅",
    case1Text: "記錄反覆出現的訊息和來電，用於申請保護令或提出刑事告訴。",
    case2Title: "離婚與監護權",
    case2Text: "在家事法庭中呈現協議、事件和對話 — 並保留完整脈絡。",
    case3Title: "真實的感情關係",
    case3Text:
      "證明婚姻是日復一日地生活，而不只存在於紙上 — 適用於簽證和移民案件。",
    case4Title: "工作與合約糾紛",
    case4Text: "口頭約定常留在聊天中。把它們整理成可以交出的文件。",
    caseLinkText: "了解更多",
    privacyEyebrow: "私隱",
    privacyTitle: "太敏感，不能放上雲端。所以我們不用雲端。",
    privacyText:
      "證據是你擁有的最私密資料。WhatsAnalyze 完全在你的瀏覽器中執行：不上傳、不需帳號，也沒有可能洩漏你聊天內容的伺服器。程式碼為開放原始碼。",
    stepsTitle: "三個步驟取得你的文件。",
    step1Title: "匯出你的聊天",
    step1Text: "在 WhatsApp 中開啟聊天，選擇「匯出聊天」。選「不含媒體」即可。",
    step2Title: "拖曳檔案",
    step2Text:
      "將 .txt 或 .zip 匯出檔拖曳到本頁的方框中。檔案會留在你的裝置上。",
    step3Title: "下載 PDF",
    step3Text: "免費預覽文件，並將完整聊天下載為 PDF。",
    stepsGuideLink: "逐步匯出指南",
    quotesTitle: "已用於實際案件。",
    quote1Text:
      "我把這份 PDF 當作騷擾案的證據。訊息和通話清楚的時間線，讓我的律師很容易處理。",
    quote1Attribution: "WhatsAnalyze 用戶，騷擾案件",
    quote2Text:
      "我們必須證明我們的婚姻是真實的 — 多年來每天的訊息。匯出的內容比任何證書都更有說服力。",
    quote2Attribution: "WhatsAnalyze 用戶，簽證面談",
    faqTitle: "問題與解答。",
    faq1Q: "法院會接受這份 PDF 嗎？",
    faq1A:
      "已有用戶在騷擾、家事和簽證程序中成功提交 WhatsAnalyze 匯出檔。各法院和各國的要求不同，請務必先與你的律師確認。這份匯出檔保留了法院通常會要求的資訊：誰在何時說了什麼。",
    faq2Q: "截圖不夠嗎？",
    faq2A:
      "截圖難以閱讀，容易脫離脈絡，而且要排列整理很麻煩。一份依時間排序、標明發送者與時間戳記的文件，對律師和法官來說要容易審閱得多。",
    faq3Q: "我的聊天會被上傳到任何地方嗎？",
    faq3A:
      "不會。分析和 PDF 都在你的瀏覽器中本地產生。你的訊息從不會經過我們的伺服器 — 此專案為開放原始碼，任何人都可以驗證這一點。",
    faq4Q: "可以匯出群組聊天嗎？",
    faq4A: "可以。每位參與者都會被分別標示，所有訊息都會依精確的時間順序排列。",
    faqCostQ: "費用是多少？",
    faqCostA:
      "分析你的聊天和預覽 PDF 是免費的。下載完整文件為一次性購買，費用 {price} — 無訂閱，也不需帳號。",
    ctaTitle: "讓它黑白分明。",
    ctaButton: "立即分析你的聊天",
    ctaNote: "免費預覽 · 100% 私密",
    disclaimer:
      "WhatsAnalyze 是分析與排版工具，並非律師事務所。本頁內容均非法律建議，證據的可採性因司法管轄區而異 — 請務必與你的律師或法院確認要求。",
  },
  brandonAlt: {
    exampleBadge: "範例報告 · Anna 和 Ben 為虛構人物",
    exampleQuestion: "誰在這個聊天中付出更多心力？",
    exampleAnswer:
      "大多是 Anna。她約佔你們三分之二的對話發起，也問了大部分的後續問題。不過 Ben 回覆得熱情又迅速，而且安排了大部分的見面，所以雙方都很用心，只是方式不同。",
    exampleVibe: "規劃與內部梗",
    exampleSummary:
      "Anna 和 Ben 整天都互相分享近況，週末計畫和常見的玩笑穿插其中。語氣溫暖又帶點調侃，小小的爭執後很快就會和好。",
    navLabel: "What Brandon Thinks 替代方案",
    seoTitle: "What Brandon Thinks 安全嗎？價格、優惠碼與免費替代方案",
    seoDescription:
      "What Brandon Thinks 安全嗎？價格多少？有免費版本或優惠碼嗎？以下是它自己網頁上的說明，並附上 WhatsAnalyze 的免費 AI 聊天分析作為比較。",
    heroTitle:
      "Brandon 在他的伺服器上讀取你的聊天。我們在你的手機上讀取，而且免費。",
    heroSubtitle:
      "取得 WhatsApp 聊天的 AI 解讀 — 整體氛圍、每個人的角色、誰比較用心、你們重複出現的話題 — 不需要按份付費，也不需要把聊天上傳到任何人的伺服器。",
    heroCta: "試用免費 AI 分析",
    heroNote: "免費裝置端 AI · 不需帳號 · 你的聊天永不離開你的裝置",
    compareEyebrow: "並排比較",
    compareTitle: "WhatsAnalyze 對比 What Brandon Thinks",
    compareText:
      "兩者都會讀取匯出的聊天，並告訴你它反映的關係。差別在於費用，以及你的聊天會去哪裡。",
    row1Label: "價格",
    row1Us: "免費統計與免費裝置端 AI。更深入的雲端 AI 為 Pro：每月 {price}",
    row1Them:
      "第一份報告的開頭免費；完整報告則在結帳時依國家定價。訂閱：每月 €26.99",
    row2Label: "AI 在哪裡執行",
    row2Us:
      "在你的瀏覽器中、你的裝置上（免費），或如果你選擇，則匿名後在雲端執行",
    row2Them: "在雲端：Anthropic、Google Gemini 或 OpenRouter",
    row3Label: "聊天上傳",
    row3Us: "不需要：裝置端模式在本地讀取檔案",
    row3Them: "必須：你的匯出檔或螢幕錄影會傳送到其伺服器",
    row4Label: "儲存的聊天",
    row4Us: "沒有。我們從不儲存你的聊天",
    row4Them: "在你最新一份報告後 7 天內刪除",
    row5Label: "帳號",
    row5Us: "不需要",
    row5Them: "以電子郵件登入，並輸入 6 位數驗證碼",
    row6Label: "送交 AI 前匿名化",
    row6Us: "是：名字、號碼、電子郵件和連結都在你的裝置上替換",
    row6Them: "其隱私權政策中未說明",
    sourceLead: "來自 What Brandon Thinks 自己的頁面，讀取於 {date}：",
    safeEyebrow: "安全性",
    safeTitle: "What Brandon Thinks 安全嗎？",
    safeText:
      "它由一家在法國註冊的公司營運，公布隱私權政策，透過 Stripe 收款，並在你最新一份報告後 7 天內刪除已上傳的聊天。真正的差別在於你的聊天會去哪裡。以下是各服務對自己的說明。",
    safeThemTitle: "What Brandon Thinks",
    safeThem1:
      "你的聊天會上傳到它的伺服器（Supabase 和 Vercel），傳輸途中和儲存時都會加密。",
    safeThem2:
      "已上傳的聊天會在你最新一份報告後 7 天內刪除，而每份新的付費報告都會重新計算這段期限。報告會保留到你自行刪除為止。",
    safeThem3:
      "報告由 Anthropic、Google Gemini 或 OpenRouter 撰寫。它表示自己和這些供應商都不會用你的聊天來訓練 AI。",
    safeThem4:
      "其隱私權政策並未說明，在 AI 讀取聊天前，名字或電話號碼會被移除。",
    safeThem5:
      "它會與廣告平台分享有限的資料，例如雜湊過的電子郵件地址和你的購買紀錄，用以衡量其廣告成效。",
    safeThem6: "它由法國的 L4Forge SAS 營運，因此適用 GDPR。",
    safeUsTitle: "WhatsAnalyze",
    safeUs1:
      "你的聊天在瀏覽器中讀取。統計和裝置端 AI 不會把任何內容傳送到任何地方。",
    safeUs2:
      "使用雲端 AI 時，你的瀏覽器會先把名字換成「人物 A」和「人物 B」，並移除電話號碼、電子郵件、連結和 IBAN。開始之前，你可以清楚看到會送出什麼內容。",
    safeUs3:
      "我們不儲存你的聊天，而我們的 AI 供應商（Anthropic 或 OpenAI）也不會用它來訓練。",
    safeUs4:
      "你儲存的聊天會留在你的瀏覽器中，不在我們的伺服器上。點一下就能刪除。",
    priceEyebrow: "價格",
    priceTitle: "價格、免費版本與優惠碼",
    priceCard1Title: "費用多少",
    priceCard1Text:
      "What Brandon Thinks 的報告是一次性付費，沒有單一固定價格：它取決於你的國家和聊天內容，並會在付款頁面顯示。Ultimate Report 售價 €44.99。Brandon Subscription 每月 €26.99，包含四份報告、每月一份 Ultimate Report，以及與 Brandon 傳訊。WhatsAnalyze：統計和裝置端 AI 免費，Pro 每月 {price}。",
    priceCard2Title: "免費版本",
    priceCard2Text:
      "你的第一份 What Brandon Thinks 報告免費開始，不需信用卡：你可以閱讀開頭的部分，通常約是全文的五分之一到四分之一，其餘部分則需付費閱讀。WhatsAnalyze 的統計和裝置端 AI 完全免費，雲端 AI 則提供免費預覽。",
    priceCard3Title: "促銷與折扣碼",
    priceCard3Text:
      "我們在 What Brandon Thinks 自己的網站上找不到任何促銷或折扣碼。它會在你推薦的每位朋友解鎖報告時，送你一份免費報告，部分優惠也會附上一次性使用的免費報告代碼。我們無法保證其他網站列出的代碼。WhatsAnalyze 不需要代碼。",
    coachEyebrow: "問問 Brandon",
    coachTitle: "問 Brandon 對比 WhatsAnalyze AI 聊天教練",
    coachText: "兩者都讓你在報告之後，繼續討論你的聊天內容。",
    coachThemTitle: "WhatsApp 上的 Brandon",
    coachThem1: "你可以直接在 WhatsApp 上和 Brandon 傳訊，想問什麼都行。",
    coachThem2:
      "它包含在 Brandon Subscription（每月 €26.99）中，附帶每天 30 則訊息。",
    coachThem3:
      "它自 2026 年 11 月起逐步推出，每次只開放給少數人，所以你可能還無法使用。",
    coachUsTitle: "WhatsAnalyze AI 聊天教練",
    coachUs1:
      "就在你的 AI 解讀下方：可以問任何關於聊天的問題，或貼上你即將傳送的訊息，取得語氣更冷靜、更清楚的版本。",
    coachUs2:
      "每天有幾次雲端回覆免費，Pro 則提供更多次數。在你的裝置上使用則完全免費。",
    coachUs3: "與解讀一樣先匿名化，雲端 AI 才會接觸到任何內容。",
    privacyEyebrow: "WhatsAnalyze 的私隱",
    privacyTitle: "你的聊天也包含別人的訊息",
    privacyText:
      "匯出的聊天不只包含你的話，也包含對方的文字。分析它最安全的地方，就是它永遠不會離開的地方。",
    pillar1Title: "在你的裝置上執行",
    pillar1Text:
      "免費 AI 模型只需下載一次，即可在你的瀏覽器中執行。你的聊天在記憶體中讀取，不會上傳任何內容。",
    pillar2Title: "雲端的匿名化",
    pillar2Text:
      "如果你選擇雲端 AI，名字會變成「人物 A」和「人物 B」，電話號碼、電子郵件和連結會先被移除。名字只會在你的裝置上還原。",
    pillar3Title: "只保存在你的裝置上",
    pillar3Text:
      "你的聊天會保存在瀏覽器中，方便你隨時回來查看，從不存在我們的伺服器上，我們也不會用它來訓練模型。你隨時可以點一下刪除。",
    faqTitle: "關於轉換的問題",
    faq1Q: "What Brandon Thinks 有免費版本嗎？",
    faq1A:
      "What Brandon Thinks 讓你免費閱讀第一份報告的開頭，通常約是全文的五分之一到四分之一，其餘部分則需收費。WhatsAnalyze 的統計和裝置端 AI 分析完全免費，無需帳號，分析的聊天數量也不設上限。",
    faq2Q: "What Brandon Thinks 安全嗎？",
    faq2A:
      "它由法國公司 L4Forge SAS 營運。它表示聊天在傳輸途中和儲存時都會加密，會在你最新一份報告後 7 天內刪除已上傳的聊天，且不會用來訓練 AI。不過你的聊天確實會傳到它的伺服器。如果你完全不想上傳聊天，WhatsAnalyze 的裝置端 AI 會在你的瀏覽器中讀取，且不會把任何內容傳送到任何地方。",
    faq3Q: "WhatsAnalyze 真的免費嗎？",
    faq3A:
      "是的。聊天統計和裝置端 AI 免費。Pro（每月 {price}）增加更深入的雲端 AI 分析和無限次 PDF 匯出 — 只有在你需要這些功能時才需要它。",
    faq4Q: "我可以分析哪些聊天？",
    faq4A:
      "任何你從 iPhone 或 Android 匯出的 WhatsApp 聊天，無論一對一或群組、任何語言都可以。匯出時不含媒體，然後把 .zip 或 .txt 檔案拖曳到分析工具中即可。",
    ctaTitle: "私密地分析你的聊天，免費",
    ctaButton: "開始 AI 分析",
    ctaNote: "不需帳號 · 裝置端模式不上傳",
    disclaimer:
      "What Brandon Thinks 是其各自擁有者的商標。WhatsAnalyze 與其無關，也未獲其認可。AI 分析僅供反思，不構成專業建議。",
  },
  brandonPromo: {
    navLabel: "What Brandon Thinks 優惠碼",
    seoTitle: "What Brandon Thinks 優惠碼 {year}：哪些真的有效 – WhatsAnalyze",
    seoDescription:
      "在找 What Brandon Thinks 優惠碼嗎？我們沒有找到任何有效的公開代碼。以下是真正能省錢的方法：免費 AI 聊天分析，以及 Pro 首月只需 {intro}，而非 {price}。",
    heroTitle: "在找 What Brandon Thinks 優惠碼？這裡有更划算的選擇。",
    heroSubtitle:
      "我們找不到任何有效的公開 What Brandon Thinks 代碼，而優惠網站上的代碼也未經驗證。WhatsAnalyze 可以免費用 AI 讀取你的聊天，Pro 首月只需 {intro}。",
    heroCta: "或先試用免費 AI 分析",
    heroNote: "不需代碼 · 不需帳號 · 免費模式下你的聊天永不離開你的裝置",
    dealLabel: "不需代碼",
    dealTitle: "WhatsAnalyze Pro 首月優惠",
    dealOff: "−{percent}%",
    dealTerms: "之後每月 {price}，隨時可取消。結帳時自動套用。",
    dealButton: "以 {intro} 取得 Pro",
    dealPdf:
      "只想要 PDF？完整聊天 PDF 為 {pdf}（原價 {pdfList}），一次性付費。",
    optionsEyebrow: "你的選擇",
    optionsTitle: "省錢或完全免費的方法",
    optionsText: "不需要任何秘密代碼。以下是我們能確認的方法，由最便宜的開始。",
    option1Title: "WhatsAnalyze 的免費 AI 分析",
    option1Text:
      "聊天的整體氛圍、誰比較用心、重複出現的話題。在你的瀏覽器中執行：免費、不需帳號，聊天數量不設上限。",
    option2Title: "Pro 首月 {intro}",
    option2Text:
      "更深入的雲端 AI 分析和無限次 PDF 匯出，首月折扣 {percent}%。無需複製或輸入任何內容。",
    option2Link: "了解 Pro",
    option1Link: "免費試用",
    option3Title: "What Brandon Thinks 的免費預覽",
    option3Text: "它的網站在你付款前會顯示部分報告。這不需要代碼。",
    option4Title: "What Brandon Thinks 的推薦計畫",
    option4Text:
      "根據其常見問題，每位解鎖報告的朋友，你都可以獲得一份免費報告。",
    uploadTitle: "從免費分析開始",
    faqTitle: "優惠碼相關問題",
    faq1Q: "有 What Brandon Thinks 優惠碼嗎？",
    faq1A:
      "我們沒有找到任何有效的公開代碼。在它自己的網站上也找不到，而優惠網站列出的代碼未經驗證。我們能確認的省錢方法是它的免費預覽和推薦計畫，或者像 WhatsAnalyze 這樣的免費替代方案。",
    faq2Q: "使用 WhatsAnalyze 折扣需要代碼嗎？",
    faq2A:
      "不需要。Pro 首月為 {intro}，原價 {price}，結帳時會自動套用。無需複製或輸入任何內容。",
    faq3Q: "首月之後會怎樣？",
    faq3A: "Pro 會以每月 {price} 續訂。你可以在續訂前隨時取消。",
    faq4Q: "不訂閱 Pro，WhatsAnalyze 也免費嗎？",
    faq4A:
      "是的。聊天統計和裝置端 AI 分析免費，無需帳號，分析的聊天數量也不設上限。Pro 則增加更深入的雲端 AI 和無限次 PDF 匯出。",
    compareLink: "並排比較 WhatsAnalyze 與 What Brandon Thinks",
    ctaTitle: "不必找代碼：Pro 首月 {intro}",
    ctaNote: "不需代碼 · 隨時可取消",
  },
  relationshipProof: {
    seoTitle: "用 WhatsApp 聊天證明你的感情關係 – 簽證與移民證據",
    seoDescription:
      "把多年的 WhatsApp 訊息轉成一份清楚的 PDF — 時間戳記、統計數據，以及顯示真實感情的日常對話。100% 私密。",
    heroEyebrow: "感情關係證據",
    heroTitle:
      '<span class="landing-hero__title-line">多年的「早安 😘」。</span><span class="landing-hero__title-line">一份文件。</span>',
    heroSubtitle:
      "適用於簽證申請和移民面談：把你的聊天紀錄變成真實、持續關係的清楚證據。",
    heroCta: "製作你的 PDF",
    heroNote: "免費預覽 · 不需帳號 · 不上傳至伺服器",
    uploadTitle: "拖曳你的匯出檔，取得你的證據。",
    statsEyebrow: "完整全貌",
    statsTitle: "做不了假的持續聯繫。",
    statsText:
      "審查人員會注意長時間的定期、自然的聯絡。你的聊天統計一目了然地呈現了這一點。",
    stat1Title: "隨時間變化的訊息",
    stat1Text: "逐月統計你的訊息數量，可以年復一年地顯示持續的聯繫。",
    stat2Title: "從第一則到最後一則訊息",
    stat2Text: "文件會顯示你們的對話從何時開始，而且從未中斷。",
    stat3Title: "雙方都有參與",
    stat3Text: "按人統計的訊息數量，顯示的是真正的雙向交流，而非單向。",
    stat4Title: "日常生活，全有記錄",
    stat4Text:
      "完整逐字稿呈現了任何證書都無法展示的內容：日常作息、計畫和關心。",
    casesEyebrow: "使用情境",
    casesTitle: "為決定你未來的時刻而設計。",
    casesText:
      "聊天紀錄補足了證書和照片無法呈現的部分：一段在日常溝通中延續的感情。",
    case1Title: "未婚夫／未婚妻與配偶簽證",
    case1Text: "展示探訪前後的持續溝通 — 這是伴侶簽證案件的核心要求。",
    case2Title: "家庭團聚",
    case2Text: "證明你們的感情是跨越國界與時差、每天都在生活中延續的。",
    case3Title: "居留與入籍",
    case3Text: "在面談和續期時，展示整段婚姻期間的溝通。",
    case4Title: "不只是一張證書",
    case4Text: "已經結婚？向主管機關或在法庭上，展示文件背後的日常對話。",
    caseLinkText: "聊天作為法庭證據",
    privacyEyebrow: "私隱",
    privacyTitle: "你的訊息只屬於你。我們也不例外。",
    privacyText:
      "WhatsAnalyze 完全在你的瀏覽器中執行：不上傳、不需帳號，也沒有伺服器。你決定哪些內容放進 PDF，以及誰可以看。程式碼為開放原始碼。",
    stepsTitle: "三個步驟取得你的證據。",
    step1Title: "匯出你的聊天",
    step1Text: "在 WhatsApp 中開啟聊天，選擇「匯出聊天」。選「不含媒體」即可。",
    step2Title: "拖曳檔案",
    step2Text:
      "將 .txt 或 .zip 匯出檔拖曳到本頁的方框中。檔案會留在你的裝置上。",
    step3Title: "下載 PDF",
    step3Text: "免費預覽文件，並將完整聊天下載為 PDF。",
    stepsGuideLink: "逐步匯出指南",
    faqTitle: "問題與解答。",
    faq1Q: "簽證申請只靠聊天匯出檔夠嗎？",
    faq1A:
      "單靠任何一份文件都不夠。主管機關需要的是一整套資料：證書、照片、旅遊紀錄，以及持續溝通的證明。乾淨的聊天 PDF 是展示後者最有力的方式之一。",
    faq2Q: "審查人員實際上在看什麼？",
    faq2A:
      "一致性與真實性：在你主張的整個期間內，定期的訊息、自然的日常對話，以及探訪和重要時刻前後的聯繫。",
    faq3Q: "我們的聊天不是官方語言。需要翻譯嗎？",
    faq3A:
      "許多機關要求對部分段落提供經認證的翻譯。依時間排序的 PDF 能讓你的譯者 — 以及審查人員 — 有一個乾淨、可引用的來源。",
    faq4Q: "我們的聊天會被上傳到任何地方嗎？",
    faq4A:
      "不會。一切都在你的瀏覽器中本地執行 — 你的訊息從不會離開你的裝置。此專案為開放原始碼。",
    faqCostQ: "費用是多少？",
    faqCostA:
      "分析你的聊天和預覽 PDF 是免費的。下載完整文件為一次性購買，費用 {price} — 無訂閱，也不需帳號。",
    ctaTitle: "讓他們看見這是真的。",
    ctaButton: "立即分析你的聊天",
    ctaNote: "免費預覽 · 100% 私密",
    disclaimer:
      "WhatsAnalyze 並非移民顧問或律師事務所。各國和個案的要求不同 — 請務必與你的律師或相關機關確認。",
  },
  wrappedAiTeaser: {
    text: "選一個問題，然後在下一頁加入同一份聊天匯出檔。",
    landingLead:
      "想要的不只是數字嗎？AI 會讀取同一段聊天，告訴你誰比較用心、整體氛圍如何，以及哪些話題一再出現。",
    landingLink: "AI WhatsApp 聊天分析工具",
  },
  wrapped: {
    heroTitle: "WhatsApp 年度回顧 {currentYear}",
    heroSubtitle:
      "你的 WhatsApp 一年，化為亮眼洞察！找出你最常聊天的好友、最活躍的時段，以及你們對話中的有趣事實。",
    analyzeSafely:
      "安心分析你的聊天：所有處理都在你的瀏覽器中本機完成，你的資料絕不會離開你的裝置。",
    ctaButton: "開始使用",
    featuresTitle: "你的 WhatsApp 年度回顧包含什麼？",
    featuresList: {
      topChatters: "📊 最常聊天的對象：看看今年你最常和誰聊天。",
      peakTimes: "⏰ 高峰時段：發現你最活躍的時候。",
      mostUsedEmojis: "😂 最常用的表情符號：找出讓你停不下來的表情符號。",
      messageInsights: "💬 訊息洞察：查看訊息數、字數，以及隨時間變化的模式。",
      groupChats: "👥 群組聊天：深入了解群組動態，找出最愛發言的人。",
    },
    ctaSectionTitle: "探索你的 WhatsApp 故事",
    ctaSectionText:
      "好奇今年你最常傳訊息給誰，或是你最常用的表情符號是什麼嗎？只要點一下，就能發現有趣的事實、隱藏的模式，以及你 WhatsApp 聊天中的精彩洞察。",
    funFactsTitle: "關於 WhatsApp 聊天的有趣事實",
    funFactsIntro:
      "你知道一般人每天在 WhatsApp 上傳超過 42 則訊息嗎？或是表情符號佔了所有訊息的 20% 以上？",
    funFactsList: {
      longestChat: "🎉 最長的群組聊天不間斷進行了超過 36 小時！",
      topEmoji: "😂 {currentYear} 年最常用的表情符號？就是笑到流淚的那張臉！",
      busiestDay: "📅 WhatsApp 全年最忙碌的一天：跨年夜。",
    },
    howToExportTitle: "如何匯出你的 WhatsApp 聊天",
    howToExport: {
      iPhoneTitle: "在 iPhone 上：",
      iPhoneStep1: "開啟 WhatsApp，進入你想匯出的聊天或群組聊天。",
      iPhoneStep2: "點選上方的聊天名稱，向下捲動，然後選擇「匯出聊天」。",
      iPhoneStep3: "選擇「不含媒體」，並將檔案儲存到本機。",
      androidTitle: "在 Android 上：",
      androidStep1: "開啟 WhatsApp，進入你想匯出的聊天或群組聊天。",
      androidStep2: "點選右上角的三個點，然後選擇「更多」>「匯出聊天」。",
      androidStep3: "選擇「不含媒體」，並將檔案儲存到你的裝置。",
    },
    testimonial1:
      "WhatsApp 年度回顧讓我用全新的角度看待自己的對話。我很驚訝能看到自己最活躍的時段，以及我最常聊天的對象。既有趣又有啟發！",
    testimonial2:
      "我很喜歡表情符號的統計！這是一種有趣的方式，可以回顧我的聊天，看看這一年來我和朋友的關係如何變化。",
  },
  titleGoogle: "WhatsAnalyze - WhatsApp 聊天分析工具",
  metaDescription:
    "最受歡迎的 WhatsApp 分析工具 ✓ 現已支援群組聊天 ✓ 揭露你朋友的性格 ✓ 免費統計與 PDF 聊天匯出。立即開始！",
  metaDescriptionWhatsExport:
    "最受歡迎的 WhatsApp 分析工具 ✓ 現已支援 PDF 聊天匯出 ✓ 揭露你朋友的性格 ✓ 免費統計。立即開始！",
  metaDescriptionSignal:
    "從 WhatsApp 轉換到 Signal ✓ 轉移你的群組聊天 ✓ 建立備份 ✓ 免費統計與 PDF 聊天匯出。立即開始！",
  writeUs: "來信給我們！",
  cardText:
    "對我們有意見回饋嗎？有什麼功能無法運作？有改進建議嗎？歡迎告訴我們！",
  messageReceived: "我們已收到你的訊息！",
  name: "請輸入姓名",
  email: "請輸入有效的電子郵件",
  rating: "請選擇評分",
  backupWhatsApp: "備份你的 WhatsApp 資料",
  exportAsPDF: "將聊天儲存為 PDF",
  convertToPDF: "將你匯出的 WhatsApp 資料轉換為 PDF",
  ctaBullets: "✓ 群組聊天 ✓ 製作你的 PDF 聊天記錄 ✓ 隱私優先",
  getFreePDFPreview: "取得免費 PDF 預覽",
  generateYourChatPDF: "產生你的聊天 PDF",
  getChatBeautiful:
    "將你的聊天製作成精美的 PDF，附帶深入洞察與有趣事實，包括最常用的表情符號、發言佔比等等……",
  analyzeMyChat: "分析我的聊天",
  analyzeYourOwnWhatsapp: "分析你自己的 WhatsApp 資料",
  analyzeInSeconds: "幾秒鐘分析你的 WhatsApp 聊天",
  revealInsights:
    "<strong>即時洞察：</strong>發現<b>誰傳最多</b>訊息，查看<b>高峰活動時段</b>，並<b>揭露隱藏的模式</b>，了解<b>你和朋友之間的</b>對話歷史。",
  infoSec:
    '<b>不會</b>將任何聊天<b>資料</b>傳送到伺服器。所有內容都在你的瀏覽器中<b>本機</b>執行，保障隱私。<a href="#faq-privacy" class="black--text" >  進一步了解隱私。</a>',
  openSource:
    "<strong>開放原始碼：</strong>本專案為<b>開放原始碼</b>，所有程式碼都<b>公開</b>於 <b>GitHub</b>。歡迎自行查看。",
  interestedAbout: "對你自己的聊天資料感興趣嗎？深入探索你的資料吧！",
  analyzeYourChat: "開始使用",
  analyzeYourChatTitle: "聊天範例 - 現已支援群組聊天",
  analyzeYourChatLong:
    "分析你的聊天，揭露不為人知的事實，用一整年的對話內容讓朋友大吃一驚。",
  donateWithPaypal: "使用 PayPal 捐款",
  didWeMake: "你的圖片製作中",
  imageReady: "你的圖片已完成",
  saveImage: "儲存圖片",
  imageFailed: "無法產生圖片，請再試一次。",
  preparingAnalysis: "正在準備你的分析……",
  buyUsCoffee:
    "WhatsAnalyze 可免費使用。如果它對你有幫助，歡迎捐款，讓它持續運作。",
  getResults:
    "你將取得與裝置上完全相同的所有結果圖片。產生圖片可能需要一些時間。",
  headerTextFeaturesTable: "PDF 匯出工具的功能與解決方案",
  goToPDF: "前往 PDF 下載",
  downloadPDF: "下載你的聊天 PDF",
  pdfMediaIncluded: "已包含 {total} 個媒體檔案中的 {found} 個",
  pdfMediaMissing:
    "匯出檔中缺少此聊天所參照的 {missing} 個檔案。PDF 可以列出它們，但無法顯示。若要納入這些檔案，請在 WhatsApp 中重新匯出聊天，並選擇「包含媒體」。",
  // The PDF can't draw this chat's letters yet (utils/pdf/scriptGap.js).
  pdfScript: {
    title: "PDF 還無法印出這段聊天的語言",
    languages: "PDF 字型還沒有的文字：{languages}",
    body: "預覽使用你裝置上的字型，所以看起來正常。PDF 使用自己的字型，還沒有這種語言的文字，你的訊息會變成空白。所以我們暫時不提供這段聊天的 PDF。",
    imageHint: "把結果存成圖片可以正常使用：請點上方的「{button}」。",
    toolNote:
      "下方預覽看起來正常，但 PDF 會把你的訊息印成空白，所以這段聊天暫時不提供下載。",
  },
  pdfStyleCourtHint:
    "樸素的黑白逐字稿，附帶完整性雜湊、附件索引與簽名頁，專為法院與主管機關設計。",
  pdfStyleCourtFeature1: "附有精確時間戳記的編號行（YYYY-MM-DD HH:mm:ss）",
  pdfStyleCourtFeature2: "封面頁上附有匯出檔的 SHA-256 指紋",
  pdfStyleCourtFeature3: "附件索引列出每個附件及其各自的雜湊值",
  pdfStyleCourtFeature4: "裝訂邊、「第 X 頁，共 Y 頁」頁碼與簽名區塊",
  fullChat: "完整聊天",
  tabItemiOS1:
    "<span>在 iPhone 上<b>開啟</b> WhatsApp，進入你想匯出的<b>聊天</b>或<b>群組聊天</b> > 點選上方聊天的<b>名稱</b>。</span>",
  tabItemiOS2: "<span>在聊天資訊中，一路捲動到最底部。</span>",
  tabItemiOS3: "<span>點選<b>匯出聊天</b>。</span>",
  tabItemiOS4: "<span>選擇<b>不含媒體</b>。</span>",
  tabItemiOS5:
    "<span>點選<b>儲存到「檔案」</b>，將其儲存到你的 iPhone。</span>",
  tabItemiOS6:
    "<span>最後選擇<b>我的 iPhone 上</b>，並按下<b>儲存</b>，將其儲存在本機。</span>",
  tabItemiOS7: "<span>最後，選擇你匯出的 .zip 檔案進行分析。</span>",
  tabItemAndroid1:
    "<span>在你的 Android 手機上用 <b>Chrome</b> 開啟本網站，點選<b>加到主畫面</b>，然後按下安裝</span>",
  tabItemAndroid2:
    "<span>開啟 <b>WhatsApp</b>，點選你想匯出的聊天 > 點選右上角的<b>三個點</b>。</span>",
  tabItemAndroid3: "<span>在新選單中點選<b>更多</b>。</span>",
  tabItemAndroid4: "<span>點選<b>匯出聊天</b>。</span>",
  tabItemAndroid5:
    "<span>選擇「不含媒體」；如果想把圖片和其他檔案一併匯出，請選擇<b>包含媒體</b>。</span>",
  tabItemAndroid6:
    "<span>接著在分享畫面中點選 <b>WhatsAnalyze</b>；如果你略過了第 1 步，也可以透過<b>電子郵件</b>把檔案寄給自己，或儲存到 <b>Google 雲端硬碟</b>。</span>",
  selectFile: "透過上方的方框選擇檔案",
  messages: "訊息",
  totalWords: "總字數：",
  mostUsedEmojie: "最常用的表情符號：",
  longestMessage: "最長訊息：",
  uniqueWords: "詞彙量（使用過的不重複字詞）：",
  avgWords: "每則訊息的平均字數：",
  firstMessage: "第一則訊息",
  lastMessage: "最後一則訊息",
  youChatted: "你們聊了",
  days: "天",
  messagesTotal: "訊息總數",
  faqWhatsapp: "關於 WhatsApp 聊天的常見問題",
  privacyFAQTitle: "我的聊天資料真的是私密的嗎？",
  privacyFAQContent:
    "是的。統計數據是在你的瀏覽器中計算的，而你的聊天只儲存在這台裝置上，讓你之後可以再回來查看。我們絕不會將它存放在伺服器上。只有兩種資料會離開你的裝置，而且只在你選擇時才會：雲端 AI 會收到匿名化的片段（姓名、電話號碼、電子郵件與連結都會被替換或移除），而分享連結只會儲存結果的加密副本，絕不會儲存聊天本身。你隨時可以刪除已儲存的聊天，也可以在 GitHub 上檢視開放原始碼。",
  howToExport: "如何匯出你的 WhatsApp 聊天",
  howToExportLong:
    "任何人都能輕鬆匯出 WhatsApp 聊天或群組聊天。在你目前登入的裝置上開啟 WhatsApp，進入聊天，前往聊天設定，向下捲動並點選「匯出聊天」，然後選擇含或不含媒體進行匯出。",
  howToGroup: "如何匯出你的 WhatsApp 群組聊天",
  howToExportOn: "如何在以下裝置匯出你的聊天",
  howToGroupLong:
    "匯出 WhatsApp 群組聊天的方式與一般聊天相同。使用你登入的裝置開啟 WhatsApp，進入該聊天並點選「更多」，然後選擇「匯出聊天」。你現在可以選擇含或不含媒體進行匯出。",
  howToArchiveiOS: "如何在 iOS 上封存所有 WhatsApp 聊天",
  howToArchiveiOSLong:
    "在 iOS 上，開啟 WhatsApp 後點選導覽列中的「設定」，再點選「聊天」，然後選擇「封存所有聊天」，即可封存你的 WhatsApp 聊天。",
  howToArchiveAndroid: "如何在 Android 上封存所有 WhatsApp 聊天",
  howToArchiveAndroidLong:
    "在 Android 上，開啟 WhatsApp 後點選右上角的三個點圖示。點選「設定」，再點選「聊天」。在新畫面中點選「聊天記錄」，然後選擇「封存所有聊天」。",
  howToBackupiOS: "如何在 iOS（含 iOS 14）上備份 WhatsApp 聊天",
  howToBackupiOSLong:
    "備份 iPhone 上的 WhatsApp 聊天後，就能輕鬆將帳號轉移到新裝置。開啟 WhatsApp，點選右下角的「設定」，然後點選「聊天」和「聊天備份」，接著按下「立即備份」。",
  howToBackupAndroid: "如何在 Android 上備份 WhatsApp 聊天",
  howToBackupAndroidLong:
    "要在 Android 裝置上備份 WhatsApp 聊天，請點選螢幕右上角的三個點。點選「設定」，然後點選「聊天」。接著點選「聊天備份」，並在下一個畫面按下「備份」按鈕。",
  howToTransferSignal: "如何將 WhatsApp 群組聊天轉移到 Signal\n",
  howToTransferSignalLong:
    "在 Signal 中，和你的 WhatsApp 聯絡人建立一個群組，然後點選該群組或右上角的三個點。在設定畫面中點選群組連結並複製。最後前往 WhatsApp，將連結貼到你想遷移的群組聊天輸入框中。",
  howToTransferTelegram: "如何將 WhatsApp 轉移到 Telegram",
  howToTransferTelegramLong:
    "在 WhatsApp 中開啟你想轉移的聊天，點選右上角的三個點。選擇「匯出聊天」，然後在分享選單中選擇 Telegram。你可以選擇含或不含媒體進行匯出。想轉移的每個聊天都可以重複此步驟。",
  howToTransferToIphone: "如何將 WhatsApp 從 Android 轉移到 iPhone",
  howToTransferToIphoneLong:
    "目前沒有簡單的方法可以在兩種作業系統之間轉移聊天。最簡單的做法是將你想保留的聊天封存為 PDF，然後重新開始。",
  fileWrong:
    "<strong>檔案格式錯誤！</strong> <br />\n          請上傳你匯出聊天時取得的 <strong>.txt</strong> 或 <strong>.zip</strong> 檔案！",
  fileDrop: "現在放開即可上傳檔案！",
  fileDone: "<strong>完成！</strong>請查看下方的分析結果。",
  fileSuccess: "<strong>拖曳</strong>或<strong>選擇</strong>",
  fileSelect: '<strong style="text-decoration: underline">選擇</strong>',
  fileAnother: "另一個檔案來進行分析。",
  fileZip: "將你的 WhatsApp .zip 或 .txt 檔案拖曳到此方框中。",
  fileProcessing: "正在<strong>處理</strong>你的檔案……",
  love: "由四位朋友用 ❤️ 製作。",
  pageNameSignal: "如何從 WhatsApp 切換到 Signal",
  pageNameExport: "如何匯出你的 WhatsApp 聊天",
  pageNameCourt: "WhatsApp 聊天記錄作為法庭證據",
  pageNameRelationship: "用聊天記錄證明你的關係",
  addToHomescreen: "加到主畫面",
  people: "人員",
  changeView: "切換觀看角度",
  groupChat: "選擇要個別顯示的參與者人數，其餘人員會合併在一起。",
  groupInfo:
    "如果你選擇「2」，則只會個別顯示訊息最多的兩個人，其他人會合併為「其他」。",
  infoPriv:
    '本專案為<b>開放原始碼</b>，所有程式碼都<b>公開</b>於 <b>GitHub</b>。<a class="black--text" target="_blank" href="https://github.com/SpiritFour/whatsanalyze" > 歡迎自行查看。 </a>',
  examplePDF: "聊天匯出檔的 PDF 範例：",
  exampleDataLabel: "範例資料",
  haveALook: "看看這張由 whatsanalyze.com 產生、關於我們對話的圖表。",
  testimonialHeadline: "分析你的聊天，<strong>取得第一手的資料洞察</strong>",
  jennifer:
    "視覺化我朋友的聊天後，讓我發現了很多我們關係的事。我一直以為傳最多訊息的是我。很高興能看到我們歷史中那些有趣的事實。請繼續加油，並加入更多精美的視覺效果。",
  lara: "能一眼看見完整的 WhatsApp 歷史真是太棒了。我有好幾年前的聊天記錄，看到關係如何反映在對話中，實在很驚人。我很喜歡我的檔案不會被上傳，而且它直接在我的瀏覽器中執行。",
  says: "說",
  about: "關於我們",
  impressumLanguageNote:
    "依德國法律規定，以下的版權聲明與隱私權政策以德文具有法律效力的原文為準。服務條款則為英文。",
  aboutPoints:
    "我們是一群<b>大學朋友</b>。我們最近都離開了 WhatsApp，想分析我們的聊天這些年來是如何變化的。<br /> <br /> 身為<b>資訊工程系學生</b>，我們有點偏執，總覺得自己能把每件事做得更好，因此我們自然想自己打造解決方案，讓<b>任何個人資料</b>都不會被分享或公開。",
  exampleGraphSubtitle1: "John 和 Jane 可能在下午傳最多訊息……",
  exampleGraphSubtitle2: "……而且 John 整體上比 Jane 多傳一點。",
  pdfCustomizeTitle: "想要不同的外觀嗎？",
  pdfCustomizeLink: "自訂這份 PDF：樣式、字型、封面等 →",
  pdfMadeLocally: "在這台裝置上製作：你的聊天絕不會被上傳。",
  pdfStatusCharts: "正在繪製你的圖表……",
  voicePage: {
    title: "將聊天中的語音訊息轉成文字",
    description:
      "使用 Pro，將 WhatsApp、Signal、Telegram、Facebook Messenger 與 Instagram 的語音訊息轉成文字。你可以在聊天預覽中閱讀逐字稿，並將它們儲存在你的 PDF 中。",
    pdfLink: "語音訊息轉文字",
    cta: "開啟聊天 PDF 工具",
    stepsTitle: "如何將語音訊息轉成文字",
    privacyTitle: "在你的裝置上轉錄",
    privacy:
      "你的音訊會在瀏覽器中處理，並且只留在這台裝置上。你可以選擇語音的語言，或讓模型自動偵測。",
    courtNote:
      "法庭證據 PDF 會為原始附件建立索引。若要將語音逐字稿納入對話中，請使用標準的聊天 PDF。",
    steps: {
      export: {
        title: "匯出含音訊的聊天",
        text: "上傳含音訊檔案的匯出 ZIP。如果匯出檔包含多段對話，請選擇你要的聊天。",
      },
      transcribe: {
        title: "使用 Pro 轉錄",
        text: "開啟「語音訊息轉文字」，然後開始轉錄。處理音訊時，請保持此分頁開啟。",
      },
      review: {
        title: "閱讀並儲存",
        text: "在聊天預覽中檢查每則語音下方的文字，然後下載包含逐字稿的聊天 PDF。",
      },
    },
  },
  voiceTranscript: {
    needsMedia:
      "這些語音訊息的音訊未載入：此聊天是在沒有媒體的情況下還原的。請再次拖入匯出檔（含媒體的 .zip）以進行轉錄。",
    title: "語音訊息轉成的文字",
    count: "此聊天共有 {count} 則語音訊息。",
    description:
      "在你的 PDF 中寫出每則語音訊息的內容。轉錄在本機完成，支援英文、西班牙文、德文等多種語言，不會上傳任何內容。",
    downloadNote:
      "第一次轉錄會下載約 {size} MB 的語音模型。你的瀏覽器可以重複使用這份下載內容。",
    language: "語言",
    auto: "自動偵測",
    model: "模型",
    modelBase: "標準（{size} MB）",
    modelSmall: "更精準（{size} MB）",
    suggestAccurate:
      "對於法文，「更精準」的錯誤大約少一半。但它的下載檔案較大，也需要較長的時間。",
    start: "轉錄 {count} 則語音訊息",
    unlock: "使用 Pro 解鎖",
    stop: "停止",
    downloading: "正在下載語音模型……{percent}%",
    starting: "正在啟動語音模型……",
    progress: "正在轉錄第 {done} 則（共 {total} 則）語音訊息",
    estimating: "正在計算剩餘時間……",
    timeLeft: "約剩 {time}",
    keepOpen: "在本機執行。請保持此分頁開啟；如果停止，已完成的部分會被保留。",
    done: "已轉錄 {total} 則語音訊息中的 {count} 則：它們已加入你的 PDF。",
    failed:
      "{count} 則沒有逐字稿。你可以重試，或直接下載保留這些原始語音的 PDF。",
    error: "轉錄意外中斷。請再試一次，或下載不含語音逐字稿的 PDF。",
    promptTitle: "要將語音訊息轉成文字並加入嗎？",
    promptBody:
      "有 {count} 則語音訊息尚無逐字稿。它們可以在你的裝置上轉錄，並將每則語音的內容印在其下方。",
    promptYes: "轉錄，然後下載",
    promptNo: "不轉錄，直接下載",
    counting: "正在計算語音訊息……",
    estimate:
      "音訊長度 {audio}：在電腦上通常約需 {time}，在手機上會更久。你會看到目前的進度。",
    seconds: "{count} 秒",
    minutes: "{count} 分鐘",
  },
  pdfStatusPreparing: "正在整理你的訊息和照片……",
  pdfStatusPages: "正在排版頁面……{percent}%",
  purchaseConfirming: "已收到付款，正在確認你的購買……",
  purchaseBuilding: "謝謝！正在製作你的 PDF……",
  purchaseNeedsMedia: "付款完成。語音訊息還需要一個步驟",
  purchaseNeedsMediaHint:
    "此聊天是在沒有音訊的情況下還原的。請再次拖入匯出檔（含媒體的 .zip）：語音訊息會被轉成文字，之後你的 PDF 會立即製作完成。",
  purchaseReady: "你的 PDF 已完成",
  purchaseReadyHint: "已儲存到你的裝置。你可以點選「立即下載」重新下載。",
  purchaseFailed: "付款已完成，但無法製作 PDF",
  purchaseFailedHint: "點選「立即下載」以再試一次。",
  pdfPrintReadyHint: "你的 PDF 已完成：再點一次即可列印或分享。",
  pdfSaveOpen: "儲存 PDF",
  pdfSaveReadyHint: "你的 PDF 已完成：再點一次，然後選擇「儲存到『檔案』」。",
  purchaseReadyTapHint: "點選「儲存 PDF」，然後選擇「儲存到『檔案』」。",
  pdfAssembling: "正在整合頁面……長時間的聊天可能需要幾秒鐘。",
  waitingForPDF:
    "製作 PDF 可能需要一些時間，視你的裝置而定，有時長達 10 分鐘。請耐心等候。",
  chatTimeline: "聊天時間軸",
  messagesPerDay: "每日訊息數",
  messagesPer: "每",
  person: "個人",
  hour: "小時",
  timeOfDay: "一天中的時段",
  month: "月份",
  weekday: "星期",
  wordCloud: "文字雲",
  downloadAllGraphs: "一次下載所有圖表！",
  shareWithFriends: "與朋友分享吧，全部免費，專屬於你 ❤️️",
  downloadResults: "下載結果",
  shareLinkCtaTitle: "用連結分享你的結果",
  shareLinkCtaSubtitle:
    "只會分享此頁面上的圖表。你的訊息不會被上傳，也無法透過連結讀取。",
  shareLinkTitle: "我的 WhatsApp 聊天分析",
  shareLinkCreateAndShare: "建立連結並分享",
  shareLinkCreateAndCopy: "建立連結並複製",
  shareLinkCopied: "連結已複製到剪貼簿",
  shareLinkShared: "連結已分享",
  shareLinkError: "無法建立連結，請再試一次。",
  shareLinkTooLarge:
    "這些結果太大，無法以連結分享。你仍可以將圖表以圖片形式分享。",
  shareLinkInviteText:
    "看看我們的聊天長什麼樣子！你也來分析你的吧，它絕不會離開你的手機。",
  sharedHighlightsLoading: "正在開啟分享的結果……",
  sharedHighlightsMissing: "無法取得這些結果",
  sharedHighlightsErrorText: "連結可能不完整，或結果已被移除。",
  sharedHighlightsCtaTitle: "想知道你自己的聊天嗎？",
  sharedHighlightsCtaText: "直接在你的瀏覽器中分析。你的訊息絕不會被上傳。",
  sharedHighlightsCtaButton: "分析我的聊天",
  socialCardOverviewKicker: "我們的聊天",
  socialCardOverviewTitle: "用數字看完整故事",
  socialCardMessages: "訊息",
  socialCardDays: "天數",
  socialCardPeople: "人數",
  socialCardPerDay: "每天",
  socialCardDuelKicker: "對決",
  socialCardDuelTitle: "誰比較愛說話？",
  socialCardVoiceNotes: "語音訊息",
  socialCardClockKicker: "全天候",
  socialCardClockTitle: "夜貓子 vs. 早起鳥",
  socialCardNightOwl: "夜貓子",
  socialCardEarlyBird: "早起鳥",
  socialCardEmojiKicker: "表情符號排行榜",
  socialCardEmojiTitle: "最常用的表情符號",
  socialCardWordsKicker: "招牌用語",
  socialCardWordsTitle: "只有他們會用的字詞",
  lookingFor: "正在尋找",
  pdfDownload: "PDF 下載",
  loadingMedia:
    "正在載入你的<span>圖片</span>、<span>影片</span>和<span>文件</span>",
  downloadFreePreviewPDF: "下載<b>免費預覽</b> PDF",
  downloadFullChatPDF: "下載<b>完整聊天</b> PDF",
  popupTitle: "解鎖完整 PDF",
  popupSubtitle: "訂閱即可用於每個聊天，或只為這一個聊天一次付費。",
  popupInfo: "透過 Stripe 安全結帳。付款確認後，PDF 會立即下載。",
  downloadNow: "立即下載",
  bestValue: "最超值",
  popupFirstMonth: "首月",
  popupSubscriptionPerk:
    "每個聊天都可享有完整的 AI 解讀與 AI 教練，並可下載所有聊天的完整 PDF。",
  popupSubscriptionTerms: "之後每月 {price}，隨時可取消。",
  popupSubscriptionMore: "查看 Pro 的所有內容",
  popupOneTimePerk: "僅適用於此聊天。無需帳號，也無需訂閱。",
  closeButton: "關閉",
  pricingTitle: "選擇你的方案",
  pricingSubtitle: "選擇符合你需求的方案。",
  freeTierTitle: "免費方案",
  freeTierDescription: "結果有限，並可一次性下載預覽 PDF。",
  chooseFreeTier: "選擇免費",
  oneTimeTitle: "單次付費",
  oneTimeDescription: "下載你聊天的完整 PDF 報告，只需 {price}。",
  chooseOneTime: "立即購買",
  subscriptionTitle: "每月訂閱",
  subscriptionDescription:
    "每個聊天都可享有完整的 AI 解讀與教練，並可無限下載完整 PDF。首月 {price}，之後每月 {monthlyPrice}。",
  subscriptionPriceFirstMonth: "首月 {price}",
  subscriptionPriceAfter: "每月 {price}",
  chooseSubscription: "立即訂閱",
  then: "之後",
  toolsHub: {
    supportTitle: "聽起來很嚴重。你不必獨自面對。",
    supportText:
      "如果你或其他人身陷危險，請立即撥打當地的緊急電話。若想獲得專業人員提供的免費、保密協助，請到 findahelpline.com 尋找你所在國家的專線。",
    headerTools: "工具",
    seoTitle: "WhatsApp 工具與實用程式套件 – WhatsAnalyze",
    seoDescription:
      "探索獨立、快速且 100% 私密的 WhatsApp 聊天工具。從不活躍時間追蹤、訊息計數到回覆延遲，全部在你的瀏覽器中完成處理。",
    ogTitle: "WhatsApp 工具與實用程式套件 – WhatsAnalyze",
    ogDescription:
      "單一用途、快速的 WhatsApp 工具。查看誰最後傳訊息、計算訊息數，並檢視沉默間隔，無需上傳任何資料。",
    heroEyebrow: "WhatsApp 工具與實用程式",
    heroTitle: "專為你的 WhatsApp 聊天設計的單一用途工具",
    heroSubtitle:
      "快速、專注的本機工具。無需上傳到伺服器，就能針對你的對話提出具體問題，完全保護隱私。",
    heroCta: "開啟不活躍時間追蹤器",
    heroNote: "100% 在瀏覽器中執行 · 不上傳到伺服器 · 免費且開放原始碼",
    heroCardBadge: "即時微型工具",
    heroCardTitle: "誰最後傳訊息？",
    heroCardDesc:
      "計算沉默的時長、輪流回覆的延遲，並找出你聊天中最長的空白間隔。",
    heroCardBtn: "試用不活躍時間追蹤器 →",
    sectionToolsEyebrow: "現有與即將推出的工具",
    sectionToolsTitle: "選擇你想衡量的內容",
    sectionToolsText:
      "每個工具都直接在你的瀏覽器中執行。無需註冊，也不會將任何資料上傳到伺服器。",
    toolInactivityTitle: "不活躍與最後訊息追蹤器",
    toolInactivityText:
      "找出誰傳了最後一則訊息、計算沉默時長、測量回覆延遲，並精準找出歷史聊天中的空白間隔。",
    toolAiTitle: "AI 聊天分析器",
    toolAiText:
      "讓 AI 描述你的聊天：每個人的角色、你們的互動方式、話題與最精彩的時刻。可在你的裝置上或雲端執行。",
    toolPdfTitle: "WhatsApp 聊天轉 PDF",
    toolPdfText:
      "你的聊天就如同在手機上看到的樣子：iPhone 或 Android、淺色或深色，或是為紙本省墨的版本。可預覽、列印或下載 PDF。",
    toolCourtTitle: "法庭與法律證據 PDF",
    toolCourtText:
      "將 WhatsApp 聊天格式化為可作為法庭證據、具防竄改性的 PDF 逐字稿，包含精確時間戳記與發送者驗證。",
    toolRelationshipTitle: "簽證用關係證明",
    toolRelationshipText:
      "為移民申請產生經驗證的聊天時間軸、訊息頻率圖表，以及持續聯繫的紀錄。",
    toolCounterTitle: "訊息與行數計數器",
    toolCounterText:
      "計算原始行數、每人的訊息量分布，以及一對一與群組聊天中的發言比例。",
    toolVocabularyTitle: "字數與詞彙計數器",
    toolVocabularyText: "查看你們對話中的總字數、平均句長與詞彙豐富度。",
    toolHeatmapTitle: "聊天高峰時段與熱度圖",
    toolHeatmapText:
      "分析 24 小時內聊天活動的高峰時段，比較白天與夜間的對話模式。",
    openTool: "開啟工具",
    comingSoon: "即將推出",
    sectionPillarsEyebrow: "隱私優先的設計",
    sectionPillarsTitle: "為什麼只在本機執行的聊天工具很重要",
    sectionPillarsText:
      "你的私人對話非常敏感。因此我們絕不會透過外部網路傳送你的資料。",
    pillar1Title: "100% 瀏覽器內隱私",
    pillar1Text:
      "聊天文字、時間戳記或媒體檔案都絕不會傳送到伺服器。所有運算都在你裝置的記憶體中本機完成。",
    pillar2Title: "免設定，即時結果",
    pillar2Text:
      "無需註冊帳號，也無需安裝應用程式。只要拖入你的 WhatsApp 匯出檔，幾毫秒內就能查看指標。",
    pillar3Title: "開放原始碼且可驗證",
    pillar3Text:
      "程式碼透明且可由第三方獨立稽核，託管於 GitHub。你的私人通訊始終完全由你掌控。",
    sectionStepsEyebrow: "運作方式",
    sectionStepsTitle: "幾秒鐘內從聊天匯出到取得洞察",
    step1Title: "匯出你的 WhatsApp 聊天",
    step1Text:
      "在你的 iPhone 或 Android 手機上，從 WhatsApp 匯出任何一對一或群組聊天（不含媒體）。",
    step2Title: "選擇一個微型工具",
    step2Text: "選擇你想回答的特定問題，例如不活躍時間、訊息數或回覆延遲。",
    step3Title: "立即取得私密答案",
    step3Text: "即時檢視你的指標，或無縫切換到完整分析器，進行深入分析。",
    guideLink: "詳細的 WhatsApp 匯出指南",
    ctaTitle: "想在同一個儀表板看到完整畫面？",
    ctaButton: "啟動完整 WhatsApp 分析器",
    ctaNote: "分析所有圖表、文字雲、年度回顧故事，並匯出精美的 PDF 書籍。",
    disclaimer:
      "WhatsAnalyze 是獨立的開放原始碼專案，與 WhatsApp 或 Meta 無關聯，也未獲其認可或贊助。",
    analyticsGroupTitle: "聊天分析與指標",
    analyticsGroupDesc:
      "快速、專注的瀏覽器內工具，用於衡量對話動態、訊息數、詞彙與活躍時段。",
    courtGroupTitle: "PDF 匯出與法律證明",
    courtGroupDesc:
      "可作為法庭證據的 PDF 逐字稿，以及經驗證的關係時間軸，格式適用於法律程序與移民申請。",
    situationsGroupTitle: "了解目前的狀況",
    toolSameFightText:
      "看看你們爭吵時反覆出現的是什麼，並獲得換個方式溝通的建議。",
    toolTextingFirstText: "誰先開啟對話，以及你們各自回覆的速度。",
    toolLosingInterestText:
      "回覆時間、最長的沉默，以及目前的狀況，冷靜地呈現在你眼前。",
    toolWhatToReplyText:
      "將你的草稿改寫成更冷靜、更清楚，又仍然像你本人的回覆。",
  },
  homeLanding: {
    heroTitle: "幾秒鐘分析你的 {messenger}",
    heroMessenger: "{messenger} 聊天",
    worksWith: "支援",
    howToExport: "如何匯出你的 {messenger} 聊天",
    wrappedButton: "查看你的故事",
    wrappedNav: "年度回顧 — 將聊天化為故事",
    heroEyebrow: "WhatsApp 聊天分析器",
    heroSubtitle:
      "看看誰傳最多訊息、什麼時候傳、聊些什麼。聊天內容只在你的瀏覽器中讀取，絕不上傳。",
    resultsEyebrow: "你的聊天",
    resultsTitle: "你的分析結果",
    sampleResultsTitle: "範例聊天分析",
    sampleOwnChat: "用你自己的聊天試試",
    previewEyebrow: "你會得到什麼",
    previewTitle: "用圖表訴說你的聊天故事",
    previewText:
      "每小時訊息數、發言佔比、文字雲與有趣事實。這是一段真實的聊天，分析方式與你的完全相同。",
    wrappedEyebrow: "今年新推出",
    pdfEyebrow: "PDF 匯出",
    pdfText:
      "將整段對話轉換為乾淨、可列印的文件，前面是統計數據，後面則是每一則訊息。",
    pressTitle: "媒體與讀者的信任之選",
    faqEyebrow: "你應該知道的事",
    aboutEyebrow: "我們是誰",
    ctaTitle: "準備好查看你自己的聊天了嗎？",
    // The feature row along the foot of the home page's first screen
    // (components/landing/HomeFeatures.vue)
    features: {
      label: "你會得到什麼",
      pdfTitle: "聊天轉成 PDF",
      pdfText: "每一則訊息，都能列印保存。",
      aiEyebrow: "AI 禮物點子",
      aiQuestion: "送給聊天對象最好的禮物會是什麼？",
      aiCta: "問問 AI",
      chartsTitle: "圖表與統計",
      chartsText: "誰傳最多、什麼時候、聊些什麼。",
    },
  },
  metaJsonRequired:
    "在 Facebook、Messenger 或 Instagram 中請求匯出時，請選擇 JSON，然後開啟 JSON 檔案或 ZIP。",
  telegramJsonRequired:
    "在 Telegram Desktop 中選擇「機器可讀取的 JSON」，然後上傳 result.json 或壓縮的匯出資料夾。",
  toolDropzone: {
    localEngine: "本機引擎",
    zeroCloud: "零雲端傳輸",
    private: "100% 私密",
    aiCloud: "雲端 AI：僅限匿名化資料",
    aiTraining: "不用於模型訓練",
    dropTitle: "將你的 WhatsApp 聊天匯出檔拖曳到這裡",
    dropSubtitle:
      "支援 WhatsApp、Signal、Telegram、Facebook Messenger、Instagram、LINE 與 KakaoTalk 的匯出檔",
    selectFile: "選擇聊天檔案",
    trySample: "使用範例聊天試試",
    sampleFailed: "無法載入範例聊天。請檢查網路連線後再試一次。",
    analyzingTitle: "正在分析對話中的空白間隔……",
    analyzingSubtitle: "正在計算時間戳記、回覆延遲與參與者的不活躍狀況",
    switchFile: "切換檔案",
    messagesAnalyzedIn: "{count} 則訊息 • 分析耗時 {time} 毫秒",
    messagesRestored: "{count} 則訊息 • 無需重新上傳",
    dismiss: "關閉",
    exportHelp: {
      open: "怎麼取得聊天檔案？",
      title: "取得你的 {messenger} 聊天檔案",
      intro: "大約一分鐘。在手機上照著步驟做，然後回到這個頁面。",
      remember:
        "儲存檔案時記下資料夾，例如「我的 iPhone」或「下載」。等一下就從那裡選取。",
      cantFind: "找不到檔案？",
      tipIphone:
        "iPhone：點「選擇聊天檔案」，再點「瀏覽」，打開你儲存的資料夾。iCloud 雲碟裡的檔案點一下就會下載。",
      tipUnzipped: "如果手機把檔案解壓縮了，打開資料夾，選裡面的 .txt 檔案。",
      tipAndroid:
        "Android：到「下載」裡找。或把這個網站加到主畫面，就能把匯出的檔案直接分享給 WhatsAnalyze。",
      tipComputer:
        "在電腦上：先在手機匯出，把檔案傳給自己（電子郵件、AirDrop 或雲端硬碟），儲存後拖進框內。",
      afterError: "不確定要選哪個檔案？看看怎麼匯出",
      close: "關閉",
      introOther: "在 App 中照著步驟做，然後回到這個頁面。",
      platforms: {
        iphone: "iPhone",
        android: "Android",
        phone: "在手機上",
        computer: "在電腦上",
      },
      guides: {
        signal: {
          iphone: [
            "開啟 Signal，點選左上角的大頭貼，然後點選「設定」。",
            "點選「聊天」→「匯出聊天」，並用 Face ID、Touch ID 或密碼確認。",
            "選擇「匯出不含媒體」。若要保留照片和語音訊息，選擇「匯出含媒體」。",
            "點選「選擇資料夾」，在「檔案」App 中選擇「我的 iPhone」並確認。",
            "聊天匯出完成後，回到這裡，點「選擇聊天檔案」，打開 signal-export 資料夾。",
            "選擇 main.jsonl，再選你要的聊天。匯出檔包含所有聊天，只會分析你選的那一個。",
          ],
          android: [
            "開啟 Signal，點選大頭貼，然後點選「設定」。",
            "點選「聊天」→「匯出聊天紀錄」，並用指紋、臉部辨識或螢幕鎖解鎖。",
            "選擇「匯出不含媒體」。若要保留照片和語音訊息，選擇「匯出含媒體」。",
            "點選「選擇資料夾」，選「下載」，並允許 Signal 使用它。",
            "出現「聊天匯出完成」後，回到這裡，點「選擇聊天檔案」，打開「下載」中的 signal-export 資料夾。",
            "選擇 main.jsonl，再選你要的聊天。找不到「匯出聊天紀錄」？請到 Play 商店更新 Signal。",
          ],
        },
        telegram: {
          computer: [
            "Telegram 只能在電腦上的 Telegram Desktop (desktop.telegram.org) 匯出聊天。請安裝並登入。",
            "開啟聊天，選擇 ⋮ →「匯出聊天紀錄」。",
            "在「格式」選擇「機器可讀的 JSON」。需要的話，在「媒體」勾選語音訊息或照片。",
            "按「匯出」，等待完成。",
            "回到這裡，選擇 result.json。若要保留媒體，把整個匯出資料夾壓縮成 ZIP 再選取。",
          ],
        },
        facebook: {
          any: [
            "在 Facebook 的設定中開啟「帳號中心」，或在瀏覽器前往 accountscenter.facebook.com。",
            "選擇「你的資訊和權限」→「匯出你的資訊」。部分帳號會顯示「下載你的資訊」。",
            "選擇你的 Facebook 個人檔案，然後選擇「匯出到裝置」。",
            "勾選「訊息」，選擇日期範圍，並將格式設為 JSON。開始匯出。",
            "Facebook 會準備檔案，完成後通知你，可能需要一段時間。之後下載 ZIP 檔。",
            "回到這裡，選擇 ZIP 檔，再選擇對話。",
          ],
        },
        instagram: {
          any: [
            "在 Instagram 開啟你的個人檔案，點選 ☰ 並開啟「帳號中心」，或在瀏覽器前往 accountscenter.instagram.com。",
            "選擇「你的資訊和權限」→「匯出你的資訊」。部分帳號會顯示「下載你的資訊」。",
            "選擇你的 Instagram 個人檔案，然後選擇「匯出到裝置」。",
            "勾選「訊息」，選擇日期範圍，並將格式設為 JSON。開始匯出。",
            "Instagram 會準備檔案，完成後通知你，可能需要一段時間。之後下載 ZIP 檔。",
            "回到這裡，選擇 ZIP 檔，再選擇對話。",
          ],
        },
        line: {
          phone: [
            "在 LINE 中開啟對話，點選上方角落的 ≡。",
            "點選「設定」→「匯出聊天紀錄」。部分版本會顯示「其他設定」→「匯出聊天紀錄」。",
            "把 .txt 檔儲存到手機，或傳給自己。",
            "回到這裡，點「選擇聊天檔案」，選取 .txt 檔。",
          ],
        },
        kakaotalk: {
          phone: [
            "在 KakaoTalk 中開啟聊天室，點選 ≡，再點 ⚙ 設定圖示。",
            "點選「匯出訊息」。「僅傳送文字」會產生 .txt 檔；儲存所有訊息則會把照片和影片放入 ZIP。",
            "把檔案儲存到手機，或傳給自己。",
            "回到這裡，點「選擇聊天檔案」，選取 .txt 檔或 ZIP。",
          ],
          computer: [
            "Windows 版 KakaoTalk 會把聊天室匯出成 .txt 檔，Mac 版則是 .csv 檔。",
            "在 App 中匯出聊天室，再把檔案拖進這裡的框內。",
          ],
        },
      },
    },
  },
  chatChooser: {
    title: "要哪一個聊天？",
    intro: "此匯出檔包含多個聊天。請選擇要開啟的聊天，它會留在這台裝置上。",
    messages: "{count} 則訊息",
  },
  uploadFlow: {
    skip: "直接上傳",
    reportTitle: "取得你的 {messenger} 分析報告",
    direct: "點此直接上傳",
    showSample: "先看範例",
    privateLine: "100% 私密 – 資料留在你的裝置上",
    tryNow: "立即分析你的聊天",
    titles: {
      ai: "取得你的 {messenger} AI 聊天報告",
      pdf: "把你的 {messenger} 聊天轉成 PDF",
      court: "取得你的 {messenger} 聊天證據 PDF",
      words: "取得你的 {messenger} 用詞報告",
      messages: "計算你的 {messenger} 聊天訊息",
      heatmap: "取得你的 {messenger} 活動熱圖",
      inactivity: "取得你的 {messenger} 沉默期報告",
      wrapped: "取得你的 {messenger} Wrapped",
    },
    ctas: {
      ai: "用 AI 分析聊天",
      pdf: "建立我的 PDF",
      court: "建立證據 PDF",
      wrapped: "建立我的 Wrapped",
    },
    ctaAnother: "改用其他聊天",
    sample: "看看範例聊天",
    progress: "第 {step} 步，共 {total} 步",
    back: "返回",
    close: "關閉",
    appTitle: "你的聊天來自哪個 App？",
    appText: "我們會告訴你如何取得檔案。",
    stepsTitle: "取得你的 {messenger} 聊天檔案",
    haveFile: "我已經有檔案了",
    pickTitle: "選擇你的聊天檔案",
    pickText: "你剛剛儲存的檔案。",
    stepsAgain: "再看一次步驟",
    privacy: "只在你的瀏覽器中讀取，不會上傳任何資料。",
    reading: "正在讀取 {count} 則訊息…",
    read: "已讀取 {count} 則訊息",
  },
  whoAreYou: {
    title: "哪一位是你？",
    text: "讓你的訊息顯示為你的：在聊天、PDF、AI 和 Wrapped 中。只存在這部裝置上。",
    skip: "略過",
  },
  library: {
    saved: "已儲存在這台裝置上",
    dontKeep: "不保留",
    notKept: "未保存在這台裝置上",
    keep: "保留",
    notKeptUnavailable:
      "此瀏覽器在這裡不允許保存，例如在私密視窗中。聊天會保持開啟，直到你關閉此分頁。",
    notKeptFull: "這台裝置的儲存空間已滿。聊天會保持開啟，直到你關閉此分頁。",
    panelOpen: "保存在這台裝置上的內容",
    yourChats: "你的聊天",
    open: "開啟",
    more: "更多選項",
    continueIn: "在 {tool} 中繼續",
    forget: "移除",
    forgetConfirm: "要在這台裝置上移除「{name}」嗎？",
    cancel: "取消",
    showAll: "顯示全部（{count}）",
    peopleMore: "{names}以及另外 {count} 人",
    openedAgo: "開啟於 {time}",
    useSaved: "使用已儲存的聊天",
    useAnother: "使用另一個已儲存的聊天",
    runOnChat: "對你與 {name} 的聊天執行此操作",
    runOnGroup: "對 {name} 執行此操作",
    offerNote: "已儲存在這台裝置上 · 無需重新上傳",
    headerButton: "你在這台裝置上的聊天",
    panelTitle: "已儲存在這台裝置上",
    panelIntro:
      "你的聊天保存在此瀏覽器中，讓你無需再次上傳即可回來查看。它們絕不會離開這台裝置，也絕不會儲存在我們的伺服器上。",
    panelShared:
      "使用此瀏覽器的任何人都能開啟它們。若是共用裝置，請在用完後移除。",
    forgetThis: "移除此聊天",
    storageTitle: "儲存空間",
    storageChats: "你儲存的聊天佔用 {size}。",
    storageSite: "本網站在此保存的所有內容：可用 {quota} 中的 {used}。",
    persisted: "此瀏覽器會可靠地保留這些資料。",
    notPersisted:
      "當儲存空間不足，或數週未造訪時，此瀏覽器可能會清除這些資料。",
    persistButton: "要求瀏覽器保留這些資料",
    persistDenied: "瀏覽器拒絕了此要求。備份檔案才是永遠安全的副本。",
    iosHint:
      "在 iPhone 與 iPad 上，若數週未造訪，Safari 會清除網站資料。若要保留你的聊天，請將 WhatsAnalyze 加到主畫面：點選分享，然後選擇「加入主畫面」。",
    backupTitle: "備份",
    backupText:
      "將所有已儲存的聊天下載為一個檔案。若要還原，請將檔案拖曳到此面板或任一上傳方框中。",
    backupDownload: "下載備份",
    backupRestore: "還原備份",
    backupDownloaded: "備份中的聊天數：{count}",
    backupRestored: "已從備份還原的聊天數：{count}",
    backupInvalid: "此檔案不是 WhatsAnalyze 備份。",
    forgetTitle: "移除",
    autoForget: "移除 90 天未開啟的聊天",
    autoForgetText:
      "每次你回來時都會檢查。網站關閉時，瀏覽器無法刪除任何內容。",
    forgetAll: "全部移除",
    forgetAllConfirm:
      "要移除此裝置上所有已儲存的聊天、解讀與對話嗎？此操作無法復原。",
    readingsTitle: "先前的解讀",
    readingGeneral: "一般解讀",
    ranLocal: "在這台裝置上",
    ranCloud: "雲端",
    ranPreview: "雲端預覽",
  },
  askAiCard: {
    sent: "選擇問題後，聊天會先在你的裝置上匿名化，再傳送給 AI（Anthropic 或 OpenAI）。",
    title: "向 AI 詢問這段聊天",
    text: "超越數字：讓 AI 閱讀這段聊天並回答你的問題。內容會先在你的裝置上匿名化，且無需重新上傳。",
  },
  resultsLenses: {
    title: "仔細看看",
    text: "根據每則訊息的發送時間作答，並在你的裝置上計算。",
  },
  toolsAi: {
    autoSend: "{n} 秒後傳送給 AI",
    autoSendCancel: "取消",
    sendTitle: "將這份解讀傳送給{name}",
    sendTitleAnyone: "將這份解讀傳送給對方",
    sendText:
      "這是關於你們兩人如何交談的內容，而非針對哪一方，因此可以分享。對方會看到完全相同的解讀，之後也可以取得自己的解讀。",
    sendWho: "你是哪一位？",
    sendButton: "傳送給{name}",
    sendButtonAnyone: "傳送這份解讀",
    sendPreparing: "正在建立私密連結……",
    sendPreviewMessage: "你傳給{name}的 WhatsApp 訊息",
    sendPreviewPage: "{name}開啟連結時會看到的內容",
    sendWhatsApp: "在 WhatsApp 中傳送",
    sendBack: "返回",
    sendDone: "WhatsApp 正在開啟：請在那裡選擇你與{name}的聊天並傳送。",
    shareTitle: "分享這份分析",
    shareTextCard: "把你的解讀做成卡片，附上完整分析的連結。",
    shareTextPlain: "用私人連結傳送完整分析。",
    shareButton: "分享連結",
    shareCopy: "複製連結",
    shareCopiedCard: "已複製連結。貼到聊天中，卡片就會顯示為預覽。",
    shareDrawing: "正在繪製你的卡片…",
    shareTryStyle: "試試其他風格",
    shareRetry: "再試一次",
    shareLastPicture: "今天的最後一張卡片",
    sharePicturesLeft: "今天還剩 {left} 張",
    shareNoMore: "明天可以再做更多卡片",
    shareCardFailed: "卡片無法繪製。沒有卡片，連結也能使用。",
    shareCardRefused: "這段聊天無法繪製，但連結可以使用。",
    sharePrivacyCard:
      "卡片由 OpenAI 根據分析中的角色、氛圍、話題和一個時刻繪製，絕不使用名字或聊天訊息。分享後，卡片和那句話會成為連結的預覽：任何拿到連結的人都能在 30 天內看到。分析內容本身仍然是端對端加密。",
    sharePrivacyPlain: "連結經過端對端加密：只有擁有完整連結的人才能打開。",
    shareMessage: "AI 眼中的我們的聊天：",
    sharePreviewAbout:
      "AI 讀了我們的聊天：誰是誰、我們怎麼聊、聊些什麼。點開看完整分析。",
    imageKicker: "AI 眼中的我們的聊天",
    imageAlt: "聊天插圖：{vibe}",
    sendFineprint:
      "連結已加密，只有擁有完整連結的人才能開啟。它包含這份解讀，而非聊天本身。",
    sendMessageBetter:
      "我根據我們的 WhatsApp 聊天，請 AI 分析我們該如何更好地溝通。以下是它的回答：{link}",
    sendMessageNone:
      "我請 AI 閱讀了我們的 WhatsApp 聊天。以下是它看到的內容：{link}",
    sentEyebrow: "與你分享",
    sentTitle: "{name}與你分享了一份聊天解讀",
    sentTextBetter:
      "{name}根據你們的 WhatsApp 聊天，請 AI 分析你們兩人該如何更好地溝通。以下是{name}取得的解讀，未經任何更動。",
    sentTextNone:
      "{name}請 AI 閱讀你們兩人之間的 WhatsApp 聊天。以下是{name}取得的解讀，未經任何更動。",
    sentNote: "這是 AI 從聊天中讀到的內容，並非{name}所寫。",
    sentCtaTitle: "取得你自己對這段聊天的解讀",
    sentCtaText:
      "你的手機上也有同一段聊天。從 WhatsApp 匯出它，看看 AI 會從中讀到什麼。你的第一份解讀是免費預覽，而且聊天會先在你的裝置上匿名化，AI 才會看到。",
    sentCtaUpload: "用我自己的聊天試試",
    sentCtaSample: "先試試範例",
    cloudAllowance: "今天還剩 {remaining}／{limit} 次雲端分析",
    cloudAllowanceOut: "今天的雲端分析次數已用完，明天會重新開放。",
    faq6Q: "使用雲端 AI 前，我需要先刪除任何內容嗎？",
    faq6A:
      "在傳送任何內容之前，姓名、電話號碼、電子郵件、連結與銀行帳號（IBAN）都會自動替換。不過，聊天中輸入的密碼、PIN 碼與其他機密資訊無法被可靠地辨識。如果你的聊天包含這類內容，請使用裝置端 AI，或開啟「查看雲端 AI 將收到的確切內容」並先行檢查。",
    askTitle: "加入個人化內容（選填）",
    askMeLabel: "你是哪一位？",
    askLabel: "你想知道什麼？",
    ask_into: "對方對我有好感嗎？",
    ask_arguments: "誰的論點比較有說服力？",
    ask_worried: "有什麼我應該擔心的事嗎？",
    ask_gift: "送給對方什麼禮物比較好？",
    ask_effort: "誰在這段聊天中比較用心？",
    ask_better: "我們該如何更好地溝通？",
    askCustom: "提出你自己的問題",
    askCustomPlaceholder: "例如：為什麼我們的對話總是無疾而終？",
    askNeedsMe: "請先選擇你是哪一位，這樣 AI 才知道是誰在提問。",
    askAboutBoth: "以你們兩人的名字撰寫，之後可以傳送給{name}。",
    askBackgroundLabel: "AI 應該知道什麼？",
    askBackgroundPlaceholder: "例如：我們七月分手了，但現在仍然每天聊天。",
    askBackgroundNote:
      "聊天中看不到的內容，例如你們彼此的關係，或聊天之外發生的事。與聊天內容一樣，姓名、號碼與連結都會被移除。",
    progressKeepOpen: "請保持此頁面開啟，切換應用程式會暫停 AI。",
    reportCoverage: "{total} 則訊息，{from} – {to}・AI 讀取了其中 {read} 則",
    reportCoverageParts:
      "{total} 則訊息，{from} – {to}・AI 分 {parts} 個部分讀取了其中 {read} 則",
    progressRead: "正在讀取你的聊天：第 {part} 部分，共 {total} 部分",
    progressWrite: "正在撰寫你的報告……",
    localCrashed:
      "上次，這台裝置在執行裝置端 AI 時記憶體不足，頁面因此重新載入。你可以關閉其他應用程式與分頁後再試一次，或使用可在任何手機上運作的雲端 AI。",
    progressDownload: "正在下載 AI 模型（僅需一次）：{done} / {total} MB",
    progressEta: "約剩 {time}",
    progressEtaPending: "正在估算剩餘時間……",
    progressPrepare: "正在裝置上準備 AI，無需再下載任何內容……",
    stage_download: "下載中",
    stage_prepare: "準備中",
    stage_read: "讀取中",
    localDownloaded: "此裝置上已下載",
    dataTitle: "要使用行動數據下載 {gb} GB 嗎？",
    dataTextCellular:
      "你似乎正在使用行動數據。裝置端 AI 需要一次性下載約 {gb} GB，可能會耗盡你的數據方案或產生額外費用。如果可以，請先連接 Wi-Fi。",
    dataTextUnknown:
      "我們無法判斷你是否使用 Wi-Fi。裝置端 AI 需要一次性下載約 {gb} GB——在行動數據下，可能會耗盡你的數據方案或產生額外費用。",
    dataContinue: "仍要下載",
    dataCancel: "等待 Wi-Fi",
    seoTitle: "AI WhatsApp 聊天分析器 – AI 聊天分析，免費預覽",
    seoDescription:
      "WhatsApp 的 AI 聊天分析：對方是否對你有好感？誰比較用心？哪些話題一再出現？內容會先在你的裝置上匿名化。免費預覽，無需帳號。",
    ogTitle: "AI WhatsApp 聊天分析器",
    ogDescription:
      "讓 AI 閱讀你的 WhatsApp 聊天，告訴你每個人是誰、你們如何互動，以及你們聊些什麼——在你的裝置上私密處理，或在雲端處理。",
    heroEyebrow: "AI 聊天分析",
    heroTitle: "AI WhatsApp 聊天分析器",
    heroSubtitle:
      "上傳你匯出的聊天，讓 AI 描述你們的對話：整體氛圍、每個人的角色與風格、你們的互動方式、反覆出現的話題，以及最精彩的時刻。",
    heroNote:
      "AI 看到之前，內容已在你的裝置上匿名化 · 免費預覽，無需帳號 · 或全部保留在你的裝置上",
    chooseEyebrow: "你的 AI 報告",
    askedLabel: "你的問題",
    askChange: "更改問題或補充背景",
    chooseTitle: "讓 AI 閱讀你的聊天",
    chooseText:
      "在傳送任何內容之前，你的瀏覽器會先將聊天匿名化。雲端 AI 可在任何手機上運作，並提供最深入的解讀。若希望資料完全不離開你的裝置，請使用下方的私密模式。",
    privateTitle: "私密模式",
    privateDownload: "在這台裝置上執行，需下載約 {gb} GB",
    privateDownloaded: "在這台裝置上執行，已下載",
    privateUnavailable: "在這台裝置上執行，此處無法使用",
    privateEnglish: "解讀會以英文呈現：裝置上的小型模型不支援中文",
    localTitle: "改在這台裝置上執行",
    localTag: "最高隱私・可離線運作",
    localPro1: "內容完全不會離開你的裝置——連匿名化後的內容也不會",
    localPro2: "免費，無需帳號",
    localPro3: "模型下載完成後可離線運作",
    localCon1: "需要一次性下載較大的檔案：約 {gb} GB",
    localCon2: "需要較新的手機或電腦，且可能無法在所有裝置上運作",
    localCon3: "小型模型：洞察較為簡單，長篇聊天會分段讀取，需要數分鐘",
    localButton: "在這台裝置上分析",
    localUnsupported:
      "你的瀏覽器不支援裝置端 AI 所需的 WebGPU。請嘗試最新版的 Chrome、Edge 或 Safari，或改用雲端 AI。",
    localUnsupportedDevice:
      "此裝置目前無法執行裝置端 AI。雲端 AI 可在任何手機上運作。",
    cloudTitle: "匿名化雲端 AI",
    cloudTag: "推薦・最佳品質",
    cloudTagPreview: "推薦・免費預覽",
    cloudPro1:
      "先在你的裝置上匿名化：聊天中的每個人都會變成「Person A」「Person B」……，電話號碼、電子郵件、連結與 IBAN 會在傳送前被移除",
    cloudPro2: "最先進的 AI 模型：洞察更深入、更精準",
    cloudPro3: "可在任何手機上運作，約 30 秒即可完成",
    cloudPro4: "一次可讀取約 10,000 則訊息——大多數聊天的全部內容都能涵蓋",
    cloudPro4Preview:
      "免費，無需帳號：摘要、你問題的答案，以及每個段落的初步內容",
    cloudCon1:
      "匿名化的片段會離開你的裝置：由我們的 AI 供應商（Anthropic 或 OpenAI）處理",
    cloudCon2: "完整報告包含在 WhatsAnalyze 訂閱中",
    cloudButton: "取得我的 AI 報告",
    cloudSubscribe: "訂閱以取得完整報告",
    cloudPreviewButton: "取得我的免費 AI 預覽",
    error_preview_used:
      "你今天的免費預覽已用完。請訂閱以取得完整報告，或明天再試。",
    fallbackLocal:
      "不必等待：改在這台裝置上執行。它是免費的，而且內容不會離開你的裝置。",
    lockedTitle: "完整報告還有更多內容",
    lockedButton: "解鎖完整報告",
    cloudConsent:
      "傳送前，姓名、電話號碼、電子郵件與連結都會被替換。我們不會儲存你的聊天，供應商也不會用它來訓練模型。",
    previewToggle: "查看雲端 AI 會收到的確切內容",
    previewText:
      "這是所有被傳送的內容。收到答案後，真實姓名會在你的裝置上換回來。",
    progressLocal: "AI 正在你的裝置上讀取你的聊天……",
    progressCloud: "AI 正在讀取你的聊天……約需 20 秒。",
    error_local: "裝置端 AI 無法執行。請再試一次，或改用雲端 AI。",
    error_local_unsupported:
      "此瀏覽器目前無法執行裝置端 AI。請嘗試最新版的 Chrome 或 Edge，或改用雲端 AI。",
    error_local_memory:
      "裝置端 AI 記憶體不足。請關閉其他分頁後再試一次，或改用雲端 AI。",
    error_cloud: "雲端 AI 目前無法使用。請稍後再試一次。",
    error_not_subscribed: "無法驗證你的訂閱。請在訂閱頁面重新登入。",
    error_daily_limit: "你已達到今天的雲端分析上限。請明天再試。",
    error_local_invalid:
      "裝置端 AI 無法理解這段聊天。請再試一次，或改用雲端 AI 以獲得更好的結果。",
    error_no_messages: "在這段聊天中找不到可供分析的文字訊息。",
    error_local_gpu:
      "你的顯示卡驅動程式無法啟動裝置端 AI。重新啟動瀏覽器通常有幫助，或改用雲端 AI。",
    error_local_network:
      "下載 AI 模型時連線中斷。請檢查網路連線後再試一次：下載會從中斷處繼續。或改用雲端 AI。",
    error_local_storage:
      "此裝置的可用儲存空間不足，無法存放 AI 模型。請釋出一些空間後再試一次，或改用雲端 AI。",
    error_preview_cap:
      "今天的所有免費雲端預覽都已用完。請訂閱以取得完整報告，或明天再試。",
    localUnsupportedGpu:
      "你的顯示卡驅動程式無法啟動裝置端 AI。重新啟動瀏覽器可能有幫助；雲端 AI 則可立即使用。",
    localUnsupportedStorage:
      "裝置端 AI 需要約 {gb} GB 的可用儲存空間，而此裝置目前沒有足夠空間。請釋出空間，或改用雲端 AI。",
    fallbackPreview: "改試免費的雲端預覽",
    fallbackCloud: "改在雲端分析",
    dataUseCloud: "改用雲端 AI",
    progressRetry: "連線中斷。正在從中斷處繼續下載……",
    reportCloud: "由雲端 AI 分析",
    reportLocal: "在你的裝置上分析",
    reportTitle: "AI 在你的聊天中看到的內容",
    peopleTitle: "誰是誰",
    dynamicsTitle: "你們如何互動",
    topicsTitle: "你們聊些什麼",
    highlightsTitle: "值得紀念的時刻",
    reportDisclaimer:
      "AI 可能會誤解語境與反諷。請將此視為有趣的觀點，而非定論。",
    tryCloud: "與雲端 AI 比較",
    coachTitle: "詢問你的聊天",
    coachText:
      "針對這段聊天提出任何問題，並查看每個答案來自哪些訊息。或貼上你即將傳送的訊息，取得更冷靜、更清楚的版本。",
    coachSuggestions: "試著問：",
    coachRead: "讀取了 {conversations} 段對話中的 {messages} 則訊息",
    coachSeeSent: "查看送出的內容",
    coachSentNote:
      "你的問題與這些片段已傳送給 OpenAI 以取得回答。姓名已先在你的裝置上替換；改名可能會漏掉暱稱或以不同方式書寫的名字。",
    coachSentQuestion: "你送出的問題：",
    coachSentExcerpts: "為此問題挑選的片段：",
    coachSentSample: "每次提問都會附上的範例：",
    coachCite: "開啟 {name} 在 {date} 傳送的訊息",
    coachChatTitle: "在聊天中",
    coachClose: "關閉",
    coachNudgeTitle: "這是今天最後一個免費問題",
    coachNudgeText:
      "升級 Pro 即可繼續提問：每天有更多問題與解讀，每次都能讀取更多聊天內容。",
    coachNudgeButton: "使用 Pro 繼續提問",
    suggest_none_1: "我們最常聊什麼？",
    suggest_none_2: "我們最好笑的時刻是什麼？",
    suggest_none_3: "我們的聊天隨時間如何改變？",
    suggest_into_1: "對方什麼時候似乎最在意我？",
    suggest_into_2: "他們最近的回覆有改變嗎？",
    suggest_into_3: "我不回訊息時，他們會怎麼做？",
    suggest_arguments_1: "我們的爭吵通常如何開始？",
    suggest_arguments_2: "吵架後我們通常如何和好？",
    suggest_arguments_3: "我們上一次爭吵是為了什麼？",
    suggest_worried_1: "過去幾週有什麼改變？",
    suggest_worried_2: "有沒有哪個模式值得我們好好談一談？",
    suggest_worried_3: "對方似乎需要我提供什麼？",
    suggest_gift_1: "他們曾說過喜歡或想要什麼？",
    suggest_gift_2: "哪些地方或計畫讓他們感到興奮？",
    suggest_gift_3: "哪些小事能讓他們開心？",
    suggest_effort_1: "誰比較常提議安排活動？",
    suggest_effort_2: "誰比較常向對方提問？",
    suggest_effort_3: "我們其中一人是否曾在某段時間變得不那麼用心？",
    suggest_better_1: "我們在哪些地方會互相誤解？",
    suggest_better_2: "我們聊天時，哪些方面做得不錯？",
    suggest_better_3: "下次我可以換個什麼說法？",
    suggest_topic: "我們說過關於「{topic}」的什麼？",
    coach_ask: "提問",
    coach_reply: "幫我回覆",
    coachPlaceholder_ask: "例如：為什麼我們的爭吵總是越來越激烈？",
    coachPlaceholder_reply: "貼上你想傳送的訊息……",
    coachSend: "傳送",
    coachThinking: "正在思考你的聊天內容……",
    coachNoteLocal: "在你的裝置上執行，並會記住最近幾則訊息。",
    coachNoteCloud: "每則訊息會使用一次今天的雲端分析次數。",
    coachNoteFree: "免費預覽：每天可取得幾次雲端回覆。Pro 提供更多次數。",
    coachNoteFreeLeft: "今天還剩 {n} 次免費雲端回覆。Pro 提供更多次數。",
    sampleButton: "顯示 AI 解讀",
    sampleNote:
      "範例聊天：其 AI 解讀已事先產生，因此免費，你的免費預覽仍保留給你自己的聊天。",
    sampleCustom:
      "你自己的問題需要你自己的聊天。使用範例時，請從上方選擇一個問題。",
    progressSample: "AI 正在閱讀範例聊天……",
    sampleReport: "這是範例聊天的完整解讀，已事先準備好。",
    sampleOwnChat: "用我自己的聊天試試",
    sampleYoursTitle: "輪到你了：你的聊天會說什麼？",
    sampleYoursText:
      "只要點幾下，就能從 WhatsApp 匯出你的聊天，然後選擇檔案。你的第一份解讀是免費預覽，約 20 秒即可完成，而且聊天會先在你的裝置上匿名化，AI 才會看到。",
    sampleYoursButton: "選擇我的聊天檔案",
    sampleYoursGuide: "還沒有匯出檔？教你怎麼做",
    sampleNoteLocal:
      "範例聊天：私密模式的解讀已用其模型事先產生，因此試用時無需下載。",
    privateSample: "範例已就緒，無需下載",
    sampleReportLocal:
      "這是私密模式的模型（{model}）對範例聊天寫下的內容，事先產生且未經修改。用你自己的聊天時，模型會下載一次（約 {gb} GB），並在你的裝置上讀取聊天。",
    compareLocal: "與私密模式比較",
    coachSampleIntro: "試試其中一個：",
    coachSampleDraft: "{name}的草稿",
    coachNoteSample:
      "範例聊天：這些答案已事先產生。使用你自己的聊天時，你可以提出任何問題。",
    error_coach_free_used:
      "你已用完今天的免費回覆。請明天再來，或取得 Pro 以獲得每天更多回覆。",
    error_coach_local_unchanged:
      "在這台裝置上，AI 無法改寫這份草稿。請多說明一點你想表達的內容，或改用雲端教練。",
    coachSupportTitle: "聽起來很嚴重。你不必獨自面對。",
    coachSupportText:
      "如果你或其他人身陷危險，請立即撥打當地的緊急電話。若想獲得專業人員提供的免費、保密協助，請到 findahelpline.com 尋找你所在國家的專線。",
    coachWhoAmI: "你是哪一位？",
    coachPartOf: "我是這段聊天的參與者",
    coachGateHint:
      "這適用於你本人參與的聊天。讓 AI 知道誰是你，才能以你的角度作答。",
    coachSupportTitle_minor: "這件事需要值得信賴的成年人協助，而不是 AI。",
    coachSupportText_minor:
      "如果未滿 18 歲的人收到成年人傳來的曖昧或性方面的訊息，或被要求保密、傳送照片或見面，那絕不是他們的錯。請保留這些訊息，告訴你信任的成年人，並到 findahelpline.com 尋找你所在國家的兒童專線。如果有人現在正身處危險，請撥打當地的緊急電話。",
    fullAnalyzer: "查看所有統計與圖表 →",
    howEyebrow: "運作方式",
    howTitle: "不必交出聊天內容，也能獲得 AI 洞察",
    howText: "你的聊天會在瀏覽器中讀取。AI 只會看到簡短、已匿名化的摘要。",
    how1Title: "在你的裝置上匿名化",
    how1Text:
      "在 AI 看到你的聊天之前，姓名會變成「Person A」「Person B」，電話號碼、電子郵件與連結都會被移除。真實姓名只會在你的螢幕上還原。",
    how2Title: "由你選擇 AI",
    how2Text:
      "完全在瀏覽器中執行精簡的開放模型，或使用領先的雲端模型，獲得最敏銳的分析。",
    how3Title: "適用於任何聊天",
    how3Text:
      "情侶、摯友、家庭群組或工作聊天都適用——AI 會以你的語言描述角色、互動、話題與精彩時刻。",
    stepsEyebrow: "逐步說明",
    stepsTitle: "如何匯出你的 WhatsApp 聊天",
    step1Title: "開啟聊天",
    step1Text: "在 WhatsApp 中開啟聊天或群組，然後點選上方的名稱。",
    step2Title: "匯出但不含媒體",
    step2Text: "向下捲動，點選「匯出聊天」，然後選擇「不含媒體」。",
    step3Title: "在這裡上傳",
    step3Text: "儲存檔案，然後拖入上方的方框。檔案會在你的瀏覽器中讀取。",
    guideLink: "iPhone 與 Android 的詳細匯出指南",
    faqTitle: "常見問題",
    faq1Q: "有免費的 AI WhatsApp 聊天分析器嗎？",
    faq1A:
      "有。雲端 AI 提供免費預覽，無需帳號：摘要、你問題的答案，以及每個段落的初步內容。完整的雲端報告包含在 WhatsAnalyze 訂閱中。裝置端模式則完全免費，無需帳號：一個小型 AI 模型會下載一次到你的瀏覽器中，並在本機分析聊天，但僅限於能夠執行它的裝置。",
    faq2Q: "使用 AI 時，我的聊天會被上傳嗎？",
    faq2A:
      "使用裝置端 AI 時，完全不會上傳任何內容。使用雲端 AI 時，只會傳送匿名化的片段：你的瀏覽器會先用佔位符取代姓名，並移除電話號碼、電子郵件與連結，而且你可以在開始前查看確切會傳送的內容。我們不會儲存它，AI 供應商也不會將其用於訓練。",
    faq3Q: "你們使用哪些 AI 模型？",
    faq3A:
      "在你的裝置上：一個透過 WebGPU 在瀏覽器中執行的小型開放模型——電腦上使用 Qwen 3.5（2B），手機上使用 Llama 3.2（1B）。在雲端：來自 Anthropic（Claude）或 OpenAI（GPT）的最新模型，以當時效果最好者為準。",
    faq4Q: "AI 會告訴我關於聊天的哪些內容？",
    faq4A:
      "摘要與整體氛圍、每個人的角色與寫作風格、你們的互動方式（誰先開啟話題、平衡程度、溫暖程度）、反覆出現的話題，以及幾個值得紀念的時刻。",
    faq5Q: "為什麼裝置端 AI 無法在我的手機上運作？",
    faq5A:
      "它需要 WebGPU，以及約 1 GB 的可用記憶體供 AI 模型使用。較新的 iPhone（iOS 26 或更新版本）與大多數搭配 Chrome 的新款 Android 手機可以執行；較舊的裝置則無法，關閉其他應用程式會有所幫助。雲端 AI 在所有裝置上都能使用。",
    faq7Q: "我可以用 ChatGPT 分析 WhatsApp 聊天嗎？",
    faq7A:
      "你可以將匯出的聊天貼到 ChatGPT 或其他聊天機器人，或上傳它，但它會原封不動地收到聊天內容，包括真實姓名、電話號碼等所有資訊。WhatsAnalyze 就是為了這個單一用途而設計的。在任何 AI 看到聊天之前，你的瀏覽器會替換姓名、電話號碼、電子郵件與連結；雲端 AI 一次最多可讀取約 10,000 則訊息，並以報告形式呈現整體氛圍、每個人的角色、你們的互動方式與反覆出現的話題。或者，你也可以使用裝置端 AI，讓所有內容都留在你的裝置上。",
    faq8Q: "AI 聊天分析是如何運作的？",
    faq8A:
      "在 WhatsApp 中匯出聊天（選擇「不含媒體」即可），然後將 .zip 或 .txt 檔案拖入這裡。你的瀏覽器會讀取檔案並將其匿名化。選擇一個問題，例如對方是否對你有好感，或誰比較用心，然後選擇 AI 在哪裡執行：雲端匿名化處理，約 30 秒即可完成，或在你自己的裝置上執行。接著 AI 會讀取聊天並撰寫報告：摘要、整體氛圍、每個人的角色、你們的互動方式、反覆出現的話題，以及你問題的答案。",
    ctaTitle: "準備好以 AI 的角度看你的聊天了嗎？",
    ctaButton: "上傳你的聊天",
    ctaNote: "以隱私為設計核心・由你選擇 AI 在哪裡執行",
  },
  toolsInactivity: {
    breadcrumbHome: "WhatsAnalyze",
    breadcrumbTools: "工具",
    breadcrumbCurrent: "沉寂追蹤器",
    seoTitle: "誰最後傳訊息？WhatsApp 沉寂與空窗追蹤器 – WhatsAnalyze",
    seoDescription:
      "免費的 WhatsApp 沉寂檢查工具。找出最後一則訊息是誰傳的、計算聊天沉寂的時間、偵測已讀不回，並分析回覆延遲，完全在您的瀏覽器中私密完成。",
    ogTitle: "誰最後傳訊息？WhatsApp 沉寂與空窗追蹤器",
    ogDescription:
      "查看 WhatsApp 最後一則訊息是誰傳的、對話沉寂了多久，以及回覆延遲，全程不會上傳到伺服器。",
    heroEyebrow: "免費 WhatsApp 工具",
    heroTitle: "誰最後傳訊息？沉寂與空窗追蹤器",
    heroSubtitle:
      "找出最後一則訊息是誰傳的、計算沉寂經過的時間、測量回覆延遲，並查出歷史上的對話空窗。",
    heroNote: "100% 在瀏覽器端處理 · 零伺服器上傳 · 免費且開放原始碼",
    reportEyebrow: "即時聊天洞察",
    reportTitle: "對話沉寂報告",
    reportText: "直接根據您的時間戳記，在瀏覽器的本機記憶體中計算。",
    status_active: "持續互動中",
    status_dormant: "幾天前開始安靜",
    status_inactive: "逐漸淡出 / 回覆延遲高",
    status_ghosted: "長期沉寂 / 休眠中",
    statusBadge_active: "活躍",
    statusBadge_dormant: "安靜",
    statusBadge_inactive: "沉寂",
    statusBadge_ghosted: "凍結",
    lastMessageSentBy: "最後一則訊息由誰傳送",
    metricLongestSilence: "最長沉默空窗",
    metricRevivedBy: "由 {name} 重新喚起",
    metricTopInitiator: "最先回應的人",
    metricStartedConversations: "開啟了 {pct}% 的對話",
    metricFastestReply: "最快回覆時間",
    metricTotalMessages: "訊息總數",
    metricOverDays: "歷時 {days} 天",
    participantsTitle: "參與者活躍度與延遲明細",
    participantsCount: "{count} 位參與者",
    colParticipant: "參與者",
    colMessages: "訊息數",
    colShare: "佔比",
    colAverageReply: "平均回覆",
    colLastActive: "最後活躍",
    colLastMessage: "最後訊息",
    gapsTitle: "最長沉默時段（對話空窗）",
    gapsBadge: "歷史上最久的沉寂",
    ofSilence: "的沉默",
    silenceBrokenBy: "沉默由 {name} 打破：",
    hookEyebrow: "不只是基本沉寂",
    hookTitle: "您只看到了聊天資料的 1%",
    hookText:
      "WhatsAnalyze 能把您的整段對話轉換成互動圖表、回覆指標，以及年度 Wrapped 回顧。完全在您的瀏覽器中私密處理。",
    hookButton: "開啟完整 WhatsApp 分析器 →",
    hookNote: "即時切換 · 無需重新上傳 · 免費",
    methodologyEyebrow: "方法與精確度",
    methodologyTitle: "沉寂與輪流發言如何計算",
    methodologyText:
      "與 WhatsApp 基本的上線狀態不同，匯出的聊天紀錄能提供精確到毫秒的對話歷史。",
    methodCard1Title: "精確到毫秒的沉默計算",
    methodCard1Text:
      "沉默時間從最後一則訊息的時間戳記開始，精確計算到分鐘，藉此區分正在進行的互動與歷史上的沉寂。",
    methodCard2Title: "輪流發言的回覆延遲",
    methodCard2Text:
      "只在參與者彼此回覆時測量平均回覆速度，並過濾掉整天的自然停頓。",
    methodCard3Title: "6 小時對話空窗",
    methodCard3Text:
      "超過 6 小時的沉默會被視為對話中斷，藉此判斷誰一直是重新開啟聊天的人。",
    stepsEyebrow: "逐步指南",
    stepsTitle: "如何匯出您的 WhatsApp 聊天",
    step1Title: "在 WhatsApp 中開啟聊天",
    step1Text:
      "在 iOS 或 Android 上開啟任何一對一或群組聊天，然後點選上方的聯絡人或群組名稱。",
    step2Title: "匯出不含媒體的聊天",
    step2Text: "捲動到底部，選擇「匯出聊天」，再選「不含媒體」，即可立即處理。",
    step3Title: "將檔案拖曳到追蹤器中",
    step3Text:
      "將產生的 .txt 或 .zip 檔案拖曳到上方的放置區，即可立即查看沉寂指標。",
    guideLink: "詳細的 WhatsApp 匯出指南",
    faqTitle: "常見問題",
    faq1Q: "我能在群組聊天中看出誰最後傳訊息嗎？",
    faq1A:
      "可以。沉寂工具會列出每位參與者及其各自的最後訊息時間，讓您一眼看出誰先沉默、誰留下了最後一句話。",
    faq2Q: "我的聊天資料會上傳或儲存到任何地方嗎？",
    faq2A:
      "不會。所有解析與指標計算都只在您瀏覽器的本機記憶體中執行。聊天文字或中繼資料都不會離開您的裝置。",
    faq3Q: "什麼是「沉默空窗」或對話中斷？",
    faq3A:
      "當兩則連續訊息之間相隔超過 6 小時，就會形成沉默空窗。最長的空窗代表歷史上的沉寂時期。",
    faq4Q: "Android 和 iOS 匯出的檔案都能用嗎？",
    faq4A:
      "可以。解析器支援 iOS、Android 與 WhatsApp 網頁版匯出檔案中所有的 WhatsApp 日期與時間戳記格式。",
    ctaTitle: "準備好查看您聊天的沉寂情況了嗎？",
    ctaButton: "立即檢查我的聊天",
    ctaNote: "100% 私密 · 零伺服器上傳 · 無須註冊",
    disclaimer:
      "WhatsAnalyze 是獨立的開放原始碼專案，與 WhatsApp 或 Meta 無關聯，也未獲其認可或贊助。",
    hookCard1Title: "24 小時活躍分布",
    hookCard1Text: "找出您最常聊天的時段，從早上的咖啡時光到深夜的對話。",
    hookCard2Title: "表情符號與文字雲",
    hookCard2Text: "發掘哪些表情符號和口頭禪定義了您的對話風格。",
    hookCard3Title: "率先回應者動態",
    hookCard3Text: "詳細分析誰開啟話題、連續傳訊息，以及誰回覆最快。",
    hookCard4Title: "WhatsApp Wrapped 故事",
    hookCard4Text:
      "把您的聊天變成仿 Instagram 限時動態風格的回顧，與朋友分享。",
  },
  situationSameFight: {
    navLabel: "又吵同一件事？",
    seoTitle: "一直吵同一件事？了解您的 WhatsApp 聊天",
    seoDescription:
      "為什麼我們一直吵同一件事？讓 AI 閱讀您的 WhatsApp 聊天，指出重複出現的時刻，並建議你們可以如何換個方式溝通。不究責、不下判斷，免費且在您的裝置上完成。",
    ogTitle: "為什麼我們一直吵同一件事？",
    ogDescription:
      "讓 AI 閱讀您的 WhatsApp 聊天，找出您們一再爭執背後的模式，且不判斷誰對誰錯。",
    heroEyebrow: "用文字吵架？",
    heroTitle: "為什麼我們一直吵同一件事？",
    heroSubtitle:
      "放入您的 WhatsApp 聊天，AI 會回答一個問題：我們要怎麼溝通得更好？它會指出您自己訊息中的時刻，並建議你們可以一起嘗試什麼，但不判斷誰對誰錯。",
    heroNote:
      "免費，在您的裝置上運作 · 無須帳號 · 雲端 AI 只會看到匿名化的摘錄",
    continueButton: "繼續使用這個聊天",
    exportGuide: "如何匯出 WhatsApp 聊天？",
    showEyebrow: "您的聊天能呈現什麼",
    showTitle: "您記得當時的感受，您的聊天記得事情的經過。",
    showText:
      "您何時發訊息、誰先開口、回覆花了多久：這些都是 WhatsAnalyze 真正會在您的匯出檔案中讀取與計算的內容。",
    show1Title: "對您說話方式的解讀",
    show1Text:
      "AI 會用幾句話回答「我們要怎麼溝通得更好？」，指出您聊天中的時刻，並建議你們各自可以嘗試什麼。",
    show2Title: "你們何時互相傳訊息",
    show2Text:
      "您聊天的 24 小時熱度圖，以及每個人有多少訊息是在夜間寫的。如果您最難的對話都發生在深夜，您會看到聊天中有多少是在那時進行的。",
    show2Link: "開啟熱度圖",
    show3Title: "誰開啟對話",
    show3Text:
      "在安靜六小時或更久之後，誰先開口？會分別為你們每個人計算，並以佔所有對話的比例呈現。",
    show3Link: "查看誰先開口",
    show4Title: "你們回覆的速度",
    show4Text: "你們每個人平均要多久回覆，以及誰通常回得比較快。",
    show4Link: "查看回覆時間",
    show5Title: "最長的沉默",
    show5Text:
      "您聊天中最長的三段安靜時光，它們發生的時間，以及之後是誰先開口。",
    show5Link: "查看這些沉默",
    show6Title: "協助撰寫下一則訊息",
    show6Text:
      "完整閱讀後，您可以針對聊天提出後續問題，或貼上您即將傳送的訊息，獲得一個更冷靜、更清楚、又保有您自己語氣的版本。",
    exampleEyebrow: "範例",
    exampleTitle: "一份解讀可能呈現的樣子",
    exampleText:
      "這是為本頁虛構的內容，讓您看見它的大致樣貌：AI 會點出一個模式、指出幾個時刻，並為你們雙方建議下一步。",
    exampleBadge: "範例 · Nora 與 Tom 為虛構人物",
    exampleVibe: "親近，但有一個反覆出現的小摩擦",
    exampleSummary:
      "Nora 和 Tom 整天都在互相傳訊息，主要聊計畫、晚餐和朋友。語氣溫暖又帶點調侃，但有一個反覆出現的張力：臨時更改計畫。通常到隔天早上就會平息。",
    exampleAnswer:
      "你們的爭執往往以同一種方式開始：白天很晚才改計畫，其中一個人是透過文字得知的，之後回覆就越來越短。Nora 通常會直接提問，Tom 則用玩笑回答，而你們各自對此的解讀似乎不同。能快速平息的對話，通常是有人說出感受（「我很期待今晚」），而不是只講哪裡出了錯。你們可以約定儘早在白天確定計畫；當一段對話開始重複時，不妨建議改打電話。",
    exampleDynamic1Title: "夜晚容易升溫",
    exampleDynamic1Text:
      "來來回回繞圈子的爭論，大多發生在晚上 11 點之後，你們兩人都在用短訊息連珠炮地回覆。",
    exampleDynamic2Title: "你們雙方都會主動聯絡",
    exampleDynamic2Text:
      "在安靜的一天之後，Tom 通常會先用一句玩笑開頭，Nora 則接著問他今天過得怎麼樣。",
    exampleDraft: "算了，你每次都這樣。",
    exampleRewrite:
      "我真的很期待今晚，所以有點失望。我們能不能這週另外挑一個晚上？",
    exampleWhy:
      "原因：「你每次都」往往會在這段聊天中重新引爆同一場爭執。說出自己的感受，並提出下一步，能讓 Tom 有話可以回應。",
    limitsEyebrow: "誠實的限制",
    limitsTitle: "它能告訴您什麼，不能告訴您什麼",
    limit1Title: "是模式，不是判決",
    limit1Text:
      "AI 會指出時刻並建議可以嘗試什麼。它不會判斷誰對誰錯、也不會決定誰該負責，它也不是心理治療或專業建議。",
    limit2Title: "只根據聊天內容",
    limit2Text:
      "通話、語氣，以及面對面發生的事都不在匯出檔案裡，而 AI 也可能誤解反諷或脈絡。請把它當作一種觀點，並對照您所知道的事情來檢視。",
    limit3Title: "太短的聊天說明不了什麼",
    limit3Text:
      "幾十則訊息或一個糟糕的星期並不構成模式。匯出的歷史越長，可以參考的內容就越多。資料不足時，AI 會被要求直接說明。",
    privacyEyebrow: "預設即私密",
    privacyTitle: "對方的訊息也在裡面",
    privacyText: "聊天裡既有對方的話，也有您的話，所以這裡說明它確切的去向。",
    privacy1Title: "只儲存在這台裝置上",
    privacy1Text:
      "預設情況下，您的聊天會保留在這個瀏覽器、這台裝置上，方便您隨時回來查看。您可以選擇不保留，或隨時將其忘記。",
    privacy2Title: "統計與裝置端 AI 留在本機",
    privacy2Text:
      "統計與裝置端 AI 都在您的瀏覽器中運作。它們讀取的任何內容都不會離開您的裝置。",
    privacy3Title: "雲端使用匿名化內容",
    privacy3Text:
      "如果您選擇雲端 AI（包括免費預覽），只會傳送匿名化的摘錄：姓名會被替換，電話號碼、電子郵件、連結和 IBAN 會被移除。AI 供應商不會用這些內容訓練模型。",
    supportEyebrow: "當問題不只是爭吵",
    supportTitle: "如果爭吵讓您感到害怕",
    supportText:
      "如果有人威脅您、控制您，或讓您感到不安全，聊天分析並不是您需要的協助，而且您不必獨自面對。當聊天或訊息顯示有虐待、威脅或自我傷害的情況時，AI 教練會設計成停下來，並引導您尋求協助。",
    supportLink: "尋找您所在國家的求助專線",
    faqTitle: "常見問題",
    faq1Q: "為什麼我們一直吵同一件事？",
    faq1A:
      "通常話題會變，但爭執的發展方式不變：同一類時刻會引爆它，而你們每個人都照上次的方式回應。本頁無法確切告訴您原因，但您的聊天可以顯示它通常何時發生、訊息如何發展，讓你們有具體的內容可以一起討論。",
    faq2Q: "它會告訴我誰對嗎？",
    faq2A:
      "不會。它的設計目的是呈現模式，而不是選出勝者。AI 會被要求說明您們如何溝通得更好，並以您聊天中的時刻，以及為你們雙方提出的想法來回答。它不會評斷任何人，而且可能誤解脈絡。",
    faq3Q: "它能幫我寫下一則訊息嗎？",
    faq3A:
      "可以。在解讀結果下方，「幫我回覆」會接收您即將傳送的訊息，並建議一個更冷靜、更清楚、但保留您原意的版本，附上簡短說明指出改了什麼。要不要送出由您決定。在裝置端解讀之後，它在您的裝置上免費運作；免費雲端預覽之後，您每天有少量免費回覆，Pro 則提供更多。",
    faq4Q: "這項功能免費嗎？",
    faq4A:
      "統計與裝置端 AI 解讀都是免費的，無須帳號，裝置端解讀之後的後續問題也一樣免費。沒有訂閱的話，您也可以試用簡短的免費雲端預覽，每天有少量免費的教練回覆。完整的雲端解讀以及每天更多的雲端回覆，則屬於 Pro（每月 {price}）的功能。",
    faq5Q: "我的聊天會被上傳嗎？",
    faq5A:
      "統計與裝置端 AI 不會上傳：它們在您的瀏覽器中運作，它們讀取的任何內容都不會離開您的裝置。預設情況下，聊天會儲存在這個瀏覽器中，方便您回來查看；您可以選擇不保留，或隨時將其忘記。如果您選擇雲端 AI，只會傳送匿名化的摘錄（姓名會被替換，電話號碼、電子郵件、連結和 IBAN 會被移除），而我們的 AI 供應商不會用它們訓練模型。開始之前，您可以先看到確切會傳送的內容。",
    faq6Q: "它也適用於和朋友或家人的爭執嗎？",
    faq6A:
      "適用。任何您能匯出的 WhatsApp 聊天都可以，無論對象是伴侶、朋友、父母或兄弟姊妹，群組聊天也可以。AI 描述的是聊天中的人彼此如何說話，不論他們是誰。",
    faq7Q: "需要多少聊天內容？",
    faq7A:
      "歷史越長越好。幾十則訊息或單一段混亂的星期不會顯示模式。請不含媒體匯出整段聊天；長的聊天也沒問題。",
    ctaTitle: "看清模式，然後一起談一談",
    ctaButton: "閱讀我的聊天",
    ctaNote: "免費，在您的裝置上運作 · 無須帳號 · 不做判決",
    disclaimer:
      "WhatsAnalyze 是獨立專案，與 WhatsApp 或 Meta 無關聯。AI 解讀只是供您反思的一種觀點，並非心理治療或專業建議。",
  },
  pageNameInactivity: "WhatsApp 沉寂與最後訊息追蹤器",
  toolsMessageCounter: {
    seoTitle: "WhatsApp 訊息與行數計算器 – WhatsAnalyze",
    seoDescription:
      "計算您 WhatsApp 聊天中的訊息總數、行數與字元數。在瀏覽器中 100% 私密地檢視發言比例與最熱鬧的聊天日。",
    ogTitle: "WhatsApp 訊息與行數計算器 – WhatsAnalyze",
    ogDescription:
      "快速、100% 私密的 WhatsApp 訊息與行數計算器。看看誰發的訊息比較多，以及歷來最熱鬧的聊天日。",
    heroEyebrow: "免費 WhatsApp 工具",
    heroTitle: "WhatsApp 訊息與行數計算器",
    heroSubtitle:
      "查看訊息總量、行數、字元分布，並看出您的對話中誰發的訊息最多。",
    heroNote: "100% 在瀏覽器端處理 · 零伺服器上傳 · 免費且開放原始碼",
    reportEyebrow: "即時聊天指標",
    reportTitle: "訊息量與行數分布",
    reportText: "直接根據您的 WhatsApp 匯出檔案，在瀏覽器的本機記憶體中計算。",
    metricTotalMessages: "訊息總數",
    metricTotalLines: "總行數",
    metricDailyAverage: "每日訊息數",
    metricBusiestDay: "最熱鬧的聊天日",
    captionMessagesOverDays: "共 {days} 天",
    captionLinesPerMsg: "每則訊息平均 {avg} 行",
    captionLinesPerMsgOne: "每則訊息一行",
    captionDailyAvg: "每日傳訊節奏",
    captionDayRecord: "發出 {count} 則訊息",
    participantsTitle: "參與者的訊息與發言比例",
    participantsCount: "{count} 位參與者",
    colParticipant: "參與者",
    colMessages: "訊息數",
    colShare: "佔比",
    colLines: "行數",
    colChars: "字元數",
    hookEyebrow: "不只是基本計數",
    hookTitle: "準備好看文字雲、時間軸與 Wrapped 了嗎？",
    hookText:
      "WhatsAnalyze 能把您的整段聊天轉換成完整的圖表、情緒趨勢，以及仿 Instagram 限時動態風格的 Wrapped 回顧。完全在您的瀏覽器中私密處理。",
    hookButton: "開啟完整 WhatsApp 分析器 →",
    hookNote: "即時切換 · 無需重新上傳 · 免費",
    stepsEyebrow: "逐步指南",
    stepsTitle: "如何計算聊天中的訊息數",
    step1Title: "匯出您的 WhatsApp 聊天",
    step1Text:
      "開啟 WhatsApp，進入聊天設定，選擇「匯出聊天」，然後點選「不含媒體」。",
    step2Title: "把檔案放到這裡",
    step2Text:
      "將匯出的 .txt 或 .zip 檔案拖曳到上方的放置區。解析會在本機以毫秒完成。",
    step3Title: "查看訊息量",
    step3Text: "立即查看每個人的訊息佔比、總行數，以及歷來的紀錄聊天日。",
    guideLink: "詳細的 WhatsApp 匯出指南",
    faqTitle: "常見問題",
    faq1Q: "這個工具能計算大型群組聊天的訊息嗎？",
    faq1A:
      "可以。計算器支援一對一聊天，以及擁有數十位參與者、數十萬則訊息的群組聊天。",
    faq2Q: "多行訊息是怎麼計算的？",
    faq2A:
      "以多個換行送出的單則訊息，會被準確地切分成訊息單位，並計入文字的總行數。",
    faq3Q: "我的聊天資料會上傳到任何伺服器嗎？",
    faq3A:
      "絕對不會。所有解析都完全在您瀏覽器的本機記憶體中執行。文字或資料都不會離開您的電腦或手機。",
    faq4Q: "它支援 Android 和 iPhone 的匯出檔案嗎？",
    faq4A:
      "支援。iOS、Android 與 WhatsApp 網頁版所有標準的日期與時間戳記格式都會自動辨識。",
    ctaTitle: "準備好計算您聊天的訊息數了嗎？",
    ctaButton: "立即計算我的訊息",
    ctaNote: "100% 私密 · 零伺服器上傳 · 無須註冊",
    disclaimer:
      "WhatsAnalyze 是獨立的開放原始碼專案，與 WhatsApp 或 Meta 無關聯，也未獲其認可或贊助。",
  },
  situationTextingFirst: {
    navLabel: "總是你先傳訊息？",
    seoTitle: "總是你先傳訊息？看看誰先開啟您的 WhatsApp 對話",
    seoDescription:
      "是不是每次都由我先傳訊息？並排查看誰開啟您的 WhatsApp 對話，以及你們各自回覆的速度。免費，並在您的裝置上計算。",
    heroEyebrow: "誰開啟了對話",
    heroTitle: "總是由您先傳訊息？",
    heroSubtitle:
      "當感覺每段對話都是您先開始時，您的聊天可以顯示實際的情況：誰先開口，以及你們各自回覆得多快。並排呈現，在您的裝置上計算。",
    heroNote: "免費 · 無須帳號 · 數字永遠不會離開您的裝置",
    offerLabel: "問問看，在您與 {name} 的聊天中，誰付出的心力比較多",
    resultsEyebrow: "您的聊天數據",
    resultsTitle: "誰先開口，以及你們各自回覆多快",
    resultsText:
      "把兩者放在一起看。開啟的對話較少，但能在幾分鐘內回覆，這也是一種付出。",
    resultsFew: "目前的對話數：{count}。數量還太少，不足以判讀太多。",
    resultsHow:
      "對話會算在「安靜至少六小時之後」先開口的那一方名下。回覆時間是每個人回應他人所花的平均時間，只計入一天內的回覆。",
    numbersStarted: "開啟的對話比例",
    numbersStartedOf: "{total} 段對話中的 {count} 段",
    numbersReply: "平均回覆",
    numbersNoReplies: "尚無回覆",
    numbersLast: "最後訊息",
    numbersMessages: "訊息數",
    numbersMore: "此聊天中的其他人：{count}",
    nextTitle: "想看到比時間戳記更多的內容？",
    nextText:
      "AI 可以直接閱讀訊息，並回答「誰在這段聊天中付出的心力比較多？」您的聊天已經開啟，所以無須再次上傳。",
    nextButton: "問問誰付出的心力比較多",
    nextNote: "在您的裝置上免費使用，或使用僅傳送匿名化摘錄的免費雲端預覽。",
    showEyebrow: "您的聊天能呈現什麼",
    showTitle: "感受背後的數字",
    showText: "所有數據都是在您的瀏覽器中，根據您匯出的聊天計算而來。",
    show1Title: "誰開啟對話",
    show1Text:
      "每個人在對話中的佔比，以及各自開啟了多少段。安靜六小時之後，就會開始新的對話。",
    show2Title: "你們各自回覆多快",
    show2Text:
      "每個人的平均回覆時間，就顯示在其佔比旁邊，因此「開啟較少」與「回覆迅速」都能被看見。",
    show3Title: "誰最後傳訊息，以及何時",
    show3Text: "你們每個人最後一次傳送訊息的時間，以及各自寫了多少則訊息。",
    show4Title: "訊息的內容說了什麼",
    show4Text:
      "如果您想看更多，AI 會直接閱讀聊天內容，並以淺白的文字回答「誰在這段聊天中付出的心力比較多？」",
    exampleEyebrow: "範例",
    exampleTitle: "Mia 開啟的比較多，Leo 回覆得比較快。",
    exampleText:
      "這是兩位虛構的人物，用來示範如何解讀這些數字。Mia 大約開啟了三分之二的對話；Leo 通常會在幾分鐘內回覆。這些數字都不能說明誰比較在乎。",
    exampleCaption: "範例 · Mia 與 Leo 為虛構人物",
    exampleVibe: "輕鬆、日常的來回對話",
    exampleSummary:
      "Mia 和 Leo 大多每天都會聊：週末計畫、工作上的趣事，還有一個關於 Leo 盆栽的持續笑話。",
    exampleAnswer:
      "兩者都有，只是方式不同。Mia 開啟了大部分的對話，常常以一個計畫或一個關於 Leo 今天過得如何的問題開頭。Leo 開啟的比較少，但會在幾分鐘內回覆，並提出讓對話持續下去的後續問題。如果 Mia 希望 Leo 更常主動聯絡，這值得說出來。聊天本身無法替他們決定這件事。",
    limitsEyebrow: "誠實的限制",
    limitsTitle: "誰先傳訊息，並不是全部的故事",
    limitsText:
      "這些數字只能顯示一段聊天中的某種模式。它們無法衡量一個人有多在乎，也無法告訴您一段友誼或戀愛關係是否單方面付出。",
    limit1Title: "每個人的風格不同",
    limit1Text:
      "有些人會規劃並主動聯絡，有些人很少開口，卻會快速而溫暖地回覆。兩者都是保持聯繫的一部分。",
    limit2Title: "生活發生在聊天之外",
    limit2Text:
      "工作時間、時差、通話，以及一起相處的時間，都不會出現在 WhatsApp 的匯出檔案中。",
    limit3Title: "是模式，不是判決",
    limit3Text:
      "70% 的佔比描述的是這段聊天中發生的事。它代表什麼，由您來決定，或許也值得一起談一談。",
    limit4Title: "太短的聊天說明不了什麼",
    limit4Text:
      "幾週或幾十段對話，結果可能偏向任何一方。聊天越長，數字的意義就越大。",
    supportTitle: "當問題不只是一段聊天時",
    privacyEyebrow: "設計上即私密",
    privacyTitle: "您的聊天仍然屬於您",
    privacy1Title: "在您的裝置上計算",
    privacy1Text:
      "數字是在您的瀏覽器中算出來的。計算時，您的聊天不會被傳送到任何地方。",
    privacy2Title: "如果您願意，可以保存在這裡",
    privacy2Text:
      "預設情況下，您的聊天只會保存在這台裝置上，讓您無須重新上傳就能回來查看。點選「不保留」即可撤銷，或隨時將其忘記。",
    privacy3Title: "AI 依您的選擇運作",
    privacy3Text:
      "使用裝置端 AI 時，您的聊天永遠不會離開您的裝置。免費雲端預覽只會傳送匿名化的摘錄（姓名會被替換，電話號碼、電子郵件、連結和 IBAN 會被移除），而 AI 供應商不會用它們訓練模型。",
    stepsTitle: "如何檢查您的聊天",
    step1Title: "匯出聊天",
    step1Text:
      "在 WhatsApp 中開啟聊天，點選上方的名稱，然後選擇「匯出聊天」與「不含媒體」。",
    step2Title: "放進來",
    step2Text:
      "將檔案拖曳到本頁頂端的方框中，或直接選取檔案。它會在您的瀏覽器中讀取。",
    step3Title: "看懂這兩個數字",
    step3Text:
      "一起查看誰開啟對話，以及你們各自回覆多快。如果您想了解背後的故事，可以請 AI 解釋。",
    stepsGuide: "iPhone 與 Android 的詳細匯出指南",
    faqTitle: "常見問題",
    faq1Q: "我怎麼知道自己是不是總是先傳訊息的那一個？",
    faq1A:
      "匯出 WhatsApp 聊天，然後放進本頁的方框中。它會計算每段對話中誰先傳訊息，並把每個人的佔比與回覆速度並排顯示。只要有人在至少六小時的安靜之後傳訊息，就會開始新的對話。",
    faq2Q: "總是先傳訊息，就代表這段友誼是單方面的嗎？",
    faq2A:
      "單憑這一點不能下定論。有些人喜歡開啟話題，有些人則更擅長回覆；工作、時差與相處時間也很重要。這些數字能幫您看出一種模式，但是否公平，只有你們兩個人能判斷。",
    faq3Q: "什麼算是開啟對話？",
    faq3A:
      "聊天的第一則訊息，以及每一則在至少六小時沒有任何訊息之後傳送的訊息。回覆時間是每個人回應他人所花的平均時間，只計入一天內的回覆。",
    faq4Q: "我的聊天會被上傳嗎？",
    faq4A:
      "數字不會上傳：它們是在您的瀏覽器中計算的。預設情況下，您的聊天只保存在這台裝置上，而且您可以撤銷。如果您詢問 AI，裝置端 AI 會把一切都留在您的裝置上，免費雲端預覽則只傳送匿名化的摘錄（姓名會被替換，電話號碼、電子郵件、連結和 IBAN 會被移除）。AI 供應商不會用它們訓練模型。",
    faq5Q: "它適用於朋友、家人和群組聊天嗎？",
    faq5A:
      "適用，只要是您能匯出的 WhatsApp 聊天都可以。在群組中，每個人都會有各自開啟對話的比例，以及各自的回覆時間。",
    faq6Q: "這項功能免費嗎？",
    faq6A:
      "本頁的數字免費，無須帳號。裝置端的 AI 解讀免費，雲端 AI 則有免費預覽。完整的雲端報告屬於 WhatsAnalyze Pro（每月 {price}）的功能。",
    ctaTitle: "看看您的聊天中是誰開啟了對話",
    ctaButton: "檢查我的聊天",
    ctaNote: "免費 · 無須帳號 · 在您的裝置上計算",
    disclaimer:
      "WhatsAnalyze 呈現的是聊天中的模式，而不是對人或關係的判決。它是獨立的開放原始碼專案，與 WhatsApp 或 Meta 無關聯，也未獲其認可或贊助。",
  },
  toolsWordCounter: {
    seoTitle: "WhatsApp 字數與詞彙統計工具 – WhatsAnalyze",
    seoDescription:
      "在瀏覽器中 100% 私密地查看你的 WhatsApp 聊天總字數、詞彙豐富度、平均訊息長度，以及最常用的字詞。",
    ogTitle: "WhatsApp 字數與詞彙統計工具 – WhatsAnalyze",
    ogDescription:
      "分析你的 WhatsApp 聊天字數、不重複詞彙和最常用的字詞，不需上傳任何資料。",
    heroEyebrow: "免費 WhatsApp 工具",
    heroTitle: "WhatsApp 字數與詞彙統計工具",
    heroSubtitle:
      "分析總字數、不重複詞彙的豐富度、最長的訊息，以及定義你們對話風格的招牌字詞。",
    heroNote: "100% 在用戶端執行 · 零伺服器上傳 · 免費且開放原始碼",
    reportEyebrow: "詞彙指標",
    reportTitle: "聊天詞彙與字詞分析",
    reportText: "直接在你的瀏覽器本機記憶體中，根據你的對話計算而得。",
    metricTotalWords: "總字數",
    metricUniqueWords: "不重複詞彙",
    metricAvgWords: "每則訊息平均字數",
    metricLongestMessage: "最長的訊息",
    captionUniqueRatio: "使用了 {count} 個不同的字詞",
    captionAvgPace: "平均句子長度",
    captionLongestBy: "由 {author} 發送（{words} 字）",
    topWordsTitle: "最常使用的字詞",
    topWordsSubtitle: "已自動過濾停用詞",
    participantsTitle: "各參與者的詞彙分布",
    participantsCount: "{count} 位參與者",
    colParticipant: "參與者",
    colWords: "字數",
    colUniqueWords: "不重複詞彙",
    colAvgWords: "每則平均字數",
    colShare: "占比",
    hookEyebrow: "不只是字數",
    hookTitle: "探索完整的文字雲與情緒洞察",
    hookText:
      "WhatsAnalyze 會為你的聊天製作完整的視覺化文字雲、24 小時活躍曲線，以及年度 Wrapped 故事。100% 在瀏覽器中保持私密。",
    hookButton: "開啟完整的 WhatsApp 分析工具 →",
    hookNote: "即時切換 · 無需重新上傳 · 免費",
    stepsEyebrow: "逐步指南",
    stepsTitle: "如何統計 WhatsApp 聊天的字數",
    step1Title: "匯出你的 WhatsApp 聊天",
    step1Text:
      "開啟聊天，點選聯絡人或群組名稱，選擇「匯出聊天」，然後點選「不含媒體」。",
    step2Title: "拖曳你的聊天檔案",
    step2Text:
      "把上方的拖放區拖入 .txt 或 .zip 匯出檔。詞彙會在本機幾毫秒內完成解析。",
    step3Title: "發現你的詞彙",
    step3Text: "查看你最常用的字詞、總字數，以及誰發送了最長的訊息。",
    guideLink: "詳細的 WhatsApp 匯出指南",
    faqTitle: "常見問題",
    faq1Q: "不重複詞彙和詞彙豐富度是如何計算的？",
    faq1A:
      "聊天中使用過的每個不同字詞都會被辨識並計數，反映出你活躍詞彙的廣度。",
    faq2Q: "「的」「和」「在」等常見字會被過濾掉嗎？",
    faq2A:
      "會。最常用字詞的部分會過濾掉常見的語法停用詞，突顯你所用的、最有意義的字詞。",
    faq3Q: "聊天的文字會離開我的瀏覽器嗎？",
    faq3A:
      "不會。所有文字解析、斷詞和頻率統計，都在你瀏覽器的本機記憶體中完成。",
    faq4Q: "我可以分析英文以外的語言聊天嗎？",
    faq4A:
      "可以。詞彙統計工具可以處理英文、德文、西班牙文、法文、葡萄牙文、義大利文以及許多其他語言的對話。",
    ctaTitle: "準備好分析你聊天的詞彙了嗎？",
    ctaButton: "立即統計我的字數",
    ctaNote: "100% 私密 · 零伺服器上傳 · 無需註冊",
    disclaimer:
      "WhatsAnalyze 是獨立的開放原始碼專案，與 WhatsApp 或 Meta 無關，也未獲其認可或贊助。",
  },
  situationLosingInterest: {
    navLabel: "對方是不是失去興趣了？",
    appName: "WhatsApp 回覆時間與沉默檢查",
    seoTitle: "是失去興趣還是只是很忙？查看你的 WhatsApp 回覆時間",
    seoDescription:
      "回覆變慢了？傳的訊息比以前少？查看每個人的 WhatsApp 平均回覆時間、最長的沉默期，以及誰先開口。免費且私密，在你的裝置上完成。",
    heroEyebrow: "回覆變慢了？",
    heroTitle: "對方是不是失去興趣了？",
    heroSubtitle:
      "回覆變慢、訊息變少、沉默變長：人很容易往最壞的方向想。你的聊天本身的時間戳記，會顯示實際上改變了什麼、是什麼時候改變的，讓你在下結論之前能冷靜地看清楚。",
    heroNote: "免費 · 不需帳號 · 數據在你的裝置上計算",
    offerLabel: "問 AI 關於你和 {name} 的聊天",
    resultEyebrow: "你的聊天",
    resultTitle: "你的聊天顯示了什麼",
    resultText:
      "根據每則訊息的發送時間，在你的裝置上計算。呈現的是模式，而不是判決。",
    resultNowLabel: "目前的狀況",
    resultNow: "最後一則訊息發送於 {time}，由 {name} 發送。",
    resultNowNote:
      "以今天為準計算。如果你是很久以前匯出的聊天，看起來會比實際上冷清。",
    status_active: "過去兩天內有傳過訊息。",
    status_dormant: "已經安靜了幾天，在忙碌的一週裡這很常見。",
    status_inactive: "已經安靜超過一週了。",
    status_ghosted: "已經安靜超過一個月了。",
    resultPeopleTitle: "逐一查看",
    resultReply: "平均回覆時間",
    resultReplyNone: "回覆太少，無法計算",
    resultStarted: "先開口的次數",
    resultMessages: "訊息數",
    resultMorePeople: "這個群組還有 {count} 位成員。",
    resultPeopleNote:
      "平均回覆時間：某人回覆對方需要多久，只計算一天內的回覆。先開口：在靜默六小時以上後，某人重新開啟聊天的頻率。",
    resultGapsTitle: "最長的靜默期",
    resultGapEnded: "之後由 {name} 先開口",
    resultSpan: "{days} 天內共 {count} 則訊息",
    resultAiButton: "問 AI 關於這個聊天",
    resultAiNote:
      "AI 會回答「我需要擔心什麼嗎？」，並先問你是哪一位。你不需要重新加入聊天。",
    resultTimelineLink: "查看你的訊息隨時間的變化",
    showEyebrow: "你的聊天能顯示什麼",
    showTitle: "感覺背後的事實",
    showText: "這裡的一切都是從你的匯出檔計算出來的，沒有任何猜測。",
    show1Title: "你們各自的回覆時間",
    show1Text:
      "你們每個人平均回覆對方要花多久。只計算一天內的回覆，因此一次很長的沉默不會扭曲結果。",
    show2Title: "最長的靜默期",
    show2Text: "聊天中最長的三段沉默、它們發生的時間，以及之後是誰先開口。",
    show3Title: "誰先開口",
    show3Text:
      "在六小時或更久沒有訊息後，由誰重新開啟對話，並顯示你們各自的占比。",
    show4Title: "目前的狀況",
    show4Text: "最後一則訊息是什麼時候、由誰發送的。",
    show5Title: "訊息隨時間的變化",
    show5Text:
      "完整的分析工具會逐日繪出你的訊息，從第一則到最後一則，讓你看出事情是否有變化，以及何時變化。",
    show5Link: "開啟分析工具",
    exampleEyebrow: "範例",
    exampleTitle: "Sam 和 Alex 的聊天怎麼解讀",
    exampleText: "兩位虛構人物的虛構數字，呈現方式與你自己的聊天相同。",
    exampleBadge: "範例 · Sam 和 Alex 為虛構人物",
    exampleReadingTitle: "冷靜地解讀",
    exampleNote1:
      "Alex 平均回覆得比較慢，但幾乎有一半的對話仍由 Alex 先開口。回覆慢和不感興趣，並不是同一回事。",
    exampleNote2:
      "最長的沉默是在八月的四天。是旅行？還是忙碌的一週？數字無法說明，它們也不假裝能說明。",
    exampleNote3:
      "這裡沒有任何內容說明任何一方的感受。如果 Sam 在想，直接和 Alex 談談，會比任何圖表都更能告訴他們答案。",
    limitsEyebrow: "解讀前請留意",
    limitsTitle: "回覆變慢通常有一般的原因",
    limitsText:
      "工作很忙的一個月、考試、假期、壓力大的一週，或是靜音通知之類的新習慣，都會在聊天中以回覆變慢、停頓變長的形式出現。",
    limit1Title: "模式，而非判決",
    limit1Text:
      "數字只顯示訊息何時、多頻繁出現，從不說明原因。它們無法告訴你任何人的感受或意圖。",
    limit2Title: "短的聊天說明不了什麼",
    limit2Text:
      "如果只有幾週的訊息，一個忙碌的星期就會改變所有平均值。聊天越長，數字的意義就越大。",
    limit3Title: "聊天不是全部",
    limit3Text:
      "通話、相處的時間和其他應用程式，都不會出現在匯出檔中。傳訊息變少，可能只是因為你們在別的地方聊得更多。",
    limit4Title: "說出口，勝過計算",
    limit4Text:
      "如果感覺有什麼不一樣，一句溫和的「你還好嗎？我很想跟你聊天」，通常比任何統計數字都更能說明問題，而且不必拿數字當證據，也會更容易被接受。",
    supportTitle: "如果這件事令你困擾，或你覺得不安全",
    aiEyebrow: "第二種解讀",
    aiTitle: "問 AI 它看到了什麼",
    aiText:
      "時間戳記能告訴你的有限。AI 會直接閱讀訊息內容，只回答一個問題：「我需要擔心什麼嗎？」它會先問你是哪一位，並記住這點，下次就不必再問。",
    aiCard1Title: "免費，在你的裝置上",
    aiCard1Text: "裝置端 AI 在你的瀏覽器中執行。你的聊天不會離開你的裝置。",
    aiCard2Title: "或免費的雲端預覽",
    aiCard2Text:
      "只會傳送匿名化的節錄：名字會被替換，電話號碼、電子郵件、連結和銀行帳號（IBAN）會被移除。AI 供應商不會用它們來訓練。",
    aiCard3Title: "回來時仍然在",
    aiCard3Text:
      "你的聊天會保存在這台裝置上，之後可以再次開啟，無需重新上傳。如果你不希望保存，可以選擇「不保留」。",
    aiButton: "問 AI",
    faqTitle: "大家常問的問題",
    faq1Q: "回覆變慢就代表對方失去興趣了嗎？",
    faq1A:
      "不能單憑這點下結論。回覆變慢的原因很多：工作、考試、旅行、健康、壓力，或只是新的手機習慣。數字只能顯示什麼改變了、何時改變。只有對方能告訴你原因。",
    faq2Q: "平均回覆時間是怎麼算的？",
    faq2A:
      "每當你們其中一人在 24 小時內回覆對方，兩則訊息之間的時間就會計為一次回覆，並顯示每個人的平均值。超過一天的停頓則會計為靜默期。",
    faq3Q: "我可以看出最近回覆是否變慢了嗎？",
    faq3A:
      "這一頁顯示的是整個聊天的平均值，以及最長沉默發生的時間。若要查看訊息數量隨時間的變化，請開啟完整的分析工具：它的時間軸會逐日顯示你的訊息，從第一則到最後一則。",
    faq4Q: "我的聊天會被上傳到任何地方嗎？",
    faq4A:
      "不會。這一頁的數字都在你的瀏覽器、你的裝置上計算。聊天會保存在這台裝置上，讓你之後能再次開啟；你隨時可以選擇不保留或刪除。只有在你選擇雲端 AI（包括其免費預覽）時，才會傳送匿名化的節錄：名字會被替換，電話號碼、電子郵件、連結和銀行帳號（IBAN）會被移除。AI 供應商不會用它們來訓練。",
    faq5Q: "我應該把這些數字拿給對方看嗎？",
    faq5A:
      "我們建議先從你的感受談起。統計數字聽起來可能像是在指控，而一句簡單的「我很想跟你聊天，你還好嗎？」，更能讓對方坦誠回應。",
    faq6Q: "哪些聊天可以使用？",
    faq6A:
      "任何你從 iPhone 或 Android 匯出的 WhatsApp 聊天都可以，一對一或群組、任何語言皆可。匯出時不含媒體，然後把 .zip 或 .txt 檔案拖曳到本頁頂部的方框中即可。",
    ctaTitle: "看看實際上改變了什麼",
    ctaButton: "檢查你的聊天",
    ctaNote: "免費 · 不需帳號 · 在你的裝置上計算",
    disclaimer:
      "WhatsAnalyze 是獨立專案，與 WhatsApp 或 Meta 無關。數字只描述聊天中的模式，無法說明任何人的感受或意圖，也無法取代彼此之間的直接交談。",
  },
  toolsChatHeatmap: {
    seoTitle: "WhatsApp 聊天高峰時段與 24 小時熱度圖 – WhatsAnalyze",
    seoDescription:
      "分析你的 WhatsApp 聊天在 24 小時內的高峰時段。在瀏覽器中 100% 私密地比較白天與夜晚的聊天模式，以及最熱絡的日子。",
    ogTitle: "WhatsApp 聊天高峰時段與 24 小時熱度圖 – WhatsAnalyze",
    ogDescription:
      "在不上傳任何資料的情況下，發現你的 WhatsApp 對話中的聊天高峰時段，以及白天與夜晚的訊息分布。",
    heroEyebrow: "免費 WhatsApp 工具",
    heroTitle: "WhatsApp 聊天高峰時段與 24 小時熱度圖",
    heroSubtitle:
      "發現你們的對話在一天 24 小時中，哪些時段最熱鬧。比較白天與夜晚的訊息模式。",
    heroNote: "100% 在用戶端執行 · 零伺服器上傳 · 免費且開放原始碼",
    reportEyebrow: "活動指標",
    reportTitle: "24 小時活動與熱度圖報告",
    reportText: "直接在你的瀏覽器本機記憶體中，根據你的對話時間戳記計算而得。",
    metricPeakHour: "聊天高峰時段",
    metricPeakDay: "最活躍的一天",
    metricDaytime: "白天活動",
    metricNighttime: "夜間活動",
    captionPeakCount: "高峰時段有 {count} 則訊息",
    captionPeakDayPct: "占所有訊息的 {pct}%",
    captionDayHours: "上午 6:00 – 晚上 10:00",
    captionNightHours: "晚上 10:00 – 上午 6:00",
    chartTitle: "24 小時訊息活動分布",
    chartSubtitle: "每個小時發送的訊息總數",
    participantsTitle: "各參與者的白天與夜晚比例",
    participantsCount: "{count} 位參與者",
    colParticipant: "參與者",
    colPeakHour: "高峰時段",
    colDayShare: "白天占比",
    colNightShare: "夜間占比",
    colTotal: "訊息總數",
    hookEyebrow: "不只是活躍時段",
    hookTitle: "探索完整的 365 天時間軸與回覆速度",
    hookText:
      "WhatsAnalyze 會把你的整段對話轉成互動圖表、回覆指標，以及年度 Wrapped 故事。在你的瀏覽器中 100% 私密。",
    hookButton: "開啟完整的 WhatsApp 分析工具 →",
    hookNote: "即時切換 · 無需重新上傳 · 免費",
    stepsEyebrow: "逐步指南",
    stepsTitle: "如何分析你聊天的活躍時段",
    step1Title: "匯出你的 WhatsApp 聊天",
    step1Text:
      "開啟聊天，點選聯絡人或群組名稱，選擇「匯出聊天」，然後點選「不含媒體」。",
    step2Title: "把檔案拖曳到這裡",
    step2Text:
      "把上方的拖放區拖入 .txt 或 .zip 檔案。時間戳記的拆解會在幾毫秒內完成。",
    step3Title: "查看 24 小時熱度圖",
    step3Text:
      "查看你的高峰時段、白天與夜晚的模式，並發現誰會一直傳訊息到深夜。",
    guideLink: "詳細的 WhatsApp 匯出指南",
    faqTitle: "常見問題",
    faq1Q: "白天和夜晚的時段是如何定義的？",
    faq1A:
      "白天定義為上午 6:00 至晚上 10:00（06:00–21:59）。夜晚涵蓋晚上 10:00 至上午 6:00（22:00–05:59）。",
    faq2Q: "這個工具會根據不同的時區調整嗎？",
    faq2A: "匯出的聊天記錄中的時間戳記，反映的是製作該匯出檔的裝置所在的時區。",
    faq3Q: "我可以看出哪位參與者最常在夜間傳訊息嗎？",
    faq3A: "可以。分解表格會詳細列出每位參與者確切的白天與夜間百分比。",
    faq4Q: "時間戳記或聊天檔案會傳送到任何伺服器嗎？",
    faq4A:
      "不會。所有計算都在你的瀏覽器中本機執行。檔案和時間戳記都不會離開你的裝置。",
    ctaTitle: "準備好發現你的聊天高峰時段了嗎？",
    ctaButton: "立即分析聊天時段",
    ctaNote: "100% 私密 · 零伺服器上傳 · 無需註冊",
    disclaimer:
      "WhatsAnalyze 是獨立的開放原始碼專案，與 WhatsApp 或 Meta 無關，也未獲其認可或贊助。",
  },
  situationWhatToReply: {
    navLabel: "我該怎麼回覆？",
    seoTitle: "我該怎麼回覆？WhatsApp 的 AI 回覆協助 – WhatsAnalyze",
    seoDescription:
      "不知道該怎麼回應這則訊息，或不知道該回什麼？讀過你 WhatsApp 聊天的 AI，會把你的草稿變成更冷靜、更清楚、又像你本人口吻的回覆。支援的裝置可免費使用。",
    ogTitle: "我該怎麼回覆？你的 WhatsApp 回覆協助",
    ogDescription:
      "上傳你的 WhatsApp 聊天，取得回覆的協助：由讀過你聊天的 AI 提供，把你想說的話改寫得更冷靜、更清楚。",
    heroEyebrow: "回覆協助",
    heroTitle: "我該怎麼回覆？",
    heroSubtitle:
      "訊息已經打開，你不知道該怎麼回。上傳你的聊天，讀過內容的 AI 會幫你找到合適的措辭：寫下你想說的話，就能得到一個更冷靜、更清楚、又像你口吻的版本，並附上原因說明。",
    heroNote: "在你的裝置上免費 · 每天有幾次免費雲端回覆 · 使用 Pro 可獲得更多",
    continueButton: "使用這個聊天取得回覆協助",
    offerChat: "取得回覆 {name} 的協助",
    offerGroup: "取得在 {name} 中回覆的協助",
    exampleEyebrow: "範例",
    exampleTitle: "協助看起來是什麼樣子",
    exampleText:
      "Tom 在安靜了一週後終於回覆。Mia 的第一版草稿表達了她的感受，但帶著一句諷刺。教練保留了感受，去掉了諷刺。",
    exampleBadge: "範例 · Mia 和 Tom 為虛構人物",
    exampleIncoming: "抱歉這週沒有回訊息，工作實在很忙。星期六還是照常嗎？",
    exampleDraft: "喔，原來你還活著。好啦，隨便你。",
    exampleReply:
      "很高興收到你的訊息！老實說，這週我很想你。星期六可以，還是老地方嗎？",
    exampleWhy:
      "原因：你的草稿表達了你覺得被冷落，這點值得說出來。在你們的聊天中，Tom 在你說出感受時會敞開心扉，而諷刺之後通常會接著一整天的沉默。這個版本保留了你的重點，也給了他一個可以回應的空間。",
    showEyebrow: "你的聊天能顯示什麼",
    showTitle: "懂得你們相處方式的協助",
    showText:
      "AI 教練是根據你的聊天運作，而不是依照範本：使用匿名化的節錄，以及下方開啟的 AI 解讀。",
    show1Title: "你的寫作方式",
    show1Text:
      "解讀會描述你們聊天的語氣，以及你們各自的寫作風格，因此建議聽起來會像你們的聊天。",
    show2Title: "你的草稿，更冷靜、更清楚",
    show2Text:
      "寫下你想說的話，教練會保留你的意思，並以你的口吻，把它還給你，變得更冷靜、更清楚。",
    show3Title: "說明原因",
    show3Text:
      "每則建議都附有簡短的說明，指出改了什麼、為什麼改，並參照你們平常的聊天模式。",
    show4Title: "關於訊息的問題",
    show4Text:
      "不確定某則訊息是什麼意思？直接問。教練會指出聊天中的相關時刻；如果聊天內容並未提供答案，它也會明確說明。",
    stepsEyebrow: "如何開始",
    stepsTitle: "從你的聊天到一則回覆",
    step1Title: "上傳你的聊天",
    step1Text:
      "等你想回覆的訊息送達後，從 WhatsApp 匯出不含媒體的聊天，然後拖曳到上方。檔案會在你的瀏覽器中讀取。",
    step2Title: "取得解讀",
    step2Text:
      "教練會在你的聊天 AI 解讀下方開啟。如果你的瀏覽器支援，可以在裝置上免費執行；也可以使用雲端：免費預覽包含每天幾次免費教練回覆，Pro 則提供更多次數。",
    step3Title: "提問，或草擬你的回覆",
    step3Text:
      "在解讀下方選擇「{reply}」，寫下你想說的話，即可得到更冷靜、更清楚的版本。或選擇「{ask}」，先和教練討論這則訊息。",
    plansTitle: "哪些是免費的，哪些需要 Pro",
    plan1Title: "在你的裝置上：免費",
    plan1Text:
      "解讀和教練會在你的瀏覽器中執行，模型只需下載一次，之後內容都不會離開你的裝置。需要 WebGPU：較新的電腦、大多數較新且使用 Chrome 的 Android 手機，或 iOS 26 以上的 iPhone。模型較小，因此回答比較簡單。",
    plan2Title: "免費雲端預覽",
    plan2Text:
      "使用更強大的 AI 提供一小部分解讀內容，由匿名化的節錄製成，另外每天有幾次免費教練回覆。",
    plan3Title: "Pro：每月 {price}",
    plan3Text:
      "完整的雲端解讀，以及雲端教練，適用於任何手機。每則送給教練的訊息會使用當天的一次雲端分析額度。",
    ownWordsEyebrow: "你的話語",
    ownWordsTitle: "用你自己的話傳送",
    ownWordsText:
      "建議只是起點，不是劇本。如果訊息聽起來不像寄件人本人，對方會察覺；看起來像機器寫的回覆，效果也可能不同。保留有幫助的部分，改掉不對的地方，然後用你平常說話的方式傳送。",
    limitsEyebrow: "誠實的限制",
    limitsTitle: "它做不到的事",
    limit1Title: "模式，而非判決",
    limit1Text:
      "教練能說明你們平常的聊天大致如何。但它無法知道對方的感受，也無法預測對方接下來會怎麼做。",
    limit2Title: "只能讀取已寫出的文字",
    limit2Text:
      "AI 會讀取你聊天各處的節錄，並且一定包含最新的訊息。語音訊息、照片和貼圖不會被讀取，而裝置端模型讀取的內容比雲端模型少。",
    limit3Title: "短的聊天說明不了什麼",
    limit3Text:
      "如果只有幾則訊息，可以依據的內容就不多，建議也會更接近一般性的建議。",
    limit4Title: "AI 也會出錯",
    limit4Text:
      "它可能會漏掉反諷、內部笑話，或聊天以外發生的事。你最了解自己的處境。",
    privacyEyebrow: "預設即私密",
    privacyTitle: "你的聊天仍然屬於你",
    privacyText: "匯出的聊天也包含對方的訊息，因此我們會謹慎處理。",
    privacy1Title: "只保存在這台裝置上",
    privacy1Text:
      "你的聊天會保存在這個瀏覽器中，方便你之後回來查看，但絕不會存在我們的伺服器上。不想保存？可以在上傳區下方選擇「{dontKeep}」。",
    privacy2Title: "裝置端 AI 留在裝置上",
    privacy2Text:
      "使用免費的裝置端 AI 時，你的聊天、它的解讀，以及你寫給教練的內容，都不會離開你的裝置。",
    privacy3Title: "雲端的匿名化",
    privacy3Text:
      "雲端 AI 只會收到匿名化的節錄，以及你寫給教練的內容：聊天中的名字會被替換，電話號碼、電子郵件、連結和 IBAN 會被移除。AI 供應商不會用它們來訓練。",
    supportEyebrow: "情況嚴重時",
    supportTitle: "有些訊息需要的不只是好的回覆",
    supportText:
      "如果你的聊天或問題指向辱罵、威脅或自我傷害，教練不會撰寫回覆，而是改為顯示支援資源。它無法涵蓋所有情況，因此如果你感到不安全，請立即尋求協助。",
    supportDevice:
      "如果是共用的裝置，請在上傳區下方選擇「{dontKeep}」，讓聊天不被保存在這個瀏覽器中。已保存的聊天隨時可以從「{saved}」中刪除。",
    faqTitle: "關於取得回覆協助的問題",
    faq1Q: "AI 能告訴我該怎麼回覆嗎？",
    faq1A:
      "它能幫助你達成目標。寫下你想說的大致內容，教練會以你的口吻和你們聊天的一般語氣，把它還給你，變得更冷靜、更清楚，並附上簡短的改動說明。你也可以先問它這則訊息的意思。回覆仍然是你的：傳送前，請修改任何不像你的地方。",
    faq2Q: "免費嗎？",
    faq2A:
      "是的。在你的裝置上，如果瀏覽器支援 WebGPU，解讀和教練都可以在瀏覽器中免費執行。在雲端方面，免費預覽會顯示部分解讀，並包含每天幾次免費教練回覆，任何手機都可以使用。使用 Pro（每月 {price}），你可以獲得完整的解讀，以及每天更多的教練回覆。",
    faq3Q: "AI 看得到我剛收到的訊息嗎？",
    faq3A:
      "只有當它在你的匯出檔中時才看得到，所以請在訊息送達後再匯出聊天。AI 會讀取整個聊天的節錄，並且一定包含最新的訊息。如果你是在訊息送達前保存的聊天，請重新匯出。你也可以把訊息貼到你的問題中。",
    faq4Q: "我的聊天會被上傳嗎？",
    faq4A:
      "你的聊天會在瀏覽器中讀取，並且只保存在這台裝置上，你隨時可以撤銷。使用裝置端 AI 時，什麼都不會離開你的裝置。使用雲端 AI 時，只會傳送匿名化的節錄，以及你寫給教練的內容：聊天中的名字會被替換，電話號碼、電子郵件、連結和 IBAN 會被移除。AI 供應商不會用它們來訓練。",
    faq5Q: "教練會記得我們的對話嗎？",
    faq5A:
      "如果聊天保存在這台裝置上，對話會與它所依據的解讀一起保留，因此你回來時仍然可以看到。刪除聊天，對話也會一併刪除。",
    faq6Q: "如果訊息的內容很嚴重怎麼辦？",
    faq6A:
      "如果你的聊天或問題指向辱罵、威脅或自我傷害，教練不會撰寫回覆，而是改為顯示支援資源。如果你或其他人身處危險，請立即撥打當地的緊急電話。",
    ctaTitle: "找到合適的措辭，再讓它成為你的話",
    ctaButton: "上傳你的聊天",
    ctaNote: "在瀏覽器中讀取 · 除非你拒絕，否則只保存在這台裝置上",
    disclaimer:
      "WhatsAnalyze 是獨立專案，與 WhatsApp 或 Meta 無關。教練的建議僅供反思，不構成專業建議。",
  },
  pageNameMessages: "WhatsApp 訊息與行數統計",
  pageNameWords: "WhatsApp 字數與詞彙統計",
  pageNameHeatmap: "WhatsApp 聊天高峰時段與 24 小時熱度圖",
};
