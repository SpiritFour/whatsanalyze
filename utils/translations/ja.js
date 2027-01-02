export default {
  seo: {
    aboutDescription:
      "WhatsAnalyzeを作っているのは大学時代の友人グループです。チャットを端末上で読み取るチャット分析ツールを作りました。",
    homeTitle: "AIでWhatsAppチャットを分析 – 無料の統計 – WhatsAnalyze",
    homeDescription:
      "WhatsAppチャットの統計を無料で。誰がよく書くか、いつ話すか、よく使う言葉や絵文字まで、ブラウザ内で作成します。そのあとAIに質問するか、PDFとして保存できます。",
    exportGuideTitle:
      "WhatsAppのチャットを書き出す方法：iPhone、Android、Web、PDF",
    exportGuideDescription:
      "iPhone、Android、WhatsApp Web、Windows、Macで、数タップでチャットを書き出せます。「チャットを書き出す」の動作、相手への通知の有無、見当たらないときの対処法。",
    pdfGuideTitle: "WhatsAppのチャットをPDFに書き出す – 保存も印刷も、写真つき",
    pdfGuideDescription:
      "書き出したWhatsAppのチャットを、すべてのメッセージ、写真、チャット統計つきのPDFに変換します。ブラウザ内で作成され、アップロードはされません。無料プレビューあり。",
    signalTitle: "WhatsAnalyze - WhatsAppからSignalへの乗り換え方法",
    signalDescription:
      "WhatsAppからSignalに乗り換え、グループチャットを移行し、バックアップを作成する方法。",
    signalGuideTitle:
      "iPhoneやAndroidでSignalのチャットを書き出す方法 – ステップごとに解説",
    signalGuideDescription:
      "Signalでチャットを書き出せるようになりました。iPhoneとAndroidでの方法を、メディアの有無を含めて解説し、統計、AIによる読み取り、PDFのために書き出しを開く方法も紹介します。",
    signalAnalyzerTitle:
      "Signalチャット分析 – 無料の統計、AI、PDF – WhatsAnalyze",
    signalAnalyzerDescription:
      "Signalのチャット書き出しファイルを開きましょう：誰がよく書くか、いつ話すか、よく使う言葉や絵文字。AIに質問するか、PDFを作成できます。書き出したデータは端末内に残り、クラウドAIは任意です。",
  },
  signalPages: {
    navAnalyzer: "Signalチャット分析",
    dropTitle: "Signalの書き出しファイルをここにドロップ",
    checkedNote: "手順の最終更新日：{date}",
    nextTitle: "次に見たい内容を選択",
    nextText:
      "Signalはすべてのチャットをまとめて書き出します。ブラウザでファイルを開き、分析するチャットを1つ選んでください。元のmain.jsonlやZIPは非公開のまま保管してください。チャットを選んでも、他のチャットは削除されません。",
    ctaNote: "ブラウザで読み込み · .zipまたはmain.jsonl · 無料の統計",
  },
  exportGuidePage: {
    compareEyebrow: "ほかのツール",
    compareTitle: "WhatsAnalyzeとほかのツールの比較",
    compareText:
      "書き出したあと、これらのツールも検討する人が多くいます。それぞれが何を読み込むか、チャットが端末に残るか、何が得られるか、費用はいくらかをまとめました。",
    compareBrandonLink: "WhatsAnalyzeとWhat Brandon Thinksの詳しい比較",
    compareSourceLead: "各ツールの公式ページより（{date}確認）：",
    compare: {
      reads: {
        label: "読み込むもの",
        us: "WhatsApp本体の書き出しファイル（.zipまたは.txt）",
        exporter:
          "主にスマホのWhatsAppデータベース（Androidは鍵も必要）、またはパソコンで作ったiPhoneのバックアップ",
        chatgpt: "アップロードした書き出しファイル",
        brandon: "アップロードした書き出しファイルか画面収録",
        chatstats: "アップロードした書き出しファイル",
      },
      local: {
        label: "チャットが端末に残る",
        us: "はい。クラウドAIを選んだ場合のみ、匿名化された抜粋が送られ、AnthropicまたはOpenAIが処理します",
        exporter: "はい：自分のパソコンで実行します",
        chatgpt:
          "いいえ：OpenAIにアップロードされます。Free・Plus・Proでは、オフにしない限りモデルの学習に使われることがあります",
        brandon:
          "いいえ：同社のサーバーにアップロードされ、最後のレポートから7日以内に削除されます",
        chatstats:
          "いいえ：同社のサーバーにアップロードされます。AI要約はClaude、GPT、Grokによるもの",
      },
      gets: {
        label: "得られるもの",
        us: "統計、チャットについてのAIの回答、チャットのPDF、証拠用PDF",
        exporter: "チャット履歴（HTML、JSON、テキスト）",
        chatgpt: "チャットについて質問したことへの回答",
        brandon: "チャットについてのAIの意見をまとめたレポート",
        chatstats: "統計、アクティビティのヒートマップ、AI要約",
      },
      price: {
        label: "料金",
        us: "統計と端末内AIは無料。PDFは{pdfPrice}（買い切り）、Proは月{proPrice}",
        exporter: "無料のオープンソース（MITライセンス）",
        chatgpt: "Freeプラン：1日3ファイルまでアップロード可",
        brandon: "一律の価格なし：国とチャットにより異なり、支払い前に表示",
        chatstats: "無料：チャット3件までアップロード可。有料プランは月$5から",
      },
    },
    heroCta: "すでに書き出し済みですか？ チャットを開く",
    checkedNote: "WhatsAppのヘルプセンターと照合した手順（{date}確認）",
    phoneTitle: "iPhoneとAndroidでの手順",
    explainerCta: "ファイルはありますか？ ここで開く",
    computerLink: "パソコンで使う場合？ WhatsApp Web、Windows、Macの手順",
    nextEyebrow: "次のステップ",
    nextTitle: "書き出したデータをここで開く",
    nextText:
      "下に.zipまたは.txtファイルをドロップしてください。ブラウザ内で読み込まれ、クラウドAIに質問するかチャットを共有しない限り、端末の外に出ません。そのあと、見たい内容を選んでください。",
    cardOpen: "開く",
    cardContinue: "このチャットで続ける",
    cardStatsTitle: "チャット統計",
    cardStatsText:
      "誰がよく書くか、いつメッセージを送るか、よく使う言葉や絵文字。無料です。",
    cardAiTitle: "AIによるチャット分析",
    cardAiText:
      "チャットについての質問にAIが答えます：どちらがより努力しているか、雰囲気、繰り返し出てくる話題など。端末内で、またはクラウドで匿名化して処理されます。",
    cardPdfTitle: "チャットをPDFで",
    cardPdfText:
      "会話全体を印刷可能なPDFにします。書き出し時にメディアを含めていれば写真も入ります。無料プレビューあり。フルPDFは{price}の買い切りです。",
    cardCourtTitle: "証拠用PDF",
    cardCourtText:
      "行番号、正確なタイムスタンプ、SHA-256のフィンガープリントつき。弁護士や裁判所向けです。",
    ctaTitle: "書き出しファイルはありますか？ ここで開きましょう",
    ctaButton: "チャットファイルを開く",
    ctaNote: "ブラウザで読み込み · .zipまたは.txt · 無料の統計",
  },
  pdfPage: {
    navLabel: "WhatsAppのチャットをPDFに",
    heroTitle: "WhatsAppのチャットをPDFに書き出す",
    heroSubtitle: "スマホで見たままのチャットを、そのままPDFに。",
    heroCta: "PDFを作成",
    heroNote: "無料プレビュー · フルPDFは{price}（1回払い） · アカウント不要",
    exampleAlt: "サンプルのWhatsAppチャットから作成したPDFのページ",
    uploadTitle: "書き出しファイルをドロップして、PDFを入手",
    uploadText:
      "WhatsApp、Signal、Telegram、Facebook Messenger、Instagram、LINE、KakaoTalkのチャット書き出しファイルを開けます。PDFはブラウザ内で作成されます。",
    guideLink: "まだ書き出していませんか？ WhatsAppのチャットの書き出し方",
    contentsEyebrow: "内容",
    contentsTitle: "いつものチャットのままのPDF",
    card1Title: "会話全体",
    card1Text:
      "すべてのメッセージを、送信者、日付、時刻とともに順番どおりに。メディアを含めて書き出していれば、写真もそれぞれのメッセージの横に入ります。",
    card2Title: "スマホの見た目そのまま",
    card2Text:
      "iPhoneかAndroidか、ライトかダークかを選べます。吹き出し、日付の区切り、時刻がおなじみの見た目になります。",
    card3Title: "紙に印刷するための設計",
    card3Text:
      "インクを節約する印刷用スタイル、すべてのページのページ番号、チャットをプリンターにそのまま送る印刷ボタン。",
    stepsTitle: "3つのステップ",
    step1Title: "チャットを書き出す",
    step1Text:
      "WhatsAppでチャットを開き、「チャットを書き出す」を選びます。PDFに写真を載せたい場合は、「メディアを含める」を選んでください。",
    step2Title: "ここにドロップ",
    step2Text:
      ".zipまたは.txtがブラウザで開きます。アップロードは行われません。",
    step3Title: "PDFをダウンロード",
    step3Text:
      "最初の100件のメッセージのプレビューは無料です。チャット全体は{price}（1回払い）です。",
    courtEyebrow: "弁護士・裁判所向け",
    courtTitle: "チャットを証拠として使う必要がありますか？",
    courtText:
      "証拠用PDFは、白黒のシンプルな書き起こしです。行番号、正確なタイムスタンプ、書き出しファイルのSHA-256フィンガープリント、証拠一覧が含まれます。",
    courtButton: "証拠用PDF",
    faqTitle: "PDFについてのよくある質問",
    faq1Q: "WhatsAppはチャットをPDFで書き出せますか？",
    faq1A:
      "いいえ。WhatsAppはチャットを.zipまたは.txtファイルで書き出します。WhatsAnalyzeは、そのファイルをブラウザ内でPDFに変換します。",
    faq2Q: "無料ですか？",
    faq2A:
      "最初の100件のメッセージのプレビューは無料です。チャット全体のフルPDFは{price}（1回払い）です。Proの契約者は、何度でもダウンロードできます。",
    faq3Q: "チャットがどこかにアップロードされますか？",
    faq3A:
      "いいえ。ファイルの読み込みとPDFの作成はブラウザ内で行われます。フルPDFの支払いはStripeを通じて行われますが、チャットのデータは含まれません。",
    faq4Q: "写真は含まれますか？",
    faq4A:
      "はい。メディアを含めてチャットを書き出していれば、写真が対応するメッセージの横に表示されます。メディアなしで書き出すと、テキストのみのPDFになります。",
    faq5Q: "グループチャットやiPhoneでも使えますか？",
    faq5A:
      "はい。1対1でもグループでも、iPhone、Android、WhatsApp Web、Windows、Macから書き出したチャットに対応しています。",
    faq6Q: "WhatsAppのチャットを印刷するには？",
    faq6A:
      "チャットを書き出し、ここでファイルを開いて「印刷」を選びます。PDFと同じページが印刷されます。最初の100件のメッセージは無料で印刷でき、インクを節約するスタイルは紙向けに作られています。",
    faq7Q: "スマートフォンでWhatsAppのチャットをPDFに保存するには？",
    faq7A:
      "WhatsAppでチャットを開き、「チャットを書き出す」を選んでファイルをスマートフォンに保存します。次に、スマートフォンのブラウザでこのページを開き、ファイルを選んでPDFを保存します。アプリは必要ありません。",
    ctaTitle: "チャットをPDFで",
    ctaButton: "PDFを作成",
    ctaNote: "無料プレビュー · ブラウザ内で作成",
    analysisLink: "グラフや統計も必要ですか？ 分析PDFを入手",
  },
  pdfTool: {
    styleTitle: "スタイル",
    style: {
      iphone_light: "iPhone ライト",
      iphone_dark: "iPhone ダーク",
      android_light: "Android ライト",
      android_dark: "Android ダーク",
      ink: "インク節約",
      custom: "カスタム",
      romance: "ロマンス",
      vintage: "ヴィンテージ",
      midnight: "ミッドナイト",
      pastel: "パステル",
      contrast: "ハイコントラスト",
    },
    adjustTitle: "調整",
    pointOfView: "表示の視点",
    pointOfViewHint:
      "どちらのスマホで見ているかを示します。その人のメッセージは右側に表示されます。",
    textSize: "文字サイズ",
    size: {
      s: "S",
      m: "M",
      l: "L",
    },
    showTimes: "時刻を表示",
    showMedia: "写真を表示",
    showNames: "メッセージの上に名前を表示（グループチャット）",
    printPreparing: "準備中…",
    printOpen: "PDFを開いて印刷",
    print: "印刷",
    printHint:
      "無料プレビュー（最初の100件）を、PDFとまったく同じように印刷します。",
    printHintFull: "チャット全体を、PDFとまったく同じように印刷します。",
    previewRange: "{total}件中 {start}〜{end}件目",
    previewMedia: "最初の写真またはボイスメモ",
    previewPrevious: "前へ",
    previewNext: "次へ",
    subtitle: "{count}件のメッセージ · {from} – {to}",
    previewNotice:
      "プレビュー：{total}件中{shown}件を表示しています。フルPDFにはすべて含まれます。",
    mediaNotLoaded:
      "写真は表示されていません。このチャットはメディアなしで復元されました。写真を含めるには、書き出しファイルをもう一度ドロップしてください。",
    // An importer's placeholders for media it can't carry (LINE, KakaoTalk).
    media: {
      photo: "写真（省略）",
      video: "動画（省略）",
      voice: "ボイスメッセージ（省略）",
      sticker: "スタンプ（省略）",
      gif: "GIF（省略）",
      file: "ファイル（省略）",
      contact: "連絡先（省略）",
      deleted: "メッセージの送信を取り消しました",
    },
    cover: {
      eyebrow: "{app}のチャット",
      messages: "件のメッセージ",
      days: "日間",
      people: "人",
      badge: "無料プレビュー · 最初の{count}件",
      footer:
        "WhatsAnalyzeでブラウザ内に作成。作成のためにチャットはアップロードされていません。",
    },
    outro: {
      title: "ここまでがプレビューです",
      missingLabel: "このプレビューに含まれていないメッセージがさらにあります",
      progress: "{total}件中{shown}件を表示",
      ctaTitle: "チャット全体をPDFで入手",
      ctaText:
        "すべてのメッセージとすべての写真を、選んだスタイルで。{price}（1回払い）。アカウントも定期購読も不要です。",
      moreTitle: "WhatsAnalyzeのその他の機能",
      analysisTitle: "チャット分析",
      analysisText:
        "誰がよく書くか、いつ話すか、絵文字とお気に入りの言葉を、グラフで表示します。",
      aiTitle: "AIチャット分析",
      aiText:
        "チャットが関係について何を語っているかを尋ね、率直な答えを得られます。",
      courtTitle: "証拠用PDF",
      courtText:
        "正確なタイムスタンプとSHA-256フィンガープリントつきの行番号付き書き起こし。弁護士や裁判所向けです。",
      wrappedTitle: "WhatsApp Wrapped",
      wrappedText:
        "一年間のチャットを、そこに登場する人たちと共有できるストーリーにします。",
      privacy:
        "このPDFはブラウザ内で作成されました。作成のためにチャットはアップロードされていません。",
    },
    design: {
      pro: "Pro",
      proNote:
        "Proのデザインは、試せるように表示されています。フルPDFを購入すると、PDFにデザインが反映されます。",
      colorsTitle: "色",
      color: {
        page: "背景",
        bubbleIn: "相手のメッセージ",
        bubbleOut: "自分のメッセージ",
        accent: "アクセント",
      },
      backgroundTitle: "背景",
      pattern: {
        none: "なし",
        dots: "ドット",
        hearts: "ハート",
        stars: "星",
        grid: "グリッド",
        waves: "波線",
        confetti: "紙吹雪",
        photo: "お好みの写真",
      },
      choosePhoto: "写真を選択",
      dim: "写真を薄くする",
      coverTitle: "表紙",
      backgroundPeek: "ハート、星、波線、またはお好みの写真",
      avatarsPeek: "頭文字の代わりに相手の写真を表示",
      coverPeek: "タイトル、献辞、色、写真",
      coverHeading: "タイトル",
      coverDedication: "献辞",
      coverDedicationPlaceholder: "結婚5周年に",
      coverColor: "表紙の色",
      coverColorReset: "スタイルの色を使う",
      coverPhoto: "表紙の写真",
      coverPhotoUpload: "写真をアップロード",
      coverFaces: "プロフィールの丸いアイコン",
      coverFacesHint: "頭文字、または選んだプロフィール写真",
      coverFacesChoose: "プロフィール写真を選ぶ →",
      removePhoto: "写真を削除",
      coverPreviewLabel: "表紙",
      fontTitle: "フォント",
      avatarsTitle: "プロフィール写真",
      avatarsHint:
        "チャット上部の丸いアイコンに、頭文字の代わりに表示されます。",
      avatarChoose: "選択",
      avatarUpload: "{name}のプロフィール写真を選択",
      avatarRemove: "{name}のプロフィール写真を削除",
      bookCompact: "コンパクト",
      bookCompactHint:
        "メッセージが少ない月は、同じページに続けて表示されます。",
      proDownloadNote:
        "このデザインにはProのオプションが含まれています。無料プレビューのPDFは標準の見た目で印刷され、フルPDFにはあなたのデザインが反映されます。",
      fontsHidden:
        "このチャットの文字に対応していないフォントは非表示になるため、印刷時に文字が抜けることはありません。",
      font: {
        default: "標準",
        serif: "ブック体",
        rounded: "丸ゴシック",
        typewriter: "タイプライター",
      },
      book: "ブック形式のレイアウト",
      bookHint: "月ごとに章を分け、各ページに月を表示します。",
    },
    hideSystem: "WhatsAppのお知らせ（参加、不在着信、暗号化の通知）を非表示",
    analysisPages: "分析ページ：グラフと豆知識",
    analysis: {
      title: "数字で見るチャット",
      perDay: "1日あたりのメッセージ数",
      busiestDay: "最も活発な日",
      busiestHour: "最も活発な時間帯",
      perPerson: "人ごとのメッセージ数",
      timeline: "期間ごとのメッセージ数",
      timeOfDay: "時間帯別のメッセージ数",
      weekdays: "曜日別のメッセージ数",
      funFacts: "豆知識",
      words: "単語",
      wordsPerMessage: "1メッセージあたりの単語数",
      uniqueWords: "異なる単語",
      longestMessage: "最も長いメッセージの文字数",
      others: "その他",
    },
    paper: "用紙",
    paperSize: {
      a4: "A4",
      letter: "レター",
      a5: "A5",
    },
    dateRange: "期間を指定",
    dateFrom: "開始",
    dateTo: "終了",
    dateReset: "全期間",
    dateLastMonth: "先月",
    dateLast3Months: "過去3か月",
    dateLastYear: "昨年",
    resetDesign: "すべての設定をリセット",
    tabs: {
      look: "見た目",
      design: "デザイン",
      content: "内容",
    },
    layoutTitle: "テキストと用紙",
    empty:
      "この期間にはメッセージがありません。別の期間、または全期間を選ぶと、チャットが表示されます。",
    tabsLabel: "設定",
    previewTabsLabel: "プレビュー",
    previewRegion: "チャットのプレビュー",
  },
  subscribePage: {
    title: "AIがチャットで見つけたすべてを見る",
    subtitle:
      "Proなら、すべてのチャットのAIによる完全な読み取りが開きます。すべての人物、すべてのパターン、すべての瞬間。AIコーチと、無制限のフルチャットPDFつき。",
    activeTitle: "サブスクリプションは有効です",
    activeSubtext:
      "すべての機能と、無制限のPDFダウンロードをご利用いただけます。",
    subscriptionIdLabel: "サブスクリプションID",
    emailLabel: "登録メールアドレス",
    validUntilLabel: "有効期限",
    openAnalyzer: "チャット分析を開く",
    continueBack: "中断したところから再開",
    returning: "準備が整いました。元の画面に戻ります…",
    returningToPdf: "準備が整いました。PDFを作成する画面に戻ります…",
    openWrapped: "WhatsApp Wrappedを開く",
    managePortal: "サブスクリプションを管理",
    openingPortal: "開いています...",
    logout: "ログアウト",
    logoutConfirm: "本当にログアウトしますか？",
    activating:
      "お支払いを確認しました。サブスクリプションを有効にしています。数秒かかります。",
    linkErrorHint:
      "下から更新するか、領収書記載のメールアドレスとサブスクリプションIDで再度確認してください。",
    planTier: "Proアクセス",
    firstMonth: "初月",
    followOn: "その後は月額{price}",
    billing: "お支払い",
    monthly: "月払い",
    yearly: "年払い",
    yearlySave: "最大{percent}%お得",
    perYear: "/ 1年間",
    yearlyNote:
      "月あたり{month}、月払いより{percent}%お得。1年後は、解約するまで月額{price}です。",
    planLabel: "プラン",
    ultraTitle: "最も高性能なAI",
    ultraText:
      "Proのすべてに加え、1日{n}回のAI分析とコーチの回答。毎日最初の{strong}回の分析は、最も高性能なAIモデルが書きます。",
    ultraCta: "Ultraにする",
    upgradeTitle: "最初の1か月は{price}でUltraをお試し",
    upgradeText:
      "Pro会員は{off}割引、その後は月額{price}。Proは支払い済みの月の終わりに終了し、更新されません。",
    fromAiTitle: "AIによる読み取りが待っています",
    fromAiText:
      "購読すると、すぐに読み取りへ戻れます。完全なレポートはすぐに作成されます。",
    fromPdfTitle: "PDFが待っています",
    fromPdfText:
      "購読すると、すぐにチャットへ戻れます。フルPDFはすぐに作成されます。",
    aiReadingTitle: "AIによるフルの読み取り",
    aiReadingText:
      "無料プレビューでは伏せられている、すべての人物のプロフィールと、すべてのパターン、話題、瞬間。読み込むすべてのチャットが対象です。",
    aiCoachTitle: "AIコーチ",
    aiCoachText:
      "チャットについてフォローアップの質問をしたり、返信の内容を相談したりできます。読み取りとコーチの回答を合わせて、1日最大{n}回です。",
    pdfTitle: "無制限のフルチャットPDF",
    pdfText:
      "すべてのメッセージと、その日付・時刻を含む全期間のチャット履歴を、保存や印刷用に。必要なだけ作成できます。",
    wrappedTitle: "WhatsApp Wrappedの完全版",
    wrappedText:
      "すべてのWrappedスライド、感情分析、よく使うフレーズ、共有できるストーリーをご利用いただけます。",
    wrappedAiTitle: "Wrapped用のAIカード{cards}枚",
    wrappedAiText:
      "あなたを絵文字にすると、今年のベストメッセージ、1年を映画にしたら。AIがあなたのチャットから書きます。作成するすべてのWrappedで使えます。",
    privacyTitle: "設計段階からプライバシー重視",
    privacyText:
      "チャットはブラウザ内で読み込まれます。AIに送る前に、チャット参加者の名前、電話番号、メールアドレス、リンクを置き換えます。メッセージ内のほかの名前はそのまま残ります。チャットは保存せず、AIプロバイダーはそれを学習に使用しません。",
    compareTitle: "無料プレビューかPro",
    compareFree: "無料プレビュー",
    comparePro: "Pro",
    compareChartsFree: "グラフ",
    compareTitlesFree: "見出し",
    compare_people: "登場人物",
    compare_dynamics: "やり取りのスタイル",
    compare_topics: "話している内容",
    compare_highlights: "印象的な瞬間",
    compare_coach: "AIコーチ",
    compare_pdf: "フルチャットPDF",
    compareAll: "すべて",
    compareCoachFree: "1日数回の返信",
    compareCoachPro: "1日最大{n}回",
    comparePdfFree: "1件{price}",
    comparePdfPro: "無制限",
    redirecting: "Stripeに移動しています...",
    secureTag: "🔒 Stripeの256ビット暗号化決済。いつでも解約できます。",
    restoreTitle: "既存のアクセスを復元・確認",
    restoreText:
      "すでに購読していますか？ 領収書メールのメールアドレスとサブスクリプションIDを入力して、このデバイスで有効にしてください。Stripeへの切り替え前のサブスクリプションもご利用いただけます。その場合は、I-で始まるPayPal IDを使用してください。",
    emailFieldLabel: "メールアドレス",
    verifying: "確認中...",
    verifyCta: "アクセスを確認",
    forgotIdLink: "サブスクリプションIDをお忘れですか?メールで送る",
    forgotIdNeedEmail:
      "上にメールアドレスを入力してから、もう一度「サブスクリプションIDをお忘れですか?」をタップしてください。",
    forgotIdSent:
      "このメールアドレスのサブスクリプションが見つかった場合、IDとログインリンクを送信しました。迷惑メールフォルダもご確認ください。",
    forgotIdTooMany:
      "リクエストが多すぎます。1時間後にもう一度お試しください。",
    verifySuccess: "サブスクリプションを確認できました！",
    errorMissingFields:
      "メールアドレスとサブスクリプションIDの両方を入力してください。",
    errorVerifyFailed: "サブスクリプションを確認できませんでした。",
    errorUnexpected: "予期しないエラーが発生しました。",
    errorCheckout: "決済を開始できません。もう一度お試しください。",
    errorPortalMissing:
      "メールアドレスまたはサブスクリプションIDがありません。",
    errorPortalFailed: "お客様ポータルを開けませんでした。",
  },
  // The choices above the court PDF (components/tools/CourtDocumentOptions.vue)
  courtOptions: {
    title: "どの部分が必要ですか？",
    whole: "チャット全体",
    period: "期間を指定",
    tip: "前後の数日も含めると、話の流れが伝わります。",
    count: "{count}件のメッセージ",
    countOne: "1件のメッセージ",
    pages: "{messages}、約{pages}ページ",
    reversed: "開始日が終了日より後になっています。",
    empty:
      "この期間にメッセージはありません。このチャットは{from}から{to}までです。",
    all: "この期間はチャット全体を含みます。",
    excerptNote:
      "文書には抜粋であることが記載されます。メッセージの番号はチャット全体の番号のままです。",
    language: "文書の言語",
    languageHint: "メッセージは元の言語のままです。",
  },
  courtEvidence: {
    videoLabel: "WhatsAppのチャットが行番号付きPDFになるまで",
    videoNote:
      "AIで生成した動画です（音声は英語、日本語字幕付き）。登場人物は実在しません。",
    mediaNotLoaded:
      "メディアファイルは読み込まれていません。このチャットは、メッセージのみを保持するこのブラウザのセッションから復元されました。証拠の一覧に含めてハッシュ化できるよう、.zipの書き出しファイルをもう一度ドロップしてください。",
    seoTitle: "WhatsAppチャットを裁判の証拠に：番号付きPDFとSHA-256",
    seoDescription:
      "WhatsAppのチャットをPDFの記録に。行番号、正確な日時、SHA-256フィンガープリント入りの表紙、証拠一覧付き。プレビュー無料、アップロード不要。",
    heroEyebrow: "裁判に使えるチャットの書き出し",
    heroTitle:
      '<span class="landing-hero__title-line">あなたのチャット。</span><span class="landing-hero__title-line">白黒で。</span>',
    heroSubtitle:
      "すべてのメッセージ、送信者、タイムスタンプを時系列で1つのPDFに。",
    heroCta: "PDFを作成",
    heroNote: "無料プレビュー · アカウント不要 · サーバーにアップロードなし",
    heroFeature1: "行番号",
    heroFeature2: "正確な日時",
    heroFeature3: "SHA-256フィンガープリント",
    heroFeature4: "証拠一覧",
    heroFeature5: "表紙",
    exampleBadge: "サンプル文書 · AlexとSamは架空の人物です",
    uploadTitle: "書き出しファイルをドロップして、PDFをダウンロード。",
    pillar1Title: "データは端末の外に出ません",
    pillar1Text:
      "チャットはブラウザ内で処理されます。メッセージがサーバーに送られることはありません。",
    pillar2Title: "完全で時系列順",
    pillar2Text:
      "すべてのメッセージを、送信者とタイムスタンプつきで順番どおりに。スクリーンショットの寄せ集めではありません。",
    pillar3Title: "数分で完成",
    pillar3Text:
      "チャットを書き出し、ファイルをドロップして、文書をダウンロード。アカウントは不要です。",
    docEyebrow: "文書",
    docTitle: "すべてのメッセージ。すべてのタイムスタンプ。",
    docText:
      "裁判所では、誰がいつ何を書いたかを確認する必要があります。スクリーンショットは疑問を持たれやすいですが、順序の整った書き起こしはそうではありません。",
    docCard1Title: "時系列順",
    docCard1Text:
      "最初の日から最後の日まで、メッセージが実際に送られた順番どおりに並びます。",
    docCard2Title: "すべてのメッセージに送信者と時刻",
    docCard2Text:
      "各項目に番号が付き、送信者が示され、日時は書き出したファイルのとおりに記載されます。",
    docCard3Title: "印刷に対応したA4ページ",
    docCard3Text:
      "ページ分けされたPDFなので、印刷、ファイリング、審理での参照が簡単です。",
    docCard4Title: "SHA-256で検証可能",
    docCard4Text:
      "表紙には書き出しファイルとすべての添付ファイルのフィンガープリントが記載されるため、誰でも改ざんがないことを確認できます。",
    casesEyebrow: "重要な場面のために",
    casesTitle: "チャットが証拠になるとき。",
    casesText: "WhatsAnalyzeのPDFは、すでに実際の手続きで提出されています。",
    case1Title: "嫌がらせと脅迫",
    case1Text:
      "接近禁止命令や刑事告訴のために、繰り返されたメッセージや通話を記録します。",
    case2Title: "離婚と親権",
    case2Text: "家庭裁判所で、合意、出来事、会話を文脈つきで示します。",
    case3Title: "実在する関係",
    case3Text:
      "結婚が書類上だけでなく日々営まれていることを示します。ビザや入国審査の案件に。",
    case4Title: "仕事と契約のトラブル",
    case4Text:
      "口頭の合意はチャットに残ることが多いものです。提出できる文書にまとめましょう。",
    caseLinkText: "詳しく見る",
    privacyEyebrow: "プライバシー",
    privacyTitle:
      "クラウドに預けるには繊細すぎる。だから、クラウドは使いません。",
    privacyText:
      "証拠は、あなたが持つ最もプライベートなデータです。WhatsAnalyzeはすべてブラウザ内で動作します。アップロードもアカウントも、チャットが漏れうるサーバーもありません。コードはオープンソースです。",
    stepsTitle: "文書までの3ステップ。",
    step1Title: "チャットを書き出す",
    step1Text:
      "WhatsAppでチャットを開き、「チャットを書き出す」を選びます。「メディアなし」で問題ありません。",
    step2Title: "ファイルをドロップ",
    step2Text:
      "このページのボックスに.txtまたは.zipの書き出しファイルをドロップします。ファイルは端末内に残ります。",
    step3Title: "PDFをダウンロード",
    step3Text:
      "文書のプレビューは無料です。チャット全体をPDFでダウンロードできます。",
    stepsGuideLink: "書き出しの手順ガイド",
    quotesTitle: "実際のケースですでに使われています。",
    quote1Text:
      "嫌がらせの事件で、このPDFを証拠として使いました。メッセージと通話の明確な時系列があったので、弁護士と進めやすかったです。",
    quote1Attribution: "WhatsAnalyzeユーザー、嫌がらせ事件",
    quote2Text:
      "私たちの結婚が本物だと示す必要がありました。何年も続く毎日のメッセージは、どんな証明書よりも多くを語りました。",
    quote2Attribution: "WhatsAnalyzeユーザー、ビザ面接",
    faqTitle: "よくある質問にお答えします。",
    faq1Q: "裁判所はこのPDFを受理しますか？",
    faq1A:
      "WhatsAnalyzeの書き出しは、嫌がらせ、家庭、ビザの手続きで提出されて実績があります。要件は裁判所や国によって異なるため、必ず弁護士に確認してください。この書き出しは、裁判所が通常求める「誰が、いつ、何を書いたか」を保持します。",
    faq2Q: "スクリーンショットでは不十分ですか？",
    faq2A:
      "スクリーンショットは読みにくく、文脈から切り離されやすく、順番に並べるのも手間がかかります。送信者とタイムスタンプ付きの一つの時系列文書の方が、弁護士や裁判官が確認しやすくなります。",
    faq3Q: "チャットがどこかにアップロードされますか？",
    faq3A:
      "いいえ。分析とPDFはブラウザ内の端末で生成されます。メッセージが当社のサーバーに届くことはありません。プロジェクトはオープンソースなので、誰でも確認できます。",
    faq4Q: "グループチャットも書き出せますか？",
    faq4A:
      "はい。参加者それぞれを個別に識別し、すべてのメッセージを正確な時系列で並べます。",
    faq5Q: "裁判用にWhatsAppのメッセージを印刷するには？",
    faq5A:
      "WhatsAppからチャットを書き出し、ここでファイルを開いてPDFを印刷するか、保存して弁護士に送ります。すべての行に番号が付くため、特定のメッセージを指し示せます。裁判所に何を提出すべきかは、弁護士に確認してください。",
    faqCostQ: "料金はいくらですか？",
    faqCostA:
      "チャットの分析とPDFのプレビューは無料です。完全な文書のダウンロードは{price}の買い切りです。定期購読もアカウントも不要です。",
    ctaTitle: "白黒で作成しましょう。",
    ctaButton: "今すぐチャットを分析",
    ctaNote: "無料プレビュー · 100%プライベート",
    disclaimer:
      "WhatsAnalyzeは分析とフォーマットのためのツールであり、法律事務所ではありません。このページの内容は法律相談ではなく、証拠として認められるかどうかは管轄によって異なります。必ず弁護士または裁判所で要件を確認してください。",
  },
  brandonAlt: {
    exampleBadge: "サンプルレポート · AnnaとBenは架空の人物です",
    exampleQuestion: "このチャットで、誰がより多く努力していますか？",
    exampleAnswer:
      "ほとんどはAnnaです。会話の約3分の2を始めていて、フォローアップの質問のほとんども彼女からです。一方Benは温かく素早く返信し、ほとんどの待ち合わせを計画しています。努力は両側にあり、形が違うだけです。",
    exampleVibe: "予定と内輪のネタ",
    exampleSummary:
      "AnnaとBenは一日中お互いの近況を伝え合い、週末の予定と、続いている冗談を織り交ぜています。口調は温かく、からかい合いもあり、小さな意見の食い違いの後はすぐに仲直りしています。",
    navLabel: "What Brandon Thinksの代わりになるサービス",
    seoTitle: "What Brandon Thinksは安全？ 口コミ、料金、無料の代替手段",
    seoDescription:
      "運営はフランスの会社です。チャットは同社のサーバーに送られ、最新のレポートから7日以内に削除されます。口コミと料金、無料で使えるWhatsAnalyzeも紹介します。",
    heroTitle:
      "What Brandon Thinksはチャットを自社サーバーで読みます。私たちはあなたのスマホで、無料で読めます。",
    heroSubtitle:
      "無料の代替手段：AIがWhatsAppのチャットから雰囲気、一人ひとりの役割、努力の偏りを読み取ります。レポートごとの料金はかかりません。",
    heroCta: "無料のAI分析を試す",
    heroNote: "端末内の無料AI · クラウドAIに届くのは匿名化された抜粋だけ",
    compareEyebrow: "比較",
    compareTitle: "WhatsAnalyze と What Brandon Thinks の比較",
    compareText:
      "どちらもエクスポートしたチャットを読み、関係について何を語っているかを伝えます。違いは、料金と、チャットがどこに送られるかです。",
    row1Label: "料金",
    row1Us: "統計と端末内AIは無料。より高度なクラウドAIはProで月額{price}",
    row1Them:
      "最初のレポートの冒頭は無料。フルレポートは国ごとに購入時に料金が決まります。定期購読：月額€26.99",
    row2Label: "AIの動作場所",
    row2Us: "ブラウザ内、端末上（無料）。または、選べば匿名化してクラウドで",
    row2Them: "クラウド上：Anthropic、Google Gemini、OpenRouter",
    row3Label: "チャットのアップロード",
    row3Us: "不要：端末内モードはファイルをローカルで読みます",
    row3Them: "必須：書き出しファイルや画面録画がサーバーに送られます",
    row4Label: "保存されるチャット",
    row4Us: "なし。チャットを保存することはありません",
    row4Them: "最新のレポートから7日以内に削除",
    row5Label: "アカウント",
    row5Us: "不要",
    row5Them: "6桁のコードによるメールでのサインイン",
    row6Label: "AIの前に匿名化",
    row6Us:
      "はい：チャット参加者の名前、番号、メール、リンクは端末上で置き換えられます",
    row6Them: "プライバシーポリシーには記載なし",
    sourceLead: "What Brandon Thinks自身のページより（{date}時点で確認）：",
    safeEyebrow: "安全性",
    safeTitle: "What Brandon Thinksは安全ですか？",
    safeText:
      "フランスに登録された企業が運営し、プライバシーポリシーを公開し、Stripeで決済を受け付け、アップロードされたチャットを最新のレポートから7日以内に削除しています。違いはチャットがどこに送られるかです。以下は、それぞれのサービスが自ら述べている内容です。",
    safeThemTitle: "What Brandon Thinks",
    safeThem1:
      "チャットはサーバー（SupabaseとVercel）にアップロードされ、送信中も保存中も暗号化されます。",
    safeThem2:
      "アップロードされたチャットは、最新のレポートから7日以内に削除されます。有料のレポートを新たに作成するたびに、その期間は改めて始まります。レポートは、ユーザーが削除するまで保持されます。",
    safeThem3:
      "レポートはAnthropic、Google Gemini、OpenRouterによって作成されます。同社も、これらのプロバイダーも、チャットでAIを学習させないと述べています。",
    safeThem4:
      "プライバシーポリシーには、AIがチャットを読む前に名前や電話番号が削除されるとは書かれていません。",
    safeThem5:
      "広告の効果測定のため、ハッシュ化されたメールアドレスや購入情報など、限定的なデータを広告プラットフォームと共有しています。",
    safeThem6: "フランスのL4Forge SASが運営しているため、GDPRが適用されます。",
    safeUsTitle: "WhatsAnalyze",
    safeUs1:
      "チャットはブラウザ内で読み込まれます。統計と端末内AIは、どこにも何も送信しません。",
    safeUs2:
      "クラウドAIを使う場合、ブラウザはまずチャット参加者の名前を「人物A」「人物B」に置き換え、電話番号、メール、リンク、IBANを削除します。開始する前に、何が送信されるかを正確に確認できます。",
    safeUs3:
      "チャットは保存せず、AIプロバイダー（AnthropicまたはOpenAI）もそれを学習に使用しません。",
    safeUs4:
      "保存したチャットはブラウザ内に残り、当社のサーバーには保存されません。ワンタップでいつでも削除できます。",
    priceEyebrow: "料金",
    priceTitle: "料金、無料版、プロモーションコード",
    priceCard1Title: "料金",
    priceCard1Text:
      "What Brandon Thinksのレポートは1回払いですが、単一の価格はありません。国とチャットの内容によって異なり、料金は支払い画面に表示されます。Ultimate Reportは€44.99です。Brandon Subscriptionは月額€26.99で、4件のレポート、毎月のUltimate Report、Brandonへのメッセージが含まれます。WhatsAnalyze：統計と端末内AIは無料で、Proは月額{price}です。",
    priceCard2Title: "無料版",
    priceCard2Text:
      "What Brandon Thinksの最初のレポートは、カード登録なしで無料で始められます。通常は全体の5分の1から4分の1ほどの冒頭部分を読め、残りは支払って読みます。WhatsAnalyzeの統計と端末内AIは完全に無料で、クラウドAIは無料プレビューを提供します。",
    priceCard3Title: "プロモーションコードと割引コード",
    priceCard3Text:
      "What Brandon Thinksの公式サイトでは、プロモーションコードや割引コードは見つかりませんでした。紹介した友人がレポートのロックを解除するごとに無料レポートがもらえ、一部のオファーには一回限りの無料レポート用コードが付いてきます。他のサイトに掲載されているコードは保証できません。WhatsAnalyzeにコードは不要です。",
    coachEyebrow: "Brandonに質問",
    coachTitle: "Ask Brandon と WhatsAnalyze AIコーチの比較",
    coachText: "どちらも、レポートの後にチャットについて話を続けられます。",
    coachThemTitle: "WhatsAppのBrandon",
    coachThem1: "WhatsAppでBrandonに直接、どんなことでもメッセージできます。",
    coachThem2:
      "Brandon Subscription（月額€26.99）に含まれ、1日30件のメッセージが付きます。",
    coachThem3:
      "2026年11月から、一度に一部の人へ順次提供されています。まだ利用できない場合があります。",
    coachUsTitle: "WhatsAnalyze AIコーチ",
    coachUs1:
      "AIによる読み取りのすぐ下で、チャットについて何でも質問できます。送ろうとしているメッセージを貼り付ければ、より落ち着いて分かりやすい書き直しを得られます。",
    coachUs2:
      "クラウドでの返信は1日数回無料で、Proならさらに増えます。端末内では無料です。",
    coachUs3:
      "クラウドAIが何かを見る前に、読み取りと同じように匿名化されます。",
    privacyEyebrow: "WhatsAnalyzeのプライバシー",
    privacyTitle: "チャットには、相手のメッセージも含まれています",
    privacyText:
      "書き出したチャットには、自分の言葉だけでなく相手の言葉も含まれています。分析するのに最も安全な場所は、データが外に出ない場所です。",
    pillar1Title: "端末上で動作",
    pillar1Text:
      "無料のAIモデルは一度だけダウンロードされ、ブラウザ内で動作します。チャットはメモリ上で読み込まれ、何もアップロードされません。",
    pillar2Title: "クラウド用に匿名化",
    pillar2Text:
      "クラウドAIを選ぶと、チャット参加者の名前は「人物A」「人物B」になり、電話番号、メール、リンクは先に削除されます。名前が戻るのは、あなたの端末上だけです。",
    pillar3Title: "端末にのみ保存",
    pillar3Text:
      "チャットは、あとで戻れるようにブラウザ内に保存されます。当社のサーバーには保存せず、そのデータでモデルを学習させることもありません。好きなときにワンタップで削除できます。",
    faqTitle: "切り替えに関するよくある質問",
    faq1Q: "What Brandon Thinksに無料版はありますか？",
    faq1A:
      "What Brandon Thinksでは、最初のレポートの冒頭部分を無料で読めます。通常は全体の5分の1から4分の1ほどで、残りには料金がかかります。WhatsAnalyzeの統計と端末内AI分析は完全に無料で、アカウントも、分析するチャット数の上限もありません。",
    faq2Q: "What Brandon Thinksは安全ですか？",
    faq2A:
      "フランスの企業L4Forge SASが運営しています。同社は、送信中と保存中のチャットを暗号化し、最新のレポートから7日以内にアップロードされたチャットを削除し、AIの学習には使用しないと述べています。ただし、チャットは同社のサーバーに送られます。チャットをまったくアップロードしたくない場合、WhatsAnalyzeの端末内AIはブラウザ内でチャットを読み、どこにも何も送信しません。",
    faq3Q: "WhatsAnalyzeは本当に無料ですか？",
    faq3A:
      "はい。チャットの統計と端末内AIは無料です。Pro（月額{price}）は、より高度なクラウドAI分析と無制限のPDF書き出しを追加します。これらが必要な場合のみ選んでください。",
    faq4Q: "どのチャットを分析できますか？",
    faq4A:
      "iPhoneまたはAndroidから書き出したWhatsAppのチャットなら、1対1でもグループでも、どの言語でも分析できます。メディアなしで書き出し、.zipまたは.txtファイルを分析ツールにドロップしてください。",
    faq5Q: "What Brandon Thinksの口コミは？",
    faq5A:
      "同社のサイトには、ユーザーから届いたスクリーンショットが掲載されています。私たちが読んだページには、星評価も独立した口コミサイトへのリンクも見つかりませんでした。支払う前にほかの場所でも口コミを探し、レポートの無料部分を読んでみてください。",
    ctaTitle: "チャットをプライベートに、無料で分析",
    ctaButton: "AI分析を開始",
    ctaNote: "アカウント不要 · 端末内モードではアップロードなし",
    disclaimer:
      "What Brandon Thinksは、その所有者の商標です。WhatsAnalyzeは同社と提携しておらず、推奨も受けていません。AIの分析は内省のためのもので、専門的な助言ではありません。",
  },
  brandonPromo: {
    navLabel: "What Brandon Thinksのプロモーションコード",
    seoTitle:
      "What Brandon Thinksのプロモーションコード {year}：実際に効果がある方法 – WhatsAnalyze",
    seoDescription:
      "What Brandon Thinksのプロモーションコードをお探しですか？ 有効な公開コードは見つかりませんでした。実際にお金を節約できる方法：無料のAIチャット分析と、初月は{price}ではなく{intro}で使えるPro。",
    heroTitle:
      "What Brandon Thinksのプロモーションコードをお探しですか？ より良いお得があります。",
    heroSubtitle:
      "有効な公開のWhat Brandon Thinksのコードは見つけられず、クーポンサイトのものは確認されていません。WhatsAnalyzeは、AIでチャットを無料で読み取り、Proは初月わずか{intro}です。",
    heroCta: "または、まず無料のAI分析を試す",
    heroNote:
      "コード不要 · アカウント不要 · 無料モードではチャットが端末の外に出ることはありません",
    dealLabel: "コード不要",
    dealTitle: "WhatsAnalyze Pro 初月",
    dealOff: "−{percent}%",
    dealTerms:
      "その後は月額{price}。いつでも解約できます。決済時に自動で適用されます。",
    dealButton: "Proを{intro}で入手",
    dealPdf:
      "PDFだけ欲しいですか？ フルチャットPDFは、通常の{pdfList}ではなく{pdf}（1回払い）です。",
    optionsEyebrow: "選択肢",
    optionsTitle: "支払いを抑える方法、または無料の方法",
    optionsText:
      "秘密のコードは不要です。確認できた方法を、安い順に並べています。",
    option1Title: "WhatsAnalyzeの無料AI分析",
    option1Text:
      "チャットの雰囲気、努力の偏り、繰り返し出てくる話題。ブラウザ内で動作し、無料、アカウント不要、チャット数の上限もありません。",
    option2Title: "Pro 初月{intro}",
    option2Text:
      "より高度なクラウドAI分析と無制限のPDF書き出しが、初月{percent}%オフ。コピーも入力も不要です。",
    option2Link: "Proを見る",
    option1Link: "無料で試す",
    option3Title: "What Brandon Thinksの無料プレビュー",
    option3Text:
      "同社のサイトでは、支払い前にレポートの一部を表示します。そのためにコードは必要ありません。",
    option4Title: "What Brandon Thinksの紹介プログラム",
    option4Text:
      "同社のFAQによると、ロックを解除した友人1人につき、無料レポートがもらえます。",
    uploadTitle: "まずは無料の分析から",
    faqTitle: "プロモーションコードに関するよくある質問",
    faq1Q: "What Brandon Thinksのプロモーションコードはありますか？",
    faq1A:
      "有効な公開コードは見つかりませんでした。同社のサイトにはありませんし、クーポンサイトのコードは確認されていません。確認できた料金を抑える方法は、同社の無料プレビューと紹介プログラム、またはWhatsAnalyzeのような無料の代替手段です。",
    faq2Q: "WhatsAnalyzeの割引にはコードが必要ですか？",
    faq2A:
      "いいえ。Proの初月は、{price}ではなく{intro}です。決済時に自動で適用されます。コピーも入力も不要です。",
    faq3Q: "初月の後はどうなりますか？",
    faq3A:
      "Proは月額{price}で更新されます。更新前であればいつでも解約できます。",
    faq4Q: "Proなしで、WhatsAnalyzeは無料ですか？",
    faq4A:
      "はい。チャットの統計と端末内AI分析は、アカウント不要、分析するチャット数の上限もなく無料です。Proは、より高度なクラウドAIと無制限のPDF書き出しを追加します。",
    compareLink: "WhatsAnalyzeとWhat Brandon Thinksを並べて比較",
    ctaTitle: "コード探しは不要：Proは{intro}",
    ctaNote: "コード不要 · いつでも解約可能",
  },
  relationshipProof: {
    seoTitle: "WhatsAppのチャットで関係を証明 – ビザと入国審査の証拠",
    seoDescription:
      "何年分ものWhatsAppのメッセージを、ひとつの分かりやすいPDFにまとめます。タイムスタンプ、統計、本物の関係を示す日々の会話。100%プライベート。",
    heroEyebrow: "関係の証拠",
    heroTitle:
      '<span class="landing-hero__title-line">何年分もの「おはよう 😘」。</span><span class="landing-hero__title-line">ひとつの文書に。</span>',
    heroSubtitle:
      "チャット履歴を、ビザ申請や入国審査のための分かりやすい証拠に。",
    heroCta: "PDFを作成",
    heroNote: "無料プレビュー · アカウント不要 · サーバーにアップロードなし",
    uploadTitle: "書き出しファイルをドロップして、証拠をダウンロード。",
    lawyersTitle: "移民専門の弁護士の方へ",
    lawyersText:
      "当サイトの裁判証拠用PDFと同じ文書です。行番号、正確な日時、SHA-256フィンガープリント、証拠一覧が付くので、申請書類で特定のメッセージを示せます。",
    lawyersLink: "裁判証拠用PDFを見る",
    statsEyebrow: "全体像",
    statsTitle: "偽ることのできない継続性。",
    statsText:
      "審査官は、長期間にわたる定期的で自然な連絡に注目します。チャットの統計を見れば、それが一目で分かります。",
    stat1Title: "期間ごとのメッセージ",
    stat1Text: "月ごとのメッセージ数は、何年にもわたる連絡を示します。",
    stat2Title: "最初から最後のメッセージまで",
    stat2Text: "会話がいつ始まり、そして途切れていないことを、文書が示します。",
    stat3Title: "両者が話している",
    stat3Text:
      "人ごとのメッセージ数は、一方通行ではなく、本当の対話を示します。",
    stat4Title: "日常生活の記録",
    stat4Text:
      "全文の書き起こしは、どんな証明書にもできないことを示します。日々の習慣、予定、気遣いです。",
    casesEyebrow: "利用例",
    casesTitle: "あなたの将来を左右する場面のために。",
    casesText:
      "チャットの履歴は、証明書や写真では示せないものを加えます。日々のやり取りの中で生きてきた関係です。",
    case1Title: "婚約者・配偶者ビザ",
    case1Text:
      "訪問の前後の継続的なやり取りを示します。パートナービザの重要な要件です。",
    case2Title: "家族の呼び寄せ",
    case2Text: "国境や時差を越えて、関係が日々営まれていることを示します。",
    case3Title: "在留資格と市民権",
    case3Text: "面接や更新の際に、結婚期間を通じたやり取りを示します。",
    case4Title: "証明書以上のもの",
    case4Text:
      "すでに結婚している？ 書類の裏にある日々の会話を、当局や裁判所に示しましょう。",
    caseLinkText: "裁判の証拠としてのチャット",
    privacyEyebrow: "プライバシー",
    privacyTitle:
      "あなたのメッセージは、誰のものでもありません。当社も含めて。",
    privacyText:
      "WhatsAnalyzeはすべてブラウザ内で動作します。アップロードもアカウントも、サーバーもありません。PDFに何を含めるか、誰が見られるかは、あなたが決めます。コードはオープンソースです。",
    stepsTitle: "証拠までの3ステップ。",
    step1Title: "チャットを書き出す",
    step1Text:
      "WhatsAppでチャットを開き、「チャットを書き出す」を選びます。「メディアなし」で問題ありません。",
    step2Title: "ファイルをドロップ",
    step2Text:
      "このページのボックスに.txtまたは.zipの書き出しファイルをドロップします。ファイルは端末内に残ります。",
    step3Title: "PDFをダウンロード",
    step3Text:
      "文書のプレビューは無料です。チャット全体をPDFでダウンロードできます。",
    stepsGuideLink: "書き出しの手順ガイド",
    faqTitle: "よくある質問にお答えします。",
    faq1Q: "ビザの申請に、チャットの書き出しだけで足りますか？",
    faq1A:
      "単独の文書で足りるものはありません。当局は一式を求めます：証明書、写真、渡航記録、そして継続的な連絡の証拠です。チャットのきれいなPDFは、後者を示す最も有力な方法のひとつです。",
    faq2Q: "審査官が実際に見ているのは何ですか？",
    faq2A:
      "一貫性と真正性です。主張する期間全体にわたる定期的なメッセージ、自然な日常の会話、訪問や節目の前後のやり取りなどです。",
    faq3Q: "チャットは公用語ではありません。翻訳は必要ですか？",
    faq3A:
      "多くの当局は、選ばれた箇所の公的な翻訳を求めます。時系列のPDFは、翻訳者と審査官の双方にとって、整理された参照元になります。",
    faq4Q: "チャットがどこかにアップロードされますか？",
    faq4A:
      "いいえ。すべてブラウザ内のローカルで処理されます。メッセージが端末の外に出ることはありません。プロジェクトはオープンソースです。",
    faq5Q: "ビザ申請用にWhatsAppのメッセージを印刷するには？",
    faq5A:
      "チャットを書き出し、ここでファイルを開いてPDFを印刷します。すべてのメッセージに送信者と日時が入ります。チャット全体ではなく抜粋を求める当局も多いため、提出先の要件を確認してください。",
    faqCostQ: "料金はいくらですか？",
    faqCostA:
      "チャットの分析とPDFのプレビューは無料です。完全な文書のダウンロードは{price}の買い切りです。定期購読もアカウントも不要です。",
    ctaTitle: "本物だと示しましょう。",
    ctaButton: "今すぐチャットを分析",
    ctaNote: "無料プレビュー · 100%プライベート",
    disclaimer:
      "WhatsAnalyzeは移民のアドバイザーでも法律事務所でもありません。要件は国や案件によって異なるため、必ず弁護士または関係当局に確認してください。",
  },
  wrappedVideo: {
    label:
      "家族グループチャット大賞：ベンが司会を務め、おばあちゃんが2人のWhatsApp Wrappedで受賞",
    note: "AIで生成した動画です（音声は英語、日本語字幕付き）。おばあちゃんとベンは実在せず、チャットも架空のものです。",
  },
  wrappedAiTeaser: {
    landingLead:
      "数字だけでは物足りませんか？AIが同じチャットを読んで、誰がより多く努力しているか、全体の雰囲気、よく出てくる話題を教えてくれます。",
    landingLink: "AI WhatsAppチャット分析ツール",
  },
  wrapped: {
    heroTitle: "WhatsApp Wrapped {currentYear}",
    heroSubtitle:
      "あなたのWhatsAppの1年を、見どころたっぷりのインサイトでまとめました！よく話す相手、いちばんアクティブな時間帯、会話にまつわる面白い事実を見つけましょう。",
    analyzeSafely:
      "チャットは安全に分析されます：すべての処理はブラウザ内でローカルに行われ、データがデバイスの外に出ることはありません。",
    ctaButton: "はじめる",
    featuresTitle: "あなたのWhatsApp Wrappedの内容",
    featuresList: {
      topChatters:
        "📊 トップチャッター：今年いちばん多く話した相手がわかります。",
      peakTimes:
        "⏰ ピークタイム：いちばんアクティブな時間帯を見つけましょう。",
      mostUsedEmojis:
        "😂 よく使う絵文字：つい使いすぎてしまう絵文字がわかります。",
      messageInsights:
        "💬 メッセージのインサイト：メッセージ数、単語数、時期ごとの傾向を確認できます。",
      groupChats:
        "👥 グループチャット：グループのやり取りを詳しく見て、いちばん発言が多い人を見つけましょう。",
    },
    ctaSectionTitle: "あなたのWhatsAppストーリーを見つけよう",
    ctaSectionText:
      "今年いちばん多くメッセージを送った相手や、よく使う絵文字が気になりませんか？クリックするだけで、WhatsAppチャットの面白い事実、隠れたパターン、役立つインサイトを見つけられます。",
    funFactsTitle: "WhatsAppチャットの面白い事実",
    funFactsIntro:
      "平均的な人は、WhatsAppで1日に42件以上のメッセージを送っているのをご存じですか？また、すべてのメッセージの20%以上が絵文字だということも。",
    funFactsList: {
      longestChat:
        "🎉 最も長いグループチャットは、36時間以上ぶっ通しで続きました！",
      topEmoji:
        "😂 {currentYear}年にいちばん使われた絵文字は？ 嬉し涙の笑い顔です！",
      busiestDay: "📅 年間でいちばん忙しいWhatsAppの日：大晦日。",
    },
    howToExportTitle: "WhatsAppチャットのエクスポート方法",
    howToExport: {
      iPhoneTitle: "iPhoneの場合：",
      iPhoneStep1:
        "WhatsAppを開き、エクスポートしたいチャットまたはグループチャットに移動します。",
      iPhoneStep2:
        "上部のチャット名をタップし、下までスクロールして「チャットを書き出す」を選びます。",
      iPhoneStep3: "「メディアなし」を選び、ファイルをローカルに保存します。",
      androidTitle: "Androidの場合：",
      androidStep1:
        "WhatsAppを開き、エクスポートしたいチャットまたはグループチャットに移動します。",
      androidStep2:
        "右上の三つの点をタップしてから、「その他」>「チャットを書き出す」を選びます。",
      androidStep3: "「メディアなし」を選び、ファイルをデバイスに保存します。",
    },
    testimonial1:
      "WhatsApp Wrappedのおかげで、自分のやり取りを新しい視点で見られるようになりました。いちばんアクティブな時間帯や、いちばん話した相手が分かって驚きました。楽しくて、ためになります！",
    testimonial2:
      "絵文字の統計が大好きです！チャットを振り返りながら、1年の間に関係がどう変わってきたかを見られて楽しいです。",
  },
  titleGoogle: "WhatsAnalyze - WhatsAppチャット分析ツール",
  metaDescription:
    "最も人気のWhatsApp分析ツール ✓ グループチャットに対応 ✓ 友達の性格がわかる ✓ 無料の統計とPDFチャットエクスポート。今すぐはじめましょう！",
  metaDescriptionWhatsExport:
    "最も人気のWhatsApp分析ツール ✓ PDFチャットエクスポートに対応 ✓ 友達の性格がわかる ✓ 無料の統計。今すぐはじめましょう！",
  metaDescriptionSignal:
    "WhatsAppからSignalへ乗り換え ✓ グループチャットを移行 ✓ バックアップを作成 ✓ 無料の統計とPDFチャットエクスポート。今すぐはじめましょう！",
  writeUs: "お問い合わせ",
  cardText:
    "ご意見はありますか？うまく動かなかったことは？改善のご提案は？ぜひお知らせください！",
  messageReceived: "メッセージを受け取りました！",
  name: "名前は必須です",
  email: "有効なメールアドレスを入力してください",
  rating: "評価は必須です",
  backupWhatsApp: "WhatsAppのデータをバックアップ",
  exportAsPDF: "チャットをPDFで保存",
  convertToPDF: "エクスポートしたWhatsAppデータをPDFに変換",
  ctaBullets: "✓ グループチャット ✓ PDFチャットを作成 ✓ プライバシー最優先",
  getFreePDFPreview: "無料のPDFプレビューを見る",
  generateYourChatPDF: "チャットのPDFを作成",
  getChatBeautiful:
    "チャットを、鋭いインサイトと面白い事実付きの美しいPDFにしましょう。よく使われるスマイリー、発言の割合など、もっと多くを掲載します。",
  analyzeMyChat: "チャットを分析",
  analyzeYourOwnWhatsapp: "自分のWhatsAppデータを分析",
  analyzeInSeconds: "WhatsAppチャットを分析",
  revealInsights:
    "<strong>即時のインサイト：</strong> <b>誰が最もよくメッセージを送っているか</b>を見つけ、アクティブな時間帯のピークを確認し、<b>隠れたパターン</b>を<b>友達との会話履歴</b>の中で<b>明らかにしましょう</b>。",
  infoSec:
    '<b>チャットのデータ</b>は、<b>一切</b>サーバーに送信されません。すべての処理は、プライバシーを確実に守るため<b>ブラウザ内でローカルに</b>行われます。<a href="#faq-privacy" class="black--text" >  プライバシーについて詳しく読む。</a>',
  openSource:
    "<strong>オープンソース：</strong> このプロジェクトは<b>オープンソース</b>で、すべてのコードが<b>GitHub</b>で<b>公開</b>されています。ご自身で確認してください。",
  interestedAbout:
    "自分のチャットデータに興味がありますか？データを深く掘り下げてみましょう！",
  analyzeYourChat: "はじめる",
  analyzeYourChatTitle: "チャットの例 - グループチャットにも対応",
  analyzeYourChatLong:
    "チャットを分析して、知られていない事実を明らかにし、1年にわたる会話のインサイトで友達を驚かせましょう。",
  donateWithPaypal: "PayPalで寄付",
  didWeMake: "画像を作成しています",
  imageReady: "画像の準備ができました",
  saveImage: "画像を保存",
  imageFailed: "画像を作成できませんでした。もう一度お試しください。",
  preparingAnalysis: "分析を準備しています…",
  buyUsCoffee:
    "WhatsAnalyzeは無料でご利用いただけます。お役に立ったなら、寄付がサービスの運営を支えます。",
  getResults:
    "すべての結果を、お使いのデバイスに表示されているとおりの画像で受け取れます。作成には時間がかかる場合があります。",
  headerTextFeaturesTable: "PDFエクスポートツールの機能と解決策",
  goToPDF: "PDFのダウンロードへ",
  downloadPDF: "チャットをPDFでダウンロード",
  pdfMediaIncluded: "{total} 件中 {found} 件のメディアファイルを含みました",
  pdfMediaMissing:
    "エクスポートに含まれていないもの：このチャットが参照している {missing} 件のファイル。PDFには一覧を載せられますが、表示はできません。含めるには、WhatsAppで「メディアを含める」を選んで、チャットをもう一度エクスポートしてください。",
  // The PDF can't draw this chat's letters yet (utils/pdf/scriptGap.js).
  pdfScript: {
    title: "このチャットの言語は、まだPDFで印刷できません",
    languages: "PDFのフォントにまだない文字：{languages}",
    body: "プレビューは端末のフォントで表示されるため、正しく見えます。PDFは独自のフォントを使っていて、この言語の文字にまだ対応していないので、メッセージが空白になってしまいます。そのため、このチャットのPDFは現在ご提供していません。",
    imageHint:
      "結果を画像として保存する機能は使えます。上の「{button}」からどうぞ。",
    toolNote:
      "下のプレビューは正しく表示されますが、PDFではメッセージが空白になってしまうため、このチャットのダウンロードはまだご提供していません。",
    names:
      "これらの名前にはPDFのフォントにない文字があるため、PDFでは次のように表示されます：{names}",
  },
  pdfStyleCourtHint:
    "白黒のシンプルな書き起こしで、整合性ハッシュ、証拠品の索引、署名ページ付き。裁判所や当局向けに作られています。",
  pdfStyleCourtFeature1: "正確なタイムスタンプ付きの行番号",
  pdfStyleCourtFeature2:
    "表紙に、エクスポートファイルのSHA-256フィンガープリントを記載",
  pdfStyleCourtFeature3:
    "すべての添付ファイルと、それぞれのハッシュを一覧にした証拠品の索引",
  pdfStyleCourtFeature4: "綴じしろ、「ページ X / Y」、署名欄",
  fullChat: "チャット全体",
  tabItemiOS1:
    "<span>iPhoneで WhatsApp を<b>開き</b>、エクスポートしたい<b>チャット</b>または<b>グループチャット</b>を選びます > 画面上部の<b>チャット名</b>を<b>タップ</b>します。</span>",
  tabItemiOS2: "<span>チャット情報を一番下までスクロールします。</span>",
  tabItemiOS3: "<span><b>チャットを書き出す</b>をタップします。</span>",
  tabItemiOS4: "<span><b>メディアなし</b>を選びます。</span>",
  tabItemiOS5:
    "<span><b>ファイルに保存</b>をタップして、iPhoneに保存します。</span>",
  tabItemiOS6:
    "<span>最後に<b>このiPhone内</b>を選び、<b>保存</b>してローカルに保存します。</span>",
  tabItemiOS7:
    "<span>最後に、分析したいエクスポート済みの .zip ファイルを選択できます。</span>",
  tabItemAndroid1:
    "<span>Androidの端末で、このWebサイトを<b>Chrome</b>で開き、<b>ホーム画面に追加</b>をタップしてインストールを押します。</span>",
  tabItemAndroid2:
    "<span><b>WhatsApp</b>を開き、エクスポートしたいチャットをタップして、右上の<b>三つの点</b>をタップします。</span>",
  tabItemAndroid3: "<span>新しいメニューで<b>その他</b>をタップします。</span>",
  tabItemAndroid4: "<span><b>チャットを書き出す</b>をタップします。</span>",
  tabItemAndroid5:
    "<span>「メディアなし」を選ぶか、画像やその他のファイルもエクスポートに含めたい場合は<b>メディアを含める</b>を選びます。</span>",
  tabItemAndroid6:
    "<span>共有画面で<b>WhatsAnalyze</b>をタップします。手順1を飛ばした場合は、<b>メール</b>で自分宛てに送るか、<b>Googleドライブ</b>に保存してください。</span>",
  selectFile: "上のボックスからファイルを選択",
  messages: "メッセージ",
  totalWords: "総単語数：",
  mostUsedEmojie: "よく使う絵文字：",
  longestMessage: "最も長いメッセージ：",
  uniqueWords: "使われた単語の種類（ユニーク）：",
  avgWords: "メッセージあたりの平均単語数：",
  firstMessage: "最初のメッセージ",
  lastMessage: "最新のメッセージ",
  youChatted: "チャットした期間：",
  days: "日",
  messagesTotal: "メッセージの合計",
  faqWhatsapp: "WhatsAppチャットについてのよくある質問",
  privacyFAQTitle: "チャットデータは本当にプライベート？",
  privacyFAQContent:
    "はい。統計はブラウザ内で計算され、チャットはこのデバイスにのみ保存されるので、いつでも戻って見られます。私たちのサーバーに保存されることは一切ありません。デバイスの外に出るのは、ご自身が選んだ場合の2つだけです。クラウドAIは匿名化された抜粋（チャット参加者の名前、電話番号、メールアドレス、リンクは削除済み）を受け取り、共有リンクには結果の暗号化されたコピーが保存されますが、チャットそのものは保存されません。保存したチャットはいつでも削除でき、オープンソースのコードはGitHubで確認できます。",
  howToExport: "WhatsAppチャットのエクスポート方法",
  howToExportLong:
    "誰でも簡単に、WhatsAppのチャットやグループチャットをエクスポートできます。現在ログインしている端末でWhatsAppを開き、チャットをタップして、チャットの設定に進みます。下にスクロールして「チャットを書き出す」をタップし、メディアを含めるかどうかを選んでエクスポートします。",
  howToGroup: "WhatsAppグループチャットのエクスポート方法",
  howToExportOn: "次の端末でチャットをエクスポートする方法：",
  howToGroupLong:
    "WhatsAppグループチャットのエクスポートは、通常のチャットと同じです。ログインしている端末でWhatsAppを開き、チャットに移動して「その他」をタップし、「チャットを書き出す」を選びます。メディアを含めるかどうかを選んでエクスポートできます。",
  howToArchiveiOS: "iOSでWhatsAppのチャットをすべてアーカイブする方法",
  howToArchiveiOSLong:
    "iOSでは、WhatsAppを開いてナビゲーションバーの「設定」をタップし、「チャット」>「すべてのチャットをアーカイブ」をタップすると、WhatsAppのチャットをアーカイブできます。",
  howToArchiveAndroid: "AndroidでWhatsAppのチャットをすべてアーカイブする方法",
  howToArchiveAndroidLong:
    "Androidでは、WhatsAppを開いて右上の三つの点のアイコンをタップします。「設定」、次に「チャット」をタップします。新しい画面で「チャット履歴」をタップし、「すべてのチャットをアーカイブ」を選びます。",
  howToBackupiOS: "iOS 14を含むiOSでWhatsAppのチャットをバックアップする方法",
  howToBackupiOSLong:
    "iPhoneにWhatsAppのチャットをバックアップしておくと、アカウントを新しい端末に簡単に移せます。WhatsAppを開き、右下の「設定」をタップします。「チャット」、次に「チャットのバックアップ」をタップし、「今すぐバックアップ」を押してください。",
  howToBackupAndroid: "AndroidでWhatsAppのチャットをバックアップする方法",
  howToBackupAndroidLong:
    "Androidの端末でWhatsAppのチャットをバックアップするには、画面右上の三つの点をタップします。「設定」、次に「チャット」をタップします。続けて「チャットのバックアップ」をタップし、次の画面の「バックアップ」ボタンを押してください。",
  howToTransferSignal: "WhatsAppのグループチャットをSignalに移す方法\n",
  howToTransferSignalLong:
    "WhatsAppの連絡先を使ってSignalでグループを作成し、そのグループをタップするか、右上の三つの点をタップします。設定画面で「グループリンク」をタップしてリンクをコピーします。最後にWhatsAppに戻り、移行したいグループのチャット入力欄にリンクを貼り付けてください。",
  howToTransferTelegram: "WhatsAppからTelegramへ移す方法",
  howToTransferTelegramLong:
    "WhatsAppで移したいチャットを開き、右上の三つの点をタップします。「チャットを書き出す」を選び、共有メニューで「Telegram」を選びます。メディアを含めるかどうかを選べます。移したいチャットごとに、この手順を繰り返してください。",
  howToTransferToIphone: "AndroidからiPhoneへWhatsAppを移す方法",
  howToTransferToIphoneLong:
    "現在、OS間でチャットを移す簡単な方法はありません。一番簡単なのは、残したいチャットをPDFとしてアーカイブしてから、新しく始めることです。",
  fileWrong:
    "<strong>ファイル形式が正しくありません！</strong> <br />\n          チャットをエクスポートしたときに得られる<strong>.txt</strong>または<strong>.zip</strong>ファイルをアップロードしてください！",
  shareTargetMissing:
    "<strong>共有されたチャットが届きませんでした。</strong> <br />WhatsAppからもう一度共有するか、エクスポートした<strong>.txt</strong>または<strong>.zip</strong>ファイルをここでアップロードしてください。",
  fileDrop: "今すぐファイルをドロップ！",
  fileDone: "<strong>完了！</strong> 下の分析結果をご覧ください。",
  fileSuccess: "<strong>ドラッグ</strong>または<strong>選択</strong>",
  fileSelect: '<strong style="text-decoration: underline">選択</strong>',
  fileAnother: "別のファイルを選んで分析できます。",
  fileZip:
    "して、WhatsAppの .zip または .txt ファイルをこのボックスに入れてください。",
  fileProcessing: "<strong>ファイルを処理しています</strong>…",
  love: "❤️ を込めて、4人の友人が作りました。",
  pageNameSignal: "WhatsAppからSignalへ乗り換える方法",
  pageNameExport: "WhatsAppチャットをエクスポートする方法",
  pageNameCourt: "裁判の証拠としてのWhatsAppチャット",
  pageNameRelationship: "チャットで関係を証明する",
  addToHomescreen: "ホーム画面に追加",
  people: "人",
  changeView: "表示の視点を切り替える",
  groupChat:
    "個別に表示する参加者の人数を選んでください。それ以外の人はまとめて表示されます。",
  groupInfo:
    "「2」を選ぶと、メッセージ数が最も多い2人だけが個別に表示されます。それ以外の人は「その他」としてまとめられます。",
  infoPriv:
    'このプロジェクトは<b>オープンソース</b>で、すべてのコードが<b>GitHub</b>で<b>公開</b>されています。 <a\n        class="black--text"\n        target="_blank"\n        href="https://github.com/SpiritFour/whatsanalyze"\n      >\n        ご自身で確認してください。\n      </a>',
  examplePDF: "チャットエクスポートから作成したPDFの例：",
  exampleDataLabel: "サンプルデータ",
  haveALook: "whatsanalyze.comで作成した、私たちの会話のグラフをご覧ください。",
  testimonialHeadline:
    "チャットを分析して、\n      <strong>実際のデータからインサイトを得ましょう</strong>",
  jennifer:
    "友達とのチャットを可視化したら、私たちの関係についてたくさんのことがわかりました。メッセージを多く送っているのは自分だと思っていたのですが、違いました。二人の歴史にまつわる楽しい事実をすべて見られて、本当に良かったです。このまま続けて、もっと素敵なビジュアルも追加してください。",
  lara: "WhatsAppの履歴全体を一目で見られるのは素晴らしいです。何年も前にさかのぼるチャットがあって、関係がチャットにどう映し出されてきたかを見るのは本当に面白いです。ファイルがアップロードされず、ブラウザ内で直接動くところも気に入っています。",
  says: "のコメント",
  about: "私たちについて",
  impressumLanguageNote:
    "法的表示、購入とサブスクリプションの条件、契約撤回に関する説明、プライバシーポリシーは、法的拘束力のあるドイツ語の原文です。購入条件と契約撤回の説明には、ドイツ語の後に英訳があります。その他の利用規約は英語です。",
  withdrawal: {
    button: "契約を撤回する",
    title: "契約の撤回",
    metaDescription:
      "Pro、Ultra、PDFを購入した後に気が変わりましたか？14日以内ならオンラインで契約を撤回できます。受付確認をメールでお送りします。",
    intro:
      "購入から14日以内であれば、理由を示さずに契約を撤回できます。フォームに入力して確定してください。受付確認がすぐにメールで届きます。",
    nameLabel: "お名前",
    emailLabel: "受付確認を受け取るメールアドレス",
    emailHint: "お支払いに使ったアドレスだと、ご購入をすぐに確認できます。",
    purchaseLabel: "何を購入しましたか？",
    pdf: "PDFエクスポート",
    pdfNote:
      "お支払い前にPDFがただちに提供されることに同意した場合、撤回権はその時点で失われています。それでもフォームは送信できます。1件ずつ確認します。",
    referenceLabel: "サブスクリプションIDまたは購入日（任意）",
    referenceHint: "IDは「sub_」で始まり、確認メールに記載されています。",
    next: "次へ",
    reviewTitle: "内容を確認して確定",
    change: "変更する",
    confirm: "撤回を確定する",
    sending: "送信中…",
    doneTitle: "契約の撤回を受け付けました",
    doneText: "受付日時：{time}。{email} に受付確認をお送りします。",
    doneNext:
      "ご購入内容を確認し、メールでご連絡します。返金がある場合は、お支払いに使われた方法で14日以内に返金します。",
    error:
      "送信できませんでした。もう一度お試しいただくか、{email} 宛てにメールで撤回をお知らせください。メールでも同じように有効です。",
    cancelNote:
      "次回の支払いを止めたいだけですか？その場合はサブスクリプションを解約してください。支払い済みの期間が終わるまで利用できます。",
    infoLink: "契約撤回に関する説明を読む",
  },
  cancellation: {
    button: "契約の解約はこちら",
    title: "契約の解約",
    metaDescription:
      "WhatsAnalyze ProまたはUltraを、ログインなしでオンライン解約できます。確認メールがすぐに届きます。",
    contractLabel: "どの契約を解約しますか？",
    referenceLabel: "サブスクリプションID（任意）",
    emailLabel: "メールアドレス",
    emailHint:
      "お支払いに使ったアドレスをおすすめします。確認メールもこちらに届きます。",
    kindLabel: "解約の種類",
    ordinary: "通常の解約",
    goodCause: "やむを得ない事由による特別解約",
    reasonLabel: "解約の理由",
    endLabel: "契約をいつ終了しますか？",
    earliest: "できるだけ早く",
    onDate: "日付を指定する",
    dateLabel: "日付",
    confirm: "今すぐ解約する",
    doneTitle: "解約を受け付けました",
    doneText:
      "受付日時：{time}。{email} にメールをお送りします。契約の終了日、またはお客様にまだお願いしたいことが書かれていますので、必ずお読みください。",
    save: "解約の内容を保存",
    error:
      "送信できませんでした。もう一度お試しいただくか、{email} 宛てにメールで解約をお知らせください。メールでも同じように有効です。",
    // /cancel-confirm, behind the link in the mail.
    confirmPage: {
      title: "この解約はご本人によるものですか？",
      text: "この解約がご本人によるものであることを確認してください。確認後にはじめて、お支払い済みの期間の終わりでサブスクリプションを終了します。確認がない場合は、そのまま継続します。",
      button: "はい、私が解約しました",
      doneTitle: "完了しました。ありがとうございます",
      expired:
        "このリンクは無効になっているか、不完全です。フォームをもう一度送信してください。サブスクリプションIDを入力すればリンクは不要で、入力しない場合は新しいリンクをお送りします。メールへのご返信でも構いません。",
      error:
        "処理できなかったため、まだ何も終了していません。もう一度お試しいただくか、メールにご返信ください。",
    },
  },
  checkoutConsent: {
    missing: "続けるにはチェックを入れてください。",
    withdrawalInfo: "契約撤回に関する説明",
    terms: "購入条件",
  },
  aboutPoints:
    "私たちは<b>大学の友人同士</b>のグループです。最近、全員がWhatsAppをやめ、長年の間にチャットがどう変わってきたかを分析したいと思いました。<br /> <br /> <b>コンピューターサイエンスの学生</b>として、私たちは慎重な性格で、何でも自分たちならもっとうまくできると考えがちです。そのため、<b>個人データ</b>を共有したり公開したりしない解決策を、自分たちで作りたいと自然に思いました。",
  exampleGraphSubtitle1:
    "JohnとJaneは、たぶん午後にいちばんよくメッセージを送っています…",
  exampleGraphSubtitle2:
    "…そして全体では、JohnのほうがJaneより少しだけ多く書いています。",
  pdfCustomizeTitle: "別のデザインがいいですか？",
  pdfCustomizeLink: "このPDFをカスタマイズ：スタイル、フォント、表紙など →",
  pdfMadeLocally:
    "このデバイスで作成：チャットがアップロードされることはありません。",
  pdfStatusCharts: "グラフを描いています…",
  voicePage: {
    title: "チャットのボイスメッセージを文字起こし",
    description:
      "Proを使えば、WhatsApp、Signal、Telegram、Facebook Messenger、Instagramのボイスメッセージを文字起こしできます。チャットのプレビューで文字起こしを読み、PDFに保存できます。",
    heroSubtitle:
      "チャットのボイスメッセージを文字で読み、PDFに保存できます。Proの機能です。",
    example: {
      first: "いま駅に着いたよ。夕飯に何か買って帰ろうか？",
      second: "パンだけお願い。パスタはもうすぐできるよ！",
    },
    pdfLink: "ボイスメッセージの文字起こし",
    cta: "チャットPDFツールを開く",
    stepsTitle: "ボイスメッセージを文字起こしする方法",
    privacyTitle: "デバイス上での文字起こし",
    privacy:
      "音声はブラウザ内で処理され、このデバイスに残ります。話されている言語を選ぶか、モデルに自動で判定させてください。",
    courtNote:
      "裁判所向けの証拠PDFは元の添付ファイルに索引を付けます。文字起こしを会話に含めるには、通常のチャットPDFを使ってください。",
    steps: {
      export: {
        title: "音声付きでエクスポート",
        text: "音声ファイルを含むエクスポートのZIPをアップロードしてください。エクスポートに複数の会話が含まれている場合は、開きたいチャットを選びます。",
      },
      transcribe: {
        title: "Proで文字起こし",
        text: "「ボイスメッセージを文字で表示」を開き、文字起こしを開始します。ブラウザが音声を処理している間は、タブを開いたままにしてください。",
      },
      review: {
        title: "読んで保存",
        text: "チャットのプレビューで各ボイスメッセージの下にあるテキストを確認してから、文字起こしを含めたチャットPDFをダウンロードします。",
      },
    },
  },
  voiceTranscript: {
    needsMedia:
      "音声は読み込まれていません。このチャットはメディアなしで復元されました。文字起こしするには、メディアを含むエクスポート（.zip）をもう一度ドロップしてください。",
    title: "ボイスメッセージを文字で表示",
    count: "このチャットには {count} 件のボイスメッセージがあります。",
    description:
      "各ボイスメッセージで話された内容を、PDFに書き出します。英語、スペイン語、ドイツ語など多くの言語に対応し、このデバイス上で文字起こしされます。何もアップロードされません。",
    downloadNote:
      "最初の文字起こしで、約 {size} MB の音声認識モデルをダウンロードします。ダウンロードしたデータは、ブラウザで再利用できます。",
    language: "言語",
    auto: "自動で検出",
    model: "モデル",
    modelBase: "標準（{size} MB）",
    modelSmall: "より高精度（{size} MB）",
    suggestAccurate:
      "フランス語の場合、「より高精度」はおよそ半分の誤りで済みます。ダウンロードサイズは大きく、時間もかかります。",
    start: "{count} 件のボイスメッセージを文字起こし",
    unlock: "Proでロックを解除",
    stop: "停止",
    downloading: "音声認識モデルをダウンロード中… {percent}%",
    starting: "音声認識モデルを起動しています…",
    progress: "ボイスメッセージを文字起こし中：{total} 件中 {done} 件目",
    estimating: "残り時間を計算しています…",
    timeLeft: "残りおよそ {time}",
    keepOpen:
      "このデバイスで実行されます。このタブを開いたままにしてください。停止しても、完了した分は保存されます。",
    done: "{total} 件中 {count} 件のボイスメッセージを文字起こししました。PDFに含まれています。",
    failed:
      "{count} 件は文字起こしがありません。再試行するか、そのボイスメッセージを音声のまま残したPDFをダウンロードできます。",
    error:
      "文字起こしが予期せず停止しました。もう一度お試しいただくか、文字起こしなしのPDFをダウンロードしてください。",
    promptTitle: "ボイスメッセージを文字として含めますか？",
    promptBody:
      "{count} 件のボイスメッセージには、まだ文字起こしがありません。このデバイスで文字起こしして、それぞれの下に話された内容を印刷できます。",
    promptYes: "文字起こししてダウンロード",
    promptNo: "文字起こしなしでダウンロード",
    counting: "ボイスメッセージを計測しています…",
    estimate:
      "音声 {audio}：通常はパソコンで約 {time}、スマホではさらに時間がかかります。進み具合が見られます。",
    seconds: "{count} 秒",
    minutes: "{count} 分",
  },
  pdfStatusPreparing: "メッセージと写真を準備しています…",
  pdfStatusPages: "ページをレイアウトしています… {percent}%",
  purchaseConfirming: "お支払いを受け付けました。購入を確認しています…",
  purchaseBuilding: "ありがとうございます！PDFを作成しています…",
  purchaseNeedsMedia:
    "お支払い済みです。ボイスメッセージのためにもう一つの手順があります",
  purchaseNeedsMediaHint:
    "このチャットは音声なしで戻ってきました。エクスポート（メディアを含む.zip）をもう一度ドロップしてください。ボイスメッセージを文字で書き出し、その直後にPDFを作成します。",
  purchaseReady: "PDFの準備ができました",
  purchaseReadyHint:
    "デバイスに保存されました。「今すぐダウンロード」からもう一度ダウンロードできます。",
  purchaseFailed: "お支払いは完了しましたが、PDFを作成できませんでした",
  purchaseFailedHint:
    "「今すぐダウンロード」をタップして、もう一度お試しください。",
  pdfPrintReadyHint:
    "PDFの準備ができました：もう一度タップすると、印刷や共有ができます。",
  pdfSaveOpen: "PDFを保存",
  pdfSaveReadyHint:
    "PDFの準備ができました：もう一度タップして、「ファイルに保存」を選んでください。",
  purchaseReadyTapHint:
    "「PDFを保存」をタップし、次に「ファイルに保存」をタップしてください。",
  pdfAssembling:
    "ページをまとめています…長いチャットでは数秒かかることがあります。",
  waitingForPDF:
    "PDFの作成には時間がかかることがあり、端末によっては最長10分ほどかかる場合もあります。少しお待ちください。",
  chatTimeline: "チャットのタイムライン",
  messagesPerDay: "1日あたりのメッセージ",
  messagesPer: "メッセージ数の単位：",
  person: "人",
  hour: "時間",
  timeOfDay: "時間帯",
  month: "月",
  weekday: "曜日",
  wordCloud: "ワードクラウド",
  downloadAllGraphs: "すべてのグラフを一度にダウンロード！",
  shareWithFriends: "友達とシェアしましょう。すべて無料です ❤️️",
  downloadResults: "結果をダウンロード",
  shareLinkCtaTitle: "リンクで結果をシェア",
  shareLinkCtaSubtitle:
    "このページのグラフだけが共有されます。メッセージはアップロードされず、リンクから読まれることもありません。",
  shareLinkTitle: "私のWhatsAppチャット分析",
  shareLinkCreateAndShare: "リンクを作成してシェア",
  shareLinkCreateAndCopy: "リンクを作成してコピー",
  shareLinkCopied: "リンクをクリップボードにコピーしました",
  shareLinkShared: "リンクをシェアしました",
  shareLinkError: "リンクを作成できませんでした。もう一度お試しください。",
  shareLinkTooLarge:
    "この結果はリンクで共有するには大きすぎます。グラフは画像としてシェアできます。",
  shareLinkInviteText:
    "私たちのチャットはこんな感じです！あなたのチャットも分析してみてください。スマホの中でそのまま読み取られます。",
  sharedHighlightsLoading: "共有された結果を開いています…",
  sharedHighlightsMissing: "この結果は利用できません",
  sharedHighlightsErrorText:
    "リンクが不完全か、結果が削除されている可能性があります。",
  sharedHighlightsCtaTitle: "自分のチャットが気になりますか？",
  sharedHighlightsCtaText:
    "ブラウザですぐに分析できます。クラウドAIに質問するか共有しない限り、メッセージは端末の外に出ません。",
  sharedHighlightsCtaButton: "自分のチャットを分析",
  socialCardOverviewKicker: "私たちのチャット",
  socialCardOverviewTitle: "数字で見る、すべてのストーリー",
  socialCardMessages: "メッセージ",
  socialCardDays: "日数",
  socialCardPeople: "人",
  socialCardPerDay: "1日あたり",
  socialCardDuelKicker: "対決",
  socialCardDuelTitle: "どちらがよく話す？",
  socialCardRankingKicker: "ランキング",
  socialCardRankingTitle: "一番よく話すのは誰？",
  socialCardVoiceNotes: "ボイスメッセージ",
  socialCardClockKicker: "24時間",
  socialCardClockTitle: "夜型 vs 朝型",
  socialCardNightOwl: "夜型",
  socialCardEarlyBird: "朝型",
  socialCardEmojiKicker: "絵文字ランキング",
  socialCardEmojiTitle: "よく使う絵文字",
  socialCardWordsKicker: "特徴的な言葉",
  socialCardWordsTitle: "その人だけが使う言葉",
  socialCardShowAll: "すべて表示（{count}）",
  socialCardMore: "他{count}人",
  lookingFor: "探しているもの",
  pdfDownload: "PDFのダウンロード",
  loadingMedia:
    "<span>画像</span>、<span>動画</span>、<span>ドキュメント</span>を読み込んでいます",
  downloadFreePreviewPDF: "<b>無料プレビュー</b>のPDFをダウンロード",
  downloadFullChatPDF: "<b>チャット全体</b>のPDFをダウンロード",
  downloadExcerptPDF: "<b>抜粋</b>をPDFでダウンロード",
  popupTitle: "PDFの全体をロック解除",
  popupSubtitle:
    "すべてのチャットに使えるサブスクリプション、またはこのチャットだけの一回払いを選べます。",
  popupInfo:
    "Stripeによる安全な決済です。お支払いが確認されると、すぐにPDFがダウンロードされます。",
  downloadNow: "今すぐダウンロード",
  bestValue: "一番お得",
  popupFirstMonth: "最初の1か月",
  popupSubscriptionPerk:
    "すべてのチャットに対する完全なAI分析とAIコーチ、さらにそれらすべての完全版PDFが含まれます。",
  popupSubscriptionTerms: "その後は月額 {price}。いつでも解約できます。",
  popupSubscriptionMore: "Proに含まれるすべてを見る",
  popupOneTimePerk:
    "このチャットだけ。アカウントも、サブスクリプションも不要です。",
  closeButton: "閉じる",
  pricingTitle: "プランを選ぶ",
  pricingSubtitle: "ニーズに合ったプランを選んでください。",
  freeTierTitle: "無料プラン",
  freeTierDescription: "結果は限定的で、プレビューを一度ダウンロードできます。",
  chooseFreeTier: "無料で始める",
  oneTimeTitle: "買い切り",
  oneTimeDescription:
    "チャットの完全なPDFレポートをダウンロードできます。{price} だけです。",
  chooseOneTime: "今すぐ購入",
  subscriptionTitle: "月額サブスクリプション",
  subscriptionDescription:
    "すべてのチャットに対する完全なAI分析とコーチ、さらに無制限の完全版PDF。最初の1か月は {price}、その後は月額 {monthlyPrice}。",
  subscriptionPriceFirstMonth: "最初の1か月 {price}",
  subscriptionPriceAfter: "月額 {price}",
  chooseSubscription: "今すぐ登録",
  then: "その後",
  toolsHub: {
    supportTitle: "深刻な状況のようです。ひとりで抱え込まなくて大丈夫です。",
    supportText:
      "ご自身や他の誰かが危険な状況にある場合は、今すぐお住まいの地域の緊急通報番号に連絡してください。無料で秘密厳守の、訓練を受けた人によるサポートは、findahelpline.com でお住まいの国の相談窓口を探せます。",
    headerTools: "ツール",
    seoTitle: "WhatsAppツール＆ユーティリティ・スイート – WhatsAnalyze",
    seoDescription:
      "個別で速いWhatsAppチャットツールを探しましょう。連絡の途絶えの確認から、メッセージの数え上げ、返信までの時間まで。ブラウザ内で読み取り、クラウドAIは任意です。",
    ogTitle: "WhatsAppツール＆ユーティリティ・スイート – WhatsAnalyze",
    ogDescription:
      "用途を絞った、速いWhatsAppツール。最後に誰がメッセージを送ったかを確認し、メッセージを数え、沈黙の空白期間を調べられます。データをアップロードする必要はありません。",
    heroEyebrow: "WhatsAppツール＆ユーティリティ",
    heroTitle: "WhatsAppチャットのための用途別ツール",
    heroSubtitle:
      "チャットをブラウザ内で読み取る、速くて目的を絞ったツールです。会話についての具体的な質問に答えます。抜粋が送られるのは、クラウドAIに質問したときだけです。",
    heroCta: "連絡の途絶えツールを開く",
    heroNote: "統計はブラウザ内 · クラウドAIは任意 · 無料＆オープンソース",
    heroCardBadge: "ライブ・マイクロツール",
    heroCardTitle: "最後に誰が送った？",
    heroCardDesc:
      "沈黙の経過時間を計算し、交互のやり取りでの返信までの時間を測り、チャットの中で最も長い空白期間を見つけます。",
    heroCardBtn: "連絡の途絶えツールを試す →",
    sectionToolsEyebrow: "利用可能なツールと今後のツール",
    sectionToolsTitle: "測りたいものを選ぶ",
    sectionToolsText:
      "すべてのツールはブラウザ内で直接動きます。登録も不要で、データがサーバーに送信されることもありません。",
    toolInactivityTitle: "連絡の途絶え＆最後のメッセージ",
    toolInactivityText:
      "最後にメッセージを送った人を見つけ、沈黙の経過時間を計算し、返信までの時間を測り、過去のチャットの空白期間を特定します。",
    toolAiTitle: "AIチャット分析",
    toolAiText:
      "AIにチャットを説明させましょう：それぞれの人の役割、やり取りの仕方、話題、印象的な瞬間。端末上でも、クラウドでも可能です。",
    toolPdfTitle: "WhatsAppチャットをPDFに",
    toolPdfText:
      "スマホで見たままのチャット：iPhoneでもAndroidでも、明るいテーマでも暗いテーマでも、インクを節約した紙向けでも。プレビュー、印刷、PDFのダウンロードができます。",
    toolCourtTitle: "裁判・法的証拠のPDF",
    toolCourtText:
      "WhatsAppチャットを、正確なタイムスタンプと送信者の確認付きの、裁判で採用されうる改ざん検知可能なPDFの書き起こしに整えます。",
    toolRelationshipTitle: "ビザ申請用の関係性の証明",
    toolRelationshipText:
      "移民申請のために、検証済みのチャットのタイムライン、メッセージ頻度のグラフ、継続的なやり取りの記録を作成します。",
    toolCounterTitle: "メッセージと行数のカウンター",
    toolCounterText:
      "生の行数、一人ひとりのメッセージ量の分布、1対1とグループチャットでの発言の割合を数えます。",
    toolVocabularyTitle: "単語と語彙のカウンター",
    toolVocabularyText:
      "会話全体の総単語数、平均的な文の長さ、語彙の豊かさを確認できます。",
    toolHeatmapTitle: "チャットのピーク時間＆ヒートマップ",
    toolHeatmapText:
      "24時間のうち、やり取りがいつ最も活発になるかを分析します。昼と夜のやり取りのパターンを比べられます。",
    toolViewerTitle: "チャットビューアー＆検索",
    toolViewerText:
      "エクスポートしたトークを開いて、アプリと同じように読めます。検索、人や日付での絞り込み、好きな日への移動もできます。",
    previousTool: "前のツール ({group})",
    nextTool: "次のツール ({group})",
    openTool: "ツールを開く",
    comingSoon: "近日公開",
    sectionPillarsEyebrow: "設計段階からのプライバシー",
    sectionPillarsTitle: "ローカル専用のチャットツールが大切な理由",
    sectionPillarsText:
      "個人的な会話はとてもデリケートです。だからこそ、クラウドAIに質問するか共有しない限り、チャットは端末の外に出ません。",
    pillar1Title: "100%ブラウザ内のプライバシー",
    pillar1Text:
      "統計とPDFは、お使いの端末のメモリ内でローカルに作成されます。チャットの抜粋が送信されるのは、クラウドAIに質問したときだけです。",
    pillar2Title: "設定不要、すぐに結果",
    pillar2Text:
      "アカウント登録もアプリのインストールも不要です。WhatsAppのエクスポートファイルをドロップするだけで、数ミリ秒で指標が表示されます。",
    pillar3Title: "オープンソースで検証可能",
    pillar3Text:
      "コードはGitHubで公開されており、誰でも独立して監査できます。あなたのプライベートな会話は、完全にあなたの手の中に残ります。",
    sectionStepsEyebrow: "仕組み",
    sectionStepsTitle: "チャットのエクスポートから、数秒でインサイトまで",
    step1Title: "WhatsAppチャットをエクスポート",
    step1Text:
      "iPhoneまたはAndroidのWhatsAppから、メディアなしで1対1またはグループのチャットをエクスポートできます。",
    step2Title: "マイクロツールを選ぶ",
    step2Text:
      "答えを知りたい具体的な質問を選びます。沈黙の期間、メッセージ数、返信までの時間のどれかです。",
    step3Title: "すぐにプライベートな答えを得る",
    step3Text:
      "指標をすぐに確認するか、深い分析のために完全版のアナライザーへシームレスに移動できます。",
    guideLink: "WhatsAppエクスポートの詳しいガイド",
    ctaTitle: "1つのダッシュボードで全体像を見たいですか？",
    ctaButton: "WhatsAppフルアナライザーを起動",
    ctaNote:
      "すべてのグラフ、ワードクラウド、Wrappedのストーリーを分析し、美しいPDFブックとして書き出せます。",
    disclaimer:
      "WhatsAnalyzeは独立したオープンソースプロジェクトであり、WhatsAppまたはMetaとは提携しておらず、承認も後援も受けていません。",
    analyticsGroupTitle: "チャット分析と指標",
    analyticsGroupDesc:
      "会話のダイナミクス、メッセージ数、語彙、活動時間を測るための、速く焦点の絞られたブラウザ内ツール。",
    courtGroupTitle: "PDFエクスポートと法的証明",
    courtGroupDesc:
      "法的手続きや移民申請向けに整えられた、裁判で採用されうるPDFの書き起こしと、検証済みの関係性のタイムライン。",
    situationsGroupTitle: "今何が起きているかを理解する",
    toolSameFightText:
      "口論の中で何が繰り返し出てくるかを確認し、違う話し方のヒントを得ましょう。",
    toolTextingFirstText:
      "誰が会話を始めるか、そして互いの返信がどれくらい早いかがわかります。",
    toolLosingInterestText:
      "返信の時間、いちばん長い沈黙、そして今の状況を、落ち着いて整理して見せます。",
    toolWhatToReplyText:
      "下書きを、より落ち着いて明確で、それでもあなたらしい返信に整えます。",
    toolNewYearText:
      "チャットが実際に示すことから、一人ひとりと二人一緒の抱負をリストに。",
  },
  homeLanding: {
    heroTitle: "{messenger}を分析",
    heroMessenger: "{messenger} チャット",
    worksWith: "対応サービス：",
    howToExport: "{messenger} チャットのエクスポート方法",
    wrappedButton: "自分のストーリーを見る",
    wrappedNav: "Wrapped — ストーリーとしてのチャット",
    heroEyebrow: "WhatsAppチャット分析ツール",
    heroSubtitle:
      "誰がいちばん書くか、いつ、何について書くかがわかります。チャットはブラウザ内で読み取られ、クラウドAIに質問するか共有しない限り、端末の外に出ません。",
    resultsEyebrow: "あなたのチャット",
    resultsTitle: "あなたの分析",
    sampleResultsTitle: "サンプルのチャット分析",
    sampleOwnChat: "自分のチャットで試す",
    previewEyebrow: "得られるもの",
    previewTitle: "あなたのストーリーを語るグラフ",
    previewFree: "無料、お使いのデバイス上で100%プライベート。",
    previewText:
      "1時間ごとのメッセージ数、発言の割合、ワードクラウド、面白い事実など。",
    statsHowTitle: "チャットをアップロードせずに統計を見る",
    statsHowText:
      "ブラウザがファイルを読み、すべてを集計します。チャットはあなたのデバイスに残ります。",
    statsHow1Title: "デバイス上で集計",
    statsHow1Text:
      "チャットはブラウザ内で開かれ、集計されます。統計のためにサーバーやAIがチャットを読むことはありません。",
    statsHow2Title: "すべてのグラフが無料",
    statsHow2Text:
      "誰が一番書いているか、いつ書いているか、よく使う言葉や絵文字、面白い事実など。アカウントは不要です。",
    statsHow3Title: "どんなチャットにも",
    statsHow3Text:
      "カップル、親友、家族、グループ。WhatsApp、Instagram、Telegramなどのメッセンジャーに対応しています。",
    wrappedEyebrow: "今年の新機能",
    pdfEyebrow: "PDFエクスポート",
    pdfText:
      "会話全体を、統計を前に、その裏にあるすべてのメッセージを載せた、すっきり印刷できる文書にします。",
    pressTitle: "報道機関と読者からの信頼",
    faqEyebrow: "知っておきたいこと",
    aboutEyebrow: "私たちについて",
    ctaTitle: "自分のチャットを見てみますか？",
    // The feature row along the foot of the home page's first screen
    // (components/landing/HomeFeatures.vue)
    features: {
      label: "できること",
      pdfTitle: "チャットをPDFに",
      pdfText: "すべてのメッセージを、印刷して残せる形に。",
      aiEyebrow: "AIのプレゼント案",
      aiQuestion: "チャット相手への最高のプレゼントは何？",
      aiCta: "AIに聞く",
      chartsTitle: "グラフと統計",
      chartsText: "誰がいちばん、いつ、何について書いているか。",
      newYearEyebrow: "AIの新年チェック",
      newYearQuestion: "ふたりの関係のために新年の抱負を作ろう",
      newYearCta: "AIに聞く",
    },
  },
  metaJsonRequired:
    "Facebook、Messenger、Instagramでは、エクスポートを依頼するときに JSON を選択し、JSONファイルまたはZIPを開いてください。",
  telegramJsonRequired:
    "Telegram Desktopで「機械可読のJSON」を選び、result.json またはzip化されたエクスポートフォルダーをアップロードしてください。",
  // components/ChatUploadBox.vue: something else than a chat was picked.
  wrongFile: {
    photo: "これは写真かスクリーンショットで、チャットファイルではありません。",
    video: "これは動画で、チャットファイルではありません。",
    audio: "これは音声ファイルで、チャットファイルではありません。",
    pdf: "これはPDFで、チャットファイルではありません。",
    metaHtml: "このエクスポートはHTML形式です。JSON形式が必要です。",
    metaHtmlNext:
      "もう一度依頼してください：「あなたの情報をエクスポート」→「エクスポートを作成」→「デバイスにエクスポート」。開始する前に、フォーマットをHTMLではなくJSONにします。",
    brokenZip: "このZIPファイルを開けません。不完全な可能性があります。",
    brokenZipNext:
      "チャットをもう一度書き出し、ファイルの保存が終わってからここで選んでください。",
    noChatZip: "このZIPファイルにチャットは入っていません。",
    nextWhatsapp:
      "WhatsAppでチャットを開き、「チャットを書き出す」を選んでファイルを保存し、ここで選んでください。",
    next: "{messenger}からチャットをエクスポートしてファイルを保存し、ここで選んでください。",
    showSteps: "エクスポート方法を見る",
    pickAnother: "別のファイルを選ぶ",
  },
  toolDropzone: {
    localEngine: "ローカルクライアントエンジン",
    zeroCloud: "クラウドへの送信はゼロ",
    private: "100%プライベート",
    aiCloud: "クラウドAI：匿名化されたデータのみ",
    aiTraining: "学習には使用しません",
    dropTitle: "WhatsAppチャットのエクスポートをここにドロップ",
    dropSubtitle:
      "WhatsApp、Signal、Telegram、Facebook Messenger、Instagram、LINE、KakaoTalk のエクスポートに対応",
    selectFile: "チャットファイルを選択",
    trySample: "サンプルチャットで試す",
    sampleFailed:
      "サンプルチャットを読み込めませんでした。接続を確認して、もう一度お試しください。",
    analyzingTitle: "会話の空白期間を分析しています…",
    analyzingSubtitle:
      "タイムスタンプ、返信までの時間、参加者の無反応を計算しています",
    switchFile: "ファイルを切り替える",
    messagesAnalyzedIn: "{count} 件のメッセージ • {time} ミリ秒で分析",
    messagesRestored: "{count} 件のメッセージ • 新たなアップロードは不要です",
    dismiss: "閉じる",
    exportHelp: {
      open: "チャットのファイルはどうやって用意する？",
      title: "{messenger}のチャットファイルを用意する",
      intro:
        "1分ほどで終わります。スマホで手順どおりに操作して、このページに戻ってきてください。",
      remember:
        "ファイルを保存するときは、保存先のフォルダ（「このiPhone内」や「ダウンロード」など）を覚えておいてください。このあとそこから選びます。",
      cantFind: "ファイルが見つからない？",
      tipIphone:
        "iPhone：「チャットファイルを選択」をタップし、「ブラウズ」から保存したフォルダを開きます。iCloud Drive のファイルはタップするとダウンロードされます。",
      tipUnzipped:
        "スマホがファイルを展開した場合は、フォルダを開いて中の .txt ファイルを選んでください。",
      tipAndroid:
        "Android：「ダウンロード」を確認してください。このサイトをホーム画面に追加すれば、エクスポートを WhatsAnalyze に直接共有することもできます。",
      tipComputer:
        "パソコンの場合：スマホでエクスポートし、ファイルを自分宛てに送り（メール、AirDrop、クラウド）、保存してからボックスにドロップします。",
      afterError:
        "どのファイルを選べばいいか分からない？エクスポート方法を見る",
      close: "閉じる",
      introOther:
        "アプリで手順どおりに操作して、このページに戻ってきてください。",
      platforms: {
        iphone: "iPhone",
        android: "Android",
        phone: "スマホの場合",
        computer: "パソコンの場合",
      },
      jsonFormat:
        "フォーマットはHTMLではなくJSONにしてください。HTMLのエクスポートは開けず、もう一度依頼すると数日かかることがあります。",
      guides: {
        signal: {
          iphone: [
            "Signal を開き、左上のプロフィール写真をタップして、設定を選びます。",
            "チャット →「チャットをエクスポート」をタップし、Face ID、Touch ID またはパスコードで確認します。",
            "「メディアなしでエクスポート」を選びます。写真やボイスメッセージも残すなら「メディアを含めてエクスポート」を選びます。",
            "「フォルダを選択」をタップし、「ファイル」アプリで「このiPhone内」を選んで確定します。",
            "エクスポートが完了したらこのページに戻り、「チャットファイルを選択」をタップして signal-export フォルダを開きます。",
            "main.jsonl を選び、分析したいチャットを選びます。書き出しにはすべてのチャットが入っていますが、分析するのは選んだものだけです。",
          ],
          android: [
            "Signal を開き、プロフィール写真をタップして、設定を選びます。",
            "チャット →「チャット履歴をエクスポート」をタップし、指紋、顔認証または画面ロックで解除します。",
            "「メディアなしでエクスポート」を選びます。写真やボイスメッセージも残すなら「メディアを含めてエクスポート」を選びます。",
            "「フォルダを選択」をタップし、「ダウンロード」を選んで、Signal に使用を許可します。",
            "エクスポートが完了したらこのページに戻り、「チャットファイルを選択」をタップして「ダウンロード」内の signal-export フォルダを開きます。",
            "main.jsonl を選び、分析したいチャットを選びます。「チャット履歴をエクスポート」がない場合は、Play ストアで Signal を更新してください。",
          ],
        },
        telegram: {
          computer: [
            "Telegram のチャットを書き出せるのは、パソコンの Telegram デスクトップ版 (desktop.telegram.org)だけです。インストールしてログインします。",
            "チャットを開き、⋮ →「チャット履歴をエクスポート」を選びます。",
            "形式で「機械で読み取り可能な JSON」を選びます。必要ならメディアでボイスメッセージや写真も選びます。",
            "「エクスポート」をクリックして、完了するまで待ちます。",
            "このページに戻り、result.json を選びます。メディアも使うなら、書き出したフォルダ全体を ZIP にして選びます。",
          ],
        },
        facebook: {
          any: [
            "Facebook の設定からアカウントセンターを開くか、ブラウザで accountscenter.facebook.com を開きます。",
            "「あなたの情報とアクセス許可」→「あなたの情報をエクスポート」を選びます。アカウントによっては「情報をダウンロード」と表示されます。",
            "「エクスポートを作成」を選び、Facebook プロフィール、「デバイスにエクスポート」の順に選びます。",
            "「メッセージ」と期間を選び、フォーマットをHTMLではなくJSONにします。そのあと「エクスポートを開始」を選びます。",
            "Facebook がファイルを準備し、完了すると知らせてくれます。時間がかかることがあります。そのあと ZIP をダウンロードします。",
            "このページに戻り、ZIP を選んでから会話を選びます。",
          ],
        },
        instagram: {
          any: [
            "Instagram でプロフィールを開き、☰ をタップしてアカウントセンターを開くか、ブラウザで accountscenter.instagram.com を開きます。",
            "「あなたの情報とアクセス許可」→「あなたの情報をエクスポート」を選びます。アカウントによっては「情報をダウンロード」と表示されます。",
            "「エクスポートを作成」を選び、Instagram プロフィール、「デバイスにエクスポート」の順に選びます。",
            "「メッセージ」と期間を選び、フォーマットをHTMLではなくJSONにします。そのあと「エクスポートを開始」を選びます。",
            "Instagram がファイルを準備し、完了すると知らせてくれます。時間がかかることがあります。そのあと ZIP をダウンロードします。",
            "このページに戻り、ZIP を選んでから会話を選びます。",
          ],
        },
        line: {
          phone: [
            "LINE で会話を開き、上部の角にある ≡ をタップします。",
            "設定 →「トーク履歴を送信」をタップします。バージョンによっては「その他の設定」→「トーク履歴を送信」と表示されます。",
            ".txt ファイルをスマホに保存するか、自分宛てに送ります。",
            "このページに戻り、「チャットファイルを選択」をタップして .txt ファイルを選びます。",
          ],
        },
        kakaotalk: {
          phone: [
            "KakaoTalk でチャットルームを開き、≡ をタップしてから ⚙（設定）アイコンをタップします。",
            "「メッセージをエクスポート」をタップします。「テキストのみ送信」なら .txt ファイル、すべてのメッセージを保存すると写真と動画を含む ZIP になります。",
            "ファイルをスマホに保存するか、自分宛てに送ります。",
            "このページに戻り、「チャットファイルを選択」をタップして .txt ファイルか ZIP を選びます。",
          ],
          computer: [
            "KakaoTalk for Windows はチャットルームを .txt ファイルで、KakaoTalk for Mac は .csv ファイルで書き出します。",
            "アプリでチャットルームを書き出し、そのファイルをこのページのボックスにドロップします。",
          ],
        },
      },
    },
  },
  chatChooser: {
    title: "どのチャットですか？",
    intro:
      "このエクスポートには複数のチャットが含まれています。開くものを選んでください。選んだチャットはこのデバイスに残ります。",
    messages: "{count} 件のメッセージ",
  },
  uploadFlow: {
    cloudPrivateLine: "クラウドAI · 匿名化",
    skip: "アップロードへ進む",
    reportTitle: "{messenger}トークの統計を見る",
    direct: "クリックして直接アップロード",
    showSample: "先にサンプルを見る",
    optionalAiPrivateLine: "端末内でプライベート · クラウドAIは任意",
    privateLine: "100%プライベート – 何もアップロードされません",
    aiPrivateLine: "端末内の無料AI · クラウドAIは任意",
    tryNow: "今すぐチャットを分析",
    titles: {
      viewer: "{messenger}のトークを開いて読む",
      beforeSwitch: "乗り換える前に{messenger}のチャットをPDFで保存",
      voice: "{messenger}のボイスメッセージを文字に",
      ai: "{messenger}チャットのAIレポートを見る",
      pdf: "{messenger}のチャットをPDFに",
      court: "{messenger}のチャットを証拠用PDFに",
      words: "{messenger}のトークの単語を数える",
      messages: "{messenger}チャットのメッセージを数える",
      heatmap: "{messenger}で盛り上がる時間帯を見る",
      inactivity: "{messenger}の無言期間レポートを見る",
      textingFirst: "{messenger}のトークで先に送るのは誰か見る",
      losingInterest: "{messenger}の返信時間を比べる",
      whatToReply: "{messenger}のメッセージへの返信を考える",
      sameFight: "{messenger}でのケンカのパターンを見つける",
      brandon: "{messenger}での書き方を比べる",
      wrapped: "あなたの{messenger} Wrappedを見る",
      newYear: "{messenger}のトークから新年の抱負を見つける",
    },
    ctas: {
      viewer: "トークを開く",
      beforeSwitch: "チャットをPDFで保存",
      voice: "ボイスメッセージを文字起こし",
      ai: "AIでチャットを分析",
      pdf: "PDFを作成",
      court: "証拠用PDFを作成",
      wrapped: "Wrappedを作成",
    },
    ctaAnother: "別のチャットを使う",
    sample: "サンプルを見る",
    sampleWrapped: "Wrappedのサンプルを見る",
    progress: "{step} / {total}",
    back: "戻る",
    close: "閉じる",
    appTitle: "どのアプリのチャットですか？",
    appText: "ファイルの取り出し方をご案内します。",
    stepsTitle: "{messenger}のチャットファイルを取り出す",
    haveFile: "ファイルを用意できた",
    pickTitle: "チャットファイルを選ぶ",
    pickText: "いま保存したファイルです。",
    stepsAgain: "手順をもう一度見る",
    privacy:
      "ブラウザ内で読み取ります。クラウドAIに質問するか共有しない限り、チャットは端末の外に出ません。",
    reading: "{count}件のメッセージを読み取り中…",
    read: "{count}件のメッセージを読み取りました",
  },
  whoAreYou: {
    title: "あなたはどちら？",
    text: "あなたのメッセージをあなたのものとして表示します：チャット、PDF、AI、Wrappedで。この端末にだけ保存されます。",
    textReply: "返信をあなたとして書くためです。この端末にだけ保存されます。",
    skip: "スキップ",
  },
  // The hub (pages/chats.vue): every saved chat and what was done with it
  hub: {
    resultsMissing:
      "このチャットはこの端末に保存されていません。結果を見るには、もう一度アップロードしてください。",
    seoTitle: "あなたのチャット",
    lead: "このデバイスに保存済みのチャット: {n}件",
    leftOff: "前回の続き",
    continue: "続ける",
    messages: "{count}件のメッセージ",
    chipReadings: "読み取り {n}件",
    chipQuestions: "質問 {n}件",
    chipPictures: "画像 {n}件",
    chipPdfs: "PDF {n}件",
    addTitle: "チャットを追加",
    addText:
      "チャットのエクスポートをドロップしてください。ほかのアップロードと同じく、このデバイスに保存されます。",
    storage: "ストレージとプライバシー",
    empty:
      "このデバイスにはまだチャットが保存されていません。アップロードすると、ここに表示されます。",
    youAre: "あなたは{name}さんです",
    askTitle: "チャットに質問する",
    askText: "質問すると、このチャットのAI分析が開きます。",
    askLabel: "あなたの質問",
    askPlaceholder: "私たちはいつ…",
    askButton: "質問する",
    tileReading: "AIの読み取り",
    tileReadingLatest: "最新: {date}",
    tileReadingNone: "AIにこのチャットを読んでもらう",
    tileStats: "数字",
    tileStatsText: "グラフと統計",
    tilePdf: "PDF",
    tilePdfText: "チャットを文書に",
    tileWrapped: "Wrapped",
    tileWrappedText: "1年をストーリーで",
    everything: "これまでのすべて",
    everythingText: "どれでももう一度開けます。",
    undated: "日付の記録なし",
    itemFirstUpload: "最初のアップロード",
    itemUpload: "新しいエクスポート",
    itemUploadTitle: "{count}件のメッセージ、{range}",
    itemReading: "読み取り",
    itemCoach: "質問",
    itemCoachMore: "この会話にはほかに{n}件の質問があります",
    itemPicture: "共有用の画像",
    itemPictureTitle: "読み取り結果の画像",
    itemWrapped: "Wrapped",
    itemWrappedTitle: "Wrapped {year} を作成",
    itemPdf: "PDF",
    itemCourt: "裁判用の文書",
    itemVisa: "ビザ用の文書",
    itemPdfPreview: "無料プレビュー、{range}",
    itemPdfFull: "フルPDF、{range}",
    itemVoice: "ボイスメッセージ",
    itemVoiceTitle: "テキストに書き起こし",
    itemReplyTitle: "チャット全体からの返信サポート",
    known: "これまでにわかっていること",
    knownText:
      "このチャットのクラウドでの回答と分析のたびに、チャットと同じく匿名化して使われます。修正も削除もできます。",
    knownEmpty:
      "まだ何もありません。AI分析がこのチャットについて見つけたことがここに表示されます。",
    knownManage: "管理",
    knownDone: "完了",
    knownFromReading: "{date} の分析より",
    knownByYou: "あなたが追加",
    knownRemove: "削除",
    knownEdit: "この内容を修正",
  },
  chatUpdate: {
    title: "{name} とのチャットです",
    text: "{date} 以降の新しいメッセージ {count} 件。 | {date} 以降の新しいメッセージ {count} 件。",
    kept: "分析、会話、画像はそのまま残ります。",
    renamed:
      "「{name}」は保存済みチャットの「{saved}」と同じ人で、その名前のままになります。",
    update: "{name} を更新",
    separate: "別のチャットとして保存",
  },
  library: {
    toResults: "すべての結果",
    saved: "このデバイスに保存済み",
    dontKeep: "保存しない",
    notKept: "このデバイスには保存されていません",
    keep: "保存する",
    notKeptUnavailable:
      "このブラウザではここでは保存できません（例：プライベートウィンドウ）。このタブを閉じるまでチャットは開いたままになります。",
    notKeptFull:
      "このデバイスのストレージがいっぱいです。このタブを閉じるまでチャットは開いたままになります。",
    panelOpen: "このデバイスに保存されているもの",
    yourChats: "あなたのチャット",
    open: "開く",
    more: "その他の操作",
    continueIn: "{tool} で続ける",
    forget: "削除",
    forgetConfirm: "このデバイスから「{name}」を削除しますか？",
    cancel: "キャンセル",
    showAll: "すべて表示（{count}）",
    peopleMore: "{names} ほか {count} 人",
    openedAgo: "{time} に開きました",
    useSaved: "保存したチャットを使う",
    useAnother: "別の保存したチャットを使う",
    runOnChat: "{name} とのチャットでこれを実行",
    runOnGroup: "{name} でこれを実行",
    offerNote: "このデバイスに保存済み · 新たなアップロードなし",
    panelTitle: "このデバイスに保存",
    panelIntro:
      "チャットはこのブラウザに保存されるので、もう一度アップロードしなくても戻ってこられます。クラウドAIに質問するか共有しない限りデバイスの外に出ることはなく、私たちのサーバーに保存されることも一切ありません。",
    panelShared:
      "このブラウザを使う人なら誰でも開けます。共有の端末では、使い終わったら削除してください。",
    forgetThis: "このチャットを削除",
    storageTitle: "ストレージ",
    storageChats: "保存したチャットが {size} を使用しています。",
    storageSite:
      "このサイトがここに保存しているすべて：{quota} のうち {used} を使用中。",
    persisted: "このブラウザは確実に保存します。",
    notPersisted:
      "容量が少なくなったり、数週間訪れなかったりすると、このブラウザはデータを削除することがあります。",
    persistButton: "ブラウザに保存を依頼する",
    persistDenied:
      "ブラウザは保存しないことを選びました。バックアップファイルが、いつでも安全なコピーになります。",
    iosHint:
      "iPhoneとiPadでは、数週間訪れないとSafariがサイトのデータを消去することがあります。チャットを守るには、WhatsAnalyzeをホーム画面に追加してください：共有をタップし、「ホーム画面に追加」を選びます。",
    backupTitle: "バックアップ",
    backupText:
      "保存したチャットをすべて1つのファイルでダウンロードします。復元するには、このパネルか、どのアップロードボックスにでもファイルをドロップしてください。",
    backupDownload: "バックアップをダウンロード",
    backupRestore: "バックアップを復元",
    backupDownloaded: "バックアップに含まれるチャット：{count}",
    backupRestored: "バックアップから復元したチャット：{count}",
    backupInvalid: "このファイルはWhatsAnalyzeのバックアップではありません。",
    forgetTitle: "削除",
    autoForget: "90日間開かれていないチャットを削除",
    autoForgetText:
      "あなたが戻ってくるたびに確認します。サイトが閉じられている間は、ブラウザが何かを削除することはできません。",
    forgetAll: "すべて削除",
    forgetAllConfirm:
      "このデバイス上の保存されたチャット、読み取り結果、会話をすべて削除しますか？この操作は元に戻せません。",
    readingsTitle: "以前の読み取り結果",
    readingGeneral: "一般的な読み取り",
    ranLocal: "このデバイス上",
    ranCloud: "クラウド",
    ranPreview: "クラウドのプレビュー",
  },
  // The AI examples on the landing pages (components/ai/AiExamples.vue)
  aiExamples: {
    title: "相手はあなたに気がある？チャットに聞いてみましょう",
    text: "サンプルチャットは以下をご覧ください。",
    where:
      "AI分析は、お使いのデバイス上で無料で、またはより強力なクラウドAI（Pro）で実行できます。",
    pick: "質問を選ぶ",
    asks: "{name}の質問",
    sample: "サンプルのチャット",
    open: "分析をすべて表示",
    openCharts: "すべてのグラフを表示",
    note: "これはクラウドAIによるProの完全な分析です。Proがなくても、答えと最初のグラフが見られる無料プレビュー、またはデバイス上のAIによる、よりシンプルな全体の分析を利用できます。",
  },
  // The two views of the results (components/charts/Results.vue)
  resultsTabs: {
    label: "あなたの結果",
    statistics: "統計",
    ai: "AI分析",
  },
  askAiCard: {
    sent: "質問を選ぶと、チャットはお使いの端末で匿名化されてからAI（AnthropicまたはOpenAI）に送られます。",
    title: "このチャットについてAIに質問",
    text: "数字の先へ：AIにこのチャットを読ませて、あなたの質問に答えてもらいましょう。まずお使いのデバイス上で匿名化され、新たなアップロードはありません。",
  },
  resultsLenses: {
    title: "もっと詳しく見る",
    text: "各メッセージが送られた時刻から答えを導き、お使いのデバイス上で数えています。",
  },
  toolsAi: {
    autoSend: "{n}秒後にAIへ送信します",
    autoSendCancel: "キャンセル",
    sendButton: "この分析を {name} に送る",
    sendButtonAnyone: "この分析を送る",
    sendPreparing: "プライベートなリンクを作成しています…",
    sendPreviewMessage: "{name} へのあなたのWhatsAppメッセージ",
    sendPreviewPage: "リンクを開いたときに {name} が見る内容",
    sendWhatsApp: "WhatsAppで送る",
    sendBack: "戻る",
    sendDone:
      "WhatsAppが開きます。そこで {name} とのチャットを選んで送信してください。",
    shareTitle: "この分析を誰かに渡す",
    shareTextPlain: "分析全文を非公開リンクで送れます。",
    shareButton: "リンクをシェア",
    shareCopy: "リンクをコピー",
    shareCopiedCard:
      "リンクをコピーしました。チャットに貼り付けると、カードがプレビューに表示されます。",
    shareDrawing: "カードを描いています…",
    shareRetry: "もう一度試す",
    shareCardRefused: "このチャットは描けませんが、リンクは使えます。",
    sharePrivacyCard:
      "リンクを知っている人は30日間、絵とその一言を見られます。分析結果そのものはエンドツーエンドで暗号化されたままです。",
    sharePrivacyPlain:
      "リンクはエンドツーエンドで暗号化されています。リンク全体を持つ人だけが開けます。",
    shareMessage: "AIが見た私たちのチャット：",
    sharePreviewAbout:
      "AIが私たちのチャットを読みました：誰がどんな役か、どう話しているか、何について話しているか。タップして分析全文を見る。",
    imageKicker: "AIが見た私たちのチャット",
    coverDrawing: "あなたの絵を描いています…",
    coverReady: "あなたの絵ができました",
    coverWhole: "全体を見る",
    coverLocked: "あなたの絵はProで見られます",
    coverShare: "共有",
    passOnText:
      "{name}に送れば、この分析をそのまま見て、自分の分析も受け取れます。リンクを誰かとシェアすることもできます。",
    passOnTextAnyone:
      "相手に送れば、この分析をそのまま見て、自分の分析も受け取れます。リンクを誰かとシェアすることもできます。",
    passOnLink:
      "リンクを誰とでもシェアできます。この分析がそのまま見られます。",
    coverFailed: "絵を描けませんでした。",
    coverNoMore: "今日の絵はすべて描きました。また明日。",
    bubbleNow: "今",
    coverDrawnBy:
      "絵はOpenAIが分析の役割・雰囲気・話題・ひとつの場面から描き、名前やトークのメッセージは使いません。",
    imageAlt: "チャットのイラスト：{vibe}",
    sendFineprint:
      "リンクは暗号化されているので、リンク全体を持っている人だけが開けます。含まれるのはこの分析であり、チャットそのものではありません。",
    sendMessageBetter:
      "WhatsAppのチャットをもとに、私たちがどうすればもっとうまくコミュニケーションできるかをAIに聞きました。AIの答えはこちらです：{link}",
    sendMessageNone:
      "AIに私たちのWhatsAppチャットを読んでもらいました。AIが見た内容はこちらです：{link}",
    sentEyebrow: "あなたとシェアされました",
    sentTitle: "{name} があなたのチャットの分析をシェアしました",
    sentTextBetter:
      "{name} は、あなたのWhatsAppチャットをもとに、二人がどうすればもっとうまくコミュニケーションできるかをAIに聞きました。これは {name} が受け取った分析で、変更はありません。",
    sentTextNone:
      "{name} は、二人の間のWhatsAppチャットをAIに読ませました。これは {name} が受け取った分析で、変更はありません。",
    sentNote:
      "これはAIがチャットから読み取った内容であり、{name} が書いたものではありません。",
    sentCtaTitle: "このチャットについて自分の分析を取得",
    sentCtaText:
      "同じチャットがあなたのスマホにもあるはずです。WhatsAppからエクスポートして、AIがそこに何を読み取るかを確認しましょう。最初の分析は無料プレビューで、AIが見る前にチャットはあなたのデバイス上で匿名化されます。",
    sentCtaUpload: "自分のチャットで試す",
    sentCtaSample: "まずはサンプルで試す",
    cloudAllowance: "今日のクラウド分析はあと {remaining} / {limit} 回です",
    cloudAllowanceOut:
      "今日のクラウド分析の回数を使い切りました。新しい分は明日になります。",
    faq6Q: "クラウドAIを使う前に、削除しておくべきものはありますか？",
    faq6A:
      "送信される前に、チャット参加者の名前、電話番号、メールアドレス、リンク、銀行口座番号（IBAN）は自動的に置き換えられます。メッセージ内のほかの名前はそのまま残ります。ただし、チャットに入力されたパスワード、PIN、その他の秘密情報は確実には認識できません。もしチャットにそれらが含まれている場合は、デバイス上のAIを使うか、「クラウドAIが受け取る内容を正確に見る」を開いて、先に確認してください。",
    askTitle: "自分向けにする（任意）",
    askMeLabel: "あなたはどちらですか？",
    askLabel: "何を知りたいですか？",
    ask_into: "相手は自分に気があるでしょうか？",
    ask_arguments: "どちらの言い分がより説得力があるでしょうか？",
    ask_worried: "何か心配すべきことはありますか？",
    ask_gift: "相手へのプレゼントには何がいいでしょうか？",
    ask_effort: "このチャットにより努力しているのは誰でしょうか？",
    ask_better: "どうすればもっとうまくコミュニケーションできるでしょうか？",
    askCustom: "自分で質問する",
    askCustomPlaceholder:
      "例：どうして私たちの会話はいつも途切れてしまうのでしょうか？",
    askNeedsMe:
      "AIが誰が質問しているかわかるように、まずどちらがあなたかを選んでください。",
    askAboutBoth:
      "二人の名前を入れて書かれるので、あとで {name} に送ることができます。",
    askBackgroundLabel: "AIに知っておいてほしいことは？",
    askBackgroundPlaceholder: "例：7月に別れたけれど、今も毎日話しています。",
    askBackgroundNote:
      "チャットには表示されていない情報、たとえば互いの関係やチャットの外で起きたことなどです。チャット参加者の名前、番号、リンクは、チャットと同様に削除されます。",
    progressKeepOpen:
      "このページを開いたままにしてください。アプリを切り替えるとAIが一時停止します。",
    reportCoverage:
      "{total} 件のメッセージ、{from} – {to} · AIが読んだのは {read} 件",
    reportCoverageParts:
      "{total} 件のメッセージ、{from} – {to} · AIが {parts} 回に分けて {read} 件を読みました",
    progressRead: "チャットを読んでいます：{total} 回中 {part} 回目",
    progressWrite: "レポートを書いています…",
    localCrashed:
      "前回は、このデバイスでデバイス上のAIを動かすためのメモリが足りず、ページが再読み込みされました。他のアプリやタブを閉じてから、もう一度お試しいただくか、どのスマホでも動くクラウドAIをお使いください。",
    progressDownload:
      "AIモデルをダウンロードしています（最初の1回のみ）：{total} MB 中 {done} MB",
    progressEta: "残りおよそ {time}",
    progressEtaPending: "残り時間を計算しています…",
    progressPrepare:
      "お使いのデバイスでAIを準備しています。これ以上ダウンロードはありません…",
    stage_download: "ダウンロード中",
    stage_prepare: "準備中",
    stage_read: "読み取り中",
    localDownloaded: "このデバイスにはダウンロード済みです",
    dataTitle: "モバイルデータで {gb} GB をダウンロードしますか？",
    dataTextCellular:
      "モバイルデータを使用しているようです。デバイス上のAIには約 {gb} GB の一度きりのダウンロードが必要で、データプランを使い切ったり、追加料金がかかったりする可能性があります。できれば先にWi-Fiに接続してください。",
    dataTextUnknown:
      "Wi-Fiに接続しているかどうかを判断できません。デバイス上のAIには約 {gb} GB の一度きりのダウンロードが必要です。モバイルデータでは、データプランを使い切ったり追加料金がかかったりする可能性があります。",
    dataContinue: "そのままダウンロード",
    dataCancel: "Wi-Fiを待つ",
    seoTitle:
      "AI WhatsAppチャット分析ツール – AIによるチャット分析、無料プレビュー",
    seoDescription:
      "WhatsAppのAIチャット分析：相手は自分に気があるか、誰がより努力しているか、何がよく話題になるか。まずデバイス上で匿名化。無料プレビュー、アカウント不要。",
    ogTitle: "AI WhatsAppチャット分析ツール",
    ogDescription:
      "AIにWhatsAppチャットを読ませて、誰がどんな人か、どうやり取りしているか、何について話しているかを教えてもらいましょう。デバイス上で、またはクラウドで、プライベートに。",
    heroEyebrow: "AIによるチャット分析",
    heroTitle: "AI WhatsAppチャット分析ツール",
    heroSubtitle: "それぞれの書き方を知り、トークの名場面を振り返れます。",
    heroNote: "端末内の無料AI · クラウドAIに届くのは匿名化された抜粋だけ",
    chooseEyebrow: "あなたのAIレポート",
    askedLabel: "あなたの質問",
    askChange: "質問を変える・背景を加える",
    chooseTitle: "AIにチャットを読ませる",
    chooseText:
      "何かが送信される前に、ブラウザがチャットを匿名化します。クラウドAIはどのスマホでも動き、最も深い答えを出します。何も端末の外に出したくない場合は、下のプライベートモードを使ってください。",
    privateTitle: "プライベートモード",
    privateDownload: "このデバイスで動作、約 {gb} GB のダウンロード",
    privateDownloaded: "このデバイスで動作、ダウンロード済み",
    privateUnavailable: "このデバイスで動作、ここでは利用できません",
    privateEnglish:
      "分析は英語で表示されます。端末上の小さなモデルは日本語に対応していません",
    localTitle: "代わりにこのデバイスで実行",
    localTag: "最大のプライバシー · オフラインでも動作",
    localPro1: "何も端末の外に出ません。匿名化されたものでさえも",
    localPro2: "無料、アカウント不要",
    localPro3: "モデルをダウンロードすれば、オフラインでも動作します",
    localCon1: "大きな一度きりのダウンロード：約 {gb} GB",
    localCon2:
      "新しめのスマホまたはパソコンが必要で、すべての端末で動くとは限りません",
    localCon3:
      "小さなモデルのため、インサイトはよりシンプルです。長いチャットは分けて読むので、数分かかります",
    localButton: "このデバイスで分析",
    localUnsupported:
      "お使いのブラウザはWebGPUに対応していません。デバイス上のAIにはWebGPUが必要です。最新のChrome、Edge、Safariを試すか、クラウドAIをお使いください。",
    localUnsupportedDevice:
      "このデバイスでは今すぐデバイス上のAIを動かせません。クラウドAIはどのスマホでも動きます。",
    cloudTitle: "匿名化されたクラウドAI",
    cloudTag: "おすすめ · 最高品質",
    cloudTagPreview: "おすすめ · 無料プレビュー",
    cloudPro1:
      "まずデバイス上で匿名化：チャットの全員が「Person A」「Person B」…になり、電話番号、メールアドレス、リンク、IBANは送信前に削除されます",
    cloudPro2: "最先端のAIモデル：はるかに深く、正確なインサイト",
    cloudPro3: "どのスマホでも動き、約30秒で準備できます",
    cloudPro4:
      "一度に約10,000件のメッセージまで読めます。ほとんどのチャット全体に対応",
    cloudPro4Preview:
      "無料、アカウント不要：要約、あなたの質問への答え、各セクションの最初の内容",
    cloudCon1:
      "匿名化された抜粋が端末の外に出ます。AIプロバイダー（AnthropicまたはOpenAI）が処理します",
    cloudCon2: "完全なレポートは WhatsAnalyze のサブスクリプションに含まれます",
    cloudButton: "AIレポートを取得",
    cloudSubscribe: "完全なレポートを購読",
    cloudPreviewButton: "無料のAIプレビューを取得",
    error_preview_used:
      "今日の無料プレビューは使い切りました。完全なレポートを購読するか、明日もう一度お試しください。",
    fallbackLocal:
      "待つ必要はありません：代わりにこのデバイスで実行してください。無料で、何も端末の外に出ません。",
    lockedTitle: "Proなら",
    lockedPro1: "チャット全体にわたる完全なリーディング",
    lockedPro2: "その後のどんな質問にもコーチ",
    lockedPro3: "返信ヘルプ：何と返すか",
    lockedPro4: "リーディングのシェア画像",
    lockedPro5: "チャットが続いたら、あとでもう一度読める",
    previewPartial:
      "プレビューはこのチャットの一部を読みます。完全なリーディングはすべてを読みます。",
    previewPartialLong:
      "プレビューはこのチャットの一部を読みます。完全なリーディングはその4倍を読みます。",
    lockedButton: "完全なレポートをロック解除",
    cloudConsent:
      "送信する前に、チャット参加者の名前、電話番号、メールアドレス、リンクは置き換えられます。メッセージ内のほかの名前はそのまま残ります。チャットは保存せず、プロバイダーはそれで学習しません。",
    cloudConsentKnown:
      "このチャットの以前の分析でわかったことも、同じように匿名化して一緒に送信されます。「あなたのチャット」でいつでも削除できます。",
    builtOn: "以前の分析でわかった {n} 件をもとにしています",
    coachSentKnown: "一緒に送信された、以前の分析でわかったこと:",
    previewToggle: "クラウドAIが受け取る内容を正確に見る",
    previewText:
      "これが送信されるすべてです。AIの答えが届くと、実際の名前はあなたのデバイス上で元に戻されます。",
    progressLocal: "AIがお使いのデバイス上であなたのチャットを読んでいます…",
    progressCloud: "AIがチャットを読んでいます…約20秒かかります。",
    error_local:
      "デバイス上のAIを実行できませんでした。もう一度お試しいただくか、クラウドAIを使ってください。",
    error_local_unsupported:
      "このブラウザではまだデバイス上のAIを実行できません。最新のChromeまたはEdgeを試すか、クラウドAIを使ってください。",
    error_local_memory:
      "デバイス上のAIがメモリ不足になりました。他のタブを閉じてからもう一度お試しいただくか、クラウドAIを使ってください。",
    error_cloud:
      "クラウドAIは今利用できません。1分ほど待ってから、もう一度お試しください。",
    error_not_subscribed:
      "サブスクリプションを確認できませんでした。サブスクリプションのページで、もう一度ログインしてください。",
    error_daily_limit:
      "クラウド分析の今日の上限に達しました。明日もう一度お試しください。",
    error_local_invalid:
      "デバイス上のAIがこのチャットをうまく処理できませんでした。もう一度お試しいただくか、より良い結果のためにクラウドAIを使ってください。",
    error_no_messages:
      "このチャットには、分析できるテキストメッセージが見つかりませんでした。",
    error_local_gpu:
      "グラフィックスドライバーのせいで、デバイス上のAIを起動できませんでした。ブラウザを再起動すると改善することが多いです。またはクラウドAIを使ってください。",
    error_local_network:
      "AIモデルのダウンロード中に接続が切れました。接続を確認してもう一度お試しください。ダウンロードは止まったところから続きます。またはクラウドAIを使ってください。",
    error_local_storage:
      "このデバイスにはAIモデル用の空き容量が足りません。容量を空けてもう一度お試しいただくか、クラウドAIを使ってください。",
    error_preview_cap:
      "今日の無料のクラウドプレビューはすべて使い切られました。完全なレポートを購読するか、明日もう一度お試しください。",
    localUnsupportedGpu:
      "グラフィックスドライバーのせいで、デバイス上のAIを起動できませんでした。ブラウザを再起動すると改善する場合があります。クラウドAIならすぐに使えます。",
    localUnsupportedStorage:
      "デバイス上のAIには約 {gb} GB の空き容量が必要ですが、このデバイスには今その余裕がありません。容量を空けるか、クラウドAIをお使いください。",
    fallbackSends:
      "デバイス上のAIは、チャットの内容を何も送信していません。このボタンを押すと、チャットのメッセージがデバイスの外に出て、クラウドAI（AnthropicまたはOpenAI）に送信されます。",
    localRetry: "このデバイスでもう一度試す",
    computerText:
      "プライベートのままにしたい場合は、ノートパソコンやパソコンでお試しください。そちらで WhatsAnalyze を開き、チャットをもう一度読み込む必要があります。最新のChrome、Edge、Safariと、約1.5 GBの空き容量、十分な性能のグラフィックチップが必要なため、すべてのパソコンで動くわけではありません。",
    computerLink: "リンクをパソコンに送る",
    fallbackPreview: "代わりに無料のクラウドプレビューを試す",
    fallbackCloud: "代わりにクラウドで分析",
    dataUseCloud: "代わりにクラウドAIを使う",
    progressRetry:
      "接続が切れました。ダウンロードを止まったところから再開しています…",
    reportCloud: "クラウドAIで分析",
    reportLocal: "お使いのデバイスで分析",
    reportTitle: "AIがあなたのチャットで見ているもの",
    peopleTitle: "誰が誰か",
    dynamicsTitle: "やり取りの仕方",
    topicsTitle: "話している内容",
    highlightsTitle: "印象的な瞬間",
    reportDisclaimer:
      "AIが読み取るのは書かれた内容のパターンで、チャットの外で起きたことではありません。引用をタップして、ご自身で確かめてください。",
    whyTitle: "そう考える理由",
    nextStepsTitle: "これをどう活かすか",
    stepTry: "試す",
    stepAsk: "コーチに聞く",
    stepWatch: "見守る",
    remindButton: "4週間後にリマインド",
    remindDone: "記録しました。リマインダーは近日公開です。",
    badgeStarts: "会話を始める人",
    badgeReply: "いつもの返信時間",
    pace_week: "週あたりのメッセージ",
    pace_month: "月あたりのメッセージ",
    pace_quarter: "3か月あたりのメッセージ",
    badgeEarlier: "以前",
    badgeRecent: "直近3か月",
    lockedQuotes: "{n}件のメッセージを引用",
    lockedMoments: "あと{n}つの瞬間",
    lockedWhy: "理由：{n}点",
    lockedSteps: "試すこと1つ · コーチに聞くこと1つ · 見守ること1つ",
    ratingQuestion: "しっくりきましたか？",
    ratingUp: "はい、しっくりきた",
    ratingDown: "いいえ、しっくりこない",
    ratingThanks: "教えてくれてありがとう。",
    ratingReason_generic: "ありきたり",
    ratingReason_wrong: "間違っている",
    ratingReason_nothing_new: "新しい発見がない",
    ratingReason_too_short: "短すぎる",
    tryCloud: "クラウドAIと比べる",
    // The reading's charts
    storyTitle: "これまでのふたりの物語",
    storyTap: "気になる場面をタップ",
    moodTitle: "月ごとの雰囲気",
    moodSub: "メッセージの言葉から集計",
    moodLaughs: "笑い",
    moodWarm: "あたたかい言葉",
    moodSorrys: "ごめん",
    changedTitle: "最近変わったこと",
    changedSub: "直近3か月とそれ以前の比較",
    changedSame: "変わらず",
    changedReply: "{name}のいつもの返信時間",
    changedLaughs: "月あたりの笑い",
    changedStarts: "{name}から始まる会話",
    scoreTitle: "おふたり",
    scoreSub: "メッセージの書き方から見た相性",
    scoreLabel: "相性：100点中{n}点",
    scoreWarmth: "あたたかさ",
    scoreWarmthWhy: "メッセージの{n}%にあたたかい言葉か笑い",
    scoreRepair: "仲直り",
    scoreRepairWhy:
      "{total}回の「ごめん」のうち{n}回は、1日以内にあたたかい言葉か笑いが続きました",
    scoreBalance: "バランス",
    scalesTitle: "メッセージのスタイル",
    scalesSub: "メッセージの書き方から",
    scale_direct_from: "はっきり言う",
    scale_direct_to: "ほのめかす",
    scale_reply_from: "返信が早い",
    scale_reply_to: "返信が遅い",
    scale_planner_from: "計画派",
    scale_planner_to: "その場派",
    scale_emoji_from: "絵文字たっぷり",
    scale_emoji_to: "文字だけ",
    balanceTitle: "どちらが何を担っているか",
    balance_starts: "会話を始める",
    balance_messages: "メッセージ",
    balance_questions: "質問する",
    balance_sorry: "謝る",
    balance_laughs: "笑う",
    balanceNote: "直近3か月。黒い印はそれ以前です。",
    balanceWhole: "最近は少ないためチャット全体で集計：{rows}。",
    attachment_secure: "安定型",
    attachment_anxious: "不安型",
    attachment_avoidant: "回避型",
    anotherTitle: "別のチャットも試す",
    anotherText:
      "親友、家族、いつもにぎやかなグループ。どのチャットにもそれぞれの物語があります。",
    anotherButton: "別のチャットを選ぶ",
    coachTitle: "チャットに質問する",
    coachText:
      "このチャットについて何でも質問して、各回答がどのメッセージから来ているかを確認できます。または、これから送るメッセージを貼り付けて、より落ち着いた明確な版を受け取ることもできます。",
    coachSuggestions: "質問してみる：",
    coachRead:
      "{conversations} 件の会話から {messages} 件のメッセージを読みました",
    coachSeeSent: "送信された内容を見る",
    coachSentNote:
      "あなたの質問と、これらの抜粋は、回答のためにOpenAIに送信されました。送信前にチャット参加者の名前はあなたのデバイス上で置き換えられています。ほかの名前はそのまま残り、ニックネームや別の表記の名前は見落とされることがあります。",
    coachSentQuestion: "送信されたあなたの質問：",
    coachSentExcerpts: "この質問のために選ばれた抜粋：",
    coachSentSample: "すべての質問に一緒に送られるサンプル：",
    coachCite: "{name} からのメッセージを開く（{date}）",
    coachChatTitle: "チャットの中",
    coachClose: "閉じる",
    coachNudgeTitle: "今日の無料の質問はこれで最後でした",
    coachNudgeText:
      "Proで質問を続けましょう：毎日、より多くの質問と読み取りが可能で、それぞれがチャットのより多くを読みます。",
    coachNudgeButton: "Proで質問を続ける",
    suggest_none_1: "私たちは何についていちばん話しますか？",
    suggest_none_2: "いちばん面白かった瞬間は？",
    suggest_none_3: "私たちのチャットは時間とともにどう変わりましたか？",
    suggest_into_1: "相手はいつ私に最も好意的に見えましたか？",
    suggest_into_2: "最近、相手の返信は変わりましたか？",
    suggest_into_3: "私が返信を止めたとき、相手はどうしますか？",
    suggest_arguments_1: "私たちの口論はいつもどう始まりますか？",
    suggest_arguments_2: "ケンカの後、どうやって仲直りしますか？",
    suggest_arguments_3: "最後の口論は何についてでしたか？",
    suggest_worried_1: "ここ数週間で何が変わりましたか？",
    suggest_worried_2: "一緒に話し合うべきパターンはありますか？",
    suggest_worried_3: "相手は私に何を求めているように見えますか？",
    suggest_gift_1: "相手が好きだと言ったり、欲しがったりしているものは？",
    suggest_gift_2: "相手をわくわくさせた場所や計画は？",
    suggest_gift_3: "相手を幸せにする小さなことは？",
    suggest_effort_1: "より頻繁に予定を提案するのは誰ですか？",
    suggest_effort_2: "より多く相手に質問するのは誰ですか？",
    suggest_effort_3:
      "どちらかが、ある時期から努力を減らしたことはありますか？",
    suggest_better_1: "私たちはどこで互いを誤解しますか？",
    suggest_better_2: "話すとき、私たちがうまくできていることは？",
    suggest_better_3: "次回は何を違う言い方で伝えられますか？",
    suggest_topic: "私たちは「{topic}」について何と言っていましたか？",
    coach_ask: "質問する",
    coach_reply: "返信を手伝って",
    coachPlaceholder_ask:
      "例：なぜ私たちの口論はいつもエスカレートするのでしょう？",
    coachPlaceholder_reply: "送りたいメッセージを貼り付けてください…",
    coach_play: "会話をリハーサルする",
    coachPlaceholder_play: "例：明日、大切にされていない気がすると伝えたい。",
    coachPlayIntro:
      "伝えたいことを書いてください。このチャットで相手が似たことにどう反応したかをAIが調べ、どんな反応がありそうかをお伝えします。確実にわかるわけではありません。",
    coachPlayGateTitle: "話す前に、会話をリハーサル",
    coachPlayGateText:
      "伝えたいことを書くと、最も高性能なAIが、このチャットでのこれまでの反応をもとに、相手がどう反応しそうか、どう言えば伝わりやすいかをお伝えします。Ultraの機能です。",
    coachNotePlay: "最も高性能なAIモデルを使います。1日に数回使えます。",
    coachNotePlayLeft: "最も高性能なAIモデルを使います。今日の残り：{n}回。",
    error_play_daily_limit:
      "今日の会話のリハーサルはすべて使いました。明日また使えます。それまでは質問を続けられます。",
    error_play_cap:
      "今日の会話のリハーサルは、全員分の上限に達しました。明日もう一度お試しください。",
    coachSend: "送信",
    coachThinking: "あなたのチャットについて考えています…",
    coachNoteLocal:
      "お使いのデバイス上で動作し、直近のいくつかのメッセージを覚えています。",
    coachNoteCloud: "各メッセージは、今日のクラウド分析のうち1回を使います。",
    coachNoteFree:
      "無料プレビュー：1日数回のクラウド返信。Proならもっと使えます。",
    coachNoteFreeLeft:
      "今日の無料のクラウド返信はあと {n} 回です。Proならもっと使えます。",
    sampleButton: "AIの読み取り結果を見る",
    sampleNote:
      "サンプルのチャット：そのAIの読み取り結果は事前に作られているので、無料です。あなた自身のチャットのための無料プレビューは残ります。",
    sampleCustom:
      "自分の質問には、自分のチャットが必要です。サンプルでは、上の質問から1つ選んでください。",
    progressSample: "AIがサンプルのチャットを読んでいます…",
    sampleReport:
      "これがサンプルのチャットの完全な読み取り結果で、事前に準備されたものです。",
    sampleOwnChat: "自分のチャットで試す",
    sampleYoursTitle: "次はあなたの番：あなたのチャットは何を語るでしょうか？",
    sampleYoursText:
      "WhatsAppから数回タップしてチャットをエクスポートし、ファイルを選んでください。最初の読み取り結果は無料プレビューで、約20秒で準備ができます。AIが見る前に、チャットはあなたのデバイス上で匿名化されます。",
    sampleYoursButton: "自分のチャットファイルを選ぶ",
    sampleYoursGuide: "まだエクスポートしていませんか？方法はこちら",
    sampleNoteLocal:
      "サンプルのチャット：プライベートモードの読み取り結果は、そのモデルで事前に作られています。試すのにダウンロードは不要です。",
    privateSample: "サンプルは準備済み、ダウンロード不要",
    sampleReportLocal:
      "これはプライベートモードのモデル（{model}）がサンプルのチャットについて書いたもので、事前に作成し、手を加えていません。あなた自身のチャットでは、モデルを一度ダウンロード（約 {gb} GB）し、お使いのデバイスでチャットを読みます。",
    compareLocal: "プライベートモードと比べる",
    coachSampleIntro: "どれかを試してください：",
    coachSampleDraft: "{name} からの下書き",
    coachNoteSample:
      "サンプルのチャット：これらの回答は事前に作られています。自分のチャットなら、何でも質問できます。",
    error_coach_free_used:
      "今日の無料の返信は使い切りました。明日またお越しいただくか、Proを使って毎日より多くの返信を受け取ってください。",
    error_coach_local_unchanged:
      "このデバイスでは、AIがこの下書きを書き直せませんでした。伝えたいことをもう少し詳しく書いてみるか、クラウドのコーチを使ってください。",
    coachSupportTitle:
      "深刻な状況のようです。ひとりで抱え込まなくて大丈夫です。",
    coachSupportText:
      "ご自身や他の誰かが危険な状況にある場合は、今すぐお住まいの地域の緊急通報番号に連絡してください。無料で秘密厳守の、訓練を受けた人によるサポートは、findahelpline.com でお住まいの国の相談窓口を探せます。",
    coachWhoAmI: "あなたはどちらですか？",
    coachReplyTo: "どのメッセージに返信しますか？",
    coachPickHint: "返信するメッセージをタップしてください。",
    coachYouAre: "あなたは",
    coachYouArePick: "先にメッセージを選んでください",
    coachNotInChat: "このチャットには参加していません",
    coachYou: "あなた",
    coachOlder: "前のメッセージを表示",
    coachPartOf: "私はこのチャットの一員です",
    coachGateHint:
      "これは、自分も参加したチャットのためのものです。どちらがあなたかがわかると、AIはあなたの側から答えられます。",
    coachSupportTitle_minor:
      "これは、AIではなく信頼できる大人が必要な状況です。",
    coachSupportText_minor:
      "18歳未満の人が大人から恋愛的または性的なメッセージを受け取ったり、秘密にするよう、写真を送るよう、あるいは会うよう求められたりした場合、それは決してその子のせいではありません。メッセージを保存し、信頼できる大人に伝え、お住まいの国の子ども向け相談窓口を findahelpline.com で探してください。今まさに誰かが危険な場合は、地域の緊急通報番号に電話してください。",
    fullAnalyzer: "すべての統計とグラフを見る →",
    howEyebrow: "仕組み",
    howTitle: "チャットを渡さずにAIのインサイトを得る",
    howText:
      "チャットはブラウザ内で読まれます。AIが見るのは、短く匿名化された要約だけです。",
    how1Title: "デバイス上で匿名化",
    how1Text:
      "AIがチャットを見る前に、チャット参加者の名前は「Person A」「Person B」になり、電話番号、メールアドレス、リンクは削除されます。実際の名前は、あなたの画面上でのみ元に戻されます。",
    how2Title: "AIの選択肢",
    how2Text:
      "コンパクトなオープンモデルをブラウザ内で丸ごと動かすか、最も鋭い分析のために最先端のクラウドモデルを使えます。",
    how3Title: "どんなチャットにも対応",
    how3Text:
      "カップル、親友、家族のグループ、仕事のチャット。AIがあなたの言語で、役割、やり取りの仕方、話題、印象的な瞬間を説明します。",
    stepsEyebrow: "ステップごとに",
    stepsTitle: "WhatsAppチャットのエクスポート方法",
    step1Title: "チャットを開く",
    step1Text:
      "WhatsAppで、チャットまたはグループを開き、上部の名前をタップします。",
    step2Title: "メディアなしでエクスポート",
    step2Text:
      "下にスクロールして「チャットを書き出す」をタップし、「メディアなし」を選びます。",
    step3Title: "ここにアップロード",
    step3Text:
      "ファイルを保存して、上のボックスにドロップしてください。ブラウザ内で読み取られます。",
    guideLink: "iPhoneとAndroidの詳しいエクスポートガイド",
    faqTitle: "よくある質問",
    faq1Q: "無料のAI WhatsAppチャット分析ツールはありますか？",
    faq1A:
      "はい。クラウドAIは、アカウントなしで無料プレビューを提供します：要約、あなたの質問への答え、各セクションの最初の内容です。完全なクラウドレポートは WhatsAnalyze のサブスクリプションに含まれます。デバイス上のモードは完全に無料で、アカウントも不要です。小さなAIモデルが一度だけブラウザにダウンロードされ、対応する端末上でチャットをローカルに分析します。",
    faq2Q: "AIを使うとチャットはアップロードされますか？",
    faq2A:
      "デバイス上のAIでは、何もアップロードされません。クラウドAIでは、匿名化された抜粋だけが送信されます。まずブラウザがチャット参加者の名前をプレースホルダーに置き換え、電話番号、メールアドレス、リンクを削除します。開始前に、何が送信されるかを正確に確認できます。私たちはそれを保存せず、AIプロバイダーもそれを学習には使いません。",
    faq3Q: "どのAIモデルを使っていますか？",
    faq3A:
      "お使いのデバイス上では、WebGPUを通じてブラウザ内で動く小さなオープンモデルです。パソコンではQwen 3.5（2B）、スマホではLlama 3.2（1B）。クラウドでは、AnthropicのClaude、またはOpenAIのGPTの、その時点で最良の結果を出す最新モデルです。",
    faq4Q: "AIはチャットについて何を教えてくれますか？",
    faq4A:
      "要約と全体の雰囲気、それぞれの人の役割と書き方、やり取りの仕方（誰から話し始めるか、バランス、温かさ）、繰り返し出てくる話題、いくつかの印象的な瞬間です。",
    faq5Q: "なぜデバイス上のAIはスマホで動かないのですか？",
    faq5A:
      "WebGPUと、AIモデル用に約1GBの空きメモリが必要です。新しいiPhone（iOS 26以降）と、Chromeを使う最近のほとんどのAndroidスマホでは動かせます。古い端末では動かせませんが、他のアプリを閉じると役立ちます。クラウドAIはどこでも動きます。",
    faq7Q: "ChatGPTでWhatsAppチャットを分析できますか？",
    faq7A:
      "エクスポートしたチャットをChatGPTなどのチャットボットに貼り付けたりアップロードしたりできますが、その場合、本名や電話番号などもすべてそのまま受け取られます。WhatsAnalyzeはまさにこの一点のために作られています。AIが見る前に、ブラウザがチャット参加者の名前、電話番号、メールアドレス、リンクを置き換え、クラウドAIは一度に約10,000件のメッセージまで読み、答えは雰囲気、各人の役割、やり取りの仕方、繰り返し出てくる話題をまとめたレポートとして届きます。または、デバイス上のAIで、すべてを自分の端末に残すこともできます。",
    faq8Q: "AIによるチャット分析はどう動くのですか？",
    faq8A:
      "WhatsAppでチャットをエクスポートし（「メディアなし」で十分です）、.zipまたは.txtファイルをここにドロップしてください。ブラウザがファイルを読み、匿名化します。「相手は自分に気があるか」「誰がより努力しているか」などの質問を選び、AIがどこで動くかを選びます：クラウドで匿名化（約30秒で準備完了）、またはご自身のデバイス上。その後、AIがチャットを読み、レポートを書きます。要約、雰囲気、各人の役割、やり取りの仕方、繰り返し出てくる話題、そしてあなたの質問への答えです。",
    ctaTitle: "AIの目を通して、自分のチャットを見てみませんか？",
    ctaButton: "チャットをアップロード",
    ctaNote: "設計段階からのプライバシー · AIがどこで動くかはあなたが選べます",
    ask_newyear: "ふたりの関係のために新年の抱負を作ろう",
    prompt_newyear:
      "私たちのチャットに必要な新年の抱負は？確認：呼びかけに応えているか、良い知らせへの反応、誰から始めるか、実現しなかった計画、繰り返す摩擦、感謝と支え、最高の瞬間、話に出た目標。一人ひとりと二人一緒の抱負を。",
    suggest_newyear_1: "今年計画したのに、やらなかったことは？",
    suggest_newyear_2: "今年いちばん近くに感じたのはいつ？",
    suggest_newyear_3: "今年で終わりにしたいことは？",
    sampleSeasonal:
      "この質問には自分のチャットが必要です。サンプルの読み取り結果は、ほかの質問のために作られています。",
    proOnlyTag: "PRO限定 · 完全版",
    proOnlyNote:
      "新年の診断はProの機能です。この質問には無料プレビューはありません。",
    proOnlyButton: "Proで利用する",
    resolutionsTogether: "二人で",
    error_pro_only: "この質問はProの機能です。",
  },
  toolsInactivity: {
    breadcrumbHome: "WhatsAnalyze",
    breadcrumbTools: "ツール",
    breadcrumbCurrent: "無反応トラッカー",
    seoTitle:
      "最後にメッセージを送ったのは誰？WhatsApp の無反応・空白期間トラッカー – WhatsAnalyze",
    seoDescription:
      "WhatsApp の無反応チェッカー（無料）。最後のメッセージの送信者、チャットが途切れている期間、既読無視（ゴースティング）、返信までの時間をブラウザ内で100%非公開で分析します。",
    ogTitle:
      "最後にメッセージを送ったのは誰？WhatsApp の無反応・空白期間トラッカー",
    ogDescription:
      "WhatsApp の最後のメッセージの送信者、会話が途絶えている期間、返信までの時間を、サーバーへのアップロードなしで確認できます。",
    heroEyebrow: "無料の WhatsApp ツール",
    heroTitle: "最後にメッセージを送ったのは誰？無反応・空白期間トラッカー",
    heroSubtitle:
      "最後のメッセージの送信者を見つけ、途切れている期間を計算し、返信までの時間を測定して、過去の会話の空白期間を特定します。",
    heroNote: "無料 · アカウント不要",
    reportEyebrow: "チャットのライブ分析",
    reportTitle: "会話の無反応レポート",
    reportText:
      "ブラウザのローカルメモリ内で、トーク履歴のタイムスタンプから直接計算しています。",
    status_active: "活発にやり取り中",
    status_dormant: "数日前から静かな状態",
    status_inactive: "フェードアウト中 / 返信が遅い",
    status_ghosted: "長期間の無反応 / 休眠状態",
    statusBadge_active: "活発",
    statusBadge_dormant: "静か",
    statusBadge_inactive: "無反応",
    statusBadge_ghosted: "凍結",
    lastMessageSentBy: "最後のメッセージの送信者",
    metricLongestSilence: "最長の空白期間",
    metricRevivedBy: "{name} さんが会話を再開",
    metricTopInitiator: "最初に返信した人",
    metricStartedConversations: "会話の {pct}% を開始",
    metricFastestReply: "最速の返信時間",
    metricTotalMessages: "メッセージの総数",
    metricOverDays: "{days} 日間",
    participantsTitle: "参加者の活動と返信時間の内訳",
    participantsCount: "参加者 {count} 人",
    colParticipant: "参加者",
    colMessages: "メッセージ",
    colShare: "割合",
    colAverageReply: "平均返信時間",
    colLastActive: "最終アクティブ",
    colLastMessage: "最後のメッセージ",
    gapsTitle: "最長の空白期間（チャットの空白）",
    gapsBadge: "過去の主な休眠期間",
    ofSilence: "の無反応",
    silenceBrokenBy: "{name} さんが沈黙を破る：",
    hookEyebrow: "基本的な無反応分析を超えて",
    hookTitle: "チャットデータの1%しか見ていません",
    hookText:
      "WhatsAnalyze は、トーク全体をインタラクティブなグラフ、返信の指標、年間の Wrapped ストーリーに変換します。ブラウザ内で100%非公開です。",
    hookButton: "WhatsApp 分析ツールを起動 →",
    hookNote: "即座に切り替え · 再アップロード不要 · 無料",
    methodologyEyebrow: "方法と精度",
    methodologyTitle: "無反応とターンテイキングの測定方法",
    methodologyText:
      "WhatsApp の基本的なオンライン状態とは異なり、エクスポートしたトーク履歴には分単位の正確なタイムスタンプが残っています。",
    methodCard1Title: "分単位の正確な無反応時間",
    methodCard1Text:
      "最後のメッセージのタイムスタンプから分単位で経過時間を計算し、活発なやり取りと過去の休眠期間を区別します。",
    methodCard2Title: "ターンテイキングの返信時間",
    methodCard2Text:
      "参加者同士が応答し合ったときだけ平均返信速度を測定し、一日中続く自然な中断は除外します。",
    methodCard3Title: "6時間以上の空白期間",
    methodCard3Text:
      "6時間を超える沈黙は会話の区切りとみなし、誰が継続的に会話を再開し、始めているのかを判定します。",
    stepsEyebrow: "ステップごとのガイド",
    stepsTitle: "WhatsApp のトークをエクスポートする方法",
    step1Title: "WhatsApp でトークを開く",
    step1Text:
      "iOS または Android で 1対1 またはグループのトークを開き、上部の連絡先またはグループ名をタップします。",
    step2Title: "メディアなしでトークをエクスポート",
    step2Text:
      "一番下までスクロールし、「トークをエクスポート」を選んで、すぐに処理するために「メディアなし」を選択します。",
    step3Title: "トラッカーにファイルをドロップ",
    step3Text:
      "生成された .txt または .zip ファイルを上のドロップゾーンにドロップすると、無反応の指標がすぐに表示されます。",
    guideLink: "WhatsApp のエクスポート詳細ガイド",
    faqTitle: "よくある質問",
    faq1Q: "グループチャットで最後にメッセージを送ったのは誰か分かりますか？",
    faq1A:
      "はい。無反応ツールは、参加者ごとに最後のメッセージのタイムスタンプを一覧表示するので、先に沈黙したのは誰か、最後に発言したのは誰かが簡単に分かります。",
    faq2Q: "私のチャットデータはどこかにアップロードまたは保存されますか？",
    faq2A:
      "いいえ。すべての解析と指標の計算は、ブラウザのローカルメモリ内だけで実行されます。チャットのテキストやメタデータが端末の外に出ることはありません。",
    faq3Q: "「空白期間」や会話の区切りとは何ですか？",
    faq3A:
      "連続する2つのメッセージの間が6時間を超えると、空白期間となります。最も長い空白期間が、過去の休眠期間を表します。",
    faq4Q: "Android と iOS の両方のエクスポートに対応していますか？",
    faq4A:
      "はい。解析エンジンは、iOS、Android、WhatsApp Web のエクスポートに含まれるすべての WhatsApp の日付・時刻の形式に対応しています。",
    ctaTitle: "チャットの無反応状況を確認しますか？",
    ctaButton: "今すぐチャットを確認",
    ctaNote: "100% 非公開 · サーバーへのアップロードなし · 登録不要",
    disclaimer:
      "WhatsAnalyze は独立したオープンソースプロジェクトであり、WhatsApp または Meta との提携、推奨、後援はありません。",
    hookCard1Title: "24時間の活動分布",
    hookCard1Text:
      "朝のコーヒータイムから深夜の会話まで、いつ最もよく話しているかを確認できます。",
    hookCard2Title: "絵文字・単語のクラウド",
    hookCard2Text:
      "どの絵文字や口癖が、あなたの会話の雰囲気を作っているかを見つけます。",
    hookCard3Title: "最初に返信する人の傾向",
    hookCard3Text:
      "誰が話題を始め、連続送信し、最も早く返信しているかを詳しく分析します。",
    hookCard4Title: "WhatsApp Wrapped ストーリー",
    hookCard4Text:
      "チャットを、友達と共有できるインスタのストーリー風の振り返りに変換します。",
  },
  situationNewYear: {
    navLabel: "新年の抱負",
    seoTitle: "トークから見つける{year}年の新年の抱負 | WhatsAnalyze",
    seoDescription:
      "AIがWhatsAppのチャットを読み、一人ひとりと二人一緒の新年の抱負をリストにします。個人の目標も、関係のための目標も。Proで利用でき、AIには匿名化して送信。",
    ogTitle: "ふたりの関係のために新年の抱負を作ろう",
    ogDescription:
      "関係性の研究から生まれた7つの問いにチャットから答え、一人ひとりと二人一緒の抱負をリストにします。",
    heroTitle: "ふたりの関係のために新年の抱負を作ろう",
    heroSubtitle:
      "AIは関係や友情を良く保つ7つのポイントでチャットを読み、一人ひとりと二人一緒の抱負をリストにします。話題から見える個人の目標と、お互いの接し方の目標です。",
    heroNote:
      "Proで利用 · 二人についての内容なので送れます · AIには匿名化した抜粋だけ",
    continueButton: "私たちの抱負を見つける",
    exportGuide: "WhatsApp のトークはどうやってエクスポートしますか？",
    checksEyebrow: "AI が確かめること",
    checksTitle: "7つの問いに、トークから答えます",
    checksText:
      "どれも人間関係の研究か、昔ながらの一年の振り返りから選んだもので、トークにはっきり表れることばかりです。AI はそれを探し、あなたが考えるための問いを一つ残します。",
    asksYou: "そして、あなたに問いかけます",
    check1Title: "呼びかけに応えている？",
    check1Text:
      "どちらかが何かを話したり、気にかけてほしいと示したりしたとき、もう一方は応えているでしょうか。こうした小さな呼びかけに向き合うカップルは、ずっと長続きしやすいことが分かっています（Gottman）。",
    check1Ask: "今年、相手のどのメッセージを放ったままにしてしまった？",
    check2Title: "良い知らせにどう応えている？",
    check2Text:
      "相手の良い知らせに心から関心を向けることは、つらいときの支えとは別に、親密さを育てます（Gable と Reis）。",
    check2Ask: "相手が嬉しいことを話してくれたとき、もっと詳しく聞いた？",
    check3Title: "どちらから話しかける？",
    check3Text:
      "会話を始めるのはどちらか、そしてそのバランスが一年の間に変わったかどうか。",
    check3Ask: "もっと自分から先に連絡したほうがいい？",
    check4Title: "実現しなかった計画",
    check4Text:
      "「今度こそ…しようね」：話題にしたのに実現しなかった旅行、電話、会う約束。",
    check4Ask: "このうち、来年本当にやりたいのはどれ？",
    check5Title: "何度も戻ってくること",
    check5Text:
      "何度も摩擦になる話題には、それだけで一つの抱負を立てる価値があります。",
    check5Ask: "次にその話題になったら、何を変えてみる？",
    check6Title: "感謝と支え",
    check6Text:
      "お互いにどれくらい感謝し、褒め合っているか。そしてつらいとき、誰がそばにいたか。",
    check6Ask: "年が終わる前に、相手に何を感謝したい？",
    check7Title: "最高の瞬間",
    check7Text:
      "いちばん笑って、いちばん近くに感じたのはいつか。うまくいっていることは、もっと増やす価値があります。",
    check7Ask: "来年、こんな瞬間をもっと増やすには？",
    exampleEyebrow: "例",
    exampleTitle: "読み解きの結果はこんな感じです",
    exampleText:
      "架空のチャットを実際のレイアウトで：一人ひとりと二人一緒の抱負。どれもチャットに表れていることから。",
    exampleAnswer:
      "温かくて冗談の多いチャットですが、計画はいつも先送り。来年の抱負を4つ：どれから始めますか？",
    exampleVibe: "笑いがいっぱい、先延ばしの計画も多め",
    exampleSummary:
      "お互いといるのを明らかに楽しんでいて、返信が速く、冗談も多い二人。でも同じ週末旅行の話を6回もしながら、一度も予約していません。",
    exampleResolution1Title: "ハーフマラソンに申し込む",
    exampleResolution1Text:
      "Miaは4月、5月、9月に話題にしていました。申し込みは1月に始まります。",
    exampleResolution2Title: "週に一晩は自分から送る",
    exampleResolution2Text:
      "秋はほとんどMiaから会話を始めていました。週に一晩はSamから。",
    exampleResolution3Title: "湖の週末を予約する",
    exampleResolution3Text:
      "3月から10月までに6回話題に。1月に日にちを決めましょう。",
    exampleBadge: "架空の例",
    faqTitle: "新年チェックについての質問",
    faq1Q: "AI はどうやってトークから抱負を見つけるのですか？",
    faq1A:
      "上の7つのポイントでチャットを読み、一人ひとりと二人一緒の抱負をリストにします。チャットに出てくる個人の目標と、お互いの接し方の目標です。どれもチャットに表れていることから。材料が足りなければ、推測せずにそう伝えます。",
    faq2Q: "結果を相手に送ってもいいですか？",
    faq2A:
      "はい、二人のトークであれば。読み解きはどちらか一方に向けてではなく、二人の名前を挙げて書かれるので、そのまま WhatsApp で相手に送れます。",
    faq3Q: "友達や家族とも使えますか？",
    faq3A:
      "はい。7つのチェックはどんなトークにも使えます。パートナー、親友、親、兄弟姉妹、そしてグループチャットも対象です。",
    faq4Q: "トークはアップロードされますか？",
    faq4A:
      "チャットはあなたの端末に残ります。診断のためにクラウドAIへ送るのは匿名化した抜粋だけで（参加者の名前は置き換え、電話番号・メール・リンク・IBANは削除）、AIプロバイダーは学習に使いません。",
    faq5Q: "無料ですか？",
    faq5A:
      "いいえ。新年の診断はPro（月額{price}）とUltraの機能です。チャットの統計は無料のまま、ほかのAI質問の無料プレビューも無料です。",
    ctaTitle: "新しい年を、二人で振り返ることから始めましょう",
    ctaButton: "私たちの抱負を見つける",
    ctaNote: "Proで利用 · 二人について · AIには匿名化",
    exampleResolution4Title: "もう一つ質問する",
    exampleResolution4Text:
      "良い知らせには「いいね！」だけのことが多め。もう一つ質問すれば会話になります。",
    privacy2Title: "統計はここに残ります",
    privacy2Text:
      "グラフと数字はブラウザの中で計算されます。読み取った内容が端末の外に出ることはありません。",
    privacy3Title: "AIには匿名化して",
    privacy3Text:
      "診断のためクラウドAIへ送るのは匿名化した抜粋だけ：参加者の名前は置き換え、電話番号・メール・リンク・IBANは削除。AIプロバイダーは学習に使いません。",
  },
  situationSameFight: {
    navLabel: "同じケンカを繰り返す？",
    seoTitle: "いつも同じケンカになる？WhatsApp のトークを読み解く",
    seoDescription:
      "なぜ同じケンカを何度も繰り返すのでしょう？AI が WhatsApp のトークを読み、繰り返しているパターンを示して、違う話し方を提案します。責めることも、白黒をつけることもなく、端末上で無料で使えます。",
    ogTitle: "なぜ同じケンカを繰り返すのでしょう？",
    ogDescription:
      "AI が WhatsApp のトークを読み、いつも繰り返すケンカの裏にあるパターンを示します。どちらが正しいかは判断しません。",
    heroEyebrow: "文字でのケンカが続いている？",
    heroTitle: "なぜ同じケンカを繰り返すのでしょう？",
    heroSubtitle:
      "WhatsApp のトークを入れると、AI は一つの問いに答えます。「どうすれば、もっと上手に話し合えるか」。自分たちのメッセージの場面を指し示し、二人で試せることを提案します。どちらが正しいかは判断しません。",
    heroNote: "端末内の無料AI · クラウドAIに届くのは匿名化された抜粋だけ",
    continueButton: "このトークで続ける",
    exportGuide: "WhatsApp のトークはどうやってエクスポートしますか？",
    showEyebrow: "トークで分かること",
    showTitle: "あなたは気持ちを覚えている。トークは何が起きたかを覚えている。",
    showText:
      "いつ書いたか、誰が先に書いたか、返信にどれくらいかかったか。WhatsAnalyze は、エクスポートしたトークからこうしたことを実際に読み取って数えます。",
    show1Title: "話し方の読み解き",
    show1Text:
      "AI は「どうすれば、もっと上手に話し合えるか」に、数文で答えます。トークの場面を指し示し、二人それぞれが試せることを提案します。",
    show2Title: "お互いにメッセージを送るタイミング",
    show2Text:
      "トークの24時間ヒートマップと、それぞれが夜にどれくらい書いているかを表示します。一番難しい話し合いが夜遅くに起きているなら、そのような時間帯がトーク全体でどれくらいあるかが分かります。",
    show2Link: "ヒートマップを開く",
    show3Title: "会話を始めるのは誰か",
    show3Text:
      "6時間以上の沈黙の後、先に書くのは誰か。二人それぞれについて、すべての会話に占める割合で数えます。",
    show3Link: "会話を始めている人を見る",
    show4Title: "返信の速さ",
    show4Text:
      "二人それぞれの平均返信時間と、より速く返信しているのは誰かを表示します。",
    show4Link: "返信時間を見る",
    show5Title: "最も長い沈黙",
    show5Text:
      "トークの中で最も長い沈黙の3つ、それがいつ起きたか、その後に先に書いたのは誰かを表示します。",
    show5Link: "沈黙を見る",
    show6Title: "次のメッセージの手助け",
    show6Text:
      "全体の読み解きの後、トークについての続きの質問を投げかけたり、これから送るメッセージを貼り付けたりすると、あなたらしい言葉で、より落ち着いて分かりやすい文面を受け取れます。",
    exampleEyebrow: "例",
    exampleTitle: "読み解きの結果はこんな感じです",
    exampleText:
      "このページのために作った例です。AI がパターンを示し、場面を指し示し、二人にとっての次の一歩を提案する様子が分かります。",
    exampleBadge: "例 · ノラとトムは架空の人物です",
    exampleVibe: "仲は良いが、繰り返し引っかかることがある",
    exampleSummary:
      "ノラとトムは一日中やり取りしていて、主な話題は予定、夕食、友人です。口調は温かくからかい合うような感じですが、「直前の予定変更」という緊張が何度も戻ってきます。たいてい翌朝には落ち着いています。",
    exampleAnswer:
      "二人の意見の食い違いは、だいたい同じ流れで始まります。夕方になって予定が変わり、一方がメッセージでそれを知り、そこから返信が短くなっていく。ノラはよく直接的な質問をし、トムは冗談で返すので、お互いが違う意味に受け取っているようです。すぐに収まるのは、何が悪かったかではなく、どんな気持ちだったかを誰かが伝えたとき（「今夜を楽しみにしていたのに」など）です。一日の早い時間に予定を決めることを提案してもいいでしょう。同じ話が堂々巡りしそうなときは、電話をしようと提案するのも手です。",
    exampleDynamic1Title: "夜になると熱くなる",
    exampleDynamic1Text:
      "堂々巡りのやり取りの多くは、夜11時以降に、二人が短く連続して返信するときに起きています。",
    exampleDynamic2Title: "二人とも歩み寄っている",
    exampleDynamic2Text:
      "静かな一日の後は、たいていトムが冗談を添えて先に書き、ノラが彼の一日について質問して応じています。",
    exampleDraft: "もういい。いつもそうなんだから。",
    exampleRewrite:
      "今夜をすごく楽しみにしていたので、がっかりしています。今週、別の日に変えられますか？",
    exampleWhy:
      "理由：「いつもそう」と言うと、このトークでは同じ言い合いが再び始まりがちです。気持ちを伝え、次の一歩を提案すると、トムが答えやすくなります。",
    limitsEyebrow: "正直な限界",
    limitsTitle: "分かることと分からないこと",
    limit1Title: "判定ではなく、パターン",
    limit1Text:
      "AI は場面を指し示し、試せることを提案します。どちらが正しいか、誰が悪いかは判断しませんし、セラピーや専門的な助言でもありません。",
    limit2Title: "トークに書かれていることだけ",
    limit2Text:
      "通話、声の調子、直接会ったときの出来事はエクスポートに含まれず、AI は皮肉や文脈を読み違えることがあります。一つの見方として受け止め、ご自身の知っていることと照らし合わせてください。",
    limit3Title: "短いトークでは分からないことが多い",
    limit3Text:
      "数十件のメッセージや一週間のつらい出来事だけでは、パターンとは言えません。エクスポートする履歴が長いほど、手がかりが増えます。十分な材料がないときは、AI がそう伝えるように設定されています。",
    privacyEyebrow: "初期設定で非公開",
    privacyTitle: "相手のメッセージも含まれています",
    privacyText:
      "トークには、あなたの言葉だけでなく相手の言葉も入っています。ですから、どこに送られるのかを正確にお伝えします。",
    privacy1Title: "この端末にだけ保存",
    privacy1Text:
      "初期設定では、トークは後で戻ってこられるように、このブラウザ・この端末に保存されます。保存しないことを選ぶこともできますし、いつでも削除できます。",
    privacy2Title: "統計とオンデバイス AI はここに留まる",
    privacy2Text:
      "統計とオンデバイス AI はブラウザ内で動きます。読み取った内容が端末の外に出ることはありません。",
    privacy3Title: "クラウド用に匿名化",
    privacy3Text:
      "クラウド AI を選んだ場合（無料プレビューを含む）、送られるのは匿名化された抜粋だけです。参加者の名前は置き換え、電話番号、メールアドレス、リンク、IBAN は削除されます。AI プロバイダーはこれらのデータで学習しません。",
    supportEyebrow: "ケンカ以上の問題のとき",
    supportTitle: "言い合いで怖いと感じたら",
    supportText:
      "誰かに脅されたり、支配されたり、身の危険を感じたりしているなら、トークの分析では解決できません。そしてそれを一人で抱え込む必要はありません。トークやメッセージから虐待、脅迫、自傷の兆候が見られる場合、AI コーチは立ち止まり、代わりに支援先をご案内するように作られています。",
    supportLink: "お住まいの国の相談窓口を探す",
    faqTitle: "よくある質問",
    faq1Q: "なぜ同じケンカを繰り返すのでしょう？",
    faq1A:
      "話題が変わっても、ケンカの進み方は変わらないことがよくあります。同じような場面がきっかけになり、お互いが前回と同じように反応してしまうのです。このページでその理由を断定することはできませんが、トークを見れば、いつそうなりやすいか、メッセージがどう進んでいくかが分かり、二人で話し合うための具体的な材料になります。",
    faq2Q: "どちらが正しいかを教えてくれますか？",
    faq2A:
      "いいえ。勝ち負けを決めるのではなく、パターンを示すように作られています。AI には「どうすれば、もっと上手に話し合えるか」を尋ねるので、トークの場面と、二人にとってのアイデアを返します。誰かを裁くことはなく、文脈を読み違えることもあります。",
    faq3Q: "次のメッセージを書く手伝いもしてくれますか？",
    faq3A:
      "はい。読み解き結果の下にある「返信を手伝ってもらう」では、これから送るメッセージを入力すると、伝えたいことを残したまま、より落ち着いて分かりやすい文面を提案します。何を変えたかの短い説明も付きます。送るかどうかは、あなたが決めてください。オンデバイスの読み解きの後はご自身の端末で無料で動き、無料のクラウドプレビューの後は1日に数回まで無料で返信を受け取れます。Pro ではさらに多く使えます。",
    faq4Q: "無料ですか？",
    faq4A:
      "統計、オンデバイス AI の読み解き、そしてオンデバイス読み解きの後の続きの質問は、アカウントなしで無料です。サブスクリプションなしでも、短い無料のクラウドプレビューを試せます。1日に数回まで無料でコーチの返信を受け取れます。クラウドでの完全な読み解きや、1日により多くのクラウド返信は、Pro（月額 {price}）に含まれます。",
    faq5Q: "トークはアップロードされますか？",
    faq5A:
      "統計とオンデバイス AI については、アップロードされません。ブラウザ内で動き、読み取った内容が端末の外に出ることはありません。初期設定では、後で戻ってこられるようにトークがこのブラウザに保存されます。保存しないことも、いつでも削除することもできます。クラウド AI を選んだ場合に送られるのは、匿名化された抜粋だけです（参加者の名前は置き換え、電話番号、メールアドレス、リンク、IBAN は削除）。当社の AI プロバイダーはこれらのデータで学習しません。開始する前に、送られる内容をすべて確認できます。",
    faq6Q: "友達や家族とのケンカにも使えますか？",
    faq6A:
      "はい。パートナー、友達、親、兄弟姉妹など、エクスポートできる WhatsApp のトークならどれでも使えます。グループチャットも対象です。AI は、そこにいる人たちがお互いにどう話しているかを、相手が誰であっても描写します。",
    faq7Q: "どれくらいのトークが必要ですか？",
    faq7A:
      "履歴は長いほど良いです。数十件のメッセージや、たった一週間の荒れた時期では、パターンは見えません。メディアなしでトーク全体をエクスポートしてください。長いトークでも問題ありません。",
    ctaTitle: "パターンを確かめて、二人で話し合いましょう",
    ctaButton: "トークを読み解く",
    ctaNote: "端末上で無料 · アカウント不要 · 判定なし",
    disclaimer:
      "WhatsAnalyze は独立したプロジェクトであり、WhatsApp または Meta との提携はありません。AI による読み解きは、振り返るための一つの見方であり、セラピーや専門的な助言ではありません。",
  },
  pageNameInactivity: "WhatsApp の無反応・最後のメッセージトラッカー",
  toolsMessageCounter: {
    seoTitle: "WhatsApp メッセージ数カウンターとトーク統計 – WhatsAnalyze",
    seoDescription:
      "無料のWhatsApp統計。1人ごとのメッセージ数と割合、1日あたりの件数、行数、最も盛り上がった日が分かります。ブラウザ内で集計し、アップロードはありません。",
    ogTitle: "WhatsApp メッセージ数カウンターとトーク統計 – WhatsAnalyze",
    ogDescription:
      "無料のWhatsApp統計。1人ごとのメッセージ数と割合、1日あたりの件数、行数、最も盛り上がった日が分かります。ブラウザ内で集計し、アップロードはありません。",
    heroEyebrow: "無料の WhatsApp ツール",
    heroTitle: "WhatsApp のメッセージ・行数カウンター",
    heroSubtitle: "誰が一番多く、いつ送っているかが分かります。",
    heroNote: "無料 · アカウント不要",
    reportEyebrow: "チャットのライブ指標",
    reportTitle: "メッセージ量と行の分布",
    reportText:
      "ブラウザのローカルメモリ内で、WhatsApp のエクスポートデータから直接計算しています。",
    metricTotalMessages: "メッセージの総数",
    metricTotalLines: "行の総数",
    metricDailyAverage: "メッセージ / 日",
    metricBusiestDay: "最も盛り上がったチャット日",
    captionMessagesOverDays: "全 {days} 日間",
    captionLinesPerMsg: "1メッセージあたり平均 {avg} 行",
    captionLinesPerMsgOne: "1メッセージにつき1行",
    captionDailyAvg: "1日あたりのメッセージペース",
    captionDayRecord: "{count} 件のメッセージを送信",
    participantsTitle: "参加者ごとのメッセージと発言の割合",
    participantsCount: "参加者 {count} 人",
    colParticipant: "参加者",
    colMessages: "メッセージ",
    colShare: "割合",
    colLines: "行",
    colChars: "文字数",
    hookEyebrow: "基本のカウンターを超えて",
    hookTitle: "ワードクラウド、タイムライン、Wrapped の準備はできていますか？",
    hookText:
      "WhatsAnalyze は、トーク全体を総合的なグラフ、感情の推移、インスタのストーリー風の Wrapped 振り返りに変換します。ブラウザ内で100%非公開です。",
    hookButton: "WhatsApp 分析ツールを起動 →",
    hookNote: "即座に切り替え · 再アップロード不要 · 無料",
    stepsEyebrow: "ステップごとのガイド",
    stepsTitle: "トークのメッセージを数える方法",
    step1Title: "WhatsApp のトークをエクスポート",
    step1Text:
      "WhatsApp を開き、トークの設定で「トークをエクスポート」を選び、「メディアなし」をタップします。",
    step2Title: "ここにファイルをドロップ",
    step2Text:
      "エクスポートした .txt または .zip ファイルを、上のドロップゾーンにドロップしてください。解析はミリ秒単位でローカルで実行されます。",
    step3Title: "メッセージ量を確認",
    step3Text:
      "一人ひとりのメッセージの割合、行数の合計、過去最も盛り上がったチャット日をすぐに確認できます。",
    guideLink: "WhatsApp のエクスポート詳細ガイド",
    faqTitle: "よくある質問",
    faq1Q: "大規模なグループチャットのメッセージも数えられますか？",
    faq1A:
      "はい。1対1のチャットに加え、数十人の参加者と数十万件のメッセージがあるグループチャットにも対応しています。",
    faq2Q: "改行を含むメッセージはどのように数えられますか？",
    faq2A:
      "改行を複数含んで送られたメッセージは、メッセージ単位と、テキストの行数の合計に正しく分けて数えられます。",
    faq3Q: "私のトークデータはどこかのサーバーにアップロードされますか？",
    faq3A:
      "されません。すべての解析はブラウザのローカルメモリ内だけで実行されます。テキストやデータがパソコンやスマホの外に出ることはありません。",
    faq4Q: "Android と iPhone の両方のエクスポートに対応していますか？",
    faq4A:
      "はい。iOS、Android、WhatsApp Web の標準的な日付・時刻の形式はすべて自動で認識されます。",
    ctaTitle: "トークのメッセージを数えますか？",
    ctaButton: "今すぐメッセージを数える",
    ctaNote: "100% 非公開 · サーバーへのアップロードなし · 登録不要",
    disclaimer:
      "WhatsAnalyze は独立したオープンソースプロジェクトであり、WhatsApp または Meta との提携、推奨、後援はありません。",
  },
  situationTextingFirst: {
    navLabel: "いつも自分から送る？",
    seoTitle:
      "いつも自分から送っている？WhatsApp の会話を先に始めているのは誰か",
    seoDescription:
      "いつも自分から送っていませんか？WhatsApp の会話を先に始めているのは誰か、そして二人それぞれの返信の速さを並べて確認できます。無料で、端末上で集計されます。",
    heroEyebrow: "会話を始めているのは誰か",
    heroTitle: "いつも自分から送っている？",
    heroSubtitle: "お互いの返信の速さを比べられます。",
    heroNote: "無料 · アカウント不要",
    offerLabel: "{name} さんとのトークで、どちらがより努力しているかを尋ねる",
    resultsEyebrow: "トークを数字で見る",
    resultsTitle: "誰が会話を始めていて、二人それぞれの返信はどれくらい速いか",
    resultsText:
      "二つを一緒に見てください。会話を始める回数は少なくても、数分で返信しているなら、それも努力です。",
    resultsFew: "これまでの会話数：{count} 件。まだ読み取るには少なすぎます。",
    resultsHow:
      "6時間以上の沈黙の後に、最初に書いた人がその会話を始めたとみなします。返信時間は、それぞれが相手の発言に答えるまでの平均時間で、1日以内の返信を対象に数えています。",
    numbersStarted: "会話を始めた割合",
    numbersStartedOf: "{total} 件中 {count} 件の会話",
    numbersReply: "平均返信時間",
    numbersNoReplies: "まだ返信がありません",
    numbersLast: "最後のメッセージ",
    numbersMessages: "メッセージ",
    numbersMore: "このトークの他の参加者：{count} 人",
    nextTitle: "タイムスタンプ以上のものを知りたいですか？",
    nextText:
      "AI はメッセージそのものを読み、「このトークでは誰がより努力しているか？」に答えられます。トークはすでに開いているので、もう一度アップロードする必要はありません。",
    nextButton: "どちらがより努力しているか尋ねる",
    nextNote:
      "端末上なら無料。無料のクラウドプレビューでは、匿名化された抜粋だけが送られます。",
    showEyebrow: "トークで分かること",
    showTitle: "その感覚の裏にある数字",
    showText: "すべて、エクスポートしたトークからブラウザ内で数えています。",
    show1Title: "会話を始めている人",
    show1Text:
      "二人それぞれの会話の割合と、始めた件数を表示します。6時間の沈黙の後に新しい会話が始まります。",
    show2Title: "二人それぞれの返信の速さ",
    show2Text:
      "それぞれの平均返信時間を、割合のすぐ隣に表示します。会話を始める回数が少なくても、素早く返信していることが分かります。",
    show3Title: "最後に書いたのは誰か、いつか",
    show3Text:
      "二人それぞれが最後にメッセージを送った時刻と、それぞれが書いたメッセージの数を表示します。",
    show4Title: "メッセージの内容",
    show4Text:
      "さらに詳しく知りたい場合は、AI がトークそのものを読み、「このトークでは誰がより努力しているか？」に分かりやすい言葉で答えます。",
    exampleEyebrow: "例",
    exampleTitle: "ミアはよく始める。レオは返信が速い。",
    exampleText:
      "数字の読み方を示すための、架空の二人です。ミアは会話の約3分の2を始めていて、レオはたいてい数分以内に返信しています。どちらの数字も、どちらがより大切にしているかを示すものではありません。",
    exampleCaption: "例 · ミアとレオは架空の人物です",
    exampleVibe: "気軽で日常的なやり取り",
    exampleSummary:
      "ミアとレオはほぼ毎日やり取りしています。週末の予定、仕事の話、そしてレオの観葉植物をめぐる定番のネタなどです。",
    exampleAnswer:
      "どちらも、違う形で努力しています。ミアはほとんどの会話を始めていて、予定やレオの一日についての質問で切り出すことも多いです。レオは始める回数は少ないものの、数分以内に返信し、会話を続けるための続きの質問をしています。ミアがレオからもっと頻繁に声をかけてほしいと思うなら、そう伝えてみる価値はあります。ただ、それをトークが決めてくれるわけではありません。",
    limitsEyebrow: "正直な限界",
    limitsTitle: "誰が先に送るかが、すべてではありません",
    limitsText:
      "数字が示すのは、一つのトークにおけるパターンです。誰かがどれくらい大切に思っているかは測れませんし、友情や関係が一方的かどうかも分かりません。",
    limit1Title: "人にはそれぞれ違うスタイルがある",
    limit1Text:
      "計画を立てて自分から連絡する人もいれば、めったに始めないけれど、素早く温かく返信する人もいます。どちらも、つながりを保つための大切な方法です。",
    limit2Title: "トークの外にも生活がある",
    limit2Text:
      "仕事の時間、時差、通話、一緒に過ごした時間は、WhatsApp のエクスポートには表れません。",
    limit3Title: "判定ではなく、パターン",
    limit3Text:
      "70% という割合は、このトークで起きたことを表しているにすぎません。それが何を意味するかは、あなたが決めることであり、もしかすると話し合うことです。",
    limit4Title: "短いトークでは分からないことが多い",
    limit4Text:
      "数週間や数十の会話では、どちらにも傾く可能性があります。トークが長いほど、数字の意味が増します。",
    supportTitle: "トーク以上の問題のとき",
    privacyEyebrow: "設計段階から非公開",
    privacyTitle: "あなたのトークはあなたのものです",
    privacy1Title: "端末上で集計",
    privacy1Text:
      "数字はブラウザ内で計算されます。集計のためにトークがどこかに送られることはありません。",
    privacy2Title: "必要ならここに保存",
    privacy2Text:
      "初期設定では、トークはこの端末にだけ保存されるので、新たにアップロードしなくても戻ってこられます。元に戻すには「保存しない」をタップしてください。いつでも削除できます。",
    privacy3Title: "AI はあなたの希望どおりに",
    privacy3Text:
      "オンデバイス AI を使う場合、トークが端末の外に出ることはありません。無料のクラウドプレビューで送られるのは匿名化された抜粋だけです（参加者の名前は置き換え、電話番号、メールアドレス、リンク、IBAN は削除）。AI プロバイダーはこれらのデータで学習しません。",
    stepsTitle: "トークを確認する方法",
    step1Title: "トークをエクスポート",
    step1Text:
      "WhatsApp でトークを開き、上部のトーク名をタップして、「トークをエクスポート」、「メディアなし」の順に選びます。",
    step2Title: "ここに入れる",
    step2Text:
      "ファイルをこのページ上部のボックスにドロップするか、選択してください。ブラウザ内で読み込まれます。",
    step3Title: "二つの数字を読む",
    step3Text:
      "誰が会話を始めているか、そして二人それぞれの返信がどれくらい速いかを見てください。その裏にある話を知りたければ、AI に尋ねることもできます。",
    stepsGuide: "iPhone と Android 向けの詳しいエクスポートガイド",
    faqTitle: "よくある質問",
    faq1Q: "自分がいつも先に送っているかどうかは、どうすれば分かりますか？",
    faq1A:
      "WhatsApp のトークをエクスポートして、このページのボックスにドロップしてください。各会話で誰が先に書いたかを数え、それぞれの割合と返信の速さを並べて表示します。6時間以上の沈黙の後に誰かが書くと、新しい会話が始まります。",
    faq2Q: "いつも自分から送っているのは、一方的な友情という意味ですか？",
    faq2A:
      "それだけで決まるわけではありません。会話を始めるのが好きな人もいれば、返信のほうが得意な人もいます。仕事、時差、一緒に過ごす時間も関係します。数字はパターンを見るための助けになりますが、公平だと感じるかどうかは、二人で話し合って決めることです。",
    faq3Q: "会話を始めたとみなされるのはどんなときですか？",
    faq3A:
      "トークの最初のメッセージと、それより前に少なくとも6時間メッセージのなかった後に送られたすべてのメッセージです。返信時間は、それぞれが相手の発言に答えるまでの平均時間で、1日以内の返信を対象に数えています。",
    faq4Q: "私のトークはアップロードされますか？",
    faq4A:
      "数字については、アップロードされません。ブラウザ内で集計されます。初期設定では、トークはこの端末にだけ保存されますが、それを元に戻すこともできます。AI に尋ねた場合、オンデバイス AI はすべてを端末上に留めます。無料のクラウドプレビューで送られるのは、匿名化された抜粋だけです（参加者の名前は置き換え、電話番号、メールアドレス、リンク、IBAN は削除）。AI プロバイダーはこれらのデータで学習しません。",
    faq5Q: "友達、家族、グループチャットでも使えますか？",
    faq5A:
      "はい。エクスポートできる WhatsApp のトークならどれでも使えます。グループでは、参加者それぞれに、会話を始めた割合と返信時間が個別に表示されます。",
    faq6Q: "無料ですか？",
    faq6A:
      "このページの数字は無料で、アカウントも不要です。AI による読み解きは端末上なら無料で、クラウド AI には無料プレビューがあります。クラウドでの完全なレポートは WhatsAnalyze Pro（月額 {price}）に含まれます。",
    ctaTitle: "トークで誰が会話を始めているかを確認する",
    ctaButton: "トークを確認する",
    ctaNote: "無料 · アカウント不要 · 端末上で集計",
    disclaimer:
      "WhatsAnalyze はトークのパターンを示すものであり、人や関係についての判定ではありません。独立したオープンソースプロジェクトであり、WhatsApp または Meta との提携、推奨、後援はありません。",
  },
  toolsWordCounter: {
    seoTitle: "WhatsAppの単語数・語彙カウンター – WhatsAnalyze",
    seoDescription:
      "WhatsAppのチャットの総単語数、語彙の豊かさ、平均メッセージ長、よく使われる単語を、ブラウザ内で100%プライベートに確認できます。",
    ogTitle: "WhatsAppの単語数・語彙カウンター – WhatsAnalyze",
    ogDescription:
      "WhatsAppのチャットの単語数、ユニークな語彙、最も頻繁に使われる単語を、データをアップロードせずに分析します。",
    heroEyebrow: "無料のWhatsAppツール",
    heroTitle: "WhatsAppの単語数・語彙カウンター",
    heroSubtitle: "使っている単語の種類と、よく出てくる言葉が分かります。",
    heroNote: "無料 · アカウント不要",
    reportEyebrow: "語彙の指標",
    reportTitle: "チャットの語彙と単語の分析",
    reportText:
      "ブラウザのローカルメモリ上で、あなたの会話から直接計算されます。",
    metricTotalWords: "総単語数",
    metricUniqueWords: "ユニークな語彙",
    metricAvgWords: "平均単語数 / メッセージ",
    metricLongestMessage: "最も長いメッセージ",
    captionUniqueRatio: "使われた異なる単語は{count}語",
    captionAvgPace: "平均文長",
    captionLongestBy: "{author}のメッセージ（{words}語）",
    topWordsTitle: "よく使われる単語",
    topWordsSubtitle: "一般的なストップワードは自動で除外されています",
    participantsTitle: "参加者別の語彙の内訳",
    participantsCount: "参加者{count}人",
    colParticipant: "参加者",
    colWords: "単語数",
    colUniqueWords: "ユニークな単語",
    colAvgWords: "平均単語数/メッセージ",
    colShare: "割合",
    hookEyebrow: "単語数の先へ",
    hookTitle: "単語の雲と感情分析の全体を見る",
    hookText:
      "WhatsAnalyzeは、会話ごとに、単語の雲、24時間の活動曲線、年間のWrappedストーリーを作成します。すべてブラウザ内で、100%プライベートです。",
    hookButton: "WhatsAppアナライザーをフルで開く →",
    hookNote: "すぐに切り替え · 再アップロード不要 · 無料",
    stepsEyebrow: "ステップごとのガイド",
    stepsTitle: "WhatsAppのチャットで単語を数える方法",
    step1Title: "WhatsAppのチャットを書き出す",
    step1Text:
      "チャットを開き、連絡先またはグループ名をタップして「チャットを書き出す」を選び、「メディアなし」をタップします。",
    step2Title: "チャットファイルをドロップ",
    step2Text:
      "上のドロップゾーンに.txtまたは.zipの書き出しファイルをドロップします。語彙はミリ秒単位で端末内で解析されます。",
    step3Title: "語彙を確認",
    step3Text:
      "よく使う単語、総単語数、そして誰が最も長いメッセージを書いているかを確認します。",
    guideLink: "WhatsAppの書き出し方の詳しいガイド",
    faqTitle: "よくある質問",
    faq1Q: "ユニークな単語と語彙の豊かさはどう測定されますか？",
    faq1A:
      "チャット全体で使われた異なる単語をすべて特定して数えるため、あなたの活発な語彙の幅が分かります。",
    faq2Q: "「the」「and」「in」のような一般的な単語は除外されますか？",
    faq2A:
      "はい。よく使う単語のセクションでは、一般的な文法上のストップワードを除外して、あなたが使う意味のある言葉を際立たせます。",
    faq3Q: "チャットの内容がブラウザの外に出ることはありますか？",
    faq3A:
      "いいえ。テキストの解析、トークン化、頻度の集計はすべて、ブラウザのメモリ内で行われます。",
    faq4Q: "英語以外の言語のチャットも分析できますか？",
    faq4A:
      "はい。英語、ドイツ語、スペイン語、フランス語、ポルトガル語、イタリア語など、多くの言語の会話を処理できます。",
    ctaTitle: "チャットの語彙を分析する準備はできていますか？",
    ctaButton: "今すぐ単語を数える",
    ctaNote: "100%プライベート · サーバーへのアップロードなし · 登録不要",
    disclaimer:
      "WhatsAnalyzeは独立したオープンソースプロジェクトであり、WhatsAppやMetaと提携、承認、後援されてはいません。",
  },
  situationLosingInterest: {
    navLabel: "興味を失っている？",
    appName: "WhatsAppの返信時間と沈黙のチェック",
    seoTitle: "興味が薄れた？ それとも忙しいだけ？ WhatsAppの返信時間を確認",
    seoDescription:
      "返信が遅くなった？ 以前よりやり取りが減った？ それぞれの人のWhatsAppの平均返信時間、最も長い沈黙、そして先に送ったのは誰かを確認できます。無料で、端末内でプライベートに処理されます。",
    heroEyebrow: "返信が遅くなった？",
    heroTitle: "興味を失っている？",
    heroSubtitle:
      "返信が遅い、メッセージが少ない、沈黙が長い。最悪を想像しやすいものです。チャットに残るタイムスタンプが、何がいつ変わったのかを示します。結論を出す前に、落ち着いて確認できます。",
    heroNote: "無料 · アカウント不要",
    offerLabel: "{name}とのチャットについてAIに尋ねる",
    resultEyebrow: "あなたのチャット",
    resultTitle: "チャットが示していること",
    resultText:
      "各メッセージが送られた時刻をもとに、端末上で計算しています。判断ではなく、パターンです。",
    resultNowLabel: "現在の状況",
    resultNow: "最後のメッセージは{time}に、{name}から届いています。",
    resultNowNote:
      "今日までの時点で集計しています。チャットを少し前に書き出していた場合は、実際より静かに見えます。",
    status_active: "直近2日間にもメッセージがありました。",
    status_dormant: "数日間静かでしたが、忙しい週にはよくあることです。",
    status_inactive: "1週間以上静かになっています。",
    status_ghosted: "1か月以上静かになっています。",
    resultPeopleTitle: "一人ひとりの状況",
    resultReply: "平均返信時間",
    resultReplyNone: "返信が少なすぎます",
    resultStarted: "先に送った回数",
    resultMessages: "メッセージ数",
    resultMorePeople: "このグループには、ほかにも{count}人がいます。",
    resultPeopleNote:
      "平均返信時間：相手の返信までにかかる時間で、1日以内の返信のみを数えます。先に送った回数：6時間以上静かだった後に、誰がチャットを再開したか。",
    resultGapsTitle: "最も長い沈黙の期間",
    resultGapEnded: "その後、{name}が先にメッセージを送りました",
    resultSpan: "{days}日間で{count}件のメッセージ",
    resultAiButton: "このチャットについてAIに尋ねる",
    resultAiNote:
      "「心配したほうがいいことはある？」に答え、まず、どちらがあなたなのかを尋ねます。チャットを再度追加する必要はありません。",
    resultTimelineLink: "メッセージの推移を見る",
    showEyebrow: "チャットで分かること",
    showTitle: "その感覚の裏にある事実",
    showText:
      "ここに表示されるものはすべて、書き出したデータから数えています。推測はありません。",
    show1Title: "返信時間、それぞれの人ごと",
    show1Text:
      "それぞれが相手にどれくらいの時間で返信しているかの平均です。1日以内の返信のみを数えるため、一度の長い沈黙で数字がゆがみません。",
    show2Title: "最も長い沈黙の期間",
    show2Text:
      "チャットで最も長かった3つの沈黙、それがいつだったか、その後に先に送ったのは誰かを示します。",
    show3Title: "先に送るのは誰か",
    show3Text:
      "6時間以上メッセージがなかった後、誰が会話を再開したかを、それぞれの割合で示します。",
    show4Title: "今日の状況",
    show4Text: "最後のメッセージがいつ、誰から送られたかを示します。",
    show5Title: "期間ごとのメッセージ",
    show5Text:
      "フル版のアナライザーは、最初から最後まで、メッセージを日ごとに描きます。何かが変わったか、いつ変わったかを確認できます。",
    show5Link: "アナライザーを開く",
    exampleEyebrow: "例",
    exampleTitle: "SamとAlexのチャットの読み方",
    exampleText:
      "2人の架空の人物の架空の数字です。あなた自身のチャットも、同じ形で表示されます。",
    exampleBadge: "例 · SamとAlexは架空の人物です",
    exampleReadingTitle: "落ち着いて読む",
    exampleNote1:
      "Alexは平均すると返信に時間がかかりますが、会話のほぼ半分を自分から始めています。返信が遅いことと、関心が薄いことは、同じではありません。",
    exampleNote2:
      "最も長い沈黙は8月の4日間でした。旅行？ 忙しい週？ 数字からは分からず、分かったふりもしません。",
    exampleNote3:
      "ここからは、どちらがどう感じているかは分かりません。Samが気になるなら、どのグラフよりも、Alexと話すことが多くを教えてくれます。",
    limitsEyebrow: "読みすぎる前に",
    limitsTitle: "返信が遅くなるのは、たいてい普通の理由です",
    limitsText:
      "仕事の忙しい月、試験、休暇、ストレスの多い週、通知をオフにするといった新しい習慣。これらはすべて、チャットでは返信の遅れや長い空白として現れます。",
    limit1Title: "判断ではなく、パターン",
    limit1Text:
      "数字は、いつどれくらいメッセージがあったかを示すだけで、理由は示しません。誰が何を感じているか、何を意図しているかは分かりません。",
    limit2Title: "短いチャットでは分かることが少ない",
    limit2Text:
      "数週間分のメッセージしかなければ、忙しい1週間でも平均は大きく動きます。チャットが長いほど、数字の意味は大きくなります。",
    limit3Title: "チャットがすべてではありません",
    limit3Text:
      "通話、一緒に過ごした時間、ほかのアプリは書き出しには含まれません。連絡が減ったのは、ほかの場所でもっと話しているだけかもしれません。",
    limit4Title: "数えるより、話すこと",
    limit4Text:
      "何かが違うと感じたら、「元気にしてる？ 最近話せてなくて寂しいよ」のような優しい一言のほうが、どんな統計よりも多くを伝えます。証拠として数字を持ち出さないほうが、より伝わります。",
    supportTitle: "これに悩まされていたり、安全を感じられなかったりする場合",
    aiEyebrow: "もう一つの読み取り",
    aiTitle: "AIに、そこに何が見えるか尋ねる",
    aiText:
      "タイムスタンプでは分かることに限りがあります。AIはメッセージそのものを読み、「心配したほうがいいことはある？」という一つの質問に答えます。まず、どちらがあなたなのかを尋ね、次回のために覚えておきます。",
    aiCard1Title: "無料、端末上で",
    aiCard1Text:
      "端末内AIはブラウザ内で動作します。チャットが端末の外に出ることはありません。",
    aiCard2Title: "または、無料のクラウドプレビュー",
    aiCard2Text:
      "送られるのは匿名化された抜粋のみです。チャット参加者の名前は置き換えられ、電話番号、メール、リンク、銀行口座番号（IBAN）は削除されます。AIプロバイダーはそれを学習に使用しません。",
    aiCard3Title: "戻ってきても、そこにあります",
    aiCard3Text:
      "チャットはこの端末に保存されるため、あとで新たにアップロードしなくても開けます。保存したくない場合は「保存しない」を選んでください。",
    aiButton: "AIに尋ねる",
    faqTitle: "よく聞かれる質問",
    faq1Q: "返信が遅くなると、相手の興味が薄れているということですか？",
    faq1A:
      "それだけでは言えません。返信が遅くなるのには、仕事、試験、旅行、健康、ストレス、単に新しいスマホの習慣など、さまざまな理由があります。数字が示すのは、何がいつ変わったかだけです。理由を知っているのは相手だけです。",
    faq2Q: "平均返信時間はどのように計算されますか？",
    faq2A:
      "どちらかがもう一方に24時間以内に返信するたびに、2つのメッセージ間の時間が返信として数えられ、その平均が各人について表示されます。1日を超える空白は、代わりに沈黙の期間として扱われます。",
    faq3Q: "最近、返信が遅くなったかどうかを確認できますか？",
    faq3A:
      "このページはチャット全体の平均と、最も長い沈黙がいつだったかを示します。メッセージ数が時間とともにどう変わったかを見るには、フル版のアナライザーを開いてください。そのタイムラインで、最初から最後までのメッセージを日ごとに確認できます。",
    faq4Q: "チャットはどこかにアップロードされますか？",
    faq4A:
      "いいえ。このページの数字は、あなたの端末上のブラウザで計算されます。チャットは、あとで開けるようにこの端末に保存されます。保存しない、または削除することは、いつでも選べます。クラウドAIを選んだ場合のみ、無料プレビューを含めて、匿名化された抜粋が送られます。チャット参加者の名前は置き換えられ、電話番号、メール、リンク、銀行口座番号（IBAN）は削除されます。AIプロバイダーはそれを学習に使用しません。",
    faq5Q: "この数字を相手に見せるべきですか？",
    faq5A:
      "まずは、自分がどう感じているかから始めることをおすすめします。統計は責めるように聞こえることがありますが、「最近話せてなくて寂しいよ。元気にしてる？」という一言のほうが、正直な返事を引き出しやすいです。",
    faq6Q: "どのチャットが使えますか？",
    faq6A:
      "iPhoneまたはAndroidから書き出したWhatsAppのチャットなら、1対1でもグループでも、どの言語でも使えます。メディアなしで書き出し、.zipまたは.txtファイルを、このページ上部のボックスにドロップしてください。",
    ctaTitle: "実際に何が変わったかを確認",
    ctaButton: "チャットを確認",
    ctaNote: "無料 · アカウント不要 · 端末上で計算",
    disclaimer:
      "WhatsAnalyzeは独立したプロジェクトで、WhatsAppやMetaとは提携していません。数字はチャット内のパターンを示すだけです。誰が何を感じているか、何を意図しているかは分からず、直接話し合うことの代わりにはなりません。",
  },
  toolsChatHeatmap: {
    seoTitle: "WhatsAppのピーク時間帯と24時間ヒートマップ – WhatsAnalyze",
    seoDescription:
      "WhatsAppのチャットが24時間のうちいつ盛り上がるかを分析します。昼と夜のやり取りのパターン、最も活発な曜日を、ブラウザ内で100%プライベートに比較できます。",
    ogTitle: "WhatsAppのピーク時間帯と24時間ヒートマップ – WhatsAnalyze",
    ogDescription:
      "WhatsAppの会話でのピークの時間帯と、昼と夜のメッセージの分布を、データをアップロードせずに確認できます。",
    heroEyebrow: "無料のWhatsAppツール",
    heroTitle: "WhatsAppのピーク時間帯と24時間ヒートマップ",
    heroSubtitle:
      "一番活発な時間帯と、夜にどれだけやり取りしているかが分かります。",
    heroNote: "無料 · アカウント不要",
    reportEyebrow: "活動の指標",
    reportTitle: "24時間の活動とヒートマップのレポート",
    reportText:
      "ブラウザのローカルメモリ上で、チャットのタイムスタンプから直接計算されます。",
    metricPeakHour: "ピークの時間帯",
    metricPeakDay: "最も活発な曜日",
    metricDaytime: "日中の活動",
    metricNighttime: "夜間の活動",
    captionPeakCount: "ピーク時間帯のメッセージ{count}件",
    captionPeakDayPct: "全メッセージの{pct}%",
    captionDayHours: "午前6時〜午後10時",
    captionNightHours: "午後10時〜午前6時",
    chartTitle: "24時間のメッセージ活動の分布",
    chartSubtitle: "時間帯ごとの送信メッセージ総数",
    participantsTitle: "参加者別の昼と夜の内訳",
    participantsCount: "参加者{count}人",
    colParticipant: "参加者",
    colPeakHour: "ピークの時間帯",
    colDayShare: "日中の割合",
    colNightShare: "夜間の割合",
    colTotal: "メッセージ総数",
    hookEyebrow: "活動時間の先へ",
    hookTitle: "365日の推移と返信の速さを詳しく見る",
    hookText:
      "WhatsAnalyzeは、会話全体を、インタラクティブなグラフ、返信の指標、年間のWrappedストーリーに変えます。ブラウザ内で100%プライベートです。",
    hookButton: "WhatsAppアナライザーをフルで開く →",
    hookNote: "すぐに切り替え · 再アップロード不要 · 無料",
    stepsEyebrow: "ステップごとのガイド",
    stepsTitle: "チャットの活動時間を分析する方法",
    step1Title: "WhatsAppのチャットを書き出す",
    step1Text:
      "チャットを開き、連絡先またはグループ名をタップして「チャットを書き出す」を選び、「メディアなし」をタップします。",
    step2Title: "ファイルをここにドロップ",
    step2Text:
      "上のドロップゾーンに.txtまたは.zipファイルをドロップします。タイムスタンプの内訳はミリ秒で計算されます。",
    step3Title: "24時間のヒートマップを見る",
    step3Text:
      "ピークの時間帯、昼と夜のパターンを確認し、夜遅くまでメッセージを送っているのは誰かを確かめます。",
    guideLink: "WhatsAppの書き出し方の詳しいガイド",
    faqTitle: "よくある質問",
    faq1Q: "日中と夜間の時間帯はどのように定義されていますか？",
    faq1A:
      "日中は午前6時〜午後10時（06:00〜21:59）です。夜間は午後10時〜午前6時（22:00〜05:59）です。",
    faq2Q: "このツールは異なるタイムゾーンを調整しますか？",
    faq2A:
      "書き出されたチャットのタイムスタンプは、書き出しを作成した端末のタイムゾーンを反映しています。",
    faq3Q: "夜に最もメッセージを送っている参加者を確認できますか？",
    faq3A:
      "はい。内訳の表には、参加者ごとの日中と夜間の正確な割合が示されています。",
    faq4Q:
      "タイムスタンプやチャットファイルがサーバーに送られることはありますか？",
    faq4A:
      "いいえ。すべての計算はブラウザ内のローカルで行われます。ファイルもタイムスタンプも、端末の外に出ることはありません。",
    ctaTitle: "チャットのピーク時間帯を確認する準備はできていますか？",
    ctaButton: "今すぐチャットの時間帯を分析",
    ctaNote: "100%プライベート · サーバーへのアップロードなし · 登録不要",
    disclaimer:
      "WhatsAnalyzeは独立したオープンソースプロジェクトであり、WhatsAppやMetaと提携、承認、後援されてはいません。",
  },
  situationWhatToReply: {
    exampleCtaButton: "チャット全体をアップロード",
    exampleStart: "今すぐ返信を作る",
    forLabel: "誰からのメッセージ？",
    for_partner: "パートナー",
    for_friend: "友だち",
    for_family: "家族",
    for_work: "仕事",
    for_other: "その他",
    exampleWholeChat: "チャット全体から",
    againText:
      "この返信が知っていたのはメッセージ1件だけ。チャット全体があれば、ふたりの間に何があったか、あなたがふだんどう書くかがわかります。",
    wholeChat1: "より正確に：ふたりの間に何があったかを踏まえます",
    wholeChat2: "あなたらしく：いつものあなたの書き方で書きます",
    wholeChat3: "相手に合わせて：相手の反応の仕方を踏まえます",
    upsellTitle: "代わりにチャット全体をアップロードしますか？",
    upsellYes: "はい、アップロードする",
    upsellNo: "いいえ、このメッセージだけ",
    pastePro: "Proでもっと返信",
    pasteAgain: "別の案",
    pasteCopied: "コピーしました ✓",
    pasteCopy: "コピー",
    pasteDraftToggle: "下書きがある",
    pasteMessageLabel: "届いたメッセージ（複数可）",
    pasteMessagePlaceholder: "ここにメッセージを貼り付け",
    pasteDraftLabel: "あなたの下書き（任意）",
    pasteDraftPlaceholder: "だいたい伝えたいこと",
    pasteButton: "返信を提案してもらう",
    mode_paste: "メッセージを貼り付け",
    mode_chat: "チャット全体",
    chatMessages: "{n}件のメッセージ",
    chatChange: "変更",
    pasteThinking: "返信を作成中…",
    pasteNote:
      "送信者の名前、電話番号、メール、リンクは先に取り除かれます。1日に数回まで無料。",
    navLabel: "何と返信すればいい？",
    seoTitle:
      "何と返信すればいい？メッセージを貼り付けて返信案をもらう – WhatsAnalyze",
    seoDescription:
      "届いたメッセージを貼り付けるだけで、チャットをエクスポートしなくてもすぐに返信案がもらえます。下書きを添えれば、AIがより落ち着いて分かりやすくします。WhatsAppのチャット全体を踏まえた返信には、チャットをドロップしてください。",
    ogTitle: "何と返信すればいい？メッセージを貼り付けて返信案をもらう",
    ogDescription:
      "届いたメッセージを貼り付けるだけで、チャットをエクスポートしなくてもすぐに返信案がもらえます。下書きを添えれば、AIがより落ち着いて分かりやすくします。WhatsAppのチャット全体を踏まえた返信には、チャットをドロップしてください。",
    heroTitle: "何と返信すればいい？",
    heroSubtitle:
      "メッセージを貼り付けて、そのまま送れる返信をもらいましょう。",
    offerChat: "{name}への返信の手助けを受ける",
    offerGroup: "{name}での返信の手助けを受ける",
    exampleBadge: "例 · 登場人物はすべて架空です",
    exampleHeading: "返信の例",
    exampleReplyLabel: "提案された返信",
    faqTitle: "返信の手助けに関する質問",
    privacyLine:
      "チャットはブラウザ内で読み込まれ、この端末にだけ保存されます。",
    faq1Q: "このメッセージに何て返せばいい？AIに聞ける？",
    faq1A:
      "はい。受け取ったメッセージを貼り付けると、そのまま送れる返信と短い理由が届きます。下書きを加えれば、より落ち着いてわかりやすい形で返ってきます。",
    faq2Q: "無料ですか？",
    faq2A:
      "はい。貼り付けたメッセージへの返信は毎日いくつか無料、チャット全体からの返信もいくつか無料です。Pro（月額{price}）ならもっと使えます。",
    faq3Q: "メッセージやチャットはアップロードされますか？",
    faq3A:
      "貼り付けの場合、送るのはメッセージと下書きだけで、送信者の名前、番号、メール、リンクは先に取り除きます。チャット全体はブラウザ内で読み込み、クラウドAIには匿名化した抜粋だけを送ります。提供元はそれを学習に使いません。この端末に残したくなければ、「{chat}」で「{dontKeep}」を選んでください。",
    faq4Q: "深刻な内容のメッセージだったら？",
    faq4A:
      "メッセージや下書きが虐待、脅し、自傷を示している場合、返信は書きません。{support}",
    faq5Q: "チャットをエクスポートする必要はありますか？",
    faq5A:
      "いいえ。メッセージを貼り付ければすぐに返信が届きます。あなたらしい書き方で、ふたりの間に何があったかを踏まえた返信が欲しいなら、チャット全体をアップロードしてください。",
    ctaTitle: "言葉を見つけて、それをあなたのものにしましょう",
    ctaButton: "メッセージを貼り付ける",
    disclaimer:
      "WhatsAnalyzeは独立したプロジェクトで、WhatsAppやMetaとは提携していません。コーチの提案は内省のためのもので、専門的な助言ではありません。",
  },
  pageNameMessages: "WhatsAppメッセージ・行数カウンター",
  pageNameWords: "WhatsAppの単語数・語彙カウンター",
  pageNameHeatmap: "WhatsAppのピーク時間帯と24時間ヒートマップ",
  // The chat viewer (pages/tools/chat-viewer.vue)
  toolsChatViewer: {
    seoTitle: "WhatsAppチャットビューアー：エクスポートしたトークを開いて検索",
    seoDescription:
      "エクスポートしたWhatsAppのトーク（.txtまたは.zip）を開いて、アプリのように読めます。全メッセージの検索、人や日付での絞り込みも無料。端末内で処理します。",
    heroTitle: "エクスポートしたWhatsAppのトークを開いて読む",
    heroSubtitle:
      ".txtまたは.zipファイルをドロップしてください。アプリのように読み、検索し、好きな日に移動できます。",
    chatLabel: "このトークのメッセージ",
    search: "トーク内を検索",
    clearSearch: "検索をクリア",
    searching: "検索中…",
    hits: "{total}件中{current}件目",
    noHits: "一致なし",
    next: "次の一致",
    previous: "前の一致",
    showList: "一覧を表示",
    hideList: "一覧を閉じる",
    results: "検索結果",
    filter: "絞り込み",
    person: "人",
    everyone: "全員",
    from: "開始日",
    to: "終了日",
    media: "写真と動画",
    links: "リンク",
    voice: "ボイスメッセージ",
    documents: "ドキュメント",
    show: "メッセージを表示",
    clearFilters: "絞り込みを解除",
    jump: "日付に移動",
    count: "{count}件のメッセージ",
    countFiltered: "{total}件中{count}件のメッセージ",
    wholeChat: "トーク全体を",
    pdf: "PDFにする",
    court: "裁判用にする",
    nothing: "「{query}」を含むメッセージはありません",
    nothingFiltered: "この条件に合うメッセージはありません",
    filtersOn: "絞り込んだメッセージだけを検索しました。",
    voiceNotSearched:
      "ボイスメッセージ1件は検索していません。検索できるのは文字だけです。 | ボイスメッセージ{n}件は検索していません。検索できるのは文字だけです。",
    featuresTitle: "できること",
    feature1Title: "アプリのように読む",
    feature1Text:
      "メッセージは吹き出しで、日付ごとに表示されます。メディア付きでエクスポートしていれば、写真やボイスメッセージも見られます。",
    feature2Title: "あのメッセージを見つける",
    feature2Text:
      "一致した部分に印が付き、送信者と日付の一覧に並びます。タップするとその場所に移動します。",
    feature3Title: "絞り込む",
    feature3Text:
      "特定の人、期間、または写真、リンク、ボイスメッセージ、ドキュメントだけを表示できます。",
    faqTitle: "トークを開くことについての質問",
    faq1Q: "WhatsAppのトークの.txtファイルはどう開きますか？",
    faq1A:
      "上で.txtファイル、またはWhatsAppが保存した.zipファイルをそのまま選んでください。解凍は不要です。",
    faq2Q: "写真やボイスメッセージも見られますか？",
    faq2A:
      "はい、メディア付きでエクスポートした場合は見られます。写真とボイスメッセージが入っている.zipファイルを選んでください。メディアなしのエクスポートには文字しか入っていません。",
    faq3Q: "トークはアップロードされますか？",
    faq3A:
      "いいえ。ファイルはブラウザの中で読み込まれます。もう一度開けるように、トークはこの端末にだけ保存され、いつでも削除できます。",
    faq4Q: "開けるのはWhatsAppのトークだけですか？",
    faq4A:
      "いいえ。Signal、Telegram、Messenger、Instagram、LINE、KakaoTalkのエクスポートも開けます。",
    guideLink: "WhatsAppのトークをエクスポートする方法",
    ctaTitle: "探しているメッセージを見つけましょう",
    ctaButton: "トークを開く",
    ctaNote: "100% 非公開 · サーバーへのアップロードなし · 登録不要",
    disclaimer:
      "WhatsAnalyze は独立したオープンソースプロジェクトであり、WhatsApp または Meta との提携、推奨、後援はありません。",
  },
  // "Question first" (utils/questionFirst.js), a preview behind a switch
  questionFirst: {
    heading: "誰かのことをもっと理解したいですか？",
    whoTitle: "誰とのチャットですか？",
    whoText: "次に、知りたいことを選びます。",
    who_crush: "気になる人",
    who_partner: "恋人・パートナー",
    who_ex: "元恋人",
    who_friend: "友だち",
    who_family: "家族",
    who_other: "そのほかの人",
    who_group: "グループチャット",
    whatTitle: "何を知りたいですか？",
    whatText: "{n}つまで選べます。",
    proAll: "Proなら、すべての回答がすぐに届きます。",
    youWant: "知りたいこと：",
    fileRead:
      "ファイルはこのデバイスで読み込まれます。AIに質問した場合にのみ、チャットのテキストが送信されます。",
    asking:
      "質問すると、チャットのテキストがAI（AnthropicまたはOpenAI）に送信されます。",
    amount:
      "短いチャットの場合はテキスト全体、長いチャットの場合は全体からの抜粋です。",
    replaced:
      "その前に、チャットに書き込んでいる全員の名前、電話番号、メールアドレス、リンクがデバイス上で置き換えられます。メッセージ内のほかの名前はそのまま残ります。",
    stored: "チャットは保存されず、提供元の学習にも使われません。",
    saved:
      "チャットは後で開けるようにこのデバイスにのみ保存され、当社のサーバーには保存されません。共有リンクには結果の暗号化されたコピーが保存され、チャット自体は保存されません。保存したチャットはいつでも削除できます。",
    howTitle: "AIが読む内容",
    cloudCon:
      "チャットのテキストがデバイスの外に送られ、AIの提供元（AnthropicまたはOpenAI）が処理します",
    choose:
      "クラウドAIはどのスマートフォンでも使え、最も深い回答が得られます。",
    choosePrivate:
      "デバイスの外に何も出したくない場合は、下のプライベートモードをお使いください。",
    free_pro: "無料の回答{n}回分を使い切りました。次の回答にはProが必要です。",
    free_tomorrow: "次の無料の回答は明日です。",
    free_tomorrowLast: "最後の無料の回答は明日です。",
    free_first: "今日は1つの回答が無料です。次は明日、最後は明後日です。",
    free_second: "今日は1つの回答が無料で、明日もう1つ無料です。",
    free_last: "今日は1つの回答が無料です。これが最後の無料分です。",
    uses: "この質問で今日の無料の回答を使います。次の無料分は明日です。",
    usesLast: "この質問で最後の無料の回答を使います。その後はProが必要です。",
    nowWithPro: "Proなら今すぐ質問できます。",
    alsoList: "リストにあるほかの質問",
    messagesTitle: "メッセージ数の推移",
    messagesNote: "1日あたりのメッセージ数。デバイス上で集計しました。",
    startsTitle: "先に送るのはどちらか",
    startsNote:
      "6時間以上やり取りがなかった後に、それぞれが始めた会話の数。デバイス上で集計しました。最初と最後の点は、ほかより短い期間の場合があります。",
    startsLine: "{name}さんが{all}件中{n}件の会話を始めました。",
    repliesTitle: "それぞれの返信の速さ",
    repliesNote: "24時間以内の一般的な返信時間。デバイス上で計算しました。",
    repliesLine: "{name}さん：通常{time}",
    needsOwnChat:
      "この質問には自分のチャットが必要です。サンプルの回答は事前に作成されたものです。",
    chartOnly:
      "これだけでは質問の答えになりません。AIはメッセージそのものも読みます。",
    aiReads: "この質問に答えるため、AIはメッセージそのものを読みます。",
    seeMine: "自分への回答を見る",
    getMine: "回答を見る",
    getFree: "今日の無料の回答を見る",
    getPro: "Proで今すぐ回答を見る",
    needsYours: "自分のチャットが必要",
    freeToday: "今日は無料",
    freeTomorrow: "明日無料",
    withPro: "Proで利用可能",
    askThis: "この質問を今する",
    notNow: "今はしない",
    sampleCan: "サンプルで答えられる質問",
    seeAnswer: "回答を見る",
    yourQuestions: "あなたの質問",
    answered: "✓ 回答済み",
    open: "未回答",
    androidShare:
      "<span>共有画面で、ファイルを<b>Googleドライブ</b>などに保存するか、<b>メール</b>で自分宛てに送ります。</span>",
    androidInstall:
      "任意：ChromeのメニューからWhatsAnalyzeをホーム画面に追加すると、次回からチャットを直接共有できます。",
    q1: "相手が一番喜んだ私のメッセージはどれですか？",
    q1_name: "{name}さんが一番喜んだ私のメッセージはどれですか？",
    q2: "相手は自分に気があるでしょうか？",
    q2_name: "{name}さんは自分に気があるでしょうか？",
    q4: "相手の気持ちは冷めてきていますか？",
    q4_name: "{name}さんの気持ちは冷めてきていますか？",
    q6: "どうすれば相手にサプライズができますか？",
    q6_name: "どうすれば{name}さんにサプライズができますか？",
    q7: "どうすればもっとうまく話せますか？",
    q7_name: "どうすれば{name}さんともっとうまく話せますか？",
    q8: "私たちはいつも何でけんかになり、どうすればやめられますか？",
    q8_name:
      "{name}さんと私はいつも何でけんかになり、どうすればやめられますか？",
    q11: "ここから何を学び、どう変えられますか？",
    q12: "どうすれば相手とよりを戻せますか？",
    q12_name: "どうすれば{name}さんとよりを戻せますか？",
    q13: "相手にもう一度メッセージを送るべきですか？",
    q13_name: "{name}さんにもう一度メッセージを送るべきですか？",
    q14: "いつからうまくいかなくなりましたか？",
    q15: "私たちの友情の特別なところは何ですか？",
    q15_name: "{name}さんとの友情の特別なところは何ですか？",
    q16: "この友情は一方的ですか？",
    q16_name: "{name}さんとの友情は一方的ですか？",
    q17: "相手は私にイライラしていますか？",
    q17_name: "{name}さんは私にイライラしていますか？",
    q18: "どうすれば相手ともっと親しくなれますか？",
    q18_name: "どうすれば{name}さんともっと親しくなれますか？",
    q19: "私たちはどこですれ違っていますか？",
    q19_name: "{name}さんと私はどこですれ違っていますか？",
    q21: "相手は本当は私をどう思っていますか？",
    q21_name: "{name}さんは本当は私をどう思っていますか？",
    q22: "何か心配すべきことはありますか？",
    q23: "相手へのプレゼントには何がいいでしょうか？",
    q23_name: "{name}さんへのプレゼントには何がいいでしょうか？",
    q25: "どうすればもっとうまくコミュニケーションできますか？",
    q31: "グループを盛り上げているのは誰ですか？",
    q32: "グループでの私の役割は何ですか？",
    q33: "この中で一番仲がいいのは誰と誰ですか？",
    q34: "グループはだんだん静かになっていますか？",
    otherLabel: "どんな相手ですか？（任意）",
    nothing: "特にない",
    peopleTitle: "誰がどれくらい書いているか",
    peopleNote: "1人あたりのメッセージ数。デバイス上で集計しました。",
  },
};
