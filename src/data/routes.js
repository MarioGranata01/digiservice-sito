import { t } from '../lib/i18n.js';
import { SERVICES, SERVICE_IDS } from './services.js';

/*
 * Elenco di tutte le pagine: id (usato nell'URL #id), titolo, URL previsto su WordPress
 * e sezione del menu principale da evidenziare.
 * Il contenuto di ogni pagina è in src/pages (registrato in src/pages/index.js).
 */
/* URL inglese previsto: stesso percorso con il prefisso /en (gli slug si potranno tradurre in WordPress). */
const page = (id, title, url, section = id) => ({ id, title, url, urlEn: url ? `/en${url}` : '', section });

export const ROUTES = [
  page('home', 'Home', '/'),
  page('chi-siamo', t('Chi siamo', 'About us'), '/chi-siamo/', 'azienda'),
  ...SERVICES.map((s) => page(s.id, s.title, s.url, 'servizi')),
  page('timesheet-connect-cloud', 'TimeSheet Connect Cloud', '/prodotti/timesheet-connect-cloud/', 'prodotti'),
  page('archiviart', 'Archiviart', '/prodotti/archiviart/', 'prodotti'),
  page('scadenzario', 'Scadenzario', '/prodotti/scadenzario/', 'prodotti'),
  page('sigenera', 'SiGENERA', '/progetti/sigenera/', 'progetti'),
  page('blog', 'Blog', '/blog/', 'news-eventi'),
  page('eventi', t('Eventi', 'Events'), '/eventi/', 'news-eventi'),
  page('posizioni-aperte', t('Posizioni aperte', 'Open positions'), '/lavora-con-noi/', 'lavora-con-noi'),
  page('contatti', t('Contatti', 'Contact'), '/contatti/'),
  page('mappa', t('Mappa del sito', 'Sitemap'), '', null),
];

const byId = Object.fromEntries(ROUTES.map((r) => [r.id, r]));
export const getRoute = (id) => byId[id];
export const pageTitle = (id) => byId[id]?.title ?? id;

/* Raggruppamenti usati da menu, footer e mappa del sito.
 * Un gruppo senza una pagina con il proprio id nel menu apre solo la tendina: le voci del menu
 * (Azienda, Servizi, Prodotti, Progetti, News ed eventi, Lavora con noi) non hanno una pagina «indice». */
export const GROUPS = [
  { id: 'home', title: 'Home', pages: ['home'] },
  { id: 'azienda', title: t('Azienda', 'Company'), pages: ['chi-siamo'] },
  { id: 'servizi', title: t('Servizi', 'Services'), pages: SERVICE_IDS },
  { id: 'prodotti', title: t('Prodotti', 'Products'), pages: ['timesheet-connect-cloud', 'archiviart', 'scadenzario'] },
  { id: 'progetti', title: t('Progetti', 'Projects'), pages: ['sigenera'] },
  { id: 'news-eventi', title: t('News ed eventi', 'News & events'), pages: ['blog', 'eventi'] },
  { id: 'lavora-con-noi', title: t('Lavora con noi', 'Careers'), pages: ['posizioni-aperte'] },
  { id: 'contatti', title: t('Contatti', 'Contact'), pages: ['contatti'] },
];
