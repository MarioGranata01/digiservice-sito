import { t } from '../lib/i18n.js';

/*
 * Contenuti della pagina «Chi siamo» (pages/azienda/chi-siamo.js).
 * Qui confluiscono anche Missione e valori (i valori sono in data/values.js) e Formazione e innovazione.
 */

/* Foto in apertura: basta copiare in src/assets/azienda/ un file chiamato chi-siamo.jpg (circa 200 KB) */
const photos = import.meta.glob('../assets/azienda/chi-siamo.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
export const ABOUT_PHOTO = Object.values(photos)[0];
export const ABOUT_PHOTO_HINT = t("Il team al lavoro in ufficio, a Rende", 'The team at work in the Rende office');

/* Descrizione generale in apertura (comprende la vecchia sezione «La nostra storia») */
export const ABOUT_INTRO = t(
  "Progettiamo, sviluppiamo e facciamo evolvere soluzioni digitali su misura. Nati dall'esperienza decennale dei nostri professionisti nello sviluppo software, siamo cresciuti verso cloud, dati, cyber security e intelligenza artificiale; oggi guidiamo il progetto di ricerca SiGENERA.",
  "We design, build and evolve custom digital solutions. Born from our professionals' ten years of experience in software development, we have grown into cloud, data, cyber security and artificial intelligence, and today we lead the SiGENERA research project.",
);

export const MISSION = t(
  "Crediamo che la tecnologia renda le imprese più efficienti solo se nasce dalle esigenze di chi la usa. Per questo partiamo sempre dall'ascolto: capiamo come lavorano le persone e i processi, poi progettiamo soluzioni su misura, chiare e sostenibili nel tempo. E non ci fermiamo alla consegna: restiamo accanto ai clienti, misuriamo i risultati e facciamo crescere insieme ciò che abbiamo costruito.",
  'We believe technology only makes businesses more efficient when it is born from the needs of the people who use it. That is why we always start by listening: we understand how people and processes work, then design custom solutions that are clear and sustainable over time. And we do not stop at delivery: we stay alongside our clients, measure the results and grow what we have built together.',
);

/* Presentazione delle card dei valori (le card sono in data/values.js) */
export const VALUES_INTRO = t(
  'Quattro principi guidano ogni progetto, ogni scelta tecnica e ogni rapporto con i clienti.',
  'Four principles guide every project, every technical choice and every client relationship.',
);

/* «Il nostro approccio» (Capire, …): tolto da Chi siamo, tenuto qui per riusarlo in altre pagine (componente steps) */
export const APPROACH = [
  { title: t('Capire', 'Understand'), text: t('Ascoltiamo chi userà la soluzione, analizziamo processi, sistemi esistenti ed esigenze e mettiamo a fuoco gli obiettivi.', 'We listen to the people who will use the solution, analyse processes, existing systems and needs, and bring the goals into focus.') },
  { title: t('Progettare', 'Design'), text: t("Definiamo architettura, tecnologie e roadmap sugli obiettivi di business, con tempi e priorità chiari fin dall'inizio.", 'We define the architecture, technologies and roadmap around business goals, with clear timelines and priorities from the start.') },
  { title: t('Costruire', 'Build'), text: t('Sviluppiamo con metodo agile, in cicli brevi: rilasci frequenti, test a ogni passo e il cliente sempre coinvolto.', 'We develop with agile methods in short cycles: frequent releases, testing at every step and the client always involved.') },
  { title: t('Far evolvere', 'Evolve'), text: t('Dopo il rilascio restiamo al fianco del cliente con manutenzione, supporto e nuove funzionalità, man mano che le esigenze crescono.', "After release we stay alongside the client with maintenance, support and new features as their needs grow.") },
];

/*
 * Certificazioni del team (pannello rosso in Chi siamo).
 * name: ente o gruppo; note: una riga di descrizione; items: elenco completo, visibile con «Vedi l'elenco completo».
 * Loghi: CERT_LOGOS, mostrati in tessere bianche a sinistra, nell'ordine scritto qui. File in src/assets/azienda/certificazioni/.
 * Fonti (da verificare le regole d'uso dei marchi prima del sito definitivo):
 *   aws.png, microsoft.png  ritagli PROVVISORI da immagini caricate dal team: sostituire con i badge ufficiali
 *   kubernetes-ckad.svg     CNCF, github.com/cncf/artwork (other/ckad/color) – uso secondo linuxfoundation.org/trademark-usage
 *   lfw211-node-js-application-development.png  badge Credly caricato dal team (Linux Foundation, LFW211): verificare le regole d'uso del marchio
 *   spring.svg           spring.io/img/spring-2.svg – regole: spring.io/trademarks
 *   databricks.svg          simbolo dalla pagina stampa databricks.com/company/newsroom/press-kit – regole: brand.databricks.com
 *   istqb.png               ritaglio di istqb.org/wp-content/uploads/2024/10/istqb-ctfl-4-logo.jpg (Foundation Level)
 */
const certLogos = import.meta.glob('../assets/azienda/certificazioni/*.{png,svg,webp}', { eager: true, import: 'default' });
const certLogo = (name) => Object.entries(certLogos).find(([path]) => path.split('/').pop().startsWith(`${name}.`))?.[1];

export const CERT_LOGOS = [
  { name: 'AWS Certified', logo: certLogo('aws') },
  { name: 'Microsoft Certified', logo: certLogo('microsoft') },
  { name: 'Certified Kubernetes Application Developer', logo: certLogo('kubernetes-ckad') },
  { name: 'Node.js Application Development (LFW211)', logo: certLogo('lfw211-node-js-application-development') },
  { name: 'Spring', logo: certLogo('spring') },
  { name: 'Databricks', logo: certLogo('databricks') },
  { name: 'ISTQB Certified Tester Foundation Level', logo: certLogo('istqb') },
].filter((l) => l.logo);

export const CERTIFICATIONS = [
  {
    name: 'Amazon Web Services',
    note: t('Architettura, cloud e dati', 'Architecture, cloud and data'),
    items: ['Solutions Architect – Associate', 'Cloud Practitioner', 'Data Engineer – Associate'],
  },
  {
    name: 'Microsoft',
    note: t('Sviluppo .NET e C#', '.NET and C# development'),
    items: [
      'Foundational C#',
      'MCPD – .NET Framework 2.0',
      'MCTS – Distributed Applications',
      'MCTS – Web Applications',
      'MCTS – Windows Applications',
      'MCSD – .NET',
      'MCAD – .NET',
      'MCP',
    ],
  },
  {
    name: 'Kubernetes, Node.js, Spring, Databricks, ISTQB',
    note: t('Sviluppo, dati e qualità del software', 'Development, data and software quality'),
    items: [
      'Certified Kubernetes Application Developer (CKAD)',
      'Node.js Application Development (LFW211)',
      'VMware Spring Professional',
      'Core Java and Android Development',
      'Databricks Certified Data Engineer Associate',
      'ISTQB Foundation Level',
    ],
  },
];
/*
 * Riquadro «Claude Partner Network» (testi ripresi dai post social).
 * Immagine: il badge ufficiale in src/assets/azienda/Claude-Partner-Network.avif (va bene anche claude-partner.png/.jpg/.svg/.webp).
 * Nel riquadro compare sotto il logo Digiservice. Finché manca compare un segnaposto.
 */
const partnerImages = import.meta.glob('../assets/azienda/{Claude-Partner-Network,claude-partner}.{avif,png,jpg,jpeg,svg,webp}', { eager: true, import: 'default' });
export const CLAUDE_PARTNER = {
  image: Object.values(partnerImages)[0],
  imageHint: t('Badge ufficiale Claude Partner Network', 'Official Claude Partner Network badge'),
  title: t('Siamo nella {Claude Partner Network}', 'We are part of the {Claude Partner Network}'),
  lead: t(
    "Un nuovo traguardo che rafforza il nostro percorso di innovazione e ci permette di integrare le potenzialità dell'AI di Claude nei nostri progetti e nelle soluzioni per i nostri clienti.",
    "A new milestone that strengthens our innovation journey and lets us bring the potential of Claude's AI into our projects and the solutions we build for our clients.",
  ),
  points: [
    { title: t('Innovazione applicata', 'Applied innovation'), text: t('AI generativa nei processi e nelle soluzioni software.', 'Generative AI in processes and software solutions.') },
    { title: t('Sviluppo intelligente', 'Smart development'), text: t('Generazione di codice, automazione e nuove applicazioni.', 'Code generation, automation and new applications.') },
    { title: t('Competenze e crescita', 'Skills and growth'), text: t('Formazione, supporto tecnico e accesso alle best practice.', 'Training, technical support and access to best practice.') },
    { title: t('Valore per i clienti', 'Value for clients'), text: t('Soluzioni più efficienti, personalizzate e orientate ai risultati.', 'More efficient, tailored and results-driven solutions.') },
  ],
  closing: t(
    'Continuiamo a trasformare la tecnologia in soluzioni concrete per le persone e le organizzazioni.',
    'We keep turning technology into concrete solutions for people and organisations.',
  ),
  link: ['intelligenza-artificiale', t("Scopri l'area AI", 'Explore our AI practice')],
};

/* Ex pagina «Formazione e innovazione», in breve: solo formazione e community. link (facoltativo): id pagina + etichetta */
export const TRAINING = [
  {
    title: t('La formazione del team', 'Team training'),
    text: t('Piani di formazione continua per profili junior e senior e certificazioni ottenute su cloud, sviluppo, dati e qualità del software.', 'Continuous learning plans for junior and senior profiles, and certifications earned in cloud, development, data and software quality.'),
  },
  {
    title: t('Community', 'Community'),
    text: t('Siamo parte dell\'AWS User Group Calabria e partecipiamo a eventi tecnologici come AWS Summit Milano, AWS Community Day e Come to Code.', 'We are part of the AWS User Group Calabria and take part in tech events such as AWS Summit Milano, AWS Community Day and Come to Code.'),
    link: ['eventi', t('Tutti gli eventi', 'All events')],
  },
];
