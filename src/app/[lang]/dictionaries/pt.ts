const dict = {
  common: {
    home: "Início",
    loading: "Carregando...",
    copy: "Copiar",
    copied: "Copiado",
    print: "Imprimir esta página",
    backToConverter: "← Voltar ao conversor",
    backToHome: "Voltar ao Início",
    decimals: "Decimais:",
    quick: "Rápido:",
    swapDirection: "Inverter direção",
    enterValue: "Insira {unit}",
    decline: "Recusar",
    accept: "Aceitar",
    siteName: "ConvertLive",
    search: "Pesquisar",
    searchPlaceholder: "Pesquisar conversões...",
    noResults: "Nenhum resultado encontrado.",
    share: "Compartilhar",
    shareTitle: "Conversor",
    linkCopied: "Link copiado",
    skipToContent: "Pular para o conteúdo",
    favorite: "Adicionar aos favoritos",
    unfavorite: "Remover dos favoritos",
    favorites: "Favoritos",
    favoritedToast: "Adicionado aos favoritos",
    unfavoritedToast: "Removido dos favoritos",
    recentTitle: "Recente",
    copiedToast: "Copiado para a área de transferência",
    favoritesLink: "Favoritos",
    removeFavorite: "Remover dos favoritos",
  },

  nav: {
    categories: "Categorias",
    popular: "Populares",
    site: "Site",
    aboutUs: "Sobre Nós",
    contact: "Contato",
    privacyPolicy: "Política de Privacidade",
    termsOfService: "Termos de Serviço",
    openMenu: "Abrir menu de navegação",
  },

  homePage: {
    tagline: "Imperial ↔ Métrico, Instantaneamente",
    description:
      "Conversor de unidades gratuito e rápido para uso diário. Converta polegadas para cm, libras para kg, Fahrenheit para Celsius, xícaras para ml e muito mais.",
    chooseScene: "Escolha uma Categoria",
    popularConversions: "Conversões Populares",
    popularLinks: [
      { href: "/length/feet-to-meters", label: "Pés para Metros" },
      { href: "/length/inches-to-cm", label: "Polegadas para cm" },
      { href: "/length/cm-to-inches", label: "cm para Polegadas" },
      { href: "/length/meters-to-feet", label: "Metros para Pés" },
      { href: "/weight/pounds-to-kg", label: "Libras para kg" },
      { href: "/weight/kg-to-pounds", label: "kg para Libras" },
      { href: "/weight/ounces-to-grams", label: "Onças para Gramas" },
      { href: "/weight/stone-to-kg", label: "Stone para kg" },
      { href: "/temperature/fahrenheit-to-celsius", label: "°F para °C" },
      { href: "/temperature/celsius-to-fahrenheit", label: "°C para °F" },
      { href: "/volume/cups-to-ml", label: "Xícaras para ml" },
      { href: "/volume/us-gallons-to-litres", label: "Galões (US) para Litros" },
      { href: "/volume/tablespoons-to-ml", label: "Colheres de Sopa para ml" },
      { href: "/volume/fluid-ounces-to-ml", label: "fl oz para ml" },
    ],
  },

  converter: {
    title: "Converter {from} para {to}",
    metaTitle: "Converter {from} para {to}",
    metaDescription:
      "Converta rapidamente {fromLower} para {toLower}. {formula}. Conversão gratuita, instantânea e precisa.",
    aboutTitle: "Sobre a Conversão de {from} para {to}",
    aboutPara1:
      "O {from} ({fromSymbol}) é uma unidade de medida no {fromSystemDesc}. O {to} ({toSymbol}) é uma unidade no {toSystemDesc}. Converter entre essas duas unidades é uma necessidade comum no dia a dia, seja seguindo uma receita, planejando uma viagem, fazendo um projeto DIY ou acompanhando suas metas de fitness.",
    aboutPara2:
      "Para converter de {fromLower} para {toLower}, use a fórmula:",
    aboutPara2b:
      "Basta inserir um valor no conversor acima para obter um resultado instantâneo e preciso. Nossa ferramenta de conversão realiza o cálculo automaticamente, para que você não precise memorizar fatores de conversão ou fazer cálculos mentais.",
    whyConvertTitle: "Por que Converter Entre {from} e {to}?",
    whyConvertBody:
      "Entender tanto {fromLower} quanto {toLower} é útil em muitas situações do mundo real. Seja lendo uma receita que usa unidades {fromSystem}, comparando especificações de produtos de diferentes países ou trabalhando em um projeto que requer medições precisas, nosso conversor oferece resultados rápidos e confiáveis. Adicione esta página aos favoritos para acesso rápido sempre que precisar fazer uma conversão de {fromLower} para {toLower}.",
    quickReferenceTitle: "Referência Rápida",
    quickReferenceBody:
      "Use a tabela de conversão acima para valores comuns de 1 a 100. Você também pode ajustar as casas decimais (0 a 6) usando o seletor suspenso e copiar o resultado com um clique. Para uma versão para impressão, confira o {printableLink}.",
    printableChart: "tabela de {fromLower} para {toLower} para imprimir",
    imperialSystemLong:
      "o sistema imperial, comumente usado nos Estados Unidos e Reino Unido",
    imperialSystemShort: "o sistema imperial",
    metricSystemShort: "o sistema métrico",
    imperialLabel: "Imperial",
    metricLabel: "Métrico",
    metricSystemLong:
      "o sistema métrico, usado mundialmente como o sistema padrão de medição",
    relatedConverters: "Conversores Relacionados",
  },

  faq: {
    title: "Perguntas Frequentes",
    q1: "Como converter {fromLower} para {toLower}?",
    a1: "{formula}. Multiplique o valor em {fromLower} pelo fator de conversão para obter o equivalente em {toLower}.",
    q2: "Quantos {toLower} existem em 1 {fromLower}?",
    a2: "1 {fromLower} = {converted} {toLower} ({toSymbol}).",
    q3: "Quantos {fromLower} existem em 1 {toLower}?",
    a3: "1 {toLower} = {converted} {fromLower} ({fromSymbol}).",
    q4: "{fromLower} é uma unidade imperial ou métrica?",
    a4: "{from} ({fromSymbol}) é uma unidade {system}{extra}.",
    q5: "Qual é o símbolo de {toLower}?",
    a5: 'O símbolo de {toLower} é "{toSymbol}".',
  },

  table: {
    title: "Referência Rápida de {from} para {to}",
    colFrom: "{from} ({fromSymbol})",
    colTo: "{to} ({toSymbol})",
    showMore: "Mostrar todos os 100 valores",
    showLess: "Mostrar menos",
  },

  printable: {
    metaTitle: "Tabela de Conversão de {from} para {to}",
    metaDescription:
      "Tabela de conversão para impressão de {from} para {to}. Gráfico de referência rápida de 1 a 100.",
    heading: "Tabela de Conversão de {from} para {to}",
    subtitle: "{formula}. Referência rápida para valores de 1 a 100.",
    footerText: "Tabela de conversão gratuita para impressão.",
  },

  category: {
    converterTitle: "Conversor de {name}",
    sceneTitle: "Conversores de {name}",
  },

  notFound: {
    title: "404",
    subtitle: "Página Não Encontrada",
    description:
      "A página que você procura não existe. Tente uma conversão diferente ou volte ao início.",
  },

  cookie: {
    text: 'Usamos cookies para lembrar suas preferências e analisar o tráfego do site. Ao clicar em "Aceitar", você concorda com nosso uso de cookies.',
    learnMore: "Saiba mais sobre nossa política de cookies e privacidade",
  },

  about: {
    title: "Sobre Nós",
    metaTitle: "Sobre Nós",
    metaDescription:
      "Saiba mais sobre o ConvertLive — uma ferramenta de conversão de unidades rápida e gratuita.",
    heading: "Sobre o ConvertLive",
    p1: "O ConvertLive é uma ferramenta de conversão de unidades rápida e gratuita, criada para uso diário. Nosso foco é converter entre unidades imperiais e métricas — as necessidades de conversão mais comuns para culinária, viagens, projetos DIY, monitoramento de fitness e muito mais.",
    p2: "Diferente de outros sites de conversão, mantemos tudo limpo: sem pop-ups intrusivos, sem interfaces poluídas, apenas resultados instantâneos. Digite um valor em qualquer lado e veja a conversão imediatamente.",
    p3: "Todas as nossas fórmulas de conversão são baseadas em padrões internacionalmente reconhecidos. Se você encontrar algum problema, entre em contato através da nossa {contactLink}.",
    contactLinkText: "página de contato",
  },

  contact: {
    title: "Contato",
    metaTitle: "Contato",
    metaDescription:
      "Entre em contato com a equipe do ConvertLive — sugestões, relatórios de bugs ou solicitações de conversão.",
    heading: "Contato",
    intro:
      "Tem uma sugestão, encontrou um bug ou deseja solicitar uma nova conversão? Adoraríamos ouvir você.",
    responseTime: "Normalmente respondemos em 1 a 2 dias úteis.",
    nameLabel: "Nome",
    emailLabel: "Email",
    messageLabel: "Mensagem",
    namePlaceholder: "Seu nome",
    emailPlaceholder: "voce@exemplo.com",
    messagePlaceholder: "Conte-nos o que você está pensando…",
    send: "Enviar",
    sentTitle: "Mensagem enviada!",
    sentBody:
      "Seu cliente de email deve abrir. Se não, envie um email diretamente para {email}.",
  },

  privacy: {
    title: "Política de Privacidade",
    metaTitle: "Política de Privacidade",
    metaDescription:
      "Política de Privacidade do ConvertLive — como tratamos seus dados.",
    heading: "Política de Privacidade",
    lastUpdated: "Última atualização: {date}",
    s1Title: "1. Informações que Coletamos",
    s1Body:
      "Não coletamos informações pessoais diretamente. Os valores que você insere para conversão são processados no seu navegador e não são armazenados em nossos servidores.",
    s2Title: "2. Cookies",
    s2Body:
      "Usamos cookies e armazenamento do navegador para lembrar suas preferências, como idioma, tema e favoritos salvos. Podemos usar um serviço de análise para entender como os visitantes usam o site. Esses cookies não contêm informações pessoais.",
    s3Title: "3. Análise",
    s3Body:
      "Podemos usar um serviço de análise de sites para contar visitas e entender quais páginas são mais úteis. Os dados são coletados de forma agregada e não identificam visitantes individuais. Você pode controlar ou desativar os cookies nas configurações do seu navegador.",
    s4Title: "4. Dados que Não Coletamos",
    s4Body:
      "Não exigimos contas de usuário. Não armazenamos valores de conversão, consultas de pesquisa ou qualquer informação pessoalmente identificável em nossos servidores.",
    s5Title: "5. Contato",
    s5Body: "Se você tiver dúvidas sobre esta política, {contactLink}.",
    contactLinkText: "entre em contato conosco",
  },

  terms: {
    title: "Termos de Serviço",
    metaTitle: "Termos de Serviço",
    metaDescription: "Termos de Serviço do ConvertLive.",
    heading: "Termos de Serviço",
    lastUpdated: "Última atualização: {date}",
    s1Title: "1. Aceitação dos Termos",
    s1Body:
      "Ao acessar e usar o ConvertLive, você aceita e concorda em ficar vinculado a estes Termos de Serviço. Se você não concordar, por favor, não use o site.",
    s2Title: "2. Descrição do Serviço",
    s2Body:
      "O ConvertLive fornece ferramentas gratuitas de conversão de unidades. Todas as conversões são fornecidas apenas para fins de referência. Embora nos esforcemos pela precisão, não garantimos a exatidão ou adequação dos resultados para qualquer finalidade específica.",
    s3Title: "3. Isenção de Responsabilidade",
    s3Body:
      'O site é fornecido "como está", sem garantias de qualquer tipo, expressas ou implícitas. Não nos responsabilizamos por quaisquer danos decorrentes do uso deste site, incluindo, mas não se limitando a, erros nos resultados de conversão.',
    s4Title: "4. Propriedade Intelectual",
    s4Body:
      "O conteúdo, design e código do ConvertLive são protegidos por direitos autorais. Você pode usar os resultados de conversão livremente, mas não pode reproduzir ou redistribuir o conteúdo do site sem permissão.",
    s5Title: "5. Alterações nos Termos",
    s5Body:
      "Reservamo-nos o direito de modificar estes termos a qualquer momento. As alterações serão publicadas nesta página com uma data atualizada. O uso continuado após as alterações constitui aceitação.",
    s6Title: "6. Contato",
    s6Body: "Para dúvidas sobre estes termos, {contactLink}.",
    contactLinkText: "entre em contato conosco",
  },
  batch: {
    label: "Converter em lote {from} para {to}",
    placeholder: "Insira valores, um por linha ou separados por vírgulas...",
    converted: "convertidos",
    invalid: "Entradas inválidas ignoradas",
    tabLabel: "Lote",
  },
  multi: {
    title: "Todas as conversões de {unit}",
    description: "Veja como {value} {symbol} se converte para todas as unidades relacionadas.",
    tabLabel: "Multi",
  },

  favoritesPage: {
    title: "Seus Favoritos",
    metaTitle: "Favoritos",
    metaDescription: "Suas conversões salvas para acesso rápido.",
    heading: "Suas Conversões Salvas",
    description: "Acesse rapidamente suas conversões favoritas. Você pode salvar até 10.",
    emptyHeading: "Nenhum favorito ainda",
    emptyDescription: "Toque no ícone de estrela em qualquer página de conversão para salvá-la aqui.",
  },

  footer: {
    aboutText:
      "Conversão de unidades rápida e gratuita para o dia a dia. Sem anúncios confusos — apenas resultados limpos e instantâneos. Desenvolvido com Next.js.",
    copyright:
      "© {year} ConvertLive. Todas as conversões são fornecidas para fins de referência.",
    popularFeetToMeters: "Pés para Metros",
    popularInchesToCm: "Polegadas para cm",
    popularPoundsToKg: "Libras para kg",
    popularFtoC: "°F para °C",
    popularCupsToMl: "Xícaras para ml",
  },
  articles: {
    articlesTitle: "Guias e artigos de conversão",
    articlesDescription:
      "Guias gratuitos para entender as conversões de unidades — sistema métrico vs imperial, medidas de cozinha, conversões de viagem e muito mais.",
    relatedArticles: "Artigos relacionados",
    relatedTools: "Conversores relacionados",
  },
} as const;

export default dict;
