import { t } from '../lib/i18n.js';

/** Icona della macchina fotografica per i segnaposto. */
export const CAMERA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8.5A1.5 1.5 0 0 1 5.5 7h2l1.5-2h6l1.5 2h2A1.5 1.5 0 0 1 20 8.5v9a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5z"/><circle cx="12" cy="13" r="3.5"/></svg>';

/**
 * Foto reale, oppure segnaposto con il soggetto consigliato finché la foto manca.
 * { src?, alt, hint, cls? }
 */
export const photo = ({ src, alt, hint, cls = '' }) => (src
  ? `<figure class="photo ${cls}"><img src="${src}" alt="${alt}"></figure>`
  : `<figure class="photo photo--empty ${cls}">${CAMERA}<figcaption>${t('Foto', 'Photo')}: ${hint}</figcaption></figure>`);
