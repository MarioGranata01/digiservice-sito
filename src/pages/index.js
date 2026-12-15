/* Collega ogni id di rotta (data/routes.js) alla funzione che ne genera l'HTML. */
import home from './home.js';
import chiSiamo from './azienda/chi-siamo.js';
import servizio from './servizi/servizio.js';
import timesheet from './prodotti/timesheet-connect-cloud.js';
import scadenzario from './prodotti/scadenzario.js';
import archiviart from './prodotti/archiviart.js';
import sigenera from './progetti/sigenera.js';
import blog from './news/blog.js';
import eventi from './news/eventi.js';
import lavora from './lavoro/lavora-con-noi.js';
import contatti from './contatti.js';
import mappa from './mappa.js';
import { SERVICE_IDS } from '../data/services.js';

export const PAGES = {
  home,
  'chi-siamo': chiSiamo,
  ...Object.fromEntries(SERVICE_IDS.map((id) => [id, servizio(id)])),
  'timesheet-connect-cloud': timesheet,
  scadenzario,
  archiviart,
  sigenera,
  blog,
  eventi,
  'posizioni-aperte': lavora,
  contatti,
  mappa,
};
