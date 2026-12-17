import { hero } from '../../components/hero.js';
import { section } from '../../components/sections.js';
import { sectionHead, label, h2, paragraphs } from '../../components/text.js';
import { checklist } from '../../components/lists.js';
import { external, link } from '../../components/links.js';
import { productCta } from '../../components/product.js';
import { EXTERNAL } from '../../data/company.js';
import {
  SG_HERO, SG_ABOUT, SG_GOALS, SG_WPS, SG_TRL, SG_S3, SG_S3_MAP, SG_ROLE, SG_PARTNERS, SG_COLLABORATORS,
} from '../../data/sigenera.js';
import { each, when } from '../../lib/html.js';
import { t } from '../../lib/i18n.js';

/* Unica azione della pagina: il sito ufficiale, nel riquadro finale */
const OFFICIAL = external(EXTERNAL.sigenera, t('Vai al sito del progetto', 'Visit the project website'), 'primary');

const cards = (items) => `<div class="ov-probs">${each(items, ({ title, text }) => `<article><h3>${title}</h3><p>${text}</p></article>`)}</div>`;

/* Work package: righe con sigla e responsabile a sinistra; ogni WP ha una tonalità della sfumatura rosso → corallo (--i), senza evidenziarne uno */
const workPackages = () => `<ol class="sg-wps">${SG_WPS.map((w, i) => `<li style="--i: ${i}">
<div class="sg-wp-id"><img src="${w.icon}" alt="" aria-hidden="true" loading="lazy"><b>${w.n}</b><span>${w.owner}</span>${when(w.period, (p) => `<small>${p}</small>`)}</div>
<div class="sg-wp-tx"><h3>${w.title}</h3><p>${w.text}</p>${when(w.acts, checklist)}</div></li>`).join('')}</ol>`;

const trlAndS3 = () => `<div class="sg-trl">
<div class="sg-trl-steps">${label(t('Maturità tecnologica', 'Technology readiness'))}${h2(t('Dalla ricerca all\'{impatto reale}', 'From research to {real impact}'))}
<div class="sg-trl-line">${each([SG_TRL.from, SG_TRL.to], (s) => `<div><b>${s.level}</b><p>${s.text}</p></div>`)}</div></div>
<div class="sg-s3"><img class="sg-s3-map" src="${SG_S3_MAP}" alt="" aria-hidden="true" loading="lazy"><h3>${t('Coerente con la strategia S3 della Regione Calabria', 'Aligned with the Calabria Region S3 strategy')}</h3>
<ul>${each(SG_S3, ({ title, text }) => `<li><b>${title}</b><span>${text}</span></li>`)}</ul></div></div>`;

/* Il ruolo di Digiservice: pannello rosso con intestazione su due colonne, tre punti in riga e nota finale */
const role = () => `<div class="sg-role">
<div class="sg-role-head"><div>${label(t('Il ruolo di Digiservice', "Digiservice's role"))}${h2(SG_ROLE.title)}</div>
<div><p>${SG_ROLE.text}</p>${link('timesheet-connect-cloud', t('Scopri TimeSheet Connect Cloud', 'Discover TimeSheet Connect Cloud'), 'arrow')}</div></div>
<div class="sg-role-pts">${SG_ROLE.points.map(({ title, text }, i) => `<div><span>${String(i + 1).padStart(2, '0')}</span><h3>${title}</h3><p>${text}</p></div>`).join('')}</div>
<p class="sg-role-note">${SG_ROLE.note}</p></div>`;

const partners = () => `<div class="sg-partners">${each(SG_PARTNERS, (p) => `<article><a class="sg-logo-link" href="${p.url}" target="_blank" rel="noopener" aria-label="${t('Vai al sito di', 'Visit the website of')} ${p.name}"><figure><img src="${p.logo}" alt="${p.name}" loading="lazy"></figure></a>
<small>${p.kind}</small><h3>${p.name}</h3><p>${p.text}</p></article>`)}</div>
<div class="sg-collab"><h3>${t('Collaboratori qualificati', 'Qualified collaborators')}</h3>${each(SG_COLLABORATORS, (c) => `<p><b><a href="${c.url}" target="_blank" rel="noopener">${c.name}</a></b> ${c.text}</p>`)}</div>`;

export default () => [
  hero({
    label: t('Progetto di ricerca e sviluppo', 'Research and development project'),
    title: SG_HERO.title,
    lead: SG_HERO.lead,
    visual: `<figure class="sg-logo"><img src="${SG_HERO.logo}" alt="${SG_HERO.logoAlt}"><figcaption>${SG_HERO.funding}</figcaption></figure>`,
  }),

  section({ tight: true, cls: 'snug' },
    `<div class="sg-about"><div>${label(t('Di cosa si occupa', 'What it does'))}${h2(SG_ABOUT.title)}</div><div class="prose">${paragraphs(SG_ABOUT.paragraphs)}</div></div>`
    + `<h3 class="sg-sub">${t('Quattro obiettivi', 'Four goals')}</h3>` + cards(SG_GOALS)),

  section({ alt: true, cls: 'snug' },
    sectionHead(t('Work package', 'Work packages'), t('Cinque work package, {una piattaforma}', 'Five work packages, {one platform}'), t('Una piattaforma comune, tre applicazioni sui casi d\'uso dei partner e la divulgazione dei risultati.', "A shared platform, three applications on the partners' use cases, and the dissemination of results."))
    + workPackages()),

  section({ cls: 'snug' }, role()),

  section({ alt: true, cls: 'snug' }, trlAndS3()),

  section({ cls: 'snug' },
    sectionHead(t('Partner', 'Partners'), t('Tre imprese e {un\'università}', 'Three companies and {a university}'), t('Digiservice è l\'impresa capofila dell\'associazione di partner.', 'Digiservice is the lead company of the partnership.'))
    + partners()),

  section({ cls: 'snug' }, productCta({
    title: t('Segui il progetto {sul sito ufficiale}', 'Follow the project {on the official website}'),
    text: t('Aggiornamenti, eventi e risultati di SiGENERA.', 'SiGENERA updates, events and results.'),
    actions: [OFFICIAL],
  })),
].join('');
