const dict = {
  common: {
    home: "홈",
    loading: "로딩 중...",
    copy: "복사",
    copied: "복사됨",
    print: "이 페이지 인쇄",
    backToConverter: "← 변환기로 돌아가기",
    backToHome: "홈으로 돌아가기",
    decimals: "소수점:",
    quick: "빠른:",
    swapDirection: "방향 전환",
    enterValue: "{unit} 입력",
    decline: "거부",
    accept: "동의",
    siteName: "ConvertLive",
    search: "검색",
    searchPlaceholder: "변환 검색...",
    noResults: "결과를 찾을 수 없습니다.",
    share: "공유",
    shareTitle: "단위 변환기",
    linkCopied: "링크 복사됨",
    skipToContent: "콘텐츠로 건너뛰기",
    favorite: "즐겨찾기 추가",
    unfavorite: "즐겨찾기 제거",
    favorites: "즐겨찾기",
    favoritedToast: "즐겨찾기에 추가됨",
    unfavoritedToast: "즐겨찾기에서 제거됨",
    recentTitle: "최근",
    copiedToast: "클립보드에 복사됨",
    favoritesLink: "즐겨찾기",
    removeFavorite: "즐겨찾기에서 제거",
  },

  nav: {
    categories: "카테고리",
    popular: "인기",
    site: "사이트",
    aboutUs: "회사 소개",
    contact: "문의하기",
    privacyPolicy: "개인정보 처리방침",
    termsOfService: "서비스 약관",
    openMenu: "내비게이션 메뉴 열기",
  },

  homePage: {
    tagline: "영국식 ↔ 미터법, 즉시 변환",
    description:
      "일상 사용을 위한 무료 고속 단위 변환기. 인치를 cm로, 파운드를 kg으로, 화씨를 섭씨로, 컵을 ml로 변환 등.",
    chooseScene: "장면 선택",
    popularConversions: "인기 변환",
    popularLinks: [
      { href: "/length/feet-to-meters", label: "피트 → 미터" },
      { href: "/length/inches-to-cm", label: "인치 → cm" },
      { href: "/length/cm-to-inches", label: "cm → 인치" },
      { href: "/length/meters-to-feet", label: "미터 → 피트" },
      { href: "/weight/pounds-to-kg", label: "파운드 → kg" },
      { href: "/weight/kg-to-pounds", label: "kg → 파운드" },
      { href: "/weight/ounces-to-grams", label: "온스 → 그램" },
      { href: "/weight/stone-to-kg", label: "스톤 → kg" },
      { href: "/temperature/fahrenheit-to-celsius", label: "°F → °C" },
      { href: "/temperature/celsius-to-fahrenheit", label: "°C → °F" },
      { href: "/volume/cups-to-ml", label: "컵 → ml" },
      { href: "/volume/us-gallons-to-litres", label: "갤런 (US) → 리터" },
      { href: "/volume/tablespoons-to-ml", label: "테이블스푼 → ml" },
      { href: "/volume/fluid-ounces-to-ml", label: "fl oz → ml" },
    ],
  },

  converter: {
    title: "{from}을(를) {to}(으)로 변환",
    metaTitle: "{from}을(를) {to}(으)로 변환",
    metaDescription:
      "{fromLower}을(를) {toLower}(으)로 빠르게 변환하세요. {formula}. 무료, 즉시, 정확한 단위 변환.",
    aboutTitle: "{from}에서 {to}로의 변환 정보",
    aboutPara1:
      "{from}({fromSymbol})은(는) {fromSystemDesc}의 측정 단위입니다. {to}({toSymbol})은(는) {toSystemDesc}의 단위입니다. 이 두 단위 간의 변환은 레시피를 따를 때, 여행 계획을 세울 때, DIY 프로젝트를 할 때, 피트니스 목표를 추적할 때 등 일상생활에서 자주 필요합니다.",
    aboutPara2:
      "{fromLower}에서 {toLower}(으)로 변환하려면 다음 공식을 사용하세요:",
    aboutPara2b:
      "위 변환기에 값을 입력하기만 하면 즉시 정확한 결과를 얻을 수 있습니다. 변환 도구가 자동으로 계산을 수행하므로 변환 계수를 외우거나 암산할 필요가 없습니다.",
    whyConvertTitle: "왜 {from}과(와) {to} 사이를 변환해야 할까요?",
    whyConvertBody:
      "{fromLower}과(와) {toLower}을(를) 모두 이해하는 것은 많은 실제 상황에서 유용합니다. {fromSystem} 단위를 사용하는 레시피를 읽거나, 다른 국가의 제품 사양을 비교하거나, 정밀한 측정이 필요한 프로젝트를 진행할 때, 저희 변환기는 빠르고 신뢰할 수 있는 결과를 제공합니다. {fromLower}에서 {toLower}(으)로의 변환이 필요할 때 빠르게 접근할 수 있도록 이 페이지를 북마크하세요.",
    quickReferenceTitle: "빠른 참조",
    quickReferenceBody:
      "위 변환표를 사용하여 1부터 100까지의 일반적인 값을 확인하세요. 드롭다운 선택기를 사용하여 소수점 자릿수(0~6)를 조정하고 클릭 한 번으로 결과를 복사할 수 있습니다. 인쇄용 버전은 {printableLink}을(를) 확인하세요.",
    printableChart: "인쇄 가능한 {fromLower}에서 {toLower}(으)로의 변환표",
    imperialSystemLong:
      "미국과 영국에서 일반적으로 사용되는 야드파운드법",
    imperialSystemShort: "야드파운드법",
    metricSystemShort: "미터법",
    imperialLabel: "야드파운드법",
    metricLabel: "미터법",
    metricSystemLong:
      "전 세계적으로 표준 측정 시스템으로 사용되는 미터법",
    relatedConverters: "관련 변환기",
  },

  faq: {
    title: "자주 묻는 질문",
    q1: "{fromLower}을(를) {toLower}(으)로 어떻게 변환하나요?",
    a1: "{formula}. {fromLower} 값에 변환 계수를 곱하여 {toLower}에 해당하는 값을 구합니다.",
    q2: "1 {fromLower}에 {toLower}이(가) 몇 개 있나요?",
    a2: "1 {fromLower} = {converted} {toLower} ({toSymbol}).",
    q3: "1 {toLower}에 {fromLower}이(가) 몇 개 있나요?",
    a3: "1 {toLower} = {converted} {fromLower} ({fromSymbol}).",
    q4: "{fromLower}은(는) 야드파운드법인가요 미터법인가요?",
    a4: "{from}({fromSymbol})은(는) {system} 단위입니다{extra}.",
    q5: "{toLower}의 기호는 무엇인가요?",
    a5: '{toLower}의 기호는 "{toSymbol}"입니다.',
  },

  table: {
    title: "{from}에서 {to} 빠른 참조",
    colFrom: "{from} ({fromSymbol})",
    colTo: "{to} ({toSymbol})",
    showMore: "100개 값 모두 보기",
    showLess: "접기",
  },

  printable: {
    metaTitle: "{from}에서 {to} 변환표",
    metaDescription:
      "{from}에서 {to}(으)로의 인쇄 가능한 변환표. 1부터 100까지의 빠른 참조표.",
    heading: "{from}에서 {to} 변환표",
    subtitle: "{formula}. 1부터 100까지 값에 대한 빠른 참조.",
    footerText: "무료 인쇄 가능 변환표.",
  },

  category: {
    converterTitle: "{name} 변환기",
    sceneTitle: "{name} 변환기",
  },

  notFound: {
    title: "404",
    subtitle: "페이지를 찾을 수 없음",
    description:
      "찾으시는 페이지가 존재하지 않습니다. 다른 변환을 시도하거나 홈으로 돌아가세요.",
  },

  cookie: {
    text: '당사는 사용자의 환경 설정을 기억하고 사이트 트래픽을 분석하기 위해 쿠키를 사용합니다. "동의"를 클릭하면 쿠키 사용에 동의하는 것으로 간주됩니다.',
    learnMore: "쿠키 및 개인정보 처리방침에 대해 자세히 알아보기",
  },

  about: {
    title: "회사 소개",
    metaTitle: "회사 소개",
    metaDescription:
      "ConvertLive 소개 — 빠르고 무료인 단위 변환 도구.",
    heading: "ConvertLive 소개",
    p1: "ConvertLive는 일상 사용을 위해 만들어진 빠르고 무료인 단위 변환 도구입니다. 요리, 여행, DIY 프로젝트, 피트니스 추적 등에서 가장 흔히 필요한 영국식과 미터법 단위 간의 변환에 중점을 둡니다.",
    p2: "다른 변환 사이트와 달리, 저희는 깔끔하게 유지합니다. 방해가 되는 팝업이나 어수선한 인터페이스 없이 즉각적인 결과만 제공합니다. 한쪽에 값을 입력하면 즉시 변환 결과를 확인할 수 있습니다.",
    p3: "모든 변환 공식은 국제적으로 인정된 표준을 기반으로 합니다. 문제를 발견하시면 {contactLink}을(를) 통해 문의해 주세요.",
    contactLinkText: "문의 페이지",
  },

  contact: {
    title: "문의하기",
    metaTitle: "문의하기",
    metaDescription:
      "ConvertLive 팀에 문의 — 제안, 버그 신고 또는 변환 요청.",
    heading: "문의하기",
    intro:
      "제안 사항이 있거나, 버그를 발견했거나, 새로운 변환을 요청하고 싶으신가요? 여러분의 의견을 기다립니다.",
    responseTime: "보통 1-2 영업일 이내에 답변드립니다.",
    nameLabel: "이름",
    emailLabel: "이메일",
    messageLabel: "메시지",
    namePlaceholder: "이름을 입력하세요",
    emailPlaceholder: "you@example.com",
    messagePlaceholder: "하고 싶은 말을 알려주세요…",
    send: "보내기",
    sentTitle: "메시지가 전송되었습니다!",
    sentBody:
      "이메일 클라이언트가 열립니다. 열리지 않으면 {email}(으)로 직접 이메일을 보내주세요.",
  },

  privacy: {
    title: "개인정보 처리방침",
    metaTitle: "개인정보 처리방침",
    metaDescription:
      "ConvertLive 개인정보 처리방침 — 데이터 처리 방법.",
    heading: "개인정보 처리방침",
    lastUpdated: "마지막 업데이트: {date}",
    s1Title: "1. 수집하는 정보",
    s1Body:
      "저희는 개인 정보를 직접 수집하지 않습니다. 변환을 위해 입력한 값은 브라우저에서 처리되며 서버에 저장되지 않습니다.",
    s2Title: "2. 쿠키",
    s2Body:
      "저희는 언어, 테마, 저장된 즐겨찾기와 같은 사용자의 환경 설정을 기억하기 위해 쿠키와 브라우저 저장소를 사용합니다. 방문자가 사이트를 어떻게 사용하는지 이해하기 위해 분석 서비스를 사용할 수 있습니다. 이러한 쿠키에는 개인 정보가 포함되지 않습니다.",
    s3Title: "3. 분석",
    s3Body:
      "저희는 방문 수를 세고 어떤 페이지가 가장 유용한지 파악하기 위해 웹 분석 서비스를 사용할 수 있습니다. 데이터는 집계된 형태로 수집되며 개별 방문자를 식별하지 않습니다. 브라우저 설정에서 쿠키를 제어하거나 비활성화할 수 있습니다.",
    s4Title: "4. 수집하지 않는 데이터",
    s4Body:
      "당사는 사용자 계정을 요구하지 않습니다. 변환 값, 검색 쿼리 또는 개인 식별 정보를 서버에 저장하지 않습니다.",
    s5Title: "5. 문의",
    s5Body: "이 정책에 대해 질문이 있으시면 {contactLink} 바랍니다.",
    contactLinkText: "문의해",
  },

  terms: {
    title: "서비스 약관",
    metaTitle: "서비스 약관",
    metaDescription: "ConvertLive 서비스 약관.",
    heading: "서비스 약관",
    lastUpdated: "마지막 업데이트: {date}",
    s1Title: "1. 약관 동의",
    s1Body:
      "ConvertLive에 접근하고 사용함으로써 귀하는 이러한 서비스 약관에 구속되는 것에 동의합니다. 동의하지 않는 경우 사이트를 사용하지 마십시오.",
    s2Title: "2. 서비스 설명",
    s2Body:
      "ConvertLive는 무료 단위 변환 도구를 제공합니다. 모든 변환은 참조 목적으로만 제공됩니다. 정확성을 위해 노력하지만 특정 목적에 대한 결과의 정밀성이나 적합성을 보장하지 않습니다.",
    s3Title: "3. 면책 조항",
    s3Body:
      '본 사이트는 "있는 그대로" 제공되며 명시적이든 묵시적이든 어떠한 종류의 보증도 하지 않습니다. 당사는 변환 결과의 오류를 포함하되 이에 국한되지 않고 이 사이트의 사용으로 인해 발생하는 모든 손해에 대해 책임을 지지 않습니다.',
    s4Title: "4. 지적 재산권",
    s4Body:
      "ConvertLive의 콘텐츠, 디자인 및 코드는 저작권의 보호를 받습니다. 변환 결과는 자유롭게 사용할 수 있지만 허가 없이 사이트 콘텐츠를 복제하거나 재배포할 수 없습니다.",
    s5Title: "5. 약관 변경",
    s5Body:
      "당사는 언제든지 이러한 약관을 수정할 권리를 보유합니다. 변경 사항은 업데이트된 날짜와 함께 이 페이지에 게시됩니다. 변경 후 계속 사용하는 것은 동의를 의미합니다.",
    s6Title: "6. 문의",
    s6Body: "이 약관에 대한 질문은 {contactLink} 바랍니다.",
    contactLinkText: "문의해",
  },
  batch: {
    label: "{from} → {to} 일괄 변환",
    placeholder: "한 줄에 하나씩 또는 쉼표로 구분하여 값을 입력하세요...",
    converted: "변환됨",
    invalid: "잘못된 항목 건너뜀",
    tabLabel: "일괄 변환",
  },
  multi: {
    title: "모든 {unit} 변환",
    description: "{value} {symbol}이(가) 모든 관련 단위로 어떻게 변환되는지 확인하세요.",
    tabLabel: "멀티",
  },

  favoritesPage: {
    title: "즐겨찾기",
    metaTitle: "즐겨찾기",
    metaDescription: "빠른 액세스를 위해 저장된 단위 변환입니다.",
    heading: "저장된 변환",
    description: "즐겨찾는 변환에 빠르게 액세스하세요. 최대 10개까지 저장할 수 있습니다.",
    emptyHeading: "아직 즐겨찾기가 없습니다",
    emptyDescription: "변환 페이지에서 별 아이콘을 탭하여 여기에 저장하세요.",
  },

  footer: {
    aboutText:
      "일상 생활을 위한 빠르고 무료인 단위 변환. 광고 혼란 없이 깨끗하고 즉각적인 결과. Next.js로 제작되었습니다.",
    copyright:
      "© {year} ConvertLive. 모든 변환은 참조 목적으로 제공됩니다.",
    popularFeetToMeters: "피트 → 미터",
    popularInchesToCm: "인치 → cm",
    popularPoundsToKg: "파운드 → kg",
    popularFtoC: "°F → °C",
    popularCupsToMl: "컵 → ml",
  },
  articles: {
    articlesTitle: "변환 가이드 및 기사",
    articlesDescription:
      "단위 변환을 이해하는 데 도움이 되는 무료 가이드 — 미터법 vs 야드파운드법, 요리 계량, 여행 변환 등.",
    relatedArticles: "관련 기사",
    relatedTools: "관련 변환기",
  },
} as const;

export default dict;
