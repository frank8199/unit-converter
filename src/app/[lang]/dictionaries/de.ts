const dict = {
  common: {
    home: "Startseite",
    loading: "Laden...",
    copy: "Kopieren",
    copied: "Kopiert",
    print: "Diese Seite drucken",
    backToConverter: "← Zurück zum Umrechner",
    backToHome: "Zurück zur Startseite",
    decimals: "Dezimalstellen:",
    quick: "Schnell:",
    swapDirection: "Richtung tauschen",
    enterValue: "{unit} eingeben",
    decline: "Ablehnen",
    accept: "Akzeptieren",
    siteName: "ConvertLive",
    search: "Suchen",
    searchPlaceholder: "Konvertierungen suchen...",
    noResults: "Keine Ergebnisse gefunden.",
    share: "Teilen",
    shareTitle: "Einheitenrechner",
    linkCopied: "Link kopiert",
    skipToContent: "Zum Inhalt springen",
    favorite: "Zu Favoriten hinzufügen",
    unfavorite: "Aus Favoriten entfernen",
    favorites: "Favoriten",
    favoritedToast: "Zu Favoriten hinzugefügt",
    unfavoritedToast: "Aus Favoriten entfernt",
    recentTitle: "Kürzlich",
    copiedToast: "In die Zwischenablage kopiert",
    favoritesLink: "Favoriten",
    removeFavorite: "Aus Favoriten entfernen",
  },

  nav: {
    categories: "Kategorien",
    popular: "Beliebt",
    site: "Seite",
    aboutUs: "Über uns",
    contact: "Kontakt",
    privacyPolicy: "Datenschutzerklärung",
    termsOfService: "Nutzungsbedingungen",
    openMenu: "Navigationsmenü öffnen",
  },

  homePage: {
    tagline: "Imperial ↔ Metrisch, sofort",
    description:
      "Kostenloser, schneller Einheitenumrechner für den Alltag. Konvertieren Sie Zoll in cm, Pfund in kg, Fahrenheit in Celsius, Tassen in ml und mehr.",
    chooseScene: "Szene wählen",
    popularConversions: "Beliebte Umrechnungen",
    popularLinks: [
      { href: "/length/feet-to-meters", label: "Fuß in Meter" },
      { href: "/length/inches-to-cm", label: "Zoll in cm" },
      { href: "/length/cm-to-inches", label: "cm in Zoll" },
      { href: "/length/meters-to-feet", label: "Meter in Fuß" },
      { href: "/weight/pounds-to-kg", label: "Pfund in kg" },
      { href: "/weight/kg-to-pounds", label: "kg in Pfund" },
      { href: "/weight/ounces-to-grams", label: "Unzen in Gramm" },
      { href: "/weight/stone-to-kg", label: "Stone in kg" },
      { href: "/temperature/fahrenheit-to-celsius", label: "°F in °C" },
      { href: "/temperature/celsius-to-fahrenheit", label: "°C in °F" },
      { href: "/volume/cups-to-ml", label: "Tassen in ml" },
      { href: "/volume/us-gallons-to-litres", label: "Gallonen (US) in Liter" },
      { href: "/volume/tablespoons-to-ml", label: "Esslöffel in ml" },
      { href: "/volume/fluid-ounces-to-ml", label: "fl oz in ml" },
    ],
  },

  converter: {
    title: "{from} in {to} umrechnen",
    metaTitle: "{from} in {to} umrechnen",
    metaDescription:
      "Konvertieren Sie schnell {fromLower} in {toLower}. {formula}. Kostenlose, sofortige und genaue Einheitenumrechnung.",
    aboutTitle: "Über die Umrechnung von {from} in {to}",
    aboutPara1:
      "Der {from} ({fromSymbol}) ist eine Maßeinheit im {fromSystemDesc}. Der {to} ({toSymbol}) ist eine Einheit im {toSystemDesc}. Die Umrechnung zwischen diesen beiden Einheiten ist ein häufiger Bedarf im Alltag, egal ob Sie ein Rezept befolgen, eine Reise planen, an einem Heimwerkerprojekt arbeiten oder Ihre Fitnessziele verfolgen.",
    aboutPara2:
      "Um von {fromLower} in {toLower} umzurechnen, verwenden Sie die Formel:",
    aboutPara2b:
      "Geben Sie einfach einen Wert in den obigen Umrechner ein, um ein sofortiges, genaues Ergebnis zu erhalten. Unser Umrechnungstool führt die Berechnung automatisch durch, sodass Sie sich keine Umrechnungsfaktoren merken oder Kopfrechnen müssen.",
    whyConvertTitle: "Warum zwischen {from} und {to} umrechnen?",
    whyConvertBody:
      "Das Verständnis von sowohl {fromLower} als auch {toLower} ist in vielen realen Situationen nützlich. Egal ob Sie ein Rezept lesen, das {fromSystem}-Einheiten verwendet, Produktspezifikationen aus verschiedenen Ländern vergleichen oder an einem Projekt arbeiten, das präzise Messungen erfordert — unser Umrechner liefert Ihnen schnelle, zuverlässige Ergebnisse. Speichern Sie diese Seite als Lesezeichen für schnellen Zugriff, wann immer Sie eine Umrechnung von {fromLower} in {toLower} benötigen.",
    quickReferenceTitle: "Schnellreferenz",
    quickReferenceBody:
      "Verwenden Sie die obige Umrechnungstabelle für gängige Werte von 1 bis 100. Sie können auch die Dezimalstellen (0 bis 6) über das Dropdown-Menü anpassen und das Ergebnis mit einem Klick kopieren. Für eine druckerfreundliche Version sehen Sie sich das {printableLink} an.",
    printableChart: "druckbare Tabelle von {fromLower} in {toLower}",
    imperialSystemLong:
      "das imperiale System, das in den Vereinigten Staaten und im Vereinigten Königreich gebräuchlich ist",
    imperialSystemShort: "das imperiale System",
    metricSystemShort: "das metrische System",
    imperialLabel: "Imperial",
    metricLabel: "Metrisch",
    metricSystemLong:
      "das metrische System, das weltweit als Standardmaßsystem verwendet wird",
    relatedConverters: "Ähnliche Umrechner",
  },

  faq: {
    title: "Häufig gestellte Fragen",
    q1: "Wie rechne ich {fromLower} in {toLower} um?",
    a1: "{formula}. Multiplizieren Sie den {fromLower}-Wert mit dem Umrechnungsfaktor, um das Äquivalent in {toLower} zu erhalten.",
    q2: "Wie viele {toLower} sind in 1 {fromLower}?",
    a2: "1 {fromLower} = {converted} {toLower} ({toSymbol}).",
    q3: "Wie viele {fromLower} sind in 1 {toLower}?",
    a3: "1 {toLower} = {converted} {fromLower} ({fromSymbol}).",
    q4: "Ist {fromLower} eine imperiale oder metrische Einheit?",
    a4: "{from} ({fromSymbol}) ist eine {system}-Einheit{extra}.",
    q5: "Was ist das Symbol für {toLower}?",
    a5: 'Das Symbol für {toLower} ist "{toSymbol}".',
  },

  table: {
    title: "{from} zu {to} Schnellreferenz",
    colFrom: "{from} ({fromSymbol})",
    colTo: "{to} ({toSymbol})",
    showMore: "Alle 100 Werte anzeigen",
    showLess: "Weniger anzeigen",
  },

  printable: {
    metaTitle: "{from} zu {to} Umrechnungstabelle",
    metaDescription:
      "Druckbare Umrechnungstabelle für {from} zu {to}. Schnellreferenz für Werte von 1 bis 100.",
    heading: "{from} zu {to} Umrechnungstabelle",
    subtitle: "{formula}. Schnellreferenz für Werte von 1 bis 100.",
    footerText: "Kostenlose druckbare Umrechnungstabelle.",
  },

  category: {
    converterTitle: "{name} Umrechner",
    sceneTitle: "{name} Umrechner",
  },

  notFound: {
    title: "404",
    subtitle: "Seite nicht gefunden",
    description:
      "Die gesuchte Seite existiert nicht. Versuchen Sie eine andere Umrechnung oder kehren Sie zur Startseite zurück.",
  },

  cookie: {
    text: 'Wir verwenden Cookies, um Ihre Präferenzen zu speichern und den Website-Verkehr zu analysieren. Durch Klicken auf "Akzeptieren" stimmen Sie unserer Verwendung von Cookies zu.',
    learnMore: "Erfahren Sie mehr über unsere Cookie- und Datenschutzrichtlinie",
  },

  about: {
    title: "Über uns",
    metaTitle: "Über uns",
    metaDescription:
      "Erfahren Sie mehr über ConvertLive — ein schnelles, kostenloses Einheitenumrechnungstool.",
    heading: "Über ConvertLive",
    p1: "ConvertLive ist ein schnelles, kostenloses Einheitenumrechnungstool für den täglichen Gebrauch. Wir konzentrieren uns auf die Umrechnung zwischen imperialen und metrischen Einheiten — die häufigsten Umrechnungsbedürfnisse für Kochen, Reisen, Heimwerkerprojekte, Fitness-Tracking und mehr.",
    p2: "Im Gegensatz zu anderen Umrechnungsseiten halten wir es sauber: keine aufdringlichen Pop-ups, keine überladenen Oberflächen, nur sofortige Ergebnisse. Geben Sie auf einer der beiden Seiten einen Wert ein und sehen Sie sofort die Umrechnung.",
    p3: "Alle unsere Umrechnungsformeln basieren auf international anerkannten Standards. Wenn Sie Probleme bemerken, kontaktieren Sie uns bitte über unsere {contactLink}.",
    contactLinkText: "Kontaktseite",
  },

  contact: {
    title: "Kontaktieren Sie uns",
    metaTitle: "Kontaktieren Sie uns",
    metaDescription:
      "Kontaktieren Sie das ConvertLive-Team — Vorschläge, Fehlerberichte oder Umrechnungswünsche.",
    heading: "Kontaktieren Sie uns",
    intro:
      "Haben Sie einen Vorschlag, einen Fehler gefunden oder möchten Sie eine neue Umrechnung anfordern? Wir würden uns freuen, von Ihnen zu hören.",
    responseTime: "Wir antworten in der Regel innerhalb von 1-2 Werktagen.",
    nameLabel: "Name",
    emailLabel: "E-Mail",
    messageLabel: "Nachricht",
    namePlaceholder: "Ihr Name",
    emailPlaceholder: "sie@beispiel.de",
    messagePlaceholder: "Sagen Sie uns, was Ihnen auf dem Herzen liegt…",
    send: "Senden",
    sentTitle: "Nachricht gesendet!",
    sentBody:
      "Ihr E-Mail-Client sollte sich öffnen. Wenn nicht, senden Sie uns direkt eine E-Mail an {email}.",
  },

  privacy: {
    title: "Datenschutzerklärung",
    metaTitle: "Datenschutzerklärung",
    metaDescription:
      "Datenschutzerklärung für ConvertLive — wie wir mit Ihren Daten umgehen.",
    heading: "Datenschutzerklärung",
    lastUpdated: "Zuletzt aktualisiert: {date}",
    s1Title: "1. Welche Informationen wir sammeln",
    s1Body:
      "Wir erfassen keine personenbezogenen Daten direkt. Werte, die Sie zur Umrechnung eingeben, werden in Ihrem Browser verarbeitet und nicht auf unseren Servern gespeichert.",
    s2Title: "2. Cookies",
    s2Body:
      "Wir verwenden Cookies und den Browserspeicher, um Ihre Präferenzen zu speichern, z. B. Sprache, Theme und gespeicherte Favoriten. Wir können einen Analysedienst nutzen, um zu verstehen, wie Besucher die Website verwenden. Diese Cookies enthalten keine personenbezogenen Daten.",
    s3Title: "3. Analyse",
    s3Body:
      "Wir können einen Web-Analysedienst nutzen, um Besuche zu zählen und zu verstehen, welche Seiten am nützlichsten sind. Die Daten werden aggregiert erhoben und identifizieren einzelne Besucher nicht. Sie können Cookies in den Einstellungen Ihres Browsers steuern oder deaktivieren.",
    s4Title: "4. Daten, die wir nicht sammeln",
    s4Body:
      "Wir benötigen keine Benutzerkonten. Wir speichern keine Umrechnungswerte, Suchanfragen oder personenbezogenen Daten auf unseren Servern.",
    s5Title: "5. Kontakt",
    s5Body: "Wenn Sie Fragen zu dieser Richtlinie haben, {contactLink} Sie uns bitte.",
    contactLinkText: "kontaktieren",
  },

  terms: {
    title: "Nutzungsbedingungen",
    metaTitle: "Nutzungsbedingungen",
    metaDescription: "Nutzungsbedingungen für ConvertLive.",
    heading: "Nutzungsbedingungen",
    lastUpdated: "Zuletzt aktualisiert: {date}",
    s1Title: "1. Annahme der Bedingungen",
    s1Body:
      "Durch den Zugriff auf und die Nutzung von ConvertLive erklären Sie sich mit diesen Nutzungsbedingungen einverstanden und stimmen zu, daran gebunden zu sein. Wenn Sie nicht einverstanden sind, nutzen Sie die Website bitte nicht.",
    s2Title: "2. Beschreibung des Dienstes",
    s2Body:
      "ConvertLive bietet kostenlose Einheitenumrechnungstools an. Alle Umrechnungen dienen nur zu Referenzzwecken. Obwohl wir uns um Genauigkeit bemühen, übernehmen wir keine Garantie für die Präzision oder Eignung der Ergebnisse für einen bestimmten Zweck.",
    s3Title: "3. Haftungsausschluss",
    s3Body:
      'Die Website wird "wie besehen" ohne jegliche ausdrückliche oder stillschweigende Gewährleistung bereitgestellt. Wir haften nicht für Schäden, die aus der Nutzung dieser Website entstehen, einschließlich, aber nicht beschränkt auf Fehler in Umrechnungsergebnissen.',
    s4Title: "4. Geistiges Eigentum",
    s4Body:
      "Der Inhalt, das Design und der Code von ConvertLive sind urheberrechtlich geschützt. Sie können die Umrechnungsergebnisse frei verwenden, dürfen jedoch den Inhalt der Website ohne Genehmigung nicht reproduzieren oder weiterverbreiten.",
    s5Title: "5. Änderungen der Bedingungen",
    s5Body:
      "Wir behalten uns das Recht vor, diese Bedingungen jederzeit zu ändern. Änderungen werden auf dieser Seite mit einem aktualisierten Datum veröffentlicht. Die fortgesetzte Nutzung nach Änderungen gilt als Annahme.",
    s6Title: "6. Kontakt",
    s6Body: "Bei Fragen zu diesen Bedingungen {contactLink} Sie uns bitte.",
    contactLinkText: "kontaktieren",
  },
  batch: {
    label: "Stapelumrechnung {from} in {to}",
    placeholder: "Werte eingeben, eine pro Zeile oder durch Kommas getrennt...",
    converted: "konvertiert",
    invalid: "Ungültige Eingaben übersprungen",
    tabLabel: "Stapel",
  },
  multi: {
    title: "Alle {unit}-Umrechnungen",
    description: "Sehen Sie, wie {value} {symbol} in alle verwandten Einheiten umgerechnet wird.",
    tabLabel: "Multi",
  },

  favoritesPage: {
    title: "Ihre Favoriten",
    metaTitle: "Favoriten",
    metaDescription: "Ihre gespeicherten Umrechnungen für schnellen Zugriff.",
    heading: "Ihre Gespeicherten Umrechnungen",
    description: "Schneller Zugriff auf Ihre bevorzugten Umrechnungen. Sie können bis zu 10 speichern.",
    emptyHeading: "Noch keine Favoriten",
    emptyDescription: "Tippen Sie auf das Stern-Symbol auf einer Umrechnungsseite, um sie hier zu speichern.",
  },

  footer: {
    aboutText:
      "Schnelle, kostenlose Einheitenumrechnung für den Alltag. Keine störende Werbung — nur saubere, sofortige Ergebnisse. Erstellt mit Next.js.",
    copyright:
      "© {year} ConvertLive. Alle Umrechnungen werden zu Referenzzwecken bereitgestellt.",
    popularFeetToMeters: "Fuß in Meter",
    popularInchesToCm: "Zoll in cm",
    popularPoundsToKg: "Pfund in kg",
    popularFtoC: "°F in °C",
    popularCupsToMl: "Tassen in ml",
  },
  articles: {
    articlesTitle: "Umrechnungs-Guides und Artikel",
    articlesDescription:
      "Kostenlose Anleitungen zum Verständnis von Einheitenumrechnungen — metrisch vs. imperial, Kochmaße, Reiseumrechnungen und mehr.",
    relatedArticles: "Verwandte Artikel",
    relatedTools: "Verwandte Umrechner",
  },
} as const;

export default dict;
