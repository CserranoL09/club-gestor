// Iconos de la interfaz: SVG de línea en blanco y negro (rejilla 24, trazo 2, esquinas redondeadas) con currentColor.
// Casi todos son de Lucide (js/vendor/lucide-icons.js); el balón, la portería y el escudo de la marca son propios.
import { LUCIDE } from '../vendor/lucide-icons.js';

const OWN = {
  // Balón: pentágono central y cinco costuras hasta el borde
  ball: '<circle cx="12" cy="12" r="10"/><path d="m12 7 4.76 3.46-1.82 5.6H9.06l-1.82-5.6z"/><path d="M12 7V2"/><path d="m16.76 10.46 4.75-1.55"/><path d="m14.94 16.06 2.94 4.04"/><path d="m9.06 16.06-2.94 4.04"/><path d="M7.24 10.46 2.49 8.91"/>',
  // Portería con red
  net: '<path d="M2 20V5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v15"/><path d="M7 4v16"/><path d="M12 4v16"/><path d="M17 4v16"/><path d="M2 12h20"/>',
  // Tarjeta roja: rellena, para distinguirla de la amarilla (solo contorno) sin usar color
  'card-red': '<rect width="12" height="18" x="6" y="3" rx="2" fill="currentColor"/>',
  // Marca de la app: escudo con balón
  crest: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><circle cx="12" cy="12" r="4"/>'
};

/** Nombre en la app → dibujo. */
const MAP = {
  home: 'house', club: 'layout-dashboard', teams: 'shield', comments: 'message-square', calendar: 'calendar',
  method: 'book-open', read: 'book-open', staff: 'contact', config: 'settings', planning: 'calendar-range', matches: 'clipboard-list',
  squad: 'users', stats: 'chart-column', teacher: 'graduation-cap', user: 'user', student: 'backpack', self: 'user-round',
  menu: 'menu', theme: 'sun-moon', news: 'sparkles', close: 'x', print: 'printer', sheet: 'file-spreadsheet',
  export: 'file-down', import: 'file-up', share: 'share-2', copy: 'copy', notfound: 'search-x', offline: 'wifi-off',
  alert: 'triangle-alert', error: 'circle-alert', info: 'info', lock: 'lock', eye: 'eye', check: 'check', ok: 'circle-check',
  macro: 'trending-up', morpho: 'repeat', timer: 'timer', report: 'notebook-pen', injury: 'bandage', card: 'rectangle-vertical',
  sub: 'arrow-left-right', edit: 'pencil', attack: 'swords', defense: 'shield', abp: 'flag', 'trans-off': 'arrow-up-right',
  'trans-def': 'arrow-down-left', target: 'target', task: 'puzzle', space: 'ruler', trophy: 'trophy', pin: 'map-pin',
  mail: 'mail', expired: 'hourglass', soon: 'construction', download: 'hard-drive-download', restore: 'archive-restore',
  clean: 'eraser', finish: 'flag-triangle-right', guide: 'compass', library: 'library', moon: 'moon', sun: 'sun',
  star: 'star', help: 'circle-help', facility: 'land-plot', clubnew: 'shield', logout: 'log-out', join: 'graduation-cap',
  'ios-share': 'share', 'add-home': 'square-plus', kebab: 'ellipsis-vertical', install: 'monitor-down', phone: 'smartphone',
  laptop: 'laptop', window: 'app-window', pinned: 'pin'
};

const svgEsc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const hasIcon = (name) => !!(OWN[name] || LUCIDE[MAP[name]]);
const body = (name) => OWN[name] || LUCIDE[MAP[name]] || LUCIDE[name] || '';

/**
 * SVG en línea. Decorativo (aria-hidden) salvo que lleve `label`: entonces role="img" con <title>,
 * para cuando el icono va solo, sin texto al lado.
 */
export function icon(name, { size = null, label = '', cls = '' } = {}) {
  const inner = body(name);
  if (!inner) return '';
  const dim = size ? ` width="${size}" height="${size}"` : '';
  const a11y = label ? ` role="img" aria-label="${svgEsc(label)}"><title>${svgEsc(label)}</title>` : ' aria-hidden="true" focusable="false">';
  return `<svg class="ico-svg${cls ? ' ' + cls : ''}" data-icon="${name}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"${dim} fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"${a11y}${inner}</svg>`;
}

/** Icono sobre placa (botones de inicio, títulos de página, estados vacíos). Su color depende del «Estilo de iconos». */
export function plate(name, { size = '', label = '' } = {}) {
  return `<span class="ico-plate${size ? ' ' + size : ''}"${label ? '' : ' aria-hidden="true"'}>${icon(name, { label })}</span>`;
}

/** Imagen SVG completa (favicon, iconos de la app): placa redondeada con el dibujo. */
export function iconFile(name, { bg = '#000000', fg = '#ffffff', px = 64 } = {}) {
  const inner = body(name);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${px}" height="${px}"><rect width="64" height="64" rx="14" fill="${bg}"/><g transform="translate(12 12) scale(1.6667)" fill="none" stroke="${fg}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${inner}</g></svg>`;
}

/** Estilo efectivo de las placas: 'light' (fondo blanco, dibujo negro) u 'oscuro'. */
export function plateStyle(setting, theme) {
  if (setting === 'light' || setting === 'dark') return setting;
  return theme === 'light' ? 'light' : 'dark';
}
