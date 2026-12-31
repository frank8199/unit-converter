const dict = {
  common: {
    home: "Accueil",
    loading: "Chargement...",
    copy: "Copier",
    copied: "Copié",
    print: "Imprimer cette page",
    backToConverter: "← Retour au convertisseur",
    backToHome: "Retour à l'accueil",
    decimals: "Décimales :",
    quick: "Rapide :",
    swapDirection: "Échanger la direction",
    enterValue: "Entrer {unit}",
    decline: "Refuser",
    accept: "Accepter",
    siteName: "ConvertLive",
    search: "Rechercher",
    searchPlaceholder: "Rechercher des conversions...",
    noResults: "Aucun résultat trouvé.",
    share: "Partager",
    shareTitle: "Convertisseur",
    linkCopied: "Lien copié",
    skipToContent: "Aller au contenu",
    favorite: "Ajouter aux favoris",
    unfavorite: "Retirer des favoris",
    favorites: "Favoris",
    favoritedToast: "Ajouté aux favoris",
    unfavoritedToast: "Retiré des favoris",
    recentTitle: "Récent",
    copiedToast: "Copié dans le presse-papier",
    favoritesLink: "Favoris",
    removeFavorite: "Retirer des favoris",
  },

  nav: {
    categories: "Catégories",
    popular: "Populaire",
    site: "Site",
    aboutUs: "À propos",
    contact: "Contact",
    privacyPolicy: "Politique de confidentialité",
    termsOfService: "Conditions d'utilisation",
    openMenu: "Ouvrir le menu de navigation",
  },

  homePage: {
    tagline: "Impérial ↔ Métrique, Instantanément",
    description:
      "Convertisseur d'unités gratuit et rapide pour un usage quotidien. Convertissez pouces en cm, livres en kg, Fahrenheit en Celsius, tasses en ml, et plus encore.",
    chooseScene: "Choisissez une scène",
    popularConversions: "Conversions populaires",
    popularLinks: [
      { href: "/length/feet-to-meters", label: "Pieds en mètres" },
      { href: "/length/inches-to-cm", label: "Pouces en cm" },
      { href: "/length/cm-to-inches", label: "cm en pouces" },
      { href: "/length/meters-to-feet", label: "Mètres en pieds" },
      { href: "/weight/pounds-to-kg", label: "Livres en kg" },
      { href: "/weight/kg-to-pounds", label: "kg en livres" },
      { href: "/weight/ounces-to-grams", label: "Onces en grammes" },
      { href: "/weight/stone-to-kg", label: "Stone en kg" },
      { href: "/temperature/fahrenheit-to-celsius", label: "°F en °C" },
      { href: "/temperature/celsius-to-fahrenheit", label: "°C en °F" },
      { href: "/volume/cups-to-ml", label: "Tasses en ml" },
      { href: "/volume/us-gallons-to-litres", label: "Gallons (US) en litres" },
      { href: "/volume/tablespoons-to-ml", label: "Cuillères à soupe en ml" },
      { href: "/volume/fluid-ounces-to-ml", label: "fl oz en ml" },
    ],
  },

  converter: {
    title: "Convertir {from} en {to}",
    metaTitle: "Convertir {from} en {to}",
    metaDescription:
      "Convertissez rapidement {fromLower} en {toLower}. {formula}. Conversion d'unités gratuite, instantanée et précise.",
    aboutTitle: "À propos de la conversion {from} en {to}",
    aboutPara1:
      "Le {from} ({fromSymbol}) est une unité de mesure dans {fromSystemDesc}. Le {to} ({toSymbol}) est une unité dans {toSystemDesc}. La conversion entre ces deux unités est un besoin courant dans la vie quotidienne, que vous suiviez une recette, planifiiez un voyage, travailliez sur un projet de bricolage ou suiviez vos objectifs de fitness.",
    aboutPara2:
      "Pour convertir des {fromLower} en {toLower}, utilisez la formule :",
    aboutPara2b:
      "Entrez simplement une valeur dans le convertisseur ci-dessus pour obtenir un résultat instantané et précis. Notre outil de conversion effectue le calcul automatiquement, vous n'avez donc pas besoin de mémoriser les facteurs de conversion ni de faire du calcul mental.",
    whyConvertTitle: "Pourquoi convertir entre {from} et {to} ?",
    whyConvertBody:
      "Comprendre à la fois les {fromLower} et les {toLower} est utile dans de nombreuses situations réelles. Que vous lisiez une recette qui utilise des unités {fromSystem}, compariez des spécifications de produits de différents pays, ou travailliez sur un projet nécessitant des mesures précises, notre convertisseur vous donne des résultats rapides et fiables. Ajoutez cette page à vos favoris pour un accès rapide chaque fois que vous avez besoin de faire une conversion de {fromLower} en {toLower}.",
    quickReferenceTitle: "Référence rapide",
    quickReferenceBody:
      "Utilisez le tableau de conversion ci-dessus pour les valeurs courantes allant de 1 à 100. Vous pouvez également ajuster les décimales (0 à 6) à l'aide du sélecteur déroulant et copier le résultat en un clic. Pour une version imprimable, consultez le {printableLink}.",
    printableChart: "tableau imprimable de {fromLower} en {toLower}",
    imperialSystemLong:
      "le système impérial, couramment utilisé aux États-Unis et au Royaume-Uni",
    imperialSystemShort: "le système impérial",
    metricSystemShort: "le système métrique",
    imperialLabel: "Impérial",
    metricLabel: "Métrique",
    metricSystemLong:
      "le système métrique, utilisé dans le monde entier comme système de mesure standard",
    relatedConverters: "Convertisseurs associés",
  },

  faq: {
    title: "Foire aux questions",
    q1: "Comment convertir des {fromLower} en {toLower} ?",
    a1: "{formula}. Multipliez la valeur en {fromLower} par le facteur de conversion pour obtenir l'équivalent en {toLower}.",
    q2: "Combien de {toLower} y a-t-il dans 1 {fromLower} ?",
    a2: "1 {fromLower} = {converted} {toLower} ({toSymbol}).",
    q3: "Combien de {fromLower} y a-t-il dans 1 {toLower} ?",
    a3: "1 {toLower} = {converted} {fromLower} ({fromSymbol}).",
    q4: "Le {fromLower} est-il une unité impériale ou métrique ?",
    a4: "Le {from} ({fromSymbol}) est une unité {system}{extra}.",
    q5: "Quel est le symbole pour {toLower} ?",
    a5: 'Le symbole pour {toLower} est "{toSymbol}".',
  },

  table: {
    title: "Référence rapide {from} en {to}",
    colFrom: "{from} ({fromSymbol})",
    colTo: "{to} ({toSymbol})",
    showMore: "Afficher les 100 valeurs",
    showLess: "Afficher moins",
  },

  printable: {
    metaTitle: "Tableau de conversion {from} en {to}",
    metaDescription:
      "Tableau de conversion imprimable pour {from} en {to}. Tableau de référence rapide de 1 à 100.",
    heading: "Tableau de conversion {from} en {to}",
    subtitle: "{formula}. Référence rapide pour les valeurs de 1 à 100.",
    footerText: "Tableau de conversion gratuit et imprimable.",
  },

  category: {
    converterTitle: "Convertisseur {name}",
    sceneTitle: "Convertisseurs {name}",
  },

  notFound: {
    title: "404",
    subtitle: "Page introuvable",
    description:
      "La page que vous recherchez n'existe pas. Essayez une autre conversion ou retournez à l'accueil.",
  },

  cookie: {
    text: 'Nous utilisons des cookies pour mémoriser vos préférences et analyser le trafic du site. En cliquant sur "Accepter", vous consentez à notre utilisation des cookies.',
    learnMore: "En savoir plus sur notre politique de cookies et de confidentialité",
  },

  about: {
    title: "À propos",
    metaTitle: "À propos",
    metaDescription:
      "Découvrez ConvertLive — un outil de conversion d'unités rapide et gratuit.",
    heading: "À propos de ConvertLive",
    p1: "ConvertLive est un outil de conversion d'unités rapide et gratuit conçu pour un usage quotidien. Nous nous concentrons sur la conversion entre les unités impériales et métriques — les besoins de conversion les plus courants pour la cuisine, les voyages, les projets de bricolage, le suivi de la condition physique, et plus encore.",
    p2: "Contrairement à d'autres sites de conversion, nous gardons les choses propres : pas de popups intrusives, pas d'interfaces encombrées, juste des résultats instantanés. Entrez une valeur d'un côté ou de l'autre et voyez la conversion immédiatement.",
    p3: "Toutes nos formules de conversion sont basées sur des normes internationalement reconnues. Si vous remarquez un problème, veuillez nous contacter via notre {contactLink}.",
    contactLinkText: "page de contact",
  },

  contact: {
    title: "Contactez-nous",
    metaTitle: "Contactez-nous",
    metaDescription:
      "Contactez l'équipe ConvertLive — suggestions, rapports de bugs ou demandes de conversion.",
    heading: "Contactez-nous",
    intro:
      "Vous avez une suggestion, trouvé un bug ou souhaitez demander une nouvelle conversion ? Nous aimerions avoir de vos nouvelles.",
    responseTime: "Nous répondons généralement dans un délai de 1 à 2 jours ouvrables.",
    nameLabel: "Nom",
    emailLabel: "Email",
    messageLabel: "Message",
    namePlaceholder: "Votre nom",
    emailPlaceholder: "vous@exemple.com",
    messagePlaceholder: "Dites-nous ce que vous avez en tête…",
    send: "Envoyer",
    sentTitle: "Message envoyé !",
    sentBody:
      "Votre client de messagerie devrait s'ouvrir. Sinon, écrivez-nous directement à {email}.",
  },

  privacy: {
    title: "Politique de confidentialité",
    metaTitle: "Politique de confidentialité",
    metaDescription:
      "Politique de confidentialité de ConvertLive — comment nous traitons vos données.",
    heading: "Politique de confidentialité",
    lastUpdated: "Dernière mise à jour : {date}",
    s1Title: "1. Informations que nous collectons",
    s1Body:
      "Nous ne collectons pas d'informations personnelles directement. Les valeurs que vous saisissez pour une conversion sont traitées dans votre navigateur et ne sont pas stockées sur nos serveurs.",
    s2Title: "2. Cookies",
    s2Body:
      "Nous utilisons des cookies et le stockage du navigateur pour mémoriser vos préférences, telles que votre langue, votre thème et vos favoris. Nous pouvons utiliser un service d'analyse pour comprendre comment les visiteurs utilisent le site. Ces cookies ne contiennent pas d'informations personnelles.",
    s3Title: "3. Analytique",
    s3Body:
      "Nous pouvons utiliser un service d'analyse de site web pour compter les visites et comprendre quelles pages sont les plus utiles. Les données sont collectées de manière agrégée et n'identifient pas les visiteurs individuellement. Vous pouvez contrôler ou désactiver les cookies dans les paramètres de votre navigateur.",
    s4Title: "4. Données que nous ne collectons pas",
    s4Body:
      "Nous n'exigeons pas de comptes utilisateurs. Nous ne stockons pas les valeurs de conversion, les requêtes de recherche ou toute information personnellement identifiable sur nos serveurs.",
    s5Title: "5. Contact",
    s5Body: "Si vous avez des questions sur cette politique, veuillez {contactLink}.",
    contactLinkText: "nous contacter",
  },

  terms: {
    title: "Conditions d'utilisation",
    metaTitle: "Conditions d'utilisation",
    metaDescription: "Conditions d'utilisation de ConvertLive.",
    heading: "Conditions d'utilisation",
    lastUpdated: "Dernière mise à jour : {date}",
    s1Title: "1. Acceptation des conditions",
    s1Body:
      "En accédant et en utilisant ConvertLive, vous acceptez d'être lié par ces conditions d'utilisation. Si vous n'êtes pas d'accord, veuillez ne pas utiliser le site.",
    s2Title: "2. Description du service",
    s2Body:
      "ConvertLive fournit des outils de conversion d'unités gratuits. Toutes les conversions sont fournies à titre de référence uniquement. Bien que nous nous efforcions d'être précis, nous ne garantissons pas la précision ou l'adéquation des résultats à un usage particulier.",
    s3Title: "3. Avertissement",
    s3Body:
      'Le site est fourni "tel quel" sans garantie d\'aucune sorte, expresse ou implicite. Nous ne sommes pas responsables des dommages découlant de l\'utilisation de ce site, y compris mais sans s\'y limiter, les erreurs dans les résultats de conversion.',
    s4Title: "4. Propriété intellectuelle",
    s4Body:
      "Le contenu, la conception et le code de ConvertLive sont protégés par le droit d'auteur. Vous pouvez utiliser librement les résultats de conversion, mais vous ne pouvez pas reproduire ou redistribuer le contenu du site sans autorisation.",
    s5Title: "5. Modifications des conditions",
    s5Body:
      "Nous nous réservons le droit de modifier ces conditions à tout moment. Les modifications seront publiées sur cette page avec une date mise à jour. L'utilisation continue après les modifications constitue une acceptation.",
    s6Title: "6. Contact",
    s6Body: "Pour toute question concernant ces conditions, veuillez {contactLink}.",
    contactLinkText: "nous contacter",
  },
  batch: {
    label: "Convertir par lot {from} en {to}",
    placeholder: "Saisissez des valeurs, une par ligne ou séparées par des virgules...",
    converted: "converties",
    invalid: "Entrées non valides ignorées",
    tabLabel: "Par lot",
  },
  multi: {
    title: "Toutes les conversions de {unit}",
    description: "Voyez comment {value} {symbol} se convertit dans toutes les unités liées.",
    tabLabel: "Multiple",
  },

  favoritesPage: {
    title: "Vos Favoris",
    metaTitle: "Favoris",
    metaDescription: "Vos conversions sauvegardées pour un accès rapide.",
    heading: "Vos Conversions Sauvegardées",
    description: "Accédez rapidement à vos conversions favorites. Vous pouvez en sauvegarder jusqu'à 10.",
    emptyHeading: "Aucun favori pour le moment",
    emptyDescription: "Appuyez sur l'icône étoile sur n'importe quelle page de conversion pour la sauvegarder ici.",
  },

  footer: {
    aboutText:
      "Conversion d'unités rapide et gratuite pour la vie quotidienne. Pas de publicité envahissante — juste des résultats propres et instantanés. Construit avec Next.js.",
    copyright:
      "© {year} ConvertLive. Toutes les conversions sont fournies à titre de référence.",
    popularFeetToMeters: "Pieds en mètres",
    popularInchesToCm: "Pouces en cm",
    popularPoundsToKg: "Livres en kg",
    popularFtoC: "°F en °C",
    popularCupsToMl: "Tasses en ml",
  },
  articles: {
    articlesTitle: "Guides et articles de conversion",
    articlesDescription:
      "Des guides gratuits pour comprendre les conversions d'unités — système métrique contre impérial, mesures de cuisine, conversions de voyage et plus encore.",
    relatedArticles: "Articles connexes",
    relatedTools: "Convertisseurs connexes",
  },
} as const;

export default dict;
