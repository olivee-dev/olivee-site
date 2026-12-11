// Text for the SEO / AEO / GEO page (/[lang]/seo/). Scores in `caseStudy` come from a real Lighthouse run on a client site.
import type { Lang } from './ui';

type Seo = {
  kicker: string; title: string; intro: string; cta: string;
  organicTitle: string; organicIntro: string; organic: { t: string; d: string }[]; organicNote: string;
  whatTitle: string; what: { t: string; d: string }[];
  doTitle: string; items: string[];
  caseTitle: string; caseText: string; scoreLabels: [string, string, string, string]; metrics: string;
  howTitle: string; steps: string[];
  form: {
    title: string; intro: string; receiveTitle: string; receive: string[];
    site: string; sitePh: string; area: string; areaPh: string; competitors: string; competitorsPh: string;
    service: string; send: string; ok: string;
  };
  faqTitle: string; faq: { q: string; a: string }[];
  note: string;
  test: { title: string; intro: string; placeholder: string; button: string; running: string; problemsTitle: string; noProblems: string; ctaTitle: string; cta: string; invalid: string; busy: string; failed: string; source: string; greatTitle: string; greatText: string; greatCta: string };
};

export const caseStudy = { scores: [100, 97, 100, 100], fcp: '0.3 s', lcp: '0.5 s' };

export const seo: Record<Lang, Seo> = {
  en: {
    kicker: 'SEO · AEO · GEO · Performance',
    title: 'Bring your site to the first page of Google, and into AI answers.',
    intro: 'More customers from Google without paying for ads. We study your site and your competitors, find out why they rank above you, and fix it: speed, technical health, content and authority.',
    cta: 'Get a free SEO analysis',
    organicTitle: 'How to climb Google without ads',
    organicIntro: 'Ads stop working the day you stop paying. Organic rankings keep bringing visits and requests every month. This is how we get there.',
    organic: [
      { t: '1. Analyse', d: 'We check where your site ranks today, which searches your customers make and which competitors take the first places, and why.' },
      { t: '2. Fix', d: 'We remove what holds you back: slow pages, technical errors, weak titles, missing structured data, poor mobile experience.' },
      { t: '3. Grow', d: 'We build the pages and content Google rewards for your searches, and the signals of trust that push you above competitors.' },
    ],
    organicNote: 'Every step is measured in Google Search Console, so you see the positions move month by month.',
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
    caseTitle: 'Example: performance optimisation',
    caseText: 'Website of a local services company, optimised by OLIVEE. Top scores in Google Lighthouse, with the page fully visible in half a second. Speed is one of the signals Google uses to rank pages, and it keeps visitors from leaving.',
    scoreLabels: ['Performance', 'Accessibility', 'Best practices', 'SEO'],
    metrics: 'First Contentful Paint 0.3 s · Largest Contentful Paint 0.5 s',
    howTitle: 'How it works',
    steps: ['A free analysis of your site and up to 3 competitors', 'A plan with goals, keywords, timing and cost', 'Technical work and content, in monthly cycles', 'A monthly report with positions, traffic and leads'],
    form: {
      title: 'Request your free SEO analysis',
      intro: 'Tell us your site and who you compete with. Within 3 business days you receive a written analysis with a realistic answer: how high you can climb and in how long. No commitment.',
      receiveTitle: 'What you receive',
      receive: ['Where you rank today for your main searches', 'Technical errors and speed problems', 'What your competitors do better', 'A realistic plan, with timing and cost'],
      site: 'Your website', sitePh: 'www.yoursite.com',
      area: 'Where do you work, and what should people find you for?', areaPh: 'e.g. house clearance Milan, wedding photographer Tuscany',
      competitors: 'Competitors (optional)', competitorsPh: 'Up to 3 sites that rank above you',
      service: 'Free SEO analysis', send: 'Request the free analysis', ok: 'Thank you! You will receive the analysis within 3 business days.',
    },
    faqTitle: 'Frequently asked questions',
    faq: [
      { q: 'What is the difference between SEO, AEO and GEO?', a: 'SEO brings your pages up in Google results. AEO makes your content the direct answer in snippets and voice search. GEO makes AI assistants such as ChatGPT and Gemini mention and cite your site. We work on all three together, because they share the same foundations.' },
      { q: 'How long does it take to reach the first page?', a: 'Speed and technical fixes show results within weeks. Rankings usually start moving in 2–3 months and become solid in 4–6 months, depending on the competition for your keywords. The free analysis gives you an estimate for your case.' },
      { q: 'Do you also run paid ads?', a: 'No. We work on organic ranking, the results you do not pay for per click. It takes longer than ads, but it keeps working after the work is done.' },
      { q: 'Do you work on sites built by others?', a: 'Yes. We work on WordPress, WooCommerce, Laravel and most other platforms, without rebuilding the site unless it is really needed.' },
    ],
    note: 'Results depend on where your site starts and on how strong your competitors are. That is why we always start from the analysis: you know what is realistic before you spend anything.',
    test: { title: 'How fast is your website? Free test', intro: 'Enter your address: in about 30 seconds you see your Google Lighthouse scores on mobile and the main problems.', placeholder: 'www.yoursite.com', button: 'Test my site', running: 'Testing your site… it can take up to a minute.', problemsTitle: 'Main problems found', noProblems: 'No big problems found: well done. A full analysis can still show where you can climb.', ctaTitle: 'Want to fix them and climb on Google?', cta: 'Get the full analysis for free', invalid: 'Please enter a valid website address.', busy: 'Too many tests right now. Please try again in a few minutes.', failed: 'We could not test this site. Check the address or try again later.', source: 'Data from Google PageSpeed Insights, mobile test.', greatTitle: 'Excellent result: your site is already fast and well built.', greatText: 'Congratulations, all scores are in Google’s green band. To climb in search results, what matters now is content, keywords and how you compare with your competitors.', greatCta: 'Want to know how visible you are on Google compared with your competitors?' },
  },
  it: {
    kicker: 'SEO · AEO · GEO · Performance',
    title: 'Portiamo il tuo sito in prima pagina su Google, e nelle risposte dell’AI.',
    intro: 'Più clienti da Google senza pagare la pubblicità. Studiamo il tuo sito e i tuoi concorrenti, capiamo perché sono davanti a te e lo correggiamo: velocità, salute tecnica, contenuti e autorevolezza.',
    cta: 'Richiedi l’analisi SEO gratuita',
    organicTitle: 'Come si sale su Google senza pubblicità',
    organicIntro: 'La pubblicità smette di funzionare il giorno in cui smetti di pagarla. Il posizionamento organico continua a portare visite e richieste ogni mese. Ecco come ci arriviamo.',
    organic: [
      { t: '1. Analisi', d: 'Vediamo dove si trova oggi il tuo sito, cosa cercano i tuoi clienti e quali concorrenti occupano le prime posizioni, e perché.' },
      { t: '2. Correzione', d: 'Togliamo quello che ti frena: pagine lente, errori tecnici, titoli deboli, dati strutturati mancanti, esperienza scomoda da smartphone.' },
      { t: '3. Crescita', d: 'Costruiamo le pagine e i contenuti che Google premia per le tue ricerche, e i segnali di affidabilità che ti portano sopra i concorrenti.' },
    ],
    organicNote: 'Ogni passo è misurato con Google Search Console: vedi le posizioni muoversi mese dopo mese.',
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
    caseTitle: 'Esempio: ottimizzazione delle prestazioni',
    caseText: 'Sito di un’azienda di servizi locali, ottimizzato da OLIVEE. Punteggi massimi su Google Lighthouse, con la pagina completamente visibile in mezzo secondo. La velocità è uno dei segnali che Google usa per posizionare le pagine, e fa restare i visitatori.',
    scoreLabels: ['Performance', 'Accessibilità', 'Best practice', 'SEO'],
    metrics: 'First Contentful Paint 0,3 s · Largest Contentful Paint 0,5 s',
    howTitle: 'Come funziona',
    steps: ['Un’analisi gratuita del tuo sito e di massimo 3 concorrenti', 'Un piano con obiettivi, parole chiave, tempi e costi', 'Interventi tecnici e contenuti, a cicli mensili', 'Un report mensile con posizioni, traffico e contatti'],
    form: {
      title: 'Richiedi l’analisi SEO gratuita',
      intro: 'Indicaci il tuo sito e con chi sei in concorrenza. Entro 3 giorni lavorativi ricevi un’analisi scritta con una risposta realistica: quanto puoi salire e in quanto tempo. Senza impegno.',
      receiveTitle: 'Cosa ricevi',
      receive: ['Dove ti trovi oggi per le ricerche principali', 'Errori tecnici e problemi di velocità', 'Cosa fanno meglio i tuoi concorrenti', 'Un piano realistico, con tempi e costi'],
      site: 'Il tuo sito', sitePh: 'www.iltuosito.it',
      area: 'Dove lavori e per cosa vuoi essere trovato?', areaPh: 'es. sgomberi Milano, fotografo matrimoni Toscana',
      competitors: 'Concorrenti (facoltativo)', competitorsPh: 'Fino a 3 siti che compaiono prima di te',
      service: 'Analisi SEO gratuita', send: 'Richiedi l’analisi gratuita', ok: 'Grazie! Riceverai l’analisi entro 3 giorni lavorativi.',
    },
    faqTitle: 'Domande frequenti',
    faq: [
      { q: 'Che differenza c’è tra SEO, AEO e GEO?', a: 'La SEO fa salire le tue pagine nei risultati di Google. L’AEO rende i tuoi contenuti la risposta diretta negli snippet e nelle ricerche vocali. La GEO fa sì che gli assistenti AI come ChatGPT e Gemini nominino e citino il tuo sito. Lavoriamo su tutte e tre insieme, perché hanno le stesse fondamenta.' },
      { q: 'Quanto tempo serve per arrivare in prima pagina?', a: 'Velocità e correzioni tecniche danno risultati in poche settimane. Le posizioni di solito iniziano a muoversi in 2–3 mesi e si consolidano in 4–6 mesi, a seconda della concorrenza sulle tue parole chiave. L’analisi gratuita ti dà una stima per il tuo caso.' },
      { q: 'Fate anche pubblicità a pagamento?', a: 'No. Lavoriamo sul posizionamento organico, cioè i risultati che non paghi a ogni clic. Richiede più tempo della pubblicità, ma continua a funzionare anche dopo.' },
      { q: 'Lavorate anche su siti fatti da altri?', a: 'Sì. Lavoriamo su WordPress, WooCommerce, Laravel e sulla maggior parte delle altre piattaforme, senza rifare il sito se non è davvero necessario.' },
    ],
    note: 'I risultati dipendono dal punto di partenza del sito e dalla forza dei concorrenti. Per questo partiamo sempre dall’analisi: sai cosa è realistico prima di spendere qualcosa.',
    test: { title: 'Quanto è veloce il tuo sito? Test gratuito', intro: 'Inserisci l’indirizzo: in circa 30 secondi vedi i punteggi di Google Lighthouse da smartphone e i problemi principali.', placeholder: 'www.iltuosito.it', button: 'Testa il mio sito', running: 'Sto testando il sito… può servire fino a un minuto.', problemsTitle: 'Problemi principali trovati', noProblems: 'Nessun problema grave: ottimo lavoro. Un’analisi completa può comunque mostrare dove puoi salire.', ctaTitle: 'Vuoi risolverli e salire su Google?', cta: 'Ricevi gratis l’analisi completa', invalid: 'Inserisci un indirizzo web valido.', busy: 'Troppi test in questo momento. Riprova tra qualche minuto.', failed: 'Non siamo riusciti a testare questo sito. Controlla l’indirizzo o riprova più tardi.', source: 'Dati di Google PageSpeed Insights, test da smartphone.', greatTitle: 'Ottimo risultato: il tuo sito è già veloce e fatto bene.', greatText: 'Complimenti, tutti i punteggi sono nella fascia verde di Google. Per salire nelle ricerche ora contano soprattutto contenuti, parole chiave e il confronto con i concorrenti.', greatCta: 'Vuoi sapere quanto sei visibile su Google rispetto ai tuoi concorrenti?' },
  },
  es: {
    kicker: 'SEO · AEO · GEO · Rendimiento',
    title: 'Llevamos tu sitio a la primera página de Google, y a las respuestas de la IA.',
    intro: 'Más clientes desde Google sin pagar publicidad. Estudiamos tu sitio y tu competencia, entendemos por qué están por delante y lo corregimos: velocidad, salud técnica, contenidos y autoridad.',
    cta: 'Pide el análisis SEO gratuito',
    organicTitle: 'Cómo subir en Google sin publicidad',
    organicIntro: 'La publicidad deja de funcionar el día en que dejas de pagarla. El posicionamiento orgánico sigue trayendo visitas y solicitudes cada mes. Así lo conseguimos.',
    organic: [
      { t: '1. Análisis', d: 'Vemos dónde está hoy tu sitio, qué buscan tus clientes y qué competidores ocupan los primeros puestos, y por qué.' },
      { t: '2. Corrección', d: 'Quitamos lo que te frena: páginas lentas, errores técnicos, títulos débiles, datos estructurados ausentes, mala experiencia en el móvil.' },
      { t: '3. Crecimiento', d: 'Creamos las páginas y los contenidos que Google premia para tus búsquedas, y las señales de confianza que te ponen por encima de la competencia.' },
    ],
    organicNote: 'Cada paso se mide con Google Search Console: ves cómo se mueven las posiciones mes a mes.',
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
    caseTitle: 'Ejemplo: optimización del rendimiento',
    caseText: 'Sitio de una empresa de servicios locales, optimizado por OLIVEE. Puntuaciones máximas en Google Lighthouse, con la página completamente visible en medio segundo. La velocidad es una de las señales que Google usa para posicionar páginas, y evita que los visitantes se vayan.',
    scoreLabels: ['Rendimiento', 'Accesibilidad', 'Buenas prácticas', 'SEO'],
    metrics: 'First Contentful Paint 0,3 s · Largest Contentful Paint 0,5 s',
    howTitle: 'Cómo funciona',
    steps: ['Un análisis gratuito de tu sitio y de hasta 3 competidores', 'Un plan con objetivos, palabras clave, plazos y costes', 'Trabajo técnico y contenidos, en ciclos mensuales', 'Un informe mensual con posiciones, tráfico y contactos'],
    form: {
      title: 'Pide tu análisis SEO gratuito',
      intro: 'Dinos tu sitio y con quién compites. En 3 días hábiles recibes un análisis por escrito con una respuesta realista: cuánto puedes subir y en cuánto tiempo. Sin compromiso.',
      receiveTitle: 'Qué recibes',
      receive: ['Dónde estás hoy en tus búsquedas principales', 'Errores técnicos y problemas de velocidad', 'Qué hace mejor tu competencia', 'Un plan realista, con plazos y costes'],
      site: 'Tu sitio web', sitePh: 'www.tusitio.com',
      area: '¿Dónde trabajas y por qué quieres que te encuentren?', areaPh: 'p. ej. vaciado de pisos Madrid, fotógrafo de bodas Sevilla',
      competitors: 'Competidores (opcional)', competitorsPh: 'Hasta 3 sitios que aparecen antes que tú',
      service: 'Análisis SEO gratuito', send: 'Pedir el análisis gratuito', ok: '¡Gracias! Recibirás el análisis en 3 días hábiles.',
    },
    faqTitle: 'Preguntas frecuentes',
    faq: [
      { q: '¿Qué diferencia hay entre SEO, AEO y GEO?', a: 'El SEO hace subir tus páginas en los resultados de Google. El AEO convierte tus contenidos en la respuesta directa en fragmentos destacados y búsquedas por voz. El GEO hace que asistentes de IA como ChatGPT y Gemini mencionen y citen tu sitio. Trabajamos los tres a la vez, porque comparten las mismas bases.' },
      { q: '¿Cuánto se tarda en llegar a la primera página?', a: 'La velocidad y las correcciones técnicas dan resultados en pocas semanas. Las posiciones suelen empezar a moverse en 2–3 meses y se consolidan en 4–6 meses, según la competencia de tus palabras clave. El análisis gratuito te da una estimación para tu caso.' },
      { q: '¿Hacéis también publicidad de pago?', a: 'No. Trabajamos el posicionamiento orgánico, es decir, los resultados que no pagas por clic. Tarda más que la publicidad, pero sigue funcionando después.' },
      { q: '¿Trabajáis también en sitios hechos por otros?', a: 'Sí. Trabajamos con WordPress, WooCommerce, Laravel y la mayoría de las demás plataformas, sin rehacer el sitio salvo que sea realmente necesario.' },
    ],
    note: 'Los resultados dependen del punto de partida del sitio y de la fuerza de la competencia. Por eso siempre empezamos por el análisis: sabes qué es realista antes de gastar nada.',
    test: { title: '¿Qué tan rápido es tu sitio? Prueba gratuita', intro: 'Escribe la dirección: en unos 30 segundos ves las puntuaciones de Google Lighthouse en el móvil y los principales problemas.', placeholder: 'www.tusitio.com', button: 'Probar mi sitio', running: 'Probando tu sitio… puede tardar hasta un minuto.', problemsTitle: 'Principales problemas encontrados', noProblems: 'No hay problemas graves: buen trabajo. Un análisis completo puede mostrar dónde puedes subir.', ctaTitle: '¿Quieres resolverlos y subir en Google?', cta: 'Recibe gratis el análisis completo', invalid: 'Escribe una dirección web válida.', busy: 'Demasiadas pruebas en este momento. Inténtalo de nuevo en unos minutos.', failed: 'No pudimos probar este sitio. Revisa la dirección o inténtalo más tarde.', source: 'Datos de Google PageSpeed Insights, prueba en móvil.', greatTitle: 'Excelente resultado: tu sitio ya es rápido y está bien hecho.', greatText: 'Enhorabuena, todas las puntuaciones están en la franja verde de Google. Para subir en las búsquedas ahora cuentan sobre todo los contenidos, las palabras clave y la comparación con la competencia.', greatCta: '¿Quieres saber cuánto te ven en Google frente a tu competencia?' },
  },
};
