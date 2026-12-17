import { accent, each, when, cls } from '../lib/html.js';
import { canvas } from './scene.js';
import { actions } from './links.js';

/** Etichette "di vetro" che fluttuano sopra la scena (max 3). */
const floatingTags = (tags = []) => each(tags, (t, i) => `<div class="glass float float--${i + 1}" aria-hidden="true"><i></i>${t}</div>`);

/** Fascia di numeri chiave sotto il testo dell'hero: [[valore, didascalia]]. */
const proof = (items) => `<div class="hero-proof rv">${each(items, ([v, t]) => `<div><b>${v}</b>${t}</div>`)}</div>`;

/**
 * Apertura di pagina.
 * { label, title, lead, more, actions, scene, visual, tags, proof, main }
 * label (la piccola etichetta sopra il titolo) è facoltativa. more: secondo paragrafo, più piccolo, sotto il lead.
 * main: true per la home (titolo grande, scena senza cornice).
 * visual: false per un'apertura di solo testo, senza immagine né scena.
 * cls: classi extra della sezione (es. 'hero--deco': bagliore e puntini a destra).
 */
export const hero = (h) => `<section class="${cls('hero', !h.main && 'hero--page', h.visual === false && 'hero--solo', h.cls)}"><div class="in">
<div class="tx">
${when(h.label, () => `<p class="lab rv">${h.label}</p>`)}
<h1 class="${cls('h1', !h.main && 'sm')} rv">${accent(h.title)}</h1>
<span class="dash rv"></span>
${when(h.lead, () => `<p class="lead rv">${h.lead}</p>`)}
${when(h.more, () => `<p class="lead lead--more rv">${accent(h.more)}</p>`)}
${actions(h.actions, 'rv')}
${when(h.proof, () => proof(h.proof))}
</div>
${when(h.visual !== false, () => `<div class="hero-visual">${h.visual ?? canvas(h.scene)}${floatingTags(h.tags)}</div>`)}
</div></section>`;
