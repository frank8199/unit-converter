const dict = {
  common: {
    home: "ホーム",
    loading: "読み込み中...",
    copy: "コピー",
    copied: "コピーしました",
    print: "このページを印刷",
    backToConverter: "← 変換に戻る",
    backToHome: "ホームに戻る",
    decimals: "小数点:",
    quick: "クイック:",
    swapDirection: "方向を入れ替え",
    enterValue: "{unit}を入力",
    decline: "拒否",
    accept: "同意",
    siteName: "ConvertLive",
    search: "検索",
    searchPlaceholder: "変換を検索...",
    noResults: "結果が見つかりません。",
    share: "共有",
    shareTitle: "単位変換",
    linkCopied: "リンクをコピーしました",
    skipToContent: "コンテンツへスキップ",
    favorite: "お気に入りに追加",
    unfavorite: "お気に入りから削除",
    favorites: "お気に入り",
    favoritedToast: "お気に入りに追加しました",
    unfavoritedToast: "お気に入りから削除しました",
    recentTitle: "最近",
    copiedToast: "クリップボードにコピーしました",
    favoritesLink: "お気に入り",
    removeFavorite: "お気に入りから削除",
  },

  nav: {
    categories: "カテゴリー",
    popular: "人気",
    site: "サイト",
    aboutUs: "会社概要",
    contact: "お問い合わせ",
    privacyPolicy: "プライバシーポリシー",
    termsOfService: "利用規約",
    openMenu: "ナビゲーションメニューを開く",
  },

  homePage: {
    tagline: "帝国単位 ↔ メートル法、瞬時に",
    description:
      "日常使いに便利な無料の高速単位変換ツール。インチをcmに、ポンドをkgに、華氏を摂氏に、カップをmlに変換など。",
    chooseScene: "シーンを選ぶ",
    popularConversions: "人気の変換",
    popularLinks: [
      { href: "/length/feet-to-meters", label: "フィートからメートル" },
      { href: "/length/inches-to-cm", label: "インチからcm" },
      { href: "/length/cm-to-inches", label: "cmからインチ" },
      { href: "/length/meters-to-feet", label: "メートルからフィート" },
      { href: "/weight/pounds-to-kg", label: "ポンドからkg" },
      { href: "/weight/kg-to-pounds", label: "kgからポンド" },
      { href: "/weight/ounces-to-grams", label: "オンスからグラム" },
      { href: "/weight/stone-to-kg", label: "ストーンからkg" },
      { href: "/temperature/fahrenheit-to-celsius", label: "°Fから°C" },
      { href: "/temperature/celsius-to-fahrenheit", label: "°Cから°F" },
      { href: "/volume/cups-to-ml", label: "カップからml" },
      { href: "/volume/us-gallons-to-litres", label: "ガロン (US) からリットル" },
      { href: "/volume/tablespoons-to-ml", label: "大さじからml" },
      { href: "/volume/fluid-ounces-to-ml", label: "fl ozからml" },
    ],
  },

  converter: {
    title: "{from} を {to} に変換",
    metaTitle: "{from} を {to} に変換",
    metaDescription:
      "{fromLower} を {toLower} に素早く変換します。{formula}。無料、即時、正確な単位変換。",
    aboutTitle: "{from} から {to} への変換について",
    aboutPara1:
      "{from}（{fromSymbol}）は{fromSystemDesc}における測定単位です。{to}（{toSymbol}）は{toSystemDesc}における単位です。これら2つの単位間の変換は、レシピに従うとき、旅行の計画を立てるとき、DIYプロジェクトに取り組むとき、フィットネス目標を追跡するときなど、日常生活でよく必要になります。",
    aboutPara2:
      "{fromLower} から {toLower} に変換するには、次の式を使用します:",
    aboutPara2b:
      "上の変換ツールに値を入力するだけで、即座に正確な結果が得られます。変換ツールが自動的に計算を行うため、変換係数を覚えたり暗算したりする必要はありません。",
    whyConvertTitle: "なぜ {from} と {to} の間で変換するのですか？",
    whyConvertBody:
      "{fromLower} と {toLower} の両方を理解することは、多くの実用的な状況で役立ちます。{fromSystem}単位を使用するレシピを読むとき、異なる国の製品仕様を比較するとき、または正確な測定が必要なプロジェクトに取り組むときなど、当社の変換ツールは高速で信頼性の高い結果を提供します。{fromLower} から {toLower} への変換が必要なときにすぐにアクセスできるように、このページをブックマークしてください。",
    quickReferenceTitle: "クイックリファレンス",
    quickReferenceBody:
      "上の変換表を使用して、1から100までの一般的な値を確認できます。また、ドロップダウンセレクターを使用して小数点以下の桁数（0〜6）を調整し、ワンクリックで結果をコピーできます。プリンターフレンドリーなバージョンについては、{printableLink}をご覧ください。",
    printableChart: "印刷可能な{fromLower}から{toLower}への変換表",
    imperialSystemLong:
      "アメリカ合衆国およびイギリスで一般的に使用されている帝国単位系",
    imperialSystemShort: "帝国単位系",
    metricSystemShort: "メートル法",
    imperialLabel: "ヤード・ポンド法",
    metricLabel: "メートル法",
    metricSystemLong:
      "世界標準の測定システムとして使用されているメートル法",
    relatedConverters: "関連する変換",
  },

  faq: {
    title: "よくある質問",
    q1: "{fromLower} を {toLower} に変換するにはどうすればよいですか？",
    a1: "{formula}。{fromLower}の値に変換係数を掛けて、{toLower}の相当値を求めます。",
    q2: "1 {fromLower} には何 {toLower} がありますか？",
    a2: "1 {fromLower} = {converted} {toLower}（{toSymbol}）。",
    q3: "1 {toLower} には何 {fromLower} がありますか？",
    a3: "1 {toLower} = {converted} {fromLower}（{fromSymbol}）。",
    q4: "{fromLower} は帝国単位ですか、それともメートル法の単位ですか？",
    a4: "{from}（{fromSymbol}）は{system}単位です{extra}。",
    q5: "{toLower} の記号は何ですか？",
    a5: '{toLower} の記号は「{toSymbol}」です。',
  },

  table: {
    title: "{from} から {to} へのクイックリファレンス",
    colFrom: "{from}（{fromSymbol}）",
    colTo: "{to}（{toSymbol}）",
    showMore: "100件の値をすべて表示",
    showLess: "表示を減らす",
  },

  printable: {
    metaTitle: "{from} から {to} への変換表",
    metaDescription:
      "{from} から {to} への印刷可能な変換表。1から100までのクイックリファレンス表。",
    heading: "{from} から {to} への変換表",
    subtitle: "{formula}。1から100までの値のクイックリファレンス。",
    footerText: "無料の印刷可能な変換表。",
  },

  category: {
    converterTitle: "{name} 変換",
    sceneTitle: "{name} 変換",
  },

  notFound: {
    title: "404",
    subtitle: "ページが見つかりません",
    description:
      "お探しのページは存在しません。別の変換を試すか、ホームに戻ってください。",
  },

  cookie: {
    text: '当サイトでは、お客様の設定を記憶し、サイトトラフィックを分析するためにCookieを使用しています。「同意する」をクリックすると、Cookieの使用に同意したことになります。',
    learnMore: "Cookieとプライバシーポリシーの詳細",
  },

  about: {
    title: "会社概要",
    metaTitle: "会社概要",
    metaDescription:
      "ConvertLiveについて — 高速で無料の単位変換ツールです。",
    heading: "ConvertLiveについて",
    p1: "ConvertLiveは、日常使いのために作られた高速で無料の単位変換ツールです。料理、旅行、DIYプロジェクト、フィットネス管理などで最も一般的な変換ニーズである、帝国単位とメートル法の間の変換に焦点を当てています。",
    p2: "他の換算サイトとは異なり、当サイトはすっきりしています。邪魔なポップアップも、ごちゃごちゃしたインターフェースもなく、即座に結果が得られます。どちらかの側に値を入力するだけで、すぐに換算結果が表示されます。",
    p3: "すべての変換式は国際的に認められた基準に基づいています。問題を発見された場合は、{contactLink}からご連絡ください。",
    contactLinkText: "お問い合わせページ",
  },

  contact: {
    title: "お問い合わせ",
    metaTitle: "お問い合わせ",
    metaDescription:
      "ConvertLiveチームへのお問い合わせ — 提案、バグ報告、変換リクエスト。",
    heading: "お問い合わせ",
    intro:
      "提案がある、バグを見つけた、新しい変換をリクエストしたい場合など、ぜひご連絡ください。",
    responseTime: "通常、1〜2営業日以内に返信いたします。",
    nameLabel: "お名前",
    emailLabel: "メールアドレス",
    messageLabel: "メッセージ",
    namePlaceholder: "お名前",
    emailPlaceholder: "example@example.com",
    messagePlaceholder: "お気軽にご用件をお書きください…",
    send: "送信",
    sentTitle: "メッセージを送信しました！",
    sentBody:
      "メールクライアントが開きます。開かない場合は、{email} まで直接ご連絡ください。",
  },

  privacy: {
    title: "プライバシーポリシー",
    metaTitle: "プライバシーポリシー",
    metaDescription:
      "ConvertLiveのプライバシーポリシー — お客様のデータの取り扱いについて。",
    heading: "プライバシーポリシー",
    lastUpdated: "最終更新日: {date}",
    s1Title: "1. 収集する情報",
    s1Body:
      "当サイトは個人情報を直接収集しません。変換のために入力された値はブラウザ内で処理され、サーバーには保存されません。",
    s2Title: "2. Cookie",
    s2Body:
      "当サイトは、言語、テーマ、保存されたお気に入りなどの設定を記憶するためにCookieとブラウザストレージを使用します。訪問者がサイトをどのように利用しているかを把握するため、分析サービスを利用する場合があります。これらのCookieに個人情報は含まれません。",
    s3Title: "3. アクセス解析",
    s3Body:
      "当サイトでは、訪問数をカウントし、どのページが役立っているかを把握するためにウェブ解析サービスを利用する場合があります。データは集計された形で収集され、個々の訪問者を特定することはありません。Cookieはブラウザの設定で制御または無効にできます。",
    s4Title: "4. 収集しないデータ",
    s4Body:
      "ユーザーアカウントは必要ありません。変換値、検索クエリ、個人を特定できる情報をサーバーに保存しません。",
    s5Title: "5. お問い合わせ",
    s5Body: "このポリシーについてご質問がある場合は、{contactLink}ください。",
    contactLinkText: "お問い合わせ",
  },

  terms: {
    title: "利用規約",
    metaTitle: "利用規約",
    metaDescription: "ConvertLiveの利用規約。",
    heading: "利用規約",
    lastUpdated: "最終更新日: {date}",
    s1Title: "1. 規約の承諾",
    s1Body:
      "ConvertLiveにアクセスして使用することにより、お客様はこれらの利用規約に拘束されることに同意したものとみなされます。同意されない場合は、当サイトを使用しないでください。",
    s2Title: "2. サービスの説明",
    s2Body:
      "ConvertLiveは無料の単位変換ツールを提供しています。すべての変換は参照目的でのみ提供されています。正確さを追求していますが、特定の目的に対する結果の精度や適合性については保証しません。",
    s3Title: "3. 免責事項",
    s3Body:
      '当サイトは「現状有姿」で提供され、明示または黙示を問わず、いかなる種類の保証もありません。当社は、変換結果の誤りを含むがこれに限定されない、当サイトの使用から生じるいかなる損害についても責任を負いません。',
    s4Title: "4. 知的財産",
    s4Body:
      "ConvertLiveのコンテンツ、デザイン、およびコードは著作権によって保護されています。変換結果は自由に使用できますが、許可なくサイトのコンテンツを複製または再配布することはできません。",
    s5Title: "5. 規約の変更",
    s5Body:
      "当社は、いつでもこれらの規約を変更する権利を留保します。変更は更新日付とともにこのページに掲載されます。変更後も継続して使用することは、承諾を意味します。",
    s6Title: "6. お問い合わせ",
    s6Body: "これらの規約に関するご質問は、{contactLink}ください。",
    contactLinkText: "お問い合わせ",
  },
  batch: {
    label: "{from} を {to} に一括変換",
    placeholder: "値を1行ずつ、またはカンマで区切って入力してください...",
    converted: "件変換",
    invalid: "無効なエントリをスキップしました",
    tabLabel: "一括変換",
  },
  multi: {
    title: "すべての{unit}変換",
    description: "{value} {symbol} が関連するすべての単位にどのように変換されるかを確認できます。",
    tabLabel: "マルチ",
  },

  favoritesPage: {
    title: "お気に入り",
    metaTitle: "お気に入り",
    metaDescription: "保存した単位変換にすばやくアクセスできます。",
    heading: "保存した変換",
    description: "お気に入りの変換にすばやくアクセスできます。最大10件まで保存できます。",
    emptyHeading: "まだお気に入りがありません",
    emptyDescription: "変換ページのスターアイコンをタップすると、ここに保存されます。",
  },

  footer: {
    aboutText:
      "日常のための高速で無料の単位変換。広告の乱雑さはなく、クリーンですぐに結果が得られます。Next.jsで構築されています。",
    copyright:
      "© {year} ConvertLive。すべての変換は参照目的で提供されています。",
    popularFeetToMeters: "フィートからメートル",
    popularInchesToCm: "インチからcm",
    popularPoundsToKg: "ポンドからkg",
    popularFtoC: "°Fから°C",
    popularCupsToMl: "カップからml",
  },
  articles: {
    articlesTitle: "換算ガイドと記事",
    articlesDescription:
      "単位換算を理解するための無料ガイド — メートル法とヤード・ポンド法、料理の計量、旅行の換算など。",
    relatedArticles: "関連記事",
    relatedTools: "関連する換算ツール",
  },
} as const;

export default dict;
