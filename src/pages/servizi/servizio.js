import { hero } from '../../components/hero.js';
import { section } from '../../components/sections.js';
import { sectionHead, groupLabel, label, h2 } from '../../components/text.js';
import { chipLinks } from '../../components/lists.js';
import { link } from '../../components/links.js';
import { getService, SERVICE_IDS } from '../../data/services.js';
import { pageTitle } from '../../data/routes.js';
import { when, each, pad2 } from '../../lib/html.js';
import { t } from '../../lib/i18n.js';

/* Etichetta sopra il titolo: solo il nome del servizio */
const heroLabel = (s) => s.label ?? s.title;
/* «Continua con» elenca tutti gli altri servizi */
const otherServices = (s) => chipLinks(SERVICE_IDS.filter((id) => id !== s.id).map((to) => ({ to, label: pageTitle(to) })));

/* Riquadro finale, a sinistra: l'approccio (solo se tech ha una sola voce, es. Consulenza ICT) e il link extra
   (es. SiGENERA). Gli elenchi di tecnologie e strumenti non si mostrano. Se non c'è nulla, resta solo «Continua con». */
const asideBlock = (s) => (s.tech.length === 1 ? `<b>${s.tech[0]}</b>${when(s.techNote, (n) => `<span>${n}</span>`)}` : '')
  + when(s.extraAction, (a) => `<p class="svc-ov-extra">${link(a.to, a.label, 'arrow')}</p>`);

const footer = (s) => {
  const aside = asideBlock(s);
  const rel = `<div class="svc-ov-rel">${groupLabel(t('Continua con', 'Continue with'))}${otherServices(s)}</div>`;
  return aside
    ? `<div class="svc-ov-foot"><div class="svc-ov-tech">${aside}</div>${rel}</div>`
    : `<div class="svc-ov-foot svc-ov-foot--solo">${rel}</div>`;
};

/**
 * Modello unico per tutte le pagine di servizio (contenuti in src/data/services.js):
 * apertura di solo testo, problemi (schede), attività (percorso a passi numerati),
 * benefici (pannello rosso) e tutti gli altri servizi.
 * problems, activities e benefits sono voci { title, text }; stepsTitle (facoltativo) cambia il titolo delle attività.
 * Per rimettere un'immagine in apertura: visual: photo({ src: serviceHeroImage(s.id), alt: String(s.title), hint: PHOTO_HINTS[s.id] })
 * (photo da components/photo.js, serviceHeroImage e PHOTO_HINTS da data/service-photos.js).
 */
export default (id) => () => {
  const s = getService(id);
  return [
    hero({
      label: heroLabel(s),
      title: s.heroTitle,
      lead: s.lead,
      visual: false,
      cls: 'hero--deco',
    }),

    section({ tight: true, cls: 'snug ov-sec-probs' },
      sectionHead(t('Cosa risolviamo', 'What we solve'), t('Problemi che {conosciamo bene}', 'Problems we {know well}'))
      + `<div class="ov-probs">${each(s.problems, ({ title, text }) => `<article><h3>${title}</h3><p>${text}</p></article>`)}</div>`),

    section({ cls: 'snug ov-sec-steps' },
      sectionHead(t('Cosa facciamo', 'What we do'), s.stepsTitle ?? t('Un metodo {passo dopo passo}', 'A method, {step by step}'))
      + `<ol class="ov-steps" style="--n: ${s.activities.length}">${each(s.activities, ({ title, text }, i) => `<li><span class="ov-n">${pad2(i + 1)}</span><h3>${title}</h3><p>${text}</p></li>`)}</ol>`),

    section({ cls: 'snug' },
      `<div class="ov-gains"><div class="ov-gains-h">${label(t('Cosa cambia per te', 'What changes for you'))}${h2(t('Risultati che {si vedono}', 'Results {you can see}'))}</div>`
      + `<div class="ov-gains-g">${each(s.benefits, ({ title, text }) => `<div><h3>${title}</h3><p>${text}</p></div>`)}</div></div>`
      + footer(s)),
  ].join('');
};
