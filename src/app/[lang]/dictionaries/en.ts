const dict = {
  common: {
    home: "Home",
    loading: "Loading...",
    copy: "Copy",
    copied: "Copied",
    print: "Print this page",
    backToConverter: "← Back to converter",
    backToHome: "Back to Home",
    decimals: "Decimals:",
    quick: "Quick:",
    swapDirection: "Swap direction",
    enterValue: "Enter {unit}",
    decline: "Decline",
    accept: "Accept",
    siteName: "ConvertLive",
    search: "Search",
    searchPlaceholder: "Search conversions...",
    noResults: "No results found.",
    share: "Share",
    shareTitle: "Unit Converter",
    linkCopied: "Link copied",
    skipToContent: "Skip to content",
    favorite: "Add to favorites",
    unfavorite: "Remove from favorites",
    favorites: "Favorites",
    favoritedToast: "Added to favorites",
    unfavoritedToast: "Removed from favorites",
    recentTitle: "Recent",
    copiedToast: "Copied to clipboard",
    favoritesLink: "Favorites",
    removeFavorite: "Remove from favorites",
  },

  nav: {
    categories: "Categories",
    popular: "Popular",
    site: "Site",
    aboutUs: "About Us",
    contact: "Contact",
    privacyPolicy: "Privacy Policy",
    termsOfService: "Terms of Service",
    openMenu: "Open navigation menu",
  },

  homePage: {
    tagline: "Imperial ↔ Metric, Instantly",
    description:
      "Free, fast unit converter for everyday use. Convert inches to cm, pounds to kg, Fahrenheit to Celsius, cups to ml, and more.",
    chooseScene: "Choose a Scene",
    popularConversions: "Popular Conversions",
    popularLinks: [
      { href: "/length/feet-to-meters", label: "Feet to Meters" },
      { href: "/length/inches-to-cm", label: "Inches to cm" },
      { href: "/length/cm-to-inches", label: "cm to Inches" },
      { href: "/length/meters-to-feet", label: "Meters to Feet" },
      { href: "/weight/pounds-to-kg", label: "Pounds to kg" },
      { href: "/weight/kg-to-pounds", label: "kg to Pounds" },
      { href: "/weight/ounces-to-grams", label: "Ounces to Grams" },
      { href: "/weight/stone-to-kg", label: "Stone to kg" },
      { href: "/temperature/fahrenheit-to-celsius", label: "°F to °C" },
      { href: "/temperature/celsius-to-fahrenheit", label: "°C to °F" },
      { href: "/volume/cups-to-ml", label: "Cups to ml" },
      { href: "/volume/us-gallons-to-litres", label: "Gallons (US) to Liters" },
      { href: "/volume/tablespoons-to-ml", label: "Tablespoons to ml" },
      { href: "/volume/fluid-ounces-to-ml", label: "fl oz to ml" },
    ],
  },

  converter: {
    title: "Convert {from} to {to}",
    metaTitle: "Convert {from} to {to}",
    metaDescription:
      "Quickly convert {fromLower} to {toLower}. {formula}. Free, instant, and accurate unit conversion.",
    aboutTitle: "About {from} to {to} Conversion",
    aboutPara1:
      "The {from} ({fromSymbol}) is a unit of measurement in the {fromSystemDesc}. The {to} ({toSymbol}) is a unit in the {toSystemDesc}. Converting between these two units is a common need in everyday life, whether you’re following a recipe, planning a trip, working on a DIY project, or tracking your fitness goals.",
    aboutPara2:
      "To convert from {fromLower} to {toLower}, use the formula:",
    aboutPara2b:
      "Simply enter a value in the converter above to get an instant, accurate result. Our conversion tool performs the calculation automatically, so you don’t need to memorize conversion factors or do mental math.",
    whyConvertTitle: "Why Convert Between {from} and {to}?",
    whyConvertBody:
      "Understanding both {fromLower} and {toLower} is useful in many real-world situations. Whether you’re reading a recipe that uses {fromSystem} units, comparing product specifications from different countries, or working on a project that requires precise measurements, our converter gives you fast, reliable results. Bookmark this page for quick access whenever you need to do a {fromLower} to {toLower} conversion.",
    quickReferenceTitle: "Quick Reference",
    quickReferenceBody:
      "Use the conversion table above for common values ranging from 1 to 100. You can also adjust the decimal places (0 to 6) using the dropdown selector and copy the result with one click. For a printer-friendly version, check out the {printableLink}.",
    printableChart: "printable {fromLower} to {toLower} chart",
    imperialSystemLong:
      "the imperial system, commonly used in the United States and United Kingdom",
    imperialSystemShort: "the imperial system",
    metricSystemShort: "the metric system",
    imperialLabel: "Imperial",
    metricLabel: "Metric",
    metricSystemLong:
      "the metric system, used worldwide as the standard system of measurement",
    relatedConverters: "Related Converters",
  },

  faq: {
    title: "Frequently Asked Questions",
    q1: "How do I convert {fromLower} to {toLower}?",
    a1: "{formula}. Multiply the {fromLower} value by the conversion factor to get the equivalent in {toLower}.",
    q2: "How many {toLower} are in 1 {fromLower}?",
    a2: "1 {fromLower} = {converted} {toLower} ({toSymbol}).",
    q3: "How many {fromLower} are in 1 {toLower}?",
    a3: "1 {toLower} = {converted} {fromLower} ({fromSymbol}).",
    q4: "Is {fromLower} an imperial or metric unit?",
    a4: "{from} ({fromSymbol}) is an {system} unit{extra}.",
    q5: "What is the symbol for {toLower}?",
    a5: 'The symbol for {toLower} is "{toSymbol}".',
  },

  table: {
    title: "{from} to {to} Quick Reference",
    colFrom: "{from} ({fromSymbol})",
    colTo: "{to} ({toSymbol})",
    showMore: "Show all 100 values",
    showLess: "Show fewer",
  },

  printable: {
    metaTitle: "{from} to {to} Conversion Table",
    metaDescription:
      "Printable conversion table for {from} to {to}. 1 to 100 quick reference chart.",
    heading: "{from} to {to} Conversion Table",
    subtitle: "{formula}. Quick reference for values 1 through 100.",
    footerText: "Free printable conversion chart.",
  },

  category: {
    converterTitle: "{name} Converter",
    sceneTitle: "{name} Converters",
  },

  notFound: {
    title: "404",
    subtitle: "Page Not Found",
    description:
      "The page you’re looking for doesn’t exist. Try a different conversion or head back home.",
  },

  cookie: {
    text: 'We use cookies to remember your preferences and analyze site traffic. By clicking "Accept," you consent to our use of cookies.',
    learnMore: "Learn more about our cookie and privacy policy",
  },

  about: {
    title: "About Us",
    metaTitle: "About Us",
    metaDescription:
      "Learn about ConvertLive — a fast, free unit conversion tool.",
    heading: "About ConvertLive",
    p1: "ConvertLive is a fast, free unit conversion tool built for everyday use. We focus on converting between imperial and metric units — the most common conversion needs for cooking, travel, DIY projects, fitness tracking, and more.",
    p2: "Unlike other converter sites, we keep things clean: no intrusive popups, no cluttered interfaces, just instant results. Enter a value on either side and see the conversion immediately.",
    p3: "All our conversion formulas are based on internationally recognized standards. If you spot any issues, please reach out via our {contactLink}.",
    contactLinkText: "contact page",
  },

  contact: {
    title: "Contact Us",
    metaTitle: "Contact Us",
    metaDescription:
      "Get in touch with the ConvertLive team — suggestions, bug reports, or conversion requests.",
    heading: "Contact Us",
    intro:
      "Have a suggestion, found a bug, or want to request a new conversion? We’d love to hear from you.",
    responseTime: "We typically respond within 1-2 business days.",
    nameLabel: "Name",
    emailLabel: "Email",
    messageLabel: "Message",
    namePlaceholder: "Your name",
    emailPlaceholder: "you@example.com",
    messagePlaceholder: "Tell us what’s on your mind…",
    send: "Send",
    sentTitle: "Message sent!",
    sentBody:
      "Your email client should open. If not, email us directly at {email}.",
  },

  privacy: {
    title: "Privacy Policy",
    metaTitle: "Privacy Policy",
    metaDescription:
      "Privacy Policy for ConvertLive — how we handle your data.",
    heading: "Privacy Policy",
    lastUpdated: "Last updated: {date}",
    s1Title: "1. Information We Collect",
    s1Body:
      "We do not collect personal information directly. Values you enter for conversion are processed in your browser and are not stored on our servers.",
    s2Title: "2. Cookies",
    s2Body:
      "We use cookies and browser storage to remember your preferences, such as your language, theme, and saved favorites. We may use an analytics service to understand how visitors use the site. These cookies do not contain personal information.",
    s3Title: "3. Analytics",
    s3Body:
      "We may use a website analytics service to count visits and understand which pages are most useful. Data is collected in aggregate and does not identify individual visitors. You can control or disable cookies in your browser settings.",
    s4Title: "4. Data We Do Not Collect",
    s4Body:
      "We do not require user accounts. We do not store conversion values, search queries, or any personally identifiable information on our servers.",
    s5Title: "5. Contact",
    s5Body: "If you have questions about this policy, please {contactLink}.",
    contactLinkText: "contact us",
  },

  terms: {
    title: "Terms of Service",
    metaTitle: "Terms of Service",
    metaDescription: "Terms of Service for ConvertLive.",
    heading: "Terms of Service",
    lastUpdated: "Last updated: {date}",
    s1Title: "1. Acceptance of Terms",
    s1Body:
      "By accessing and using ConvertLive, you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use the site.",
    s2Title: "2. Description of Service",
    s2Body:
      "ConvertLive provides free unit conversion tools. All conversions are provided for reference purposes only. While we strive for accuracy, we make no guarantees about the precision or suitability of results for any particular purpose.",
    s3Title: "3. Disclaimer",
    s3Body:
      'The site is provided "as is" without warranties of any kind, express or implied. We are not liable for any damages arising from the use of this site, including but not limited to errors in conversion results.',
    s4Title: "4. Intellectual Property",
    s4Body:
      "The content, design, and code of ConvertLive are protected by copyright. You may use the conversion results freely, but you may not reproduce or redistribute the site’s content without permission.",
    s5Title: "5. Changes to Terms",
    s5Body:
      "We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated date. Continued use after changes constitutes acceptance.",
    s6Title: "6. Contact",
    s6Body: "For questions about these terms, please {contactLink}.",
    contactLinkText: "contact us",
  },

  batch: {
    label: "Batch convert {from} to {to}",
    placeholder: "Enter values, one per line or separated by commas...",
    converted: "converted",
    invalid: "Skipped invalid entries",
    tabLabel: "Batch",
  },

  multi: {
    title: "All {unit} Conversions",
    description: "See how {value} {symbol} converts to every related unit.",
    tabLabel: "Multi",
  },

  favoritesPage: {
    title: "Your Favorites",
    metaTitle: "Favorites",
    metaDescription: "Your saved unit conversions for quick access.",
    heading: "Your Saved Conversions",
    description: "Quickly access your favorite conversions. You can save up to 10.",
    emptyHeading: "No favorites yet",
    emptyDescription: "Tap the star icon on any conversion page to save it here for quick access.",
  },

  footer: {
    aboutText:
      "Fast, free unit conversion for everyday life. No ads clutter — just clean, instant results. Built with Next.js.",
    copyright:
      "© {year} ConvertLive. All conversions are provided for reference purposes.",
    popularFeetToMeters: "Feet to Meters",
    popularInchesToCm: "Inches to cm",
    popularPoundsToKg: "Pounds to kg",
    popularFtoC: "°F to °C",
    popularCupsToMl: "Cups to ml",
  },

  articles: {
    articlesTitle: "Conversion Guides & Articles",
    articlesDescription:
      "Free guides to help you understand unit conversions — metric vs imperial, cooking measurements, travel conversions, and more.",
    relatedArticles: "Related Articles",
    relatedTools: "Related Converters",
  },
} as const;

export default dict;
