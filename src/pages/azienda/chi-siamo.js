import { hero } from '../../components/hero.js';
import { section, featureBanner } from '../../components/sections.js';
import { sectionHead, label } from '../../components/text.js';
import { box, grid } from '../../components/cards.js';
import { primary, arrow, link } from '../../components/links.js';
import { VALUES } from '../../data/values.js';
import { ABOUT_PHOTO, ABOUT_PHOTO_HINT, ABOUT_INTRO, MISSION, VALUES_INTRO, TRAINING, CERTIFICATIONS, CERT_LOGOS, CLAUDE_PARTNER } from '../../data/about-page.js';
import logo from '../../assets/logo.png';
import { each, pad2 } from '../../lib/html.js';
import { t } from '../../lib/i18n.js';

const CAMERA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1.5-2h6l1.5 2h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.5"/></svg>';

/* Foto reale in apertura, oppure segnaposto con il soggetto consigliato */
const photo = () => (ABOUT_PHOTO
  ? `<figure class="photo photo--wide"><img src="${ABOUT_PHOTO}" alt="${t('Il team Digiservice', 'The Digiservice team')}"></figure>`
  : `<figure class="photo photo--empty">${CAMERA}<figcaption>${t('Foto', 'Photo')}: ${ABOUT_PHOTO_HINT}</figcaption></figure>`);

/* Presentazione dei valori, poi le card con la descrizione completa */
const valueCards = () =>
  `<div class="vals-head"><p>${VALUES_INTRO}</p></div>`
  + `<div class="vals">${each(VALUES, ({ title, text }, i) => `<article class="val"><span class="num">${pad2(i + 1)}</span><h3 class="h3">${title}</h3><p>${text}</p></article>`)}</div>`;

const trainingBoxes = () => grid(TRAINING.map((b) => box({
  title: b.title,
  text: b.text,
  body: b.link && link(b.link[0], b.link[1], 'arrow'),
})), 2);

/* Riquadro Claude Partner Network: testo e quattro punti a sinistra; a destra logo Digiservice sopra il badge (o segnaposto) */
const claudePartner = () => {
  const c = CLAUDE_PARTNER;
  const img = c.image
    ? `<figure class="cpn-logos"><img class="cpn-ds" src="${logo}" alt="Digiservice"><span class="cpn-sep" aria-hidden="true"></span><img class="cpn-badge" src="${c.image}" alt="Claude Partner Network"></figure>`
    : `<figure class="photo photo--empty">${CAMERA}<figcaption>${t('Immagine', 'Image')}: ${c.imageHint}</figcaption></figure>`;
  return featureBanner({
    label: 'Claude Partner Network',
    title: c.title,
    lead: c.lead,
    body: `<ul class="cpn-points">${each(c.points, (p) => `<li><b>${p.title}</b><span>${p.text}</span></li>`)}</ul><p class="cpn-close">${c.closing}</p>`,
    actions: [arrow(...c.link)],
    visual: img,
  });
};

/* Loghi in un nastro che scorre lento; la seconda serie (copia, nascosta ai lettori di schermo) chiude il giro senza salti */
const logoTiles = (copy) => each(CERT_LOGOS, ({ name, logo }) => `<figure${copy ? ' aria-hidden="true"' : ''}><img src="${logo}" alt="${copy ? '' : name}"></figure>`);

/* Certificazioni: pannello rosso; a sinistra i loghi in tessere bianche, a destra una riga per gruppo con il numero.
   L'elenco completo si apre con «Vedi l'elenco completo». */
const certifications = () => `<div class="certs" id="certificazioni">
<div class="certs-l">
${label(t('Le certificazioni del team', "The team's certifications"))}
<div class="certs-logos" role="group" aria-label="${t('Loghi delle certificazioni', 'Certification logos')}"><div class="certs-track">${logoTiles(false)}${logoTiles(true)}</div></div>
</div>
<div class="certs-r">
${each(CERTIFICATIONS, ({ name, note, items }) => `<div class="certs-row"><h3>${name}<small>${note}</small></h3><b>${items.length}</b></div>`)}
<details class="certs-all">
<summary><span class="o">${t("Vedi l'elenco completo", 'See the full list')}</span><span class="c">${t("Nascondi l'elenco", 'Hide the list')}</span></summary>
<div class="certs-list">${each(CERTIFICATIONS, ({ name, items }) => `<div><p>${name}</p><ul>${each(items, (i) => `<li>${i}</li>`)}</ul></div>`)}</div>
</details>
</div>
</div>`;

export default () => [
  hero({
    title: t('Consulenza ICT {a Rende}, dal 2022.', 'ICT consulting {in Rende}, since 2022.'),
    lead: ABOUT_INTRO,
    actions: [primary('consulenza-ict', t('I nostri servizi', 'Our services'))],
    visual: photo(),
  }),

  section({ tight: true, cls: 'snug head-wide' }, sectionHead(t('Missione e valori', 'Mission and values'), t('Tecnologia che nasce da {chi la usa}', 'Technology born from {the people who use it}'), MISSION) + valueCards()),

  section({ alt: true, cls: 'snug' }, claudePartner()),

  section({ cls: 'snug' }, sectionHead(t('Formazione e community', 'Training & community'), t('{Crescere insieme}, dentro e fuori l\'azienda', '{Growing together}, inside and outside the company')) + trainingBoxes() + certifications()),
].join('');
