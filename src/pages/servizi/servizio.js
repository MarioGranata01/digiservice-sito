import { hero } from '../../components/hero.js';
import { section, splitSection } from '../../components/sections.js';
import { sectionHead, note, groupLabel } from '../../components/text.js';
import { numberedBoxes, highlightBoxes } from '../../components/cards.js';
import { checklist, chips, chipLinks } from '../../components/lists.js';
import { photo } from '../../components/photo.js';
import { pageCta } from '../../blocks/cta.js';
import { getService, SERVICE_IDS } from '../../data/services.js';
import { serviceRealPhoto, PHOTO_HINTS } from '../../data/service-photos.js';
import { pageTitle } from '../../data/routes.js';
import { when } from '../../lib/html.js';
import { t } from '../../lib/i18n.js';

const heroLabel = (s) => `${t('Servizi', 'Services')} · ${s.label ?? s.title}`;
/* Nella panoramica «Continua con» elenca tutti gli altri servizi */
const otherServices = (s) => chipLinks(SERVICE_IDS.filter((id) => id !== s.id).map((to) => ({ to, label: pageTitle(to) })));
const relatedLinks = (s) => chipLinks(s.related.map((to) => ({ to, label: pageTitle(to) })));

/*
 * Pagina «panoramica» (layout: 'overview'): foto reale al posto della scena 3D e un'unica sezione
 * con problemi, attività e benefici affiancati, poi approccio e tutti gli altri servizi.
 */
const overviewPage = (s) => {
  const col = (label, items) => `<div class="ov-col">${groupLabel(label)}${checklist(items)}</div>`;
  return [
    hero({
      label: heroLabel(s),
      title: s.heroTitle,
      lead: s.lead,
      visual: photo({ src: serviceRealPhoto(s.id), alt: String(s.title), hint: PHOTO_HINTS[s.id] }),
    }),
    section({ tight: true, cls: 'snug svc-ov-sec' },
      `<div class="svc-ov">${col(t('Cosa risolviamo', 'What we solve'), s.problems)}${col(t('Cosa facciamo', 'What we do'), s.activities)}${col(t('Cosa cambia per te', 'What changes for you'), s.benefits)}</div>`
      + `<div class="svc-ov-foot"><div class="svc-ov-tech"><b>${s.tech.join(' · ')}</b>${when(s.techNote, (n) => `<span>${n}</span>`)}</div>`
      + `<div class="svc-ov-rel">${groupLabel(t('Continua con', 'Continue with'))}${otherServices(s)}</div></div>`),
  ].join('');
};

/**
 * Modello unico per tutte le pagine di servizio: i contenuti sono in src/data/services.js.
 * Restituisce la funzione di render per il servizio indicato.
 */
export default (id) => () => {
  const s = getService(id);
  if (s.layout === 'overview') return overviewPage(s);
  return [
    hero({
      label: heroLabel(s),
      title: s.heroTitle,
      lead: s.lead,
      scene: s.scene,
    }),

    section({ tight: true }, sectionHead(t('Cosa risolviamo', 'What we solve'), t('Problemi che {conosciamo bene}', 'Problems we {know well}')) + numberedBoxes(s.problems)),

    splitSection({ alt: true, label: t('Cosa facciamo', 'What we do'), title: t('Le attività, {passo dopo passo}', 'Our activities, {step by step}'), body: checklist(s.activities), scene: s.scene }),

    section({}, sectionHead(t('Tecnologie', 'Technologies'), t('Gli strumenti che {usiamo}', 'The tools {we use}')) + chips(s.tech) + when(s.techNote, note)),

    section({ alt: true }, sectionHead(t('Cosa cambia per te', 'What changes for you'), t('I benefici {concreti}', 'The {concrete} benefits')) + highlightBoxes(s.benefits)),

    section({ tight: true, cls: 'sec--related' }, groupLabel(t('Continua con', 'Continue with')) + relatedLinks(s)),

    pageCta({
      title: s.ctaTitle,
      text: t('Raccontaci la tua esigenza: ti ricontattiamo per capire insieme da dove partire.', "Tell us what you need: we'll get back to you to work out together where to start."),
      scene: s.scene,
      extra: s.extraAction,
    }),
  ].join('');
};
