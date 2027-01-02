export default {
  seo: {
    aboutDescription:
      "WhatsAnalyze를 만든 사람들: 채팅을 기기에서 읽는 채팅 분석기를 만든 대학 친구들입니다.",
    homeTitle: "AI로 보는 WhatsApp 채팅 분석기 – 무료 통계 – WhatsAnalyze",
    homeDescription:
      "브라우저에서 만드는 무료 WhatsApp 채팅 통계예요. 누가 가장 많이 보내는지, 언제 대화하는지, 자주 쓰는 단어와 이모지를 확인해 보세요. 그다음 AI에게 물어보거나 PDF로 저장할 수 있어요.",
    exportGuideTitle: "WhatsApp 채팅 내보내기 방법: iPhone, Android, 웹 & PDF",
    exportGuideDescription:
      "iPhone, Android, WhatsApp Web, Windows, Mac에서 몇 번만 탭하면 어떤 WhatsApp 채팅이든 내보낼 수 있어요. 채팅 내보내기가 무엇을 하는지, 상대방에게 알림이 가는지, 채팅이 보이지 않을 때 어떻게 할지도 알려 드려요.",
    pdfGuideTitle: "WhatsApp 채팅을 PDF로 내보내기 – 저장과 인쇄, 사진 포함",
    pdfGuideDescription:
      "내보낸 WhatsApp 채팅을 모든 메시지, 사진, 채팅 통계와 함께 PDF로 만들어 보세요. 브라우저에서 만들어지며 아무것도 업로드되지 않아요. 무료 미리보기도 있어요.",
    signalTitle: "WhatsAnalyze - WhatsApp에서 Signal로 옮기는 방법",
    signalDescription:
      "WhatsApp에서 Signal로 옮기고, 그룹 채팅을 옮기고, 백업을 만드는 방법이에요.",
    signalGuideTitle:
      "iPhone 또는 Android에서 Signal 채팅 내보내기 – 단계별 안내",
    signalGuideDescription:
      "이제 Signal도 채팅을 내보낼 수 있어요. iPhone과 Android에서 미디어를 포함하거나 제외하고 내보내는 방법, 그리고 통계, AI 읽기, PDF를 위해 내보낸 파일을 여는 방법을 알려 드려요.",
    signalAnalyzerTitle:
      "Signal 채팅 분석기 – 무료 통계, AI, PDF – WhatsAnalyze",
    signalAnalyzerDescription:
      "Signal 채팅 내보내기 파일을 열어 보세요. 누가 가장 많이 보내는지, 언제 대화하는지, 자주 쓰는 단어와 이모지를 확인할 수 있어요. AI에게 물어보거나 PDF로 만들 수도 있어요. 내보낸 파일은 기기에 머물고, 클라우드 AI는 선택 사항이에요.",
  },
  signalPages: {
    navAnalyzer: "Signal 채팅 분석기",
    dropTitle: "Signal 내보내기 파일을 여기에 놓으세요",
    checkedNote: "단계는 {date}에 마지막으로 업데이트되었어요",
    nextTitle: "그다음 보고 싶은 것을 고르세요",
    nextText:
      "Signal은 모든 채팅을 한꺼번에 내보내요. 브라우저에서 파일을 열고 분석할 채팅을 하나 고르세요. 원본 main.jsonl 또는 ZIP은 비공개로 보관하세요. 채팅 하나를 골라도 다른 채팅이 지워지지는 않아요.",
    ctaNote: "브라우저에서 읽기 · .zip 또는 main.jsonl · 무료 통계",
  },
  exportGuidePage: {
    compareEyebrow: "다른 도구",
    compareTitle: "WhatsAnalyze와 다른 도구 비교",
    compareText:
      "내보낸 뒤 많은 사람이 이 도구들도 살펴봐요. 각 도구가 무엇을 읽는지, 채팅이 기기에 남는지, 무엇을 받는지, 비용은 얼마인지 정리했어요.",
    compareBrandonLink: "WhatsAnalyze와 What Brandon Thinks 자세히 비교",
    compareSourceLead: "각 도구의 공식 페이지 기준, {date}에 확인:",
    compare: {
      reads: {
        label: "읽는 것",
        us: "WhatsApp 자체 내보내기 파일(.zip 또는 .txt)",
        exporter:
          "주로 휴대폰의 WhatsApp 데이터베이스(Android는 키 필요) 또는 컴퓨터로 만든 iPhone 백업",
        chatgpt: "업로드한 내보내기 파일",
        brandon: "업로드한 내보내기 파일이나 화면 녹화",
        chatstats: "업로드한 내보내기 파일",
      },
      local: {
        label: "채팅이 기기에 남음",
        us: "예. 클라우드 AI를 선택한 경우에만 익명화된 발췌문을 받고, Anthropic 또는 OpenAI가 처리해요",
        exporter: "예: 내 컴퓨터에서 직접 실행해요",
        chatgpt:
          "아니요: OpenAI에 업로드돼요. Free, Plus, Pro에서는 끄지 않으면 모델 학습에 쓰일 수 있어요",
        brandon:
          "아니요: 해당 서버에 업로드되고, 마지막 리포트 후 7일 이내에 삭제돼요",
        chatstats:
          "아니요: 해당 서버에 업로드돼요. AI 요약은 Claude, GPT, Grok이 만들어요",
      },
      gets: {
        label: "받는 것",
        us: "통계, 채팅에 대한 AI 답변, 채팅 PDF, 법정 증거용 PDF",
        exporter: "HTML, JSON, 텍스트로 된 채팅 기록",
        chatgpt: "채팅에 대해 묻는 모든 질문에 대한 답",
        brandon: "채팅에 대한 AI의 의견을 담은 리포트",
        chatstats: "통계, 활동 히트맵, AI 요약",
      },
      price: {
        label: "가격",
        us: "통계와 기기 내 AI는 무료. PDF {pdfPrice} 1회 결제, Pro 월 {proPrice}",
        exporter: "무료 오픈 소스(MIT 라이선스)",
        chatgpt: "Free 요금제: 하루 3개 파일 업로드",
        brandon:
          "정해진 가격 없음: 국가와 채팅에 따라 다르고, 결제 전에 표시돼요",
        chatstats: "무료: 채팅 3개 업로드. 유료 요금제는 월 $5부터",
      },
    },
    heroCta: "이미 내보내셨나요? 채팅 열기",
    checkedNote: "단계는 WhatsApp 도움말 센터와 대조해 {date}에 확인했어요",
    phoneTitle: "iPhone과 Android에서 단계별로 따라 하기",
    explainerCta: "파일을 받으셨나요? 여기서 열어 보세요",
    computerLink: "컴퓨터에서 하시나요? WhatsApp 웹, Windows, Mac 방법 보기",
    nextEyebrow: "다음 단계",
    nextTitle: "내보낸 파일을 바로 여기서 여세요",
    nextText:
      "아래에 .zip 또는 .txt 파일을 놓으세요. 파일은 브라우저에서 읽히고, 클라우드 AI에게 묻거나 채팅을 공유하지 않는 한 내 기기에 남아요. 그다음 보고 싶은 내용을 고르세요.",
    cardOpen: "열기",
    cardContinue: "이 채팅으로 계속하기",
    cardStatsTitle: "채팅 통계",
    cardStatsText:
      "누가 가장 많이 보내는지, 언제 주로 연락하는지, 자주 쓰는 단어와 이모지를 알려 드려요. 무료예요.",
    cardAiTitle: "AI 채팅 분석",
    cardAiText:
      "채팅에 대한 질문에 AI가 답해 드려요. 누가 더 애쓰는지, 분위기, 반복되는 주제 등이에요. 기기에서 처리하거나 익명화한 뒤 클라우드에서 처리할 수 있어요.",
    cardPdfTitle: "채팅을 PDF로",
    cardPdfText:
      "전체 대화를 인쇄할 수 있는 PDF로 만들어요. 사진을 포함해 내보냈다면 사진도 들어가요. 무료 미리보기가 있고, 전체 PDF는 {price}, 한 번만 결제하면 돼요.",
    cardCourtTitle: "법정 증거용 PDF",
    cardCourtText:
      "변호사와 법원을 위해 줄 번호, 정확한 시간 기록, SHA-256 지문을 넣어 드려요.",
    ctaTitle: "내보낸 파일이 있나요? 여기서 열어 보세요",
    ctaButton: "내 채팅 파일 열기",
    ctaNote: "브라우저에서 읽기 · .zip 또는 .txt · 무료 통계",
  },
  pdfPage: {
    navLabel: "WhatsApp 채팅을 PDF로",
    heroTitle: "WhatsApp 채팅을 PDF로 내보내기",
    heroSubtitle: "휴대폰에서 보던 채팅 그대로, PDF로.",
    heroCta: "내 PDF 만들기",
    heroNote: "무료 미리보기 · 전체 PDF {price}, 한 번만 · 계정 필요 없음",
    exampleAlt: "예시 WhatsApp 채팅으로 만든 PDF 페이지들",
    uploadTitle: "내보낸 파일을 놓으면 PDF를 받을 수 있어요",
    uploadText:
      "WhatsApp, Signal, Telegram, Facebook Messenger, Instagram, LINE 또는 KakaoTalk의 채팅 내보내기 파일을 여세요. PDF는 브라우저에서 만들어져요.",
    guideLink: "아직 내보내지 않으셨나요? WhatsApp 채팅 내보내기 방법",
    contentsEyebrow: "포함 내용",
    contentsTitle: "익숙한 그대로의 내 채팅",
    card1Title: "전체 대화",
    card1Text:
      "모든 메시지를 보낸 사람, 날짜, 시간과 함께 순서대로 담아요. 사진을 포함해 내보냈다면 사진도 메시지 옆에 나와요.",
    card2Title: "휴대폰과 같은 모습",
    card2Text:
      "iPhone 또는 Android, 밝은 또는 어두운 테마를 고르세요. 말풍선, 날짜 구분선, 시간이 익숙한 모습 그대로 보여요.",
    card3Title: "종이에 맞춘 디자인",
    card3Text:
      "인쇄할 때 잉크를 아끼는 스타일, 모든 장에 들어가는 쪽 번호, 채팅을 프린터로 바로 보내는 인쇄 버튼이 있어요.",
    stepsTitle: "세 단계",
    step1Title: "채팅 내보내기",
    step1Text:
      "WhatsApp에서 채팅을 열고 “채팅 내보내기”를 선택하세요. PDF에 사진을 넣고 싶다면 미디어 포함을 선택하세요.",
    step2Title: "여기에 놓기",
    step2Text:
      ".zip 또는 .txt 파일이 브라우저에서 열리며, 아무것도 업로드되지 않아요.",
    step3Title: "PDF 다운로드",
    step3Text:
      "처음 100개 메시지가 담긴 미리보기는 무료예요. 전체 채팅은 {price}, 한 번만 결제하면 돼요.",
    courtEyebrow: "변호사와 법원을 위해",
    courtTitle: "채팅을 증거로 제출해야 하나요?",
    courtText:
      "법정 증거용 PDF는 흑백의 깔끔한 기록이에요. 줄 번호, 정확한 시간 기록, 내보낸 파일의 SHA-256 지문, 증거 목록이 들어가요.",
    courtButton: "법정 증거용 PDF",
    faqTitle: "PDF에 관한 질문",
    faq1Q: "WhatsApp이 채팅을 PDF로 내보낼 수 있나요?",
    faq1A:
      "아니요. WhatsApp은 채팅을 .zip 또는 .txt 파일로 내보내요. WhatsAnalyze가 그 파일을 브라우저에서 바로 PDF로 바꿔 드려요.",
    faq2Q: "무료인가요?",
    faq2A:
      "처음 100개 메시지가 담긴 미리보기는 무료예요. 전체 채팅 PDF는 {price}, 한 번만 결제하면 되고, Pro 구독자는 원하는 만큼 내려받을 수 있어요.",
    faq3Q: "내 채팅이 어딘가에 업로드되나요?",
    faq3A:
      "아니요. 파일은 브라우저에서 읽히고 PDF도 브라우저에서 만들어져요. 전체 PDF 결제는 Stripe를 통해 이뤄지지만, 채팅은 결제에 포함되지 않아요.",
    faq4Q: "사진도 포함되나요?",
    faq4A:
      "네, 미디어를 포함해 내보냈다면 사진이 메시지 옆에 PDF로 나와요. 미디어 없이 내보냈다면 텍스트만 있는 PDF가 만들어져요.",
    faq5Q: "그룹 채팅과 iPhone에서도 되나요?",
    faq5A:
      "네. 1:1 채팅이든 그룹 채팅이든 모두 돼요. iPhone, Android, WhatsApp 웹, Windows, Mac에서 내보낸 파일을 쓸 수 있어요.",
    faq6Q: "WhatsApp 채팅은 어떻게 인쇄하나요?",
    faq6A:
      "채팅을 내보내고 여기에서 파일을 연 다음 인쇄를 선택하세요. PDF와 같은 페이지가 인쇄돼요. 처음 100개 메시지는 무료로 인쇄할 수 있고, 잉크 절약 스타일은 종이에 맞춰 만들었어요.",
    faq7Q: "휴대폰에서 WhatsApp 채팅을 PDF로 저장하려면 어떻게 하나요?",
    faq7A:
      "WhatsApp에서 채팅을 열고 채팅 내보내기를 선택해 파일을 휴대폰에 저장하세요. 그런 다음 휴대폰 브라우저에서 이 페이지를 열고 파일을 선택해 PDF를 저장하세요. 앱은 필요 없어요.",
    ctaTitle: "내 채팅을 PDF로",
    ctaButton: "내 PDF 만들기",
    ctaNote: "무료 미리보기 · 브라우저에서 만들어져요",
    analysisLink: "차트와 통계도 원하시나요? 분석 PDF 받기",
  },
  pdfTool: {
    styleTitle: "스타일",
    style: {
      iphone_light: "iPhone 밝은 테마",
      iphone_dark: "iPhone 어두운 테마",
      android_light: "Android 밝은 테마",
      android_dark: "Android 어두운 테마",
      ink: "잉크 절약",
      custom: "사용자 지정",
      romance: "로맨스",
      vintage: "빈티지",
      midnight: "미드나잇",
      pastel: "파스텔",
      contrast: "고대비",
    },
    adjustTitle: "조정",
    pointOfView: "시점",
    pointOfViewHint:
      "누구의 휴대폰에서 본 모습인지예요. 그 사람이 보낸 메시지가 오른쪽에 와요.",
    textSize: "글자 크기",
    size: {
      s: "S",
      m: "M",
      l: "L",
    },
    showTimes: "시간 표시",
    showMedia: "사진 표시",
    showNames: "메시지 위에 이름 표시(그룹 채팅)",
    printPreparing: "준비 중…",
    printOpen: "PDF를 열어서 인쇄",
    print: "인쇄",
    printHint: "무료 미리보기(처음 100개 메시지)를 PDF와 똑같이 인쇄해요.",
    printHintFull: "전체 채팅을 PDF와 똑같이 인쇄해요.",
    previewRange: "전체 {total}개 중 메시지 {start}–{end}",
    previewMedia: "첫 사진 또는 음성 메시지",
    previewPrevious: "이전",
    previewNext: "다음",
    subtitle: "메시지 {count}개 · {from} – {to}",
    previewNotice:
      "미리보기: 전체 {total}개 중 {shown}개예요. 전체 PDF에는 모두 들어가요.",
    mediaNotLoaded:
      "이 채팅은 미디어 없이 복원되어 사진이 표시되지 않아요. 사진을 넣으려면 내보내기 파일을 다시 놓으세요.",
    // An importer's placeholders for media it can't carry (LINE, KakaoTalk).
    media: {
      photo: "사진 생략됨",
      video: "동영상 생략됨",
      voice: "음성 메시지 생략됨",
      sticker: "이모티콘 생략됨",
      gif: "GIF 생략됨",
      file: "파일 생략됨",
      contact: "연락처 생략됨",
      deleted: "삭제된 메시지입니다",
    },
    cover: {
      eyebrow: "{app} 채팅",
      messages: "메시지",
      days: "일",
      people: "명",
      badge: "무료 미리보기 · 처음 {count}개 메시지",
      footer:
        "WhatsAnalyze로 브라우저에서 만들었어요. 이를 위해 채팅을 업로드하지 않았어요.",
    },
    outro: {
      title: "여기까지가 미리보기였어요",
      missingLabel: "개 이상의 메시지는 이 미리보기에 없어요",
      progress: "전체 {total}개 중 {shown}개 표시",
      ctaTitle: "전체 채팅을 PDF로 받기",
      ctaText:
        "모든 메시지와 모든 사진을 고르신 스타일로 담아요. {price}, 한 번만 결제하면 되고 계정이나 구독은 필요 없어요.",
      moreTitle: "WhatsAnalyze의 다른 기능",
      analysisTitle: "채팅 분석",
      analysisText:
        "누가 더 많이 보내는지, 언제 대화하는지, 이모지와 자주 쓰는 단어를 차트로 보여 드려요.",
      aiTitle: "AI 채팅 분석기",
      aiText:
        "채팅이 관계에 대해 무엇을 말하는지 물어보고, 솔직한 답을 받아 보세요.",
      courtTitle: "법정 증거용 PDF",
      courtText:
        "정확한 시간 기록과 SHA-256 지문이 들어간 줄 번호 기록으로, 변호사와 법원을 위해 만들어요.",
      wrappedTitle: "WhatsApp Wrapped",
      wrappedText:
        "한 해 동안의 대화를 그 안의 사람들과 나눌 수 있는 이야기로 보여 드려요.",
      privacy:
        "이 PDF는 브라우저에서 만들었어요. 이를 위해 채팅을 업로드하지 않았어요.",
    },
    design: {
      pro: "Pro",
      proNote:
        "Pro 디자인도 미리 써 볼 수 있어요. 전체 PDF를 구매하시면 PDF에 적용돼요.",
      colorsTitle: "나만의 색상",
      color: {
        page: "배경",
        bubbleIn: "상대방 메시지",
        bubbleOut: "내 메시지",
        accent: "강조색",
      },
      backgroundTitle: "배경",
      pattern: {
        none: "없음",
        dots: "점",
        hearts: "하트",
        stars: "별",
        grid: "격자",
        waves: "물결",
        confetti: "색종이",
        photo: "내 사진",
      },
      choosePhoto: "사진 고르기",
      dim: "사진 흐리게",
      coverTitle: "표지",
      backgroundPeek: "하트, 별, 물결… 또는 내 사진",
      avatarsPeek: "이니셜 대신 프로필 사진",
      coverPeek: "제목, 헌사, 색상과 사진",
      coverHeading: "제목",
      coverDedication: "헌사",
      coverDedicationPlaceholder: "우리 결혼 5주년을 위해",
      coverColor: "표지 색상",
      coverColorReset: "스타일의 색상 사용",
      coverPhoto: "표지 사진",
      coverPhotoUpload: "사진 올리기",
      coverFaces: "프로필 원",
      coverFacesHint: "이니셜 또는 고른 프로필 사진",
      coverFacesChoose: "프로필 사진 고르기 →",
      removePhoto: "사진 삭제",
      coverPreviewLabel: "표지",
      fontTitle: "글꼴",
      avatarsTitle: "프로필 사진",
      avatarsHint: "채팅 상단의 원에 이니셜 대신 표시돼요.",
      avatarChoose: "고르기",
      avatarUpload: "{name}의 프로필 사진 고르기",
      avatarRemove: "{name}의 프로필 사진 삭제",
      bookCompact: "간결하게",
      bookCompactHint: "메시지가 적은 달은 같은 페이지에 이어서 나와요.",
      proDownloadNote:
        "이 디자인에는 Pro 옵션이 쓰여요. 무료 미리보기 PDF는 기본 스타일로 인쇄되고, 전체 PDF에는 내 디자인이 적용돼요.",
      fontsHidden:
        "이 채팅의 일부 글자가 없는 글꼴은 숨겨져요. 인쇄물에 빈칸이 생기지 않도록 해요.",
      font: {
        default: "기본",
        serif: "북",
        rounded: "둥근",
        typewriter: "타자기",
      },
      book: "책 레이아웃",
      bookHint: "달마다 장을 나누고, 모든 페이지에 달 이름을 넣어요.",
    },
    hideSystem: "WhatsApp 알림 숨기기(입장, 부재중 통화, 암호화 알림)",
    analysisPages: "분석 페이지: 차트와 재미있는 사실",
    analysis: {
      title: "숫자로 보는 내 채팅",
      perDay: "하루 메시지 수",
      busiestDay: "가장 바쁜 날",
      busiestHour: "가장 바쁜 시간",
      perPerson: "사람별 메시지 수",
      timeline: "시간에 따른 메시지",
      timeOfDay: "시간대별 메시지",
      weekdays: "요일별 메시지",
      funFacts: "재미있는 사실",
      words: "단어",
      wordsPerMessage: "메시지당 단어 수",
      uniqueWords: "서로 다른 단어",
      longestMessage: "가장 긴 메시지의 글자 수",
      others: "기타",
    },
    paper: "용지",
    paperSize: {
      a4: "A4",
      letter: "레터",
      a5: "A5",
    },
    dateRange: "이 날짜만",
    dateFrom: "시작",
    dateTo: "종료",
    dateReset: "모든 날짜",
    dateLastMonth: "지난달",
    dateLast3Months: "최근 3개월",
    dateLastYear: "작년",
    resetDesign: "모든 설정 초기화",
    tabs: {
      look: "보기",
      design: "디자인",
      content: "내용",
    },
    layoutTitle: "텍스트와 용지",
    empty:
      "이 날짜에는 메시지가 없어요. 다른 날짜나 모든 날짜를 골라 채팅을 확인해 보세요.",
    tabsLabel: "설정",
    previewTabsLabel: "미리보기",
    previewRegion: "채팅 미리보기",
  },
  subscribePage: {
    title: "AI가 채팅에서 찾은 모든 것을 확인하세요",
    subtitle:
      "Pro에서는 모든 채팅의 전체 AI 분석을 볼 수 있어요. 모든 사람, 모든 패턴, 모든 순간을 살펴보세요. AI 코치와 무제한 전체 채팅 PDF도 포함돼요.",
    activeTitle: "구독이 활성 상태예요",
    activeSubtext: "모든 기능과 무제한 PDF 다운로드를 이용할 수 있어요.",
    subscriptionIdLabel: "구독 ID",
    emailLabel: "연결된 이메일",
    validUntilLabel: "유효 기간",
    openAnalyzer: "채팅 분석기 열기",
    continueBack: "하던 곳에서 이어서 보기",
    returning: "준비가 끝났어요 — 돌아가는 중…",
    returningToPdf: "준비가 끝났어요 — PDF를 만들러 돌아가는 중…",
    openWrapped: "WhatsApp Wrapped 열기",
    managePortal: "구독 관리",
    openingPortal: "여는 중...",
    logout: "로그아웃",
    logoutConfirm: "정말 로그아웃하시겠어요?",
    activating:
      "결제가 확인되었어요 — 구독을 활성화하는 중이에요. 몇 초 걸려요.",
    linkErrorHint:
      "아래에서 다시 구독하시거나, 영수증에 있는 이메일과 구독 ID로 다시 확인해 주세요.",
    planTier: "Pro 이용권",
    firstMonth: "첫 달",
    followOn: "그다음부터 월 {price}",
    billing: "결제 주기",
    monthly: "월간",
    yearly: "연간",
    yearlySave: "최대 {percent}% 할인",
    perYear: "/ 1년",
    yearlyNote:
      "한 달 {month}꼴로, 매달 결제할 때보다 {percent}% 저렴해요. 1년이 지나면 해지할 때까지 월 {price}이에요.",
    planLabel: "플랜",
    ultraTitle: "가장 뛰어난 AI",
    ultraText:
      "Pro의 모든 기능에 더해 하루 {n}회의 AI 분석과 코치 답변. 매일 처음 {strong}회의 분석은 가장 뛰어난 AI 모델이 작성합니다.",
    ultraCta: "Ultra 시작하기",
    upgradeTitle: "첫 달 {price}에 Ultra 사용해 보기",
    upgradeText:
      "Pro 구독자는 {off} 할인, 그다음부터 월 {price}. Pro는 이미 결제한 달이 끝나면 종료되며 갱신되지 않습니다.",
    fromAiTitle: "AI 분석 결과가 기다리고 있어요",
    fromAiText: "구독하시면 바로 돌아가서 전체 리포트를 곧바로 만들어 드려요.",
    fromPdfTitle: "PDF가 기다리고 있어요",
    fromPdfText:
      "구독하시면 바로 채팅으로 돌아가서 전체 PDF를 곧바로 만들어 드려요.",
    aiReadingTitle: "전체 AI 분석",
    aiReadingText:
      "무료 미리보기에서 가려진 모든 사람의 프로필과 모든 패턴, 주제, 순간을 보여 드려요. 가져오는 모든 채팅에 적용돼요.",
    aiCoachTitle: "AI 코치",
    aiCoachText:
      "채팅에 대해 이어서 질문하고, 답장할 내용도 도움받을 수 있어요. 분석과 코치 답변을 합쳐 하루 최대 {n}회까지 가능해요.",
    pdfTitle: "무제한 전체 채팅 PDF",
    pdfText:
      "모든 메시지와 날짜, 시간이 담긴 전체 대화 기록을 보관하거나 인쇄할 수 있어요. 필요한 만큼 만들 수 있어요.",
    wrappedTitle: "완전한 WhatsApp Wrapped 경험",
    wrappedText:
      "모든 Wrapped 슬라이드, 감정 분석, 자주 쓰는 표현, 공유용 이야기를 열어 보세요.",
    wrappedAiTitle: "Wrapped용 AI 카드 {cards}장",
    wrappedAiText:
      "나를 이모지로 하면, 올해의 메시지, 영화가 된 우리의 한 해. AI가 내 채팅으로 써 드려요. 만드는 모든 Wrapped에 포함돼요.",
    privacyTitle: "설계부터 비공개예요",
    privacyText:
      "채팅은 브라우저에서 읽혀요. AI에 보내기 전에 채팅 참여자의 이름, 전화번호, 이메일, 링크를 먼저 바꿔요. 메시지 속 다른 이름은 그대로 남아요. 채팅은 저장하지 않으며, AI 제공업체는 이 데이터로 학습하지 않아요.",
    compareTitle: "무료 미리보기와 Pro 비교",
    compareFree: "무료 미리보기",
    comparePro: "Pro",
    compareChartsFree: "차트",
    compareTitlesFree: "제목",
    compare_people: "누가 누구인지",
    compare_dynamics: "서로 주고받는 방식",
    compare_topics: "나누는 이야기",
    compare_highlights: "기억에 남는 순간",
    compare_coach: "AI 코치",
    compare_pdf: "전체 채팅 PDF",
    compareAll: "전체",
    compareCoachFree: "하루 몇 번",
    compareCoachPro: "하루 최대 {n}회",
    comparePdfFree: "건당 {price}",
    comparePdfPro: "무제한",
    redirecting: "Stripe로 이동하는 중...",
    secureTag: "🔒 256비트 암호화된 Stripe 결제예요. 언제든 해지할 수 있어요.",
    restoreTitle: "기존 이용권 복원 또는 확인",
    restoreText:
      "이미 구독하셨나요? 이메일과 구독 ID(영수증 이메일에 있어요)를 입력하면 이 기기에서 활성화돼요. Stripe로 바꾸기 전에 구독하셨다면 그대로 사용할 수 있어요. 'I-'로 시작하는 PayPal ID를 입력하세요.",
    emailFieldLabel: "이메일 주소",
    verifying: "확인하는 중...",
    verifyCta: "이용권 확인",
    forgotIdLink: "구독 ID를 잊으셨나요? 이메일로 받기",
    forgotIdNeedEmail:
      "위에 이메일을 입력한 뒤 „구독 ID를 잊으셨나요?”를 다시 누르세요.",
    forgotIdSent:
      "이 이메일로 된 구독이 있으면 방금 ID와 로그인 링크를 보냈습니다. 스팸함도 확인해 주세요.",
    forgotIdTooMany: "요청이 너무 많습니다. 한 시간 후에 다시 시도해 주세요.",
    verifySuccess: "구독이 확인되었어요!",
    errorMissingFields: "이메일과 구독 ID를 모두 입력해 주세요.",
    errorVerifyFailed: "구독을 확인할 수 없었어요.",
    errorUnexpected: "예기치 않은 오류가 발생했어요.",
    errorCheckout: "결제를 시작할 수 없어요. 다시 시도해 주세요.",
    errorPortalMissing: "이메일 또는 구독 ID가 없어요.",
    errorPortalFailed: "고객 포털을 열지 못했어요.",
  },
  // The choices above the court PDF (components/tools/CourtDocumentOptions.vue)
  courtOptions: {
    title: "어느 부분이 필요한가요?",
    whole: "대화 전체",
    period: "기간 선택",
    tip: "앞뒤로 며칠을 더 포함하세요. 맥락이 드러납니다.",
    count: "메시지 {count}개",
    countOne: "메시지 1개",
    pages: "{messages}, 약 {pages}페이지",
    reversed: "시작일이 종료일보다 늦습니다.",
    empty:
      "이 기간에는 메시지가 없습니다. 대화 기간은 {from}부터 {to}까지입니다.",
    all: "이 기간은 대화 전체를 포함합니다.",
    excerptNote:
      "문서에 발췌본이라고 표시됩니다. 메시지 번호는 전체 대화의 번호 그대로입니다.",
    language: "문서 언어",
    languageHint: "메시지는 원래 언어 그대로 유지됩니다.",
  },
  courtEvidence: {
    videoLabel: "WhatsApp 채팅이 줄 번호가 있는 PDF가 되는 과정",
    videoNote:
      "AI로 만든 영상이에요(영어 음성, 한국어 자막). 등장인물은 실존 인물이 아니에요.",
    mediaNotLoaded:
      "미디어 파일이 로드되지 않았어요. 이 채팅은 메시지만 저장하는 이 브라우저 세션에서 복원되었어요. 증거 색인에 미디어를 넣고 해시를 계산하려면 .zip 내보내기 파일을 다시 놓으세요.",
    seoTitle: "WhatsApp 채팅을 법정 증거로: 번호가 붙은 PDF와 SHA-256",
    seoDescription:
      "WhatsApp 채팅을 PDF 기록으로 만들어요. 줄 번호, 정확한 시간, SHA-256 지문이 담긴 표지, 증거 색인까지. 미리보기는 무료, 업로드는 없어요.",
    heroEyebrow: "법정 제출용 채팅 내보내기",
    heroTitle:
      '<span class="landing-hero__title-line">내 채팅.</span><span class="landing-hero__title-line">흑백으로.</span>',
    heroSubtitle:
      "모든 메시지, 보낸 사람, 타임스탬프를 시간순으로 깔끔한 PDF 하나에.",
    heroCta: "PDF 만들기",
    heroNote: "무료 미리보기 · 계정 필요 없음 · 서버 업로드 없음",
    heroFeature1: "줄 번호",
    heroFeature2: "정확한 시간",
    heroFeature3: "SHA-256 지문",
    heroFeature4: "증거 색인",
    heroFeature5: "표지",
    exampleBadge: "예시 문서 · Alex와 Sam은 가상의 인물이에요",
    uploadTitle: "내보낸 파일을 놓고 PDF를 받으세요.",
    pillar1Title: "기기 밖으로 나가지 않아요",
    pillar1Text:
      "채팅은 브라우저에서 기기 안에서 처리돼요. 메시지는 서버로 보내지지 않아요.",
    pillar2Title: "완전하고 시간순이에요",
    pillar2Text:
      "보낸 사람과 시간 기록이 함께 담긴 모든 메시지가 순서대로 나와요. 스크린샷을 모은 콜라주가 아니에요.",
    pillar3Title: "몇 분이면 준비돼요",
    pillar3Text:
      "채팅을 내보내고, 파일을 놓고, 문서를 다운로드하세요. 계정은 필요 없어요.",
    docEyebrow: "문서",
    docTitle: "모든 메시지. 모든 시간 기록.",
    docText:
      "법정에서는 누가 언제 무엇을 썼는지 봐야 해요. 스크린샷은 쉽게 의심받지만, 정돈된 시간순 기록은 그렇지 않아요.",
    docCard1Title: "시간순 정렬",
    docCard1Text:
      "메시지가 첫날부터 마지막 날까지 실제로 일어난 순서대로 나와요.",
    docCard2Title: "모든 메시지의 발신자와 시간",
    docCard2Text:
      "각 항목에 번호가 붙고, 발신자가 표시되며, 날짜와 시간은 내보낸 파일에 있는 그대로 기록돼요.",
    docCard3Title: "인쇄용 A4 페이지",
    docCard3Text:
      "쪽 번호가 매겨진 PDF라서 인쇄, 보관, 심리에서 참조하기 쉬워요.",
    docCard4Title: "SHA-256으로 검증 가능",
    docCard4Text:
      "표지에 내보낸 파일과 모든 첨부 파일의 지문이 담겨서, 누구나 무엇도 바뀌지 않았는지 확인할 수 있어요.",
    casesEyebrow: "중요한 상황을 위해",
    casesTitle: "채팅이 증거가 될 때.",
    casesText:
      "실제 소송에서 WhatsAnalyze PDF를 이미 제출한 사용자들이 있어요.",
    case1Title: "괴롭힘과 협박",
    case1Text:
      "접근금지명령이나 형사 고소를 위해 반복된 메시지와 전화를 정리하세요.",
    case2Title: "이혼과 양육권",
    case2Text: "가사법원에 합의 내용, 사건, 대화를 맥락과 함께 제출하세요.",
    case3Title: "진짜 관계임을 보여주기",
    case3Text:
      "결혼이 서류에만 있는 것이 아니라 날마다 이어져 왔음을 보여 주세요. 비자와 이민 사건에 쓸 수 있어요.",
    case4Title: "업무와 계약 분쟁",
    case4Text:
      "구두 합의는 종종 채팅에 남아 있어요. 이를 상대에게 전달할 수 있는 문서로 만들어 보세요.",
    caseLinkText: "자세히 보기",
    privacyEyebrow: "개인정보",
    privacyTitle:
      "클라우드에 올리기엔 너무 민감해요. 그래서 클라우드를 쓰지 않아요.",
    privacyText:
      "증거는 여러분이 가진 가장 개인적인 데이터예요. WhatsAnalyze는 전적으로 브라우저에서 실행돼요. 업로드도, 계정도, 채팅이 새어 나갈 수 있는 서버도 없어요. 코드는 오픈소스예요.",
    stepsTitle: "문서를 얻기까지 세 단계.",
    step1Title: "채팅 내보내기",
    step1Text:
      "WhatsApp에서 채팅을 열고 “채팅 내보내기”를 선택하세요. “미디어 제외”도 괜찮아요.",
    step2Title: "파일 놓기",
    step2Text:
      "이 페이지의 상자에 .txt 또는 .zip 내보내기 파일을 놓으세요. 파일은 내 기기에 남아요.",
    step3Title: "PDF 다운로드",
    step3Text: "문서를 무료로 미리 보고, 전체 채팅을 PDF로 다운로드하세요.",
    stepsGuideLink: "단계별 내보내기 안내",
    quotesTitle: "이미 실제 사건에서 사용됐어요.",
    quote1Text:
      "괴롭힘 사건에서 이 PDF를 증거로 썼어요. 메시지와 전화가 정리된 명확한 타임라인 덕분에 변호사와 일하기가 쉬웠어요.",
    quote1Attribution: "WhatsAnalyze 사용자, 괴롭힘 사건",
    quote2Text:
      "우리 결혼이 진짜라는 걸 보여 줘야 했어요. 수년간 이어진 매일의 메시지가 어떤 증명서보다 많은 것을 말해 줬어요.",
    quote2Attribution: "WhatsAnalyze 사용자, 비자 면접",
    faqTitle: "자주 묻는 질문에 답해 드려요.",
    faq1Q: "법원이 이 PDF를 받아 주나요?",
    faq1A:
      "사용자들이 괴롭힘, 가사, 비자 절차에서 WhatsAnalyze 내보내기 파일을 성공적으로 제출했어요. 요건은 법원과 나라마다 달라서, 반드시 변호사에게 확인하세요. 이 내보내기는 법원이 보통 요구하는 정보, 즉 누가 언제 무엇을 썼는지를 보존해요.",
    faq2Q: "스크린샷으로는 충분하지 않나요?",
    faq2A:
      "스크린샷은 읽기 어렵고, 맥락에서 쉽게 떨어져 나가며, 순서대로 정리하기도 번거로워요. 발신자와 시간이 담긴 하나의 시간순 문서가 변호사와 판사가 검토하기에 훨씬 쉬워요.",
    faq3Q: "내 채팅이 어딘가에 업로드되나요?",
    faq3A:
      "아니요. 분석과 PDF 모두 브라우저에서 기기 안에 만들어져요. 메시지는 저희 서버에 닿지 않아요. 프로젝트가 오픈소스라서 누구나 이를 확인할 수 있어요.",
    faq4Q: "그룹 채팅도 내보낼 수 있나요?",
    faq4A:
      "네. 각 참여자가 따로 구분되고, 모든 메시지가 정확한 시간순으로 배치돼요.",
    faq5Q: "법원 제출용으로 WhatsApp 메시지를 인쇄하려면 어떻게 하나요?",
    faq5A:
      "WhatsApp에서 채팅을 내보내고 여기에서 파일을 열어 PDF를 인쇄하거나, 저장해서 변호사에게 보내세요. 모든 줄에 번호가 있어 특정 메시지를 가리킬 수 있어요. 법원에 무엇을 제출해야 하는지는 변호사에게 확인하세요.",
    faqCostQ: "비용은 얼마인가요?",
    faqCostA:
      "채팅 분석과 PDF 미리보기는 무료예요. 전체 문서 다운로드는 {price}, 한 번만 결제하면 돼요. 구독도 계정도 필요 없어요.",
    ctaTitle: "흑백으로 정리해 보세요.",
    ctaButton: "지금 채팅 분석하기",
    ctaNote: "무료 미리보기 · 100% 비공개",
    disclaimer:
      "WhatsAnalyze는 분석과 서식 도구이며 법률 사무소가 아니에요. 이 페이지의 어떤 내용도 법률 자문이 아니며, 증거 채택 여부는 관할에 따라 달라요. 요건은 항상 변호사나 법원에 확인하세요.",
  },
  brandonAlt: {
    exampleBadge: "예시 리포트 · Anna와 Ben은 가상의 인물이에요",
    exampleQuestion: "이 채팅에 누가 더 애쓰고 있나요?",
    exampleAnswer:
      "대부분 Anna예요. 대화의 약 3분의 2를 Anna가 먼저 시작하고, 후속 질문도 대부분 Anna가 해요. 하지만 Ben은 따뜻하고 빠르게 답하며, 만남 대부분을 계획해요. 그래서 노력은 양쪽 모두에 진짜 있고, 다만 방식이 다를 뿐이에요.",
    exampleVibe: "계획과 우리만의 농담",
    exampleSummary:
      "Anna와 Ben은 하루 종일 서로의 소식을 주고받아요. 주말 계획과 반복되는 농담이 섞여 있어요. 분위기는 따뜻하고 장난스러우며, 작은 의견 차이 뒤에도 금방 화해해요.",
    navLabel: "What Brandon Thinks 대안",
    seoTitle: "What Brandon Thinks는 안전한가요? 후기, 가격, 무료 대안",
    seoDescription:
      "프랑스 회사가 운영해요. 채팅은 그 회사 서버로 전송되고 마지막 리포트 후 7일 안에 삭제돼요. 후기와 가격, 무료 대안 WhatsAnalyze도 확인해 보세요.",
    heroTitle:
      "What Brandon Thinks는 채팅을 자기 서버에서 읽어요. 우리는 여러분의 휴대폰에서, 무료로 읽을 수 있어요.",
    heroSubtitle:
      "무료 대안: AI가 WhatsApp 채팅에서 분위기, 각 사람의 역할, 누가 더 노력하는지 읽어 드려요. 리포트마다 돈을 내지 않아도 돼요.",
    heroCta: "무료 AI 분석 해 보기",
    heroNote: "내 기기의 무료 AI · 클라우드 AI는 익명화된 발췌문만 받아요",
    compareEyebrow: "한눈에 비교",
    compareTitle: "WhatsAnalyze와 What Brandon Thinks 비교",
    compareText:
      "둘 다 내보낸 채팅을 읽고 관계에 대해 무엇을 말하는지 알려 줘요. 차이는 비용과, 채팅이 어디로 가는지에 있어요.",
    row1Label: "가격",
    row1Us:
      "무료 통계와 무료 기기 내 AI예요. 더 깊은 클라우드 AI는 Pro에서 월 {price}예요.",
    row1Them:
      "첫 리포트의 시작 부분은 무료예요. 전체 리포트는 결제 단계에서 국가별로 가격이 정해져요. 구독료는 월 €26.99예요.",
    row2Label: "AI가 실행되는 곳",
    row2Us:
      "브라우저, 즉 내 기기에서(무료), 또는 원하시면 익명화해서 클라우드에서 실행돼요.",
    row2Them:
      "클라우드에서 실행돼요: Anthropic, Google Gemini 또는 OpenRouter.",
    row3Label: "채팅 업로드",
    row3Us: "필요 없어요. 기기 내 모드는 파일을 기기에서 읽어요.",
    row3Them: "필수예요. 내보낸 파일이나 화면 녹화가 그들의 서버로 전송돼요.",
    row4Label: "저장되는 채팅",
    row4Us: "없어요. 채팅은 저장하지 않아요.",
    row4Them: "마지막 리포트 후 7일 안에 삭제돼요.",
    row5Label: "계정",
    row5Us: "필요 없어요.",
    row5Them: "6자리 코드로 하는 이메일 로그인이에요.",
    row6Label: "AI 전 익명화",
    row6Us:
      "예: 채팅 참여자의 이름, 번호, 이메일, 링크가 내 기기에서 바뀌어요.",
    row6Them: "개인정보 처리방침에 명시되어 있지 않아요.",
    sourceLead:
      "What Brandon Thinks의 공식 페이지에서 {date}에 확인한 내용이에요:",
    safeEyebrow: "안전성",
    safeTitle: "What Brandon Thinks는 안전한가요?",
    safeText:
      "프랑스에 등록된 회사가 운영하고, 개인정보 처리방침을 공개하며, Stripe로 결제를 받고, 마지막 리포트 후 7일 안에 업로드된 채팅을 삭제해요. 차이는 채팅이 어디로 가는지에 있어요. 아래는 각 서비스가 스스로에 대해 밝힌 내용이에요.",
    safeThemTitle: "What Brandon Thinks",
    safeThem1:
      "채팅은 그들의 서버(Supabase와 Vercel)에 업로드되며, 전송 중과 저장 중에 암호화돼요.",
    safeThem2:
      "업로드된 채팅은 마지막 리포트 후 7일 안에 삭제되고, 새 유료 리포트마다 그 기간이 다시 시작돼요. 리포트는 직접 삭제하기 전까지 보관돼요.",
    safeThem3:
      "리포트는 Anthropic, Google Gemini 또는 OpenRouter로 작성돼요. 그들도, 이 제공업체들도 채팅으로 AI를 학습시키지 않는다고 밝혀요.",
    safeThem4:
      "개인정보 처리방침에는 AI가 채팅을 읽기 전에 이름이나 전화번호를 지운다는 내용이 없어요.",
    safeThem5:
      "광고 효과를 측정하기 위해 해시 처리된 이메일 주소와 구매 내역 같은 제한된 데이터를 광고 플랫폼과 공유해요.",
    safeThem6: "프랑스의 L4Forge SAS가 운영하므로 GDPR이 적용돼요.",
    safeUsTitle: "WhatsAnalyze",
    safeUs1:
      "채팅은 브라우저에서 읽혀요. 통계와 기기 내 AI는 아무것도 어디에도 보내지 않아요.",
    safeUs2:
      "클라우드 AI를 쓸 때는 브라우저가 먼저 채팅 참여자의 이름을 “사람 A”와 “사람 B”로 바꾸고, 전화번호, 이메일, 링크, IBAN을 지워요. 시작하기 전에 무엇이 보내지는지 정확히 볼 수 있어요.",
    safeUs3:
      "채팅은 저장하지 않으며, AI 제공업체(Anthropic 또는 OpenAI)는 이 데이터로 학습하지 않아요.",
    safeUs4:
      "저장한 채팅은 저희 서버가 아니라 브라우저에 남아요. 한 번의 탭으로 지울 수 있어요.",
    priceEyebrow: "가격",
    priceTitle: "가격, 무료 버전, 프로모션 코드",
    priceCard1Title: "비용",
    priceCard1Text:
      "What Brandon Thinks 리포트는 단일 가격이 없는 일회성 결제예요. 국가와 채팅에 따라 달라지며, 결제 페이지에서 확인할 수 있어요. Ultimate Report는 €44.99예요. Brandon Subscription은 월 €26.99로, 한 달에 리포트 4개, 매달 Ultimate Report 1개, 그리고 Brandon과의 문자 대화가 포함돼요. WhatsAnalyze: 통계와 기기 내 AI는 무료이고, Pro는 월 {price}예요.",
    priceCard2Title: "무료 버전",
    priceCard2Text:
      "What Brandon Thinks의 첫 리포트는 카드 없이 무료로 시작해요. 보통 앞부분의 5분의 1에서 4분의 1 정도를 읽을 수 있고, 나머지는 결제해야 읽을 수 있어요. WhatsAnalyze의 통계와 기기 내 AI는 모두 무료이고, 클라우드 AI도 무료 미리보기를 제공해요.",
    priceCard3Title: "프로모션 및 할인 코드",
    priceCard3Text:
      "What Brandon Thinks 공식 사이트에서는 프로모션이나 할인 코드를 찾지 못했어요. 친구를 추천해 그 친구가 리포트를 잠금 해제하면 무료 리포트를 받을 수 있고, 일부 혜택은 무료 리포트용 일회용 코드를 제공해요. 다른 사이트에 나온 코드는 보증할 수 없어요. WhatsAnalyze는 코드가 필요 없어요.",
    coachEyebrow: "Brandon에게 묻기",
    coachTitle: "Ask Brandon 대 WhatsAnalyze AI 코치",
    coachText: "둘 다 리포트 후에도 채팅에 대해 계속 이야기할 수 있게 해 줘요.",
    coachThemTitle: "WhatsApp의 Brandon",
    coachThem1: "WhatsApp에서 Brandon에게 무엇이든 직접 문자를 보낼 수 있어요.",
    coachThem2:
      "Brandon Subscription(월 €26.99)에 포함되며, 하루 30개 메시지가 들어 있어요.",
    coachThem3:
      "2026년 11월부터 소수의 사람에게 순차적으로 제공되고 있어서, 아직 이용하지 못할 수도 있어요.",
    coachUsTitle: "WhatsAnalyze AI 코치",
    coachUs1:
      "AI 분석 바로 아래에서 채팅에 대해 무엇이든 물어보거나, 보내려는 메시지를 붙여 넣고 더 차분하고 명확한 버전을 받아 보세요.",
    coachUs2:
      "하루 몇 번의 클라우드 답변은 무료이고, Pro에서는 더 많이 쓸 수 있어요. 기기 내에서는 무료예요.",
    coachUs3:
      "클라우드 AI가 무엇이든 보기 전에 분석과 같은 방식으로 익명화돼요.",
    privacyEyebrow: "WhatsAnalyze의 개인정보 보호",
    privacyTitle: "채팅에는 상대방의 메시지도 들어 있어요",
    privacyText:
      "내보낸 채팅에는 나의 말만이 아니라 상대방의 말도 들어 있어요. 가장 안전하게 분석하는 곳은 채팅이 절대 밖으로 나가지 않는 곳이에요.",
    pillar1Title: "내 기기에서 실행돼요",
    pillar1Text:
      "무료 AI 모델은 한 번 내려받아 브라우저에서 실행돼요. 채팅은 메모리에서 읽히고 아무것도 업로드되지 않아요.",
    pillar2Title: "클라우드용으로 익명화",
    pillar2Text:
      "클라우드 AI를 고르면 채팅 참여자의 이름은 “사람 A”와 “사람 B”가 되고, 전화번호, 이메일, 링크는 먼저 지워져요. 이름은 내 기기에서만 복원돼요.",
    pillar3Title: "내 기기에만 보관돼요",
    pillar3Text:
      "나중에 다시 볼 수 있도록 채팅은 브라우저에 저장되지만, 저희 서버에는 저장되지 않으며 모델 학습에도 쓰지 않아요. 원하실 때 한 번의 탭으로 지울 수 있어요.",
    faqTitle: "전환에 관한 질문",
    faq1Q: "What Brandon Thinks에 무료 버전이 있나요?",
    faq1A:
      "What Brandon Thinks에서는 첫 리포트의 앞부분을 무료로 읽을 수 있어요. 보통 5분의 1에서 4분의 1 정도이고, 나머지에는 요금을 받아요. WhatsAnalyze의 통계와 기기 내 AI 분석은 완전히 무료이며, 계정도 필요 없고 분석할 수 있는 채팅 수에도 제한이 없어요.",
    faq2Q: "What Brandon Thinks는 안전한가요?",
    faq2A:
      "프랑스 회사인 L4Forge SAS가 운영해요. 이 회사는 채팅을 전송 중과 저장 중에 암호화하고, 마지막 리포트 후 7일 안에 업로드된 채팅을 삭제하며, AI 학습에 쓰지 않는다고 밝혀요. 다만 채팅은 그들의 서버로 올라가요. 채팅을 아예 올리고 싶지 않다면, WhatsAnalyze의 기기 내 AI는 브라우저 안에서 읽고 아무것도 어디에도 보내지 않아요.",
    faq3Q: "WhatsAnalyze는 정말 무료인가요?",
    faq3A:
      "네. 채팅 통계와 기기 내 AI는 무료예요. Pro({price}/월)는 더 깊은 클라우드 AI 분석과 무제한 PDF 내보내기를 추가해요. 이런 기능이 필요할 때만 구독하시면 돼요.",
    faq4Q: "어떤 채팅을 분석할 수 있나요?",
    faq4A:
      "iPhone 또는 Android에서 내보낸 WhatsApp 채팅이라면 1:1이든 그룹이든, 어떤 언어든 가능해요. 미디어를 제외하고 내보낸 뒤 .zip 또는 .txt 파일을 분석기에 놓으세요.",
    faq5Q: "What Brandon Thinks 후기는 어떤가요?",
    faq5A:
      "공식 사이트에는 사용자가 보낸 스크린샷이 있어요. 저희가 읽은 페이지에서는 별점이나 독립적인 후기 사이트로 가는 링크를 찾지 못했어요. 결제하기 전에 다른 곳의 후기도 찾아보고, 리포트의 무료 앞부분을 읽어 보세요.",
    ctaTitle: "채팅을 비공개로, 무료로 분석하세요",
    ctaButton: "AI 분석 시작하기",
    ctaNote: "계정 필요 없음 · 기기 내 모드에서는 업로드 없음",
    disclaimer:
      "What Brandon Thinks는 해당 소유자의 상표예요. WhatsAnalyze는 이와 제휴하거나 승인받지 않았어요. AI 분석은 성찰을 위한 것이며 전문적인 조언이 아니에요.",
  },
  brandonPromo: {
    navLabel: "What Brandon Thinks 프로모션 코드",
    seoTitle:
      "What Brandon Thinks 프로모션 코드 {year}: 실제로 효과가 있는 방법 – WhatsAnalyze",
    seoDescription:
      "What Brandon Thinks 프로모션 코드를 찾고 계신가요? 작동하는 공개 코드는 찾지 못했어요. 실제로 돈을 아껴 주는 방법은 무료 AI 채팅 분석과, 첫 달 {price} 대신 {intro}에 쓸 수 있는 Pro예요.",
    heroTitle:
      "What Brandon Thinks 프로모션 코드를 찾으세요? 더 나은 혜택이 있어요.",
    heroSubtitle:
      "작동하는 공개 What Brandon Thinks 코드는 찾지 못했고, 쿠폰 사이트의 코드는 검증되지 않았어요. WhatsAnalyze는 AI로 채팅을 무료로 읽어 주고, Pro는 첫 달 {intro}밖에 안 해요.",
    heroCta: "또는 무료 AI 분석 먼저 해 보기",
    heroNote:
      "코드 필요 없음 · 계정 필요 없음 · 무료 모드에서는 채팅이 기기를 떠나지 않아요",
    dealLabel: "코드 필요 없음",
    dealTitle: "WhatsAnalyze Pro 첫 달",
    dealOff: "−{percent}%",
    dealTerms:
      "그다음부터 월 {price}, 언제든 해지할 수 있어요. 결제 시 자동으로 적용돼요.",
    dealButton: "{intro}에 Pro 받기",
    dealPdf:
      "PDF만 원하세요? 전체 채팅 PDF는 {pdfList} 대신 {pdf}, 한 번만 결제하면 돼요.",
    optionsEyebrow: "선택지",
    optionsTitle: "돈을 덜 내거나 아예 내지 않는 방법",
    optionsText:
      "비밀 코드는 필요 없어요. 우리가 확인할 수 있었던 방법을 가장 저렴한 순으로 정리했어요.",
    option1Title: "WhatsAnalyze의 무료 AI 분석",
    option1Text:
      "채팅의 분위기, 누가 노력하는지, 반복되는 주제를 알려 드려요. 브라우저에서 실행되며 무료이고, 계정이 필요 없고, 채팅 수에도 제한이 없어요.",
    option2Title: "첫 달 {intro}에 Pro",
    option2Text:
      "더 깊은 클라우드 AI 분석과 무제한 PDF 내보내기를 첫 달 {percent}% 할인된 가격에 이용할 수 있어요. 복사하거나 입력할 것은 없어요.",
    option2Link: "Pro 보기",
    option1Link: "무료로 해 보기",
    option3Title: "What Brandon Thinks의 무료 미리보기",
    option3Text:
      "이 사이트는 결제 전에 리포트 일부를 보여 줘요. 그걸 보는 데 코드는 필요 없어요.",
    option4Title: "What Brandon Thinks의 추천 프로그램",
    option4Text:
      "FAQ에 따르면, 친구가 리포트를 잠금 해제할 때마다 무료 리포트를 하나 받을 수 있어요.",
    uploadTitle: "무료 분석으로 시작하세요",
    faqTitle: "프로모션 코드 질문",
    faq1Q: "What Brandon Thinks 프로모션 코드가 있나요?",
    faq1A:
      "작동하는 공개 코드는 찾지 못했어요. 그 사이트에도 없었고, 쿠폰 사이트에 나온 코드는 검증되지 않았어요. 우리가 확인할 수 있었던 비용 절감 방법은 무료 미리보기와 추천 프로그램, 또는 WhatsAnalyze 같은 무료 대안이에요.",
    faq2Q: "WhatsAnalyze 할인에 코드가 필요한가요?",
    faq2A:
      "아니요. Pro의 첫 달은 {price} 대신 {intro}이고, 결제할 때 자동으로 적용돼요. 복사하거나 입력할 것은 없어요.",
    faq3Q: "첫 달 이후에는 어떻게 되나요?",
    faq3A:
      "Pro는 월 {price}로 갱신돼요. 갱신되기 전이라면 언제든 해지할 수 있어요.",
    faq4Q: "Pro 없이 WhatsAnalyze를 쓸 수 있나요?",
    faq4A:
      "네. 채팅 통계와 기기 내 AI 분석은 계정 없이, 분석할 수 있는 채팅 수에 제한 없이 무료예요. Pro는 더 깊은 클라우드 AI와 무제한 PDF 내보내기를 추가해요.",
    compareLink: "WhatsAnalyze와 What Brandon Thinks를 나란히 비교하기",
    ctaTitle: "코드 찾기는 그만: {intro}에 Pro",
    ctaNote: "코드 필요 없음 · 언제든 해지 가능",
  },
  relationshipProof: {
    seoTitle: "WhatsApp 채팅으로 관계 증명하기 – 비자와 이민 증거",
    seoDescription:
      "수년간의 WhatsApp 메시지를 하나의 명확한 PDF로 만들어 보세요. 진짜 관계를 보여 주는 시간 기록, 통계, 일상 대화가 담겨요. 100% 비공개예요.",
    heroEyebrow: "관계 증거",
    heroTitle:
      '<span class="landing-hero__title-line">수년간의 “좋은 아침 😘”.</span><span class="landing-hero__title-line">하나의 문서.</span>',
    heroSubtitle: "채팅 기록을 비자 신청이나 이민 인터뷰를 위한 명확한 증거로.",
    heroCta: "PDF 만들기",
    heroNote: "무료 미리보기 · 계정 필요 없음 · 서버 업로드 없음",
    uploadTitle: "내보낸 파일을 놓고 증거를 받으세요.",
    lawyersTitle: "이민 전문 변호사를 위해",
    lawyersText:
      "법정 증거 PDF와 같은 문서예요. 줄 번호, 정확한 시간, SHA-256 지문, 증거 색인이 있어서 서류에서 특정 메시지를 가리킬 수 있어요.",
    lawyersLink: "법정 증거 PDF 보기",
    statsEyebrow: "전체 그림",
    statsTitle: "꾸며낼 수 없는 꾸준함.",
    statsText:
      "심사관은 오랜 기간 동안 규칙적이고 자연스러운 연락이 이어졌는지 살펴봐요. 채팅 통계가 바로 그것을 한눈에 보여 줘요.",
    stat1Title: "시간에 따른 메시지",
    stat1Text: "달마다 센 메시지 수가 해마다 이어지는 연락을 보여 줘요.",
    stat2Title: "첫 메시지부터 마지막 메시지까지",
    stat2Text:
      "문서는 대화가 언제 시작되었고 한 번도 끊기지 않았음을 보여 줘요.",
    stat3Title: "양쪽이 함께 대화해요",
    stat3Text:
      "사람별 메시지 수는 일방적인 흐름이 아니라 실제 대화를 보여 줘요.",
    stat4Title: "일상이 기록돼요",
    stat4Text:
      "전체 대화 기록은 어떤 증명서도 보여 줄 수 없는 것, 즉 일상과 계획, 배려를 보여 줘요.",
    casesEyebrow: "활용 사례",
    casesTitle: "미래를 결정하는 순간을 위해 만들었어요.",
    casesText:
      "채팅 기록은 증명서나 사진이 보여 줄 수 없는 것, 즉 매일의 소통으로 이어진 관계를 더해 줘요.",
    case1Title: "약혼자 및 배우자 비자",
    case1Text:
      "방문 전후의 지속적인 소통을 보여 주세요. 파트너 비자 사건의 핵심 요건이에요.",
    case2Title: "가족 재결합",
    case2Text: "국경과 시차를 넘어 관계가 매일 이어지고 있음을 보여 주세요.",
    case3Title: "거주권과 시민권",
    case3Text: "면접과 갱신 때 결혼 기간 전체에 걸친 소통을 보여 주세요.",
    case4Title: "증명서 이상의 것",
    case4Text:
      "이미 결혼하셨나요? 서류 뒤에 있는 매일의 대화를 당국이나 법정에 보여 주세요.",
    caseLinkText: "법정 증거로서의 채팅",
    privacyEyebrow: "개인정보",
    privacyTitle: "여러분의 메시지는 누구의 것도 아니에요. 저희의 것도요.",
    privacyText:
      "WhatsAnalyze는 전적으로 브라우저에서 실행돼요. 업로드도, 계정도, 서버도 없어요. PDF에 무엇을 넣을지, 누가 볼 수 있는지는 여러분이 결정해요. 코드는 오픈소스예요.",
    stepsTitle: "증거를 얻기까지 세 단계.",
    step1Title: "채팅 내보내기",
    step1Text:
      "WhatsApp에서 채팅을 열고 “채팅 내보내기”를 선택하세요. “미디어 제외”도 괜찮아요.",
    step2Title: "파일 놓기",
    step2Text:
      "이 페이지의 상자에 .txt 또는 .zip 내보내기 파일을 놓으세요. 파일은 내 기기에 남아요.",
    step3Title: "PDF 다운로드",
    step3Text: "문서를 무료로 미리 보고, 전체 채팅을 PDF로 다운로드하세요.",
    stepsGuideLink: "단계별 내보내기 안내",
    faqTitle: "자주 묻는 질문에 답해 드려요.",
    faq1Q: "채팅 내보내기만으로 비자 신청이 충분한가요?",
    faq1A:
      "단 하나의 문서로는 충분하지 않아요. 당국은 증명서, 사진, 여행 기록, 그리고 지속적인 소통의 증거가 담긴 자료 묶음을 원해요. 깔끔한 채팅 PDF는 후자를 보여 주는 가장 강력한 방법 중 하나예요.",
    faq2Q: "심사관은 실제로 무엇을 보나요?",
    faq2A:
      "일관성과 진정성이에요. 주장하는 전 기간에 걸친 규칙적인 메시지, 자연스러운 일상 대화, 방문과 중요한 순간 주변의 소통을 보게 돼요.",
    faq3Q: "우리 채팅은 공식 언어가 아니에요. 번역이 필요한가요?",
    faq3A:
      "많은 당국이 선택된 부분의 공증 번역을 요구해요. 시간순 PDF는 번역자와 심사관 모두에게 깔끔하고 참조하기 쉬운 자료를 줘요.",
    faq4Q: "우리 채팅이 어딘가에 업로드되나요?",
    faq4A:
      "아니요. 모든 것이 브라우저에서 기기 안에 실행돼요. 메시지는 기기를 떠나지 않아요. 프로젝트는 오픈소스예요.",
    faq5Q: "비자 신청용으로 WhatsApp 메시지를 인쇄하려면 어떻게 하나요?",
    faq5A:
      "채팅을 내보내고 여기에서 파일을 열어 PDF를 인쇄하세요. 모든 메시지에 보낸 사람, 날짜, 시간이 표시돼요. 전체 채팅보다 일부만 요구하는 기관도 많으니 제출할 곳의 요건을 확인하세요.",
    faqCostQ: "비용은 얼마인가요?",
    faqCostA:
      "채팅 분석과 PDF 미리보기는 무료예요. 전체 문서 다운로드는 {price}, 한 번만 결제하면 돼요. 구독도 계정도 필요 없어요.",
    ctaTitle: "진짜라는 걸 보여 주세요.",
    ctaButton: "지금 채팅 분석하기",
    ctaNote: "무료 미리보기 · 100% 비공개",
    disclaimer:
      "WhatsAnalyze는 이민 상담 기관이나 법률 사무소가 아니에요. 요건은 나라와 사건마다 다르므로, 항상 변호사나 관련 당국에 확인하세요.",
  },
  wrappedVideo: {
    label:
      "가족 단톡방 시상식: 벤이 진행하고 할머니가 둘의 WhatsApp Wrapped로 상을 받아요",
    note: "AI로 만든 영상이에요(영어 음성, 한국어 자막). 할머니와 벤은 실존 인물이 아니고, 채팅도 지어낸 거예요.",
  },
  wrappedAiTeaser: {
    landingLead:
      "숫자 이상이 필요하신가요? AI가 같은 채팅을 읽고 누가 더 노력하는지, 분위기가 어떤지, 자꾸 나오는 이야기가 무엇인지 알려 드려요.",
    landingLink: "AI WhatsApp 채팅 분석기",
  },
  wrapped: {
    heroTitle: "WhatsApp Wrapped {currentYear}",
    heroSubtitle:
      "놀라운 인사이트로 정리한 나의 WhatsApp 한 해! 가장 많이 대화한 친구, 가장 활발한 시간대, 대화에 얽힌 재미있는 사실을 알아보세요.",
    analyzeSafely:
      "채팅을 안전하게 분석하세요: 모든 처리는 브라우저에서 로컬로 이루어지며, 데이터는 기기 밖으로 나가지 않아요.",
    ctaButton: "시작하기",
    featuresTitle: "나의 WhatsApp Wrapped에는 무엇이 들어 있을까요?",
    featuresList: {
      topChatters: "📊 대화 순위: 올해 가장 많이 대화한 사람을 확인하세요.",
      peakTimes: "⏰ 활동 피크 시간: 언제 가장 활발한지 알아보세요.",
      mostUsedEmojis:
        "😂 가장 많이 쓴 이모지: 자꾸 쓰게 되는 이모지가 무엇인지 찾아보세요.",
      messageInsights:
        "💬 메시지 인사이트: 메시지 수, 단어 수, 시간에 따른 패턴을 살펴보세요.",
      groupChats:
        "👥 그룹 채팅: 그룹의 역학을 살펴보고 가장 말이 많은 사람을 찾아보세요.",
    },
    ctaSectionTitle: "나의 WhatsApp 이야기를 찾아보세요",
    ctaSectionText:
      "올해 가장 많이 메시지를 주고받은 사람이나 가장 많이 쓴 이모지가 궁금하신가요? 클릭 한 번으로 WhatsApp 채팅 속 재미있는 사실, 숨은 패턴, 흥미로운 인사이트를 찾아보세요.",
    funFactsTitle: "WhatsApp 채팅에 관한 재미있는 사실",
    funFactsIntro:
      "평균적인 사람이 WhatsApp에서 하루에 42개가 넘는 메시지를 보낸다는 사실을 아셨나요? 또는 이모지가 전체 메시지의 20% 넘게를 차지한다는 사실은요?",
    funFactsList: {
      longestChat:
        "🎉 가장 긴 그룹 채팅 대화는 36시간 넘게 쉬지 않고 이어졌어요!",
      topEmoji:
        "😂 {currentYear}년에 가장 많이 쓴 이모지는? 기쁨의 눈물을 흘리는 얼굴이에요!",
      busiestDay: "📅 WhatsApp이 한 해 중 가장 바빴던 날: 새해 전날이에요.",
    },
    howToExportTitle: "WhatsApp 채팅을 내보내는 방법",
    howToExport: {
      iPhoneTitle: "iPhone에서:",
      iPhoneStep1:
        "WhatsApp을 열고 내보내려는 채팅 또는 그룹 채팅으로 이동하세요.",
      iPhoneStep2:
        "상단의 채팅 이름을 누르고 아래로 스크롤한 다음 채팅 내보내기를 선택하세요.",
      iPhoneStep3: "미디어 제외를 선택하고 파일을 기기에 저장하세요.",
      androidTitle: "Android에서:",
      androidStep1:
        "WhatsApp을 열고 내보내려는 채팅 또는 그룹 채팅으로 이동하세요.",
      androidStep2:
        "오른쪽 위의 점 세 개를 누른 다음 더보기 > 채팅 내보내기를 선택하세요.",
      androidStep3: "미디어 제외를 선택하고 파일을 기기에 저장하세요.",
    },
    testimonial1:
      "WhatsApp Wrapped 덕분에 제 대화를 완전히 새로운 시각으로 보게 되었어요. 가장 활발했던 시간과 가장 많이 대화한 사람을 보고 놀랐어요. 재미있고 통찰력도 있어요!",
    testimonial2:
      "이모지 통계가 정말 좋았어요! 채팅을 돌아보면서 한 해 동안 관계가 어떻게 변해 왔는지 볼 수 있는 재미있는 방법이에요.",
  },
  titleGoogle: "WhatsAnalyze - WhatsApp 채팅 분석기",
  metaDescription:
    "가장 인기 있는 WhatsApp 분석기 ✓ 이제 그룹 채팅 지원 ✓ 친구의 성격을 알아보세요 ✓ 무료 통계와 PDF 채팅 내보내기. 지금 시작하세요!",
  metaDescriptionWhatsExport:
    "가장 인기 있는 WhatsApp 분석기 ✓ 이제 PDF 채팅 내보내기 지원 ✓ 친구의 성격을 알아보세요 ✓ 무료 통계. 지금 시작하세요!",
  metaDescriptionSignal:
    "WhatsApp에서 Signal로 옮겨 가세요 ✓ 그룹 채팅을 옮기세요 ✓ 백업 만들기 ✓ 무료 통계와 PDF 채팅 내보내기. 지금 시작하세요!",
  writeUs: "문의하기!",
  cardText:
    "의견이 있으신가요? 제대로 작동하지 않는 부분이 있었나요? 개선 제안이 있으신가요? 알려 주세요!",
  messageReceived: "메시지가 잘 전달되었어요!",
  name: "이름을 입력해 주세요",
  email: "올바른 이메일 주소를 입력해 주세요",
  rating: "평점을 선택해 주세요",
  backupWhatsApp: "WhatsApp 데이터를 백업하세요",
  exportAsPDF: "채팅을 PDF로 저장하세요",
  convertToPDF: "내보낸 WhatsApp 데이터를 PDF로 변환하세요",
  ctaBullets: "✓ 그룹 채팅 ✓ PDF 채팅 만들기 ✓ 개인정보 우선",
  getFreePDFPreview: "무료 PDF 미리 보기 받기",
  generateYourChatPDF: "채팅 PDF 만들기",
  getChatBeautiful:
    "통찰력 있는 분석과 흥미로운 사실을 담은 아름다운 PDF로 채팅을 받아보세요. 가장 많이 쓴 이모티콘, 발언 비율 등 더 많은 내용이 있어요 ...",
  analyzeMyChat: "내 채팅 분석하기",
  analyzeYourOwnWhatsapp: "내 WhatsApp 데이터 분석하기",
  analyzeInSeconds: "WhatsApp 채팅 분석하기",
  revealInsights:
    "<strong>즉각적인 인사이트:</strong> <b>누가 가장 많이</b> 메시지를 보내는지 찾고, 활동이 가장 활발한 시간을 확인하고, <b>친구와 나눈 대화 기록</b> 속 <b>숨은 패턴</b>을 발견해 보세요.",
  infoSec:
    '<b>어떤</b> 채팅 <b>데이터</b>도 서버로 전송되지 않아요. 모든 처리는 브라우저에서 <b>로컬로</b> 이루어져 개인정보를 확실히 지켜 드려요. <a href="#faq-privacy" class="black--text" >  개인정보에 대해 자세히 보기.</a>',
  openSource:
    "<strong>오픈 소스:</strong> 이 프로젝트는 <b>오픈 소스</b>이며, 모든 코드가 <b>GitHub</b>에 <b>공개</b>되어 있어요. 직접 확인해 보세요.",
  interestedAbout:
    "내 채팅 데이터에 관심이 있으신가요? 데이터를 깊이 들여다보세요!",
  analyzeYourChat: "시작하기",
  analyzeYourChatTitle: "채팅 예시 - 이제 그룹 채팅도 지원해요",
  analyzeYourChatLong:
    "채팅을 분석해 몰랐던 사실을 찾아내고, 1년 동안 이어진 대화에 대한 인사이트로 친구들을 놀라게 해 보세요.",
  donateWithPaypal: "PayPal로 후원하기",
  didWeMake: "이미지를 만드는 중이에요",
  imageReady: "이미지가 준비되었어요",
  saveImage: "이미지 저장",
  imageFailed: "이미지를 만들 수 없었어요. 다시 시도해 주세요.",
  preparingAnalysis: "분석을 준비하고 있어요…",
  buyUsCoffee:
    "WhatsAnalyze는 무료로 사용할 수 있어요. 도움이 되었다면 후원으로 계속 운영되도록 힘을 보태 주세요.",
  getResults:
    "모든 결과를 기기에 보이는 그대로 이미지로 받을 수 있어요. 생성에는 시간이 조금 걸릴 수 있어요.",
  headerTextFeaturesTable: "PDF 내보내기 도구의 기능과 해결 방법",
  goToPDF: "PDF 다운로드로 이동",
  downloadPDF: "채팅을 PDF로 다운로드",
  pdfMediaIncluded: "미디어 파일 {total}개 중 {found}개가 포함되었어요",
  pdfMediaMissing:
    "내보내기에서 빠진 항목: 이 채팅이 참조하는 파일 중 {missing}개. PDF에는 목록을 표시할 수 있지만 파일은 보여 줄 수 없어요. 포함하려면 WhatsApp에서 “미디어 포함”을 선택해 채팅을 다시 내보내 주세요.",
  // The PDF can't draw this chat's letters yet (utils/pdf/scriptGap.js).
  pdfScript: {
    title: "이 채팅의 언어는 아직 PDF로 인쇄할 수 없어요",
    languages: "아직 PDF 글꼴에 없는 문자: {languages}",
    body: "미리보기는 기기의 글꼴을 사용해서 제대로 보여요. PDF는 자체 글꼴을 쓰는데, 이 글꼴에는 아직 이 언어의 문자가 없어서 메시지가 빈칸으로 나와요. 그래서 이 채팅의 PDF는 당분간 제공하지 않아요.",
    imageHint:
      "결과를 이미지로 저장하는 기능은 잘 작동해요. 위의 “{button}” 버튼을 사용해 주세요.",
    toolNote:
      "아래 미리보기는 제대로 보이지만, PDF에서는 메시지가 빈칸으로 나와요. 그래서 이 채팅은 아직 다운로드를 제공하지 않아요.",
    names:
      "이 이름들에는 PDF 글꼴에 없는 글자가 있어서 PDF에는 이렇게 표시돼요: {names}",
  },
  pdfStyleCourtHint:
    "무결성 해시, 증거 목록과 서명 페이지가 포함된 차분한 흑백 기록본이에요. 법원과 기관을 위해 만들어졌어요.",
  pdfStyleCourtFeature1: "정확한 타임스탬프가 있는 번호 매긴 줄",
  pdfStyleCourtFeature2: "표지에 있는 내보내기 파일의 SHA-256 지문",
  pdfStyleCourtFeature3: "각 첨부 파일과 해당 해시를 나열한 증거 목록",
  pdfStyleCourtFeature4: "제본 여백, “Page X of Y” 및 서명란",
  fullChat: "전체 채팅",
  tabItemiOS1:
    "<span>iPhone에서 WhatsApp을 <b>열고</b> 내보내려는 <b>채팅</b> 또는 <b>그룹 채팅</b>으로 이동하세요 > 상단에서 채팅의 <b>이름</b>을 <b>누르세요</b>.</span>",
  tabItemiOS2: "<span>채팅 정보에서 맨 아래까지 스크롤하세요.</span>",
  tabItemiOS3: "<span><b>채팅 내보내기</b>를 누르세요.</span>",
  tabItemiOS4: "<span><b >미디어 제외</b>를 선택하세요.</span>",
  tabItemiOS5: "<span><b>파일에 저장</b>을 눌러 iPhone에 저장하세요.</span>",
  tabItemiOS6:
    "<span>마지막으로 <b >내 iPhone</b>을 선택하고 <b >저장</b>을 눌러 기기에 저장하세요.</span>",
  tabItemiOS7: "<span>이제 내보낸 .zip 파일을 선택해 분석할 수 있어요.</span>",
  tabItemAndroid1:
    "<span>Android 휴대폰에서 <b>Chrome</b>으로 이 웹사이트를 열고 <b>홈 화면에 추가</b> 버튼을 누른 다음 설치를 누르세요.</span>",
  tabItemAndroid2:
    "<span><b>WhatsApp</b>을 열고 내보내려는 채팅을 누른 다음 오른쪽 위의 <b>점 세 개</b>를 누르세요.</span>",
  tabItemAndroid3: "<span>새로 열린 메뉴에서 <b>더보기</b>를 누르세요.</span>",
  tabItemAndroid4: "<span><b>채팅 내보내기</b>를 누르세요.</span>",
  tabItemAndroid5:
    "<span><b>미디어 제외</b>를 선택하세요. 이미지와 기타 파일도 포함하려면 <b>미디어 포함</b>을 선택하세요.</span>",
  tabItemAndroid6:
    "<span>이제 공유 화면에서 <b>WhatsAnalyze</b>를 누르세요. 1단계를 건너뛰었다면 <b>이메일</b>로 나에게 보내거나 <b>Google 드라이브</b>에 저장하세요.</span>",
  selectFile: "위 상자에서 파일을 선택하세요",
  messages: "메시지",
  totalWords: "전체 단어 수:",
  mostUsedEmojie: "가장 많이 쓴 이모지:",
  longestMessage: "가장 긴 메시지:",
  uniqueWords: "사용한 단어 목록(고유 단어):",
  avgWords: "메시지당 평균 단어 수:",
  firstMessage: "첫 메시지",
  lastMessage: "마지막 메시지",
  youChatted: "대화한 기간:",
  days: "일",
  messagesTotal: "전체 메시지",
  faqWhatsapp: "WhatsApp 채팅 관련 자주 묻는 질문",
  privacyFAQTitle: "내 채팅 데이터는 정말 비공개인가요?",
  privacyFAQContent:
    "네. 통계는 브라우저에서 계산되고, 채팅은 이 기기에만 저장되므로 언제든 다시 열어볼 수 있어요. 저희 서버에 저장되는 일은 절대 없어요. 기기 밖으로 나가는 것은 두 가지뿐이며, 사용자가 선택했을 때만 전송돼요. 클라우드 AI는 익명화된 발췌문(채팅 참여자의 이름, 전화번호, 이메일, 링크를 제거한 내용)을 받고, 공유 링크는 결과의 암호화된 사본만 저장하며 채팅 자체는 저장하지 않아요. 저장된 채팅은 언제든 삭제할 수 있고, GitHub에서 오픈 소스 코드를 직접 확인하실 수도 있어요.",
  howToExport: "WhatsApp 채팅을 내보내는 방법",
  howToExportLong:
    "누구나 WhatsApp 채팅이나 그룹 채팅을 쉽게 내보낼 수 있어요. 현재 로그인한 기기에서 WhatsApp을 열고 > 채팅을 누른 다음 > 채팅 설정으로 이동하세요 > 아래로 스크롤해 채팅 내보내기를 누르고 > 미디어를 포함할지 제외할지 선택하세요.",
  howToGroup: "WhatsApp 그룹 채팅을 내보내는 방법",
  howToExportOn: "다음 기기에서 채팅을 내보내는 방법:",
  howToGroupLong:
    "WhatsApp 그룹 채팅도 일반 채팅과 같은 방식으로 내보낼 수 있어요. 로그인한 기기에서 WhatsApp을 열고 채팅으로 들어간 다음 “더보기”를 누르고 채팅 내보내기를 선택하세요. 이제 미디어를 포함하거나 제외하고 내보낼지 고를 수 있어요.",
  howToArchiveiOS: "iOS에서 WhatsApp 채팅을 모두 보관하는 방법",
  howToArchiveiOSLong:
    "iOS에서는 WhatsApp을 연 다음 탐색 바의 “설정”을 누르면 채팅을 보관할 수 있어요. “채팅”을 누른 다음 “모든 채팅 보관”을 누르세요.",
  howToArchiveAndroid: "Android에서 WhatsApp 채팅을 모두 보관하는 방법",
  howToArchiveAndroidLong:
    "Android에서 WhatsApp을 연 다음 오른쪽 위의 점 세 개 아이콘을 누르세요. “설정”을 누른 다음 “채팅”을 누르세요. 새 화면에서 “채팅 기록”과 “모든 채팅 보관”을 누르세요.",
  howToBackupiOS: "iOS 14를 포함해 iOS에서 WhatsApp 채팅을 백업하는 방법",
  howToBackupiOSLong:
    "iPhone에서 WhatsApp 채팅을 백업하면 계정을 새 기기로 쉽게 옮길 수 있어요. WhatsApp을 열고 오른쪽 아래의 “설정”을 누르세요. 그다음 “채팅”과 “채팅 백업”을 누르고 “지금 백업”을 누르세요.",
  howToBackupAndroid: "Android에서 WhatsApp 채팅을 백업하는 방법",
  howToBackupAndroidLong:
    "Android 기기에서 WhatsApp 채팅을 백업하려면 화면 오른쪽 위의 점 세 개를 누르세요. “설정”을 누른 다음 “채팅”을 누르세요. 이어서 “채팅 백업”을 누르고, 다음 화면에서 “백업” 버튼을 누르세요.",
  howToTransferSignal: "WhatsApp 그룹 채팅을 Signal로 옮기는 방법\n",
  howToTransferSignalLong:
    "WhatsApp 연락처와 함께 Signal에서 그룹을 만드세요. 이제 그룹을 누르거나 오른쪽 위의 점 세 개를 누르세요. 설정 화면에서 그룹 링크를 누르고 링크를 복사하세요. 마지막으로 WhatsApp으로 가서 옮기려는 그룹의 채팅 입력창에 링크를 붙여 넣으세요.",
  howToTransferTelegram: "WhatsApp 대화를 Telegram으로 옮기는 방법",
  howToTransferTelegramLong:
    "WhatsApp에서 옮기려는 채팅을 열고 오른쪽 위의 점 세 개를 누르세요. 채팅 내보내기를 선택한 다음 공유 메뉴에서 Telegram을 고르세요. 미디어를 포함하거나 제외하고 내보낼 수 있어요. 옮기고 싶은 다른 채팅도 같은 과정을 반복하면 돼요.",
  howToTransferToIphone: "Android에서 iPhone으로 WhatsApp을 옮기는 방법",
  howToTransferToIphoneLong:
    "현재로서는 운영체제 사이에서 채팅을 쉽게 옮길 방법이 없어요. 가장 쉬운 방법은 남기고 싶은 채팅을 PDF로 보관한 다음 새로 시작하는 거예요.",
  fileWrong:
    "<strong>잘못된 파일 형식이에요!</strong> <br />\n          채팅을 내보낼 때 받은 <strong>.txt</strong> 또는 <strong>.zip</strong> 파일을 업로드해 주세요!",
  shareTargetMissing:
    "<strong>공유한 채팅이 도착하지 않았어요.</strong> <br />WhatsApp에서 다시 공유하거나, 내보낸 <strong>.txt</strong> 또는 <strong>.zip</strong> 파일을 여기에 업로드해 주세요.",
  fileDrop: "지금 파일을 놓으세요!",
  fileDone: "<strong>완료!</strong> 아래에서 분석 결과를 확인하세요.",
  fileSuccess: "<strong>끌어다 놓거나</strong> <strong>선택하세요</strong>",
  fileSelect: '<strong style="text-decoration: underline">선택 </strong>',
  fileAnother: "다른 파일을 선택해 분석해 보세요.",
  fileZip: "WhatsApp .zip 또는 .txt 파일을 이 상자에 넣으세요.",
  fileProcessing: "<strong>처리하는 중</strong>이에요...",
  love: "❤️ 친구 네 명이 만들었어요.",
  pageNameSignal: "WhatsApp에서 Signal로 옮기는 방법",
  pageNameExport: "WhatsApp 채팅을 내보내는 방법",
  pageNameCourt: "법정 증거로서의 WhatsApp 채팅",
  pageNameRelationship: "채팅으로 관계 증명하기",
  addToHomescreen: "홈 화면에 추가",
  people: "사람",
  changeView: "관점 바꾸기",
  groupChat:
    "개별로 표시할 참가자 수를 선택하세요. 나머지 참가자는 모두 묶어서 표시돼요.",
  groupInfo:
    "“2”를 선택하면 메시지가 가장 많은 두 사람만 개별로 표시되고, 나머지는 “기타”로 묶여요.",
  infoPriv:
    '이 프로젝트는 <b>오픈 소스</b>이며 모든 코드가 <b>github</b>에 <b>공개</b>되어 있어요. <a\n        class="black--text"\n        target="_blank"\n        href="https://github.com/SpiritFour/whatsanalyze"\n      >\n        직접 확인해 보세요.\n      </a>',
  examplePDF: "채팅 내보내기로 만든 PDF 예시:",
  exampleDataLabel: "예시 데이터",
  haveALook: "whatsanalyze.com에서 만든 우리 대화 그래프를 한번 살펴보세요.",
  testimonialHeadline:
    "채팅을 분석하고 <strong> 직접 확인한 데이터 인사이트를 얻으세요</strong>",
  jennifer:
    "친구와의 채팅을 시각화했더니 우리 관계에 대해 많은 것을 알게 되었어요. 제가 메시지를 더 많이 보낸다고 늘 생각했었는데요. 우리 역사 속 재미있는 사실들을 볼 수 있어서 정말 좋았어요. 계속 이렇게 멋진 시각 자료를 더 추가해 주세요.",
  lara: "WhatsApp 대화 전체를 한눈에 볼 수 있다니 정말 멋져요. 여러 해에 걸친 채팅이 있는데, 관계가 대화에 어떻게 반영되는지 보는 게 놀라워요. 제 파일이 업로드되지 않고 브라우저에서 바로 실행된다는 점도 마음에 들어요.",
  says: "말했어요",
  about: "소개",
  impressumLanguageNote:
    "법적 고지, 구매 및 구독 조건, 철회 안내, 개인정보 처리방침은 법적 효력을 가진 독일어 원문이에요. 구매 조건과 철회 안내는 독일어 뒤에 영어 번역이 있어요. 그 밖의 이용 약관은 영어로 제공돼요.",
  withdrawal: {
    button: "계약 철회하기",
    title: "계약 철회",
    metaDescription:
      "Pro, Ultra 또는 PDF를 구매한 뒤 마음이 바뀌었나요? 14일 이내에 온라인으로 계약을 철회하세요. 접수 확인 메일을 보내드려요.",
    intro:
      "구매 후 14일 이내에는 이유를 밝히지 않고 철회할 수 있어요. 양식을 작성하고 확정하세요. 접수 확인 메일을 바로 보내드려요.",
    nameLabel: "이름",
    emailLabel: "접수 확인을 받을 이메일 주소",
    emailHint: "결제할 때 쓴 주소면 구매 내역을 바로 찾을 수 있어요.",
    purchaseLabel: "무엇을 구매했나요?",
    pdf: "PDF 내보내기",
    pdfNote:
      "결제 전에 PDF가 바로 제공되는 데 동의했다면 철회권은 그때 사라졌어요. 그래도 양식은 보낼 수 있어요. 한 건씩 확인할게요.",
    referenceLabel: "구독 ID 또는 구매일(선택)",
    referenceHint: "ID는 “sub_”로 시작하고 확인 메일에 있어요.",
    next: "계속",
    reviewTitle: "확인하고 확정하기",
    change: "수정하기",
    confirm: "철회 확정하기",
    sending: "보내는 중...",
    doneTitle: "계약 철회가 접수되었어요",
    doneText: "접수 시각: {time}. {email} 주소로 접수 확인 메일을 보내드려요.",
    doneNext:
      "구매 내역을 확인한 뒤 이메일로 답변드릴게요. 환불 금액이 있으면 결제하신 수단으로 14일 이내에 돌려드려요.",
    error:
      "전송하지 못했어요. 다시 시도하거나 {email} 주소로 철회 의사를 메일로 보내주세요. 효력은 같아요.",
    cancelNote:
      "다음 결제만 막고 싶나요? 그렇다면 구독을 해지하세요. 결제한 기간이 끝날 때까지 이용할 수 있어요.",
    infoLink: "철회 안내 읽기",
  },
  cancellation: {
    button: "여기서 계약 해지",
    title: "계약 해지",
    metaDescription:
      "WhatsAnalyze Pro 또는 Ultra를 로그인 없이 온라인으로 해지하세요. 확인 메일을 바로 보내드려요.",
    contractLabel: "어떤 계약을 해지할까요?",
    referenceLabel: "구독 ID(선택)",
    emailLabel: "이메일 주소",
    emailHint:
      "결제할 때 쓴 주소가 가장 좋아요. 확인 메일도 그 주소로 보내드려요.",
    kindLabel: "해지 유형",
    ordinary: "일반 해지",
    goodCause: "중대한 사유로 인한 특별 해지",
    reasonLabel: "해지 사유",
    endLabel: "계약을 언제 끝낼까요?",
    earliest: "가능한 한 빨리",
    onDate: "날짜 지정",
    dateLabel: "날짜",
    confirm: "지금 해지하기",
    doneTitle: "계약 해지가 접수되었어요",
    doneText:
      "접수 시각: {time}. {email} 주소로 이메일을 보내드려요. 계약이 언제 끝나는지 또는 저희에게 더 필요한 것이 무엇인지 적혀 있으니 꼭 읽어 주세요.",
    save: "해지 내용 저장",
    error:
      "전송하지 못했어요. 다시 시도하거나 {email} 주소로 해지 의사를 메일로 보내주세요. 효력은 같아요.",
    // /cancel-confirm, behind the link in the mail.
    confirmPage: {
      title: "본인이 해지하셨나요?",
      text: "본인이 해지하셨다는 것을 확인해 주세요. 확인해 주셔야 이미 결제한 기간이 끝날 때 구독을 종료해요. 확인하지 않으시면 구독은 그대로 계속돼요.",
      button: "네, 제가 해지했어요",
      doneTitle: "완료되었어요. 감사합니다",
      expired:
        "이 링크는 더 이상 사용할 수 없거나 완전하지 않아요. 양식을 다시 보낼 수 있어요. 구독 ID를 넣으면 링크가 필요 없고, 넣지 않으면 새 링크를 받아요. 저희 이메일에 답장하셔도 돼요.",
      error:
        "처리하지 못해서 아직 아무것도 종료되지 않았어요. 다시 시도하거나 저희 이메일에 답장해 주세요.",
    },
  },
  checkoutConsent: {
    missing: "계속하려면 이 칸에 체크해 주세요.",
    withdrawalInfo: "철회 안내",
    terms: "구매 조건",
  },
  aboutPoints:
    "저희는 <b>대학 친구들</b>로 이루어진 팀이에요. 최근에 모두 WhatsApp을 떠났고, 그동안 우리 대화가 어떻게 변해 왔는지 분석하고 싶었어요. <br /> <br /> <b>컴퓨터공학 전공자</b>로서 저희는 늘 조심스럽고, 무엇이든 더 잘 만들 수 있다고 생각하는 편이에요. 그래서 자연스럽게 직접 해결책을 만들고 싶었어요. 여기서는 <b>개인 데이터</b>가 공유되거나 공개되지 않아요.",
  exampleGraphSubtitle1:
    "John과 Jane은 아마 오후에 가장 많이 메시지를 보낼 거예요...",
  exampleGraphSubtitle2:
    "...그리고 John은 전체적으로 Jane보다 조금 더 많이 보내요.",
  pdfCustomizeTitle: "다른 디자인을 원하시나요?",
  pdfCustomizeLink: "이 PDF 꾸미기: 스타일, 글꼴, 표지 등 →",
  pdfMadeLocally: "이 기기에서 만들어져요. 채팅은 절대 업로드되지 않아요.",
  pdfStatusCharts: "차트를 그리는 중이에요…",
  voicePage: {
    title: "채팅 음성 메시지 텍스트 변환",
    description:
      "Pro로 WhatsApp, Signal, Telegram, Facebook Messenger, Instagram의 음성 메시지를 텍스트로 변환하세요. 채팅 미리 보기에서 변환문을 읽고 PDF에 저장할 수 있어요.",
    heroSubtitle:
      "채팅의 음성 메시지를 텍스트로 읽고 PDF에 저장하세요. Pro 기능이에요.",
    example: {
      first: "나 지금 역이야. 저녁거리 뭐 좀 사 갈까?",
      second: "빵만 조금 부탁해. 파스타 거의 다 됐어!",
    },
    pdfLink: "음성 메시지 텍스트 변환",
    cta: "채팅 PDF 도구 열기",
    stepsTitle: "음성 메시지를 텍스트로 변환하는 방법",
    privacyTitle: "기기에서 하는 텍스트 변환",
    privacy:
      "오디오는 브라우저에서 처리되며 이 기기에 남아요. 사용할 언어를 고르거나 모델이 자동으로 인식하게 할 수 있어요.",
    courtNote:
      "법정 증거 PDF는 원본 첨부 파일을 색인으로 정리해요. 대화에 음성 변환문을 포함하려면 일반 채팅 PDF를 사용하세요.",
    steps: {
      export: {
        title: "오디오와 함께 내보내기",
        text: "오디오 파일이 포함된 내보내기 ZIP을 업로드하세요. 내보내기에 대화가 여러 개 있다면 원하는 채팅을 선택하세요.",
      },
      transcribe: {
        title: "Pro로 텍스트 변환하기",
        text: "음성 메시지를 텍스트로 보기를 열고 변환을 시작하세요. 브라우저가 오디오를 처리하는 동안에는 탭을 열어 두세요.",
      },
      review: {
        title: "읽고 저장하기",
        text: "채팅 미리 보기에서 각 음성 메시지 아래의 텍스트를 확인한 다음, 변환문을 포함한 채팅 PDF를 다운로드하세요.",
      },
    },
  },
  voiceTranscript: {
    needsMedia:
      "오디오가 불러와지지 않았어요. 이 채팅은 미디어 없이 복원되었어요. 변환하려면 내보내기(미디어 포함 .zip)를 다시 업로드해 주세요.",
    title: "음성 메시지 텍스트",
    count: "이 채팅에는 음성 메시지가 {count}개 있어요.",
    description:
      "각 음성 메시지에서 말한 내용을 PDF에 적어 넣으세요. 영어, 스페인어, 독일어 등 여러 언어를 이 기기에서 변환하며, 아무것도 업로드되지 않아요.",
    downloadNote:
      "처음 변환할 때 약 {size} MB 크기의 음성 모델을 다운로드해요. 브라우저가 받은 파일을 다시 사용할 수 있어요.",
    language: "언어",
    auto: "자동 감지",
    model: "모델",
    modelBase: "표준 ({size} MB)",
    modelSmall: "더 정확함 ({size} MB)",
    suggestAccurate:
      "프랑스어라면 “더 정확함”이 실수를 약 절반으로 줄여요. 다운로드 용량이 더 크고 시간도 더 걸려요.",
    start: "음성 메시지 {count}개 변환하기",
    unlock: "Pro로 잠금 해제",
    stop: "중지",
    downloading: "음성 모델을 다운로드하는 중이에요… {percent}%",
    starting: "음성 모델을 시작하는 중이에요…",
    progress: "음성 메시지 {total}개 중 {done}번째를 변환하는 중",
    estimating: "남은 시간을 계산하는 중이에요…",
    timeLeft: "약 {time} 남음",
    keepOpen:
      "이 기기에서 실행돼요. 이 탭을 열어 두세요. 중지해도 완료된 부분은 남아요.",
    done: "음성 메시지 {total}개 중 {count}개를 변환했어요. PDF에 들어 있어요.",
    failed:
      "변환문이 없는 메시지가 {count}개 있어요. 다시 시도하거나, 해당 음성 메시지를 그대로 둔 PDF를 다운로드할 수 있어요.",
    error:
      "변환이 예기치 않게 중단되었어요. 다시 시도하거나 음성 변환 없이 PDF를 다운로드하세요.",
    promptTitle: "음성 메시지를 텍스트로 포함할까요?",
    promptBody:
      "음성 메시지 {count}개에는 아직 변환문이 없어요. 이 기기에서 변환할 수 있고, 각 메시지 아래에 말한 내용을 인쇄할 수 있어요.",
    promptYes: "변환한 다음 다운로드",
    promptNo: "변환 없이 다운로드",
    counting: "음성 메시지를 세는 중이에요…",
    estimate:
      "오디오 {audio}: 보통 컴퓨터에서는 약 {time}, 휴대폰에서는 더 걸려요. 진행 상황을 확인할 수 있어요.",
    seconds: "{count}초",
    minutes: "{count}분",
  },
  pdfStatusPreparing: "메시지와 사진을 준비하는 중이에요…",
  pdfStatusPages: "페이지를 배치하는 중이에요… {percent}%",
  purchaseConfirming: "결제를 받았어요 — 구매를 확인하는 중이에요…",
  purchaseBuilding: "감사합니다! PDF를 만드는 중이에요…",
  purchaseNeedsMedia: "결제 완료. 음성 메시지를 위한 단계가 하나 더 남았어요",
  purchaseNeedsMediaHint:
    "이 채팅은 오디오 없이 돌아왔어요. 내보내기(미디어 포함 .zip)를 다시 업로드해 주세요. 음성 메시지를 텍스트로 옮긴 다음 바로 PDF를 만들어 드려요.",
  purchaseReady: "PDF가 준비되었어요",
  purchaseReadyHint:
    "기기에 저장되었어요. “지금 다운로드”로 다시 받을 수 있어요.",
  purchaseFailed: "결제는 완료되었지만 PDF를 만들 수 없었어요",
  purchaseFailedHint: "“지금 다운로드”를 눌러 다시 시도하세요.",
  pdfPrintReadyHint:
    "PDF가 준비되었어요. 다시 누르면 인쇄하거나 공유할 수 있어요.",
  pdfSaveOpen: "PDF 저장",
  pdfSaveReadyHint:
    "PDF가 준비되었어요. 다시 누른 다음 “파일에 저장”을 선택하세요.",
  purchaseReadyTapHint: "“PDF 저장”을 누른 다음 “파일에 저장”을 누르세요.",
  pdfAssembling:
    "페이지를 합치는 중이에요… 긴 채팅이라면 몇 초 걸릴 수 있어요.",
  waitingForPDF:
    "PDF를 만드는 데는 기기에 따라 시간이 걸릴 수 있으며, 때로는 최대 10분까지 걸리기도 해요. 조금만 기다려 주세요.",
  chatTimeline: "채팅 타임라인",
  messagesPerDay: "하루 메시지 수",
  messagesPer: "기준별 메시지 수:",
  person: "사람",
  hour: "시간",
  timeOfDay: "시간대",
  month: "월",
  weekday: "요일",
  wordCloud: "워드 클라우드",
  downloadAllGraphs: "모든 그래프를 한 번에 다운로드하세요!",
  shareWithFriends: "친구와 함께 나눠 보세요. 모두 무료예요 ❤️️",
  downloadResults: "결과 다운로드",
  shareLinkCtaTitle: "링크로 결과 공유하기",
  shareLinkCtaSubtitle:
    "이 페이지의 차트만 공유돼요. 메시지는 업로드되지 않으며 링크로도 읽을 수 없어요.",
  shareLinkTitle: "나의 WhatsApp 채팅 분석",
  shareLinkCreateAndShare: "링크 만들어 공유하기",
  shareLinkCreateAndCopy: "링크 만들어 복사하기",
  shareLinkCopied: "링크를 클립보드에 복사했어요",
  shareLinkShared: "링크를 공유했어요",
  shareLinkError: "링크를 만들 수 없었어요. 다시 시도해 주세요.",
  shareLinkTooLarge:
    "이 결과는 링크로 공유하기에는 너무 커요. 차트는 이미지로 공유할 수 있어요.",
  shareLinkInviteText:
    "우리 채팅은 이런 모습이에요! 여러분의 채팅도 분석해 보세요. 휴대폰에서 바로 읽어요.",
  sharedHighlightsLoading: "공유된 결과를 여는 중이에요…",
  sharedHighlightsMissing: "이 결과는 이용할 수 없어요",
  sharedHighlightsErrorText: "링크가 불완전하거나 결과가 삭제되었을 수 있어요.",
  sharedHighlightsCtaTitle: "내 채팅이 궁금하신가요?",
  sharedHighlightsCtaText:
    "브라우저에서 바로 분석해 보세요. 클라우드 AI에게 묻거나 공유하지 않는 한 메시지는 내 기기에 남아요.",
  sharedHighlightsCtaButton: "내 채팅 분석하기",
  socialCardOverviewKicker: "우리 채팅",
  socialCardOverviewTitle: "숫자로 보는 전체 이야기",
  socialCardMessages: "메시지",
  socialCardDays: "일",
  socialCardPeople: "사람",
  socialCardPerDay: "하루 기준",
  socialCardDuelKicker: "대결",
  socialCardDuelTitle: "누가 더 많이 말할까요?",
  socialCardRankingKicker: "순위",
  socialCardRankingTitle: "누가 가장 많이 말할까요?",
  socialCardVoiceNotes: "음성 메시지",
  socialCardClockKicker: "하루 종일",
  socialCardClockTitle: "올빼미형 vs. 아침형",
  socialCardNightOwl: "올빼미형",
  socialCardEarlyBird: "아침형",
  socialCardEmojiKicker: "이모지 순위",
  socialCardEmojiTitle: "가장 많이 쓴 이모지",
  socialCardWordsKicker: "시그니처 단어",
  socialCardWordsTitle: "오직 그들만 쓰는 단어",
  socialCardShowAll: "모두 보기 ({count})",
  socialCardMore: "외 {count}명",
  lookingFor: "찾는 것:",
  pdfDownload: "PDF 다운로드",
  loadingMedia:
    "<span>이미지</span>, <span>동영상</span>, <span>문서</span>를 불러오는 중이에요",
  downloadFreePreviewPDF: "<b>무료 미리 보기</b> PDF 다운로드",
  downloadFullChatPDF: "<b>전체 채팅</b> PDF 다운로드",
  downloadExcerptPDF: "<b>발췌본</b> PDF 다운로드",
  popupTitle: "전체 PDF 잠금 해제",
  popupSubtitle: "모든 채팅을 위해 구독하거나, 이 채팅만 한 번 결제하세요.",
  popupInfo:
    "Stripe를 통한 안전한 결제예요. 결제가 확인되면 PDF가 바로 다운로드돼요.",
  downloadNow: "지금 다운로드",
  bestValue: "최고의 선택",
  popupFirstMonth: "첫 달",
  popupSubscriptionPerk:
    "모든 채팅에 대한 전체 AI 해석과 AI 코치, 그리고 모든 채팅의 전체 PDF를 이용할 수 있어요.",
  popupSubscriptionTerms: "이후 월 {price}. 언제든 해지할 수 있어요.",
  popupSubscriptionMore: "Pro에 포함된 모든 기능 보기",
  popupOneTimePerk: "이 채팅에만 해당돼요. 계정도 구독도 필요 없어요.",
  closeButton: "닫기",
  pricingTitle: "요금제 선택",
  pricingSubtitle: "필요에 맞는 요금제를 선택하세요.",
  freeTierTitle: "무료",
  freeTierDescription: "제한된 결과와 한 번의 미리 보기 다운로드.",
  chooseFreeTier: "무료로 선택",
  oneTimeTitle: "1회 결제",
  oneTimeDescription: "채팅의 전체 PDF 보고서를 다운로드하세요. 단 {price}.",
  chooseOneTime: "지금 구매",
  subscriptionTitle: "월간 구독",
  subscriptionDescription:
    "모든 채팅에 대한 전체 AI 해석과 코치, 그리고 무제한 전체 PDF를 이용할 수 있어요. 첫 달은 {price}, 이후에는 월 {monthlyPrice}예요.",
  subscriptionPriceFirstMonth: "첫 달 {price}",
  subscriptionPriceAfter: "월 {price}",
  chooseSubscription: "지금 구독하기",
  then: "이후",
  toolsHub: {
    supportTitle: "심각한 상황으로 보여요. 혼자 감당하지 않으셔도 돼요.",
    supportText:
      "본인이나 다른 누군가가 위험에 처해 있다면 지금 바로 현지 응급 번호로 전화하세요. 전문 교육을 받은 사람에게 무료이고 비밀이 보장되는 도움을 받으려면, findahelpline.com에서 여러분의 나라에 맞는 상담 전화를 찾아보세요.",
    headerTools: "도구",
    seoTitle: "WhatsApp 도구 및 유틸리티 모음 – WhatsAnalyze",
    seoDescription:
      "개별적이고 빠른 WhatsApp 채팅 도구를 살펴보세요. 비활동 추적과 메시지 세기부터 응답 지연 시간까지, 브라우저에서 읽고 클라우드 AI는 선택이에요.",
    ogTitle: "WhatsApp 도구 및 유틸리티 모음 – WhatsAnalyze",
    ogDescription:
      "목적에 맞춘 빠른 WhatsApp 도구예요. 누가 마지막으로 메시지를 보냈는지 확인하고, 메시지를 세고, 데이터를 업로드하지 않고 대화의 공백 구간을 살펴보세요.",
    heroEyebrow: "WhatsApp 도구 및 유틸리티",
    heroTitle: "WhatsApp 채팅을 위한 단일 목적 도구",
    heroSubtitle:
      "브라우저에서 채팅을 읽는 빠르고 집중된 도구예요. 대화에 대한 구체적인 질문에 답하세요. 클라우드 AI에게 물을 때만 일부 내용이 전송돼요.",
    heroCta: "비활동 추적기 열기",
    heroNote: "통계는 브라우저에서 · 클라우드 AI는 선택 · 무료 및 오픈 소스",
    heroCardBadge: "실시간 마이크로 도구",
    heroCardTitle: "누가 마지막으로 메시지를 보냈을까요?",
    heroCardDesc:
      "채팅에서 흐른 침묵 시간을 계산하고, 주고받는 응답 지연 시간을 측정하며, 가장 긴 대화 공백을 찾아보세요.",
    heroCardBtn: "비활동 추적기 사용해 보기 →",
    sectionToolsEyebrow: "제공 중이거나 곧 나올 도구",
    sectionToolsTitle: "측정하고 싶은 것을 고르세요",
    sectionToolsText:
      "모든 도구는 브라우저에서 바로 실행돼요. 회원 가입도, 서버로 업로드되는 데이터도 없어요.",
    toolInactivityTitle: "비활동 및 마지막 메시지 추적기",
    toolInactivityText:
      "마지막으로 메시지를 보낸 사람을 찾고, 흐른 침묵 시간을 계산하고, 응답 지연 시간을 측정하고, 과거 대화의 공백을 짚어 보세요.",
    toolAiTitle: "AI 채팅 분석기",
    toolAiText:
      "AI가 채팅을 설명하게 하세요: 각 사람의 역할, 대화 방식, 주제와 가장 좋았던 순간까지요. 기기에서 또는 클라우드에서 실행할 수 있어요.",
    toolPdfTitle: "WhatsApp 채팅 → PDF",
    toolPdfText:
      "휴대폰에서 보이는 그대로의 채팅: iPhone 또는 Android, 밝은 테마 또는 어두운 테마, 종이 절약 모드까지. 미리 보고, 인쇄하거나 PDF로 다운로드하세요.",
    toolCourtTitle: "법정 및 법적 증거 PDF",
    toolCourtText:
      "정확한 타임스탬프와 발신자 확인을 갖춘, 법정에서 인정받을 수 있고 위변조를 막는 PDF 기록으로 WhatsApp 채팅을 정리하세요.",
    toolRelationshipTitle: "비자용 관계 증명",
    toolRelationshipText:
      "이민 신청을 위해 검증된 채팅 타임라인, 메시지 빈도 차트, 지속적인 소통 기록을 만들어 보세요.",
    toolCounterTitle: "메시지 및 줄 수 세기",
    toolCounterText:
      "원본 줄 수, 사람별 메시지 분포, 1:1 및 그룹 채팅에서의 발언 비율을 세어 보세요.",
    toolVocabularyTitle: "단어 및 어휘 세기",
    toolVocabularyText:
      "전체 단어 수, 평균 문장 길이, 대화 전반의 어휘 풍부도를 알아보세요.",
    toolHeatmapTitle: "채팅 피크 시간 및 히트맵",
    toolHeatmapText:
      "24시간 동안 대화가 언제 가장 활발한지 분석하세요. 낮과 밤의 대화 패턴을 비교해 보세요.",
    toolViewerTitle: "채팅 뷰어 및 검색",
    toolViewerText:
      "내보낸 채팅을 열어 앱에서처럼 읽어 보세요. 검색하고, 사람이나 날짜로 필터링하고, 원하는 날짜로 이동할 수 있어요.",
    previousTool: "이전 도구 ({group})",
    nextTool: "다음 도구 ({group})",
    openTool: "도구 열기",
    comingSoon: "곧 출시",
    sectionPillarsEyebrow: "설계부터 개인정보 보호",
    sectionPillarsTitle: "로컬 전용 채팅 도구가 중요한 이유",
    sectionPillarsText:
      "개인적인 대화는 민감해요. 그래서 클라우드 AI에게 묻거나 공유하지 않는 한 채팅은 내 기기에 남아요.",
    pillar1Title: "100% 브라우저 내 개인정보 보호",
    pillar1Text:
      "통계와 PDF는 기기의 메모리에서 로컬로 만들어져요. 클라우드 AI에게 물을 때만 채팅의 일부가 전송돼요.",
    pillar2Title: "설치 없이 바로 결과 확인",
    pillar2Text:
      "계정 등록도, 앱 설치도 필요 없어요. WhatsApp 내보내기 파일을 끌어다 놓기만 하면 몇 밀리초 만에 지표를 볼 수 있어요.",
    pillar3Title: "오픈 소스이며 검증 가능",
    pillar3Text:
      "GitHub에 투명하고 독립적으로 검증할 수 있는 코드가 공개되어 있어요. 여러분의 개인 대화는 완전히 여러분의 통제 아래에 머물러요.",
    sectionStepsEyebrow: "작동 방식",
    sectionStepsTitle: "채팅 내보내기에서 인사이트까지 몇 초면 충분해요",
    step1Title: "WhatsApp 채팅 내보내기",
    step1Text:
      "iPhone 또는 Android 휴대폰의 WhatsApp에서 1:1 채팅이나 그룹 채팅을 미디어 없이 내보내세요.",
    step2Title: "마이크로 도구 선택",
    step2Text:
      "알고 싶은 특정 질문을 고르세요. 비활동, 메시지 수, 응답 지연 시간 중에서요.",
    step3Title: "즉시 받는 비공개 답변",
    step3Text:
      "지표를 바로 확인하거나, 심층 분석을 위해 전체 분석기로 넘어가세요.",
    guideLink: "자세한 WhatsApp 내보내기 가이드",
    ctaTitle: "한 대시보드에서 전체 그림을 보고 싶으신가요?",
    ctaButton: "전체 WhatsApp 분석기 실행",
    ctaNote:
      "모든 차트, 워드 클라우드, Wrapped 이야기를 분석하고 아름다운 PDF 책자로 내보내세요.",
    disclaimer:
      "WhatsAnalyze는 독립적인 오픈 소스 프로젝트이며, WhatsApp 또는 Meta와 제휴하거나 그들의 승인이나 후원을 받지 않았어요.",
    analyticsGroupTitle: "채팅 분석 및 지표",
    analyticsGroupDesc:
      "대화 역학, 메시지 수, 어휘, 활동 시간을 측정하는 빠르고 집중된 브라우저 도구예요.",
    courtGroupTitle: "PDF 내보내기 및 법적 증거",
    courtGroupDesc:
      "법적 절차와 이민 신청을 위해 형식을 갖춘, 법정에서 인정될 수 있는 PDF 기록과 검증된 관계 타임라인이에요.",
    situationsGroupTitle: "무슨 일이 일어나고 있는지 이해하기",
    toolSameFightText:
      "말다툼에서 자꾸 되풀이되는 것이 무엇인지 확인하고, 다르게 대화하는 방법을 떠올려 보세요.",
    toolTextingFirstText:
      "누가 대화를 먼저 시작하는지, 그리고 각자 얼마나 빨리 답하는지 알아보세요.",
    toolLosingInterestText:
      "답장 시간, 가장 긴 침묵, 그리고 현재 상황을 차분하게 정리해 보여 드려요.",
    toolWhatToReplyText:
      "초안을 더 차분하고 명확하면서도 여전히 나다운 답장으로 바꿔 보세요.",
    toolNewYearText:
      "채팅이 실제로 보여주는 것에서 나온, 각자와 두 사람 함께의 다짐 목록.",
  },
  homeLanding: {
    heroTitle: "{messenger} 분석하기",
    heroMessenger: "{messenger} 채팅",
    worksWith: "지원하는 서비스:",
    howToExport: "{messenger} 채팅을 내보내는 방법",
    wrappedButton: "나의 이야기 보기",
    wrappedNav: "Wrapped — 이야기로 보는 채팅",
    heroEyebrow: "WhatsApp 채팅 분석기",
    heroSubtitle:
      "누가 가장 많이, 언제, 무엇에 대해 쓰는지 확인하세요. 채팅은 브라우저에서 읽히고, 클라우드 AI에게 묻거나 공유하지 않는 한 내 기기에 남아요.",
    resultsEyebrow: "내 채팅",
    resultsTitle: "나의 분석",
    sampleResultsTitle: "채팅 분석 샘플",
    sampleOwnChat: "내 채팅으로 해 보기",
    previewEyebrow: "받을 수 있는 것",
    previewTitle: "여러분의 이야기를 들려주는 차트",
    previewFree: "무료, 내 기기에서 100% 비공개.",
    previewText:
      "시간당 메시지 수, 발언 비율, 워드 클라우드, 재미있는 사실 등을 보여 드려요.",
    statsHowTitle: "채팅을 업로드하지 않고 보는 채팅 통계",
    statsHowText:
      "브라우저가 파일을 읽고 모든 것을 계산해요. 채팅은 내 기기에 그대로 남아요.",
    statsHow1Title: "기기에서 계산",
    statsHow1Text:
      "채팅은 브라우저에서 바로 열리고 계산돼요. 통계를 위해 서버나 AI가 채팅을 읽지 않아요.",
    statsHow2Title: "모든 차트 무료",
    statsHow2Text:
      "누가 가장 많이 쓰는지, 언제 쓰는지, 자주 쓰는 단어와 이모지, 재미있는 사실 등을 볼 수 있어요. 계정은 필요 없어요.",
    statsHow3Title: "어떤 채팅이든",
    statsHow3Text:
      "커플, 친한 친구, 가족, 그룹 채팅까지. WhatsApp, Instagram, Telegram 등 여러 메신저를 지원해요.",
    wrappedEyebrow: "올해의 새 기능",
    pdfEyebrow: "PDF 내보내기",
    pdfText:
      "대화 전체를 깔끔하고 인쇄 가능한 문서로 바꾸세요. 앞부분에는 통계를, 뒷부분에는 그 근거가 되는 모든 메시지를 담아요.",
    pressTitle: "언론과 독자들이 신뢰하는 서비스",
    faqEyebrow: "알아두면 좋은 내용",
    aboutEyebrow: "우리는 누구인가요",
    ctaTitle: "나의 채팅을 보고 싶으신가요?",
    // The feature row along the foot of the home page's first screen
    // (components/landing/HomeFeatures.vue)
    features: {
      label: "이런 걸 받아요",
      pdfTitle: "채팅을 PDF로",
      pdfText: "모든 메시지를 인쇄하고 간직할 수 있게.",
      aiEyebrow: "AI 선물 아이디어",
      aiQuestion: "대화 상대에게 가장 좋은 선물은 뭘까요?",
      aiCta: "AI에게 물어보기",
      chartsTitle: "차트와 통계",
      chartsText: "누가 가장 많이, 언제, 무엇에 대해 쓰는지.",
      newYearEyebrow: "AI 새해 점검",
      newYearQuestion: "두 사람의 관계를 위한 새해 다짐을 만들어 보세요",
      newYearCta: "AI에게 물어보기",
    },
  },
  metaJsonRequired:
    "Facebook, Messenger 또는 Instagram에서 내보내기를 요청할 때 JSON을 선택한 다음, JSON 파일 또는 ZIP을 여세요.",
  telegramJsonRequired:
    "Telegram Desktop에서 기계 판독 가능 JSON(Machine-readable JSON)을 선택하고 result.json 또는 압축된 내보내기 폴더를 업로드하세요.",
  // components/ChatUploadBox.vue: something else than a chat was picked.
  wrongFile: {
    photo: "채팅 파일이 아니라 사진이나 스크린샷이에요.",
    video: "채팅 파일이 아니라 동영상이에요.",
    audio: "채팅 파일이 아니라 오디오 파일이에요.",
    pdf: "채팅 파일이 아니라 PDF예요.",
    metaHtml: "이 파일은 HTML 형식이에요. JSON 형식이 필요해요.",
    metaHtmlNext:
      "다시 요청해 주세요: 내 정보 내보내기 → 내보내기 만들기 → 기기로 내보내기. 시작하기 전에 형식을 HTML이 아닌 JSON으로 설정하세요.",
    brokenZip: "이 ZIP 파일을 열 수 없어요. 파일이 완전하지 않을 수 있어요.",
    brokenZipNext:
      "채팅을 다시 내보내고, 파일이 끝까지 저장된 뒤 여기에서 선택하세요.",
    noChatZip: "이 ZIP 파일에는 채팅이 없어요.",
    nextWhatsapp:
      "WhatsApp에서 채팅을 열고 채팅 내보내기를 선택해 파일을 저장한 뒤 여기에서 선택하세요.",
    next: "{messenger}에서 채팅을 내보내 파일을 저장한 뒤 여기에서 선택하세요.",
    showSteps: "내보내는 방법 보기",
    pickAnother: "다른 파일 선택",
  },
  toolDropzone: {
    localEngine: "로컬 클라이언트 엔진",
    zeroCloud: "클라우드 전송 제로",
    private: "100% 비공개",
    aiCloud: "클라우드 AI: 익명화된 데이터만",
    aiTraining: "학습에 사용하지 않음",
    dropTitle: "WhatsApp 채팅 내보내기 파일을 여기에 끌어다 놓으세요",
    dropSubtitle:
      "WhatsApp, Signal, Telegram, Facebook Messenger, Instagram, LINE, KakaoTalk 내보내기 파일",
    selectFile: "채팅 파일 선택",
    trySample: "샘플 채팅으로 해 보기",
    sampleFailed:
      "샘플 채팅을 불러올 수 없었어요. 연결을 확인하고 다시 시도하세요.",
    analyzingTitle: "대화 공백 분석 중...",
    analyzingSubtitle:
      "타임스탬프, 응답 지연 시간, 참가자의 비활동을 계산하는 중",
    switchFile: "파일 바꾸기",
    messagesAnalyzedIn: "메시지 {count}개 • {time}ms에 분석됨",
    messagesRestored: "메시지 {count}개 • 새로 업로드할 필요 없음",
    dismiss: "닫기",
    exportHelp: {
      open: "채팅 파일은 어떻게 받나요?",
      title: "{messenger} 채팅 파일 받기",
      intro:
        "1분 정도 걸려요. 휴대폰에서 단계를 따라 한 뒤 이 페이지로 돌아오세요.",
      remember:
        "파일을 저장할 때 폴더를 기억해 두세요. 예: 나의 iPhone 또는 다운로드. 잠시 후 거기서 파일을 고르게 됩니다.",
      cantFind: "파일을 못 찾겠나요?",
      tipIphone:
        "iPhone: 채팅 파일 선택을 누른 뒤 둘러보기에서 저장한 폴더를 여세요. iCloud Drive에 있는 파일은 누르면 내려받아집니다.",
      tipUnzipped:
        "휴대폰이 압축을 풀었다면 폴더를 열고 안에 있는 .txt 파일을 고르세요.",
      tipAndroid:
        "Android: 다운로드 폴더를 확인하세요. 또는 이 사이트를 홈 화면에 추가하면 내보낸 파일을 WhatsAnalyze로 바로 공유할 수 있어요.",
      tipComputer:
        "컴퓨터에서: 휴대폰에서 내보낸 뒤 파일을 자신에게 보내고(이메일, AirDrop, 클라우드) 저장한 다음 상자에 끌어다 놓으세요.",
      afterError: "어떤 파일을 골라야 할지 모르겠나요? 내보내는 방법 보기",
      close: "닫기",
      introOther: "앱에서 단계를 따라 한 뒤 이 페이지로 돌아오세요.",
      platforms: {
        iphone: "iPhone",
        android: "Android",
        phone: "휴대폰에서",
        computer: "컴퓨터에서",
      },
      jsonFormat:
        "형식을 HTML이 아닌 JSON으로 설정하세요. HTML 파일은 열 수 없고, 다시 요청하면 며칠이 걸릴 수 있어요.",
      guides: {
        signal: {
          iphone: [
            "Signal을 열고 왼쪽 위의 프로필 사진을 탭한 뒤 설정을 탭하세요.",
            "채팅 → 채팅 내보내기를 탭하고 Face ID, Touch ID 또는 암호로 확인하세요.",
            "미디어 없이 내보내기를 고르세요. 사진과 음성 메시지도 남기려면 미디어 포함 내보내기를 고르세요.",
            "폴더 선택을 탭하고 파일 앱에서 내 iPhone을 고른 뒤 확인하세요.",
            "채팅 내보내기 완료가 표시되면 이 페이지로 돌아와 채팅 파일 선택을 탭하고 signal-export 폴더를 여세요.",
            "main.jsonl을 고른 뒤 원하는 채팅을 고르세요. 내보낸 파일에는 모든 채팅이 들어 있지만, 분석하는 건 고른 채팅뿐이에요.",
          ],
          android: [
            "Signal을 열고 프로필 사진을 탭한 뒤 설정을 탭하세요.",
            "채팅 → 채팅 기록 내보내기를 탭하고 지문, 얼굴 또는 화면 잠금으로 해제하세요.",
            "미디어 없이 내보내기를 고르세요. 사진과 음성 메시지도 남기려면 미디어 포함 내보내기를 고르세요.",
            "폴더 선택을 탭하고 다운로드를 고른 뒤 Signal이 사용하도록 허용하세요.",
            "채팅 내보내기 완료가 나타나면 이 페이지로 돌아와 채팅 파일 선택을 탭하고 다운로드의 signal-export 폴더를 여세요.",
            "main.jsonl을 고른 뒤 원하는 채팅을 고르세요. 채팅 기록 내보내기가 없다면 Play 스토어에서 Signal을 업데이트하세요.",
          ],
        },
        telegram: {
          computer: [
            "Telegram은 컴퓨터의 Telegram Desktop (desktop.telegram.org)에서만 채팅을 내보낼 수 있어요. 설치하고 로그인하세요.",
            "채팅을 열고 ⋮ → 채팅 내보내기를 고르세요.",
            "형식에서 기계가 읽을 수 있는 JSON을 고르세요. 원하면 미디어에서 음성 메시지나 사진을 추가하세요.",
            "내보내기를 클릭하고 끝날 때까지 기다리세요.",
            "이 페이지로 돌아와 result.json을 고르세요. 미디어도 쓰려면 내보낸 폴더 전체를 ZIP으로 압축해 고르세요.",
          ],
        },
        facebook: {
          any: [
            "Facebook 설정에서 계정 센터를 열거나, 브라우저에서 accountscenter.facebook.com을 여세요.",
            "내 정보 및 권한 → 내 정보 내보내기를 고르세요. 일부 계정에는 정보 다운로드로 표시돼요.",
            "내보내기 만들기를 고르고 Facebook 프로필을 선택한 뒤 기기로 내보내기를 선택하세요.",
            "메시지와 날짜 범위를 고르고 형식을 HTML이 아닌 JSON으로 설정하세요. 그다음 내보내기 시작을 누르세요.",
            "Facebook이 파일을 준비하고 준비되면 알려 줘요. 시간이 걸릴 수 있어요. 그다음 ZIP을 내려받으세요.",
            "이 페이지로 돌아와 ZIP을 고르고 대화를 고르세요.",
          ],
        },
        instagram: {
          any: [
            "Instagram에서 프로필을 열고 ☰를 탭한 뒤 계정 센터를 열거나, 브라우저에서 accountscenter.instagram.com을 여세요.",
            "내 정보 및 권한 → 내 정보 내보내기를 고르세요. 일부 계정에는 정보 다운로드로 표시돼요.",
            "내보내기 만들기를 고르고 Instagram 프로필을 선택한 뒤 기기로 내보내기를 선택하세요.",
            "메시지와 날짜 범위를 고르고 형식을 HTML이 아닌 JSON으로 설정하세요. 그다음 내보내기 시작을 누르세요.",
            "Instagram이 파일을 준비하고 준비되면 알려 줘요. 시간이 걸릴 수 있어요. 그다음 ZIP을 내려받으세요.",
            "이 페이지로 돌아와 ZIP을 고르고 대화를 고르세요.",
          ],
        },
        line: {
          phone: [
            "LINE에서 대화를 열고 위쪽 모서리의 ≡를 탭하세요.",
            "설정 → 채팅 기록 내보내기를 탭하세요. 일부 버전에서는 기타 설정 → 채팅 기록 내보내기로 표시돼요.",
            ".txt 파일을 휴대폰에 저장하거나 자신에게 보내세요.",
            "이 페이지로 돌아와 채팅 파일 선택을 탭하고 .txt 파일을 고르세요.",
          ],
        },
        kakaotalk: {
          phone: [
            "KakaoTalk에서 채팅방을 열고 ≡, 그다음 ⚙ 설정 아이콘을 탭하세요.",
            "대화 내보내기를 탭하세요. 텍스트만 보내기는 .txt 파일을, 모든 메시지 저장은 사진과 동영상이 담긴 ZIP을 만들어요.",
            "파일을 휴대폰에 저장하거나 자신에게 보내세요.",
            "이 페이지로 돌아와 채팅 파일 선택을 탭하고 .txt 파일이나 ZIP을 고르세요.",
          ],
          computer: [
            "Windows용 KakaoTalk은 채팅방을 .txt 파일로, Mac용 KakaoTalk은 .csv 파일로 내보내요.",
            "앱에서 채팅방을 내보낸 뒤 파일을 여기 상자에 끌어다 놓으세요.",
          ],
        },
      },
    },
  },
  chatChooser: {
    title: "어느 채팅인가요?",
    intro:
      "이 내보내기에는 여러 채팅이 있어요. 열 채팅을 선택하세요. 파일은 이 기기에 남아 있어요.",
    messages: "메시지 {count}개",
  },
  uploadFlow: {
    cloudPrivateLine: "클라우드 AI · 익명 처리",
    skip: "업로드로 건너뛰기",
    reportTitle: "{messenger} 채팅 통계 보기",
    direct: "클릭해서 바로 업로드",
    showSample: "먼저 샘플 보기",
    optionalAiPrivateLine: "기기 안에서 비공개 · 클라우드 AI는 선택",
    privateLine: "100% 비공개 – 아무것도 업로드되지 않아요",
    aiPrivateLine: "내 기기의 무료 AI · 클라우드 AI는 선택",
    tryNow: "지금 채팅 분석하기",
    titles: {
      viewer: "{messenger} 채팅 열어서 읽기",
      beforeSwitch: "옮기기 전에 {messenger} 채팅을 PDF로 저장하세요",
      voice: "{messenger} 음성 메시지를 텍스트로",
      ai: "{messenger} 채팅 AI 리포트 받기",
      pdf: "{messenger} 채팅을 PDF로 만들기",
      court: "{messenger} 채팅을 증거용 PDF로 받기",
      words: "{messenger} 채팅의 단어 세기",
      messages: "{messenger} 채팅 메시지 세기",
      heatmap: "{messenger}에서 대화가 많은 시간대 보기",
      inactivity: "{messenger} 공백 기간 리포트 받기",
      textingFirst: "{messenger} 채팅에서 누가 먼저 연락하는지 보기",
      losingInterest: "{messenger} 답장 시간 비교하기",
      whatToReply: "{messenger} 메시지에 보낼 답장 쓰기",
      sameFight: "{messenger} 다툼의 패턴 찾기",
      brandon: "{messenger}에서 서로의 말투 비교하기",
      wrapped: "나의 {messenger} Wrapped 받기",
      newYear: "{messenger} 대화에서 새해 다짐 찾기",
    },
    ctas: {
      viewer: "내 채팅 열기",
      beforeSwitch: "채팅을 PDF로 저장",
      voice: "내 음성 메시지 변환하기",
      ai: "AI로 채팅 분석하기",
      pdf: "PDF 만들기",
      court: "증거용 PDF 만들기",
      wrapped: "Wrapped 만들기",
    },
    ctaAnother: "다른 채팅 사용하기",
    sample: "샘플 채팅 보기",
    sampleWrapped: "샘플 Wrapped 보기",
    progress: "{step} / {total}",
    back: "뒤로",
    close: "닫기",
    appTitle: "어떤 앱의 채팅인가요?",
    appText: "파일을 받는 방법을 알려드릴게요.",
    stepsTitle: "{messenger} 채팅 파일 받기",
    haveFile: "파일이 있어요",
    pickTitle: "채팅 파일 선택",
    pickText: "방금 저장한 파일이에요.",
    stepsAgain: "단계 다시 보기",
    privacy:
      "브라우저에서 읽어요. 클라우드 AI에게 묻거나 공유하지 않는 한 채팅은 내 기기에 남아요.",
    reading: "메시지 {count}개 읽는 중…",
    read: "메시지 {count}개를 읽었어요",
  },
  whoAreYou: {
    title: "어느 쪽이 당신인가요?",
    text: "내 메시지를 내 것으로 보여줘요: 채팅, PDF, AI, Wrapped에서. 이 기기에만 저장돼요.",
    textReply: "답장을 내 입장에서 쓰기 위해서예요. 이 기기에만 저장돼요.",
    skip: "건너뛰기",
  },
  // The hub (pages/chats.vue): every saved chat and what was done with it
  hub: {
    resultsMissing:
      "이 채팅은 이 기기에 저장되어 있지 않아요. 결과를 보려면 다시 업로드해 주세요.",
    seoTitle: "나의 채팅",
    lead: "이 기기에 저장된 채팅 {n}개",
    leftOff: "지난번에 하던 곳",
    continue: "계속하기",
    messages: "메시지 {count}개",
    chipReadings: "분석 {n}개",
    chipQuestions: "질문 {n}개",
    chipPictures: "이미지 {n}개",
    chipPdfs: "PDF {n}개",
    addTitle: "채팅 추가",
    addText:
      "채팅 내보내기 파일을 놓아 주세요. 다른 업로드와 마찬가지로 이 기기에 저장돼요.",
    storage: "저장 공간 및 개인정보",
    empty:
      "아직 이 기기에 저장된 채팅이 없어요. 하나 업로드하면 여기에 표시돼요.",
    youAre: "{name} 님으로 설정됨",
    askTitle: "채팅에 물어보기",
    askText: "질문하면 이 채팅의 AI 분석이 열려요.",
    askLabel: "질문",
    askPlaceholder: "우리는 언제…",
    askButton: "질문하기",
    tileReading: "AI 분석",
    tileReadingLatest: "최근 분석: {date}",
    tileReadingNone: "AI에게 이 채팅을 읽게 하기",
    tileStats: "숫자",
    tileStatsText: "차트와 통계",
    tilePdf: "PDF",
    tilePdfText: "채팅을 문서로",
    tileWrapped: "Wrapped",
    tileWrappedText: "한 해를 스토리로",
    everything: "지금까지의 모든 것",
    everythingText: "무엇이든 다시 열 수 있어요.",
    undated: "날짜 기록 없음",
    itemFirstUpload: "첫 업로드",
    itemUpload: "새 내보내기",
    itemUploadTitle: "메시지 {count}개, {range}",
    itemReading: "분석",
    itemCoach: "질문",
    itemCoachMore: "이 대화에 질문 {n}개 더 있음",
    itemPicture: "공유용 이미지",
    itemPictureTitle: "분석 결과 이미지",
    itemWrapped: "Wrapped",
    itemWrappedTitle: "Wrapped {year} 만듦",
    itemPdf: "PDF",
    itemCourt: "법원 제출용 문서",
    itemVisa: "비자용 문서",
    itemPdfPreview: "무료 미리보기, {range}",
    itemPdfFull: "전체 PDF, {range}",
    itemVoice: "음성 메시지",
    itemVoiceTitle: "텍스트로 옮김",
    itemReplyTitle: "채팅 전체를 바탕으로 한 답장 도움",
    known: "지금까지 알게 된 것",
    knownText:
      "이 채팅의 모든 클라우드 답변과 분석에 채팅처럼 익명화되어 사용돼요. 고치거나 지울 수 있어요.",
    knownEmpty:
      "아직 없어요. AI 분석이 이 채팅에서 찾아낸 내용이 여기에 표시돼요.",
    knownManage: "관리",
    knownDone: "완료",
    knownFromReading: "{date} 분석에서",
    knownByYou: "직접 추가함",
    knownRemove: "삭제",
    knownEdit: "이 내용 고치기",
  },
  chatUpdate: {
    title: "{name} 님과의 채팅이네요",
    text: "{date} 이후 새 메시지 {count}개. | {date} 이후 새 메시지 {count}개.",
    kept: "분석, 대화, 이미지는 그대로 남아요.",
    renamed:
      "“{name}”은(는) 저장된 채팅의 “{saved}”와(과) 같은 사람이며, 그 이름을 유지해요.",
    update: "{name} 업데이트",
    separate: "별도의 채팅으로 저장",
  },
  library: {
    toResults: "전체 결과",
    saved: "이 기기에 저장됨",
    dontKeep: "저장하지 않기",
    notKept: "이 기기에 저장되지 않음",
    keep: "저장하기",
    notKeptUnavailable:
      "이 브라우저에서는 저장할 수 없어요(예: 비공개 창). 이 탭을 닫을 때까지 채팅은 열려 있어요.",
    notKeptFull:
      "이 기기의 저장 공간이 가득 찼어요. 이 탭을 닫을 때까지 채팅은 열려 있어요.",
    panelOpen: "이 기기에 저장된 항목",
    yourChats: "나의 채팅",
    open: "열기",
    more: "추가 옵션",
    continueIn: "{tool}에서 계속하기",
    forget: "삭제",
    forgetConfirm: "이 기기에서 “{name}” 삭제할까요?",
    cancel: "취소",
    showAll: "모두 보기 ({count})",
    peopleMore: "{names} 외 {count}명",
    openedAgo: "{time}에 열림",
    useSaved: "저장된 채팅 사용하기",
    useAnother: "다른 저장된 채팅 사용하기",
    runOnChat: "{name}님과의 채팅에 이 기능 실행하기",
    runOnGroup: "{name}에서 이 기능 실행하기",
    offerNote: "이 기기에 저장됨 · 새로 업로드하지 않음",
    panelTitle: "이 기기에 저장됨",
    panelIntro:
      "채팅은 이 브라우저에 보관되어, 다시 업로드하지 않고도 언제든 돌아올 수 있어요. 클라우드 AI에게 묻거나 공유하지 않는 한 채팅은 기기 밖으로 나가지 않으며 저희 서버에 저장되지도 않아요.",
    panelShared:
      "이 브라우저를 쓰는 누구나 채팅을 열 수 있어요. 공용 기기라면 다 쓴 뒤에 삭제하세요.",
    forgetThis: "이 채팅 삭제",
    storageTitle: "저장 공간",
    storageChats: "저장된 채팅이 {size}를 차지해요.",
    storageSite:
      "이 사이트가 여기에 보관하는 모든 데이터: 사용 가능한 {quota} 중 {used}.",
    persisted: "이 브라우저는 채팅을 안정적으로 보관해요.",
    notPersisted:
      "저장 공간이 부족하거나 몇 주 동안 방문하지 않으면 이 브라우저가 채팅을 삭제할 수 있어요.",
    persistButton: "브라우저에 보관 요청하기",
    persistDenied:
      "브라우저가 이를 허용하지 않았어요. 백업 파일이 언제나 안전한 사본이에요.",
    iosHint:
      "iPhone과 iPad에서는 Safari가 몇 주 동안 방문하지 않으면 사이트 데이터를 삭제해요. 채팅을 지키려면 WhatsAnalyze를 홈 화면에 추가하세요: 공유를 누른 다음 “홈 화면에 추가”를 선택하세요.",
    backupTitle: "백업",
    backupText:
      "저장된 모든 채팅을 파일 하나로 다운로드하세요. 복원하려면 이 패널이나 아무 업로드 상자에 파일을 끌어다 놓으세요.",
    backupDownload: "백업 다운로드",
    backupRestore: "백업 복원하기",
    backupDownloaded: "백업에 포함된 채팅: {count}개",
    backupRestored: "백업에서 복원된 채팅: {count}개",
    backupInvalid: "WhatsAnalyze 백업 파일이 아니에요.",
    forgetTitle: "삭제",
    autoForget: "90일 동안 열지 않은 채팅 삭제",
    autoForgetText:
      "다시 방문할 때마다 확인해요. 사이트가 닫혀 있는 동안에는 브라우저가 아무것도 삭제할 수 없어요.",
    forgetAll: "모두 삭제",
    forgetAllConfirm:
      "이 기기의 저장된 채팅, 분석 결과, 대화를 모두 삭제할까요? 이 작업은 되돌릴 수 없어요.",
    readingsTitle: "이전 분석 결과",
    readingGeneral: "일반 분석",
    ranLocal: "이 기기에서",
    ranCloud: "클라우드",
    ranPreview: "클라우드 미리 보기",
  },
  // The AI examples on the landing pages (components/ai/AiExamples.vue)
  aiExamples: {
    title: "나에게 호감이 있을까요? 채팅에 물어보세요",
    text: "아래는 샘플 채팅이에요.",
    where:
      "AI 분석은 내 기기에서 무료로, 또는 더 강력한 클라우드 AI(Pro)로 할 수 있어요.",
    pick: "질문 고르기",
    asks: "{name}의 질문",
    sample: "샘플 채팅",
    open: "전체 분석 보기",
    openCharts: "모든 차트 보기",
    note: "클라우드 AI의 전체 Pro 분석이에요. Pro가 없어도 답변과 첫 차트가 담긴 무료 미리보기를 받거나, 기기의 AI로 더 간단하지만 전체적인 분석을 볼 수 있어요.",
  },
  // The two views of the results (components/charts/Results.vue)
  resultsTabs: {
    label: "내 결과",
    statistics: "통계",
    ai: "AI 분석",
  },
  askAiCard: {
    sent: "질문을 고르면 채팅이 기기에서 먼저 익명화된 뒤 AI(Anthropic 또는 OpenAI)로 전송돼요.",
    title: "이 채팅에 대해 AI에게 묻기",
    text: "숫자 너머를 살펴보세요. AI가 이 채팅을 읽고 질문에 답하게 하세요. 먼저 기기에서 익명화되며, 새로 업로드되지 않아요.",
  },
  resultsLenses: {
    title: "더 자세히 보기",
    text: "각 메시지가 보내진 시점을 기준으로 답하며, 계산은 기기에서 이루어져요.",
  },
  toolsAi: {
    autoSend: "{n}초 후 AI로 전송",
    autoSendCancel: "취소",
    sendButton: "{name}님께 보내기",
    sendButtonAnyone: "이 분석 결과 보내기",
    sendPreparing: "비공개 링크를 만드는 중이에요…",
    sendPreviewMessage: "{name}님에게 보낼 WhatsApp 메시지",
    sendPreviewPage: "링크를 열면 {name}님이 보게 될 내용",
    sendWhatsApp: "WhatsApp으로 보내기",
    sendBack: "뒤로",
    sendDone:
      "WhatsApp이 열려요. 거기에서 {name}님과의 채팅을 선택해 보내세요.",
    shareTitle: "이 분석을 전해 보세요",
    shareTextPlain: "전체 분석을 비공개 링크로 보내세요.",
    shareButton: "링크 공유",
    shareCopy: "링크 복사",
    shareCopiedCard:
      "링크를 복사했어요. 채팅에 붙여넣으면 카드가 미리보기로 보여요.",
    shareDrawing: "카드를 그리는 중…",
    shareRetry: "다시 시도",
    shareCardRefused: "이 채팅은 그릴 수 없지만 링크는 작동해요.",
    sharePrivacyCard:
      "링크가 있는 사람은 누구나 30일 동안 그림과 한 줄 문구를 볼 수 있어요. 분석 결과 자체는 종단 간 암호화된 상태로 유지돼요.",
    sharePrivacyPlain:
      "링크는 종단간 암호화되어 있어요. 전체 링크를 가진 사람만 열 수 있어요.",
    shareMessage: "AI가 본 우리 채팅:",
    sharePreviewAbout:
      "AI가 우리 채팅을 읽었어요: 누가 어떤 역할인지, 어떻게 대화하는지, 무엇에 대해 이야기하는지. 탭해서 전체 분석 보기.",
    imageKicker: "AI가 본 우리 채팅",
    coverDrawing: "그림을 그리는 중…",
    coverReady: "그림이 완성됐어요",
    coverWhole: "전체 보기",
    coverLocked: "그림은 Pro에 포함돼요",
    coverShare: "공유",
    passOnText:
      "{name}님께 보내면 이 분석을 그대로 보고 자신의 분석도 받을 수 있어요. 또는 링크를 누구와든 공유하세요.",
    passOnTextAnyone:
      "상대에게 보내면 이 분석을 그대로 보고 자신의 분석도 받을 수 있어요. 또는 링크를 누구와든 공유하세요.",
    passOnLink: "링크를 누구와든 공유하세요. 이 분석을 그대로 볼 수 있어요.",
    coverFailed: "그림을 그리지 못했어요.",
    coverNoMore: "오늘의 그림을 모두 그렸어요. 내일 또 만나요.",
    bubbleNow: "지금",
    coverDrawnBy:
      "OpenAI가 분석의 역할, 분위기, 주제, 한 장면으로 그리며, 이름이나 채팅 메시지는 절대 사용하지 않아요.",
    imageAlt: "채팅 일러스트: {vibe}",
    sendFineprint:
      "링크는 암호화되어 있어서 전체 링크를 가진 사람만 열 수 있어요. 채팅 자체가 아니라 이 분석 결과만 담고 있어요.",
    sendMessageBetter:
      "우리 WhatsApp 채팅을 바탕으로 AI에게 우리가 어떻게 하면 더 잘 소통할 수 있을지 물어봤어요. 이것이 AI의 답변이에요: {link}",
    sendMessageNone:
      "AI에게 우리 WhatsApp 채팅을 읽게 해 봤어요. 이것이 AI가 읽은 내용이에요: {link}",
    sentEyebrow: "나와 공유됨",
    sentTitle: "{name}님이 나의 채팅 분석 결과를 공유했어요",
    sentTextBetter:
      "{name}님이 WhatsApp 채팅을 바탕으로, 두 사람이 어떻게 하면 더 잘 소통할 수 있을지 AI에게 물어봤어요. 이것은 {name}님이 받은 분석 결과를 그대로 옮긴 것이에요.",
    sentTextNone:
      "{name}님이 두 사람 사이의 WhatsApp 채팅을 AI에게 읽게 했어요. 이것은 {name}님이 받은 분석 결과를 그대로 옮긴 것이에요.",
    sentNote:
      "이것은 AI가 채팅에서 읽은 내용이며, {name}님이 직접 쓴 글이 아니에요.",
    sentCtaTitle: "이 채팅에 대한 나만의 분석 결과 받기",
    sentCtaText:
      "휴대폰에도 같은 채팅이 있을 거예요. WhatsApp에서 내보내서 AI가 무엇을 읽는지 확인해 보세요. 첫 분석은 무료 미리 보기이며, AI가 보기 전에 채팅은 기기에서 익명화돼요.",
    sentCtaUpload: "내 채팅으로 해 보기",
    sentCtaSample: "먼저 샘플 해 보기",
    cloudAllowance: "오늘 남은 클라우드 분석 {remaining}/{limit}회",
    cloudAllowanceOut:
      "오늘의 클라우드 분석을 모두 사용했어요. 새로운 분석은 내일 가능해요.",
    faq6Q: "클라우드 AI를 사용하기 전에 뭔가 지워야 하나요?",
    faq6A:
      "전송 전에 채팅 참여자의 이름, 전화번호, 이메일, 링크, 은행 계좌 번호(IBAN)는 자동으로 바뀌어요. 메시지 속 다른 이름은 그대로 남아요. 하지만 채팅에 입력된 비밀번호, PIN과 기타 비밀 정보는 안정적으로 인식할 수 없어요. 채팅에 그런 정보가 있다면 온디바이스 AI를 사용하거나, “클라우드 AI가 받게 될 내용 자세히 보기”를 열어 먼저 확인하세요.",
    askTitle: "나만의 질문으로 만들기 (선택 사항)",
    askMeLabel: "나는 누구인가요?",
    askLabel: "무엇을 알고 싶으신가요?",
    ask_into: "상대방이 나에게 호감이 있나요?",
    ask_arguments: "누가 더 설득력 있는 주장을 하나요?",
    ask_worried: "걱정해야 할 것이 있나요?",
    ask_gift: "상대방에게 어떤 선물이 좋을까요?",
    ask_effort: "이 채팅에 누가 더 많이 노력하나요?",
    ask_better: "우리는 어떻게 하면 더 잘 소통할 수 있을까요?",
    askCustom: "나만의 질문하기",
    askCustomPlaceholder: "예: 우리 대화는 왜 항상 흐지부지 끝날까요?",
    askNeedsMe:
      "AI가 누가 묻는지 알 수 있도록 먼저 나는 누구인지 선택해 주세요.",
    askAboutBoth:
      "두 사람의 이름을 넣어 작성되며, 나중에 {name}님에게 보낼 수 있어요.",
    askBackgroundLabel: "AI가 알아야 할 것이 있나요?",
    askBackgroundPlaceholder: "예: 7월에 헤어졌지만 지금도 매일 대화해요.",
    askBackgroundNote:
      "채팅에 나타나지 않는 내용을 적어 주세요. 예를 들어 두 사람이 서로에게 어떤 사이인지나 채팅 밖에서 일어난 일이요. 채팅 참여자의 이름, 번호와 링크는 채팅에서처럼 제거돼요.",
    progressKeepOpen:
      "이 페이지를 열어 두세요. 다른 앱으로 전환하면 AI가 일시 중지돼요.",
    reportCoverage:
      "메시지 {total}개, {from} – {to} · AI가 그중 {read}개를 읽었어요",
    reportCoverageParts:
      "메시지 {total}개, {from} – {to} · AI가 {parts}개 부분으로 나누어 그중 {read}개를 읽었어요",
    progressRead: "채팅을 읽는 중: {total}개 중 {part}번째 부분",
    progressWrite: "보고서를 작성하는 중이에요…",
    localCrashed:
      "지난번에는 이 기기에서 온디바이스 AI를 실행하다가 메모리가 부족해 페이지가 다시 로드되었어요. 다른 앱과 탭을 닫은 후 다시 시도하거나, 모든 휴대폰에서 작동하는 클라우드 AI를 사용해 보세요.",
    progressDownload:
      "AI 모델을 다운로드하는 중이에요(한 번만 필요): {total}MB 중 {done}MB",
    progressEta: "약 {time} 남음",
    progressEtaPending: "남은 시간을 계산하는 중이에요…",
    progressPrepare:
      "기기에서 AI를 준비하는 중이에요. 더 다운로드할 것은 없어요…",
    stage_download: "다운로드 중",
    stage_prepare: "준비 중",
    stage_read: "읽는 중",
    localDownloaded: "이 기기에 이미 다운로드됨",
    dataTitle: "모바일 데이터로 {gb}GB를 다운로드할까요?",
    dataTextCellular:
      "모바일 데이터를 사용 중인 것 같아요. 온디바이스 AI는 한 번만 약 {gb}GB를 다운로드해야 해요. 데이터 요금제를 초과하거나 추가 요금이 발생할 수 있어요. 가능하다면 먼저 Wi-Fi에 연결하세요.",
    dataTextUnknown:
      "Wi-Fi에 연결되어 있는지 확인할 수 없어요. 온디바이스 AI는 한 번만 약 {gb}GB를 다운로드해야 해요. 모바일 데이터에서는 데이터 요금제를 초과하거나 추가 요금이 발생할 수 있어요.",
    dataContinue: "그래도 다운로드",
    dataCancel: "Wi-Fi 기다리기",
    seoTitle: "AI WhatsApp 채팅 분석기 – AI 채팅 분석, 무료 미리 보기",
    seoDescription:
      "WhatsApp용 AI 채팅 분석: 상대가 나에게 호감이 있나요? 누가 더 노력하나요? 자꾸 나오는 이야기는 무엇인가요? 먼저 기기에서 익명화돼요. 무료 미리 보기, 계정 불필요.",
    ogTitle: "AI WhatsApp 채팅 분석기",
    ogDescription:
      "AI가 WhatsApp 채팅을 읽고 누가 누구인지, 어떻게 대화하는지, 무엇에 대해 이야기하는지 알려 드려요. 기기에서 또는 클라우드에서 비공개로 처리돼요.",
    heroEyebrow: "AI 채팅 분석",
    heroTitle: "AI WhatsApp 채팅 분석기",
    heroSubtitle:
      "서로 어떻게 쓰는지 보고, 채팅의 하이라이트를 다시 만나 보세요.",
    heroNote: "내 기기의 무료 AI · 클라우드 AI는 익명화된 발췌문만 받아요",
    chooseEyebrow: "나의 AI 보고서",
    askedLabel: "내 질문",
    askChange: "질문 바꾸기 또는 배경 추가",
    chooseTitle: "AI에게 채팅을 읽게 하기",
    chooseText:
      "무엇이든 보내기 전에 브라우저가 채팅을 익명화해요. 클라우드 AI는 모든 휴대폰에서 작동하며 가장 깊이 있는 답변을 줘요. 아무것도 기기 밖으로 나가지 않기를 원하시나요? 아래의 비공개 모드를 사용하세요.",
    privateTitle: "비공개 모드",
    privateDownload: "이 기기에서 실행됨, 약 {gb}GB 다운로드",
    privateDownloaded: "이 기기에서 실행됨, 이미 다운로드됨",
    privateUnavailable: "이 기기에서 실행됨, 여기서는 사용할 수 없음",
    privateEnglish:
      "분석 결과는 영어로 나와요. 기기에서 실행되는 작은 모델은 한국어를 지원하지 않아요",
    localTitle: "대신 이 기기에서 실행하기",
    localTag: "최대 개인정보 보호 · 오프라인에서도 작동",
    localPro1: "기기 밖으로 아무것도 나가지 않아요. 익명화된 것도 포함해서요.",
    localPro2: "무료이며 계정이 필요 없어요",
    localPro3: "모델을 다운로드한 후에는 오프라인에서도 작동해요",
    localCon1: "한 번 대용량 다운로드가 필요해요: 약 {gb}GB",
    localCon2:
      "최신 휴대폰이나 컴퓨터가 필요하며, 모든 기기에서 작동하지 않을 수 있어요",
    localCon3:
      "작은 모델이라 인사이트가 단순하고, 긴 채팅은 여러 부분으로 나누어 읽어서 몇 분 걸려요",
    localButton: "이 기기에서 분석하기",
    localUnsupported:
      "브라우저가 온디바이스 AI에 필요한 WebGPU를 지원하지 않아요. 최신 Chrome, Edge 또는 Safari를 사용하거나 클라우드 AI를 이용해 보세요.",
    localUnsupportedDevice:
      "이 기기에서는 지금 온디바이스 AI를 실행할 수 없어요. 클라우드 AI는 모든 휴대폰에서 작동해요.",
    cloudTitle: "익명화된 클라우드 AI",
    cloudTag: "추천 · 최고 품질",
    cloudTagPreview: "추천 · 무료 미리 보기",
    cloudPro1:
      "먼저 기기에서 익명화돼요. 채팅의 모든 사람은 “Person A”, “Person B”…가 되고, 전화번호, 이메일, 링크, IBAN은 전송 전에 제거돼요.",
    cloudPro2: "최첨단 AI 모델: 훨씬 더 깊고 정확한 인사이트",
    cloudPro3: "모든 휴대폰에서 작동하며, 약 30초 만에 준비돼요",
    cloudPro4:
      "한 번에 약 10,000개의 메시지를 읽어요. 대부분의 채팅 전체를 읽을 수 있어요.",
    cloudPro4Preview:
      "무료이며 계정이 필요 없어요: 요약, 질문에 대한 답변, 각 섹션의 첫인상을 볼 수 있어요",
    cloudCon1:
      "익명화된 발췌문이 기기를 떠나요. 저희 AI 제공업체(Anthropic 또는 OpenAI)가 이를 처리해요.",
    cloudCon2: "전체 보고서는 WhatsAnalyze 구독에 포함돼요",
    cloudButton: "내 AI 보고서 받기",
    cloudSubscribe: "전체 보고서를 위해 구독하기",
    cloudPreviewButton: "무료 AI 미리 보기 받기",
    error_preview_used:
      "오늘의 무료 미리 보기를 이미 사용했어요. 전체 보고서를 위해 구독하거나 내일 다시 시도하세요.",
    fallbackLocal:
      "기다릴 필요 없어요. 대신 이 기기에서 실행하세요. 무료이며, 아무것도 기기 밖으로 나가지 않아요.",
    lockedTitle: "Pro로",
    lockedPro1: "채팅 전체에 걸친 전체 리딩",
    lockedPro2: "그 후 모든 질문에 코치",
    lockedPro3: "답장 도움: 뭐라고 답할지",
    lockedPro4: "리딩 공유 이미지",
    lockedPro5: "채팅이 이어지면 나중에 다시 읽기",
    previewPartial:
      "미리보기는 이 채팅의 일부를 읽어요. 전체 리딩은 전부 읽어요.",
    previewPartialLong:
      "미리보기는 이 채팅의 일부를 읽어요. 전체 리딩은 네 배를 읽어요.",
    lockedButton: "전체 보고서 잠금 해제",
    cloudConsent:
      "전송 전에 채팅 참여자의 이름, 전화번호, 이메일, 링크가 바뀌어요. 메시지 속 다른 이름은 그대로 남아요. 저희는 채팅을 저장하지 않으며, 제공업체는 이를 학습에 사용하지 않아요.",
    cloudConsentKnown:
      "이 채팅의 이전 분석에서 찾아낸 내용도 같은 방식으로 익명화되어 함께 전송돼요. “내 채팅”에서 언제든 지울 수 있어요.",
    builtOn: "이전 분석에서 찾아낸 {n}가지를 바탕으로 했어요",
    coachSentKnown: "함께 전송된 이전 분석 내용:",
    previewToggle: "클라우드 AI가 받게 될 내용 자세히 보기",
    previewText:
      "이것은 전송되는 모든 내용이에요. 답변이 도착하면 실제 이름은 기기에서 다시 채워져요.",
    progressLocal: "AI가 기기에서 채팅을 읽는 중이에요…",
    progressCloud: "AI가 채팅을 읽는 중이에요… 약 20초 걸려요.",
    error_local:
      "온디바이스 AI를 실행할 수 없었어요. 다시 시도하거나 클라우드 AI를 사용하세요.",
    error_local_unsupported:
      "이 브라우저에서는 아직 온디바이스 AI를 실행할 수 없어요. 최신 Chrome 또는 Edge를 사용하거나 클라우드 AI를 이용해 보세요.",
    error_local_memory:
      "온디바이스 AI가 메모리를 모두 사용했어요. 다른 탭을 닫고 다시 시도하거나 클라우드 AI를 사용하세요.",
    error_cloud:
      "지금은 클라우드 AI를 이용할 수 없어요. 잠시 후 다시 시도해 주세요.",
    error_not_subscribed:
      "구독을 확인할 수 없었어요. 구독 페이지에서 다시 로그인해 주세요.",
    error_daily_limit:
      "오늘의 클라우드 분석 한도에 도달했어요. 내일 다시 시도해 주세요.",
    error_local_invalid:
      "온디바이스 AI가 이 채팅을 제대로 이해하지 못했어요. 다시 시도하거나, 더 나은 결과를 위해 클라우드 AI를 사용하세요.",
    error_no_messages: "이 채팅에서 분석할 텍스트 메시지를 찾을 수 없었어요.",
    error_local_gpu:
      "그래픽 드라이버 때문에 온디바이스 AI를 시작할 수 없었어요. 브라우저를 다시 시작하면 도움이 되는 경우가 많아요. 아니면 클라우드 AI를 사용하세요.",
    error_local_network:
      "AI 모델을 다운로드하는 중에 연결이 끊어졌어요. 연결을 확인하고 다시 시도하세요. 다운로드는 멈춘 곳에서 이어서 진행돼요. 또는 클라우드 AI를 사용하세요.",
    error_local_storage:
      "이 기기에 AI 모델을 위한 여유 저장 공간이 부족해요. 공간을 확보한 후 다시 시도하거나 클라우드 AI를 사용하세요.",
    error_preview_cap:
      "오늘의 무료 클라우드 미리 보기를 모두 사용했어요. 전체 보고서를 위해 구독하거나 내일 다시 시도하세요.",
    localUnsupportedGpu:
      "그래픽 드라이버 때문에 온디바이스 AI를 시작할 수 없었어요. 브라우저를 다시 시작하면 도움이 될 수 있어요. 클라우드 AI는 바로 사용할 수 있어요.",
    localUnsupportedStorage:
      "온디바이스 AI에는 약 {gb}GB의 여유 저장 공간이 필요한데, 지금 이 기기에는 충분하지 않아요. 공간을 확보하거나 클라우드 AI를 사용하세요.",
    fallbackSends:
      "온디바이스 AI는 채팅 내용을 아무것도 전송하지 않았어요. 이 버튼을 누르면 채팅의 메시지가 기기를 떠나 클라우드 AI(Anthropic 또는 OpenAI)로 전송돼요.",
    localRetry: "이 기기에서 다시 시도하기",
    computerText:
      "비공개로 유지하고 싶으신가요? 노트북이나 컴퓨터에서 시도해 보세요. 그곳에서 WhatsAnalyze를 열고 채팅을 다시 불러와야 해요. 최신 Chrome, Edge 또는 Safari와 약 1.5GB의 여유 공간, 충분한 성능의 그래픽 칩이 필요해서 모든 컴퓨터에서 되지는 않아요.",
    computerLink: "내 컴퓨터로 링크 보내기",
    fallbackPreview: "대신 무료 클라우드 미리 보기 시도하기",
    fallbackCloud: "대신 클라우드에서 분석하기",
    dataUseCloud: "대신 클라우드 AI 사용하기",
    progressRetry:
      "연결이 끊어졌어요. 다운로드를 멈춘 곳에서 다시 이어가는 중이에요…",
    reportCloud: "클라우드 AI가 분석함",
    reportLocal: "기기에서 분석함",
    reportTitle: "AI가 채팅에서 보는 것",
    peopleTitle: "누가 누구인가요",
    dynamicsTitle: "두 사람의 대화 방식",
    topicsTitle: "무엇에 대해 이야기하나요",
    highlightsTitle: "기억에 남는 순간",
    reportDisclaimer:
      "AI는 쓴 내용에서 패턴을 볼 뿐, 오프라인에서 일어난 일은 알 수 없어요. 인용을 눌러 직접 확인해 보세요.",
    whyTitle: "이렇게 보는 이유",
    nextStepsTitle: "이걸로 할 수 있는 것",
    stepTry: "해 보기",
    stepAsk: "코치에게 묻기",
    stepWatch: "지켜보기",
    remindButton: "4주 후에 알려 주기",
    remindDone: "기록했어요. 알림 기능은 곧 나와요.",
    badgeStarts: "누가 먼저 시작하나",
    badgeReply: "보통 답장 시간",
    pace_week: "주당 메시지",
    pace_month: "월별 메시지",
    pace_quarter: "분기별 메시지",
    badgeEarlier: "이전",
    badgeRecent: "최근 3개월",
    lockedQuotes: "메시지 {n}개 인용",
    lockedMoments: "순간 {n}개 더",
    lockedWhy: "이유: {n}가지",
    lockedSteps: "해 볼 것 1 · 코치에게 물을 것 1 · 지켜볼 것 1",
    ratingQuestion: "공감되셨나요?",
    ratingUp: "네, 공감돼요",
    ratingDown: "아니요, 공감 안 돼요",
    ratingThanks: "알려 주셔서 감사해요.",
    ratingReason_generic: "너무 일반적이에요",
    ratingReason_wrong: "틀렸어요",
    ratingReason_nothing_new: "새로운 게 없어요",
    ratingReason_too_short: "너무 짧아요",
    tryCloud: "클라우드 AI와 비교하기",
    // The reading's charts
    storyTitle: "지금까지의 이야기",
    storyTap: "순간을 눌러 보세요",
    moodTitle: "달마다 어떤 분위기였나",
    moodSub: "주고받은 말에서 집계",
    moodLaughs: "웃음",
    moodWarm: "다정한 말",
    moodSorrys: "사과",
    changedTitle: "최근 달라진 점",
    changedSub: "최근 3개월과 그 이전 비교",
    changedSame: "그대로",
    changedReply: "{name}의 평소 답장 시간",
    changedLaughs: "한 달 웃음 수",
    changedStarts: "{name}이(가) 시작한 대화",
    scoreTitle: "두 사람",
    scoreSub: "메시지로 본 궁합",
    scoreLabel: "궁합: 100점 중 {n}점",
    scoreWarmth: "다정함",
    scoreWarmthWhy: "메시지의 {n}%에 다정한 말이나 웃음",
    scoreRepair: "화해",
    scoreRepairWhy:
      "사과 {total}번 중 {n}번은 하루 안에 다정한 말이나 웃음이 이어졌어요",
    scoreBalance: "균형",
    scalesTitle: "메시지 스타일",
    scalesSub: "메시지 쓰는 방식에서",
    scale_direct_from: "직설적으로",
    scale_direct_to: "돌려서",
    scale_reply_from: "빠른 답장",
    scale_reply_to: "느린 답장",
    scale_planner_from: "계획형",
    scale_planner_to: "즉흥형",
    scale_emoji_from: "이모지 가득",
    scale_emoji_to: "글자만",
    balanceTitle: "누가 무엇을 맡고 있나",
    balance_starts: "대화 시작",
    balance_messages: "메시지",
    balance_questions: "질문하기",
    balance_sorry: "사과하기",
    balance_laughs: "웃기",
    balanceNote: "최근 3개월 기준, 검은 표시는 그 이전입니다.",
    balanceWhole: "최근에는 적어서 전체 대화 기준: {rows}.",
    attachment_secure: "안정형",
    attachment_anxious: "불안형",
    attachment_avoidant: "회피형",
    anotherTitle: "다른 대화도 해 보세요",
    anotherText:
      "절친, 가족, 잠들지 않는 단톡방까지, 대화마다 저마다의 이야기가 있어요.",
    anotherButton: "다른 대화 선택",
    coachTitle: "채팅에게 묻기",
    coachText:
      "이 채팅에 대해 무엇이든 물어보고, 각 답변이 어떤 메시지에서 나왔는지 확인하세요. 또는 막 보내려는 메시지를 붙여 넣고 더 차분하고 명확한 버전을 받아보세요.",
    coachSuggestions: "이렇게 물어보세요:",
    coachRead: "대화 {conversations}개에서 메시지 {messages}개를 읽었어요",
    coachSeeSent: "보낸 내용 보기",
    coachSentNote:
      "질문과 이 발췌문은 답변을 위해 OpenAI로 전송되었어요. 기기에서 먼저 채팅 참여자의 이름을 바꿨어요. 다른 이름은 그대로 남고, 별명이나 다르게 쓴 이름은 놓칠 수 있어요.",
    coachSentQuestion: "보낸 질문:",
    coachSentExcerpts: "이 질문을 위해 고른 발췌문:",
    coachSentSample: "모든 질문과 함께 보내는 샘플:",
    coachCite: "{date}, {name}님의 메시지 열기",
    coachChatTitle: "채팅에서",
    coachClose: "닫기",
    coachNudgeTitle: "오늘의 마지막 무료 질문이었어요",
    coachNudgeText:
      "Pro로 계속 질문하세요. 매일 더 많은 질문과 분석을 할 수 있고, 매번 채팅을 더 많이 읽어요.",
    coachNudgeButton: "Pro로 계속 질문하기",
    suggest_none_1: "우리는 주로 무엇에 대해 이야기하나요?",
    suggest_none_2: "우리의 가장 웃긴 순간은 언제였나요?",
    suggest_none_3: "시간이 지나면서 우리 채팅은 어떻게 바뀌었나요?",
    suggest_into_1: "상대는 언제 나에게 가장 관심이 있어 보였나요?",
    suggest_into_2: "요즘 상대의 답장이 달라졌나요?",
    suggest_into_3: "내가 말이 없어지면 상대는 어떻게 하나요?",
    suggest_arguments_1: "우리의 말다툼은 보통 어떻게 시작되나요?",
    suggest_arguments_2: "싸운 뒤에는 어떻게 화해하나요?",
    suggest_arguments_3: "우리의 마지막 말다툼은 무엇에 대한 것이었나요?",
    suggest_worried_1: "지난 몇 주 동안 무엇이 달라졌나요?",
    suggest_worried_2: "함께 이야기해 봐야 할 패턴이 있나요?",
    suggest_worried_3: "상대는 나에게 무엇을 원하는 것 같나요?",
    suggest_gift_1: "상대가 좋아하거나 원한다고 말한 것은 무엇인가요?",
    suggest_gift_2: "상대를 들뜨게 한 장소나 계획은 무엇인가요?",
    suggest_gift_3: "상대를 행복하게 하는 작은 것들은 무엇인가요?",
    suggest_effort_1: "누가 계획을 더 자주 제안하나요?",
    suggest_effort_2: "누가 상대에게 질문을 더 많이 하나요?",
    suggest_effort_3: "언젠가 한쪽이 노력을 줄인 적이 있나요?",
    suggest_better_1: "우리는 어디에서 서로를 오해하나요?",
    suggest_better_2: "대화할 때 우리가 잘하는 것은 무엇인가요?",
    suggest_better_3: "다음에는 무엇을 다르게 말할 수 있을까요?",
    suggest_topic: "우리는 “{topic}”에 대해 무엇이라고 말했나요?",
    coach_ask: "질문하기",
    coach_reply: "답장 도와주기",
    coachPlaceholder_ask: "예: 우리 말다툼은 왜 항상 격해질까요?",
    coachPlaceholder_reply: "보내고 싶은 메시지를 붙여 넣으세요…",
    coach_play: "대화 미리 해보기",
    coachPlaceholder_play:
      "예: 내일 내가 우선순위가 아닌 것 같다고 말하고 싶어요.",
    coachPlayIntro:
      "하려는 말을 적어 주세요. AI가 이 채팅에서 상대가 비슷한 말에 어떻게 반응했는지 보고, 어떤 반응이 나올 수 있는지 알려 드려요. 확실히 알 수는 없어요.",
    coachPlayGateTitle: "대화하기 전에 미리 해보세요",
    coachPlayGateText:
      "하려는 말을 적으면 가장 뛰어난 AI가 이 채팅에서 상대가 보인 반응을 바탕으로 어떻게 반응할 수 있는지, 어떻게 말하면 더 잘 전해질지 알려 드려요. Ultra에 포함됩니다.",
    coachNotePlay: "가장 뛰어난 AI 모델을 사용해요. 하루에 몇 번 쓸 수 있어요.",
    coachNotePlayLeft: "가장 뛰어난 AI 모델을 사용해요. 오늘 남은 횟수: {n}회.",
    error_play_daily_limit:
      "오늘의 대화 미리 해보기를 모두 사용했어요. 내일 다시 쓸 수 있고, 그동안 질문은 계속할 수 있어요.",
    error_play_cap:
      "오늘은 대화 미리 해보기가 모두 소진됐어요. 내일 다시 시도해 주세요.",
    coachSend: "보내기",
    coachThinking: "채팅 내용을 생각하는 중이에요…",
    coachNoteLocal: "기기에서 실행되며 최근 몇 개의 메시지를 기억해요.",
    coachNoteCloud: "각 메시지는 오늘의 클라우드 분석 한 번을 사용해요.",
    coachNoteFree:
      "무료 미리 보기: 하루에 몇 번의 클라우드 답변을 받을 수 있어요. Pro를 이용하면 더 많이 받을 수 있어요.",
    coachNoteFreeLeft:
      "오늘 남은 무료 클라우드 답변 {n}개. Pro를 이용하면 더 많이 받을 수 있어요.",
    sampleButton: "AI 분석 보기",
    sampleNote:
      "샘플 채팅: AI 분석은 미리 만들어 두었으므로 무료이며, 내 채팅을 위한 무료 미리 보기는 그대로 남아 있어요.",
    sampleCustom:
      "나만의 질문에는 나만의 채팅이 필요해요. 샘플에서는 위의 질문 중 하나를 골라 주세요.",
    progressSample: "AI가 샘플 채팅을 읽는 중이에요…",
    sampleReport: "이것은 샘플 채팅의 전체 분석으로, 미리 준비되었어요.",
    sampleOwnChat: "내 채팅으로 해 보기",
    sampleYoursTitle: "이제 여러분 차례예요. 여러분의 채팅은 무엇을 말할까요?",
    sampleYoursText:
      "WhatsApp에서 몇 번만 눌러 채팅을 내보낸 다음 파일을 고르세요. 첫 분석은 무료 미리 보기이며 약 20초 만에 준비돼요. AI가 보기 전에 채팅은 기기에서 익명화돼요.",
    sampleYoursButton: "내 채팅 파일 선택",
    sampleYoursGuide: "아직 내보내지 않으셨나요? 방법은 여기 있어요",
    sampleNoteLocal:
      "샘플 채팅: 비공개 모드의 분석은 해당 모델로 미리 만들어 두었어요. 체험하는 데 다운로드가 필요 없어요.",
    privateSample: "샘플 준비됨, 다운로드 없음",
    sampleReportLocal:
      "이것은 비공개 모드의 모델({model})이 샘플 채팅에 대해 쓴 내용으로, 미리 만들어 두었고 수정하지 않았어요. 내 채팅으로 하면 모델을 한 번 다운로드(약 {gb}GB)한 뒤 기기에서 채팅을 읽어요.",
    compareLocal: "비공개 모드와 비교하기",
    coachSampleIntro: "다음 중 하나를 시도해 보세요:",
    coachSampleDraft: "{name}님의 초안",
    coachNoteSample:
      "샘플 채팅: 이 답변들은 미리 만들어졌어요. 내 채팅으로는 무엇이든 물어볼 수 있어요.",
    error_coach_free_used:
      "오늘의 무료 답변을 모두 사용했어요. 내일 다시 오시거나, Pro를 이용해 하루에 더 많은 답변을 받으세요.",
    error_coach_local_unchanged:
      "이 기기에서는 AI가 이 초안을 다시 쓸 수 없었어요. 전하고 싶은 내용을 조금 더 자세히 적어 보거나, 클라우드 코치를 사용하세요.",
    coachSupportTitle: "심각한 상황으로 보여요. 혼자 감당하지 않으셔도 돼요.",
    coachSupportText:
      "본인이나 다른 누군가가 위험에 처해 있다면 지금 바로 현지 응급 번호로 전화하세요. 전문 교육을 받은 사람에게 무료이고 비밀이 보장되는 도움을 받으려면, findahelpline.com에서 여러분의 나라에 맞는 상담 전화를 찾아보세요.",
    coachWhoAmI: "나는 누구인가요?",
    coachReplyTo: "어떤 메시지에 답장하나요?",
    coachPickHint: "답장할 메시지를 탭하세요.",
    coachYouAre: "나는",
    coachYouArePick: "먼저 메시지를 고르세요",
    coachNotInChat: "이 채팅에 없어요",
    coachYou: "나",
    coachOlder: "이전 메시지 보기",
    coachPartOf: "저는 이 채팅의 일원이에요",
    coachGateHint:
      "이 기능은 직접 참여한 채팅을 위한 것이에요. 내가 누구인지 알려 주면 AI가 내 입장에서 답할 수 있어요.",
    coachSupportTitle_minor:
      "이 상황에는 AI가 아니라 믿을 수 있는 성인의 도움이 필요해요.",
    coachSupportText_minor:
      "18세 미만인 사람이 성인에게서 연애적이거나 성적인 메시지를 받거나, 비밀을 지키라거나 사진을 보내라거나 만나자는 요청을 받는다면, 그것은 결코 그 아이의 잘못이 아니에요. 메시지를 보관하고, 믿을 수 있는 성인에게 알리고, 여러분의 나라에서 아동 상담 전화를 findahelpline.com에서 찾아보세요. 지금 누군가 위험에 처해 있다면 현지 응급 번호로 전화하세요.",
    fullAnalyzer: "모든 통계와 차트 보기 →",
    howEyebrow: "작동 방식",
    howTitle: "채팅을 넘기지 않고 얻는 AI 인사이트",
    howText: "채팅은 브라우저에서 읽혀요. AI는 짧고 익명화된 요약만 보게 돼요.",
    how1Title: "기기에서 익명화",
    how1Text:
      "AI가 채팅을 보기 전에 채팅 참여자의 이름은 “Person A”, “Person B”로 바뀌고, 전화번호, 이메일, 링크는 제거돼요. 실제 이름은 여러분의 화면에서만 복원돼요.",
    how2Title: "AI 선택",
    how2Text:
      "작고 공개된 모델을 브라우저 안에서 완전히 실행하거나, 가장 통찰력 있는 분석을 위해 최고의 클라우드 모델을 사용하세요.",
    how3Title: "모든 채팅을 위해 만들어졌어요",
    how3Text:
      "커플, 절친, 가족 그룹이나 업무 채팅까지, AI가 역할, 역학, 주제와 하이라이트를 여러분의 언어로 설명해요.",
    stepsEyebrow: "단계별 안내",
    stepsTitle: "WhatsApp 채팅을 내보내는 방법",
    step1Title: "채팅 열기",
    step1Text: "WhatsApp에서 채팅 또는 그룹을 열고 상단의 이름을 누르세요.",
    step2Title: "미디어 없이 내보내기",
    step2Text:
      "아래로 스크롤해 “채팅 내보내기”를 누르고 “미디어 제외”를 선택하세요.",
    step3Title: "여기에 업로드하기",
    step3Text:
      "파일을 저장한 다음 위 상자에 끌어다 놓으세요. 브라우저에서 읽어요.",
    guideLink: "iPhone과 Android용 자세한 내보내기 가이드",
    faqTitle: "자주 묻는 질문",
    faq1Q: "무료 AI WhatsApp 채팅 분석기가 있나요?",
    faq1A:
      "네. 클라우드 AI는 계정 없이도 무료 미리 보기를 제공해요. 요약, 질문에 대한 답변, 각 섹션의 첫인상을 볼 수 있어요. 전체 클라우드 보고서는 WhatsAnalyze 구독에 포함돼요. 기기 모드는 완전히 무료이고 계정도 필요 없어요. 작은 AI 모델이 한 번 브라우저에 다운로드된 후 채팅을 기기에서 분석하며, 이를 실행할 수 있는 기기에서 사용할 수 있어요.",
    faq2Q: "AI를 사용하면 내 채팅이 업로드되나요?",
    faq2A:
      "온디바이스 AI를 사용하면 아무것도 업로드되지 않아요. 클라우드 AI를 사용하면 익명화된 발췌문만 전송돼요. 브라우저가 먼저 채팅 참여자의 이름을 자리표시자로 바꾸고 전화번호, 이메일, 링크를 제거하며, 시작하기 전에 무엇이 전송되는지 정확히 확인할 수 있어요. 저희는 이를 저장하지 않으며, AI 제공업체는 이를 학습에 사용하지 않아요.",
    faq3Q: "어떤 AI 모델을 사용하나요?",
    faq3A:
      "기기에서는 WebGPU를 통해 브라우저 안에서 실행되는 작은 공개 모델을 사용해요. 컴퓨터에서는 Qwen 3.5(2B), 휴대폰에서는 Llama 3.2(1B)예요. 클라우드에서는 Anthropic(Claude) 또는 OpenAI(GPT)의 최신 모델 중, 그때 가장 좋은 결과를 내는 모델을 사용해요.",
    faq4Q: "AI가 내 채팅에 대해 무엇을 알려 주나요?",
    faq4A:
      "요약과 전반적인 분위기, 각 사람의 역할과 글쓰기 스타일, 두 사람의 대화 방식(누가 먼저 시작하는지, 균형, 따뜻함), 자주 나오는 주제와 기억에 남는 순간 몇 가지를 알려 줘요.",
    faq5Q: "온디바이스 AI가 내 휴대폰에서 작동하지 않는 이유는 무엇인가요?",
    faq5A:
      "WebGPU와 AI 모델을 위한 약 1GB의 여유 메모리가 필요해요. 최신 iPhone(iOS 26 이상)과 Chrome을 사용하는 대부분의 최신 Android 휴대폰에서 실행할 수 있어요. 오래된 기기는 실행할 수 없으며, 다른 앱을 닫으면 도움이 돼요. 클라우드 AI는 어디서나 작동해요.",
    faq7Q: "ChatGPT로 WhatsApp 채팅을 분석할 수 있나요?",
    faq7A:
      "내보낸 채팅을 ChatGPT나 다른 챗봇에 붙여 넣거나 업로드할 수 있지만, 그러면 실제 이름과 전화번호까지 채팅 그대로 전달돼요. WhatsAnalyze는 바로 이 한 가지 일을 위해 만들어졌어요. 브라우저가 AI가 채팅을 보기 전에 채팅 참여자의 이름, 전화번호, 이메일, 링크를 바꾸고, 클라우드 AI는 한 번에 약 10,000개의 메시지를 읽으며, 답변은 분위기, 각 사람의 역할, 대화 방식, 자꾸 나오는 이야기에 대한 보고서로 나와요. 또는 온디바이스 AI로 모든 것을 기기에 보관할 수도 있어요.",
    faq8Q: "AI 채팅 분석은 어떻게 작동하나요?",
    faq8A:
      "WhatsApp에서 채팅을 내보내고(“미디어 제외”로 충분해요) .zip 또는 .txt 파일을 여기에 끌어다 놓으세요. 브라우저가 파일을 읽고 익명화해요. 상대가 나에게 관심이 있는지, 누가 더 노력하는지 같은 질문을 고르고, AI를 어디에서 실행할지 선택하세요. 클라우드에서 익명화해서 실행하거나(약 30초 소요), 내 기기에서 실행할 수 있어요. 그러면 AI가 채팅을 읽고, 요약, 분위기, 각 사람의 역할, 대화 방식, 자주 나오는 주제와 질문에 대한 답변이 담긴 보고서를 작성해요.",
    ctaTitle: "AI의 눈으로 내 채팅을 보고 싶으신가요?",
    ctaButton: "채팅 업로드하기",
    ctaNote:
      "비공개를 기본으로 설계되었어요 · AI를 어디에서 실행할지 직접 선택하세요",
    ask_newyear: "두 사람의 관계를 위한 새해 다짐을 만들어 보세요",
    prompt_newyear:
      "우리 채팅에 필요한 새해 다짐은? 확인할 것: 상대의 연락에 답하는지, 좋은 소식에 어떻게 반응하는지, 누가 먼저 시작하는지, 하지 못한 계획, 반복되는 갈등, 감사와 지지, 최고의 순간, 언급된 목표. 각자의 다짐과 함께하는 다짐을 제안해 줘.",
    suggest_newyear_1: "올해 계획만 하고 못 한 건 뭘까요?",
    suggest_newyear_2: "올해 우리가 가장 가까웠던 때는 언제일까요?",
    suggest_newyear_3: "올해에 두고 가야 할 건 뭘까요?",
    sampleSeasonal:
      "이 질문에는 나만의 채팅이 필요해요. 샘플의 분석 결과는 다른 질문들을 위해 만들어졌어요.",
    proOnlyTag: "PRO 전용 · 전체 분석",
    proOnlyNote:
      "새해 분석은 Pro에 포함됩니다. 이 질문에는 무료 미리보기가 없어요.",
    proOnlyButton: "Pro로 잠금 해제",
    resolutionsTogether: "함께",
    error_pro_only: "이 질문은 Pro에 포함됩니다.",
  },
  toolsInactivity: {
    breadcrumbHome: "WhatsAnalyze",
    breadcrumbTools: "도구",
    breadcrumbCurrent: "비활동 추적기",
    seoTitle:
      "마지막으로 누가 메시지를 보냈을까? WhatsApp 비활동 및 공백 추적기 – WhatsAnalyze",
    seoDescription:
      "무료 WhatsApp 비활동 확인 도구예요. 마지막 메시지를 누가 보냈는지 찾고, 대화가 멈춘 시간을 계산하고, 읽씹을 감지하고, 답장 지연 시간을 분석해요. 브라우저에서 100% 비공개로 처리돼요.",
    ogTitle:
      "마지막으로 누가 메시지를 보냈을까? WhatsApp 비활동 및 공백 추적기",
    ogDescription:
      "마지막 WhatsApp 메시지를 누가 보냈는지, 대화가 얼마나 멈춰 있었는지, 답장 지연 시간이 어땠는지 서버 업로드 없이 확인해요.",
    heroEyebrow: "무료 WhatsApp 도구",
    heroTitle: "마지막으로 누가 메시지를 보냈을까? 비활동 및 공백 추적기",
    heroSubtitle:
      "마지막 메시지를 누가 보냈는지 알아보고, 흐른 침묵 시간을 계산하고, 답장 지연 시간을 측정하고, 과거 대화의 공백 구간을 찾아내요.",
    heroNote: "무료 · 계정 필요 없음",
    reportEyebrow: "실시간 대화 인사이트",
    reportTitle: "대화 비활동 리포트",
    reportText:
      "브라우저의 로컬 메모리에서 내보낸 파일의 시간 정보를 바로 계산해요.",
    status_active: "활발하게 대화 중",
    status_dormant: "며칠 전부터 조용해요",
    status_inactive: "점점 식는 중 / 응답 지연 큼",
    status_ghosted: "장기간 비활성 / 휴면",
    statusBadge_active: "활발",
    statusBadge_dormant: "조용함",
    statusBadge_inactive: "비활성",
    statusBadge_ghosted: "정지",
    lastMessageSentBy: "마지막 메시지 보낸 사람",
    metricLongestSilence: "가장 긴 침묵 구간",
    metricRevivedBy: "{name} 님이 대화를 다시 시작했어요",
    metricTopInitiator: "가장 먼저 답한 사람",
    metricStartedConversations: "대화의 {pct}%를 시작했어요",
    metricFastestReply: "가장 빠른 답장 시간",
    metricTotalMessages: "전체 메시지 수",
    metricOverDays: "{days}일 동안",
    participantsTitle: "참여자 활동 및 응답 지연 분석",
    participantsCount: "참여자 {count}명",
    colParticipant: "참여자",
    colMessages: "메시지",
    colShare: "비율",
    colAverageReply: "평균 답장",
    colLastActive: "마지막 활동",
    colLastMessage: "마지막 메시지",
    gapsTitle: "가장 긴 침묵 구간 (대화 공백)",
    gapsBadge: "과거 휴면 구간 TOP",
    ofSilence: "동안 침묵",
    silenceBrokenBy: "{name} 님이 침묵을 깼어요:",
    hookEyebrow: "기본 비활동 분석 그 이상",
    hookTitle: "대화 데이터의 1%만 보고 계셨어요",
    hookText:
      "WhatsAnalyze는 전체 대화를 인터랙티브 차트, 응답 지표, 연간 Wrapped 스토리로 바꿔 줘요. 브라우저에서 100% 비공개로 처리돼요.",
    hookButton: "전체 WhatsApp 분석기 실행 →",
    hookNote: "즉시 전환 · 다시 업로드 불필요 · 무료",
    methodologyEyebrow: "분석 방법과 정밀도",
    methodologyTitle: "비활동과 주고받기는 이렇게 측정해요",
    methodologyText:
      "WhatsApp의 기본 온라인 상태와 달리, 내보낸 대화 기록에는 분 단위까지 정확한 대화 이력이 담겨 있어요.",
    methodCard1Title: "분 단위의 정확한 침묵 측정",
    methodCard1Text:
      "마지막 메시지의 시간을 기준으로 분 단위까지 경과 시간을 계산해서, 활발한 주고받기와 과거의 휴면 구간을 구분해요.",
    methodCard2Title: "주고받기 응답 지연 시간",
    methodCard2Text:
      "참여자들이 서로에게 답할 때의 평균 답장 속도만 측정해서, 하루 종일 이어지는 자연스러운 공백은 걸러내요.",
    methodCard3Title: "6시간 대화 공백",
    methodCard3Text:
      "6시간이 넘는 침묵은 대화가 끊긴 것으로 분류해서, 누가 꾸준히 대화를 다시 시작하고 여는지 알려 줘요.",
    stepsEyebrow: "단계별 가이드",
    stepsTitle: "WhatsApp 대화 내보내는 방법",
    step1Title: "WhatsApp에서 대화 열기",
    step1Text:
      "iOS 또는 Android에서 1:1 또는 그룹 대화를 열고, 상단의 연락처나 그룹 이름을 눌러 주세요.",
    step2Title: "미디어 제외하고 대화 내보내기",
    step2Text:
      "맨 아래로 스크롤한 뒤 '대화 내보내기'를 선택하고 '미디어 제외'를 골라 주세요. 바로 처리할 수 있어요.",
    step3Title: "추적기에 파일 끌어 놓기",
    step3Text:
      "만들어진 .txt 또는 .zip 파일을 위의 드롭존에 끌어 놓으면 비활동 지표를 바로 볼 수 있어요.",
    guideLink: "WhatsApp 내보내기 상세 가이드",
    faqTitle: "자주 묻는 질문",
    faq1Q: "그룹 대화에서 마지막 메시지를 누가 보냈는지 알 수 있나요?",
    faq1A:
      "네, 알 수 있어요. 비활동 도구는 참여자 모두의 마지막 메시지 시간을 함께 보여 줘서, 누가 먼저 말을 멈췄고 마지막 말을 누가 했는지 쉽게 확인할 수 있어요.",
    faq2Q: "내 대화 데이터가 어디엔가 업로드되거나 저장되나요?",
    faq2A:
      "아니요. 모든 파싱과 지표 계산은 브라우저의 로컬 메모리에서만 실행돼요. 대화 내용이나 메타데이터는 기기 밖으로 나가지 않아요.",
    faq3Q: "'침묵 구간' 또는 대화 공백은 어떻게 정의되나요?",
    faq3A:
      "연속된 두 메시지 사이가 6시간을 넘으면 침묵 구간이 돼요. 가장 긴 구간이 과거의 휴면 기간을 나타내요.",
    faq4Q: "Android와 iOS 내보내기 파일 모두 지원하나요?",
    faq4A:
      "네, 지원해요. 파서는 iOS, Android, WhatsApp Web 내보내기의 모든 날짜와 시간 형식을 처리해요.",
    ctaTitle: "대화의 비활동 상태를 확인해 볼까요?",
    ctaButton: "지금 대화 확인하기",
    ctaNote: "100% 비공개 · 서버 업로드 없음 · 회원 가입 불필요",
    disclaimer:
      "WhatsAnalyze는 독립적인 오픈 소스 프로젝트예요. WhatsApp 또는 Meta와 제휴하거나 이들의 승인·후원을 받지 않았어요.",
    hookCard1Title: "24시간 활동 분포",
    hookCard1Text:
      "아침 커피 대화부터 늦은 밤 대화까지, 언제 가장 많이 이야기하는지 알아보세요.",
    hookCard2Title: "이모지 & 워드 클라우드",
    hookCard2Text:
      "어떤 이모지와 말버릇이 대화의 분위기를 만드는지 찾아보세요.",
    hookCard3Title: "먼저 답하는 패턴",
    hookCard3Text:
      "누가 주제를 꺼내고, 연속으로 메시지를 보내고, 가장 빨리 답하는지 자세히 보여 드려요.",
    hookCard4Title: "WhatsApp Wrapped 스토리",
    hookCard4Text:
      "대화를 인스타그램 스토리 스타일의 회고로 만들어 친구들과 공유해 보세요.",
  },
  situationNewYear: {
    navLabel: "새해 다짐",
    seoTitle: "대화에서 찾는 {year} 새해 다짐 | WhatsAnalyze",
    seoDescription:
      "AI가 WhatsApp 채팅을 읽고 각자와 두 사람 함께의 새해 다짐을 목록으로 정리합니다. 개인 목표와 관계를 위한 목표까지. Pro로 이용, AI에는 익명화해서 전송.",
    ogTitle: "두 사람의 관계를 위한 새해 다짐을 만들어 보세요",
    ogDescription:
      "관계 연구에서 나온 일곱 가지 질문에 채팅으로 답하고, 각자와 두 사람 함께의 다짐을 목록으로 보여줍니다.",
    heroTitle: "두 사람의 관계를 위한 새해 다짐을 만들어 보세요",
    heroSubtitle:
      "AI가 관계나 우정을 좋게 지켜주는 일곱 가지를 기준으로 채팅을 읽고, 각자와 두 사람 함께의 다짐을 목록으로 정리합니다. 나누는 이야기에서 보이는 개인 목표와, 서로를 대하는 방식에 대한 목표예요.",
    heroNote:
      "Pro로 이용 · 두 사람에 관한 내용이라 보낼 수 있어요 · AI에는 익명화된 일부만 전송",
    continueButton: "우리의 다짐 찾기",
    exportGuide: "WhatsApp 대화는 어떻게 내보내나요?",
    checksEyebrow: "AI가 살펴보는 것",
    checksTitle: "일곱 가지 질문, 대화로 답해요",
    checksText:
      "모두 관계 연구나 고전적인 연말 회고에서 가져왔고, 대화에 실제로 드러나는 것들이에요. AI는 그것을 찾아본 뒤, 생각해 볼 질문을 하나 남겨요.",
    asksYou: "그리고 이렇게 물어요",
    check1Title: "말을 걸면 응답하나요?",
    check1Text:
      "한 사람이 무언가를 나누거나 관심을 바랄 때, 다른 사람이 반응하나요? 이런 작은 신호에 다가가는 커플이 훨씬 더 오래 함께해요(Gottman).",
    check1Ask: "올해 내가 답하지 않고 넘긴 상대의 메시지는 무엇일까요?",
    check2Title: "좋은 소식을 어떻게 맞이하나요?",
    check2Text:
      "상대의 좋은 소식에 진심으로 관심을 보이는 것은, 힘들 때의 응원과는 또 다르게 친밀감을 쌓아요(Gable과 Reis).",
    check2Ask: "상대가 기쁜 일을 나눴을 때, 나는 더 물어봤나요?",
    check3Title: "누가 먼저 시작하나요?",
    check3Text: "누가 대화를 여는지, 그리고 그 균형이 한 해 동안 바뀌었는지.",
    check3Ask: "내가 먼저 연락하는 일이 더 많아야 할까요?",
    check4Title: "이루지 못한 계획",
    check4Text: "“우리 꼭 한번…”: 이야기만 하고 하지 못한 여행, 통화, 만남.",
    check4Ask: "이 중에서 내년에 정말 하고 싶은 건 뭘까요?",
    check5Title: "자꾸 되풀이되는 것",
    check5Text:
      "몇 번이고 갈등으로 번지는 주제라면, 그것만으로도 다짐 하나를 세울 만해요.",
    check5Ask: "다음에 그 이야기가 나오면 무엇을 다르게 해 볼까요?",
    check6Title: "고마움과 응원",
    check6Text:
      "서로 얼마나 자주 고마워하고 칭찬하는지, 그리고 힘든 순간에 누가 곁에 있었는지.",
    check6Ask: "올해가 가기 전에 상대에게 무엇을 고마워하고 싶나요?",
    check7Title: "최고의 순간",
    check7Text:
      "가장 많이 웃고 가장 가깝게 느꼈던 때: 잘 되는 것은 더 많이 할 가치가 있어요.",
    check7Ask: "내년에 이런 순간을 더 많이 만들려면 어떻게 해야 할까요?",
    exampleEyebrow: "예시",
    exampleTitle: "분석 결과는 이런 모습이에요",
    exampleText:
      "실제 레이아웃으로 본 가상의 채팅: 각자와 두 사람 함께의 다짐, 모두 채팅에 나온 것에서.",
    exampleAnswer:
      "따뜻하고 농담이 가득한 채팅이지만 계획은 계속 미뤄져요. 내년을 위한 다짐 네 가지: 무엇부터 시작할까요?",
    exampleVibe: "웃음은 많고, 미뤄진 계획도 너무 많아요",
    exampleSummary:
      "서로를 분명히 즐거워하고, 답장이 빠르고, 농담을 많이 하는 두 사람. 그런데 같은 주말여행 이야기를 여섯 번이나 하고도 예약은 하지 않았어요.",
    exampleResolution1Title: "하프 마라톤 신청하기",
    exampleResolution1Text:
      "Mia가 4월, 5월, 9월에 이야기했어요. 신청은 1월에 시작돼요.",
    exampleResolution2Title: "일주일에 하루 저녁은 먼저 연락하기",
    exampleResolution2Text:
      "가을에는 대부분 Mia가 대화를 시작했어요. 일주일에 하루 저녁은 Sam이 먼저.",
    exampleResolution3Title: "호숫가 주말 예약하기",
    exampleResolution3Text:
      "3월부터 10월까지 여섯 번 나왔어요. 1월에 날짜를 정하세요.",
    exampleBadge: "가상의 예시",
    faqTitle: "새해 점검에 대한 질문",
    faq1Q: "AI는 대화에서 어떻게 다짐을 찾나요?",
    faq1A:
      "위의 일곱 가지 기준으로 채팅을 읽고 각자와 두 사람 함께의 다짐을 목록으로 정리합니다. 채팅에서 언급한 개인 목표와 서로를 대하는 방식에 대한 목표예요. 모두 채팅에 나온 것에서 나옵니다. 채팅에 근거가 부족하면 추측하지 않고 그렇게 말해요.",
    faq2Q: "결과를 상대에게 보내도 되나요?",
    faq2A:
      "네, 두 사람의 대화라면요. 분석은 한쪽을 향해서가 아니라 두 사람의 이름을 들어 쓰이기 때문에, WhatsApp으로 상대에게 그대로 보낼 수 있어요.",
    faq3Q: "친구나 가족과의 대화에도 쓸 수 있나요?",
    faq3A:
      "네. 일곱 가지 점검은 어떤 대화에도 통해요. 연인, 절친, 부모님, 형제자매와의 대화는 물론 그룹 대화도 괜찮아요.",
    faq4Q: "대화가 업로드되나요?",
    faq4A:
      "채팅은 기기에 남아 있어요. 분석을 위해 클라우드 AI로는 익명화된 일부만 보내며(참여자 이름 대체, 전화번호·이메일·링크·IBAN 삭제), AI 제공업체는 이를 학습에 사용하지 않아요.",
    faq5Q: "무료인가요?",
    faq5A:
      "아니요. 새해 분석은 Pro(월 {price})와 Ultra에 포함됩니다. 채팅 통계는 계속 무료이고, 다른 AI 질문의 무료 미리보기도 그대로예요.",
    ctaTitle: "함께 돌아보며 새해를 시작해 보세요",
    ctaButton: "우리의 다짐 찾기",
    ctaNote: "Pro로 이용 · 두 사람에 대해 · AI에는 익명화",
    exampleResolution4Title: "질문 하나 더 하기",
    exampleResolution4Text:
      '좋은 소식에 빠른 "좋다!"만 오고 끝날 때가 많았어요. 질문 하나만 더하면 대화가 돼요.',
    privacy2Title: "통계는 여기에 남아요",
    privacy2Text:
      "차트와 숫자는 브라우저 안에서 계산돼요. 읽은 내용은 기기 밖으로 나가지 않아요.",
    privacy3Title: "AI에는 익명화해서",
    privacy3Text:
      "분석을 위해 클라우드 AI로는 익명화된 일부만 보내요: 참여자 이름 대체, 전화번호·이메일·링크·IBAN 삭제. AI 제공업체는 이를 학습에 사용하지 않아요.",
  },
  situationSameFight: {
    navLabel: "같은 싸움이 또 나요?",
    seoTitle: "같은 싸움이 계속 반복되나요? WhatsApp 대화를 이해해 보세요",
    seoDescription:
      "왜 같은 싸움을 계속하게 될까요? AI가 WhatsApp 대화를 읽고, 반복되는 순간을 짚어 주고, 다르게 대화하는 방법을 제안해요. 누구를 탓하지 않고, 판결도 내리지 않으며, 기기에서 무료로 확인할 수 있어요.",
    ogTitle: "왜 우리는 계속 같은 싸움을 할까요?",
    ogDescription:
      "AI가 WhatsApp 대화를 읽고, 반복되는 말다툼의 패턴을 보여 줘요. 누가 옳은지는 정하지 않아요.",
    heroEyebrow: "메시지로 자꾸 다투나요?",
    heroTitle: "왜 우리는 계속 같은 싸움을 할까요?",
    heroSubtitle:
      "WhatsApp 대화를 올려 주세요. AI는 한 가지 질문에 답해요. 우리가 어떻게 더 잘 소통할 수 있을까요? 내 메시지에서 해당 순간을 짚고, 둘이 함께 시도해 볼 수 있는 방법을 제안하지만, 누가 옳은지는 판단하지 않아요.",
    heroNote: "내 기기의 무료 AI · 클라우드 AI는 익명화된 발췌문만 받아요",
    continueButton: "이 대화로 계속하기",
    exportGuide: "WhatsApp 대화는 어떻게 내보내나요?",
    showEyebrow: "대화로 알 수 있는 것",
    showTitle: "그때의 기분은 기억나지만, 대화는 실제 흐름을 기억해요.",
    showText:
      "언제 메시지를 보냈는지, 누가 먼저 말을 걸었는지, 답장에 얼마나 걸렸는지. WhatsAnalyze는 내보낸 대화에서 이런 것들을 실제로 읽고 세어요.",
    show1Title: "대화 방식에 대한 해석",
    show1Text:
      "AI가 “우리가 어떻게 더 잘 소통할 수 있을까?”라는 질문에 몇 문장으로 답해요. 대화 속 순간을 짚고, 두 사람이 각각 시도해 볼 수 있는 것을 제안해요.",
    show2Title: "서로 메시지를 주고받는 시간대",
    show2Text:
      "대화를 24시간 히트맵으로 보여 주고, 각자가 밤에 얼마나 메시지를 보내는지 알려 줘요. 가장 힘든 대화가 늦은 시간에 많다면, 그 시간대에 대화가 얼마나 몰려 있는지 확인할 수 있어요.",
    show2Link: "히트맵 보기",
    show3Title: "누가 대화를 시작하나요",
    show3Text:
      "6시간 이상 조용하다가 누가 먼저 메시지를 보내는지 알려 줘요. 각자가 전체 대화 중 몇 번 시작했는지 비율로 보여 드려요.",
    show3Link: "누가 시작하는지 보기",
    show4Title: "얼마나 빨리 답하나요",
    show4Text:
      "두 사람 각각의 평균 답장 시간을 보여 주고, 누가 더 빨리 답하는 편인지 알려 드려요.",
    show4Link: "답장 시간 보기",
    show5Title: "가장 긴 침묵",
    show5Text:
      "대화에서 가장 오래 조용했던 세 구간을 보여 줘요. 언제 있었는지, 그 뒤에 누가 먼저 메시지를 보냈는지 알 수 있어요.",
    show5Link: "침묵 구간 보기",
    show6Title: "다음 메시지 작성 돕기",
    show6Text:
      "전체 분석을 마친 뒤에는 대화에 대해 추가 질문을 하거나, 보내기 전의 메시지를 붙여 넣어 내 말투를 살린 더 차분하고 명확한 버전을 받아 볼 수 있어요.",
    exampleEyebrow: "예시",
    exampleTitle: "분석 결과는 이런 모습이에요",
    exampleText:
      "이 페이지에서 보여 주기 위해 만든 예시예요. AI가 반복되는 패턴을 짚고, 순간을 보여 주고, 두 사람 모두를 위한 다음 단계를 제안하는 모습을 확인해 보세요.",
    exampleBadge: "예시 · 노라와 톰은 가상의 인물이에요",
    exampleVibe: "가깝지만 반복되는 걸림돌이 하나 있어요",
    exampleSummary:
      "노라와 톰은 하루 종일 메시지를 주고받아요. 주로 약속, 저녁 식사, 친구 이야기를 나눠요. 분위기는 따뜻하고 장난스럽지만, 자꾸 되풀이되는 갈등이 하나 있어요. 바로 갑작스러운 약속 변경이에요. 대개 다음 날 아침이면 풀려요.",
    exampleAnswer:
      "두 사람의 다툼은 보통 같은 방식으로 시작해요. 하루 중 늦은 시간에 약속이 바뀌고, 한 사람은 메시지로 그 소식을 듣게 되고, 그 뒤로 답장이 점점 짧아져요. 노라는 보통 직접적인 질문을 던지고, 톰은 농담으로 답하는데, 두 사람은 이를 서로 다르게 받아들이는 것 같아요. 빨리 풀리는 대화는 누군가 무엇이 잘못됐는지보다 기분이 어땠는지(“오늘 밤을 정말 기대하고 있었어”)를 말할 때였어요. 약속은 하루 중 더 일찍 정하기로 해 볼 수 있어요. 대화가 같은 이야기를 반복하기 시작하면, 전화하자고 제안해 보는 것도 좋아요.",
    exampleDynamic1Title: "저녁에 감정이 달아올라요",
    exampleDynamic1Text:
      "같은 이야기가 맴도는 주고받기는 대부분 밤 11시 이후에 일어나요. 둘 다 짧게 연달아 답하기 때문이에요.",
    exampleDynamic2Title: "두 사람 모두 먼저 손을 내밀어요",
    exampleDynamic2Text:
      "조용했던 하루 뒤에는 보통 톰이 농담으로 먼저 말을 걸고, 노라가 그의 하루에 대해 질문하며 이어받아요.",
    exampleDraft: "됐어. 너는 항상 이래.",
    exampleRewrite:
      "오늘 저녁을 정말 기대하고 있었는데 실망했어. 이번 주에 다른 날로 다시 잡을 수 있을까?",
    exampleWhy:
      "이유: “너는 항상”이라는 말은 이 대화에서 같은 말다툼을 다시 시작하게 만드는 경향이 있어요. 내 감정을 말하고 다음 단계를 제안하면 상대가 답할 수 있는 말이 생겨요.",
    limitsEyebrow: "정직한 한계",
    limitsTitle: "이 기능이 알려 줄 수 있는 것과 없는 것",
    limit1Title: "판결이 아니라 패턴이에요",
    limit1Text:
      "AI는 순간을 짚고 시도해 볼 것을 제안해요. 누가 옳은지, 누구 잘못인지 판단하지 않아요. 치료나 전문적인 조언도 아니에요.",
    limit2Title: "대화에 있는 내용만 볼 수 있어요",
    limit2Text:
      "통화, 목소리의 어조, 직접 만나서 있었던 일은 내보내기 파일에 들어 있지 않아요. AI는 빈정거림이나 맥락을 잘못 읽을 수도 있어요. 하나의 관점으로 받아들이고, 내가 아는 사실과 비교해 보세요.",
    limit3Title: "짧은 대화로는 알기 어려워요",
    limit3Text:
      "몇십 개의 메시지나 힘들었던 한 주만으로는 패턴이라고 하기 어려워요. 내보낸 기록이 길수록 판단할 근거가 많아져요. 근거가 부족하면 AI가 그렇다고 말하도록 설정되어 있어요.",
    privacyEyebrow: "기본적으로 비공개",
    privacyTitle: "상대의 메시지도 함께 들어 있어요",
    privacyText:
      "대화에는 나의 말뿐 아니라 상대방의 말도 담겨 있어요. 그래서 정확히 어디로 가는지 알려 드릴게요.",
    privacy1Title: "이 기기에만 저장돼요",
    privacy1Text:
      "기본적으로 대화는 이 브라우저, 이 기기에만 저장돼서 나중에 다시 열어 볼 수 있어요. 저장하지 않도록 선택하거나 언제든지 삭제할 수 있어요.",
    privacy2Title: "통계와 기기 내 AI는 이 기기에 머물러요",
    privacy2Text:
      "통계와 기기 내 AI는 브라우저에서 실행돼요. 읽은 내용은 어떤 것도 기기 밖으로 나가지 않아요.",
    privacy3Title: "클라우드용으로는 익명화돼요",
    privacy3Text:
      "무료 미리보기를 포함해 클라우드 AI를 선택하면, 익명화된 발췌문만 전송돼요. 채팅 참여자의 이름은 바뀌고, 전화번호, 이메일, 링크, IBAN은 삭제돼요. AI 제공업체는 이 데이터로 학습하지 않아요.",
    supportEyebrow: "말다툼 이상의 문제일 때",
    supportTitle: "말다툼 때문에 두려움을 느낀다면",
    supportText:
      "누군가 위협하거나 통제하거나 불안하게 만든다면, 대화 분석으로는 해결되지 않아요. 혼자 감당하지 않아도 돼요. 대화나 메시지에서 학대, 위협, 자해의 징후가 보이면 AI 코치는 멈추고 도움을 받을 수 있는 곳을 안내하도록 만들어져 있어요.",
    supportLink: "내 나라의 상담 전화 찾기",
    faqTitle: "자주 묻는 질문",
    faq1Q: "왜 우리는 계속 같은 싸움을 할까요?",
    faq1A:
      "주제는 바뀌어도 싸움이 전개되는 방식은 그대로인 경우가 많아요. 같은 종류의 순간이 다툼을 시작하고, 두 사람 모두 지난번과 같은 방식으로 반응하죠. 이 페이지는 확실한 이유를 알려 줄 수 없지만, 대화를 보면 언제 이런 일이 생기는지, 메시지가 어떻게 오가는지 알 수 있어요. 그래서 함께 이야기해 볼 구체적인 출발점이 생겨요.",
    faq2Q: "누가 옳은지 알려 주나요?",
    faq2A:
      "아니요. 이 기능은 승자를 가리는 것이 아니라 패턴을 보여 주도록 만들어졌어요. AI는 우리가 어떻게 더 잘 소통할 수 있을지 질문을 받고, 대화 속 순간과 두 사람을 위한 아이디어로 답해요. 누구도 판단하지 않으며, 맥락을 잘못 읽을 수도 있어요.",
    faq3Q: "다음 메시지 쓰는 것도 도와줄 수 있나요?",
    faq3A:
      "네. 분석 결과 아래에서 “답장 도와주기”를 누르면, 보내려는 메시지를 넣었을 때 의도는 살리면서 더 차분하고 명확한 버전을 제안해 줘요. 무엇이 바뀌었는지 짧은 메모도 함께 나와요. 보낼지는 직접 결정하면 돼요. 기기 내 분석 후에는 기기에서 무료로 실행되고, 무료 클라우드 미리보기 후에는 하루에 몇 번 무료 답장을 받을 수 있어요. Pro를 쓰면 더 많이 받을 수 있어요.",
    faq4Q: "무료인가요?",
    faq4A:
      "통계와 기기 내 AI 분석은 계정 없이 무료예요. 기기 내 분석 후의 추가 질문도 무료예요. 구독하지 않아도 짧은 무료 클라우드 미리보기를 써 볼 수 있으며, 하루에 몇 번 무료 코치 답변을 받을 수 있어요. 전체 클라우드 분석과 하루에 더 많은 클라우드 답변은 Pro({price}/월)에 포함돼요.",
    faq5Q: "내 대화가 업로드되나요?",
    faq5A:
      "통계와 기기 내 AI는 해당되지 않아요. 브라우저에서 실행되고, 읽은 내용은 기기 밖으로 나가지 않아요. 기본적으로 대화는 이 브라우저에 저장되어 나중에 다시 열어 볼 수 있어요. 저장하지 않도록 선택하거나 언제든지 삭제할 수 있어요. 클라우드 AI를 선택하면 익명화된 발췌문만 전송돼요(채팅 참여자의 이름은 바뀌고, 전화번호, 이메일, 링크, IBAN은 삭제돼요). AI 제공업체는 이 데이터로 학습하지 않아요. 시작하기 전에 무엇이 전송될지 정확히 확인할 수 있어요.",
    faq6Q: "친구나 가족과의 다툼에도 쓸 수 있나요?",
    faq6A:
      "네. 내보낼 수 있는 WhatsApp 대화라면 모두 가능해요. 연인, 친구, 부모님, 형제자매와의 대화는 물론 그룹 대화도 괜찮아요. AI는 대화에 등장하는 사람들이 누구든 서로 어떻게 대화하는지 설명해 줘요.",
    faq7Q: "대화가 얼마나 길어야 하나요?",
    faq7A:
      "길수록 좋아요. 몇십 개의 메시지나 힘들었던 한 주만으로는 패턴이 드러나지 않아요. 미디어를 제외하고 대화 전체를 내보내 주세요. 긴 대화도 괜찮아요.",
    ctaTitle: "패턴을 확인하고, 함께 이야기해 보세요",
    ctaButton: "내 대화 읽기",
    ctaNote: "기기에서 무료 · 계정 불필요 · 판결 없음",
    disclaimer:
      "WhatsAnalyze는 독립적인 서비스이며 WhatsApp 또는 Meta와 관련이 없어요. AI 분석은 되돌아볼 수 있는 하나의 관점일 뿐이며, 치료나 전문적인 조언이 아니에요.",
  },
  pageNameInactivity: "WhatsApp 비활동 및 마지막 메시지 추적기",
  toolsMessageCounter: {
    seoTitle: "WhatsApp 메시지 수 세기와 채팅 통계 – WhatsAnalyze",
    seoDescription:
      "무료 WhatsApp 통계: 사람별 메시지 수와 비율, 하루 평균 메시지, 줄 수, 가장 활발했던 날. 브라우저에서 계산하고 아무것도 업로드하지 않아요.",
    ogTitle: "WhatsApp 메시지 수 세기와 채팅 통계 – WhatsAnalyze",
    ogDescription:
      "무료 WhatsApp 통계: 사람별 메시지 수와 비율, 하루 평균 메시지, 줄 수, 가장 활발했던 날. 브라우저에서 계산하고 아무것도 업로드하지 않아요.",
    heroEyebrow: "무료 WhatsApp 도구",
    heroTitle: "WhatsApp 메시지 및 줄 수 세기",
    heroSubtitle: "누가 가장 많이, 언제 보내는지 확인해 보세요.",
    heroNote: "무료 · 계정 필요 없음",
    reportEyebrow: "실시간 대화 지표",
    reportTitle: "메시지 양 및 줄 분포",
    reportText:
      "브라우저의 로컬 메모리에서 WhatsApp 내보내기 파일을 바로 계산해요.",
    metricTotalMessages: "전체 메시지 수",
    metricTotalLines: "전체 줄 수",
    metricDailyAverage: "하루 메시지 수",
    metricBusiestDay: "가장 바빴던 대화 날",
    captionMessagesOverDays: "총 {days}일 동안",
    captionLinesPerMsg: "메시지당 평균 {avg}줄",
    captionLinesPerMsgOne: "메시지당 한 줄",
    captionDailyAvg: "하루 메시지 페이스",
    captionDayRecord: "메시지 {count}개를 보냈어요",
    participantsTitle: "참여자별 메시지 및 발언 비율",
    participantsCount: "참여자 {count}명",
    colParticipant: "참여자",
    colMessages: "메시지",
    colShare: "비율",
    colLines: "줄",
    colChars: "글자",
    hookEyebrow: "기본 카운터 그 이상",
    hookTitle: "워드 클라우드, 타임라인, Wrapped를 보고 싶으신가요?",
    hookText:
      "WhatsAnalyze는 전체 대화를 종합적인 차트, 감정 흐름, 인스타그램 스토리 스타일의 Wrapped 리뷰로 바꿔 줘요. 브라우저에서 100% 비공개로 처리돼요.",
    hookButton: "전체 WhatsApp 분석기 실행 →",
    hookNote: "즉시 전환 · 다시 업로드 불필요 · 무료",
    stepsEyebrow: "단계별 가이드",
    stepsTitle: "대화 메시지를 세는 방법",
    step1Title: "WhatsApp 대화 내보내기",
    step1Text:
      "WhatsApp을 열고 대화 설정으로 가서 '대화 내보내기'를 선택한 뒤 '미디어 제외'를 눌러 주세요.",
    step2Title: "여기에 파일 끌어 놓기",
    step2Text:
      "내보낸 .txt 또는 .zip 파일을 위의 드롭존에 끌어 놓아 주세요. 파싱은 기기에서 몇 밀리초 만에 끝나요.",
    step3Title: "메시지 양 확인하기",
    step3Text:
      "사람별 메시지 비율, 전체 줄 수, 역대 기록이 된 대화 날을 바로 확인할 수 있어요.",
    guideLink: "WhatsApp 내보내기 상세 가이드",
    faqTitle: "자주 묻는 질문",
    faq1Q: "큰 그룹 대화도 셀 수 있나요?",
    faq1A:
      "네, 가능해요. 이 도구는 1:1 대화는 물론, 수십 명이 참여하고 수십만 개의 메시지가 있는 그룹 대화도 지원해요.",
    faq2Q: "여러 줄로 된 메시지는 어떻게 세나요?",
    faq2A:
      "줄바꿈이 여러 번 들어간 메시지도 하나의 메시지 단위로 정확히 나누고, 전체 텍스트 줄 수도 따로 계산해요.",
    faq3Q: "내 대화 데이터가 어떤 서버에든 업로드되나요?",
    faq3A:
      "절대 아니에요. 모든 파싱은 브라우저의 로컬 메모리 안에서만 이뤄져요. 어떤 텍스트나 데이터도 내 컴퓨터나 휴대폰 밖으로 나가지 않아요.",
    faq4Q: "Android와 iPhone 내보내기 파일 모두 지원하나요?",
    faq4A:
      "네, 지원해요. iOS, Android, WhatsApp Web의 모든 표준 날짜와 시간 형식을 자동으로 인식해요.",
    ctaTitle: "대화 메시지를 세어 볼까요?",
    ctaButton: "지금 메시지 세기",
    ctaNote: "100% 비공개 · 서버 업로드 없음 · 회원 가입 불필요",
    disclaimer:
      "WhatsAnalyze는 독립적인 오픈 소스 프로젝트예요. WhatsApp 또는 Meta와 제휴하거나 이들의 승인·후원을 받지 않았어요.",
  },
  situationTextingFirst: {
    navLabel: "항상 내가 먼저 보내나요?",
    seoTitle:
      "항상 내가 먼저 메시지를 보내나요? WhatsApp 대화를 누가 시작하는지 확인하세요",
    seoDescription:
      "나만 늘 먼저 연락하는 것 같나요? 누가 WhatsApp 대화를 시작하는지, 그리고 각자 얼마나 빨리 답하는지 나란히 확인해 보세요. 무료이며, 내 기기에서 계산돼요.",
    heroEyebrow: "누가 대화를 시작하나요",
    heroTitle: "항상 내가 먼저 메시지를 보내나요?",
    heroSubtitle: "서로 얼마나 빨리 답하는지 비교해 보세요.",
    heroNote: "무료 · 계정 필요 없음",
    offerLabel: "{name} 님과의 대화에서 누가 더 노력하는지 물어보기",
    resultsEyebrow: "숫자로 보는 내 대화",
    resultsTitle: "누가 시작하고, 각자 얼마나 빨리 답하나요",
    resultsText:
      "두 숫자를 함께 보세요. 대화를 적게 시작하더라도 몇 분 안에 답하는 것도 노력이에요.",
    resultsFew:
      "지금까지 대화 {count}개예요. 아직 많은 것을 알기에는 너무 적어요.",
    resultsHow:
      "대화는 6시간 이상 조용한 뒤 먼저 메시지를 보낸 사람이 시작한 것으로 세요. 답장 시간은 각자가 상대에게 답하는 데 걸리는 평균 시간이며, 하루 안에 온 답장만 계산해요.",
    numbersStarted: "시작한 대화 비율",
    numbersStartedOf: "전체 {total}개 중 {count}개",
    numbersReply: "평균 답장",
    numbersNoReplies: "아직 답장이 없어요",
    numbersLast: "마지막 메시지",
    numbersMessages: "메시지",
    numbersMore: "이 대화의 다른 참여자: {count}명",
    nextTitle: "타임스탬프 이상이 궁금하신가요?",
    nextText:
      "AI가 메시지 내용을 직접 읽고 “이 대화에서 누가 더 노력하나요?”라는 질문에 답할 수 있어요. 대화가 이미 열려 있으니 다시 업로드할 필요가 없어요.",
    nextButton: "누가 더 노력하는지 묻기",
    nextNote:
      "기기에서 무료로 실행하거나, 익명화된 발췌문만 보내는 무료 클라우드 미리보기로 이용할 수 있어요.",
    showEyebrow: "대화로 알 수 있는 것",
    showTitle: "느낌 뒤에 있는 숫자",
    showText: "모든 내용은 내보낸 대화를 바탕으로 브라우저에서 계산돼요.",
    show1Title: "누가 대화를 시작하나요",
    show1Text:
      "각자가 대화 중 차지하는 비율과 시작한 횟수를 보여 줘요. 6시간 동안 조용하면 새 대화가 시작된 것으로 봐요.",
    show2Title: "각자가 답하는 속도",
    show2Text:
      "각자의 평균 답장 시간을 비율 옆에 함께 보여 줘서, 대화를 덜 시작하더라도 빠르게 답하는 모습이 함께 드러나요.",
    show3Title: "누가 마지막으로 보냈고, 언제인가요",
    show3Text:
      "각자가 마지막으로 메시지를 보낸 시간과, 각자가 보낸 메시지 수를 보여 줘요.",
    show4Title: "메시지가 무슨 이야기를 하나요",
    show4Text:
      "더 알고 싶다면 AI가 대화를 직접 읽고 “이 대화에서 누가 더 노력하나요?”라는 질문에 쉬운 말로 답해 줘요.",
    exampleEyebrow: "예시",
    exampleTitle: "미아는 더 많이 시작하고, 레오는 더 빨리 답해요.",
    exampleText:
      "대화 숫자를 읽는 방법을 보여 주기 위해 만든 가상의 두 사람이에요. 미아는 대화의 약 3분의 2를 시작하고, 레오는 보통 몇 분 안에 답해요. 어느 숫자도 누가 더 신경 쓰는지 말해 주지 않아요.",
    exampleCaption: "예시 · 미아와 레오는 가상의 인물이에요",
    exampleVibe: "편안하고 일상적인 주고받기",
    exampleSummary:
      "미아와 레오는 거의 매일 대화해요. 주말 계획, 회사 이야기, 레오의 화분에 얽힌 농담이 계속 이어져요.",
    exampleAnswer:
      "둘 다 다른 방식으로 노력하고 있어요. 미아는 대부분의 대화를 열어요. 종종 계획이나 레오의 하루에 대한 질문으로 시작하죠. 레오는 대화를 적게 시작하지만, 몇 분 안에 답하고 대화를 이어 가게 하는 후속 질문을 던져요. 미아가 레오가 먼저 연락하는 횟수가 더 늘었으면 한다면, 그 이야기를 해 볼 만해요. 다만 대화만으로는 그 문제를 결정할 수 없어요.",
    limitsEyebrow: "정직한 한계",
    limitsTitle: "누가 먼저 보내는지가 전부는 아니에요",
    limitsText:
      "숫자는 한 대화에서 보이는 패턴을 보여 줄 뿐이에요. 누가 얼마나 신경 쓰는지는 측정할 수 없고, 우정이나 관계가 한쪽으로 치우쳐 있는지도 알려 주지 않아요.",
    limit1Title: "사람마다 스타일이 달라요",
    limit1Text:
      "어떤 사람은 계획을 세우고 먼저 연락해요. 또 어떤 사람은 먼저 시작하는 일은 드물어도, 빠르고 따뜻하게 답해요. 둘 다 연락을 이어 가는 데 중요한 역할이에요.",
    limit2Title: "대화 밖에서도 생활이 있어요",
    limit2Text:
      "근무 시간, 시차, 통화, 함께 보낸 시간은 WhatsApp 내보내기 파일에 나타나지 않아요.",
    limit3Title: "판결이 아니라 패턴이에요",
    limit3Text:
      "70%라는 비율은 이 대화에서 일어난 일을 설명해 줄 뿐이에요. 그것이 무슨 뜻인지는 나에게 달려 있고, 어쩌면 함께 이야기해 볼 문제예요.",
    limit4Title: "짧은 대화로는 알기 어려워요",
    limit4Text:
      "몇 주나 몇십 개의 대화만으로는 어느 쪽으로든 기울어 보일 수 있어요. 대화가 길수록 숫자가 더 의미 있어져요.",
    supportTitle: "대화보다 더 큰 문제일 때",
    privacyEyebrow: "설계부터 비공개",
    privacyTitle: "내 대화는 내 것으로 남아요",
    privacy1Title: "내 기기에서 계산돼요",
    privacy1Text:
      "숫자는 브라우저에서 계산돼요. 계산하려고 대화를 어디로도 보내지 않아요.",
    privacy2Title: "원하면 여기에 저장돼요",
    privacy2Text:
      "기본적으로 대화는 이 기기에만 저장되어, 새로 업로드하지 않고도 다시 볼 수 있어요. 이 설정을 바꾸려면 “보관 안 함”을 누르거나, 언제든지 삭제할 수 있어요.",
    privacy3Title: "AI는 내가 정한 방식대로",
    privacy3Text:
      "기기 내 AI를 쓰면 대화는 기기 밖으로 나가지 않아요. 무료 클라우드 미리보기는 익명화된 발췌문만 보내요(채팅 참여자의 이름은 바뀌고, 전화번호, 이메일, 링크, IBAN은 삭제돼요). AI 제공업체는 이 데이터로 학습하지 않아요.",
    stepsTitle: "대화를 확인하는 방법",
    step1Title: "대화 내보내기",
    step1Text:
      "WhatsApp에서 대화를 열고 상단의 이름을 누른 뒤 “대화 내보내기”와 “미디어 제외”를 선택해 주세요.",
    step2Title: "여기에 넣기",
    step2Text:
      "파일을 이 페이지 상단의 상자에 끌어 놓거나 직접 선택해 주세요. 브라우저에서 읽어요.",
    step3Title: "두 숫자 확인하기",
    step3Text:
      "누가 시작하는지, 그리고 두 사람이 각각 얼마나 빨리 답하는지 함께 살펴보세요. 숫자 뒤의 이야기가 궁금하다면 AI에게 물어보세요.",
    stepsGuide: "iPhone과 Android용 상세 내보내기 가이드",
    faqTitle: "자주 묻는 질문",
    faq1Q: "내가 항상 먼저 연락하는지 어떻게 알 수 있나요?",
    faq1A:
      "WhatsApp 대화를 내보내서 이 페이지의 상자에 넣어 주세요. 각 대화에서 누가 먼저 메시지를 보냈는지 세고, 각자의 비율을 답장 속도와 함께 보여 줘요. 6시간 이상 조용하다가 누군가 메시지를 보낼 때마다 새 대화가 시작된 것으로 봐요.",
    faq2Q: "항상 내가 먼저 보내면 한쪽만 노력하는 관계인가요?",
    faq2A:
      "그것만으로는 알 수 없어요. 어떤 사람은 대화를 시작하는 걸 좋아하고, 어떤 사람은 답하는 데 더 능숙해요. 일, 시차, 함께 보내는 시간도 중요해요. 숫자는 패턴을 보는 데 도움을 줄 뿐이에요. 그게 공평하게 느껴지는지는 두 사람만 알 수 있어요.",
    faq3Q: "대화를 시작한다는 건 무엇을 뜻하나요?",
    faq3A:
      "대화의 첫 메시지, 그리고 메시지가 한 번도 없이 6시간이 지난 뒤 보낸 모든 메시지가 대화 시작으로 세어져요. 답장 시간은 각자가 상대에게 답하는 데 걸리는 평균 시간이며, 하루 안에 온 답장만 계산해요.",
    faq4Q: "내 대화가 업로드되나요?",
    faq4A:
      "숫자 계산에는 업로드되지 않아요. 모든 계산은 브라우저에서 이뤄져요. 대화는 기본적으로 이 기기에만 저장되고, 이 설정은 바꿀 수 있어요. AI에게 물어보면 기기 내 AI는 모든 것을 기기 안에서 처리하고, 무료 클라우드 미리보기는 익명화된 발췌문만 보내요(채팅 참여자의 이름은 바뀌고, 전화번호, 이메일, 링크, IBAN은 삭제돼요). AI 제공업체는 이 데이터로 학습하지 않아요.",
    faq5Q: "친구, 가족, 그룹 대화에서도 쓸 수 있나요?",
    faq5A:
      "네, 내보낼 수 있는 WhatsApp 대화라면 모두 가능해요. 그룹 대화에서는 참여자마다 시작한 대화 비율과 답장 시간이 각각 표시돼요.",
    faq6Q: "무료인가요?",
    faq6A:
      "이 페이지의 숫자는 무료이며 계정도 필요 없어요. AI 분석은 기기에서 무료이고, 클라우드 AI에는 무료 미리보기가 있어요. 전체 클라우드 리포트는 WhatsAnalyze Pro({price}/월)에 포함돼요.",
    ctaTitle: "내 대화에서 누가 먼저 시작하는지 확인해 보세요",
    ctaButton: "내 대화 확인하기",
    ctaNote: "무료 · 계정 불필요 · 내 기기에서 계산",
    disclaimer:
      "WhatsAnalyze는 대화의 패턴을 보여 줄 뿐, 사람이나 관계에 대한 판결을 내리지 않아요. 독립적인 오픈 소스 프로젝트이며 WhatsApp 또는 Meta와 제휴하거나 이들의 승인·후원을 받지 않았어요.",
  },
  toolsWordCounter: {
    seoTitle: "WhatsApp 단어 & 어휘 카운터 – WhatsAnalyze",
    seoDescription:
      "WhatsApp 채팅의 전체 단어 수, 어휘 풍부도, 평균 메시지 길이, 자주 쓰는 단어를 브라우저에서 100% 비공개로 확인해 보세요.",
    ogTitle: "WhatsApp 단어 & 어휘 카운터 – WhatsAnalyze",
    ogDescription:
      "데이터를 업로드하지 않고 WhatsApp 채팅의 단어 수, 고유 어휘, 가장 자주 쓰는 단어를 분석해 보세요.",
    heroEyebrow: "무료 WhatsApp 도구",
    heroTitle: "WhatsApp 단어 & 어휘 카운터",
    heroSubtitle:
      "서로 다른 단어를 몇 개나 쓰는지, 어떤 단어가 가장 자주 나오는지 확인해 보세요.",
    heroNote: "무료 · 계정 필요 없음",
    reportEyebrow: "어휘 지표",
    reportTitle: "채팅 어휘 & 단어 분석",
    reportText: "브라우저의 로컬 메모리에서 대화 내용을 바로 계산했어요.",
    metricTotalWords: "전체 단어",
    metricUniqueWords: "고유 어휘",
    metricAvgWords: "메시지당 평균 단어",
    metricLongestMessage: "가장 긴 메시지",
    captionUniqueRatio: "사용된 서로 다른 단어 {count}개",
    captionAvgPace: "평균 문장 길이",
    captionLongestBy: "{author}님의 메시지 ({words}단어)",
    topWordsTitle: "가장 자주 쓴 단어",
    topWordsSubtitle: "불용어는 자동으로 걸러냈어요",
    participantsTitle: "참여자별 어휘 분석",
    participantsCount: "참여자 {count}명",
    colParticipant: "참여자",
    colWords: "단어",
    colUniqueWords: "고유 단어",
    colAvgWords: "메시지당 평균 단어",
    colShare: "비율",
    hookEyebrow: "단어 수 너머",
    hookTitle: "전체 워드클라우드와 감정 인사이트 살펴보기",
    hookText:
      "WhatsAnalyze는 대화마다 전체 워드클라우드, 24시간 활동 곡선, 연간 Wrapped 이야기를 만들어 드려요. 100% 비공개예요.",
    hookButton: "전체 WhatsApp 분석기 열기 →",
    hookNote: "즉시 이동 · 다시 업로드할 필요 없음 · 무료",
    stepsEyebrow: "단계별 안내",
    stepsTitle: "WhatsApp 채팅의 단어를 세는 방법",
    step1Title: "WhatsApp 채팅 내보내기",
    step1Text:
      "채팅을 열고 연락처나 그룹 이름을 탭한 뒤 “채팅 내보내기”를 고르고 “미디어 제외”를 탭하세요.",
    step2Title: "채팅 파일 놓기",
    step2Text:
      "위의 상자에 .txt 또는 .zip 내보내기 파일을 놓으세요. 어휘는 기기에서 밀리초 단위로 분석돼요.",
    step3Title: "내 어휘 살펴보기",
    step3Text:
      "자주 쓴 단어, 전체 단어 수, 누가 가장 긴 메시지를 쓰는지 확인해 보세요.",
    guideLink: "자세한 WhatsApp 내보내기 안내",
    faqTitle: "자주 묻는 질문",
    faq1Q: "고유 단어와 어휘 풍부도는 어떻게 측정하나요?",
    faq1A:
      "대화 전체에서 쓰인 서로 다른 단어를 모두 찾아 세어서, 내가 실제로 쓰는 어휘의 폭을 보여 드려요.",
    faq2Q: "“the”, “and”, “in” 같은 흔한 단어는 걸러지나요?",
    faq2A:
      "네. 자주 쓴 단어 목록에서는 문법적으로 흔한 불용어를 걸러내서, 의미 있는 단어가 잘 보이도록 해요.",
    faq3Q: "채팅 내용이 브라우저 밖으로 나가나요?",
    faq3A:
      "아니요. 모든 텍스트 분석, 토큰화, 빈도 계산은 브라우저의 메모리 안에서 이뤄져요.",
    faq4Q: "영어 이외의 언어 채팅도 분석할 수 있나요?",
    faq4A:
      "네. 어휘 카운터는 영어, 독일어, 스페인어, 프랑스어, 포르투갈어, 이탈리아어 등 여러 언어의 대화를 처리해요.",
    ctaTitle: "채팅의 어휘를 분석할 준비가 되셨나요?",
    ctaButton: "지금 단어 세기",
    ctaNote: "100% 비공개 · 서버 업로드 없음 · 가입 필요 없음",
    disclaimer:
      "WhatsAnalyze는 독립된 오픈소스 프로젝트이며, WhatsApp 또는 Meta와 제휴하거나 승인, 후원을 받지 않았어요.",
  },
  situationLosingInterest: {
    navLabel: "관심이 식은 걸까요?",
    appName: "WhatsApp 답장 시간 및 침묵 확인",
    seoTitle: "관심이 식은 걸까요, 아니면 바쁜 걸까요? WhatsApp 답장 시간 확인",
    seoDescription:
      "답장이 느려졌나요? 예전보다 덜 연락하나요? 사람마다의 평균 WhatsApp 답장 시간, 가장 긴 침묵, 누가 먼저 말을 거는지 확인해 보세요. 무료이며 기기에서만 처리돼요.",
    heroEyebrow: "답장이 느려졌나요?",
    heroTitle: "관심이 식은 걸까요?",
    heroSubtitle:
      "답장이 느려지고, 메시지가 줄고, 침묵이 길어지면 최악을 떠올리기 쉬워요. 채팅의 시간 기록을 보면 무엇이 언제 실제로 바뀌었는지 알 수 있어서, 결론을 내리기 전에 차분하게 살펴볼 수 있어요.",
    heroNote: "무료 · 계정 필요 없음",
    offerLabel: "{name}님과의 채팅에 대해 AI에게 물어보기",
    resultEyebrow: "내 채팅",
    resultTitle: "채팅이 보여 주는 것",
    resultText:
      "각 메시지가 보내진 시각을 기기에서 계산했어요. 판단이 아니라 패턴이에요.",
    resultNowLabel: "현재 상황",
    resultNow: "마지막 메시지는 {time}에 {name}님이 보냈어요.",
    resultNowNote:
      "오늘까지 기준으로 계산했어요. 채팅을 내보낸 지 한참 됐다면 실제보다 조용해 보일 수 있어요.",
    status_active: "최근 이틀 안에 메시지가 있었어요.",
    status_dormant: "며칠 동안 조용했어요. 바쁜 주에는 흔한 일이에요.",
    status_inactive: "일주일 넘게 조용했어요.",
    status_ghosted: "한 달 넘게 조용했어요.",
    resultPeopleTitle: "사람별 기록",
    resultReply: "평균 답장",
    resultReplyNone: "답장이 너무 적어요",
    resultStarted: "먼저 말을 건 횟수",
    resultMessages: "메시지",
    resultMorePeople: "이 그룹에는 {count}명이 더 있어요.",
    resultPeopleNote:
      "평균 답장: 상대의 메시지에 하루 안에 답한 경우만 세어, 답하기까지 걸린 시간의 평균이에요. 먼저 말을 건 횟수: 6시간 이상 조용하다가 누군가 대화를 다시 시작한 횟수예요.",
    resultGapsTitle: "가장 길었던 조용한 시간",
    resultGapEnded: "그 뒤에 {name}님이 먼저 말을 걸었어요",
    resultSpan: "{days}일 동안 메시지 {count}개",
    resultAiButton: "이 채팅에 대해 AI에게 묻기",
    resultAiNote:
      "“걱정할 만한 게 있을까요?”라는 질문에 답하고, 먼저 어느 쪽이 본인인지 물어봐요. 채팅을 다시 추가하지 않아도 돼요.",
    resultTimelineLink: "시간에 따른 메시지 보기",
    showEyebrow: "채팅이 보여 줄 수 있는 것",
    showTitle: "느낌 뒤에 있는 사실",
    showText:
      "여기 있는 모든 내용은 내보낸 파일에서 계산했어요. 추측한 것은 없어요.",
    show1Title: "두 사람 각자의 답장 시간",
    show1Text:
      "각자 상대의 메시지에 평균적으로 얼마나 걸려 답하는지 보여 드려요. 하루 안의 답장만 세므로, 한 번의 긴 침묵이 결과를 왜곡하지 않아요.",
    show2Title: "가장 길었던 조용한 시간",
    show2Text:
      "채팅에서 가장 길었던 침묵 세 번과 그때가 언제였는지, 그 뒤 누가 먼저 말을 걸었는지 보여 드려요.",
    show3Title: "누가 먼저 말을 거나요",
    show3Text:
      "6시간 이상 메시지가 없었을 때, 누가 대화를 다시 시작했는지를 각자의 비율로 보여 드려요.",
    show4Title: "오늘의 현재 상황",
    show4Text: "마지막 메시지가 언제, 누구에 의해 보내졌는지 보여 드려요.",
    show5Title: "시간에 따른 메시지",
    show5Text:
      "전체 분석기는 첫 메시지부터 마지막 메시지까지 날마다의 메시지를 그려 줘서, 무언가 바뀌었는지, 그리고 언제 바뀌었는지 볼 수 있어요.",
    show5Link: "분석기 열기",
    exampleEyebrow: "예시",
    exampleTitle: "Sam과 Alex의 채팅은 이렇게 읽혀요",
    exampleText:
      "가상의 두 사람에 대한 가상의 숫자예요. 여러분의 채팅이 보일 방식 그대로 보여 드려요.",
    exampleBadge: "예시 · Sam과 Alex는 가상의 인물이에요",
    exampleReadingTitle: "차분하게 읽어 보기",
    exampleNote1:
      "Alex는 평균적으로 답장이 더 느리지만, 여전히 대화의 거의 절반을 먼저 시작해요. 느리다는 것과 관심이 없다는 것은 같지 않아요.",
    exampleNote2:
      "가장 긴 침묵은 8월의 나흘이었어요. 여행이었을까요, 아니면 바쁜 주였을까요? 숫자로는 알 수 없고, 알 수 있는 척도 하지 않아요.",
    exampleNote3:
      "여기에는 두 사람이 어떻게 느끼는지 나와 있지 않아요. Sam이 궁금하다면, 어떤 차트보다 Alex와 직접 이야기하는 편이 더 많은 것을 알려 줄 거예요.",
    limitsEyebrow: "너무 깊이 해석하기 전에",
    limitsTitle: "답장이 느려지는 데는 대개 평범한 이유가 있어요",
    limitsText:
      "업무가 바쁜 달, 시험, 휴가, 스트레스 많은 한 주, 알림 끄기 같은 새 습관 모두 채팅에서는 느린 답장과 긴 공백으로 나타나요.",
    limit1Title: "판단이 아니라 패턴이에요",
    limit1Text:
      "숫자는 언제 얼마나 자주 메시지가 있었는지만 보여 줘요. 왜 그런지는 알려 주지 않아요. 누군가 무엇을 느끼고 의도하는지도 알 수 없어요.",
    limit2Title: "짧은 채팅은 말해 주는 게 적어요",
    limit2Text:
      "몇 주치 메시지만 있으면 바쁜 한 주만으로도 모든 평균이 흔들려요. 채팅이 길수록 숫자가 더 의미를 가져요.",
    limit3Title: "채팅이 전부는 아니에요",
    limit3Text:
      "통화, 함께 보낸 시간, 다른 앱은 내보내기 파일에 나타나지 않아요. 메시지가 줄었다는 건 다른 곳에서 더 많이 이야기하고 있다는 뜻일 수도 있어요.",
    limit4Title: "세는 것보다 대화가 나아요",
    limit4Text:
      "뭔가 달라 보인다면, “별일 없지? 요즘 너랑 이야기를 못 해서 보고 싶었어”처럼 다정하게 묻는 말이 어떤 통계보다 더 많은 것을 알려 줄 때가 많아요. 숫자를 근거로 내밀지 않으면 더 잘 전해져요.",
    supportTitle: "이 일이 마음을 무겁게 하거나 안전하지 않다고 느낀다면",
    aiEyebrow: "두 번째 읽기",
    aiTitle: "AI가 무엇을 보는지 물어보세요",
    aiText:
      "시간 기록만으로는 한계가 있어요. AI는 메시지 내용을 직접 읽고 한 가지 질문에 답해요. “걱정할 만한 게 있을까요?” 먼저 어느 쪽이 본인인지 묻고, 다음번을 위해 기억해 둬요.",
    aiCard1Title: "무료, 기기에서 실행",
    aiCard1Text:
      "기기 내 AI는 브라우저에서 실행돼요. 채팅은 기기를 떠나지 않아요.",
    aiCard2Title: "또는 무료 클라우드 미리보기",
    aiCard2Text:
      "익명화된 발췌문만 보내요. 채팅 참여자의 이름은 바뀌고, 전화번호, 이메일, 링크, 은행 계좌번호(IBAN)는 지워져요. AI 제공업체는 이 데이터로 학습하지 않아요.",
    aiCard3Title: "돌아왔을 때 그대로",
    aiCard3Text:
      "채팅은 이 기기에 저장되어, 나중에 다시 업로드하지 않고도 열 수 있어요. 원치 않으시면 “보관하지 않음”을 고르세요.",
    aiButton: "AI에게 묻기",
    faqTitle: "사람들이 자주 묻는 질문",
    faq1Q: "답장이 느려졌다는 건 상대의 관심이 식었다는 뜻인가요?",
    faq1A:
      "그것만으로는 알 수 없어요. 답장이 느려지는 이유는 업무, 시험, 여행, 건강, 스트레스, 혹은 그냥 새로운 휴대폰 습관 등 다양해요. 숫자는 무엇이 언제 바뀌었는지만 보여 줘요. 왜인지는 상대만 알려 줄 수 있어요.",
    faq2Q: "평균 답장 시간은 어떻게 계산하나요?",
    faq2A:
      "두 사람 중 한쪽이 24시간 안에 상대에게 답할 때마다, 두 메시지 사이의 시간을 답장으로 세요. 그 값을 평균 내서 사람마다 보여 드려요. 하루보다 긴 공백은 대신 조용한 구간으로 세어요.",
    faq3Q: "최근에 답장이 느려졌는지 볼 수 있나요?",
    faq3A:
      "이 페이지는 채팅 전체의 평균과 가장 긴 침묵이 언제였는지를 보여 줘요. 메시지 수가 시간에 따라 어떻게 바뀌었는지 보려면 전체 분석기를 여세요. 타임라인에서 첫 메시지부터 마지막 메시지까지 날마다의 메시지를 볼 수 있어요.",
    faq4Q: "내 채팅이 어딘가에 업로드되나요?",
    faq4A:
      "아니요. 이 페이지의 숫자는 브라우저에서, 기기 안에서 계산돼요. 채팅은 나중에 다시 열 수 있도록 이 기기에 저장되며, 언제든 보관하지 않거나 지울 수 있어요. 클라우드 AI를 고른 경우에만, 무료 미리보기를 포함해 익명화된 발췌문이 보내져요. 채팅 참여자의 이름은 바뀌고, 전화번호, 이메일, 링크, 은행 계좌번호(IBAN)는 지워져요. AI 제공업체는 이 데이터로 학습하지 않아요.",
    faq5Q: "이 숫자를 상대에게 보여 줘도 될까요?",
    faq5A:
      "숫자보다는 먼저 내 기분을 이야기해 보시길 권해요. 통계는 비난처럼 들릴 수 있지만, 간단히 “요즘 너랑 얘기를 못 해서 보고 싶었어. 별일 없지?”라고 물으면 솔직한 답을 끌어낼 수 있어요.",
    faq6Q: "어떤 채팅이 되나요?",
    faq6A:
      "iPhone 또는 Android에서 내보낸 WhatsApp 채팅이라면 1:1이든 그룹이든, 어떤 언어든 가능해요. 미디어를 제외하고 내보낸 뒤 .zip 또는 .txt 파일을 이 페이지 상단의 상자에 놓으세요.",
    ctaTitle: "실제로 무엇이 바뀌었는지 확인하세요",
    ctaButton: "내 채팅 확인하기",
    ctaNote: "무료 · 계정 필요 없음 · 기기에서 계산돼요",
    disclaimer:
      "WhatsAnalyze는 독립 프로젝트이며 WhatsApp 또는 Meta와 제휴하지 않았어요. 숫자는 채팅의 패턴을 보여 줄 뿐이에요. 누군가 무엇을 느끼고 의도하는지는 알 수 없으며, 직접 대화하는 것을 대신할 수 없어요.",
  },
  toolsChatHeatmap: {
    seoTitle: "WhatsApp 대화 피크 시간 & 24시간 히트맵 – WhatsAnalyze",
    seoDescription:
      "하루 24시간 동안 WhatsApp 채팅이 언제 가장 활발한지 분석해 보세요. 낮과 밤의 대화 패턴, 가장 바쁜 날을 브라우저에서 100% 비공개로 비교할 수 있어요.",
    ogTitle: "WhatsApp 대화 피크 시간 & 24시간 히트맵 – WhatsAnalyze",
    ogDescription:
      "데이터를 업로드하지 않고 WhatsApp 대화의 피크 시간과 낮·밤 메시지 분포를 알아보세요.",
    heroEyebrow: "무료 WhatsApp 도구",
    heroTitle: "WhatsApp 대화 피크 시간 & 24시간 히트맵",
    heroSubtitle: "가장 활발한 시간대와 밤에 얼마나 대화하는지 확인해 보세요.",
    heroNote: "무료 · 계정 필요 없음",
    reportEyebrow: "활동 지표",
    reportTitle: "24시간 활동 & 히트맵 리포트",
    reportText:
      "브라우저의 로컬 메모리에서 대화의 시간 기록을 바로 계산했어요.",
    metricPeakHour: "대화 피크 시간",
    metricPeakDay: "가장 활발한 날",
    metricDaytime: "낮 활동",
    metricNighttime: "밤 활동",
    captionPeakCount: "피크 시간의 메시지 {count}개",
    captionPeakDayPct: "전체 메시지의 {pct}%",
    captionDayHours: "오전 6:00 – 오후 10:00",
    captionNightHours: "오후 10:00 – 오전 6:00",
    chartTitle: "24시간 메시지 활동 분포",
    chartSubtitle: "시간대별로 보낸 전체 메시지 수",
    participantsTitle: "참여자별 낮·밤 비율",
    participantsCount: "참여자 {count}명",
    colParticipant: "참여자",
    colPeakHour: "피크 시간",
    colDayShare: "낮 비율",
    colNightShare: "밤 비율",
    colTotal: "전체 메시지",
    hookEyebrow: "활동 시간 너머",
    hookTitle: "365일 전체 타임라인과 응답 속도 살펴보기",
    hookText:
      "WhatsAnalyze는 전체 대화를 인터랙티브 차트, 응답 지표, 연간 Wrapped 이야기로 바꿔 드려요. 브라우저에서 100% 비공개예요.",
    hookButton: "전체 WhatsApp 분석기 열기 →",
    hookNote: "즉시 이동 · 다시 업로드할 필요 없음 · 무료",
    stepsEyebrow: "단계별 안내",
    stepsTitle: "채팅의 활동 시간을 분석하는 방법",
    step1Title: "WhatsApp 채팅 내보내기",
    step1Text:
      "채팅을 열고 연락처나 그룹 이름을 탭한 뒤 “채팅 내보내기”를 고르고 “미디어 제외”를 탭하세요.",
    step2Title: "여기에 파일 놓기",
    step2Text:
      "위의 상자에 .txt 또는 .zip 파일을 놓으세요. 시간 기록 분석은 밀리초 단위로 끝나요.",
    step3Title: "24시간 히트맵 보기",
    step3Text:
      "피크 시간, 낮과 밤의 패턴을 확인하고, 누가 밤늦게까지 문자를 보내는지 알아보세요.",
    guideLink: "자세한 WhatsApp 내보내기 안내",
    faqTitle: "자주 묻는 질문",
    faq1Q: "낮과 밤의 시간은 어떻게 정의하나요?",
    faq1A:
      "낮은 오전 6:00부터 오후 10:00(06:00–21:59)까지예요. 밤은 오후 10:00부터 오전 6:00(22:00–05:59)까지예요.",
    faq2Q: "이 도구는 시간대 차이를 보정하나요?",
    faq2A:
      "내보낸 채팅 기록의 시간은 그 내보내기를 만든 기기의 시간대를 따라요.",
    faq3Q: "밤에 가장 많이 문자를 보내는 참여자를 볼 수 있나요?",
    faq3A:
      "네. 분석 표에서 참여자마다 정확한 낮과 밤의 비율을 자세히 볼 수 있어요.",
    faq4Q: "시간 기록이나 채팅 파일이 어떤 서버로든 보내지나요?",
    faq4A:
      "아니요. 모든 계산은 브라우저에서 기기 안에서 이뤄져요. 파일이나 시간 기록은 기기를 떠나지 않아요.",
    ctaTitle: "채팅의 피크 시간을 알아볼 준비가 되셨나요?",
    ctaButton: "지금 대화 시간 분석하기",
    ctaNote: "100% 비공개 · 서버 업로드 없음 · 가입 필요 없음",
    disclaimer:
      "WhatsAnalyze는 독립된 오픈소스 프로젝트이며, WhatsApp 또는 Meta와 제휴하거나 승인, 후원을 받지 않았어요.",
  },
  situationWhatToReply: {
    exampleCtaButton: "채팅 전체 업로드하기",
    exampleStart: "지금 답장 받기",
    forLabel: "누구에게서 왔나요?",
    for_partner: "연인",
    for_friend: "친구",
    for_family: "가족",
    for_work: "직장",
    for_other: "기타",
    exampleWholeChat: "채팅 전체로",
    againText:
      "이 답장은 메시지 하나만 알았어요. 채팅 전체가 있으면 두 사람 사이에 무슨 일이 있었는지, 평소 어떻게 쓰는지 알 수 있어요.",
    wholeChat1: "더 정확해요: 두 사람 사이에 있었던 일을 알아요",
    wholeChat2: "내 말투로: 평소 내가 쓰는 대로 써요",
    wholeChat3: "상대에게 더 잘 맞아요: 상대가 어떻게 반응하는지 알아요",
    upsellTitle: "대신 채팅 전체를 업로드할까요?",
    upsellYes: "네, 채팅 업로드하기",
    upsellNo: "아니요, 이 메시지만",
    pastePro: "Pro로 더 많은 답장",
    pasteAgain: "다른 버전",
    pasteCopied: "복사됨 ✓",
    pasteCopy: "복사",
    pasteDraftToggle: "이미 초안이 있어요",
    pasteMessageLabel: "받은 메시지 (여러 개도 가능)",
    pasteMessagePlaceholder: "여기에 메시지를 붙여넣으세요",
    pasteDraftLabel: "내 초안 (선택)",
    pasteDraftPlaceholder: "하고 싶은 말을 대략",
    pasteButton: "답장 제안 받기",
    mode_paste: "메시지 붙여넣기",
    mode_chat: "채팅 전체",
    chatMessages: "메시지 {n}개",
    chatChange: "변경",
    pasteThinking: "답장을 쓰는 중…",
    pasteNote:
      "보낸 사람 이름, 번호, 이메일, 링크는 먼저 지워져요. 하루 몇 번 무료예요.",
    navLabel: "뭐라고 답장하지?",
    seoTitle: "뭐라고 답장하지? 메시지를 붙여넣고 답장 받기 – WhatsAnalyze",
    seoDescription:
      "받은 메시지를 붙여넣으면 채팅을 내보내지 않아도 바로 답장 제안을 받을 수 있어요. 초안을 함께 적으면 AI가 더 차분하고 분명하게 다듬어 드려요. WhatsApp 채팅 전체를 아는 답장을 원하면 채팅을 놓으세요.",
    ogTitle: "뭐라고 답장하지? 메시지를 붙여넣고 답장 받기",
    ogDescription:
      "받은 메시지를 붙여넣으면 채팅을 내보내지 않아도 바로 답장 제안을 받을 수 있어요. 초안을 함께 적으면 AI가 더 차분하고 분명하게 다듬어 드려요. WhatsApp 채팅 전체를 아는 답장을 원하면 채팅을 놓으세요.",
    heroTitle: "뭐라고 답장하지?",
    heroSubtitle: "메시지를 붙여넣고 바로 보낼 수 있는 답장을 받으세요.",
    offerChat: "{name}님에게 보낼 답장 도움받기",
    offerGroup: "{name}에서 할 답장 도움받기",
    exampleBadge: "예시 · 등장인물은 모두 가상이에요",
    exampleHeading: "답장은 이렇게 될 수 있어요",
    exampleReplyLabel: "추천 답장",
    faqTitle: "답장 도움에 관한 질문",
    privacyLine: "채팅은 브라우저 안에서 읽고 이 기기에만 저장돼요.",
    faq1Q: "이 메시지에 뭐라고 답장하지? AI가 알려 줄 수 있나요?",
    faq1A:
      "네. 받은 메시지를 붙여넣으면 바로 보낼 수 있는 답장과 짧은 이유를 받아요. 초안을 더하면 더 차분하고 분명하게 다듬어 줘요.",
    faq2Q: "무료인가요?",
    faq2A:
      "네. 붙여넣은 메시지에 대한 답장은 매일 몇 번 무료이고, 채팅 전체로 받는 답장도 몇 번 무료예요. Pro(월 {price})는 더 많이 쓸 수 있어요.",
    faq3Q: "내 메시지나 채팅이 업로드되나요?",
    faq3A:
      "붙여넣으면 메시지와 초안만 보내고, 보낸 사람 이름, 번호, 이메일, 링크는 먼저 지워요. 채팅 전체는 브라우저 안에서 읽고, 클라우드 AI에는 익명화한 발췌만 보내요. 제공업체는 이것으로 학습하지 않아요. 이 기기에 남기지 않으려면 “{chat}”에서 “{dontKeep}”을 고르세요.",
    faq4Q: "심각한 내용의 메시지라면요?",
    faq4A:
      "메시지나 초안이 학대, 위협, 자해를 가리키면 답장을 쓰지 않아요. {support}",
    faq5Q: "채팅을 내보내야 하나요?",
    faq5A:
      "아니요. 메시지를 붙여넣으면 바로 답장을 받아요. 내 말투로, 두 사람 사이에 있었던 일을 아는 답장을 원하면 채팅 전체를 올리세요.",
    ctaTitle: "말을 찾고, 그 말을 나의 것으로 만드세요",
    ctaButton: "메시지 붙여넣기",
    disclaimer:
      "WhatsAnalyze는 독립 프로젝트이며 WhatsApp 또는 Meta와 제휴하지 않았어요. 코치의 제안은 성찰을 위한 것이며 전문적인 조언이 아니에요.",
  },
  pageNameMessages: "WhatsApp 메시지 & 줄 수 카운터",
  pageNameWords: "WhatsApp 단어 & 어휘 카운터",
  pageNameHeatmap: "WhatsApp 대화 피크 시간 & 24시간 히트맵",
  // The chat viewer (pages/tools/chat-viewer.vue)
  toolsChatViewer: {
    seoTitle: "WhatsApp 채팅 뷰어: 내보낸 채팅 열기, 읽기, 검색",
    seoDescription:
      "내보낸 WhatsApp 채팅(.txt 또는 .zip)을 열어 앱에서처럼 읽어 보세요. 모든 메시지를 검색하고 사람이나 날짜로 필터링할 수 있어요. 무료이며 기기에서 처리돼요.",
    heroTitle: "내보낸 WhatsApp 채팅 열어서 읽기",
    heroSubtitle:
      ".txt 또는 .zip 파일을 놓으세요. 앱에서처럼 읽고, 검색하고, 원하는 날짜로 이동할 수 있어요.",
    chatLabel: "이 채팅의 메시지",
    search: "채팅 검색",
    clearSearch: "검색어 지우기",
    searching: "검색 중…",
    hits: "{total}개 중 {current}번째",
    noHits: "결과 없음",
    next: "다음 결과",
    previous: "이전 결과",
    showList: "목록 보기",
    hideList: "목록 닫기",
    results: "검색 결과",
    filter: "필터",
    person: "사람",
    everyone: "모두",
    from: "시작일",
    to: "종료일",
    media: "사진 및 동영상",
    links: "링크",
    voice: "음성 메시지",
    documents: "문서",
    show: "메시지 보기",
    clearFilters: "필터 지우기",
    jump: "날짜로 이동",
    count: "메시지 {count}개",
    countFiltered: "메시지 {total}개 중 {count}개",
    wholeChat: "전체 채팅을",
    pdf: "PDF로",
    court: "법원 제출용으로",
    nothing: "“{query}”이(가) 포함된 메시지가 없어요",
    nothingFiltered: "이 필터에 맞는 메시지가 없어요",
    filtersOn: "필터링된 메시지만 검색했어요.",
    voiceNotSearched:
      "음성 메시지 1개는 검색하지 않았어요. 텍스트만 검색할 수 있어요. | 음성 메시지 {n}개는 검색하지 않았어요. 텍스트만 검색할 수 있어요.",
    featuresTitle: "할 수 있는 일",
    feature1Title: "앱에서처럼 읽기",
    feature1Text:
      "메시지가 말풍선으로, 날짜별로 표시돼요. 미디어를 포함해 내보냈다면 사진과 음성 메시지도 볼 수 있어요.",
    feature2Title: "찾던 메시지 찾기",
    feature2Text:
      "일치하는 부분이 표시되고, 보낸 사람과 날짜가 있는 목록에 나와요. 누르면 그 위치로 이동해요.",
    feature3Title: "범위 좁히기",
    feature3Text:
      "한 사람, 특정 기간, 또는 사진, 링크, 음성 메시지, 문서만 볼 수 있어요.",
    faqTitle: "채팅 열기에 대한 질문",
    faq1Q: "WhatsApp 채팅 .txt 파일은 어떻게 여나요?",
    faq1A:
      "위에서 .txt 파일이나 WhatsApp이 저장한 .zip 파일을 그대로 선택하세요. 압축을 풀 필요가 없어요.",
    faq2Q: "사진과 음성 메시지도 볼 수 있나요?",
    faq2A:
      "네, 미디어를 포함해 내보냈다면 볼 수 있어요. 사진과 음성 메시지가 들어 있는 .zip 파일을 선택하세요. 미디어 없이 내보낸 파일에는 텍스트만 있어요.",
    faq3Q: "제 채팅이 업로드되나요?",
    faq3A:
      "아니요. 파일은 브라우저에서 읽어요. 다시 열 수 있도록 채팅은 이 기기에만 저장되고, 언제든지 삭제할 수 있어요.",
    faq4Q: "WhatsApp 채팅만 열 수 있나요?",
    faq4A:
      "아니요. Signal, Telegram, Messenger, Instagram, LINE, KakaoTalk에서 내보낸 파일도 열 수 있어요.",
    guideLink: "WhatsApp 채팅 내보내는 방법",
    ctaTitle: "찾고 있는 메시지를 찾아보세요",
    ctaButton: "내 채팅 열기",
    ctaNote: "100% 비공개 · 서버 업로드 없음 · 회원 가입 불필요",
    disclaimer:
      "WhatsAnalyze는 독립적인 오픈 소스 프로젝트예요. WhatsApp 또는 Meta와 제휴하거나 이들의 승인·후원을 받지 않았어요.",
  },
  // "Question first" (utils/questionFirst.js), a preview behind a switch
  questionFirst: {
    heading: "누군가를 더 잘 이해하고 싶으신가요?",
    whoTitle: "누구와 나눈 채팅인가요?",
    whoText: "그다음 알고 싶은 것을 골라 주세요.",
    who_crush: "좋아하는 사람",
    who_partner: "연인 또는 배우자",
    who_ex: "전 연인",
    who_friend: "친구",
    who_family: "가족",
    who_other: "다른 사람",
    who_group: "그룹 채팅",
    whatTitle: "무엇을 알고 싶으신가요?",
    whatText: "최대 {n}개까지 고를 수 있어요.",
    proAll: "Pro를 쓰면 모든 답변을 바로 받을 수 있어요.",
    youWant: "알고 싶은 것:",
    fileRead:
      "파일은 이 기기에서 읽혀요. AI에게 질문할 때만 채팅 텍스트가 전송돼요.",
    asking: "질문하면 채팅 텍스트가 AI(Anthropic 또는 OpenAI)로 전송돼요.",
    amount:
      "짧은 채팅은 전체 텍스트이고, 더 긴 채팅은 전체에서 고른 발췌문이에요.",
    replaced:
      "그 전에 기기에서 채팅에 글을 쓴 모든 사람의 이름, 전화번호, 이메일, 링크를 바꿔요. 메시지에 나오는 다른 이름은 그대로 남아요.",
    stored: "저희는 채팅을 저장하지 않고, 제공업체도 학습에 사용하지 않아요.",
    saved:
      "채팅은 다시 볼 수 있도록 이 기기에만 저장되고 저희 서버에는 저장되지 않아요. 공유 링크에는 결과의 암호화된 사본만 저장되고 채팅 자체는 저장되지 않아요. 저장된 채팅은 언제든지 삭제할 수 있어요.",
    howTitle: "AI가 읽는 내용",
    cloudCon:
      "채팅 텍스트가 기기 밖으로 나가요. AI 제공업체(Anthropic 또는 OpenAI)가 처리해요",
    choose:
      "클라우드 AI는 어떤 휴대폰에서든 작동하고 가장 깊이 있는 답변을 줘요.",
    choosePrivate:
      "아무것도 기기 밖으로 나가지 않기를 원하시나요? 아래의 비공개 모드를 사용하세요.",
    free_pro:
      "무료 답변 {n}개를 모두 사용했어요. 다음 답변에는 Pro가 필요해요.",
    free_tomorrow: "다음 무료 답변은 내일 받을 수 있어요.",
    free_tomorrowLast: "마지막 무료 답변은 내일 받을 수 있어요.",
    free_first: "오늘 답변 하나가 무료예요. 다음은 내일, 마지막은 모레예요.",
    free_second: "오늘 답변 하나가 무료이고, 내일 하나 더 무료예요.",
    free_last: "오늘 답변 하나가 무료예요. 마지막 무료 답변이에요.",
    uses: "이 질문을 하면 오늘의 무료 답변을 사용해요. 다음 무료 답변은 내일이에요.",
    usesLast:
      "이 질문을 하면 마지막 무료 답변을 사용해요. 그다음부터는 Pro가 필요해요.",
    nowWithPro: "Pro를 쓰면 지금 질문할 수 있어요.",
    alsoList: "목록에 있는 다른 질문",
    messagesTitle: "시간에 따른 메시지",
    messagesNote: "하루 메시지 수이며 기기에서 계산했어요.",
    startsTitle: "누가 먼저 연락하나요",
    startsNote:
      "6시간 이상 조용한 뒤 각자 시작한 대화 수예요. 기기에서 계산했어요. 첫 번째와 마지막 점은 다른 점보다 짧은 기간일 수 있어요.",
    startsLine: "{name}님이 대화 {all}개 중 {n}개를 시작했어요.",
    repliesTitle: "각자의 답장 속도",
    repliesNote: "24시간 이내의 일반적인 답장 시간이에요. 기기에서 계산했어요.",
    repliesLine: "{name}님: 보통 {time}",
    needsOwnChat:
      "이 질문에는 내 채팅이 필요해요. 샘플의 답변은 미리 작성된 것이에요.",
    chartOnly: "이것만으로는 질문에 답할 수 없어요. AI는 메시지 자체도 읽어요.",
    aiReads: "답하기 위해 AI가 메시지 자체를 읽어요.",
    seeMine: "내 답변 보기",
    getMine: "답변 받기",
    getFree: "오늘의 무료 답변 받기",
    getPro: "Pro로 지금 답변 받기",
    needsYours: "내 채팅 필요",
    freeToday: "오늘 무료",
    freeTomorrow: "내일 무료",
    withPro: "Pro로 가능",
    askThis: "지금 이 질문 하기",
    notNow: "나중에",
    sampleCan: "샘플이 답할 수 있는 질문",
    seeAnswer: "답변 보기",
    yourQuestions: "내 질문",
    answered: "✓ 답변 완료",
    open: "답변 전",
    androidShare:
      "<span>공유 화면에서 파일을 <b>Google 드라이브</b> 등에 저장하거나 <b>이메일</b>로 나에게 보내세요.</span>",
    androidInstall:
      "선택 사항: Chrome 메뉴에서 WhatsAnalyze를 홈 화면에 추가하면 다음부터 채팅을 바로 공유할 수 있어요.",
    q1: "내 메시지 중 상대방을 가장 기쁘게 한 것은 무엇인가요?",
    q1_name: "내 메시지 중 {name}님을 가장 기쁘게 한 것은 무엇인가요?",
    q2: "상대방이 나에게 호감이 있나요?",
    q2_name: "{name}님이 나에게 호감이 있나요?",
    q4: "상대방의 관심이 식어 가고 있나요?",
    q4_name: "{name}님의 관심이 식어 가고 있나요?",
    q6: "상대방을 어떻게 놀라게 해 줄 수 있을까요?",
    q6_name: "{name}님을 어떻게 놀라게 해 줄 수 있을까요?",
    q7: "우리는 어떻게 하면 더 잘 대화할 수 있을까요?",
    q7_name: "{name}님과 나는 어떻게 하면 더 잘 대화할 수 있을까요?",
    q8: "우리는 무엇 때문에 계속 싸우고, 어떻게 멈출 수 있을까요?",
    q8_name:
      "{name}님과 나는 무엇 때문에 계속 싸우고, 어떻게 멈출 수 있을까요?",
    q11: "여기서 무엇을 배우고 어떻게 다르게 할 수 있을까요?",
    q12: "어떻게 하면 상대방과 다시 만날 수 있을까요?",
    q12_name: "어떻게 하면 {name}님과 다시 만날 수 있을까요?",
    q13: "상대방에게 다시 연락해야 할까요?",
    q13_name: "{name}님에게 다시 연락해야 할까요?",
    q14: "언제부터 잘못되기 시작했나요?",
    q15: "우리 우정은 무엇이 특별한가요?",
    q15_name: "{name}님과 나의 우정은 무엇이 특별한가요?",
    q16: "이 우정은 일방적인가요?",
    q16_name: "{name}님과 나의 우정은 일방적인가요?",
    q17: "상대방이 나에게 짜증이 났나요?",
    q17_name: "{name}님이 나에게 짜증이 났나요?",
    q18: "어떻게 하면 상대방과 더 가까워질 수 있을까요?",
    q18_name: "어떻게 하면 {name}님과 더 가까워질 수 있을까요?",
    q19: "우리는 어디에서 서로 오해하나요?",
    q19_name: "{name}님과 나는 어디에서 서로 오해하나요?",
    q21: "상대방은 나를 정말 어떻게 생각하나요?",
    q21_name: "{name}님은 나를 정말 어떻게 생각하나요?",
    q22: "걱정해야 할 것이 있나요?",
    q23: "상대방에게 어떤 선물이 좋을까요?",
    q23_name: "{name}님에게 어떤 선물이 좋을까요?",
    q25: "어떻게 하면 더 잘 소통할 수 있을까요?",
    q31: "누가 그룹을 살아 있게 하나요?",
    q32: "그룹에서 나는 어떤 역할인가요?",
    q33: "여기서 누가 가장 잘 지내나요?",
    q34: "그룹이 점점 조용해지고 있나요?",
    otherLabel: "누구인가요? (선택 사항)",
    nothing: "특별히 없음",
    peopleTitle: "누가 얼마나 쓰나요",
    peopleNote: "사람별 메시지 수이며 기기에서 계산했어요.",
  },
};
