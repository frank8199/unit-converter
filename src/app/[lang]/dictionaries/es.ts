const dict = {
  common: {
    home: "Inicio",
    loading: "Cargando...",
    copy: "Copiar",
    copied: "Copiado",
    print: "Imprimir esta página",
    backToConverter: "← Volver al conversor",
    backToHome: "Volver al inicio",
    decimals: "Decimales:",
    quick: "Rápido:",
    swapDirection: "Intercambiar dirección",
    enterValue: "Ingresar {unit}",
    decline: "Rechazar",
    accept: "Aceptar",
    siteName: "ConvertLive",
    search: "Buscar",
    searchPlaceholder: "Buscar conversiones...",
    noResults: "No se encontraron resultados.",
    share: "Compartir",
    shareTitle: "Convertidor",
    linkCopied: "Enlace copiado",
    skipToContent: "Saltar al contenido",
    favorite: "Añadir a favoritos",
    unfavorite: "Quitar de favoritos",
    favorites: "Favoritos",
    favoritedToast: "Añadido a favoritos",
    unfavoritedToast: "Quitado de favoritos",
    recentTitle: "Reciente",
    copiedToast: "Copiado al portapapeles",
    favoritesLink: "Favoritos",
    removeFavorite: "Quitar de favoritos",
  },

  nav: {
    categories: "Categorías",
    popular: "Popular",
    site: "Sitio",
    aboutUs: "Sobre nosotros",
    contact: "Contacto",
    privacyPolicy: "Política de privacidad",
    termsOfService: "Términos de servicio",
    openMenu: "Abrir menú de navegación",
  },

  homePage: {
    tagline: "Imperial ↔ Métrico, al instante",
    description:
      "Conversor de unidades gratuito y rápido para uso diario. Convierta pulgadas a cm, libras a kg, Fahrenheit a Celsius, tazas a ml y más.",
    chooseScene: "Elegir una escena",
    popularConversions: "Conversiones populares",
    popularLinks: [
      { href: "/length/feet-to-meters", label: "Pies a metros" },
      { href: "/length/inches-to-cm", label: "Pulgadas a cm" },
      { href: "/length/cm-to-inches", label: "cm a pulgadas" },
      { href: "/length/meters-to-feet", label: "Metros a pies" },
      { href: "/weight/pounds-to-kg", label: "Libras a kg" },
      { href: "/weight/kg-to-pounds", label: "kg a libras" },
      { href: "/weight/ounces-to-grams", label: "Onzas a gramos" },
      { href: "/weight/stone-to-kg", label: "Stone a kg" },
      { href: "/temperature/fahrenheit-to-celsius", label: "°F a °C" },
      { href: "/temperature/celsius-to-fahrenheit", label: "°C a °F" },
      { href: "/volume/cups-to-ml", label: "Tazas a ml" },
      { href: "/volume/us-gallons-to-litres", label: "Galones (US) a litros" },
      { href: "/volume/tablespoons-to-ml", label: "Cucharadas a ml" },
      { href: "/volume/fluid-ounces-to-ml", label: "fl oz a ml" },
    ],
  },

  converter: {
    title: "Convertir {from} a {to}",
    metaTitle: "Convertir {from} a {to}",
    metaDescription:
      "Convierta rápidamente {fromLower} a {toLower}. {formula}. Conversión de unidades gratuita, instantánea y precisa.",
    aboutTitle: "Acerca de la conversión de {from} a {to}",
    aboutPara1:
      "El {from} ({fromSymbol}) es una unidad de medida en {fromSystemDesc}. El {to} ({toSymbol}) es una unidad en {toSystemDesc}. Convertir entre estas dos unidades es una necesidad común en la vida cotidiana, ya sea que esté siguiendo una receta, planificando un viaje, trabajando en un proyecto de bricolaje o siguiendo sus objetivos de fitness.",
    aboutPara2:
      "Para convertir de {fromLower} a {toLower}, use la fórmula:",
    aboutPara2b:
      "Simplemente ingrese un valor en el conversor de arriba para obtener un resultado instantáneo y preciso. Nuestra herramienta de conversión realiza el cálculo automáticamente, por lo que no necesita memorizar factores de conversión ni hacer cálculos mentales.",
    whyConvertTitle: "¿Por qué convertir entre {from} y {to}?",
    whyConvertBody:
      "Comprender tanto {fromLower} como {toLower} es útil en muchas situaciones del mundo real. Ya sea que esté leyendo una receta que usa unidades {fromSystem}, comparando especificaciones de productos de diferentes países o trabajando en un proyecto que requiere mediciones precisas, nuestro conversor le brinda resultados rápidos y confiables. Marque esta página para acceder rápidamente siempre que necesite hacer una conversión de {fromLower} a {toLower}.",
    quickReferenceTitle: "Referencia rápida",
    quickReferenceBody:
      "Use la tabla de conversión de arriba para valores comunes que van de 1 a 100. También puede ajustar los decimales (0 a 6) usando el selector desplegable y copiar el resultado con un clic. Para una versión imprimible, consulte el {printableLink}.",
    printableChart: "tabla imprimible de {fromLower} a {toLower}",
    imperialSystemLong:
      "el sistema imperial, comúnmente utilizado en Estados Unidos y Reino Unido",
    imperialSystemShort: "el sistema imperial",
    metricSystemShort: "el sistema métrico",
    imperialLabel: "Imperial",
    metricLabel: "Métrico",
    metricSystemLong:
      "el sistema métrico, utilizado mundialmente como el sistema de medida estándar",
    relatedConverters: "Conversores relacionados",
  },

  faq: {
    title: "Preguntas frecuentes",
    q1: "¿Cómo convierto {fromLower} a {toLower}?",
    a1: "{formula}. Multiplique el valor en {fromLower} por el factor de conversión para obtener el equivalente en {toLower}.",
    q2: "¿Cuántos {toLower} hay en 1 {fromLower}?",
    a2: "1 {fromLower} = {converted} {toLower} ({toSymbol}).",
    q3: "¿Cuántos {fromLower} hay en 1 {toLower}?",
    a3: "1 {toLower} = {converted} {fromLower} ({fromSymbol}).",
    q4: "¿Es {fromLower} una unidad imperial o métrica?",
    a4: "{from} ({fromSymbol}) es una unidad {system}{extra}.",
    q5: "¿Cuál es el símbolo de {toLower}?",
    a5: 'El símbolo de {toLower} es "{toSymbol}".',
  },

  table: {
    title: "Referencia rápida de {from} a {to}",
    colFrom: "{from} ({fromSymbol})",
    colTo: "{to} ({toSymbol})",
    showMore: "Mostrar los 100 valores",
    showLess: "Mostrar menos",
  },

  printable: {
    metaTitle: "Tabla de conversión de {from} a {to}",
    metaDescription:
      "Tabla de conversión imprimible para {from} a {to}. Tabla de referencia rápida de 1 a 100.",
    heading: "Tabla de conversión de {from} a {to}",
    subtitle: "{formula}. Referencia rápida para valores de 1 a 100.",
    footerText: "Tabla de conversión imprimible gratuita.",
  },

  category: {
    converterTitle: "Conversor de {name}",
    sceneTitle: "Conversores de {name}",
  },

  notFound: {
    title: "404",
    subtitle: "Página no encontrada",
    description:
      "La página que busca no existe. Pruebe una conversión diferente o vuelva al inicio.",
  },

  cookie: {
    text: 'Usamos cookies para recordar sus preferencias y analizar el tráfico del sitio. Al hacer clic en "Aceptar", acepta nuestro uso de cookies.',
    learnMore: "Más información sobre nuestra política de cookies y privacidad",
  },

  about: {
    title: "Sobre nosotros",
    metaTitle: "Sobre nosotros",
    metaDescription:
      "Conozca ConvertLive — una herramienta de conversión de unidades rápida y gratuita.",
    heading: "Acerca de ConvertLive",
    p1: "ConvertLive es una herramienta de conversión de unidades rápida y gratuita creada para el uso diario. Nos enfocamos en convertir entre unidades imperiales y métricas — las necesidades de conversión más comunes para cocinar, viajar, proyectos de bricolaje, seguimiento de fitness y más.",
    p2: "A diferencia de otros sitios de conversión, mantenemos las cosas limpias: sin ventanas emergentes intrusivas, sin interfaces desordenadas, solo resultados instantáneos. Ingrese un valor en cualquier lado y vea la conversión de inmediato.",
    p3: "Todas nuestras fórmulas de conversión se basan en estándares reconocidos internacionalmente. Si detecta algún problema, contáctenos a través de nuestra {contactLink}.",
    contactLinkText: "página de contacto",
  },

  contact: {
    title: "Contáctenos",
    metaTitle: "Contáctenos",
    metaDescription:
      "Póngase en contacto con el equipo de ConvertLive — sugerencias, informes de errores o solicitudes de conversión.",
    heading: "Contáctenos",
    intro:
      "¿Tiene una sugerencia, encontró un error o desea solicitar una nueva conversión? Nos encantaría saber de usted.",
    responseTime: "Generalmente respondemos dentro de 1-2 días hábiles.",
    nameLabel: "Nombre",
    emailLabel: "Correo electrónico",
    messageLabel: "Mensaje",
    namePlaceholder: "Su nombre",
    emailPlaceholder: "usted@ejemplo.com",
    messagePlaceholder: "Cuéntenos qué tiene en mente…",
    send: "Enviar",
    sentTitle: "¡Mensaje enviado!",
    sentBody:
      "Su cliente de correo debería abrirse. Si no, escríbanos directamente a {email}.",
  },

  privacy: {
    title: "Política de privacidad",
    metaTitle: "Política de privacidad",
    metaDescription:
      "Política de privacidad de ConvertLive — cómo manejamos sus datos.",
    heading: "Política de privacidad",
    lastUpdated: "Última actualización: {date}",
    s1Title: "1. Información que recopilamos",
    s1Body:
      "No recopilamos información personal directamente. Los valores que ingresa para una conversión se procesan en su navegador y no se almacenan en nuestros servidores.",
    s2Title: "2. Cookies",
    s2Body:
      "Usamos cookies y almacenamiento del navegador para recordar sus preferencias, como su idioma, tema y favoritos guardados. Podemos usar un servicio de análisis para comprender cómo los visitantes usan el sitio. Estas cookies no contienen información personal.",
    s3Title: "3. Análisis",
    s3Body:
      "Podemos usar un servicio de análisis de sitios web para contar visitas y comprender qué páginas son más útiles. Los datos se recopilan de forma agregada y no identifican a los visitantes individualmente. Puede controlar o deshabilitar las cookies en la configuración de su navegador.",
    s4Title: "4. Datos que no recopilamos",
    s4Body:
      "No requerimos cuentas de usuario. No almacenamos valores de conversión, consultas de búsqueda ni ninguna información de identificación personal en nuestros servidores.",
    s5Title: "5. Contacto",
    s5Body: "Si tiene preguntas sobre esta política, por favor {contactLink}.",
    contactLinkText: "contáctenos",
  },

  terms: {
    title: "Términos de servicio",
    metaTitle: "Términos de servicio",
    metaDescription: "Términos de servicio de ConvertLive.",
    heading: "Términos de servicio",
    lastUpdated: "Última actualización: {date}",
    s1Title: "1. Aceptación de los términos",
    s1Body:
      "Al acceder y utilizar ConvertLive, usted acepta y se compromete a cumplir estos Términos de servicio. Si no está de acuerdo, por favor no utilice el sitio.",
    s2Title: "2. Descripción del servicio",
    s2Body:
      "ConvertLive proporciona herramientas gratuitas de conversión de unidades. Todas las conversiones se proporcionan solo con fines de referencia. Si bien nos esforzamos por la precisión, no garantizamos la exactitud o idoneidad de los resultados para ningún propósito particular.",
    s3Title: "3. Descargo de responsabilidad",
    s3Body:
      'El sitio se proporciona "tal cual" sin garantías de ningún tipo, expresas o implícitas. No somos responsables de ningún daño que surja del uso de este sitio, incluidos, entre otros, errores en los resultados de conversión.',
    s4Title: "4. Propiedad intelectual",
    s4Body:
      "El contenido, diseño y código de ConvertLive están protegidos por derechos de autor. Puede usar los resultados de conversión libremente, pero no puede reproducir ni redistribuir el contenido del sitio sin permiso.",
    s5Title: "5. Cambios en los términos",
    s5Body:
      "Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios se publicarán en esta página con una fecha actualizada. El uso continuado después de los cambios constituye la aceptación.",
    s6Title: "6. Contacto",
    s6Body: "Para preguntas sobre estos términos, por favor {contactLink}.",
    contactLinkText: "contáctenos",
  },
  batch: {
    label: "Convertir por lote {from} a {to}",
    placeholder: "Ingrese valores, uno por línea o separados por comas...",
    converted: "convertidos",
    invalid: "Entradas no válidas omitidas",
    tabLabel: "Lote",
  },
  multi: {
    title: "Todas las conversiones de {unit}",
    description: "Vea cómo {value} {symbol} se convierte a todas las unidades relacionadas.",
    tabLabel: "Múltiple",
  },

  favoritesPage: {
    title: "Tus Favoritos",
    metaTitle: "Favoritos",
    metaDescription: "Tus conversiones guardadas para acceso rápido.",
    heading: "Tus Conversiones Guardadas",
    description: "Accede rápidamente a tus conversiones favoritas. Puedes guardar hasta 10.",
    emptyHeading: "Aún no hay favoritos",
    emptyDescription: "Toca el icono de estrella en cualquier página de conversión para guardarla aquí.",
  },

  footer: {
    aboutText:
      "Conversión de unidades rápida y gratuita para la vida cotidiana. Sin anuncios molestos — solo resultados limpios e instantáneos. Construido con Next.js.",
    copyright:
      "© {year} ConvertLive. Todas las conversiones se proporcionan solo con fines de referencia.",
    popularFeetToMeters: "Pies a metros",
    popularInchesToCm: "Pulgadas a cm",
    popularPoundsToKg: "Libras a kg",
    popularFtoC: "°F a °C",
    popularCupsToMl: "Tazas a ml",
  },
  articles: {
    articlesTitle: "Guías y artículos de conversión",
    articlesDescription:
      "Guías gratuitas para entender las conversiones de unidades — sistema métrico frente a imperial, medidas de cocina, conversiones de viaje y más.",
    relatedArticles: "Artículos relacionados",
    relatedTools: "Conversores relacionados",
  },
} as const;

export default dict;
