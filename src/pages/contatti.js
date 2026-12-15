import { hero } from '../components/hero.js';
import { section } from '../components/sections.js';
import { label, h2 } from '../components/text.js';
import { form, FIELDS } from '../components/forms.js';
import { socialLinks } from '../components/social.js';
import { CONTACT_PAGE as P, REQUEST_TYPES } from '../data/contacts.js';
import { COMPANY, addressHtml, legalIds } from '../data/company.js';
import { each } from '../lib/html.js';
import { t } from '../lib/i18n.js';

/* Icone dei riferimenti (tratto rosso, stile del footer) */
const ICON = {
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  pin: '<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/>',
  phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.8 7.6-3.6M8.2 13.2l7.6 3.6"/>',
};

const row = ([icon, lab, value]) => `<div class="ctc-row"><span class="ctc-ic"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[icon]}</svg></span>
<div><p class="ctc-lab">${lab}</p><div class="ctc-val">${value}</div></div></div>`;

const info = () => `<div class="ctc-info">${label(P.infoLabel)}
${each([
    ['mail', 'Email', `<a href="mailto:${COMPANY.email}">${COMPANY.email}</a>`],
    ['pin', t('Sede', 'Office'), addressHtml()],
    ['phone', t('Telefono', 'Phone'), `<a href="tel:${COMPANY.phoneLink}">${COMPANY.phone}</a>`],
    ['share', t('Seguici', 'Follow us'), socialLinks(COMPANY.social.map((n) => [n, COMPANY.socialUrls[n]]), 'ft-social')],
  ], row)}
<p class="ctc-legal">${COMPANY.legalName} · ${legalIds()}</p></div>`;

const contactForm = () => `<div class="ctc-form">${label(P.formLabel)}${h2(P.formTitle)}
${form({
    id: 'contatti',
    submit: t('Invia la richiesta', 'Send request'),
    fields: [
      FIELDS.name,
      FIELDS.company,
      FIELDS.email,
      { type: 'select', name: 'tipo', label: t('Tipo di richiesta', 'Request type'), options: REQUEST_TYPES },
      FIELDS.message,
      FIELDS.privacy,
    ],
  })}</div>`;

export default () => [
  hero({ label: P.label, title: P.title, lead: P.lead, visual: false, cls: 'hero--deco' }),
  section({ tight: true, cls: 'snug', inner: 'ctc' }, info() + contactForm()),
].join('');
