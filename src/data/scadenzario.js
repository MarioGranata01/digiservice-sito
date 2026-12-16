import { t } from '../lib/i18n.js';

/*
 * Contenuti della pagina Scadenzario.
 * Fonte: testi forniti da Digiservice (dicembre 2026). Il prodotto non ha un sito ufficiale:
 * l'unica azione è la richiesta di una demo. Niente prezzi né screenshot finché non vengono forniti.
 *
 * Al posto degli screenshot la pagina mostra piccole anteprime dell'interfaccia disegnate in HTML.
 * Nomi di persone e aziende nelle anteprime sono INVENTATI, solo d'esempio: quando arriveranno
 * gli screenshot veri, sostituirle (vedi showcaseRows in components/product.js).
 */

export const SC_HERO = {
  title: t('Scadenzario: la formazione obbligatoria dei tuoi clienti, {sempre in regola}.', "Scadenzario: your clients' mandatory training, {always compliant}."),
  lead: t(
    'Aziende, dipendenti, corsi e attestati in un unico archivio. Scadenzario calcola da solo quando ogni corso va rinnovato e ti mostra in anticipo chi deve ripeterlo.',
    'Companies, employees, courses and certificates in a single archive. Scadenzario works out when each course needs renewing and shows you in advance who has to repeat it.',
  ),
};

/* Anteprima in apertura: la dashboard con i corsi in scadenza entro 30 giorni */
export const SC_HERO_UI = {
  title: t('In scadenza entro 30 giorni', 'Expiring within 30 days'),
  rows: [
    { name: 'Giulia Bianchi', course: t('Formazione preposti', 'Supervisor training'), company: 'Alfa Costruzioni', when: t('tra 6 giorni', 'in 6 days'), urgent: true },
    { name: 'Marco Esposito', course: 'HACCP', company: 'Beta Alimentari', when: t('tra 11 giorni', 'in 11 days'), urgent: true },
    { name: 'Sara Greco', course: t('Formazione specifica, rischio alto', 'Specific training, high risk'), company: 'Alfa Costruzioni', when: t('tra 19 giorni', 'in 19 days') },
    { name: 'Luca Romano', course: t('Diisocianati, livello base', 'Diisocyanates, basic level'), company: 'Gamma Vernici', when: t('tra 27 giorni', 'in 27 days') },
  ],
  foot: t('Tutte le scadenze dei prossimi 120 giorni', 'All deadlines for the next 120 days'),
};

/* Il problema, in una frase sola */
export const SC_STATEMENT = {
  label: t('Perché nasce', 'Why it exists'),
  text: t(
    'Seguire la formazione di decine di aziende con fogli Excel, promemoria e cartelle sparse vuol dire rischiare di perdere una scadenza. E una scadenza persa {può costare cara}: un lavoratore non formato, una sanzione durante un controllo, un cliente insoddisfatto.',
    'Tracking the training of dozens of companies with Excel sheets, reminders and scattered folders means risking a missed deadline. And a missed deadline {can be costly}: an untrained worker, a fine at an inspection, a dissatisfied client.',
  ),
};

/*
 * I vantaggi, raccontati uno per uno accanto a un'anteprima dell'interfaccia.
 * ui.kind: 'calc' (calcolo della scadenza) | 'person' (scheda dipendente) | 'list' (elenco scadenze filtrato)
 */
export const SC_WHY = [
  {
    label: t('Nessuna scadenza dimenticata', 'No forgotten deadlines'),
    title: t('La scadenza {si calcola da sola}', 'The deadline {works itself out}'),
    text: t(
      "Per ogni corso indichi una volta la validità: uno, due, tre o cinque anni, oppure i mesi che servono. Poi basta registrare la data in cui il dipendente l'ha conseguito. Scadenzario fa il conto e, quando il rinnovo si avvicina, lo porta in dashboard con largo anticipo. Niente calendari, niente fogli di calcolo.",
      'For each course you set its validity once: one, two, three or five years, or whatever number of months it needs. Then you just record the date the employee completed it. Scadenzario does the maths and, as the renewal approaches, brings it to the dashboard well in advance. No calendars, no spreadsheets.',
    ),
    ui: {
      kind: 'calc',
      course: t('Formazione preposti', 'Supervisor training'),
      person: 'Giulia Bianchi · Alfa Costruzioni',
      validityLabel: t('Validità', 'Validity'),
      validity: [t('1 anno', '1 year'), t('2 anni', '2 years'), t('3 anni', '3 years'), t('5 anni', '5 years'), t('mesi', 'months')],
      selected: 1,
      doneLabel: t('Conseguito il', 'Completed on'),
      done: t('14 feb 2025', '14 Feb 2025'),
      dueLabel: t('Scade il', 'Expires on'),
      due: t('14 feb 2027', '14 Feb 2027'),
    },
  },
  {
    label: t('Tutto in un unico posto', 'Everything in one place'),
    title: t('Ogni lavoratore, {la sua storia formativa}', 'Every worker, {their training history}'),
    text: t(
      "Aziende, dipendenti, corsi e attestati non sono più sparsi tra file e cartelle. Ogni lavoratore ha la sua scheda, con il rapporto di lavoro, i corsi frequentati e i relativi attestati. Così, quando arriva un'ispezione o un cliente chiede un documento, lo ritrovi in pochi secondi.",
      'Companies, employees, courses and certificates are no longer scattered across files and folders. Every worker has their own record, with their employment details, the courses they have taken and the related certificates. So when an inspection comes or a client asks for a document, you find it in seconds.',
    ),
    ui: {
      kind: 'person',
      name: 'Giulia Bianchi',
      meta: t('Alfa Costruzioni · Preposto · Tempo indeterminato', 'Alfa Costruzioni · Supervisor · Permanent contract'),
      courses: [
        { course: t('Formazione preposti', 'Supervisor training'), due: t('scade il 14 feb 2027', 'expires 14 Feb 2027'), file: 'attestato-preposti.pdf', urgent: true },
        { course: t('Formazione specifica, rischio alto', 'Specific training, high risk'), due: t('scade il 9 mar 2029', 'expires 9 Mar 2029'), file: 'attestato-rischio-alto.pdf' },
      ],
    },
  },
  {
    label: t('Più opportunità commerciali', 'More business opportunities'),
    title: t('Ogni scadenza è {un corso da proporre}', 'Every deadline is {a course to offer}'),
    text: t(
      "Per chi fa formazione, sapere in anticipo chi deve rinnovare vuol dire proporre il corso al momento giusto. Filtri le scadenze dei prossimi mesi per azienda, raggruppi più rinnovi in un'unica sessione e arrivi dal cliente prima che sia lui a chiamarti. Anche con centinaia di aziende e migliaia di dipendenti.",
      "For training providers, knowing in advance who needs to renew means offering the course at the right time. You filter the coming months' deadlines by company, group several renewals into a single session and reach the client before they have to call you. Even with hundreds of companies and thousands of employees.",
    ),
    ui: {
      kind: 'list',
      title: t('Prossimi 120 giorni', 'Next 120 days'),
      filter: 'Alfa Costruzioni',
      rows: [
        { name: 'Giulia Bianchi', course: t('Formazione preposti', 'Supervisor training'), when: t('14 feb', '14 Feb'), urgent: true },
        { name: 'Sara Greco', course: t('Formazione specifica, rischio alto', 'Specific training, high risk'), when: t('27 feb', '27 Feb') },
        { name: 'Paolo Ricci', course: t('Formazione specifica, rischio alto', 'Specific training, high risk'), when: t('3 mar', '3 Mar') },
        { name: 'Anna Conti', course: t('Formazione preposti', 'Supervisor training'), when: t('22 mar', '22 Mar') },
      ],
    },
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
