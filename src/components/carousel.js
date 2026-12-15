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
}
