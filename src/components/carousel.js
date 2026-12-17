import { t } from '../lib/i18n.js';
import { each, $, $$ } from '../lib/html.js';

/*
 * Carosello di foto (es. foto degli eventi): le immagini si alternano in dissolvenza lenta,
 * con frecce e pallini. Si ferma con il mouse sopra o con il focus; con «riduci movimento»
 * non scorre da solo. Senza foto mostra un segnaposto.
 */
const SECONDS = 5;

export const photoCarousel = (photos, label) => {
  if (!photos.length) return `<div class="pc pc--empty"><span>${t('[Foto degli eventi da inserire]', '[Event photos to be added]')}</span></div>`;
  const alt = String(t('Digiservice a un evento', 'Digiservice at an event'));
  const arrows = photos.length > 1
    ? `<button type="button" class="pc-arrow pc-prev" data-pc="-1" aria-label="${t('Foto precedente', 'Previous photo')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
<button type="button" class="pc-arrow pc-next" data-pc="1" aria-label="${t('Foto successiva', 'Next photo')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
<div class="pc-dots">${each(photos, (p, i) => `<button type="button" data-pc-to="${i}" aria-label="${t('Foto', 'Photo')} ${i + 1}"${i ? '' : ' aria-current="true"'}></button>`)}</div>`
    : '';
  return `<div class="pc" role="region" aria-roledescription="${t('carosello', 'carousel')}" aria-label="${label}">
${each(photos, (src, i) => `<img class="${i ? '' : 'is-on'}" src="${src}" alt="${alt}"${i ? ' loading="lazy"' : ''}>`)}${arrows}</div>`;
};

let timers = [];

/** Attiva i caroselli presenti nella pagina (chiamata dal router a ogni cambio pagina). */
export function mountCarousels(root = document) {
  timers.forEach(clearInterval);
  timers = [];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  $$('.pc', root).forEach((el) => {
    const imgs = $$('img', el);
    const dots = $$('[data-pc-to]', el);
    if (imgs.length < 2) return;
    let i = 0, paused = false;
    const show = (n) => {
      i = (n + imgs.length) % imgs.length;
      imgs.forEach((im, k) => im.classList.toggle('is-on', k === i));
      dots.forEach((d, k) => (k === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
    };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      show(b.dataset.pcTo !== undefined ? Number(b.dataset.pcTo) : i + Number(b.dataset.pc));
    });
    el.addEventListener('mouseenter', () => { paused = true; });
    el.addEventListener('mouseleave', () => { paused = false; });
    el.addEventListener('focusin', () => { paused = true; });
    el.addEventListener('focusout', () => { paused = false; });
    if (!still) timers.push(setInterval(() => { if (!paused && !document.hidden) show(i + 1); }, SECONDS * 1000));
  });
  $$('.ps', root).forEach((el) => mountStrip(el, still));
}

/*
 * Nastro di foto (es. pagina Eventi): foto affiancate, tutte alla stessa altezza e intere (nessun ritaglio),
 * circa tre alla volta su desktop. Scorre di continuo, a velocità moderata (SPEED pixel al secondo), e gira senza fine:
 * le foto sono ripetute due volte, così dopo l'ultima ricompare la prima senza salti.
 * Le frecce spostano il nastro di una foto avanti o indietro SENZA fermarlo: lo spostamento si somma allo scorrimento.
 * Si può anche trascinare con il dito o il mouse: lasciato, riprende subito a scorrere.
 * Con «riduci movimento» non scorre da solo: si sfoglia con le frecce.
 */
const SPEED = 50;
const ARROW = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

export const photoStrip = (photos, label) => {
  if (!photos.length) return `<div class="ps ps--empty"><span>${t('[Foto degli eventi da inserire]', '[Event photos to be added]')}</span></div>`;
  const items = (copy) => each(photos, (p) => `<figure class="ps-item"${copy ? ' aria-hidden="true"' : ''}><img src="${p.src}" alt="${copy ? '' : p.alt}" draggable="false"></figure>`);
  return `<div class="ps" role="region" aria-roledescription="${t('carosello', 'carousel')}" aria-label="${label}">
<div class="ps-view"><div class="ps-rail">${items(false)}${items(true)}</div></div>
<button type="button" class="pc-arrow ps-prev" data-ps="-1" aria-label="${t('Foto precedenti', 'Previous photos')}">${ARROW('M15 5l-7 7 7 7')}</button>
<button type="button" class="pc-arrow ps-next" data-ps="1" aria-label="${t('Foto successive', 'Next photos')}">${ARROW('M9 5l7 7-7 7')}</button></div>`;
};

function mountStrip(el, still) {
  const view = $('.ps-view', el), rail = $('.ps-rail', el);
  if (!rail) return;
  const items = [...rail.children];
  const half = () => (items.length > 1 ? items[items.length / 2].offsetLeft : 1); // larghezza di un giro completo
  const wrap = (x) => { const h = half(); return ((x % h) + h) % h; };
  const flowing = !still; // con «riduci movimento» resta fermo: si sfoglia solo con le frecce
  let pos = 0, drag = null, last = performance.now();
  let shift = null; // spostamento in corso dovuto alle frecce: { dist, done, t0 }
  const DUR = still ? 1 : 500;

  /* Frecce: aggiunge allo scorrimento la distanza fino all'inizio della foto successiva (o precedente) */
  const go = (dir) => {
    const remaining = shift ? shift.dist - shift.done : 0;
    let g = wrap(pos + remaining); // dove arriverebbe il nastro con gli spostamenti già chiesti
    if (dir < 0 && g < 2) g += half(); // dalla prima foto, indietro si passa all'ultima
    const starts = items.map((it) => it.offsetLeft);
    const to = dir > 0 ? starts.find((s) => s > g + 2) : [...starts].reverse().find((s) => s < g - 2);
    if (to === undefined) return;
    shift = { dist: remaining + (to - g), done: 0, t0: performance.now() };
  };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ps]');
    if (b) go(Number(b.dataset.ps));
  });

  /* Trascinamento con dito o mouse */
  view.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, pos }; shift = null; view.setPointerCapture(e.pointerId); });
  view.addEventListener('pointermove', (e) => { if (drag) pos = drag.pos - (e.clientX - drag.x); });
  const end = () => { drag = null; };
  view.addEventListener('pointerup', end);
  view.addEventListener('pointercancel', end);

  const frame = (now) => {
    if (!el.isConnected) return; // pagina cambiata: il nastro si ferma
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (flowing && !drag) pos += SPEED * dt;
    if (shift) {
      const k = Math.min((now - shift.t0) / DUR, 1), e = 1 - (1 - k) ** 3;
      const target = shift.dist * e;
      pos += target - shift.done;
      shift.done = target;
      if (k === 1) shift = null;
    }
    if (!drag) pos = wrap(pos);
    rail.style.transform = `translate3d(${-wrap(pos)}px, 0, 0)`;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}
