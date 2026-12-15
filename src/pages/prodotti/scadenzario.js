import { hero } from '../../components/hero.js';
import { section } from '../../components/sections.js';
import { sectionHead, label, h2 } from '../../components/text.js';
import { primary } from '../../components/links.js';
import { productCta } from '../../components/product.js';
import { SC_HERO, SC_FEATURES } from '../../data/scadenzario.js';
import { each } from '../../lib/html.js';
import { t } from '../../lib/i18n.js';

/* Lo Scadenzario non ha un sito ufficiale: l'unica azione è la richiesta di una demo, in fondo alla pagina. Nessuna immagine per ora. */
const DEMO = primary('contatti', t('Richiedi una demo', 'Request a demo'));

export default () => [
  hero({
    label: t('Prodotto Digiservice', 'A Digiservice product'),
    title: SC_HERO.title,
    lead: SC_HERO.lead,
    visual: false,
    cls: 'hero--deco',
  }),

  section({ tight: true, cls: 'snug' },
    `<div class="ov-gains"><div class="ov-gains-h">${label(t('Cosa fa', 'What it does'))}${h2(t('Tutto sotto controllo, {a colpo d\'occhio}', 'Everything under control, {at a glance}'))}</div>
<div class="ov-gains-g">${each(SC_FEATURES, ({ title, text }) => `<div><h3>${title}</h3><p>${text}</p></div>`)}</div></div>`),

  section({ cls: 'snug' }, productCta({
    title: t('Vuoi vedere Scadenzario {in azione}?', 'Want to see Scadenzario {in action}?'),
    text: t('Chiedici una demo: ti mostriamo come può organizzare le scadenze della tua azienda.', "Ask us for a demo: we'll show you how it can organise your company's deadlines."),
    actions: [DEMO],
  })),
].join('');
