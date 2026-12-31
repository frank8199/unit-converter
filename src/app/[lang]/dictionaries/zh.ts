const dict = {
  common: {
    home: "首页",
    loading: "加载中...",
    copy: "复制",
    copied: "已复制",
    print: "打印此页",
    backToConverter: "← 返回转换器",
    backToHome: "返回首页",
    decimals: "小数位:",
    quick: "快速:",
    swapDirection: "交换方向",
    enterValue: "输入{unit}",
    decline: "拒绝",
    accept: "接受",
    siteName: "ConvertLive",
    search: "搜索",
    searchPlaceholder: "搜索转换...",
    noResults: "未找到结果。",
    share: "分享",
    shareTitle: "单位换算器",
    linkCopied: "链接已复制",
    skipToContent: "跳到内容",
    favorite: "添加到收藏",
    unfavorite: "取消收藏",
    favorites: "收藏",
    favoritedToast: "已添加到收藏",
    unfavoritedToast: "已取消收藏",
    recentTitle: "最近",
    copiedToast: "已复制到剪贴板",
    favoritesLink: "收藏",
    removeFavorite: "取消收藏",
  },

  nav: {
    categories: "分类",
    popular: "热门",
    site: "网站",
    aboutUs: "关于我们",
    contact: "联系我们",
    privacyPolicy: "隐私政策",
    termsOfService: "服务条款",
    openMenu: "打开导航菜单",
  },

  homePage: {
    tagline: "英制 ↔ 公制，即时转换",
    description:
      "免费、快速的日常单位转换器。将英寸转换为厘米、磅转换为千克、华氏度转换为摄氏度、杯转换为毫升等。",
    chooseScene: "选择场景",
    popularConversions: "热门转换",
    popularLinks: [
      { href: "/length/feet-to-meters", label: "英尺转米" },
      { href: "/length/inches-to-cm", label: "英寸转厘米" },
      { href: "/length/cm-to-inches", label: "厘米转英寸" },
      { href: "/length/meters-to-feet", label: "米转英尺" },
      { href: "/weight/pounds-to-kg", label: "磅转千克" },
      { href: "/weight/kg-to-pounds", label: "千克转磅" },
      { href: "/weight/ounces-to-grams", label: "盎司转克" },
      { href: "/weight/stone-to-kg", label: "英石转千克" },
      { href: "/temperature/fahrenheit-to-celsius", label: "°F 转 °C" },
      { href: "/temperature/celsius-to-fahrenheit", label: "°C 转 °F" },
      { href: "/volume/cups-to-ml", label: "杯转毫升" },
      { href: "/volume/us-gallons-to-litres", label: "加仑 (US) 转升" },
      { href: "/volume/tablespoons-to-ml", label: "汤匙转毫升" },
      { href: "/volume/fluid-ounces-to-ml", label: "液体盎司转毫升" },
    ],
  },

  converter: {
    title: "将{from}转换为{to}",
    metaTitle: "将{from}转换为{to}",
    metaDescription:
      "快速将{fromLower}转换为{toLower}。{formula}。免费、即时、准确的单位转换。",
    aboutTitle: "关于{from}转{to}的转换",
    aboutPara1:
      "{from}（{fromSymbol}）是{fromSystemDesc}中的测量单位。{to}（{toSymbol}）是{toSystemDesc}中的单位。在日常生活中，无论您是做菜、规划旅行、进行DIY项目还是追踪健身目标，这两种单位的转换都是常见需求。",
    aboutPara2:
      "要将{fromLower}转换为{toLower}，请使用公式：",
    aboutPara2b:
      "只需在上方转换器中输入数值，即可获得即时、准确的结果。我们的转换工具会自动执行计算，您无需记忆转换系数或进行心算。",
    whyConvertTitle: "为什么要在{from}和{to}之间转换？",
    whyConvertBody:
      "了解{fromLower}和{toLower}在许多实际场景中非常有用。无论您阅读的是使用{fromSystem}单位的食谱，比较不同国家的产品规格，还是进行需要精确测量的项目，我们的转换器都能为您提供快速、可靠的结果。请收藏此页面，方便随时进行{fromLower}到{toLower}的转换。",
    quickReferenceTitle: "快速参考",
    quickReferenceBody:
      "使用上方的转换表查看从1到100的常用值。您还可以使用下拉选择器调整小数位数（0到6），并一键复制结果。如需打印版本，请查看{printableLink}。",
    printableChart: "可打印的{fromLower}到{toLower}转换表",
    imperialSystemLong:
      "英制系统，在美国和英国广泛使用",
    imperialSystemShort: "英制系统",
    metricSystemShort: "公制系统",
    imperialLabel: "英制",
    metricLabel: "公制",
    metricSystemLong:
      "公制系统，全球范围内的标准测量体系",
    relatedConverters: "相关转换器",
  },

  faq: {
    title: "常见问题",
    q1: "如何将{fromLower}转换为{toLower}？",
    a1: "{formula}。将{fromLower}的值乘以转换系数即可得到对应的{toLower}值。",
    q2: "1 {fromLower} 等于多少 {toLower}？",
    a2: "1 {fromLower} = {converted} {toLower}（{toSymbol}）。",
    q3: "1 {toLower} 等于多少 {fromLower}？",
    a3: "1 {toLower} = {converted} {fromLower}（{fromSymbol}）。",
    q4: "{fromLower} 是英制还是公制单位？",
    a4: "{from}（{fromSymbol}）是一个{system}单位{extra}。",
    q5: "{toLower} 的符号是什么？",
    a5: '{toLower} 的符号是 "{toSymbol}"。',
  },

  table: {
    title: "{from} 到 {to} 快速参考",
    colFrom: "{from}（{fromSymbol}）",
    colTo: "{to}（{toSymbol}）",
    showMore: "显示全部 100 个值",
    showLess: "收起",
  },

  printable: {
    metaTitle: "{from} 到 {to} 转换表",
    metaDescription:
      "{from} 到 {to} 的可打印转换表。1 到 100 的快速参考表。",
    heading: "{from} 到 {to} 转换表",
    subtitle: "{formula}。1 到 100 值的快速参考。",
    footerText: "免费可打印转换表。",
  },

  category: {
    converterTitle: "{name} 转换器",
    sceneTitle: "{name} 转换器",
  },

  notFound: {
    title: "404",
    subtitle: "页面未找到",
    description:
      "您查找的页面不存在。请尝试其他转换或返回首页。",
  },

  cookie: {
    text: '我们使用 Cookie 来记住您的偏好设置并分析网站流量。点击"接受"即表示您同意我们使用 Cookie。',
    learnMore: "了解更多关于我们的 Cookie 和隐私政策",
  },

  about: {
    title: "关于我们",
    metaTitle: "关于我们",
    metaDescription:
      "了解 ConvertLive — 一个快速、免费的单位转换工具。",
    heading: "关于 ConvertLive",
    p1: "ConvertLive 是一款专为日常使用打造的快速、免费的单位转换工具。我们专注于英制和公制单位之间的转换——这是烹饪、旅行、DIY 项目、健身追踪等方面最常见的转换需求。",
    p2: "与其他转换网站不同，我们保持简洁：没有侵入式弹窗，没有杂乱的界面，只有即时的结果。在任意一侧输入数值即可立即看到转换结果。",
    p3: "我们所有的转换公式均基于国际公认的标准。如果您发现任何问题，请通过我们的{contactLink}与我们联系。",
    contactLinkText: "联系页面",
  },

  contact: {
    title: "联系我们",
    metaTitle: "联系我们",
    metaDescription:
      "联系 ConvertLive 团队 — 建议、错误报告或转换请求。",
    heading: "联系我们",
    intro:
      "有建议、发现错误或想请求新的转换？我们很乐意听取您的意见。",
    responseTime: "我们通常在 1-2 个工作日内回复。",
    nameLabel: "姓名",
    emailLabel: "邮箱",
    messageLabel: "消息",
    namePlaceholder: "您的姓名",
    emailPlaceholder: "you@example.com",
    messagePlaceholder: "告诉我们您的想法…",
    send: "发送",
    sentTitle: "消息已发送！",
    sentBody:
      "您的邮件客户端应该会打开。如果没有，请直接发送邮件至 {email}。",
  },

  privacy: {
    title: "隐私政策",
    metaTitle: "隐私政策",
    metaDescription:
      "ConvertLive 的隐私政策 — 我们如何处理您的数据。",
    heading: "隐私政策",
    lastUpdated: "最后更新: {date}",
    s1Title: "1. 我们收集的信息",
    s1Body:
      "我们不直接收集个人信息。您为转换输入的数值会在您的浏览器中处理，不会存储在我们的服务器上。",
    s2Title: "2. Cookie",
    s2Body:
      "我们使用 Cookie 和浏览器存储来记住您的偏好设置，例如语言、主题和已保存的收藏。我们可能使用分析服务来了解访问者如何使用本网站。这些 Cookie 不包含个人信息。",
    s3Title: "3. 统计分析",
    s3Body:
      "我们可能使用网站分析服务来计算访问量并了解哪些页面最有用。数据以汇总形式收集，不会识别单个访问者。您可以在浏览器设置中控制或禁用 Cookie。",
    s4Title: "4. 我们不收集的数据",
    s4Body:
      "我们不要求用户账户。我们不在服务器上存储转换值、搜索查询或任何个人身份信息。",
    s5Title: "5. 联系我们",
    s5Body: "如果您对本政策有任何疑问，请{contactLink}。",
    contactLinkText: "联系我们",
  },

  terms: {
    title: "服务条款",
    metaTitle: "服务条款",
    metaDescription: "ConvertLive 的服务条款。",
    heading: "服务条款",
    lastUpdated: "最后更新: {date}",
    s1Title: "1. 条款接受",
    s1Body:
      "访问和使用 ConvertLive 即表示您接受并同意受这些服务条款的约束。如果您不同意，请勿使用本网站。",
    s2Title: "2. 服务描述",
    s2Body:
      "ConvertLive 提供免费的单位转换工具。所有转换仅供参考。虽然我们力求准确性，但不对任何特定用途的结果精度或适用性做出保证。",
    s3Title: "3. 免责声明",
    s3Body:
      '本网站按"原样"提供，不作任何明示或暗示的保证。我们不对因使用本网站而产生的任何损害承担责任，包括但不限于转换结果的错误。',
    s4Title: "4. 知识产权",
    s4Body:
      "ConvertLive 的内容、设计和代码受版权保护。您可以自由使用转换结果，但未经许可不得复制或重新分发本网站的内容。",
    s5Title: "5. 条款变更",
    s5Body:
      "我们保留随时修改这些条款的权利。更改将发布在此页面上并标注更新日期。更改后继续使用即表示接受。",
    s6Title: "6. 联系我们",
    s6Body: "有关这些条款的问题，请{contactLink}。",
    contactLinkText: "联系我们",
  },
  batch: {
    label: "批量转换 {from} 到 {to}",
    placeholder: "输入数值，每行一个或用逗号分隔...",
    converted: "已转换",
    invalid: "已跳过无效条目",
    tabLabel: "批量",
  },
  multi: {
    title: "所有{unit}转换",
    description: "查看 {value} {symbol} 如何转换为每个相关单位。",
    tabLabel: "多单位",
  },

  favoritesPage: {
    title: "我的收藏",
    metaTitle: "收藏",
    metaDescription: "您保存的单位换算，方便快速访问。",
    heading: "您保存的换算",
    description: "快速访问您收藏的换算。最多可保存 10 个。",
    emptyHeading: "暂无收藏",
    emptyDescription: "点击任何换算页面上的星形图标，即可将其保存到此处。",
  },

  footer: {
    aboutText:
      "为日常生活提供快速、免费的单位转换。无广告杂乱 — 只有干净、即时的结果。使用 Next.js 构建。",
    copyright:
      "© {year} ConvertLive。所有转换仅供参考。",
    popularFeetToMeters: "英尺转米",
    popularInchesToCm: "英寸转厘米",
    popularPoundsToKg: "磅转千克",
    popularFtoC: "°F 转 °C",
    popularCupsToMl: "杯转毫升",
  },
  articles: {
    articlesTitle: "换算指南与文章",
    articlesDescription:
      "免费指南，帮助您理解单位换算——公制与英制、烹饪计量、旅行换算等。",
    relatedArticles: "相关文章",
    relatedTools: "相关换算工具",
  },
} as const;

export default dict;
