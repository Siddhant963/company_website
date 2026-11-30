// Country landing pages for international SEO. Each entry becomes /<slug>.
// Keep every market's copy genuinely its own: near-duplicate pages that differ
// only by country name are treated by Google as doorway pages.

export const SITE_URL = 'https://www.siddhyatechnology.in';

export type Market = {
  slug: string;
  hreflang: string;
  ogLocale: string;
  /** English country name for structured data; empty for the worldwide page. */
  country: string;
  linkLabel: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  servicesHeading: string;
  services: { name: string; text: string }[];
  workingHeading: string;
  working: string[];
  faqHeading: string;
  faqs: { q: string; a: string }[];
  cta: string;
  contactLabel: string;
  whatsappLabel: string;
};

export const MARKETS: Market[] = [
  {
    slug: 'global',
    hreflang: 'en',
    ogLocale: 'en_US',
    country: '',
    linkLabel: 'Worldwide',
    title: 'Offshore Software Development Company in India',
    description:
      'Hire an India-based software team for web apps, mobile apps, ERPNext, cloud and AI projects. Remote delivery for businesses worldwide.',
    h1: 'Offshore software development from India, for businesses anywhere',
    intro:
      'Siddhya Technology is a software company in Jabalpur, India. We design, build and support software remotely, so you can work with us from any country.',
    servicesHeading: 'What we build',
    services: [
      { name: 'Custom software', text: 'Internal tools, portals and SaaS products built around your process.' },
      { name: 'Web and mobile apps', text: 'Responsive websites and apps for Android and iOS.' },
      { name: 'ERPNext implementation', text: 'Setup, customisation, data migration and support for open-source ERP.' },
      { name: 'Cloud, AI and data', text: 'Cloud migration, automation, dashboards and AI features.' },
    ],
    workingHeading: 'How remote projects work',
    working: [
      'We start with a call to understand the goal, users and budget.',
      'You receive a written scope with milestones before development begins.',
      'Progress is shared in regular demos, so you can correct course early.',
      'India Standard Time is UTC+5:30. We agree a meeting window that suits both sides.',
    ],
    faqHeading: 'Common questions',
    faqs: [
      { q: 'How do you estimate cost?', a: 'We estimate from the agreed scope. Send us your requirements and we will reply with questions or a proposal.' },
      { q: 'Who owns the source code?', a: 'Ownership and confidentiality terms are written into the project agreement. Raise them during scoping.' },
    ],
    cta: 'Tell us about your project',
    contactLabel: 'Contact us',
    whatsappLabel: 'Chat on WhatsApp',
  },
  {
    slug: 'us',
    hreflang: 'en-US',
    ogLocale: 'en_US',
    country: 'United States',
    linkLabel: 'United States',
    title: 'Offshore Software Development for US Companies',
    description:
      'India-based software development for US startups and small businesses: web and mobile apps, SaaS MVPs, ERPNext and AI automation.',
    h1: 'Software development partner for US startups and businesses',
    intro:
      'Need to ship an MVP or extend your engineering capacity? Our team in India builds web apps, mobile apps and SaaS products for US companies, working remotely.',
    servicesHeading: 'Services for US clients',
    services: [
      { name: 'SaaS and MVP development', text: 'Take a product idea to a first release you can put in front of users.' },
      { name: 'Web and mobile apps', text: 'React, Next.js, Node.js and Python builds for web and phones.' },
      { name: 'AI automation', text: 'Add AI features and automate repetitive back-office work.' },
      { name: 'Ongoing support', text: 'Maintenance, bug fixes and new features after launch.' },
    ],
    workingHeading: 'Working across US time zones',
    working: [
      'India is 10.5 hours ahead of US Eastern and 13.5 hours ahead of US Pacific in winter, and one hour less during daylight saving time.',
      'The gap suits written updates: feedback you send during your day can be picked up while you sleep.',
      'Live calls are scheduled in a window agreed at the start of the project.',
    ],
    faqHeading: 'Questions from US clients',
    faqs: [
      { q: 'Can you work with our existing developers?', a: 'Yes, tell us your repository, tools and review process and we will plan the work around them.' },
      { q: 'What about NDAs and IP?', a: 'Send your NDA before sharing details. IP terms are set out in the project agreement.' },
    ],
    cta: 'Planning a build? Get in touch.',
    contactLabel: 'Request a proposal',
    whatsappLabel: 'Chat on WhatsApp',
  },
  {
    slug: 'uk',
    hreflang: 'en-GB',
    ogLocale: 'en_GB',
    country: 'United Kingdom',
    linkLabel: 'United Kingdom',
    title: 'Software Development Company for UK Businesses',
    description:
      'Outsource software development to an India-based team: bespoke software, web and mobile apps, ERPNext and cloud for UK businesses.',
    h1: 'Bespoke software development for UK businesses',
    intro:
      'We help UK SMEs and start-ups replace spreadsheets and manual processes with bespoke software, built remotely by our team in India.',
    servicesHeading: 'Services for UK clients',
    services: [
      { name: 'Bespoke software', text: 'Systems shaped to how your organisation actually works.' },
      { name: 'ERPNext for SMEs', text: 'Accounts, stock, sales and HR in one open-source system.' },
      { name: 'Websites and apps', text: 'Fast, mobile-friendly websites and Android and iOS apps.' },
      { name: 'Cloud migration', text: 'Move existing systems to the cloud with a planned cut-over.' },
    ],
    workingHeading: 'Working with our team from the UK',
    working: [
      'India is 5.5 hours ahead of the UK in winter and 4.5 hours ahead during British Summer Time.',
      'That leaves your morning free for live calls with our team.',
      'If your project handles personal data, raise your UK GDPR requirements during scoping so they are designed in.',
    ],
    faqHeading: 'Questions from UK clients',
    faqs: [
      { q: 'Can you take over an existing system?', a: 'Share access or documentation and we will review it before proposing next steps.' },
      { q: 'How do we start small?', a: 'Begin with one well-defined module or a discovery phase, then decide on the rest.' },
    ],
    cta: 'Have a process worth automating?',
    contactLabel: 'Get a quote',
    whatsappLabel: 'Chat on WhatsApp',
  },
  {
    slug: 'es',
    hreflang: 'es-ES',
    ogLocale: 'es_ES',
    country: 'Spain',
    linkLabel: 'España',
    title: 'Desarrollo de software a medida para empresas en España',
    description:
      'Equipo de desarrollo en India para empresas españolas: software a medida, aplicaciones web y móviles, ERPNext, nube e inteligencia artificial.',
    h1: 'Desarrollo de software a medida para empresas en España',
    intro:
      'Siddhya Technology es una empresa de software de Jabalpur (India). Diseñamos y desarrollamos en remoto aplicaciones para empresas españolas. Trabajamos en inglés.',
    servicesHeading: 'Servicios',
    services: [
      { name: 'Software a medida', text: 'Herramientas internas, portales y productos SaaS adaptados a su proceso.' },
      { name: 'Aplicaciones web y móviles', text: 'Páginas web adaptables y aplicaciones para Android e iOS.' },
      { name: 'Implantación de ERPNext', text: 'Configuración, personalización, migración de datos y soporte de un ERP de código abierto.' },
      { name: 'Nube e inteligencia artificial', text: 'Migración a la nube, automatización y análisis de datos.' },
    ],
    workingHeading: 'Cómo trabajamos',
    working: [
      'India va 4,5 horas por delante de la España peninsular en invierno y 3,5 horas en verano.',
      'Antes de empezar recibe un alcance por escrito con las entregas previstas.',
      'Si el proyecto trata datos personales, indique sus requisitos del RGPD al definir el alcance.',
    ],
    faqHeading: 'Preguntas frecuentes',
    faqs: [
      { q: '¿En qué idioma se trabaja?', a: 'Las reuniones y la documentación son en inglés.' },
      { q: '¿Cómo se calcula el precio?', a: 'Según el alcance acordado. Envíenos sus requisitos y le responderemos con preguntas o una propuesta.' },
    ],
    cta: 'Cuéntenos su proyecto',
    contactLabel: 'Contactar',
    whatsappLabel: 'Escribir por WhatsApp',
  },
  {
    slug: 'br',
    hreflang: 'pt-BR',
    ogLocale: 'pt_BR',
    country: 'Brazil',
    linkLabel: 'Brasil',
    title: 'Desenvolvimento de software sob medida para empresas no Brasil',
    description:
      'Equipe de desenvolvimento na Índia para empresas brasileiras: software sob medida, aplicativos web e mobile, ERPNext, nuvem e inteligência artificial.',
    h1: 'Desenvolvimento de software sob medida para empresas brasileiras',
    intro:
      'A Siddhya Technology é uma empresa de software de Jabalpur, na Índia. Projetamos e desenvolvemos soluções remotamente para empresas no Brasil. Trabalhamos em inglês.',
    servicesHeading: 'Serviços',
    services: [
      { name: 'Software sob medida', text: 'Sistemas internos, portais e produtos SaaS adaptados ao seu processo.' },
      { name: 'Aplicativos web e mobile', text: 'Sites responsivos e aplicativos para Android e iOS.' },
      { name: 'Implantação de ERPNext', text: 'Configuração, personalização, migração de dados e suporte a um ERP de código aberto.' },
      { name: 'Nuvem e inteligência artificial', text: 'Migração para a nuvem, automação e análise de dados.' },
    ],
    workingHeading: 'Como trabalhamos',
    working: [
      'A Índia está 8h30 à frente do horário de Brasília.',
      'As reuniões ao vivo costumam caber na sua manhã e são combinadas no início do projeto.',
      'Se o projeto tratar dados pessoais, informe os requisitos da LGPD na definição do escopo.',
    ],
    faqHeading: 'Perguntas frequentes',
    faqs: [
      { q: 'Em qual idioma vocês trabalham?', a: 'As reuniões e a documentação são em inglês.' },
      { q: 'Como é calculado o preço?', a: 'Com base no escopo combinado. Envie seus requisitos e responderemos com perguntas ou uma proposta.' },
    ],
    cta: 'Conte-nos sobre o seu projeto',
    contactLabel: 'Fale conosco',
    whatsappLabel: 'Conversar no WhatsApp',
  },
  {
    slug: 'it',
    hreflang: 'it-IT',
    ogLocale: 'it_IT',
    country: 'Italy',
    linkLabel: 'Italia',
    title: 'Sviluppo software su misura per aziende italiane',
    description:
      'Team di sviluppo in India per aziende italiane: software su misura, applicazioni web e mobile, ERPNext, cloud e intelligenza artificiale.',
    h1: 'Sviluppo software su misura per aziende italiane',
    intro:
      'Siddhya Technology è una software house di Jabalpur, in India. Progettiamo e sviluppiamo da remoto soluzioni per aziende italiane. Lavoriamo in inglese.',
    servicesHeading: 'Servizi',
    services: [
      { name: 'Software su misura', text: 'Strumenti interni, portali e prodotti SaaS costruiti sui vostri processi.' },
      { name: 'Applicazioni web e mobile', text: 'Siti responsive e app per Android e iOS.' },
      { name: 'Implementazione di ERPNext', text: 'Configurazione, personalizzazione, migrazione dei dati e assistenza per un ERP open source.' },
      { name: 'Cloud e intelligenza artificiale', text: 'Migrazione al cloud, automazione e analisi dei dati.' },
    ],
    workingHeading: 'Come lavoriamo',
    working: [
      'L’India è avanti di 4 ore e mezza rispetto all’Italia in inverno e di 3 ore e mezza in estate.',
      'Prima di iniziare ricevete un documento con ambito e fasi di consegna.',
      'Se il progetto tratta dati personali, indicate i requisiti GDPR nella definizione dell’ambito.',
    ],
    faqHeading: 'Domande frequenti',
    faqs: [
      { q: 'In che lingua si lavora?', a: 'Riunioni e documentazione sono in inglese.' },
      { q: 'Come si calcola il prezzo?', a: 'In base all’ambito concordato. Inviateci i requisiti e risponderemo con domande o una proposta.' },
    ],
    cta: 'Parlateci del vostro progetto',
    contactLabel: 'Contattaci',
    whatsappLabel: 'Scrivici su WhatsApp',
  },
];

/** hreflang map shared by every market page and the sitemap. */
export const HREFLANGS: Record<string, string> = {
  ...Object.fromEntries(MARKETS.map((m) => [m.hreflang, `${SITE_URL}/${m.slug}`])),
  'x-default': `${SITE_URL}/global`,
};
