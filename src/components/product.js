import { label, h2 } from './text.js';
import { checklist } from './lists.js';
import { actions } from './links.js';
import { when } from '../lib/html.js';

/*
 * Pezzi comuni alle pagine prodotto (TimeSheet, Archiviart…).
 */

/** Immagine in cornice. bar: true aggiunge la barra da finestra del browser (per gli screenshot di software). */
export const shot = (src, alt, bar = true) => `<figure class="pr-shot">${when(bar, () => '<span class="pr-shot-bar" aria-hidden="true"><i></i><i></i><i></i></span>')}<img src="${src}" alt="${alt}" loading="lazy"></figure>`;

/**
 * Righe immagine + testo, alternate a destra e a sinistra.
 * rows: [{ image, alt, label, title, text, points?, logo?, bar? }]
 */
export const showcaseRows = (rows) => `<div class="pr-rows">${rows.map((s, i) => `<div class="pr-row${i % 2 ? ' rev' : ''}">${shot(s.image, s.alt, s.bar ?? true)}
<div class="pr-row-tx">${when(s.logo, (l) => `<img class="pr-logo" src="${l}" alt="" aria-hidden="true">`)}${label(s.label)}${h2(s.title)}<p>${s.text}</p>${when(s.points, checklist)}</div></div>`).join('')}</div>`;

/** Invito finale compatto: titolo, una riga, pulsanti. */
export const productCta = ({ title, text, actions: acts }) => `<div class="pr-cta"><div>${h2(title)}<p>${text}</p></div>${actions(acts)}</div>`;
