import { t } from '../lib/i18n.js';

/*
 * Contenuti della pagina Scadenzario.
 * Il prodotto non ha un sito ufficiale: i testi sviluppano solo ciò che sappiamo (la descrizione usata in home,
 * src/data/products.js): scadenze, progetti e attività, notifiche sulle scadenze imminenti, visualizzazione semplice.
 * Niente prezzi, piattaforme o integrazioni finché non vengono confermati. Nessuna immagine per ora.
 */

export const SC_HERO = {
  title: t('Scadenzario: {scadenze}, progetti e attività sotto controllo.', 'Scadenzario: {deadlines}, projects and tasks under control.'),
  lead: t(
    'Gestisci e monitora facilmente scadenze, progetti e attività. Organizza i tuoi impegni, ricevi notifiche sulle scadenze imminenti e tieni tutto sotto controllo con una visualizzazione semplice e intuitiva.',
    'Easily manage and monitor deadlines, projects and tasks. Organise your commitments, get notified of upcoming deadlines and keep everything under control with a simple, intuitive view.',
  ),
};

export const SC_FEATURES = [
  { title: t('Tutte le scadenze in un posto', 'Every deadline in one place'), text: t('Le date da rispettare raccolte e consultabili in un unico strumento.', 'The dates to meet gathered and viewable in a single tool.') },
  { title: t('Progetti e attività organizzati', 'Organised projects and tasks'), text: t('Impegni, progetti e attività ordinati, per sapere sempre cosa fare e quando.', 'Commitments, projects and tasks in order, so you always know what to do and when.') },
  { title: t('Notifiche in anticipo', 'Advance notifications'), text: t('Un avviso sulle scadenze imminenti, prima che diventino urgenti.', 'A notification about upcoming deadlines, before they become urgent.') },
  { title: t('Una vista semplice', 'A simple view'), text: t('Una visualizzazione chiara e intuitiva per tenere tutto sotto controllo.', 'A clear, intuitive view to keep everything under control.') },
];
