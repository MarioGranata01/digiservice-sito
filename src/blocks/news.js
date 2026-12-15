import { t } from '../lib/i18n.js';
import { extLink } from '../components/links.js';
import { each } from '../lib/html.js';

/*
 * Blocchi di News ed eventi (dati in data/news.js). Nessuna immagine: schede di solo testo,
 * con lo stesso stile delle altre pagine (bordi sottili, accento rosso).
 */

const READ = () => t("Leggi l'articolo", 'Read the article');

/** Scheda di un articolo, come una pagina di giornale: testata centrata, data, titolo in serif, capolettera, firma. */
export const articleCard = (a) => `<article class="nw-card">
<header class="nw-mast">${t('Il blog di Digiservice', 'The Digiservice blog')}</header>
<time class="nw-date">${a.date}</time><h3>${a.title}</h3><p class="nw-lede">${a.summary}</p>
<footer class="nw-foot"><span class="nw-author">${t('di', 'by')} <b>${a.author}</b></span>${extLink(a.url, READ())}</footer></article>`;

/** Griglia di schede articolo. */
export const articleGrid = (articles) => `<div class="nw-grid">${each(articles, articleCard)}</div>`;

const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.6"/></svg>';

/** Scheda di un evento, come un biglietto: matrice con mese e anno, linea tratteggiata, dettagli. */
export const eventCard = (e) => `<article class="nw-ev">
<div class="nw-ev-stub">${e.month ? `<span>${e.month}</span>` : ''}<b>${e.year}</b></div>
<div class="nw-ev-body"><h3>${e.title}</h3>${e.place ? `<span class="nw-ev-place">${PIN}${e.place}</span>` : ''}<p>${e.text}</p></div></article>`;

export const eventList = (events) => `<div class="nw-evs">${each(events, eventCard)}</div>`;


