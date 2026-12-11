// All site text lives here. Edit a string once per language and every page updates.

export const languages = { it: 'Italiano', en: 'English', es: 'Español' } as const;
export type Lang = keyof typeof languages;
export const langs = Object.keys(languages) as Lang[];
export const defaultLang: Lang = 'en';

export const pages = ['', 'services', 'seo', 'agencies', 'projects', 'about', 'contact', 'privacy'] as const;
export type Page = (typeof pages)[number];

export const company = {
  name: 'OLIVEE SRLS',
  address: 'Via Roma 56, 57126 Livorno (LI), Italia',
  vat: 'IT02045420490',
  rea: 'LI-229040',
  email: 'info@olivee.dev',
  linkedinPersonal: 'https://www.linkedin.com/in/andreabianchi/',
};

type Service = { id: string; title: string; text: string; points: string[] };
type Project = { title: string; tag: string; text: string };

type Dict = {
  nav: Record<Exclude<Page, '' | 'privacy'>, string> & { home: string };
  meta: Record<Page, { title: string; description: string }>;
  hero: { kicker: string; title: string; text: string; cta1: string; cta2: string };
  trust: string;
  servicesTitle: string;
  servicesIntro: string;
  services: Service[];
  why: { title: string; items: { t: string; d: string }[] };
  agencies: { title: string; intro: string; included: string; items: string[]; how: string; steps: string[]; plans: { name: string; text: string }[]; plansNote: string; cta: string };
  projectsTitle: string;
  projectsIntro: string;
  projects: Project[];
  about: { title: string; paragraphs: string[]; languages: string };
  contact: { title: string; intro: string; name: string; email: string; company: string; service: string; message: string; send: string; sending: string; ok: string; ko: string; privacy: string; direct: string; serviceOther: string };
  footer: { tagline: string; rights: string; privacy: string; data: string };
  privacy: { title: string; updated: string; sections: { h: string; p: string }[] };
  ctaBand: { title: string; text: string; button: string };
  learnMore: string;
};

export const ui: Record<Lang, Dict> = {
  en: {
    nav: { home: 'Home', services: 'Services', seo: 'SEO & speed', agencies: 'For agencies', projects: 'Projects', about: 'About', contact: 'Contact' },
    meta: {
      '': { title: 'OLIVEE · Laravel, WordPress & WooCommerce development', description: 'Remote software company from Italy. Laravel and PHP development, WordPress and WooCommerce, SEO, AEO and GEO to reach the first page of Google, white-label maintenance for web agencies, automation and data entry.' },
      services: { title: 'Services · OLIVEE', description: 'Laravel and PHP development, WordPress and WooCommerce, SEO, AEO and GEO, white-label maintenance, fractional technical lead, automation and data entry.' },
      seo: { title: 'SEO, AEO and GEO: first page on Google and in AI answers · OLIVEE', description: 'Technical SEO, answer engine optimisation (AEO) and generative engine optimisation (GEO) to bring your site to the first page of Google and into AI answers, with top Core Web Vitals.' },
      agencies: { title: 'White-label WordPress maintenance for web agencies · OLIVEE', description: 'Updates, backups, uptime monitoring, security checks and monthly reports under your brand. Fixed monthly price per site.' },
      projects: { title: 'Projects · OLIVEE', description: 'Selected work: marketplaces, payment portals, WordPress plugins and enterprise PHP back-ends.' },
      about: { title: 'About · OLIVEE', description: 'OLIVEE is a small, fully remote software company based in Italy, led by a developer with 25+ years of experience.' },
      contact: { title: 'Contact · OLIVEE', description: 'Tell us about your project. We reply within one business day, in English, Italian or Spanish.' },
      privacy: { title: 'Privacy policy · OLIVEE', description: 'How OLIVEE handles the personal data you send through this website.' },
    },
    hero: {
      kicker: 'Remote software company · Italy',
      title: 'Web applications and e-commerce that keep working.',
      text: 'We build and maintain Laravel applications and WordPress / WooCommerce sites for companies and web agencies, and bring them to the first page of Google. Over 25 years of hands-on experience, in English, Italian and Spanish.',
      cta1: 'Tell us about your project',
      cta2: 'Partner with us (agencies)',
    },
    trust: 'Experience on projects for Enel X, Mooney, Vodafone, Fastweb, Campari / Aperol, Snaitech',
    servicesTitle: 'What we do',
    servicesIntro: 'Clear scope, fixed prices whenever possible, and code your team can maintain after us.',
    services: [
      { id: 'laravel', title: 'Laravel & PHP development', text: 'New platforms, APIs and careful work on existing code.', points: ['Laravel, Symfony, CodeIgniter and legacy PHP', 'REST APIs and third-party integrations', 'Payments with Stripe and Stripe Connect', 'Vue.js, React / Next.js or Angular front-ends'] },
      { id: 'wordpress', title: 'WordPress & WooCommerce', text: 'Custom plugins, block themes and online shops that load fast.', points: ['Custom plugins and Gutenberg blocks', 'WooCommerce shops, payments and shipping', 'Speed and Core Web Vitals optimisation', 'Migrations and clean-ups of old sites'] },
      { id: 'seo', title: 'SEO, AEO & GEO', text: 'Get found on Google and in AI answers, with a site that loads in under a second.', points: ['Technical SEO and Core Web Vitals (Lighthouse 90–100)', 'Content and structure for the first page of Google', 'AEO: answers for featured snippets and voice search', 'GEO: visibility in ChatGPT, Gemini and Perplexity'] },
      { id: 'maintenance', title: 'White-label maintenance', text: 'For web agencies: we look after your clients’ sites, under your brand.', points: ['Weekly updates after a full backup', 'Uptime monitoring and visual checks', 'Monthly report ready to forward', 'Small changes from a monthly hour bank'] },
      { id: 'tech-lead', title: 'Technical lead on demand', text: 'A senior developer a few days a month, without hiring one.', points: ['Choosing technologies and suppliers', 'Code reviews and technical debt plans', 'Hosting, deployments and security basics', 'Helping your junior developers grow'] },
      { id: 'automation', title: 'Automation & data entry', text: 'Product catalogues, data migrations and repetitive tasks, done fast and checked by people.', points: ['Bulk product upload to WooCommerce, Shopify, PrestaShop', 'Data extraction from Excel, PDF and supplier websites', 'Cleaning and de-duplicating data', 'Priced per job, not per hour'] },
    ],
    why: {
      title: 'Why work with us',
      items: [
        { t: '25+ years of experience', d: 'Hands-on development since the early 2000s, from small shops to enterprise teams.' },
        { t: 'Three languages', d: 'We work with clients in English, Italian and Spanish, across Europe and the Americas.' },
        { t: 'Fixed prices', d: 'Packages with a clear scope, so you know the cost before we start.' },
        { t: 'Remote and reliable', d: 'Written updates, shared boards and code delivered to your repository.' },
      ],
    },
    agencies: {
      title: 'White-label WordPress maintenance for web agencies',
      intro: 'You keep the client relationship. We keep the sites updated, safe and online, and send you a report you can forward with your logo.',
      included: 'What is included',
      items: ['Weekly updates of WordPress core, plugins and theme, always after a backup', 'Daily off-site backups and tested restores', 'Uptime monitoring with alerts within minutes', 'Visual checks of key pages after each update', 'Monthly report with your branding', 'Hour bank for small changes, carried over for one month'],
      how: 'How it starts',
      steps: ['A 20-minute call to understand your sites and stack', 'A free check of one site, with a written report', 'A pilot month on 3–5 sites', 'A fixed monthly price per site from then on'],
      plans: [
        { name: 'Essential', text: 'Updates, backups, uptime monitoring, monthly report.' },
        { name: 'Plus', text: 'Essential + visual checks + 1 hour of changes per month.' },
        { name: 'WooCommerce', text: 'Plus + checkout tests and payment/shipping plugin care.' },
      ],
      plansNote: 'Prices per site, with discounts from 10 sites. Ask for the price list.',
      cta: 'Ask for a free site check',
    },
    projectsTitle: 'Selected projects',
    projectsIntro: 'Some of the work done by our founder for clients and partners.',
    projects: [
      { title: 'Trading card marketplace', tag: 'Laravel 12 · Vue.js · Stripe Connect', text: 'Multi-vendor e-commerce with seller onboarding and verification, payments and commissions through Stripe Connect, and shipping via Shippo.' },
      { title: 'Performance optimisation for a local services company', tag: 'Performance · SEO · Lighthouse 100', text: 'Speed and technical SEO work: 100 in Performance, SEO and Best Practices, with the page visible in 0.5 seconds.' },
      { title: 'pagacomodo.it for Enel X and Mooney', tag: 'Laravel · WordPress', text: 'Full development of the online payment portal, from back-end to front-end.' },
      { title: 'Gutenberg plugins for Campari / Aperol', tag: 'WordPress · Block themes', text: 'Custom blocks with animations and responsive layouts for brand websites.' },
      { title: 'Telecom back-end services', tag: 'PHP · MySQL', text: 'Back-end development, performance tuning and custom features for a major Italian telecom operator.' },
      { title: 'Enterprise PHP and WordPress', tag: 'PHP · WordPress · Docker', text: 'Development and deployment support for projects at Vodafone, Snaitech and Performa HRM.' },
      { title: 'Ho.Re.Ca. management platform', tag: 'CodeIgniter · MySQL', text: 'Maintenance and new features for a food service management platform.' },
    ],
    about: {
      title: 'About OLIVEE',
      paragraphs: [
        'OLIVEE is a small, fully remote software company based in Italy. It was founded by Andrea Bianchi, a full-stack developer who has been building websites and web applications for more than 25 years.',
        'Over the years Andrea has worked on teams at large Italian companies and with clients in the UK and Latin America: payment portals, marketplaces, enterprise back-ends and hundreds of WordPress sites.',
        'OLIVEE turns that experience into clear services: development projects with a defined scope, SEO and performance work that brings sites to the first page of Google, maintenance with a fixed monthly price, and automation that saves our clients hours of manual work.',
      ],
      languages: 'We work in English, Italian and Spanish.',
    },
    contact: {
      title: 'Contact',
      intro: 'Tell us briefly what you need. We reply within one business day.',
      name: 'Name', email: 'Email', company: 'Company (optional)', service: 'What is it about?', message: 'Message',
      send: 'Send message', sending: 'Sending…', ok: 'Thank you! We will reply within one business day.', ko: 'Something went wrong. Please write to us at',
      privacy: 'By sending this form you agree to the processing of your data to answer your request, as described in the',
      direct: 'Prefer email? Write to', serviceOther: 'Something else',
    },
    footer: { tagline: 'Laravel, WordPress & WooCommerce development, SEO and maintenance.', rights: 'All rights reserved.', privacy: 'Privacy policy', data: 'Company data' },
    privacy: {
      title: 'Privacy policy',
      updated: 'Last updated: December 2026',
      sections: [
        { h: 'Data controller', p: 'OLIVEE SRLS, Via Roma 56, 57126 Livorno, Italy, VAT IT02045420490. Contact: info@olivee.dev.' },
        { h: 'What data we collect', p: 'Only the data you send us through the contact form or by email: name, email address, company, website and competitors you indicate, and the content of your message. This website uses no profiling cookies and no advertising trackers. Visit statistics, if active, are collected in aggregate form without cookies.' },
        { h: 'Why we use it', p: 'To answer your request and, if you become a client, to manage the contract (legal basis: pre-contractual and contractual measures, art. 6.1.b GDPR).' },
        { h: 'Who processes it', p: 'The form is delivered by an email forwarding service acting as data processor. The site is hosted on Cloudflare, which also runs the Turnstile anti-spam check on the contact form. Data is not sold or shared for marketing.' },
        { h: 'How long we keep it', p: 'Requests that do not lead to a contract are deleted within 24 months. Contract data is kept for the period required by tax law.' },
        { h: 'Your rights', p: 'You can ask to access, correct or delete your data, or object to its processing, by writing to info@olivee.dev. You can also complain to the Italian Data Protection Authority (Garante per la protezione dei dati personali).' },
      ],
    },
    ctaBand: { title: 'Have a project or a site that needs care?', text: 'Write two lines about it. We reply within one business day with questions or a first estimate.', button: 'Contact us' },
    learnMore: 'Learn more',
  },

  it: {
    nav: { home: 'Home', services: 'Servizi', seo: 'SEO e velocità', agencies: 'Per le agenzie', projects: 'Progetti', about: 'Chi siamo', contact: 'Contatti' },
    meta: {
      '': { title: 'OLIVEE · Sviluppo Laravel, WordPress e WooCommerce', description: 'Software house da remoto. Sviluppo Laravel e PHP, WordPress e WooCommerce, SEO, AEO e GEO per la prima pagina di Google, manutenzione white label per web agency, automazioni e data entry.' },
      services: { title: 'Servizi · OLIVEE', description: 'Sviluppo Laravel e PHP, WordPress e WooCommerce, SEO, AEO e GEO, manutenzione white label, responsabile tecnico a ore, automazioni e data entry.' },
      seo: { title: 'SEO, AEO e GEO: prima pagina su Google e nelle risposte AI · OLIVEE', description: 'SEO tecnica, ottimizzazione per le risposte (AEO) e per l’AI generativa (GEO) per portare il tuo sito in prima pagina su Google e nelle risposte di ChatGPT e Gemini, con Core Web Vitals al massimo.' },
      agencies: { title: 'Manutenzione WordPress white label per web agency · OLIVEE', description: 'Aggiornamenti, backup, monitoraggio, controlli e report mensili con il vostro marchio. Prezzo fisso mensile per sito.' },
      projects: { title: 'Progetti · OLIVEE', description: 'Lavori scelti: marketplace, portali di pagamento, plugin WordPress e back-end PHP per grandi aziende.' },
      about: { title: 'Chi siamo · OLIVEE', description: 'OLIVEE è una piccola software house italiana che lavora da remoto, guidata da uno sviluppatore con oltre 25 anni di esperienza.' },
      contact: { title: 'Contatti · OLIVEE', description: 'Raccontateci il vostro progetto. Rispondiamo entro un giorno lavorativo.' },
      privacy: { title: 'Informativa privacy · OLIVEE', description: 'Come OLIVEE tratta i dati personali inviati tramite questo sito.' },
    },
    hero: {
      kicker: 'Software house da remoto · Italia',
      title: 'Applicazioni web ed e-commerce che funzionano, sempre.',
      text: 'Sviluppiamo e manteniamo applicazioni Laravel e siti WordPress / WooCommerce per aziende e web agency, e li portiamo in prima pagina su Google. Oltre 25 anni di esperienza sul campo, in italiano, inglese e spagnolo.',
      cta1: 'Raccontateci il progetto',
      cta2: 'Collaborate con noi (agenzie)',
    },
    trust: 'Esperienza su progetti per Enel X, Mooney, Vodafone, Fastweb, Campari / Aperol, Snaitech',
    servicesTitle: 'Cosa facciamo',
    servicesIntro: 'Obiettivi chiari, prezzi fissi quando possibile e codice che il vostro team potrà mantenere dopo di noi.',
    services: [
      { id: 'laravel', title: 'Sviluppo Laravel e PHP', text: 'Nuove piattaforme, API e interventi accurati su codice esistente.', points: ['Laravel, Symfony, CodeIgniter e PHP legacy', 'API REST e integrazioni con servizi esterni', 'Pagamenti con Stripe e Stripe Connect', 'Front-end in Vue.js, React / Next.js o Angular'] },
      { id: 'wordpress', title: 'WordPress e WooCommerce', text: 'Plugin su misura, temi a blocchi e negozi online veloci.', points: ['Plugin personalizzati e blocchi Gutenberg', 'Negozi WooCommerce, pagamenti e spedizioni', 'Ottimizzazione della velocità e dei Core Web Vitals', 'Migrazioni e pulizia di siti datati'] },
      { id: 'seo', title: 'SEO, AEO e GEO', text: 'Fatti trovare su Google e nelle risposte dell’AI, con un sito che si carica in meno di un secondo.', points: ['SEO tecnica e Core Web Vitals (Lighthouse 90–100)', 'Contenuti e struttura per la prima pagina di Google', 'AEO: risposte per snippet in evidenza e ricerca vocale', 'GEO: visibilità su ChatGPT, Gemini e Perplexity'] },
      { id: 'maintenance', title: 'Manutenzione white label', text: 'Per le web agency: ci occupiamo dei siti dei vostri clienti, con il vostro marchio.', points: ['Aggiornamenti settimanali dopo un backup completo', 'Monitoraggio e controlli visivi delle pagine', 'Report mensile pronto da inoltrare', 'Piccole modifiche da un monte ore mensile'] },
      { id: 'tech-lead', title: 'Responsabile tecnico a ore', text: 'Uno sviluppatore senior qualche giorno al mese, senza doverlo assumere.', points: ['Scelta di tecnologie e fornitori', 'Revisione del codice e piano per il debito tecnico', 'Hosting, rilasci e sicurezza di base', 'Affiancamento degli sviluppatori junior'] },
      { id: 'automation', title: 'Automazioni e data entry', text: 'Cataloghi prodotti, migrazioni di dati e lavori ripetitivi, fatti in fretta e controllati da persone.', points: ['Caricamento massivo prodotti su WooCommerce, Shopify, PrestaShop', 'Estrazione dati da Excel, PDF e siti dei fornitori', 'Pulizia e rimozione dei doppioni', 'Prezzo a lavoro, non a ora'] },
    ],
    why: {
      title: 'Perché sceglierci',
      items: [
        { t: 'Oltre 25 anni di esperienza', d: 'Sviluppo sul campo dai primi anni 2000, dal piccolo negozio online ai team di grandi aziende.' },
        { t: 'Tre lingue', d: 'Lavoriamo in italiano, inglese e spagnolo, con clienti in Europa e nelle Americhe.' },
        { t: 'Prezzi fissi', d: 'Pacchetti con obiettivi chiari: sapete quanto costa prima di iniziare.' },
        { t: 'Da remoto, ma presenti', d: 'Aggiornamenti scritti, bacheche condivise e codice consegnato nel vostro repository.' },
      ],
    },
    agencies: {
      title: 'Manutenzione WordPress white label per web agency',
      intro: 'Voi mantenete il rapporto con il cliente. Noi teniamo i siti aggiornati, sicuri e online, e vi mandiamo un report da inoltrare con il vostro logo.',
      included: 'Cosa è incluso',
      items: ['Aggiornamenti settimanali di WordPress, plugin e tema, sempre dopo un backup', 'Backup giornalieri esterni e ripristini verificati', 'Monitoraggio del sito con avviso in pochi minuti', 'Controllo visivo delle pagine principali dopo ogni aggiornamento', 'Report mensile con il vostro marchio', 'Monte ore per piccole modifiche, recuperabile il mese dopo'],
      how: 'Come si parte',
      steps: ['Una chiamata di 20 minuti per conoscere siti e tecnologie', 'Un controllo gratuito di un sito, con report scritto', 'Un mese di prova su 3–5 siti', 'Da lì, un prezzo fisso mensile per sito'],
      plans: [
        { name: 'Essential', text: 'Aggiornamenti, backup, monitoraggio, report mensile.' },
        { name: 'Plus', text: 'Essential + controlli visivi + 1 ora di modifiche al mese.' },
        { name: 'WooCommerce', text: 'Plus + test del checkout e cura dei plugin di pagamento e spedizione.' },
      ],
      plansNote: 'Prezzi per sito, con sconti da 10 siti in su. Chiedete il listino.',
      cta: 'Chiedete un controllo gratuito',
    },
    projectsTitle: 'Progetti scelti',
    projectsIntro: 'Alcuni lavori realizzati dal nostro fondatore per clienti e partner.',
    projects: [
      { title: 'Marketplace di carte da gioco', tag: 'Laravel 12 · Vue.js · Stripe Connect', text: 'E-commerce multi-venditore con registrazione e verifica dei venditori, pagamenti e commissioni con Stripe Connect e spedizioni con Shippo.' },
      { title: 'Ottimizzazione delle prestazioni per un’azienda di servizi locali', tag: 'Performance · SEO · Lighthouse 100', text: 'Interventi su velocità e SEO tecnica: 100 in Performance, SEO e Best practice, con la pagina visibile in 0,5 secondi.' },
      { title: 'pagacomodo.it per Enel X e Mooney', tag: 'Laravel · WordPress', text: 'Sviluppo completo del portale di pagamenti online, dal back-end al front-end.' },
      { title: 'Plugin Gutenberg per Campari / Aperol', tag: 'WordPress · Temi a blocchi', text: 'Blocchi personalizzati con animazioni e layout responsive per siti di marca.' },
      { title: 'Servizi back-end per le telecomunicazioni', tag: 'PHP · MySQL', text: 'Sviluppo back-end, ottimizzazione delle prestazioni e funzioni su misura per un grande operatore telefonico italiano.' },
      { title: 'PHP e WordPress per grandi aziende', tag: 'PHP · WordPress · Docker', text: 'Sviluppo e supporto ai rilasci per progetti di Vodafone, Snaitech e Performa HRM.' },
      { title: 'Gestionale per la ristorazione', tag: 'CodeIgniter · MySQL', text: 'Manutenzione e nuove funzioni per una piattaforma gestionale del settore Ho.Re.Ca.' },
    ],
    about: {
      title: 'Chi siamo',
      paragraphs: [
        'OLIVEE è una piccola software house italiana che lavora interamente da remoto. L’ha fondata Andrea Bianchi, sviluppatore full-stack che realizza siti e applicazioni web da oltre 25 anni.',
        'Negli anni Andrea ha lavorato nei team di grandi aziende italiane e con clienti nel Regno Unito e in America Latina: portali di pagamento, marketplace, back-end aziendali e centinaia di siti WordPress.',
        'OLIVEE trasforma questa esperienza in servizi chiari: progetti di sviluppo con obiettivi definiti, SEO e ottimizzazione delle prestazioni per portare i siti in prima pagina su Google, manutenzione a canone fisso e automazioni che fanno risparmiare ai clienti ore di lavoro manuale.',
      ],
      languages: 'Lavoriamo in italiano, inglese e spagnolo.',
    },
    contact: {
      title: 'Contatti',
      intro: 'Scriveteci in breve di cosa avete bisogno. Rispondiamo entro un giorno lavorativo.',
      name: 'Nome', email: 'Email', company: 'Azienda (facoltativo)', service: 'Di cosa si tratta?', message: 'Messaggio',
      send: 'Invia', sending: 'Invio in corso…', ok: 'Grazie! Vi rispondiamo entro un giorno lavorativo.', ko: 'Qualcosa non ha funzionato. Scriveteci a',
      privacy: 'Inviando il modulo accettate il trattamento dei dati per rispondere alla vostra richiesta, come descritto nell’',
      direct: 'Preferite l’email? Scrivete a', serviceOther: 'Altro',
    },
    footer: { tagline: 'Sviluppo Laravel, WordPress e WooCommerce, SEO e manutenzione.', rights: 'Tutti i diritti riservati.', privacy: 'Informativa privacy', data: 'Dati societari' },
    privacy: {
      title: 'Informativa privacy',
      updated: 'Ultimo aggiornamento: dicembre 2026',
      sections: [
        { h: 'Titolare del trattamento', p: 'OLIVEE SRLS, Via Roma 56, 57126 Livorno, P.IVA 02045420490. Contatto: info@olivee.dev.' },
        { h: 'Quali dati raccogliamo', p: 'Solo i dati che ci inviate con il modulo contatti o via email: nome, indirizzo email, azienda, sito web e concorrenti che indicate, e testo del messaggio. Il sito non usa cookie di profilazione né sistemi pubblicitari. Le eventuali statistiche di visita sono raccolte in forma aggregata e senza cookie.' },
        { h: 'Perché li usiamo', p: 'Per rispondere alla vostra richiesta e, se diventate clienti, per gestire il contratto (base giuridica: misure precontrattuali e contrattuali, art. 6.1.b GDPR).' },
        { h: 'Chi li tratta', p: 'Il modulo è recapitato da un servizio di inoltro email che agisce come responsabile del trattamento. Il sito è ospitato su Cloudflare, che gestisce anche il controllo anti-spam Turnstile del modulo contatti. I dati non vengono venduti né usati per marketing.' },
        { h: 'Per quanto tempo', p: 'Le richieste che non portano a un contratto sono cancellate entro 24 mesi. I dati contrattuali sono conservati per il tempo previsto dalle norme fiscali.' },
        { h: 'I vostri diritti', p: 'Potete chiedere accesso, rettifica o cancellazione dei dati, oppure opporvi al trattamento, scrivendo a info@olivee.dev. Potete anche presentare reclamo al Garante per la protezione dei dati personali.' },
      ],
    },
    ctaBand: { title: 'Avete un progetto o un sito da seguire?', text: 'Scriveteci due righe. Rispondiamo entro un giorno lavorativo con domande o una prima stima.', button: 'Contattateci' },
    learnMore: 'Scopri di più',
  },

  es: {
    nav: { home: 'Inicio', services: 'Servicios', seo: 'SEO y velocidad', agencies: 'Para agencias', projects: 'Proyectos', about: 'Nosotros', contact: 'Contacto' },
    meta: {
      '': { title: 'OLIVEE · Desarrollo Laravel, WordPress y WooCommerce', description: 'Empresa de software remota desde Italia. Desarrollo Laravel y PHP, WordPress y WooCommerce, SEO, AEO y GEO para la primera página de Google, mantenimiento white label para agencias web, automatización y data entry.' },
      services: { title: 'Servicios · OLIVEE', description: 'Desarrollo Laravel y PHP, WordPress y WooCommerce, SEO, AEO y GEO, mantenimiento white label, líder técnico por horas, automatización y data entry.' },
      seo: { title: 'SEO, AEO y GEO: primera página de Google y respuestas de IA · OLIVEE', description: 'SEO técnico, optimización para respuestas (AEO) y para IA generativa (GEO) para llevar tu sitio a la primera página de Google y a las respuestas de ChatGPT y Gemini, con Core Web Vitals al máximo.' },
      agencies: { title: 'Mantenimiento WordPress white label para agencias web · OLIVEE', description: 'Actualizaciones, copias de seguridad, monitoreo, controles e informes mensuales con su marca. Precio mensual fijo por sitio.' },
      projects: { title: 'Proyectos · OLIVEE', description: 'Trabajos seleccionados: marketplaces, portales de pago, plugins de WordPress y back-ends PHP empresariales.' },
      about: { title: 'Nosotros · OLIVEE', description: 'OLIVEE es una pequeña empresa de software italiana que trabaja en remoto, dirigida por un desarrollador con más de 25 años de experiencia.' },
      contact: { title: 'Contacto · OLIVEE', description: 'Cuéntenos su proyecto. Respondemos en un día hábil, en español, inglés o italiano.' },
      privacy: { title: 'Política de privacidad · OLIVEE', description: 'Cómo OLIVEE trata los datos personales enviados a través de este sitio.' },
    },
    hero: {
      kicker: 'Empresa de software remota · Italia',
      title: 'Aplicaciones web y e-commerce que siguen funcionando.',
      text: 'Desarrollamos y mantenemos aplicaciones Laravel y sitios WordPress / WooCommerce para empresas y agencias web, y los llevamos a la primera página de Google. Más de 25 años de experiencia práctica, en español, inglés e italiano.',
      cta1: 'Cuéntenos su proyecto',
      cta2: 'Trabaje con nosotros (agencias)',
    },
    trust: 'Experiencia en proyectos para Enel X, Mooney, Vodafone, Fastweb, Campari / Aperol, Snaitech',
    servicesTitle: 'Qué hacemos',
    servicesIntro: 'Alcance claro, precios fijos cuando es posible y código que su equipo podrá mantener después.',
    services: [
      { id: 'laravel', title: 'Desarrollo Laravel y PHP', text: 'Nuevas plataformas, APIs y trabajo cuidadoso sobre código existente.', points: ['Laravel, Symfony, CodeIgniter y PHP heredado', 'APIs REST e integraciones con terceros', 'Pagos con Stripe y Stripe Connect', 'Front-ends en Vue.js, React / Next.js o Angular'] },
      { id: 'wordpress', title: 'WordPress y WooCommerce', text: 'Plugins a medida, temas de bloques y tiendas online rápidas.', points: ['Plugins personalizados y bloques Gutenberg', 'Tiendas WooCommerce, pagos y envíos', 'Optimización de velocidad y Core Web Vitals', 'Migraciones y limpieza de sitios antiguos'] },
      { id: 'seo', title: 'SEO, AEO y GEO', text: 'Haz que te encuentren en Google y en las respuestas de la IA, con un sitio que carga en menos de un segundo.', points: ['SEO técnico y Core Web Vitals (Lighthouse 90–100)', 'Contenidos y estructura para la primera página de Google', 'AEO: respuestas para fragmentos destacados y búsqueda por voz', 'GEO: visibilidad en ChatGPT, Gemini y Perplexity'] },
      { id: 'maintenance', title: 'Mantenimiento white label', text: 'Para agencias web: cuidamos los sitios de sus clientes, con su marca.', points: ['Actualizaciones semanales tras una copia completa', 'Monitoreo y controles visuales', 'Informe mensual listo para reenviar', 'Pequeños cambios con una bolsa de horas mensual'] },
      { id: 'tech-lead', title: 'Líder técnico por horas', text: 'Un desarrollador senior algunos días al mes, sin contratarlo.', points: ['Elección de tecnologías y proveedores', 'Revisión de código y plan de deuda técnica', 'Hosting, despliegues y seguridad básica', 'Acompañamiento de desarrolladores junior'] },
      { id: 'automation', title: 'Automatización y data entry', text: 'Catálogos de productos, migraciones de datos y tareas repetitivas, rápido y revisado por personas.', points: ['Carga masiva de productos en WooCommerce, Shopify, PrestaShop', 'Extracción de datos de Excel, PDF y webs de proveedores', 'Limpieza y eliminación de duplicados', 'Precio por trabajo, no por hora'] },
    ],
    why: {
      title: 'Por qué trabajar con nosotros',
      items: [
        { t: 'Más de 25 años de experiencia', d: 'Desarrollo práctico desde inicios de los 2000, de pequeñas tiendas a equipos de grandes empresas.' },
        { t: 'Tres idiomas', d: 'Trabajamos en español, inglés e italiano, con clientes en Europa y América.' },
        { t: 'Precios fijos', d: 'Paquetes con alcance claro: conoce el costo antes de empezar.' },
        { t: 'Remotos y confiables', d: 'Actualizaciones por escrito, tableros compartidos y código entregado en su repositorio.' },
      ],
    },
    agencies: {
      title: 'Mantenimiento WordPress white label para agencias web',
      intro: 'Ustedes mantienen la relación con el cliente. Nosotros mantenemos los sitios actualizados, seguros y en línea, y les enviamos un informe para reenviar con su logo.',
      included: 'Qué incluye',
      items: ['Actualizaciones semanales de WordPress, plugins y tema, siempre tras una copia de seguridad', 'Copias diarias externas y restauraciones probadas', 'Monitoreo con alertas en pocos minutos', 'Control visual de las páginas clave tras cada actualización', 'Informe mensual con su marca', 'Bolsa de horas para pequeños cambios, acumulable un mes'],
      how: 'Cómo empezamos',
      steps: ['Una llamada de 20 minutos para conocer sus sitios y tecnologías', 'Una revisión gratuita de un sitio, con informe escrito', 'Un mes piloto con 3–5 sitios', 'Desde ahí, un precio mensual fijo por sitio'],
      plans: [
        { name: 'Essential', text: 'Actualizaciones, copias, monitoreo, informe mensual.' },
        { name: 'Plus', text: 'Essential + controles visuales + 1 hora de cambios al mes.' },
        { name: 'WooCommerce', text: 'Plus + pruebas del checkout y cuidado de plugins de pago y envío.' },
      ],
      plansNote: 'Precios por sitio, con descuentos desde 10 sitios. Pida la lista de precios.',
      cta: 'Pida una revisión gratuita',
    },
    projectsTitle: 'Proyectos seleccionados',
    projectsIntro: 'Algunos trabajos realizados por nuestro fundador para clientes y socios.',
    projects: [
      { title: 'Marketplace de cartas coleccionables', tag: 'Laravel 12 · Vue.js · Stripe Connect', text: 'E-commerce multivendedor con alta y verificación de vendedores, pagos y comisiones con Stripe Connect y envíos con Shippo.' },
      { title: 'Optimización del rendimiento para una empresa de servicios locales', tag: 'Rendimiento · SEO · Lighthouse 100', text: 'Trabajo de velocidad y SEO técnico: 100 en Rendimiento, SEO y Buenas prácticas, con la página visible en 0,5 segundos.' },
      { title: 'pagacomodo.it para Enel X y Mooney', tag: 'Laravel · WordPress', text: 'Desarrollo completo del portal de pagos online, del back-end al front-end.' },
      { title: 'Plugins Gutenberg para Campari / Aperol', tag: 'WordPress · Temas de bloques', text: 'Bloques personalizados con animaciones y diseño adaptable para sitios de marca.' },
      { title: 'Servicios back-end para telecomunicaciones', tag: 'PHP · MySQL', text: 'Desarrollo back-end, optimización de rendimiento y funciones a medida para un gran operador italiano.' },
      { title: 'PHP y WordPress empresarial', tag: 'PHP · WordPress · Docker', text: 'Desarrollo y soporte de despliegues para proyectos de Vodafone, Snaitech y Performa HRM.' },
      { title: 'Plataforma de gestión para hostelería', tag: 'CodeIgniter · MySQL', text: 'Mantenimiento y nuevas funciones para una plataforma del sector Ho.Re.Ca.' },
    ],
    about: {
      title: 'Nosotros',
      paragraphs: [
        'OLIVEE es una pequeña empresa de software italiana que trabaja totalmente en remoto. La fundó Andrea Bianchi, desarrollador full-stack que crea sitios y aplicaciones web desde hace más de 25 años.',
        'Andrea ha trabajado en equipos de grandes empresas italianas y con clientes en el Reino Unido y América Latina: portales de pago, marketplaces, back-ends empresariales y cientos de sitios WordPress. Vivió en Bogotá, donde también enseñó inglés.',
        'OLIVEE convierte esa experiencia en servicios claros: proyectos con alcance definido, SEO y optimización del rendimiento para llevar los sitios a la primera página de Google, mantenimiento con cuota mensual fija y automatizaciones que ahorran a los clientes horas de trabajo manual.',
      ],
      languages: 'Trabajamos en español, inglés e italiano.',
    },
    contact: {
      title: 'Contacto',
      intro: 'Cuéntenos brevemente qué necesita. Respondemos en un día hábil.',
      name: 'Nombre', email: 'Email', company: 'Empresa (opcional)', service: '¿De qué se trata?', message: 'Mensaje',
      send: 'Enviar', sending: 'Enviando…', ok: '¡Gracias! Le respondemos en un día hábil.', ko: 'Algo salió mal. Escríbanos a',
      privacy: 'Al enviar el formulario acepta el tratamiento de sus datos para responder a su solicitud, según la',
      direct: '¿Prefiere el email? Escriba a', serviceOther: 'Otro',
    },
    footer: { tagline: 'Desarrollo Laravel, WordPress y WooCommerce, SEO y mantenimiento.', rights: 'Todos los derechos reservados.', privacy: 'Política de privacidad', data: 'Datos de la empresa' },
    privacy: {
      title: 'Política de privacidad',
      updated: 'Última actualización: diciembre de 2026',
      sections: [
        { h: 'Responsable del tratamiento', p: 'OLIVEE SRLS, Via Roma 56, 57126 Livorno, Italia, NIF-IVA IT02045420490. Contacto: info@olivee.dev.' },
        { h: 'Qué datos recogemos', p: 'Solo los datos que nos envía con el formulario o por email: nombre, email, empresa, sitio web y competidores que indique, y el texto del mensaje. Este sitio no usa cookies de perfilado ni rastreadores publicitarios. Las estadísticas de visitas, si están activas, son agregadas y sin cookies.' },
        { h: 'Para qué los usamos', p: 'Para responder a su solicitud y, si se convierte en cliente, para gestionar el contrato (base jurídica: medidas precontractuales y contractuales, art. 6.1.b RGPD).' },
        { h: 'Quién los trata', p: 'El formulario lo entrega un servicio de reenvío de email que actúa como encargado del tratamiento. El sitio está alojado en Cloudflare, que también gestiona el control antispam Turnstile del formulario. Los datos no se venden ni se usan para marketing.' },
        { h: 'Cuánto tiempo', p: 'Las solicitudes que no terminan en contrato se borran en un plazo de 24 meses. Los datos contractuales se conservan el tiempo exigido por la ley fiscal.' },
        { h: 'Sus derechos', p: 'Puede pedir acceso, rectificación o supresión de sus datos, u oponerse al tratamiento, escribiendo a info@olivee.dev. También puede reclamar ante la autoridad italiana de protección de datos (Garante per la protezione dei dati personali).' },
      ],
    },
    ctaBand: { title: '¿Tiene un proyecto o un sitio que necesita cuidado?', text: 'Escríbanos dos líneas. Respondemos en un día hábil con preguntas o una primera estimación.', button: 'Contáctenos' },
    learnMore: 'Saber más',
  },
};

export function href(lang: Lang, page: Page): string {
  return page ? `/${lang}/${page}/` : `/${lang}/`;
}
