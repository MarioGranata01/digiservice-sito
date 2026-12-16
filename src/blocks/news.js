import { t } from '../lib/i18n.js';
import { extLink, link } from '../components/links.js';
import { label } from '../components/text.js';
import { photoStrip } from '../components/carousel.js';
import { each, accent, when } from '../lib/html.js';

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

/**
 * Eventi per gruppi: tre riquadri di testo sfalsati in altezza (il centrale in vinaccia).
 * groups: [{ label, title, text, link? }]
 */
export const eventGroups = (groups) => `<div class="evg">${each(groups, (g) => `<article>
${label(g.label)}<h3>${accent(g.title)}</h3><p>${g.text}</p>${when(g.link, (l) => link(l.to, l.label, 'arrow'))}</article>`)}</div>`;

/** Foto degli eventi: tutte insieme in un carosello a nastro (components/carousel.js). photos: [{ src, alt }] */
export const eventPhotos = (photos) => photoStrip(photos, t('Foto dagli eventi', 'Photos from our events'));
