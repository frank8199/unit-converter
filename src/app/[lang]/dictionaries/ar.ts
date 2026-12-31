const dict = {
  common: {
    home: "الرئيسية",
    loading: "جارٍ التحميل...",
    copy: "نسخ",
    copied: "تم النسخ",
    print: "طباعة هذه الصفحة",
    backToConverter: "← العودة إلى المحول",
    backToHome: "العودة إلى الرئيسية",
    decimals: "الكسور العشرية:",
    quick: "سريع:",
    swapDirection: "تبديل الاتجاه",
    enterValue: "أدخل {unit}",
    decline: "رفض",
    accept: "قبول",
    siteName: "ConvertLive",
    search: "بحث",
    searchPlaceholder: "البحث عن تحويلات...",
    noResults: "لم يتم العثور على نتائج.",
    share: "مشاركة",
    shareTitle: "محول الوحدات",
    linkCopied: "تم نسخ الرابط",
    skipToContent: "تخطي إلى المحتوى",
    favorite: "إضافة إلى المفضلة",
    unfavorite: "إزالة من المفضلة",
    favorites: "المفضلة",
    favoritedToast: "تمت الإضافة إلى المفضلة",
    unfavoritedToast: "تمت الإزالة من المفضلة",
    recentTitle: "الأخيرة",
    copiedToast: "تم النسخ إلى الحافظة",
    favoritesLink: "المفضلة",
    removeFavorite: "إزالة من المفضلة",
  },

  nav: {
    categories: "الفئات",
    popular: "شائع",
    site: "الموقع",
    aboutUs: "من نحن",
    contact: "اتصل بنا",
    privacyPolicy: "سياسة الخصوصية",
    termsOfService: "شروط الخدمة",
    openMenu: "فتح قائمة التنقل",
  },

  homePage: {
    tagline: "إمبراطوري ↔ متري، فوراً",
    description:
      "محول وحدات مجاني وسريع للاستخدام اليومي. حول البوصة إلى سم، والرطل إلى كجم، وفهرنهايت إلى مئوية، والأكواب إلى مل، والمزيد.",
    chooseScene: "اختر مشهداً",
    popularConversions: "التحويلات الشائعة",
    popularLinks: [
      { href: "/length/feet-to-meters", label: "قدم إلى متر" },
      { href: "/length/inches-to-cm", label: "بوصة إلى سم" },
      { href: "/length/cm-to-inches", label: "سم إلى بوصة" },
      { href: "/length/meters-to-feet", label: "متر إلى قدم" },
      { href: "/weight/pounds-to-kg", label: "رطل إلى كجم" },
      { href: "/weight/kg-to-pounds", label: "كجم إلى رطل" },
      { href: "/weight/ounces-to-grams", label: "أوقية إلى غرام" },
      { href: "/weight/stone-to-kg", label: "ستون إلى كجم" },
      { href: "/temperature/fahrenheit-to-celsius", label: "°F إلى °C" },
      { href: "/temperature/celsius-to-fahrenheit", label: "°C إلى °F" },
      { href: "/volume/cups-to-ml", label: "كوب إلى مل" },
      { href: "/volume/us-gallons-to-litres", label: "غالون (US) إلى لتر" },
      { href: "/volume/tablespoons-to-ml", label: "ملعقة طعام إلى مل" },
      { href: "/volume/fluid-ounces-to-ml", label: "أوقية سائلة إلى مل" },
    ],
  },

  converter: {
    title: "تحويل {from} إلى {to}",
    metaTitle: "تحويل {from} إلى {to}",
    metaDescription:
      "حول {fromLower} إلى {toLower} بسرعة. {formula}. تحويل وحدات مجاني وفوري ودقيق.",
    aboutTitle: "حول تحويل {from} إلى {to}",
    aboutPara1:
      "الـ{from} ({fromSymbol}) هي وحدة قياس في {fromSystemDesc}. الـ{to} ({toSymbol}) هي وحدة في {toSystemDesc}. التحويل بين هاتين الوحدتين هو حاجة شائعة في الحياة اليومية، سواء كنت تتبع وصفة، أو تخطط لرحلة، أو تعمل على مشروع يدوي، أو تتابع أهداف لياقتك البدنية.",
    aboutPara2:
      "للتحويل من {fromLower} إلى {toLower}، استخدم الصيغة:",
    aboutPara2b:
      "ما عليك سوى إدخال قيمة في المحول أعلاه للحصول على نتيجة فورية ودقيقة. تقوم أداة التحويل الخاصة بنا بإجراء الحساب تلقائياً، لذلك لا تحتاج إلى حفظ عوامل التحويل أو القيام بالحساب الذهني.",
    whyConvertTitle: "لماذا التحويل بين {from} و {to}؟",
    whyConvertBody:
      "فهم كل من {fromLower} و {toLower} مفيد في العديد من المواقف الواقعية. سواء كنت تقرأ وصفة تستخدم وحدات {fromSystem}، أو تقارن مواصفات المنتجات من بلدان مختلفة، أو تعمل على مشروع يتطلب قياسات دقيقة، فإن محولنا يمنحك نتائج سريعة وموثوقة. أضف هذه الصفحة إلى إشاراتك المرجعية للوصول السريع كلما احتجت إلى تحويل من {fromLower} إلى {toLower}.",
    quickReferenceTitle: "مرجع سريع",
    quickReferenceBody:
      "استخدم جدول التحويل أعلاه للقيم الشائعة التي تتراوح من 1 إلى 100. يمكنك أيضاً ضبط المنازل العشرية (0 إلى 6) باستخدام المحدد المنسدل ونسخ النتيجة بنقرة واحدة. للحصول على نسخة قابلة للطباعة، راجع {printableLink}.",
    printableChart: "جدول قابل للطباعة من {fromLower} إلى {toLower}",
    imperialSystemLong:
      "النظام الإمبراطوري، المستخدم بشكل شائع في الولايات المتحدة والمملكة المتحدة",
    imperialSystemShort: "النظام الإمبراطوري",
    metricSystemShort: "النظام المتري",
    imperialLabel: "إمبراطوري",
    metricLabel: "متري",
    metricSystemLong:
      "النظام المتري، المستخدم عالمياً كنظام قياس قياسي",
    relatedConverters: "محولات ذات صلة",
  },

  faq: {
    title: "الأسئلة الشائعة",
    q1: "كيف أحول من {fromLower} إلى {toLower}؟",
    a1: "{formula}. اضرب قيمة {fromLower} في عامل التحويل للحصول على المكافئ بـ{toLower}.",
    q2: "كم عدد {toLower} في 1 {fromLower}؟",
    a2: "1 {fromLower} = {converted} {toLower} ({toSymbol}).",
    q3: "كم عدد {fromLower} في 1 {toLower}؟",
    a3: "1 {toLower} = {converted} {fromLower} ({fromSymbol}).",
    q4: "هل {fromLower} وحدة إمبراطورية أم مترية؟",
    a4: "الـ{from} ({fromSymbol}) هي وحدة {system}{extra}.",
    q5: "ما هو رمز {toLower}؟",
    a5: 'رمز {toLower} هو "{toSymbol}".',
  },

  table: {
    title: "مرجع سريع من {from} إلى {to}",
    colFrom: "{from} ({fromSymbol})",
    colTo: "{to} ({toSymbol})",
    showMore: "عرض جميع القيم الـ100",
    showLess: "عرض عدد أقل",
  },

  printable: {
    metaTitle: "جدول تحويل {from} إلى {to}",
    metaDescription:
      "جدول تحويل قابل للطباعة من {from} إلى {to}. جدول مرجعي سريع من 1 إلى 100.",
    heading: "جدول تحويل {from} إلى {to}",
    subtitle: "{formula}. مرجع سريع للقيم من 1 إلى 100.",
    footerText: "جدول تحويل مجاني قابل للطباعة.",
  },

  category: {
    converterTitle: "محول {name}",
    sceneTitle: "محولات {name}",
  },

  notFound: {
    title: "404",
    subtitle: "الصفحة غير موجودة",
    description:
      "الصفحة التي تبحث عنها غير موجودة. جرب تحويلاً مختلفاً أو عد إلى الصفحة الرئيسية.",
  },

  cookie: {
    text: 'نستخدم ملفات تعريف الارتباط لتذكر تفضيلاتك وتحليل حركة مرور الموقع. بالنقر على "قبول"، فإنك توافق على استخدامنا لملفات تعريف الارتباط.',
    learnMore: "اعرف المزيد عن سياسة ملفات تعريف الارتباط والخصوصية",
  },

  about: {
    title: "من نحن",
    metaTitle: "من نحن",
    metaDescription:
      "تعرف على ConvertLive — أداة تحويل وحدات سريعة ومجانية.",
    heading: "حول ConvertLive",
    p1: "ConvertLive هي أداة تحويل وحدات سريعة ومجانية مصممة للاستخدام اليومي. نركز على التحويل بين الوحدات الإمبراطورية والمترية — احتياجات التحويل الأكثر شيوعاً للطهي والسفر ومشاريع الأعمال اليدوية وتتبع اللياقة البدنية والمزيد.",
    p2: "على عكس مواقع التحويل الأخرى، نحافظ على البساطة: لا نوافذ منبثقة مزعجة، ولا واجهات مزدحمة، فقط نتائج فورية. أدخل قيمة في أي جانب وشاهد التحويل فوراً.",
    p3: "تعتمد جميع صيغ التحويل لدينا على معايير معترف بها دولياً. إذا لاحظت أي مشاكل، يرجى التواصل معنا عبر {contactLink}.",
    contactLinkText: "صفحة الاتصال",
  },

  contact: {
    title: "اتصل بنا",
    metaTitle: "اتصل بنا",
    metaDescription:
      "تواصل مع فريق ConvertLive — اقتراحات، تقارير أخطاء، أو طلبات تحويل.",
    heading: "اتصل بنا",
    intro:
      "هل لديك اقتراح، أو وجدت خطأ، أو تريد طلب تحويل جديد؟ نود أن نسمع منك.",
    responseTime: "نرد عادةً خلال 1-2 يوم عمل.",
    nameLabel: "الاسم",
    emailLabel: "البريد الإلكتروني",
    messageLabel: "الرسالة",
    namePlaceholder: "اسمك",
    emailPlaceholder: "example@example.com",
    messagePlaceholder: "أخبرنا بما يدور في ذهنك…",
    send: "إرسال",
    sentTitle: "تم إرسال الرسالة!",
    sentBody:
      "يجب أن يفتح عميل البريد الإلكتروني الخاص بك. إذا لم يفتح، راسلنا مباشرة على {email}.",
  },

  privacy: {
    title: "سياسة الخصوصية",
    metaTitle: "سياسة الخصوصية",
    metaDescription:
      "سياسة خصوصية ConvertLive — كيف نتعامل مع بياناتك.",
    heading: "سياسة الخصوصية",
    lastUpdated: "آخر تحديث: {date}",
    s1Title: "1. المعلومات التي نجمعها",
    s1Body:
      "نحن لا نجمع معلومات شخصية مباشرة. القيم التي تدخلها للتحويل تتم معالجتها في متصفحك ولا يتم تخزينها على خوادمنا.",
    s2Title: "2. ملفات تعريف الارتباط",
    s2Body:
      "نستخدم ملفات تعريف الارتباط وتخزين المتصفح لتذكر تفضيلاتك، مثل لغتك وسمتك المفضلة والمفضلات المحفوظة. قد نستخدم خدمة تحليلات لفهم كيفية استخدام الزوار للموقع. لا تحتوي ملفات تعريف الارتباط هذه على معلومات شخصية.",
    s3Title: "3. التحليلات",
    s3Body:
      "قد نستخدم خدمة تحليلات الويب لحساب الزيارات وفهم الصفحات الأكثر فائدة. يتم جمع البيانات بشكل إجمالي ولا تحدد الزوار الأفراد. يمكنك التحكم في ملفات تعريف الارتباط أو تعطيلها من إعدادات المتصفح.",
    s4Title: "4. البيانات التي لا نجمعها",
    s4Body:
      "نحن لا نطلب حسابات مستخدمين. لا نخزن قيم التحويل أو استعلامات البحث أو أي معلومات تعريف شخصية على خوادمنا.",
    s5Title: "5. اتصل بنا",
    s5Body: "إذا كانت لديك أسئلة حول هذه السياسة، يرجى {contactLink}.",
    contactLinkText: "الاتصال بنا",
  },

  terms: {
    title: "شروط الخدمة",
    metaTitle: "شروط الخدمة",
    metaDescription: "شروط خدمة ConvertLive.",
    heading: "شروط الخدمة",
    lastUpdated: "آخر تحديث: {date}",
    s1Title: "1. قبول الشروط",
    s1Body:
      "بالوصول إلى ConvertLive واستخدامه، فإنك تقبل وتوافق على الالتزام بشروط الخدمة هذه. إذا كنت لا توافق، يرجى عدم استخدام الموقع.",
    s2Title: "2. وصف الخدمة",
    s2Body:
      "توفر ConvertLive أدوات تحويل وحدات مجانية. جميع التحويلات مقدمة لأغراض مرجعية فقط. بينما نسعى جاهدين لتحقيق الدقة، لا نقدم أي ضمانات حول دقة أو ملاءمة النتائج لأي غرض معين.",
    s3Title: "3. إخلاء المسؤولية",
    s3Body:
      'يتم توفير الموقع "كما هو" دون أي ضمانات من أي نوع، صريحة أو ضمنية. نحن لسنا مسؤولين عن أي أضرار تنشأ عن استخدام هذا الموقع، بما في ذلك على سبيل المثال لا الحصر الأخطاء في نتائج التحويل.',
    s4Title: "4. الملكية الفكرية",
    s4Body:
      "محتوى وتصميم ورمز ConvertLive محمي بموجب حقوق النشر. يمكنك استخدام نتائج التحويل بحرية، ولكن لا يجوز لك إعادة إنتاج أو إعادة توزيع محتوى الموقع دون إذن.",
    s5Title: "5. التغييرات على الشروط",
    s5Body:
      "نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم نشر التغييرات على هذه الصفحة بتاريخ محدث. يعتبر الاستمرار في الاستخدام بعد التغييرات قبولاً.",
    s6Title: "6. اتصل بنا",
    s6Body: "للأسئلة حول هذه الشروط، يرجى {contactLink}.",
    contactLinkText: "الاتصال بنا",
  },
  batch: {
    label: "تحويل بالدفعات {from} إلى {to}",
    placeholder: "أدخل القيم، واحدة في كل سطر أو مفصولة بفواصل...",
    converted: "تم التحويل",
    invalid: "تم تخطي الإدخالات غير الصالحة",
    tabLabel: "دفعات",
  },
  multi: {
    title: "جميع تحويلات {unit}",
    description: "شاهد كيف يتم تحويل {value} {symbol} إلى كل وحدة ذات صلة.",
    tabLabel: "متعدد",
  },

  favoritesPage: {
    title: "مفضلتك",
    metaTitle: "المفضلة",
    metaDescription: "التحويلات المحفوظة للوصول السريع.",
    heading: "تحويلاتك المحفوظة",
    description: "وصول سريع إلى تحويلاتك المفضلة. يمكنك حفظ حتى 10.",
    emptyHeading: "لا توجد مفضلة بعد",
    emptyDescription: "اضغط على أيقونة النجمة في أي صفحة تحويل لحفظها هنا.",
  },

  footer: {
    aboutText:
      "تحويل وحدات سريع ومجاني للحياة اليومية. بدون فوضى إعلانية — فقط نتائج نظيفة وفورية. مبني باستخدام Next.js.",
    copyright:
      "© {year} ConvertLive. جميع التحويلات مقدمة لأغراض مرجعية.",
    popularFeetToMeters: "قدم إلى متر",
    popularInchesToCm: "بوصة إلى سم",
    popularPoundsToKg: "رطل إلى كجم",
    popularFtoC: "°F إلى °C",
    popularCupsToMl: "كوب إلى مل",
  },
  articles: {
    articlesTitle: "أدلة ومقالات التحويل",
    articlesDescription:
      "أدلة مجانية لمساعدتك على فهم تحويلات الوحدات — النظام المتري مقابل الإمبراطوري، مقاييس الطهي، تحويلات السفر والمزيد.",
    relatedArticles: "مقالات ذات صلة",
    relatedTools: "محولات ذات صلة",
  },
} as const;

export default dict;
