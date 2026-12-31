const dict = {
  common: {
    home: "Home",
    loading: "Caricamento...",
    copy: "Copia",
    copied: "Copiato",
    print: "Stampa questa pagina",
    backToConverter: "← Torna al convertitore",
    backToHome: "Torna alla Home",
    decimals: "Decimali:",
    quick: "Rapido:",
    swapDirection: "Inverti direzione",
    enterValue: "Inserisci {unit}",
    decline: "Rifiuta",
    accept: "Accetta",
    siteName: "ConvertLive",
    search: "Cerca",
    searchPlaceholder: "Cerca conversioni...",
    noResults: "Nessun risultato trovato.",
    share: "Condividi",
    shareTitle: "Convertitore",
    linkCopied: "Link copiato",
    skipToContent: "Vai al contenuto",
    favorite: "Aggiungi ai preferiti",
    unfavorite: "Rimuovi dai preferiti",
    favorites: "Preferiti",
    favoritedToast: "Aggiunto ai preferiti",
    unfavoritedToast: "Rimosso dai preferiti",
    recentTitle: "Recenti",
    copiedToast: "Copiato negli appunti",
    favoritesLink: "Preferiti",
    removeFavorite: "Rimuovi dai preferiti",
  },

  nav: {
    categories: "Categorie",
    popular: "Popolari",
    site: "Sito",
    aboutUs: "Chi Siamo",
    contact: "Contatti",
    privacyPolicy: "Informativa sulla Privacy",
    termsOfService: "Termini di Servizio",
    openMenu: "Apri menu di navigazione",
  },

  homePage: {
    tagline: "Imperiale ↔ Metrico, Immediato",
    description:
      "Convertitore di unità gratuito e veloce per l'uso quotidiano. Converti pollici in cm, libbre in kg, Fahrenheit in Celsius, tazze in ml e molto altro.",
    chooseScene: "Scegli una Categoria",
    popularConversions: "Conversioni Popolari",
    popularLinks: [
      { href: "/length/feet-to-meters", label: "Piedi in Metri" },
      { href: "/length/inches-to-cm", label: "Pollici in cm" },
      { href: "/length/cm-to-inches", label: "cm in Pollici" },
      { href: "/length/meters-to-feet", label: "Metri in Piedi" },
      { href: "/weight/pounds-to-kg", label: "Libbre in kg" },
      { href: "/weight/kg-to-pounds", label: "kg in Libbre" },
      { href: "/weight/ounces-to-grams", label: "Once in Grammi" },
      { href: "/weight/stone-to-kg", label: "Stone in kg" },
      { href: "/temperature/fahrenheit-to-celsius", label: "°F in °C" },
      { href: "/temperature/celsius-to-fahrenheit", label: "°C in °F" },
      { href: "/volume/cups-to-ml", label: "Tazze in ml" },
      { href: "/volume/us-gallons-to-litres", label: "Galloni (US) in Litri" },
      { href: "/volume/tablespoons-to-ml", label: "Cucchiai in ml" },
      { href: "/volume/fluid-ounces-to-ml", label: "fl oz in ml" },
    ],
  },

  converter: {
    title: "Converti {from} in {to}",
    metaTitle: "Converti {from} in {to}",
    metaDescription:
      "Converti rapidamente {fromLower} in {toLower}. {formula}. Conversione gratuita, immediata e precisa.",
    aboutTitle: "Informazioni sulla Conversione da {from} a {to}",
    aboutPara1:
      "Il {from} ({fromSymbol}) è un'unità di misura nel {fromSystemDesc}. Il {to} ({toSymbol}) è un'unità nel {toSystemDesc}. La conversione tra queste due unità è un'esigenza comune nella vita quotidiana, che tu stia seguendo una ricetta, pianificando un viaggio, lavorando a un progetto fai-da-te o monitorando i tuoi obiettivi di fitness.",
    aboutPara2:
      "Per convertire da {fromLower} a {toLower}, usa la formula:",
    aboutPara2b:
      "Inserisci semplicemente un valore nel convertitore qui sopra per ottenere un risultato immediato e preciso. Il nostro strumento di conversione esegue il calcolo automaticamente, così non devi memorizzare i fattori di conversione o fare calcoli mentali.",
    whyConvertTitle: "Perché Convertire tra {from} e {to}?",
    whyConvertBody:
      "Comprendere sia {fromLower} che {toLower} è utile in molte situazioni reali. Che tu stia leggendo una ricetta che usa unità {fromSystem}, confrontando specifiche di prodotti di diversi paesi o lavorando a un progetto che richiede misurazioni precise, il nostro convertitore ti offre risultati rapidi e affidabili. Aggiungi questa pagina ai preferiti per un accesso rapido ogni volta che devi fare una conversione da {fromLower} a {toLower}.",
    quickReferenceTitle: "Riferimento Rapido",
    quickReferenceBody:
      "Usa la tabella di conversione qui sopra per i valori comuni da 1 a 100. Puoi anche regolare i decimali (da 0 a 6) usando il selettore a discesa e copiare il risultato con un clic. Per una versione stampabile, consulta il {printableLink}.",
    printableChart: "tabella stampabile da {fromLower} a {toLower}",
    imperialSystemLong:
      "il sistema imperiale, comunemente usato negli Stati Uniti e nel Regno Unito",
    imperialSystemShort: "il sistema imperiale",
    metricSystemShort: "il sistema metrico",
    imperialLabel: "Imperiale",
    metricLabel: "Metrico",
    metricSystemLong:
      "il sistema metrico, usato in tutto il mondo come sistema di misura standard",
    relatedConverters: "Convertitori Correlati",
  },

  faq: {
    title: "Domande Frequenti",
    q1: "Come posso convertire {fromLower} in {toLower}?",
    a1: "{formula}. Moltiplica il valore in {fromLower} per il fattore di conversione per ottenere l'equivalente in {toLower}.",
    q2: "Quanti {toLower} ci sono in 1 {fromLower}?",
    a2: "1 {fromLower} = {converted} {toLower} ({toSymbol}).",
    q3: "Quanti {fromLower} ci sono in 1 {toLower}?",
    a3: "1 {toLower} = {converted} {fromLower} ({fromSymbol}).",
    q4: "{fromLower} è un'unità imperiale o metrica?",
    a4: "{from} ({fromSymbol}) è un'unità {system}{extra}.",
    q5: "Qual è il simbolo di {toLower}?",
    a5: 'Il simbolo di {toLower} è "{toSymbol}".',
  },

  table: {
    title: "Riferimento Rapido da {from} a {to}",
    colFrom: "{from} ({fromSymbol})",
    colTo: "{to} ({toSymbol})",
    showMore: "Mostra tutti i 100 valori",
    showLess: "Mostra meno",
  },

  printable: {
    metaTitle: "Tabella di Conversione da {from} a {to}",
    metaDescription:
      "Tabella di conversione stampabile da {from} a {to}. Grafico di riferimento rapido da 1 a 100.",
    heading: "Tabella di Conversione da {from} a {to}",
    subtitle: "{formula}. Riferimento rapido per valori da 1 a 100.",
    footerText: "Tabella di conversione stampabile gratuita.",
  },

  category: {
    converterTitle: "Convertitore di {name}",
    sceneTitle: "Convertitori di {name}",
  },

  notFound: {
    title: "404",
    subtitle: "Pagina Non Trovata",
    description:
      "La pagina che stai cercando non esiste. Prova una conversione diversa o torna alla home.",
  },

  cookie: {
    text: 'Utilizziamo i cookie per ricordare le tue preferenze e analizzare il traffico del sito. Cliccando su "Accetta", acconsenti all\'uso dei cookie.',
    learnMore: "Scopri di più sulla nostra politica sui cookie e sulla privacy",
  },

  about: {
    title: "Chi Siamo",
    metaTitle: "Chi Siamo",
    metaDescription:
      "Scopri ConvertLive — uno strumento di conversione di unità veloce e gratuito.",
    heading: "Informazioni su ConvertLive",
    p1: "ConvertLive è uno strumento di conversione di unità veloce e gratuito, creato per l'uso quotidiano. Ci concentriamo sulla conversione tra unità imperiali e metriche — le esigenze di conversione più comuni per cucina, viaggi, progetti fai-da-te, monitoraggio del fitness e molto altro.",
    p2: "A differenza di altri siti di conversione, manteniamo tutto pulito: niente popup intrusivi, niente interfacce disordinate, solo risultati immediati. Inserisci un valore su entrambi i lati e vedi subito la conversione.",
    p3: "Tutte le nostre formule di conversione si basano su standard riconosciuti a livello internazionale. Se noti problemi, contattaci tramite la nostra {contactLink}.",
    contactLinkText: "pagina dei contatti",
  },

  contact: {
    title: "Contatti",
    metaTitle: "Contatti",
    metaDescription:
      "Contatta il team di ConvertLive — suggerimenti, segnalazioni di bug o richieste di conversione.",
    heading: "Contatti",
    intro:
      "Hai un suggerimento, hai trovato un bug o vuoi richiedere una nuova conversione? Ci piacerebbe sentirti.",
    responseTime: "In genere rispondiamo entro 1-2 giorni lavorativi.",
    nameLabel: "Nome",
    emailLabel: "Email",
    messageLabel: "Messaggio",
    namePlaceholder: "Il tuo nome",
    emailPlaceholder: "tu@esempio.com",
    messagePlaceholder: "Dicci cosa hai in mente…",
    send: "Invia",
    sentTitle: "Messaggio inviato!",
    sentBody:
      "Il tuo client di posta dovrebbe aprirsi. In caso contrario, inviaci un'email direttamente a {email}.",
  },

  privacy: {
    title: "Informativa sulla Privacy",
    metaTitle: "Informativa sulla Privacy",
    metaDescription:
      "Informativa sulla Privacy di ConvertLive — come gestiamo i tuoi dati.",
    heading: "Informativa sulla Privacy",
    lastUpdated: "Ultimo aggiornamento: {date}",
    s1Title: "1. Informazioni che Raccogliamo",
    s1Body:
      "Non raccogliamo direttamente informazioni personali. I valori che inserisci per una conversione vengono elaborati nel tuo browser e non vengono memorizzati sui nostri server.",
    s2Title: "2. Cookie",
    s2Body:
      "Utilizziamo cookie e archiviazione del browser per ricordare le tue preferenze, come lingua, tema e preferiti salvati. Possiamo utilizzare un servizio di analisi per capire come i visitatori usano il sito. Questi cookie non contengono informazioni personali.",
    s3Title: "3. Analisi",
    s3Body:
      "Possiamo utilizzare un servizio di analisi web per contare le visite e capire quali pagine sono più utili. I dati sono raccolti in forma aggregata e non identificano i singoli visitatori. Puoi controllare o disattivare i cookie nelle impostazioni del tuo browser.",
    s4Title: "4. Dati che Non Raccogliamo",
    s4Body:
      "Non richiediamo account utente. Non memorizziamo valori di conversione, query di ricerca o qualsiasi informazione personalmente identificabile sui nostri server.",
    s5Title: "5. Contatti",
    s5Body: "Se hai domande su questa politica, {contactLink}.",
    contactLinkText: "contattaci",
  },

  terms: {
    title: "Termini di Servizio",
    metaTitle: "Termini di Servizio",
    metaDescription: "Termini di Servizio di ConvertLive.",
    heading: "Termini di Servizio",
    lastUpdated: "Ultimo aggiornamento: {date}",
    s1Title: "1. Accettazione dei Termini",
    s1Body:
      "Accedendo e utilizzando ConvertLive, accetti di essere vincolato da questi Termini di Servizio. Se non sei d'accordo, ti preghiamo di non utilizzare il sito.",
    s2Title: "2. Descrizione del Servizio",
    s2Body:
      "ConvertLive fornisce strumenti gratuiti di conversione di unità. Tutte le conversioni sono fornite solo a scopo di riferimento. Sebbene ci impegniamo per la precisione, non garantiamo l'esattezza o l'idoneità dei risultati per uno scopo particolare.",
    s3Title: "3. Esclusione di Responsabilità",
    s3Body:
      'Il sito è fornito "così com\'è" senza garanzie di alcun tipo, espresse o implicite. Non siamo responsabili per eventuali danni derivanti dall\'uso di questo sito, inclusi, a titolo esemplificativo, errori nei risultati di conversione.',
    s4Title: "4. Proprietà Intellettuale",
    s4Body:
      "Il contenuto, il design e il codice di ConvertLive sono protetti da copyright. Puoi utilizzare liberamente i risultati delle conversioni, ma non puoi riprodurre o ridistribuire il contenuto del sito senza autorizzazione.",
    s5Title: "5. Modifiche ai Termini",
    s5Body:
      "Ci riserviamo il diritto di modificare questi termini in qualsiasi momento. Le modifiche saranno pubblicate su questa pagina con una data aggiornata. L'uso continuato dopo le modifiche costituisce accettazione.",
    s6Title: "6. Contatti",
    s6Body: "Per domande su questi termini, {contactLink}.",
    contactLinkText: "contattaci",
  },
  batch: {
    label: "Conversione batch {from} in {to}",
    placeholder: "Inserisci valori, uno per riga o separati da virgole...",
    converted: "convertiti",
    invalid: "Voci non valide saltate",
    tabLabel: "Batch",
  },
  multi: {
    title: "Tutte le conversioni di {unit}",
    description: "Guarda come {value} {symbol} si converte in ogni unità correlata.",
    tabLabel: "Multi",
  },

  favoritesPage: {
    title: "I Tuoi Preferiti",
    metaTitle: "Preferiti",
    metaDescription: "Le tue conversioni salvate per un accesso rapido.",
    heading: "Le Tue Conversioni Salvate",
    description: "Accedi rapidamente alle tue conversioni preferite. Puoi salvarne fino a 10.",
    emptyHeading: "Nessun preferito ancora",
    emptyDescription: "Tocca l'icona a stella su qualsiasi pagina di conversione per salvarla qui.",
  },

  footer: {
    aboutText:
      "Conversione di unità veloce e gratuita per la vita quotidiana. Nessuna pubblicità invadente — solo risultati puliti e immediati. Realizzato con Next.js.",
    copyright:
      "© {year} ConvertLive. Tutte le conversioni sono fornite a scopo di riferimento.",
    popularFeetToMeters: "Piedi in Metri",
    popularInchesToCm: "Pollici in cm",
    popularPoundsToKg: "Libbre in kg",
    popularFtoC: "°F in °C",
    popularCupsToMl: "Tazze in ml",
  },
  articles: {
    articlesTitle: "Guide e articoli sulla conversione",
    articlesDescription:
      "Guide gratuite per comprendere le conversioni di unità — sistema metrico e imperiale, misure di cucina, conversioni di viaggio e altro.",
    relatedArticles: "Articoli correlati",
    relatedTools: "Convertitori correlati",
  },
} as const;

export default dict;
