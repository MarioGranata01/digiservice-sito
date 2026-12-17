import { t } from '../lib/i18n.js';

/* Pagina Contatti. I dati aziendali (indirizzo, email, social) sono in data/company.js. */
export const CONTACT_PAGE = {
  label: t('Contatti', 'Contact'),
  title: t('Parliamo del tuo {progetto}.', "Let's talk about your {project}."),
  lead: t('Raccontaci la tua esigenza: ti rispondiamo con un primo percorso concreto, senza impegno.', 'Tell us what you need: we will get back to you with a concrete first plan, with no obligation.'),
  infoLabel: t('Riferimenti', 'Contact details'),
  formLabel: t('Scrivici', 'Write to us'),
  formTitle: t('Ti ricontattiamo {noi}.', "We'll get {back to you}."),
};

/* Voci del menu «Tipo di richiesta» del modulo */
export const REQUEST_TYPES = [
  t('Richiesta di consulenza', 'Consulting request'),
  t('Informazioni su un servizio', 'Information about a service'),
  t('Demo di TimeSheet Connect Cloud', 'TimeSheet Connect Cloud demo'),
  t('Collaborazione su progetti di ricerca', 'Research project collaboration'),
  t('Altro', 'Other'),
];
