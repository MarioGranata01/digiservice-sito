import { hero } from '../../components/hero.js';
import { section, featureBanner } from '../../components/sections.js';
import { sectionHead, label } from '../../components/text.js';
import { box, grid } from '../../components/cards.js';
import { steps, chips } from '../../components/lists.js';
import { primary, arrow, link, scrollLink } from '../../components/links.js';
import { VALUES } from '../../data/values.js';
import { ABOUT_PHOTO, ABOUT_PHOTO_HINT, ABOUT_INTRO, MISSION, VALUES_INTRO, APPROACH, TRAINING, CERTIFICATIONS, CLAUDE_PARTNER } from '../../data/about-page.js';
import logo from '../../assets/logo.png';
import { each, pad2 } from '../../lib/html.js';
import { t } from '../../lib/i18n.js';

const CAMERA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1.5-2h6l1.5 2h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.5"/></svg>';

/* Foto reale in apertura, oppure segnaposto con il soggetto consigliato */
const photo = () => (ABOUT_PHOTO
  ? `<figure class="photo"><img src="${ABOUT_PHOTO}" alt="${t('Il team Digiservice', 'The Digiservice team')}"></figure>`
  : `<figure class="photo photo--empty">${CAMERA}<figcaption>${t('Foto', 'Photo')}: ${ABOUT_PHOTO_HINT}</figcaption></figure>`);

/* Presentazione dei valori, poi le card con la descrizione completa */
const valueCards = () =>
  `<div class="vals-head">${label(t('I nostri valori', 'Our values'))}<p>${VALUES_INTRO}</p></div>`
  + `<div class="vals">${each(VALUES, ({ title, text }, i) => `<article class="val"><span class="num">${pad2(i + 1)}</span><h3 class="h3">${title}</h3><p>${text}</p></article>`)}</div>`;

const trainingBoxes = () => grid(TRAINING.map((b) => box({
  title: b.title,
  text: b.text,
  body: b.scroll ? scrollLink(b.scroll[0], b.scroll[1], 'arrow') : link(b.link[0], b.link[1], 'arrow'),
})));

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

/* Pannello delle certificazioni: un gruppo per colonna, nomi come etichette */
const certifications = () => `<div class="certs" id="certificazioni">
${label(t('Le certificazioni del team', "The team's certifications"))}
<div class="certs-g">${each(CERTIFICATIONS, ({ group, items }) => `<div><h3>${group}</h3>${chips(items)}</div>`)}</div>
</div>`;

export default () => [
  hero({
    title: t('Consulenza ICT {a Rende}, dal 2022.', 'ICT consulting {in Rende}, since 2022.'),
    lead: ABOUT_INTRO,
    actions: [primary('servizi', t('I nostri servizi', 'Our services'))],
    visual: photo(),
  }),

  section({ tight: true, cls: 'snug head-wide' }, sectionHead(t('Missione e valori', 'Mission and values'), t('Tecnologia che nasce da {chi la usa}', 'Technology born from {the people who use it}'), MISSION) + valueCards()),

  section({ alt: true, cls: 'snug' }, sectionHead(t('Il nostro approccio', 'Our approach'), t('Quattro passi, {sempre gli stessi}', 'Four steps, {every time}')) + steps(APPROACH)),

  section({ cls: 'snug' }, claudePartner()),

  section({ alt: true, cls: 'snug' }, sectionHead(t('Formazione e innovazione', 'Training & innovation'), t('{Crescere insieme} per innovare meglio', '{Growing together} to innovate better')) + trainingBoxes() + certifications()),
].join('');
