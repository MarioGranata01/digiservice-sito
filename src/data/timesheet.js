import { t } from '../lib/i18n.js';
import appMobile from '../assets/prodotti/timesheet/app-mobile.png';
import planner from '../assets/prodotti/timesheet/planner-giornaliero.png';
import commesse from '../assets/prodotti/timesheet/gestione-commesse.png';

/*
 * Contenuti della pagina TimeSheet Connect Cloud.
 * Fonte di testi e immagini: il sito ufficiale del prodotto, gestione-dipendenti.it (home, Piani, FAQ),
 * ripresi e riordinati. Immagini in src/assets/prodotti/timesheet/ (screenshot dal sito ufficiale).
 * La prova gratuita non viene proposta: le azioni sono «Richiedi una demo» e «Sito ufficiale».
 */

export const TS_HERO = {
  title: t("TimeSheet Connect Cloud: {presenze} e personale in un'unica piattaforma.", 'TimeSheet Connect Cloud: {attendance} and staff in a single platform.'),
  lead: t(
    "Il software per la gestione dei dipendenti che riunisce timbrature, ore sulle commesse, ferie e permessi, turni, note spese e documenti. Niente più fogli di calcolo ed e-mail: i dati sono allineati e pronti per le paghe, e per i cantieri ci sono badge digitali e controllo degli accessi.",
    'Employee management software that brings together clock-ins, hours on jobs, holidays and leave, shifts, expense claims and documents. No more spreadsheets and e-mails: data stays aligned and ready for payroll, and construction sites get digital badges and access control.',
  ),
  image: appMobile,
  imageAlt: t("L'app mobile di TimeSheet Connect su più smartphone", 'The TimeSheet Connect mobile app on several smartphones'),
};

export const TS_PROBLEMS = [
  { title: t('Assenze e turni tra fogli ed e-mail', 'Absences and shifts in spreadsheets and e-mails'), text: t('Ferie, permessi e turni si coordinano con fogli di calcolo, e-mail e messaggi, con ore perse in attività manuali.', 'Holidays, leave and shifts are coordinated through spreadsheets, e-mails and messages, wasting hours on manual work.') },
  { title: t('Ore sulle commesse da ricostruire', 'Hours on jobs to piece together'), text: t('A fine mese è difficile sapere quante ore sono state lavorate su ogni commessa e quanto è costata.', "At the end of the month it's hard to know how many hours went into each job and what it cost.") },
  { title: t('Calcoli manuali per le paghe', 'Manual payroll calculations'), text: t('Presenze, programmazione e contabilità richiedono passaggi a mano prima di arrivare alle retribuzioni.', 'Attendance, scheduling and accounting need manual steps before payroll can be run.') },
  { title: t('Chi entra in cantiere', 'Who is on site'), text: t('Sapere chi è entrato, con quale badge e per conto di quale impresa, anche nei subappalti.', 'Knowing who came in, with which badge and on behalf of which company, subcontractors included.') },
];

/* Il gestionale web: screenshot reali con spiegazione */
export const TS_SCREENS = [
  {
    image: planner,
    alt: t('Il planner giornaliero di TimeSheet Connect', 'The TimeSheet Connect daily planner'),
    label: t('Planner giornaliero', 'Daily planner'),
    title: t('Ogni giornata, {a colpo d\'occhio}', 'Every day, {at a glance}'),
    text: t("Ogni dipendente registra le ore sulle commesse giorno per giorno; ferie, permessi e malattie compaiono nello stesso calendario. Il responsabile approva, e il monte ore del mese è sempre visibile.", "Each employee records hours on jobs day by day; holidays, leave and sick days appear in the same calendar. Managers approve, and the month's hours are always in view."),
    points: [
      t('Ore per commessa, con approvazione', 'Hours per job, with approval'),
      t('Ferie, permessi e malattie nel calendario', 'Holidays, leave and sick days in the calendar'),
      t('Richieste di buoni pasto e trasferte', 'Meal voucher and business trip requests'),
      t('Ore minime e ore registrate del mese', 'Minimum and recorded hours for the month'),
    ],
  },
  {
    image: commesse,
    alt: t('Il report budget di una commessa in TimeSheet Connect', 'The budget report for a job in TimeSheet Connect'),
    label: t('Gestione commesse', 'Job management'),
    title: t('Le commesse {sotto controllo}', 'Jobs {under control}'),
    text: t("Per ogni commessa trovi team, spese, riepilogo delle ore e l'andamento del budget: budget totale e residuo, spese e costi del personale in un unico grafico. Per i cantieri, anche la catena di subappalto e il tornello.", 'For each job you see the team, expenses, an hours summary and how the budget is tracking: total and remaining budget, expenses and staff costs in one chart. For construction sites, the subcontracting chain and turnstile too.'),
    points: [
      t('Budget totale e residuo', 'Total and remaining budget'),
      t('Spese e costi del personale', 'Expenses and staff costs'),
      t('Riepilogo delle ore del team', 'Team hours summary'),
      t('Catena di subappalto e tornello di cantiere', 'Subcontracting chain and site turnstile'),
    ],
  },
];

/*
 * Cantieri: funzioni dedicate (piano Cantiere Pro) e riferimenti normativi sulla tessera di riconoscimento.
 * Fonti normative: D.Lgs. 81/2008 (artt. 18, 20, 21, 26), Legge 136/2010 (art. 5), D.L. 159/2025 (art. 3).
 * Stato a dicembre 2026: il decreto attuativo del badge con codice anticontraffazione non risulta ancora pubblicato
 * (Circolare INL 1/2026). Aggiornare questi testi quando uscirà. Da far verificare a un consulente prima della pubblicazione.
 */
export const TS_SITE = {
  label: t('Per i cantieri', 'For construction sites'),
  title: t('Chi entra in cantiere, {sempre sotto controllo}', 'Who is on site, {always under control}'),
  text: t(
    "Con il piano Cantiere Pro, TimeSheet Connect diventa lo strumento per gestire gli accessi in cantiere: ogni lavoratore ha un badge digitale con QR code univoco, ingressi e uscite si registrano con una scansione e per ogni cantiere sai quali imprese sono presenti e a quale livello di subappalto.",
    'With the Cantiere Pro plan, TimeSheet Connect becomes the tool for managing site access: every worker has a digital badge with a unique QR code, entries and exits are logged with a scan, and for each site you know which companies are present and at what subcontracting level.',
  ),
  features: [
    { title: t('Badge digitale', 'Digital badge'), text: t('Creato in automatico per ogni lavoratore, con QR code univoco.', 'Generated automatically for every worker, with a unique QR code.') },
    { title: t('Controllo accessi', 'Access control'), text: t('Ingressi e uscite registrati con la scansione del QR, anche da tornelli geolocalizzati.', 'Entries and exits logged by scanning the QR code, geolocated turnstiles included.') },
    { title: t('Verifica immediata', 'Instant check'), text: t('Con una scansione sai subito se il badge è valido.', 'One scan tells you straight away whether a badge is valid.') },
    { title: t('Catena di subappalto', 'Subcontracting chain'), text: t('Imprese e livelli di subappalto tracciati per ogni cantiere.', 'Companies and subcontracting levels tracked for each site.') },
    { title: t('Veicoli e documenti', 'Vehicles and documents'), text: t('Mezzi e documentazione di cantiere nello stesso posto.', 'Site vehicles and documentation in one place.') },
    { title: t('Dati per le commesse', 'Data for jobs'), text: t('Le presenze in cantiere alimentano ore e costi della commessa.', 'Site attendance feeds into job hours and costs.') },
  ],
  normsTitle: t('Cosa dice la norma', 'What the law says'),
  norms: [
    { ref: t('D.Lgs. 81/2008, artt. 18, 20, 21 e 26', 'Legislative Decree 81/2008, Articles 18, 20, 21 and 26'), text: t('Nei lavori in appalto e subappalto chi opera in cantiere deve esporre una tessera di riconoscimento con fotografia, generalità e datore di lavoro.', 'In contracted and subcontracted work, everyone on site must display an identification card with photo, personal details and employer.') },
    { ref: t('Legge 136/2010, art. 5', 'Law 136/2010, Article 5'), text: t('La tessera riporta anche la data di assunzione e, in caso di subappalto, la relativa autorizzazione.', 'The card must also show the hiring date and, for subcontracting, the related authorisation.') },
    { ref: t('D.L. 159/2025, art. 3', 'Decree-Law 159/2025, Article 3'), text: t('Introduce il badge di cantiere con codice univoco anticontraffazione, anche in formato digitale. Le modalità saranno definite da un decreto attuativo.', 'Introduces the site badge with a unique anti-counterfeiting code, in digital form too. The details will be set by an implementing decree.') },
  ],
  normsNote: t('Riferimenti indicativi: verifica sempre la normativa in vigore.', 'For guidance only: always check the legislation in force.'),
};

/* App per i dipendenti: voci ricavate dalle schermate dell'app sul sito ufficiale */
export const TS_APP = {
  title: t('Un\'app per {ogni dipendente}', 'An app for {every employee}'),
  text: t("Con l'app mobile i dipendenti accedono in modo rapido ai servizi dell'azienda direttamente dal proprio telefono, e gestiscono in autonomia le proprie informazioni.", "With the mobile app, employees get quick access to company services straight from their phones, and manage their own information independently."),
  points: [
    t('Timbratura geolocalizzata', 'Geolocated clock-in'),
    t('Storico delle proprie timbrature', 'History of their own clock-ins'),
    t('Note spese, con lo stato di ogni richiesta', 'Expense claims, with the status of each request'),
    t('Documenti personali e buste paga', 'Personal documents and payslips'),
    t('Ferie e permessi residui', 'Remaining holidays and leave'),
    t('Accesso con autenticazione a due fattori', 'Sign-in with two-factor authentication'),
  ],
  stores: [t('Disponibile su Google Play (Android)', 'Available on Google Play (Android)'), t('Disponibile su App Store (iOS)', 'Available on the App Store (iOS)')],
};

export const TS_AUDIENCES = [
  [t('Aziende e titolari', 'Companies and owners'), t("Un'unica fonte per presenze, commesse e costi del personale; meno passaggi manuali; nessuna installazione né manutenzione tecnica grazie alla versione cloud gestita.", 'A single source for attendance, jobs and staff costs; fewer manual steps; no installation or technical maintenance thanks to the managed cloud version.')],
  [t('Responsabili HR', 'HR managers'), t("Ferie, permessi, turni e documenti nello stesso posto; i dipendenti operano in autonomia dall'app.", 'Holidays, leave, shifts and documents in one place; employees manage things independently from the app.')],
  [t('Amministrazione', 'Administration'), t('Ore e presenze esportabili per le paghe con un clic; note spese con flusso di approvazione; cedolini e documenti archiviati.', 'Hours and attendance exportable for payroll in one click; expense claims with approval workflow; payslips and documents archived.')],
  [t('Consulenti del lavoro', 'Payroll consultants'), t('Dati di presenza ordinati, in report mensili personalizzabili; con il piano Deluxe, esportazioni custom e caricamento automatizzato delle buste paga.', 'Well-organised attendance data in customisable monthly reports; with the Deluxe plan, custom exports and automated payslip upload.')],
  [t('Imprese edili e cantieri', 'Construction companies and sites'), t('Badge con QR, controllo degli accessi e tracciamento dei subappalti, con il piano Cantiere Pro.', 'QR badges, access control and subcontractor tracking, with the Cantiere Pro plan.')],
  [t('Dipendenti', 'Employees'), t('App per Android e iOS per timbrare e consultare le proprie informazioni.', 'Android and iOS app to clock in and view their own information.')],
];
