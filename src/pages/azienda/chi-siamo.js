import { hero } from '../../components/hero.js';
import { section, splitSection, featureBanner } from '../../components/sections.js';
import { sectionHead, note, todo } from '../../components/text.js';
import { box, grid, titledBoxes } from '../../components/cards.js';
import { timeline, steps } from '../../components/lists.js';
import { primary, outline, link } from '../../components/links.js';
import { addressHtml } from '../../data/company.js';
import { VALUES } from '../../data/values.js';
import { ABOUT_PHOTO, ABOUT_PHOTO_HINT, MISSION, HISTORY, STORY, APPROACH, TRAINING, SKILLS } from '../../data/about-page.js';
import { each, pad2 } from '../../lib/html.js';
import { t } from '../../lib/i18n.js';

const CAMERA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1.5-2h6l1.5 2h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.5"/></svg>';

/* Foto reale in apertura, oppure segnaposto con il soggetto consigliato */
const photo = () => (ABOUT_PHOTO
  ? `<figure class="photo"><img src="${ABOUT_PHOTO}" alt="${t('Il team Digiservice', 'The Digiservice team')}"></figure>`
  : `<figure class="photo photo--empty">${CAMERA}<figcaption>${t('Foto', 'Photo')}: ${ABOUT_PHOTO_HINT}</figcaption></figure>`);

const valueCards = () =>
  `<div class="vals">${each(VALUES, ({ title, short }, i) => `<article class="val"><span class="num">${pad2(i + 1)}</span><h3 class="h3">${title}</h3><p>${short}</p></article>`)}</div>`;

const trainingBoxes = () => grid(TRAINING.map((b) => box({
  title: b.title,
  text: b.text,
  body: b.note ? `<p>${b.note}</p>` : link(b.link[0], b.link[1], 'arrow'),
})));

export default () => [
  hero({
    crumb: [[t('Azienda', 'Company'), 'azienda'], [t('Chi siamo', 'About us')]],
    label: t('Azienda · Chi siamo', 'Company · About us'),
    title: t('Consulenza ICT {a Rende}, dal 2022.', 'ICT consulting {in Rende}, since 2022.'),
    lead: t('Progettiamo, sviluppiamo e facciamo evolvere soluzioni digitali su misura.', 'We design, build and evolve custom digital solutions.'),
    actions: [primary('servizi', t('I nostri servizi', 'Our services')), outline('contatti', t('Contattaci', 'Contact us'))],
    visual: photo(),
  }),

  section({ tight: true }, sectionHead(t('Missione e valori', 'Mission and values'), t('Tecnologia che nasce da {chi la usa}', 'Technology born from {the people who use it}'), MISSION) + valueCards()),

  splitSection({
    alt: true,
    prose: true,
    label: t('La nostra storia', 'Our story'),
    title: t("Dal 2022, {un passo} dopo l'altro", 'Since 2022, {one step} at a time'),
    body: `<p>${STORY}</p>`,
    aside: timeline(HISTORY),
  }),

  section({}, sectionHead(t('Il nostro approccio', 'Our approach'), t('Quattro passi, {sempre gli stessi}', 'Four steps, {every time}')) + steps(APPROACH)),

  section({ alt: true }, sectionHead(t('Formazione e innovazione', 'Training & innovation'), t('{Crescere insieme} per innovare meglio', '{Growing together} to innovate better')) + trainingBoxes()),

  section({}, sectionHead(t('Le competenze del team', "The team's skills"), t('Tante competenze, {un solo} team', 'Many skills, {one} team'))
    + titledBoxes(SKILLS)
    + note(`${t('Numero di persone, ruoli e profili del team', 'Team size, roles and profiles')}: ${todo()}`)),

  section({ tight: true }, featureBanner({
    label: t('Dove siamo', 'Where we are'),
    title: addressHtml(),
    actions: [primary('contatti', t('Contattaci', 'Contact us'))],
  })),
].join('');
