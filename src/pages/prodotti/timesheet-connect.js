import { hero } from '../../components/hero.js';
import { section } from '../../components/sections.js';
import { sectionHead, label, h2 } from '../../components/text.js';
import { box, titledBoxes } from '../../components/cards.js';
import { checklist } from '../../components/lists.js';
import { external, primary } from '../../components/links.js';
import { showcaseRows, productCta } from '../../components/product.js';
import { EXTERNAL } from '../../data/company.js';
import {
  TS_HERO, TS_PROBLEMS, TS_SITE, TS_SCREENS, TS_APP, TS_AUDIENCES,
} from '../../data/timesheet.js';
import { each } from '../../lib/html.js';
import { t } from '../../lib/i18n.js';

/* Azioni della pagina: demo e sito ufficiale (la prova gratuita non si propone) */
const DEMO = primary('contatti', t('Richiedi una demo', 'Request a demo'));
const OFFICIAL = external(EXTERNAL.timesheet, t('Sito ufficiale', 'Official website'), 'arrow');

/* Cantieri: pannello rosso con funzioni e riferimenti normativi */
const siteBlock = () => `<div class="ts-site"><div class="ts-site-main">${label(TS_SITE.label)}${h2(TS_SITE.title)}<p class="ts-site-lead">${TS_SITE.text}</p>
<div class="ts-site-g">${each(TS_SITE.features, ({ title, text }) => `<div><h3>${title}</h3><p>${text}</p></div>`)}</div></div>
<aside class="ts-law"><h3>${TS_SITE.normsTitle}</h3><dl>${each(TS_SITE.norms, ({ ref, text }) => `<div><dt>${ref}</dt><dd>${text}</dd></div>`)}</dl><small>${TS_SITE.normsNote}</small></aside></div>`;

export default () => [
  hero({
    label: t('Prodotto Digiservice', 'A Digiservice product'),
    title: TS_HERO.title,
    lead: TS_HERO.lead,
    actions: [DEMO, OFFICIAL],
    visual: `<figure class="photo photo--ill"><img src="${TS_HERO.image}" alt="${TS_HERO.imageAlt}"></figure>`,
  }),

  section({ tight: true, cls: 'snug' },
    sectionHead(t('Cosa risolve', 'What it solves'), t('Meno {passaggi manuali}, più controllo', 'Fewer {manual steps}, more control'))
    + `<div class="ov-probs">${each(TS_PROBLEMS, ({ title, text }) => `<article><h3>${title}</h3><p>${text}</p></article>`)}</div>`),

  section({ cls: 'snug' }, siteBlock()),

  section({ alt: true, cls: 'snug' },
    sectionHead(t('Il gestionale', 'The web application'), t('Tutto il lavoro {in una schermata}', 'All the work {on one screen}'))
    + showcaseRows(TS_SCREENS)),

  section({ cls: 'snug' },
    `<div class="ts-app"><div>${label(t('App mobile', 'Mobile app'))}${h2(TS_APP.title)}<p class="lead">${TS_APP.text}</p>
<div class="stores">${each(TS_APP.stores, (s) => `<span>${s}</span>`)}</div></div>
${box({ title: t('Dal telefono, ogni dipendente può', 'From their phone, every employee can'), body: checklist(TS_APP.points) })}</div>`),

  section({ alt: true, cls: 'snug' },
    sectionHead(t('Per chi è', "Who it's for"), t('Ogni ruolo {trova il suo spazio}', 'Every role {has its place}')) + titledBoxes(TS_AUDIENCES)),

  section({ cls: 'snug' },
    productCta({
      title: t('Vuoi vedere TimeSheet Connect {in azione}?', 'Want to see TimeSheet Connect {in action}?'),
      text: t('Chiedici una demo: ti mostriamo come funziona sui casi della tua azienda.', "Ask us for a demo: we'll show you how it works for your company's needs."),
      actions: [DEMO, OFFICIAL],
    })),
].join('');
