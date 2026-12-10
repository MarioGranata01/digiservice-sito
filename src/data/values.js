import { t } from '../lib/i18n.js';
/*
 * Valori di Digiservice: un unico elenco per tutto il sito (fonte: pagina chi-siamo del sito attuale).
 * short: una riga, per la home («Chi siamo» in breve) · text: descrizione, per la pagina «Missione e valori».
 */
export const VALUES = [
  {
    title: t('Innovazione', 'Innovation'),
    short: t('La tecnologia come motore di efficienza.', 'Technology as a driver of efficiency.'),
    text: t('Per noi la tecnologia è il motore di efficienza e produttività. Seguiamo da vicino cloud, dati e intelligenza artificiale per portare ai clienti soluzioni nuove, ma solo quando servono davvero.', 'For us, technology is the engine of efficiency and productivity. We keep a close eye on cloud, data and artificial intelligence to bring new solutions to our clients, but only when they genuinely help.'),
  },
  {
    title: t('Formazione', 'Training'),
    short: t('Un team che si aggiorna ogni giorno.', 'A team that keeps learning every day.'),
    text: t("Crediamo nella crescita personale e nell'aggiornamento continuo di tutto il team: studiamo, sperimentiamo e condividiamo ciò che impariamo per affrontare sfide sempre nuove.", 'We believe in personal growth and continuous learning for the whole team: we study, experiment and share what we learn to take on ever-new challenges.'),
  },
  {
    title: t('Integrità', 'Integrity'),
    short: t('Onestà, etica e responsabilità.', 'Honesty, ethics and accountability.'),
    text: t('Operiamo con onestà, etica e responsabilità in ogni aspetto del lavoro: impegni chiari, comunicazione trasparente e rispetto dei dati che ci vengono affidati.', 'We act with honesty, ethics and accountability in every aspect of our work: clear commitments, open communication and respect for the data entrusted to us.'),
  },
  {
    title: t('Eccellenza', 'Excellence'),
    short: t('Qualità in ogni fase del lavoro.', 'Quality at every stage of the work.'),
    text: t("Curiamo la qualità in ogni fase, dall'analisi al rilascio: soluzioni solide, costruite sulle esigenze di ogni cliente e pensate per durare nel tempo.", "We care about quality at every stage, from analysis to release: robust solutions, built around each client's needs and designed to last."),
  },
];
