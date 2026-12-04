import { t } from '../lib/i18n.js';
import { todo } from '../components/text.js';

/*
 * Contenuti della pagina «Chi siamo» (pages/azienda/chi-siamo.js).
 * Qui confluiscono anche Missione e valori (i valori sono in data/values.js) e Formazione e innovazione.
 */

/* Foto in apertura: basta copiare in src/assets/azienda/ un file chiamato chi-siamo.jpg (circa 200 KB) */
const photos = import.meta.glob('../assets/azienda/chi-siamo.{jpg,jpeg,png,webp}', { eager: true, import: 'default' });
export const ABOUT_PHOTO = Object.values(photos)[0];
export const ABOUT_PHOTO_HINT = t("Il team al lavoro in ufficio, a Rende", 'The team at work in the Rende office');

export const MISSION = t(
  'Crediamo che la tecnologia renda le imprese più efficienti solo se nasce dalle esigenze di chi la usa: per questo costruiamo soluzioni su misura e restiamo accanto ai clienti fino ai risultati.',
  'We believe technology only makes businesses more efficient when it is born from the needs of the people who use it. That is why we build custom solutions and stay alongside our clients all the way to results.',
);

export const HISTORY = [
  ['2022', t('Nasce Digiservice', 'Digiservice is founded')],
  ['2023', t(`TimeSheet Connect entra in Digiservice ${todo('[DA VERIFICARE: data esatta]')}`, `TimeSheet Connect joins Digiservice ${todo('[DA VERIFICARE: data esatta]')}`)],
  ['2025', t('Avvio del progetto SiGENERA', 'The SiGENERA project starts')],
  ['2026', t('SiGENERA presentato a HYDRA 2026, Klagenfurt (8 settembre)', 'SiGENERA presented at HYDRA 2026, Klagenfurt (8 September)')],
];

export const STORY = t(
  "Nati dall'esperienza decennale dei nostri professionisti nello sviluppo software, siamo cresciuti verso cloud, dati, cyber security e intelligenza artificiale. Oggi guidiamo il progetto di ricerca SiGENERA.",
  "Born from our professionals' ten years of experience in software development, we have grown into cloud, data, cyber security and artificial intelligence. Today we lead the SiGENERA research project.",
);

export const APPROACH = [
  { title: t('Capire', 'Understand'), text: t('Analizziamo il contesto e le esigenze del cliente.', "We analyse the context and the client's needs.") },
  { title: t('Progettare', 'Design'), text: t('Definiamo architettura e roadmap sugli obiettivi di business.', 'We define the architecture and roadmap around business goals.') },
  { title: t('Costruire', 'Build'), text: t('Sviluppiamo con metodo agile e testiamo a ogni passo.', 'We develop with agile methods and test at every step.') },
  { title: t('Far evolvere', 'Evolve'), text: t('Manutenzione, evoluzione e supporto nel tempo.', 'Maintenance, improvement and long-term support.') },
];

/* Ex pagina «Formazione e innovazione», in breve. link: id pagina + etichetta */
export const TRAINING = [
  {
    title: t('La formazione del team', 'Team training'),
    text: t('Piani di formazione continua per profili junior e senior.', 'Continuous learning plans for junior and senior profiles.'),
    note: todo('[DA FORNIRE: corsi, certificazioni ottenute, ore annue]'),
  },
  {
    title: t('Innovazione e ricerca', 'Innovation & research'),
    text: t("Progetti di ricerca con università e imprese: in SiGENERA siamo capofila con l'Università della Calabria.", 'Research projects with universities and companies: in SiGENERA we lead a network with the Università della Calabria.'),
    link: ['sigenera', t('Il progetto SiGENERA', 'The SiGENERA project')],
  },
  {
    title: t('Community e università', 'Community & universities'),
    text: t('Eventi come AWS Summit Milano 2023 e Come to Code 2023, e collaborazioni per tesi universitarie.', 'Events such as AWS Summit Milano 2023 and Come to Code 2023, and collaborations on university theses.'),
    link: ['eventi', t('Tutti gli eventi', 'All events')],
  },
];

export const SKILLS = [
  [t('Sviluppo software', 'Software development'), 'Java, Spring, .NET Core, Node.js, Angular, React, Flutter, Android'],
  ['Cloud', 'AWS, Microsoft Azure, Google Cloud, Kubernetes'],
  [t('Dati', 'Data'), t('Pipeline ETL/ELT, dashboard, Hadoop', 'ETL/ELT pipelines, dashboards, Hadoop')],
  ['DevOps', 'CI/CD, Terraform, Ansible, Docker'],
  ['Testing', 'Selenium'],
  [t('Cyber security e AI', 'Cyber security & AI'), t('VAPT, IAM, SIEM/SOC · chatbot, agenti, LLM', 'VAPT, IAM, SIEM/SOC · chatbots, agents, LLMs')],
];
