import { t } from '../lib/i18n.js';

/*
 * Articoli ed eventi. Fonte: il sito attuale digiservice-solutions.it (pagine Blog ed Eventi, dicembre 2026).
 * In WordPress saranno i post e le schede evento; qui servono solo per la bozza.
 */

const SITE = 'https://www.digiservice-solutions.it';

/* Articoli del blog esistenti, dal più recente. url: indirizzo dell'articolo originale; author: autore indicato sul sito attuale. */
export const ARTICLES = [
  {
    title: 'Deep Dive into Amazon DynamoDB: Unraveling Key Features',
    date: t('24 gennaio 2024', '24 January 2024'),
    category: t('Tecnologia', 'Technology'),
    summary: t(
      'SQL o NoSQL? Le caratteristiche principali di DynamoDB, il database NoSQL serverless di AWS: quando sceglierlo, per dati dinamici e carichi che crescono, e quando no.',
      'SQL or NoSQL? The key features of DynamoDB, the serverless NoSQL database from AWS: when to choose it, for dynamic data and growing workloads, and when not to.',
    ),
    url: `${SITE}/2024/01/24/deep-dive-into-amazon-dynamodb-unraveling-key-features/`,
    author: 'Digiservice',
  },
  {
    title: 'Continuous Delivery (CD) Procedures in AWS environment',
    date: t('22 gennaio 2024', '22 January 2024'),
    category: t('Tecnologia', 'Technology'),
    summary: t(
      'Come automatizzare build, test e rilascio del software in ambiente AWS: le fasi della Continuous Delivery, dal codice sorgente alla produzione.',
      'How to automate building, testing and releasing software on AWS: the stages of Continuous Delivery, from source code to production.',
    ),
    url: `${SITE}/2024/01/22/continuous-delivery-cd-procedures-in-aws-environment/`,
    author: 'Digiservice',
  },
  {
    title: 'TypeORM vs JPA',
    date: t('18 ottobre 2023', '18 October 2023'),
    category: t('Tecnologia', 'Technology'),
    summary: t(
      'Due tecnologie per la persistenza dei dati a confronto: JPA per le applicazioni Java e TypeORM per TypeScript.',
      'Two data persistence technologies compared: JPA for Java applications and TypeORM for TypeScript.',
    ),
    url: `${SITE}/2023/10/18/typeorm-vs-jpa/`,
    author: 'Digiservice',
  },
];

/*
 * Eventi, raccontati per gruppi invece che uno per uno (dal più vicino al cuore del nostro lavoro).
 * Fonti: pagina Eventi del sito attuale, post LinkedIn, foto e indicazioni di Digiservice (dicembre 2026).
 */

export const EVENT_GROUPS = [
  {
    id: 'aws',
    label: t('La community AWS', 'The AWS community'),
    title: t('Di casa nella {community AWS}', 'At home in the {AWS community}'),
    text: t(
      "Da diversi anni seguiamo da vicino il mondo Amazon Web Services: partecipiamo ai meetup e ai workshop dell'AWS User Group Calabria, agli AWS Community Day e agli AWS Summit. Occasioni per restare aggiornati su cloud e intelligenza artificiale e per confrontarci con chi usa le stesse tecnologie ogni giorno.",
      'For several years we have followed the Amazon Web Services world closely, attending AWS User Group Calabria meetups and workshops, AWS Community Days and AWS Summits. They are chances to stay up to date on cloud and artificial intelligence, and to exchange ideas with people who use the same technologies every day.',
    ),
  },
  {
    id: 'community',
    label: t('Sviluppo e community tech', 'Development and tech community'),
    title: t('Dove si {scrive codice} insieme', 'Where we {write code} together'),
    text: t(
      "Andiamo dove si parla di sviluppo, cloud e metodi di lavoro: da Come to Code, il grande raduno degli sviluppatori del Sud Italia, all'Incontro DevOps Italia di Bologna, dai ServerlessDays di Roma alla Global Game Jam di Cosenza. Spesso con un nostro stand, sempre per formarci, conoscere i professionisti del settore e condividere idee ed esperienze.",
      'We go wherever people talk about development, cloud and ways of working: from Come to Code, the big gathering of developers in Southern Italy, to Incontro DevOps Italia in Bologna, from ServerlessDays in Rome to the Global Game Jam in Cosenza. Often with our own stand, and always to learn, meet professionals in the field and share ideas and experiences.',
    ),
  },
  {
    id: 'territorio',
    label: t('Formazione e territorio', 'Education and the region'),
    title: t('Accanto a chi {forma il futuro}', 'Alongside those who {shape the future}'),
    text: t(
      "Portiamo la nostra esperienza dove si formano i professionisti di domani: al Data Hackathon del master in Artificial Intelligence & Data Science dell'Università della Calabria, tra i banchi di scuola con Mind the Gap, e nei convegni di ITS Cadmo Academy e Unindustria Calabria, dove abbiamo presentato SiGENERA.",
      "We bring our experience to the places where tomorrow's professionals are trained: the Data Hackathon of the University of Calabria's master's programme in Artificial Intelligence & Data Science, school classrooms with Mind the Gap, and the ITS Cadmo Academy and Unindustria Calabria conferences where we presented SiGENERA.",
    ),
  },
];

/*
 * Foto degli eventi: tutte insieme, in un'unica parete sotto i testi.
 * Basta copiare le foto in src/assets/eventi/ (jpg, png o webp, larghe circa 1200 px e intorno ai 200 KB):
 * vengono prese in automatico, in ordine di nome file (01-…, 02-…). Le foto si vedono intere, senza tagli.
 * Il testo alternativo nasce dal nome del file: per un evento nuovo aggiungere qui sotto il suo nome leggibile.
 */
const EVENT_NAMES = {
  'aws-summit-milano': 'AWS Summit Milano',
  'aws-community-day': 'AWS Community Day',
  'aws-community-day-italy': 'AWS Community Day Italy',
  'come-to-code': 'Come to Code',
  'data-hackathon-2025': 'Data Hackathon 2025',
  'data-hackathon-2026': 'Data Hackathon 2026',
  'global-game-jam-cosenza-2026': 'Global Game Jam Cosenza 2026',
  'mind-the-gap-2025': 'Mind the Gap 2025',
  'incontro-devops-italia-2024': 'Incontro DevOps Italia 2024',
  'incontro-devops-italia-2025': 'Incontro DevOps Italia 2025',
  'serverless-days-roma-2024': 'ServerlessDays Roma 2024',
  'eurekalabria-2024': 'Eurekalabria 2024',
  'talent-garden-cosenza': 'Talent Garden Cosenza',
  'cloud-champions': 'Cloud Champions',
  'unical-demacs': t('Università della Calabria', 'University of Calabria'),
};
const eventPhotoFiles = import.meta.glob('../assets/eventi/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });
export const EVENT_PHOTOS = Object.keys(eventPhotoFiles).sort().map((k) => {
  const slug = k.split('/').pop().replace(/\.\w+$/, '').replace(/^\d+-/, '');
  const name = EVENT_NAMES[slug];
  return {
    src: eventPhotoFiles[k],
    alt: name ? t(`Il team Digiservice a ${name}`, `The Digiservice team at ${name}`) : t('Il team Digiservice a un evento', 'The Digiservice team at an event'),
  };
});
