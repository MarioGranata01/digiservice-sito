import { t } from '../lib/i18n.js';
import imgCorsi from '../assets/prodotti/scadenzario/corsi.png';
import imgDipendente from '../assets/prodotti/scadenzario/dipendente-corsi-ritaglio.png';
import imgHero from '../assets/prodotti/scadenzario/dashboard-scadenze.png';
import imgDashboard from '../assets/prodotti/scadenzario/dashboard-ritaglio.png';

/*
 * Contenuti della pagina Scadenzario.
 * Fonte: testi forniti da Digiservice (dicembre 2026). Il prodotto non ha un sito ufficiale:
 * l'unica azione è la richiesta di una demo. Niente prezzi.
 *
 * Le tre sezioni usano screenshot reali (assets/prodotti/scadenzario/) con nomi, aziende, corsi e numeri INVENTATI:
 * ritoccati a partire dagli originali, che restano in _originali/ (ignorata da git, non pubblicare).
 * Anche l'immagine in apertura è un ritaglio della dashboard (dashboard-scadenze.png).
 */

export const SC_HERO = {
  title: t('Scadenzario: la formazione obbligatoria dei tuoi clienti, {sempre in regola}.', "Scadenzario: your clients' mandatory training, {always compliant}."),
  lead: t(
    'Aziende, dipendenti, corsi e attestati in un unico archivio. Scadenzario calcola da solo quando ogni corso va rinnovato e ti mostra in anticipo chi deve ripeterlo.',
    'Companies, employees, courses and certificates in a single archive. Scadenzario works out when each course needs renewing and shows you in advance who has to repeat it.',
  ),
  image: imgHero,
  imageAlt: t('Il riquadro dei corsi in scadenza nella dashboard di Scadenzario', 'The expiring courses panel on the Scadenzario dashboard'),
};

/* Il problema, in poche righe: compare nell'apertura, sotto la descrizione */
export const SC_STATEMENT = {
  text: t(
    'Seguire la formazione di decine di aziende con fogli Excel, promemoria e cartelle sparse vuol dire rischiare di perdere una scadenza. E una scadenza persa {può costare cara}: un lavoratore non formato, una sanzione durante un controllo, un cliente insoddisfatto.',
    'Tracking the training of dozens of companies with Excel sheets, reminders and scattered folders means risking a missed deadline. And a missed deadline {can be costly}: an untrained worker, a fine at an inspection, a dissatisfied client.',
  ),
};

/*
 * I vantaggi, raccontati uno per uno accanto a un'anteprima dell'interfaccia.
 * ui: { kind: 'shot', src, alt } = screenshot reale con dati INVENTATI (originali in assets/prodotti/scadenzario/_originali, non pubblicare)
 */
export const SC_WHY = [
  {
    label: t('Nessuna scadenza dimenticata', 'No forgotten deadlines'),
    title: t('La scadenza {si calcola da sola}', 'The deadline {works itself out}'),
    text: t(
      "Per ogni corso indichi una volta la validità: uno, due, tre o cinque anni, oppure i mesi che servono. Poi basta registrare la data in cui il dipendente l'ha conseguito. Scadenzario fa il conto e, quando il rinnovo si avvicina, lo porta in dashboard con largo anticipo. Niente calendari, niente fogli di calcolo.",
      'For each course you set its validity once: one, two, three or five years, or whatever number of months it needs. Then you just record the date the employee completed it. Scadenzario does the maths and, as the renewal approaches, brings it to the dashboard well in advance. No calendars, no spreadsheets.',
    ),
    ui: { kind: 'shot', src: imgCorsi, alt: t('Il catalogo dei corsi di Scadenzario, con la validità di ciascuno', 'The Scadenzario course catalogue, with the validity of each course') },
  },
  {
    label: t('Tutto in un unico posto', 'Everything in one place'),
    title: t('Ogni lavoratore, {la sua storia formativa}', 'Every worker, {their training history}'),
    text: t(
      "Aziende, dipendenti, corsi e attestati non sono più sparsi tra file e cartelle. Ogni lavoratore ha la sua scheda, con il rapporto di lavoro, i corsi frequentati e i relativi attestati. Così, quando arriva un'ispezione o un cliente chiede un documento, lo ritrovi in pochi secondi.",
      'Companies, employees, courses and certificates are no longer scattered across files and folders. Every worker has their own record, with their employment details, the courses they have taken and the related certificates. So when an inspection comes or a client asks for a document, you find it in seconds.',
    ),
    ui: { kind: 'shot', src: imgDipendente, alt: t('La scheda dei corsi di un dipendente, con data di conseguimento, scadenza e attestato', 'A single employee\'s course record, with completion date, expiry and certificate') },
  },
  {
    label: t('Più opportunità commerciali', 'More business opportunities'),
    title: t('Ogni scadenza è {un corso da proporre}', 'Every deadline is {a course to offer}'),
    text: t(
      "Per chi fa formazione, sapere in anticipo chi deve rinnovare vuol dire proporre il corso al momento giusto. Filtri le scadenze dei prossimi mesi per azienda, raggruppi più rinnovi in un'unica sessione e arrivi dal cliente prima che sia lui a chiamarti. Anche con centinaia di aziende e migliaia di dipendenti.",
      "For training providers, knowing in advance who needs to renew means offering the course at the right time. You filter the coming months' deadlines by company, group several renewals into a single session and reach the client before they have to call you. Even with hundreds of companies and thousands of employees.",
    ),
    ui: { kind: 'shot', src: imgDashboard, alt: t('La dashboard di Scadenzario con i corsi in scadenza nei prossimi 120 giorni', 'The Scadenzario dashboard with courses expiring in the next 120 days') },
  },
];

/* Per chi è, e i vantaggi pratici, raccontati in prosa */
export const SC_FOR = {
  label: t('Per chi è', "Who it's for"),
  title: t('Per chi segue la formazione {di tante persone}', "For those who manage {many people's training}"),
  text: t(
    'Scadenzario nasce per i consulenti e gli enti di formazione che erogano corsi a molte aziende, per gli studi di consulenza del lavoro e della sicurezza che seguono gli adempimenti dei loro clienti, per RSPP e HSE manager di aziende con molti dipendenti o più sedi, e per gli uffici del personale che vogliono tenere aggiornato il proprio organico.',
    "Scadenzario is built for consultants and training providers who deliver courses to many companies, for employment and safety consultancies that look after their clients' compliance, for RSPPs and HSE managers in companies with many employees or several sites, and for HR departments that want to keep their own staff up to date.",
  ),
  more: t(
    "Funziona dal browser: non c'è niente da installare e lo usi da qualsiasi postazione. Filtri, ordinamenti e schede di dettaglio rendono veloce anche la ricerca più specifica.",
    'It works in the browser: there is nothing to install and you can use it from any workstation. Filters, sorting and detail pages make even the most specific search quick.',
  ),
};
