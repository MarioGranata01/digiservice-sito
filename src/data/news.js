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
 * Eventi a cui Digiservice ha partecipato, dal più recente.
 * Fonti: pagina Eventi del sito attuale, post LinkedIn di Digiservice e articoli di stampa locale (dicembre 2026).
 */
export const EVENTS = [
  {
    month: t('Novembre', 'November'),
    year: '2026',
    title: 'Agents & Dragons: Once Upon Agentic AI',
    place: 'Talent Garden Cosenza',
    text: t(
      "Workshop pratico dell'AWS User Group Calabria sugli agenti di intelligenza artificiale: dal primo agente con Strands Agents e Amazon Bedrock fino a MCP e A2A, costruendo passo dopo passo un Game Master di Dungeons & Dragons.",
      'A hands-on AWS User Group Calabria workshop on AI agents: from a first agent built with Strands Agents and Amazon Bedrock to MCP and A2A, creating a Dungeons & Dragons Game Master step by step.',
    ),
  },
  {
    month: t('Novembre', 'November'),
    year: '2026',
    title: 'Italian Agile Days 2026',
    place: t('Università della Calabria', 'University of Calabria'),
    text: t(
      "L'appuntamento di riferimento per la community Agile in Italia: una giornata di incontri e confronto con professionisti e aziende del mondo tecnologico.",
      'The leading event for the Agile community in Italy: a day of talks and exchanges with professionals and companies from the tech world.',
    ),
  },
  {
    month: t('Ottobre', 'October'),
    year: '2026',
    title: 'Evoluzione formativa nel panorama calabrese',
    place: 'IIS Castrolibero',
    text: t(
      'Evento della Fondazione ITS Cadmo Academy su intelligenza artificiale e formazione, dedicato ai progetti di ricerca e sviluppo del territorio: abbiamo presentato SiGENERA.',
      'An ITS Cadmo Academy Foundation event on artificial intelligence and training, focused on research and development projects in the region: we presented SiGENERA.',
    ),
  },
  {
    month: t('Novembre', 'November'),
    year: '2025',
    title: 'AI in Azione',
    place: t('University Club, Università della Calabria', 'University Club, University of Calabria'),
    text: t(
      "Convegno promosso da ITS Cadmo Academy ICT e Unindustria Calabria sull'impatto dell'intelligenza artificiale nei settori produttivi: con ID Technology e Tecnoinnovis abbiamo presentato SiGENERA.",
      'A conference promoted by ITS Cadmo Academy ICT and Unindustria Calabria on the impact of artificial intelligence across industries: together with ID Technology and Tecnoinnovis, we presented SiGENERA.',
    ),
  },
  {
    month: t('Gennaio', 'January'),
    year: '2024',
    title: 'AWS re:Cap 2024',
    place: 'Talent Garden Cosenza',
    text: t(
      "Meetup dell'AWS User Group Calabria dedicato alle novità su servizi e tecnologie cloud presentate ad AWS re:Invent a Las Vegas.",
      'An AWS User Group Calabria meetup on the new cloud services and technologies announced at AWS re:Invent in Las Vegas.',
    ),
  },
  {
    month: t('Dicembre', 'December'),
    year: '2023',
    title: 'Information Technology 4.0',
    text: t(
      "Incontro su innovazione tecnologica e inserimento nel mondo del lavoro, tra studenti, Ordine degli Ingegneri di Cosenza e aziende informatiche calabresi: hanno partecipato il nostro fondatore e un nostro sviluppatore.",
      'A meeting on technological innovation and entering the world of work, bringing together students, the Cosenza Order of Engineers and Calabrian IT companies: our founder and one of our developers took part.',
    ),
  },
  {
    year: '2023',
    title: 'AWS Summit Milano 2023',
    place: t('Milano', 'Milan'),
    text: t(
      "Con i ragazzi dell'AWS User Group Calabria abbiamo partecipato al principale evento annuale sui servizi cloud di Amazon Web Services: sessioni su intelligenza artificiale e machine learning, modernizzazione delle applicazioni, ottimizzazione dei costi, sostenibilità e trasformazione digitale.",
      'Together with the AWS User Group Calabria, we attended the main annual event on Amazon Web Services cloud services: sessions on artificial intelligence and machine learning, application modernisation, cost optimisation, sustainability and digital transformation.',
    ),
  },
  {
    year: '2023',
    title: 'Come to Code 2023',
    text: t(
      "Il più importante evento del Sud Italia per gli appassionati di hi-tech: un'occasione per formarci, conoscere i migliori professionisti del settore e condividere idee ed esperienze con la community.",
      'The leading event in Southern Italy for tech enthusiasts: a chance to learn, meet top professionals in the field and share ideas and experiences with the community.',
    ),
  },
];

/*
 * Foto degli eventi (carosello in alto a destra nella pagina Eventi).
 * Basta copiare le foto in src/assets/eventi/ (jpg, png o webp, circa 200 KB l'una): vengono prese in automatico,
 * in ordine di nome file (es. 01-agile-days.jpg, 02-aws-summit.jpg). Finché mancano compare un segnaposto.
 */
const eventPhotoFiles = import.meta.glob('../assets/eventi/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
export const EVENT_PHOTOS = Object.keys(eventPhotoFiles).sort().map((k) => eventPhotoFiles[k]);
