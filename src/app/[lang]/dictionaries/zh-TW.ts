const dict = {
  common: {
    home: "首頁",
    loading: "載入中...",
    copy: "複製",
    copied: "已複製",
    print: "列印此頁",
    backToConverter: "← 返回轉換器",
    backToHome: "返回首頁",
    decimals: "小數位：",
    quick: "快速：",
    swapDirection: "交換方向",
    enterValue: "輸入{unit}",
    decline: "拒絕",
    accept: "接受",
    siteName: "ConvertLive",
    search: "搜尋",
    searchPlaceholder: "搜尋轉換...",
    noResults: "找不到結果。",
    share: "分享",
    shareTitle: "單位換算器",
    linkCopied: "連結已複製",
    skipToContent: "跳到內容",
    favorite: "加入收藏",
    unfavorite: "取消收藏",
    favorites: "收藏",
    favoritedToast: "已加入收藏",
    unfavoritedToast: "已取消收藏",
    recentTitle: "最近",
    copiedToast: "已複製到剪貼板",
    favoritesLink: "收藏",
    removeFavorite: "取消收藏",
  },

  nav: {
    categories: "分類",
    popular: "熱門",
    site: "網站",
    aboutUs: "關於我們",
    contact: "聯絡我們",
    privacyPolicy: "隱私政策",
    termsOfService: "服務條款",
    openMenu: "開啟導覽選單",
  },

  homePage: {
    tagline: "英制 ↔ 公制，即時轉換",
    description:
      "免費、快速的日常單位轉換器。將英寸轉換為公分、磅轉換為公斤、華氏度轉換為攝氏度、杯轉換為毫升等。",
    chooseScene: "選擇場景",
    popularConversions: "熱門轉換",
    popularLinks: [
      { href: "/length/feet-to-meters", label: "英尺轉公尺" },
      { href: "/length/inches-to-cm", label: "英寸轉公分" },
      { href: "/length/cm-to-inches", label: "公分轉英寸" },
      { href: "/length/meters-to-feet", label: "公尺轉英尺" },
      { href: "/weight/pounds-to-kg", label: "磅轉公斤" },
      { href: "/weight/kg-to-pounds", label: "公斤轉磅" },
      { href: "/weight/ounces-to-grams", label: "盎司轉公克" },
      { href: "/weight/stone-to-kg", label: "英石轉公斤" },
      { href: "/temperature/fahrenheit-to-celsius", label: "°F 轉 °C" },
      { href: "/temperature/celsius-to-fahrenheit", label: "°C 轉 °F" },
      { href: "/volume/cups-to-ml", label: "杯轉毫升" },
      { href: "/volume/us-gallons-to-litres", label: "加侖(美)轉公升" },
      { href: "/volume/tablespoons-to-ml", label: "湯匙轉毫升" },
      { href: "/volume/fluid-ounces-to-ml", label: "液體盎司轉毫升" },
    ],
  },

  converter: {
    title: "將{from}轉換為{to}",
    metaTitle: "將{from}轉換為{to}",
    metaDescription:
      "快速將{fromLower}轉換為{toLower}。{formula}。免費、即時、準確的單位換算。",
    aboutTitle: "關於{from}轉{to}換算",
    aboutPara1:
      "{from}（{fromSymbol}）是{fromSystemDesc}中的測量單位。{to}（{toSymbol}）是{toSystemDesc}中的單位。在這兩個單位之間進行轉換是日常生活中的常見需求，無論您是遵循食譜、計劃旅行、進行DIY項目還是追蹤健身目標。",
    aboutPara2:
      "要將{fromLower}轉換為{toLower}，請使用公式：",
    aboutPara2b:
      "只需在上方的轉換器中輸入數值，即可獲得即時、準確的結果。我們的轉換工具會自動執行計算，因此您無需記住換算係數或進行心算。",
    whyConvertTitle: "為什麼要在{from}和{to}之間轉換？",
    whyConvertBody:
      "了解{fromLower}和{toLower}在許多實際情況中都很有用。無論您是閱讀使用{fromSystem}單位的食譜、比較不同國家的產品規格，還是進行需要精確測量的項目，我們的轉換器都能為您提供快速、可靠的結果。將此頁面加入書籤，以便在需要進行{fromLower}到{toLower}轉換時快速存取。",
    quickReferenceTitle: "快速參考",
    quickReferenceBody:
      "使用上方的轉換表查詢1到100之間的常用數值。您也可以使用下拉選單調整小數位數（0到6），並一鍵複製結果。如需列印版本，請查看{printableLink}。",
    printableChart: "可列印的{fromLower}轉{toLower}對照表",
    imperialSystemLong:
      "英制系統，常用於美國和英國",
    imperialSystemShort: "英制系統",
    metricSystemShort: "公制系統",
    imperialLabel: "英制",
    metricLabel: "公制",
    metricSystemLong:
      "公制系統，全球通用的標準測量系統",
    relatedConverters: "相關轉換器",
  },

  faq: {
    title: "常見問題",
    q1: "如何將{fromLower}轉換為{toLower}？",
    a1: "{formula}。將{fromLower}值乘以換算係數即可得到對應的{toLower}值。",
    q2: "1 {fromLower}等於多少{toLower}？",
    a2: "1 {fromLower} = {converted} {toLower}（{toSymbol}）。",
    q3: "1 {toLower}等於多少{fromLower}？",
    a3: "1 {toLower} = {converted} {fromLower}（{fromSymbol}）。",
    q4: "{fromLower}是英制還是公制單位？",
    a4: "{from}（{fromSymbol}）是{system}單位{extra}。",
    q5: "{toLower}的符號是什麼？",
    a5: '{toLower}的符號是「{toSymbol}」。',
  },

  table: {
    title: "{from} 轉 {to} 快速參考",
    colFrom: "{from}（{fromSymbol}）",
    colTo: "{to}（{toSymbol}）",
    showMore: "顯示全部 100 個值",
    showLess: "收合",
  },

  printable: {
    metaTitle: "{from} 轉 {to} 換算表",
    metaDescription:
      "可列印的{from}轉{to}換算表。1到100快速參考圖表。",
    heading: "{from} 轉 {to} 換算表",
    subtitle: "{formula}。1到100的快速參考。",
    footerText: "免費可列印換算表。",
  },

  category: {
    converterTitle: "{name} 轉換器",
    sceneTitle: "{name} 轉換器",
  },

  notFound: {
    title: "404",
    subtitle: "找不到頁面",
    description:
      "您尋找的頁面不存在。請嘗試其他轉換或返回首頁。",
  },

  cookie: {
    text: '我們使用 cookie 記住您的偏好設定並分析網站流量。點擊「接受」，即表示您同意我們使用 cookie。',
    learnMore: "了解更多關於我們的 cookie 和隱私政策",
  },

  about: {
    title: "關於我們",
    metaTitle: "關於我們",
    metaDescription:
      "了解 ConvertLive — 一款快速、免費的單位轉換工具。",
    heading: "關於 ConvertLive",
    p1: "ConvertLive 是一款快速、免費的單位轉換工具，專為日常使用而設計。我們專注於英制和公制單位之間的轉換 — 滿足烹飪、旅行、DIY 項目、健身追蹤等最常見的轉換需求。",
    p2: "與其他轉換網站不同，我們保持簡潔：沒有侵入式彈窗，沒有雜亂的介面，只有即時的結果。在任一側輸入數值，即可立即看到轉換結果。",
    p3: "我們所有的換算公式均基於國際公認的標準。如果您發現任何問題，請通過我們的{contactLink}與我們聯繫。",
    contactLinkText: "聯絡頁面",
  },

  contact: {
    title: "聯絡我們",
    metaTitle: "聯絡我們",
    metaDescription:
      "與 ConvertLive 團隊聯繫 — 提供建議、回報錯誤或請求新的轉換功能。",
    heading: "聯絡我們",
    intro:
      "有建議、發現錯誤或想請求新的轉換功能？我們很樂意聽取您的意見。",
    responseTime: "我們通常在 1-2 個工作日內回覆。",
    nameLabel: "姓名",
    emailLabel: "電子郵件",
    messageLabel: "訊息",
    namePlaceholder: "您的姓名",
    emailPlaceholder: "you@example.com",
    messagePlaceholder: "告訴我們您的想法…",
    send: "發送",
    sentTitle: "訊息已發送！",
    sentBody:
      "您的郵件客戶端應該會打開。如果沒有，請直接發送郵件至 {email}。",
  },

  privacy: {
    title: "隱私政策",
    metaTitle: "隱私政策",
    metaDescription:
      "ConvertLive 的隱私政策 — 我們如何處理您的資料。",
    heading: "隱私政策",
    lastUpdated: "最後更新：{date}",
    s1Title: "1. 我們收集的資訊",
    s1Body:
      "我們不直接收集個人資訊。您為轉換輸入的數值會在您的瀏覽器中處理，不會儲存在我們的伺服器上。",
    s2Title: "2. Cookie",
    s2Body:
      "我們使用 cookie 和瀏覽器儲存來記住您的偏好設定，例如語言、主題和已儲存的收藏。我們可能使用分析服務來了解訪客如何使用本網站。這些 cookie 不包含個人資訊。",
    s3Title: "3. 統計分析",
    s3Body:
      "我們可能使用網站分析服務來計算造訪次數並了解哪些頁面最有用。資料以彙總形式收集，不會識別個別訪客。您可以在瀏覽器設定中控制或停用 cookie。",
    s4Title: "4. 我們不收集的資料",
    s4Body:
      "我們不要求使用者帳戶。我們不會在伺服器上儲存轉換數值、搜尋查詢或任何個人身份識別資訊。",
    s5Title: "5. 聯絡方式",
    s5Body: "如果您對本政策有任何疑問，請{contactLink}。",
    contactLinkText: "聯絡我們",
  },

  terms: {
    title: "服務條款",
    metaTitle: "服務條款",
    metaDescription: "ConvertLive 的服務條款。",
    heading: "服務條款",
    lastUpdated: "最後更新：{date}",
    s1Title: "1. 接受條款",
    s1Body:
      "存取和使用 ConvertLive 即表示您接受並同意受本服務條款的約束。如果您不同意，請勿使用本網站。",
    s2Title: "2. 服務說明",
    s2Body:
      "ConvertLive 提供免費的單位轉換工具。所有轉換僅供參考。儘管我們力求準確，但我們不保證結果的精確性或對任何特定用途的適用性。",
    s3Title: "3. 免責聲明",
    s3Body:
      '本網站按「現狀」提供，不附帶任何明示或暗示的保證。我們對因使用本網站而產生的任何損害概不負責，包括但不限於轉換結果的錯誤。',
    s4Title: "4. 智慧財產權",
    s4Body:
      "ConvertLive 的內容、設計和程式碼受版權保護。您可以自由使用轉換結果，但未經許可不得複製或重新散佈本網站的內容。",
    s5Title: "5. 條款變更",
    s5Body:
      "我們保留隨時修改這些條款的權利。變更將發佈在此頁面上，並附上更新日期。變更後的繼續使用即構成接受。",
    s6Title: "6. 聯絡方式",
    s6Body: "如對這些條款有任何疑問，請{contactLink}。",
    contactLinkText: "聯絡我們",
  },
  batch: {
    label: "批量轉換 {from} 到 {to}",
    placeholder: "輸入數值，每行一個或用逗號分隔...",
    converted: "已轉換",
    invalid: "已跳過無效條目",
    tabLabel: "批量",
  },
  multi: {
    title: "所有{unit}轉換",
    description: "查看 {value} {symbol} 如何轉換為每個相關單位。",
    tabLabel: "多單位",
  },

  favoritesPage: {
    title: "我的收藏",
    metaTitle: "收藏",
    metaDescription: "您儲存的單位換算，方便快速存取。",
    heading: "您儲存的換算",
    description: "快速存取您收藏的換算。最多可儲存 10 個。",
    emptyHeading: "暫無收藏",
    emptyDescription: "點擊任何換算頁面上的星形圖示，即可將其儲存到此處。",
  },

  footer: {
    aboutText:
      "快速、免費的日常單位轉換。無廣告干擾 — 只有簡潔、即時的結果。使用 Next.js 構建。",
    copyright:
      "© {year} ConvertLive。所有轉換僅供參考。",
    popularFeetToMeters: "英尺轉公尺",
    popularInchesToCm: "英寸轉公分",
    popularPoundsToKg: "磅轉公斤",
    popularFtoC: "°F 轉 °C",
    popularCupsToMl: "杯轉毫升",
  },
  articles: {
    articlesTitle: "換算指南與文章",
    articlesDescription:
      "免費指南，幫助您理解單位換算——公制與英制、烹飪計量、旅行換算等。",
    relatedArticles: "相關文章",
    relatedTools: "相關換算工具",
  },
} as const;

export default dict;
