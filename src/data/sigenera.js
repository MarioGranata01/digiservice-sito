import { t } from '../lib/i18n.js';
import logo from '../assets/progetti/sigenera/logo-sigenera.png';
import logoId from '../assets/progetti/sigenera/logo-id-technology.png';
import logoTecno from '../assets/progetti/sigenera/logo-tecnoinnovis.png';
import logoUnical from '../assets/progetti/sigenera/logo-unical.png';
import mapS3 from '../assets/progetti/sigenera/calabria-s3.png';
import wp1 from '../assets/progetti/sigenera/wp1.png';
import wp2 from '../assets/progetti/sigenera/wp2.png';
import wp3 from '../assets/progetti/sigenera/wp3.png';
import wp4 from '../assets/progetti/sigenera/wp4.png';
import wp5 from '../assets/progetti/sigenera/wp5.png';

/*
 * Contenuti della pagina SiGENERA.
 * Fonte: il sito ufficiale sigenera.eu (Home, Il progetto, Work Packages, Partner, Risultati, Eventi), dicembre 2026.
 * Immagini dal sito ufficiale: logo del progetto, loghi dei partner, icone dei work package
 * e mappa della strategia S3 Calabria (le illustrazioni sono usate su richiesta esplicita del committente).
 */

export const SG_HERO = {
  title: t("SiGENERA: AI generativa al servizio dell'{Università} e dell'Industria.", 'SiGENERA: generative AI serving {universities} and industry.'),
  lead: t(
    'SiGENERA sviluppa una piattaforma basata su Large Language Models per la generazione automatica di codice, il customer care universitario e la verbalizzazione delle riunioni. Digiservice è l\'impresa capofila del progetto.',
    'SiGENERA is developing a platform based on Large Language Models for automatic code generation, university customer care and meeting minutes. Digiservice is the lead partner of the project.',
  ),
  logo,
  logoAlt: t('Logo del progetto SiGENERA', 'SiGENERA project logo'),
  funding: t('PR Calabria FESR FSE+ 2021-2027 · Azione 1.1.1', 'PR Calabria FESR FSE+ 2021-2027 · Action 1.1.1'),
};

export const SG_ABOUT = {
  title: t('Large Language Models per i {sistemi informativi}', 'Large Language Models for {information systems}'),
  paragraphs: [
    t("SiGENERA nasce per applicare l'Intelligenza Artificiale generativa e i Large Language Models (LLM) alla gestione, all'utilizzo e all'accesso alle informazioni nei sistemi informativi: generazione automatica di testo, accesso a basi di conoscenza e supporto alle decisioni.", 'SiGENERA was created to apply generative Artificial Intelligence and Large Language Models (LLMs) to how information is managed, used and accessed in information systems: automatic text generation, access to knowledge bases and decision support.'),
    t("L'obiettivo è sviluppare soluzioni che supportino le persone nelle attività quotidiane, semplificando l'accesso alla conoscenza e automatizzando processi complessi: dalle risposte alle domande di studenti e personale universitario alla sintesi dei verbali di riunione.", 'The aim is to build solutions that support people in their daily work, making knowledge easier to reach and automating complex processes: from answering questions from university students and staff to summarising meeting minutes.'),
  ],
};

export const SG_GOALS = [
  { title: t('Tecniche GenAI e LLM', 'GenAI and LLM techniques'), text: t('Identificare le tecniche di Generative AI e Large Language Models più adatte alle esigenze dei partner.', "Identify the Generative AI and Large Language Model techniques best suited to the partners' needs.") },
  { title: t('Chatbot Help Desk UNICAL', 'UNICAL Help Desk chatbot'), text: t("Un chatbot che aiuta gli utenti ad accedere alle informazioni e ai servizi dell'Università della Calabria.", 'A chatbot that helps users access information and services at the University of Calabria.') },
  { title: t('Generatore di codice', 'Code generator'), text: t('Un generatore di codice basato su modelli linguistici per sviluppare e mantenere i sistemi informativi.', 'A code generator based on language models to develop and maintain information systems.') },
  { title: t('Verbali automatici', 'Automatic minutes'), text: t('La generazione dei verbali di riunione con tecniche di AI, riducendo tempi e attività manuali.', 'Generating meeting minutes with AI techniques, cutting time and manual work.') },
];

/* I cinque work package. */
export const SG_WPS = [
  {
    n: 'WP1', icon: wp1, owner: 'UNICAL', title: t('Piattaforma SiGENERA', 'SiGENERA platform'),
    text: t('Analisi critica delle tecniche GenAI/LLM e realizzazione della piattaforma comune alle tre verticalizzazioni.', 'Critical analysis of GenAI/LLM techniques and development of the platform shared by the three vertical applications.'),
    acts: [
      t('Stato dell\'arte: fine-tuning, RAG, quantizzazione, test e correzione dei comportamenti indesiderati', 'State of the art: fine-tuning, RAG, quantisation, testing and correction of unwanted behaviour'),
      t('Piattaforma scalabile su GPU, con fine-tuning, interrogazione e prompting avanzato', 'A scalable GPU platform, with fine-tuning, querying and advanced prompting'),
    ],
  },
  {
    n: 'WP2', icon: wp2, owner: 'UNICAL', period: 'M7–M24', title: t('Help Desk universitario', 'University Help Desk'),
    text: t('La piattaforma applicata ai Servizi Didattici UNICAL (fino a 50.000 studenti): un chatbot che gestisce le richieste, risolve i problemi comuni e indirizza quelli complessi agli operatori.', 'The platform applied to UNICAL Teaching Services (up to 50,000 students): a chatbot that handles requests, solves common problems and passes complex ones to staff.'),
  },
  {
    n: 'WP3', icon: wp3, owner: 'Digiservice', period: 'M7–M24', title: t('Generazione di codice sorgente', 'Source code generation'),
    text: t("Modelli LLM che generano query e comandi per interrogare e controllare i sistemi informativi, applicati a TimeSheet Connect (Digiservice) e MyVisure (Tecnoinnovis).", 'LLMs that generate queries and commands to interrogate and control information systems, applied to TimeSheet Connect (Digiservice) and MyVisure (Tecnoinnovis).'),
    acts: [
      t('Modelli LLM per la generazione di query e comandi nei sistemi informativi', 'LLMs for generating queries and commands in information systems'),
      t('Moduli software che integrano i modelli nelle piattaforme, con metodologia Agile', 'Software modules that integrate the models into the platforms, using an Agile approach'),
    ],
  },
  {
    n: 'WP4', icon: wp4, owner: 'ID Technology', period: 'M7–M24', title: t('Verbali di riunione', 'Meeting minutes'),
    text: t('Generazione automatica dei verbali nella piattaforma EligoVote, con modelli specializzati e servizi per produrre e validare i verbali.', 'Automatic generation of minutes in the EligoVote platform, with specialised models and services to produce and validate them.'),
  },
  {
    n: 'WP5', icon: wp5, owner: 'Tecnoinnovis', period: 'M1–M24', title: t('Divulgazione dei risultati', 'Dissemination of results'),
    text: t('Workshop regionale, sito bilingue, pubblicazioni su riviste ICT e Fintech e almeno due conferenze internazionali in Paesi UE.', 'A regional workshop, a bilingual website, articles in ICT and Fintech journals and at least two international conferences in EU countries.'),
  },
];

export const SG_TRL = {
  from: { level: 'TRL 6', text: t('Prototipi già sviluppati e validati in ambiente rilevante.', 'Prototypes already developed and validated in a relevant environment.') },
  to: { level: 'TRL 8', text: t('Soluzioni complete e validate, pronte per applicazioni operative.', 'Complete, validated solutions, ready for operational use.') },
};

export const SG_S3_MAP = mapS3;
export const SG_S3 = [
  { title: t("AI per l'analisi dei dati", 'AI for data analysis'), text: t('Elaborazione di grandi quantità di dati con tecnologie di intelligenza artificiale.', 'Processing large amounts of data with artificial intelligence technologies.') },
  { title: t('Trasformazione digitale', 'Digital transformation'), text: t('Tecnologie innovative per migliorare processi, servizi e sistemi informativi.', 'Innovative technologies to improve processes, services and information systems.') },
  { title: t('Produzione automatica di documenti', 'Automatic document production'), text: t("L'AI generativa al servizio della documentazione.", 'Generative AI for producing and managing documentation.') },
];

export const SG_ROLE = {
  title: t('Impresa {capofila} e guida del WP3', '{Lead partner} and leader of WP3'),
  text: t("Digiservice coordina il progetto e guida il pacchetto di lavoro sulla generazione di codice. L'obiettivo è potenziare TimeSheet Connect con agenti digitali basati su AI generativa e LLM, capaci di interrogare il sistema a partire da richieste in linguaggio naturale.", 'Digiservice coordinates the project and leads the work package on code generation. The aim is to enhance TimeSheet Connect with digital agents based on generative AI and LLMs, able to query the system from natural-language requests.'),
  points: [
    { title: t('Coordinamento', 'Coordination'), text: t('Impresa capofila dell\'associazione di partner.', 'Lead company of the partnership.') },
    { title: t('WP3', 'WP3'), text: t('Modelli LLM e moduli software per TimeSheet Connect e MyVisure.', 'LLMs and software modules for TimeSheet Connect and MyVisure.') },
    { title: t('Formazione', 'Training'), text: t('Gli stagisti dell\'ITS CADMO coinvolti nello sviluppo, con formazione on the job.', 'ITS CADMO interns involved in development, with on-the-job training.') },
  ],
  note: t('Gli agenti digitali sono attività di ricerca in corso, non una funzione già disponibile in TimeSheet Connect.', 'Digital agents are ongoing research, not a feature already available in TimeSheet Connect.'),
};

export const SG_PARTNERS = [
  { name: 'ID Technology S.r.l.', url: 'https://www.eligo.social/', kind: t('Impresa', 'Company'), logo: logoId, text: t("Oltre vent'anni nella digitalizzazione dei processi decisionali, in particolare votazioni e assemblee. Nel progetto integra i servizi SiGENERA nel software EligoVote per la verbalizzazione automatica.", 'Over twenty years in digitising decision-making, especially votes and meetings. In the project it integrates SiGENERA services into the EligoVote software for automatic minutes.') },
  { name: 'Tecnoinnovis S.r.l.', url: 'https://tecnoinnovis.it/', kind: t('Impresa', 'Company'), logo: logoTecno, text: t('Sviluppo di software su misura e del software MyVisure, partner di Infocamere. Nel progetto lavora con Digiservice sul WP3 e guida la divulgazione dei risultati (WP5).', 'Custom software development and the MyVisure software, an Infocamere partner. In the project it works with Digiservice on WP3 and leads the dissemination of results (WP5).') },
  { name: t('Università della Calabria', 'University of Calabria'), url: 'https://www.unical.it/', kind: t('Organismo di ricerca', 'Research organisation'), logo: logoUnical, text: t('Le attività di ricerca sono condotte dal Dipartimento di Matematica e Informatica (DeMaCS) e dalla Macro Area Servizi Informatici e Tecnologici (ASIT), con un gruppo AI di oltre venti tra docenti e ricercatori.', 'Research is carried out by the Department of Mathematics and Computer Science (DeMaCS) and the IT and Technology Services Area (ASIT), with an AI group of more than twenty academics and researchers.') },
];

export const SG_COLLABORATORS = [
  { name: 'ICAR-CNR', url: 'https://www.icar.cnr.it/', text: t('Istituto di Calcolo e Reti ad Alte Prestazioni del CNR, sede di Rende: Machine Learning, AI e sistemi ad alte prestazioni.', 'The CNR High Performance Computing and Networking Institute, Rende branch: Machine Learning, AI and high-performance systems.') },
  { name: 'Revelis S.r.l.', url: 'https://www.revelis.eu/', text: t('PMI innovativa: soluzioni di AI con Big Data, Machine Learning, Deep Learning e ragionamento automatico.', 'Innovative SME: AI solutions using Big Data, Machine Learning, Deep Learning and automated reasoning.') },
];
