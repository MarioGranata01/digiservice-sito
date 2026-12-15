import { hero } from '../../components/hero.js';
import { section } from '../../components/sections.js';
import { sectionHead, label, h2 } from '../../components/text.js';
import { external } from '../../components/links.js';
import { showcaseRows, productCta } from '../../components/product.js';
import { EXTERNAL } from '../../data/company.js';
import { AA_HERO, AA_PROBLEMS, AA_TOOLS, AA_TOOLS_NOTE, AA_SEARCH, AA_AUDIENCES, AA_CTA } from '../../data/archiviart.js';
import { each } from '../../lib/html.js';
import { t } from '../../lib/i18n.js';

/* Azioni della pagina: accesso all'anteprima e sito ufficiale */
const ACCESS = external(EXTERNAL.archiviartAccess, t('Richiedi accesso', 'Request access'), 'primary');
const OFFICIAL = external(EXTERNAL.archiviart, t('Sito ufficiale', 'Official website'), 'arrow');

const cards = (items) => `<div class="ov-probs">${each(items, ({ title, hook, text }) => `<article><h3>${title}</h3><p>${hook ? `<b>${hook}</b> ` : ''}${text}</p></article>`)}</div>`;

const searchPanel = () => `<div class="aa-search"><div>${label(AA_SEARCH.label)}${h2(AA_SEARCH.title)}<p>${AA_SEARCH.text}</p></div>
<div><h3>${AA_SEARCH.materialsTitle}</h3><ul>${each(AA_SEARCH.materials, (m) => `<li>${m}</li>`)}</ul></div></div>`;

export default () => [
  hero({
    label: t('Prodotto Digiservice', 'A Digiservice product'),
    title: AA_HERO.title,
    lead: AA_HERO.lead,
    actions: [ACCESS, OFFICIAL],
    visual: `<figure class="aa-pass"><img src="${AA_HERO.image}" alt="${AA_HERO.imageAlt}"></figure>`,
  }),

  section({ tight: true, cls: 'snug' },
    sectionHead(t('Cosa risolve', 'What it solves'), t("La storia dell'arte, {al sicuro}", 'Art history, {kept safe}')) + cards(AA_PROBLEMS)),

  section({ alt: true, cls: 'snug' },
    sectionHead(t("L'ecosistema", 'The ecosystem'), t('Tre strumenti, {un solo} patrimonio', 'Three tools, {one} heritage'), t('Tabularia lo conserva, CEDiA lo convalida, Profilert riunisce chi ci lavora.', 'Tabularia preserves it, CEDiA validates it, Profilert brings together the people who work on it.'))
    + showcaseRows(AA_TOOLS) + `<p class="pr-note">${AA_TOOLS_NOTE}</p>`),

  section({ cls: 'snug' }, searchPanel()),

  section({ alt: true, cls: 'snug' },
    sectionHead(t('A chi si rivolge', "Who it's for"), t("Per chi tiene {viva} l'arte", 'For those who keep art {alive}')) + cards(AA_AUDIENCES)),

  section({ cls: 'snug' }, productCta({ ...AA_CTA, actions: [ACCESS, OFFICIAL] })),
].join('');
