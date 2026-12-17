import { hero } from '../../components/hero.js';
import { section } from '../../components/sections.js';
import { label, h2 } from '../../components/text.js';
import { primary } from '../../components/links.js';
import { productCta } from '../../components/product.js';
import { SC_HERO, SC_STATEMENT, SC_WHY, SC_FOR } from '../../data/scadenzario.js';
import { accent, cls, when } from '../../lib/html.js';
import { t } from '../../lib/i18n.js';

/*
 * Pagina prodotto Scadenzario: si racconta il software attraverso i suoi vantaggi.
 * Apertura e sezioni usano screenshot reali (con dati inventati).
 * Unica azione: la richiesta di una demo.
 */
const DEMO = primary('contatti', t('Richiedi una demo', 'Request a demo'));

const UI = {
  shot: (u) => `<figure class="sc-shot"><img src="${u.src}" alt="${u.alt}" loading="lazy"></figure>`,
};

export default () => [
  hero({
    label: t('Prodotto Digiservice', 'A Digiservice product'),
    title: SC_HERO.title,
    lead: SC_HERO.lead,
    more: SC_STATEMENT.text,
    actions: [DEMO],
    cls: 'hero--sc',
    visual: UI.shot({ src: SC_HERO.image, alt: SC_HERO.imageAlt }),
  }),

  section({ cls: 'snug' },
    `<div class="sc-why">${SC_WHY.map((w, i) => `<div class="${cls('sc-row', i % 2 && 'rev')}">
<div class="sc-row-tx">${label(w.label)}${h2(w.title)}<p>${w.text}</p></div>
<div class="sc-row-ui">${UI[w.ui.kind](w.ui)}</div></div>`).join('')}</div>`),

  section({ alt: true, cls: 'snug' },
    `<div class="sc-for"><div>${label(SC_FOR.label)}${h2(SC_FOR.title)}</div>
<div>${when(SC_FOR.text, (x) => `<p class="sc-for-lead">${x}</p>`)}<p>${SC_FOR.more}</p></div></div>`),

  section({ cls: 'snug' }, productCta({
    title: t('Vuoi vedere Scadenzario {in azione}?', 'Want to see Scadenzario {in action}?'),
    text: t('Chiedici una demo: ti mostriamo come tenere sotto controllo la formazione dei tuoi clienti.', "Ask us for a demo: we'll show you how to keep your clients' training under control."),
    actions: [DEMO],
  })),
].join('');
