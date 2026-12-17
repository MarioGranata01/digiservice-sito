import { pageTitle } from '../data/routes.js';
import { SERVICE_IDS } from '../data/services.js';
import { COMPANY, addressHtml, legalIds } from '../data/company.js';
import { link } from '../components/links.js';
import { socialLinks } from '../components/social.js';
import { each } from '../lib/html.js';
import { t, href } from '../lib/i18n.js';
import logo from '../assets/logo.png';

const COLUMNS = [
  { title: t('Servizi', 'Services'), pages: SERVICE_IDS },
  { title: t('Azienda', 'Company'), pages: ['chi-siamo', 'posizioni-aperte'] },
  { title: t('Prodotti e progetti', 'Products and projects'), pages: ['timesheet-connect-cloud', 'archiviart', 'scadenzario', 'sigenera'] },
];

const column = (c) => `<div><h4>${c.title}</h4><ul>${each(c.pages, (id) => `<li>${link(id, pageTitle(id))}</li>`)}</ul></div>`;

/*
 * Footer: fascia d'invito rossa, poi marchio + contatti, colonne di link e riga legale.
 */
export function renderFooter(el) {
  el.innerHTML = `<div class="in">
<div class="ft-cta">
<div><p class="ft-cta-lab">${t('Hai un progetto in mente?', 'Have a project in mind?')}</p><h3>${t('Parliamone: ti ricontattiamo per capire insieme da dove partire.', "Let's talk: we'll get back to you and work out together where to start.")}</h3></div>
${link('contatti', t('Contattaci', 'Contact us'), 'btn')}
</div>
<div class="g">
<div class="ft-brand">
<a class="logo" href="${href('home')}"><img src="${logo}" alt="Digiservice"></a>
<p class="tagline">${COMPANY.tagline}</p>
<div class="ft-sede">
<p class="ft-city"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg><span>${t('Sede di', 'Office in')} ${COMPANY.city}</span></p>
<address>${addressHtml()}</address>
</div>
<a class="ft-mail" href="mailto:${COMPANY.email}">${COMPANY.email}</a>
<a class="ft-mail ft-tel" href="tel:${COMPANY.phoneLink}">${COMPANY.phone}</a>
${socialLinks(COMPANY.social.map((n) => [n, COMPANY.socialUrls[n]]), 'ft-social')}
</div>
${each(COLUMNS, column)}
</div>
<div class="ft-legal"><small>© ${new Date().getFullYear()} ${COMPANY.legalName} · ${legalIds()}</small><small><a href="#">Privacy</a> · <a href="#">Cookie</a></small></div>
</div>`;
}
