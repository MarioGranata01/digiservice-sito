import { each } from '../lib/html.js';

/* Icone dei social (SVG in linea, colore = currentColor). */
const ICONS = {
  LinkedIn: '<path fill="currentColor" d="M4.98 3.5a2.48 2.48 0 1 1-4.96 0 2.48 2.48 0 0 1 4.96 0zM.5 8h4v16h-4V8zm7 0h3.8v2.2h.06c.53-1 1.83-2.2 3.77-2.2 4.03 0 4.77 2.65 4.77 6.1V24h-4v-8.1c0-1.93-.03-4.42-2.7-4.42-2.7 0-3.1 2.1-3.1 4.28V24h-4V8z" transform="translate(1.5 -1) scale(.92)"/>',
  Facebook: '<path fill="currentColor" d="M14 8h3V4h-3a5 5 0 0 0-5 5v2H6v4h3v9h4v-9h3l1-4h-4V9a1 1 0 0 1 1-1z"/>',
  Instagram: '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/></g><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/>',
};

/** Icone quadrate dei social: [[nome, url]]. Lo stile dipende dalla classe (es. 'ft-social'). */
export const socialLinks = (items, className) =>
  `<ul class="${className}">${each(items, ([name, url]) => `<li><a href="${url}" target="_blank" rel="noopener" aria-label="${name}" title="${name}"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] ?? ''}</svg></a></li>`)}</ul>`;
