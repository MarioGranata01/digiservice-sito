import { hero } from '../../components/hero.js';
import { section } from '../../components/sections.js';
import { label, h2 } from '../../components/text.js';
import { primary } from '../../components/links.js';
import { productCta } from '../../components/product.js';
import { SC_HERO, SC_HERO_UI, SC_STATEMENT, SC_WHY, SC_FOR } from '../../data/scadenzario.js';
import { each, accent, cls, when } from '../../lib/html.js';
import { t } from '../../lib/i18n.js';

/*
 * Pagina prodotto Scadenzario: si racconta il software attraverso i suoi vantaggi.
 * Non ci sono screenshot: piccole anteprime dell'interfaccia in HTML (.sc-ui), solo illustrative
 * (aria-hidden: il contenuto vero è nel testo accanto). Unica azione: la richiesta di una demo.
 */
const DEMO = primary('contatti', t('Richiedi una demo', 'Request a demo'));

/* Cornice comune delle anteprime */
const frame = (head, body, extra = '') => `<div class="${cls('sc-ui', extra)}" aria-hidden="true">
<div class="sc-ui-h"><span class="sc-ui-dots"><i></i><i></i><i></i></span><b>${head}</b></div>${body}</div>`;

/* Elenco di scadenze: nome, corso (e azienda), quando */
const rowsList = (rows) => `<ul class="sc-ui-list">${each(rows, (r) => `<li class="${cls(r.urgent && 'is-urgent')}">
<span class="sc-ui-who"><b>${r.name}</b><small>${r.course}${r.company ? ` · ${r.company}` : ''}</small></span><em>${r.when}</em></li>`)}</ul>`;

const UI = {
  calc: (u) => frame(u.course, `<p class="sc-ui-sub">${u.person}</p>
<div class="sc-ui-field"><small>${u.validityLabel}</small><div class="sc-ui-opts">${u.validity.map((v, i) => `<span class="${cls(i === u.selected && 'on')}">${v}</span>`).join('')}</div></div>
<div class="sc-ui-calc"><div><small>${u.doneLabel}</small><b>${u.done}</b></div><span class="sc-ui-arrow"></span><div class="sc-ui-due"><small>${u.dueLabel}</small><b>${u.due}</b></div></div>`),
  person: (u) => frame(u.name, `<p class="sc-ui-sub">${u.meta}</p>
<ul class="sc-ui-list">${each(u.courses, (c) => `<li class="${cls(c.urgent && 'is-urgent')}"><span class="sc-ui-who"><b>${c.course}</b><small>${c.due}</small></span><span class="sc-ui-file">${c.file}</span></li>`)}</ul>`),
  list: (u) => frame(u.title, `<div class="sc-ui-filter"><span>${u.filter}</span></div>${rowsList(u.rows)}`),
};

export default () => [
  hero({
    label: t('Prodotto Digiservice', 'A Digiservice product'),
    title: SC_HERO.title,
    lead: SC_HERO.lead,
    actions: [DEMO],
    visual: frame(SC_HERO_UI.title, `${rowsList(SC_HERO_UI.rows)}<p class="sc-ui-foot">${SC_HERO_UI.foot}</p>`, 'sc-ui--hero'),
  }),

  section({ tight: true, cls: 'snug sc-sec-statement' },
    `<div class="sc-statement">${label(SC_STATEMENT.label)}<p>${accent(SC_STATEMENT.text)}</p></div>`),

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
