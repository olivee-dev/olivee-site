// Text for the SEO / AEO / GEO page (/[lang]/seo/). Scores in `caseStudy` come from a real Lighthouse run on a client site.
import type { Lang } from './ui';

type Seo = {
  kicker: string; title: string; intro: string; cta: string;
  whatTitle: string; what: { t: string; d: string }[];
  doTitle: string; items: string[];
  caseTitle: string; caseText: string; scoreLabels: [string, string, string, string]; metrics: string;
  howTitle: string; steps: string[];
  faqTitle: string; faq: { q: string; a: string }[];
  note: string;
};

export const caseStudy = { scores: [100, 97, 100, 100], fcp: '0.3 s', lcp: '0.5 s' };

export const seo: Record<Lang, Seo> = {
  en: {
    kicker: 'SEO · AEO · GEO · Performance',
    title: 'Bring your site to the first page of Google, and into AI answers.',
    intro: 'We optimise websites for search engines and for AI assistants, and make them load in under a second. Clear goals, measurable results and a monthly report you can actually read.',
    cta: 'Ask for a free SEO check',
    whatTitle: 'Three ways your customers find you today',
    what: [
      { t: 'SEO', d: 'Search engine optimisation. Technical health, speed, structure and content, so Google ranks your pages for the searches your customers really make.' },
      { t: 'AEO', d: 'Answer engine optimisation. Content written as clear answers, with structured data, to appear in featured snippets, “People also ask” and voice search.' },
      { t: 'GEO', d: 'Generative engine optimisation. Making your site a source that ChatGPT, Gemini, Perplexity and Google AI Overviews can understand, trust and cite.' },
    ],
    doTitle: 'What we do',
    items: [
      'Full audit: technical SEO, content, competitors and keywords',
      'Speed optimisation up to 90–100 in Google Lighthouse and green Core Web Vitals',
      'Titles, descriptions, headings and internal links that match real searches',
      'Structured data (schema.org): business, services, FAQ, reviews',
      'Content plan built on the questions your customers ask',
      'Google Search Console, Analytics and Business Profile set-up',
      'Clean HTML, llms.txt and pages that AI assistants can quote',
      'Monthly report: positions, visits and requests received',
    ],
    caseTitle: 'Case study: local services company',
    caseText: 'Lead-generation website for an Italian house clearance company, optimised by OLIVEE. Top scores in Google Lighthouse, with the page fully visible in half a second.',
    scoreLabels: ['Performance', 'Accessibility', 'Best practices', 'SEO'],
    metrics: 'First Contentful Paint 0.3 s · Largest Contentful Paint 0.5 s',
    howTitle: 'How it works',
    steps: ['A free check of your site, with a short written report', 'A plan with goals, keywords and priorities', 'Technical work and content, in monthly cycles', 'A monthly report with positions, traffic and leads'],
    faqTitle: 'Frequently asked questions',
    faq: [
      { q: 'What is the difference between SEO, AEO and GEO?', a: 'SEO brings your pages up in Google results. AEO makes your content the direct answer in snippets and voice search. GEO makes AI assistants such as ChatGPT and Gemini mention and cite your site. We work on all three together, because they share the same foundations.' },
      { q: 'How long does it take to reach the first page?', a: 'Speed and technical fixes show results within weeks. Rankings usually start moving in 2–3 months and become solid in 4–6 months, depending on the competition for your keywords.' },
      { q: 'Do you work on sites built by others?', a: 'Yes. We work on WordPress, WooCommerce, Laravel and most other platforms, without rebuilding the site unless it is really needed.' },
    ],
    note: 'Nobody controls Google’s algorithm, so no serious professional guarantees a position. What we guarantee is the work that moves rankings, measured month by month.',
  },
  it: {
    kicker: 'SEO · AEO · GEO · Performance',
    title: 'Portiamo il tuo sito in prima pagina su Google, e nelle risposte dell’AI.',
    intro: 'Ottimizziamo i siti per i motori di ricerca e per gli assistenti AI, e li facciamo caricare in meno di un secondo. Obiettivi chiari, risultati misurabili e un report mensile che si capisce davvero.',
    cta: 'Chiedi un check SEO gratuito',
    whatTitle: 'I tre modi in cui oggi i clienti ti trovano',
    what: [
      { t: 'SEO', d: 'Ottimizzazione per i motori di ricerca. Salute tecnica, velocità, struttura e contenuti, perché Google mostri le tue pagine per le ricerche che i tuoi clienti fanno davvero.' },
      { t: 'AEO', d: 'Ottimizzazione per le risposte. Contenuti scritti come risposte chiare, con dati strutturati, per comparire negli snippet in evidenza, in “Le persone hanno chiesto anche” e nelle ricerche vocali.' },
      { t: 'GEO', d: 'Ottimizzazione per l’AI generativa. Fare del tuo sito una fonte che ChatGPT, Gemini, Perplexity e le AI Overview di Google capiscono, considerano affidabile e citano.' },
    ],
    doTitle: 'Cosa facciamo',
    items: [
      'Analisi completa: SEO tecnica, contenuti, concorrenti e parole chiave',
      'Ottimizzazione della velocità fino a 90–100 su Google Lighthouse e Core Web Vitals in verde',
      'Titoli, descrizioni, intestazioni e link interni costruiti sulle ricerche reali',
      'Dati strutturati (schema.org): azienda, servizi, FAQ, recensioni',
      'Piano dei contenuti basato sulle domande dei tuoi clienti',
      'Configurazione di Google Search Console, Analytics e Profilo dell’attività',
      'HTML pulito, llms.txt e pagine che gli assistenti AI possono citare',
      'Report mensile: posizioni, visite e richieste ricevute',
    ],
    caseTitle: 'Caso studio: azienda di servizi locali',
    caseText: 'Sito per la raccolta contatti di un’azienda italiana di sgomberi, ottimizzato da OLIVEE. Punteggi massimi su Google Lighthouse, con la pagina completamente visibile in mezzo secondo.',
    scoreLabels: ['Performance', 'Accessibilità', 'Best practice', 'SEO'],
    metrics: 'First Contentful Paint 0,3 s · Largest Contentful Paint 0,5 s',
    howTitle: 'Come funziona',
    steps: ['Un check gratuito del tuo sito, con un breve report scritto', 'Un piano con obiettivi, parole chiave e priorità', 'Interventi tecnici e contenuti, a cicli mensili', 'Un report mensile con posizioni, traffico e contatti'],
    faqTitle: 'Domande frequenti',
    faq: [
      { q: 'Che differenza c’è tra SEO, AEO e GEO?', a: 'La SEO fa salire le tue pagine nei risultati di Google. L’AEO rende i tuoi contenuti la risposta diretta negli snippet e nelle ricerche vocali. La GEO fa sì che gli assistenti AI come ChatGPT e Gemini nominino e citino il tuo sito. Lavoriamo su tutte e tre insieme, perché hanno le stesse fondamenta.' },
      { q: 'Quanto tempo serve per arrivare in prima pagina?', a: 'Velocità e correzioni tecniche danno risultati in poche settimane. Le posizioni di solito iniziano a muoversi in 2–3 mesi e si consolidano in 4–6 mesi, a seconda della concorrenza sulle tue parole chiave.' },
      { q: 'Lavorate anche su siti fatti da altri?', a: 'Sì. Lavoriamo su WordPress, WooCommerce, Laravel e sulla maggior parte delle altre piattaforme, senza rifare il sito se non è davvero necessario.' },
    ],
    note: 'Nessuno controlla l’algoritmo di Google, quindi nessun professionista serio garantisce una posizione. Quello che garantiamo è il lavoro che fa salire il sito, misurato mese per mese.',
  },
  es: {
    kicker: 'SEO · AEO · GEO · Rendimiento',
    title: 'Llevamos tu sitio a la primera página de Google, y a las respuestas de la IA.',
    intro: 'Optimizamos sitios web para los buscadores y para los asistentes de IA, y hacemos que carguen en menos de un segundo. Objetivos claros, resultados medibles y un informe mensual que se entiende de verdad.',
    cta: 'Pide una revisión SEO gratuita',
    whatTitle: 'Las tres formas en que hoy te encuentran tus clientes',
    what: [
      { t: 'SEO', d: 'Optimización para buscadores. Salud técnica, velocidad, estructura y contenidos, para que Google muestre tus páginas en las búsquedas que hacen tus clientes.' },
      { t: 'AEO', d: 'Optimización para respuestas. Contenidos escritos como respuestas claras, con datos estructurados, para aparecer en fragmentos destacados, “Otras preguntas de los usuarios” y búsquedas por voz.' },
      { t: 'GEO', d: 'Optimización para la IA generativa. Convertir tu sitio en una fuente que ChatGPT, Gemini, Perplexity y las AI Overviews de Google entienden, consideran fiable y citan.' },
    ],
    doTitle: 'Qué hacemos',
    items: [
      'Auditoría completa: SEO técnico, contenidos, competencia y palabras clave',
      'Optimización de velocidad hasta 90–100 en Google Lighthouse y Core Web Vitals en verde',
      'Títulos, descripciones, encabezados y enlaces internos basados en búsquedas reales',
      'Datos estructurados (schema.org): empresa, servicios, FAQ, reseñas',
      'Plan de contenidos basado en las preguntas de tus clientes',
      'Configuración de Google Search Console, Analytics y Perfil de empresa',
      'HTML limpio, llms.txt y páginas que los asistentes de IA pueden citar',
      'Informe mensual: posiciones, visitas y solicitudes recibidas',
    ],
    caseTitle: 'Caso de estudio: empresa de servicios locales',
    caseText: 'Sitio de captación de clientes para una empresa italiana de vaciado de viviendas, optimizado por OLIVEE. Puntuaciones máximas en Google Lighthouse, con la página completamente visible en medio segundo.',
    scoreLabels: ['Rendimiento', 'Accesibilidad', 'Buenas prácticas', 'SEO'],
    metrics: 'First Contentful Paint 0,3 s · Largest Contentful Paint 0,5 s',
    howTitle: 'Cómo funciona',
    steps: ['Una revisión gratuita de tu sitio, con un breve informe escrito', 'Un plan con objetivos, palabras clave y prioridades', 'Trabajo técnico y contenidos, en ciclos mensuales', 'Un informe mensual con posiciones, tráfico y contactos'],
    faqTitle: 'Preguntas frecuentes',
    faq: [
      { q: '¿Qué diferencia hay entre SEO, AEO y GEO?', a: 'El SEO hace subir tus páginas en los resultados de Google. El AEO convierte tus contenidos en la respuesta directa en fragmentos destacados y búsquedas por voz. El GEO hace que asistentes de IA como ChatGPT y Gemini mencionen y citen tu sitio. Trabajamos los tres a la vez, porque comparten las mismas bases.' },
      { q: '¿Cuánto se tarda en llegar a la primera página?', a: 'La velocidad y las correcciones técnicas dan resultados en pocas semanas. Las posiciones suelen empezar a moverse en 2–3 meses y se consolidan en 4–6 meses, según la competencia de tus palabras clave.' },
      { q: '¿Trabajáis también en sitios hechos por otros?', a: 'Sí. Trabajamos con WordPress, WooCommerce, Laravel y la mayoría de las demás plataformas, sin rehacer el sitio salvo que sea realmente necesario.' },
    ],
    note: 'Nadie controla el algoritmo de Google, así que ningún profesional serio garantiza una posición. Lo que garantizamos es el trabajo que hace subir el sitio, medido mes a mes.',
  },
};
