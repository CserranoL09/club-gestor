// Genera los iconos de la pestaña y de la app instalada (PWA) en las dos variantes (clara y oscura) y los dos manifest.
// Todo sale del escudo de js/lib/icons.js. Uso: node tools/iconos-app.mjs
// (los PNG los pinta Chromium con Playwright; las capturas de icons/screens/ las hace el banco de pruebas, ver docs/contexto.md)
//
//   favicon-<v>.svg            pestaña del navegador (y respaldo favicon.ico 16/32/48 para navegadores antiguos)
//   icon-192/512-<v>.png       «any»: Android, Windows, Linux y ChromeOS (cuadrado redondeado, sin margen)
//   icon-maskable-512-<v>.png  «maskable»: Android recorta en círculo o «squircle»; el dibujo queda en la zona segura (80 %)
//   icon-monochrome-512.png    «monochrome»: iconos temáticos de Android 13+ (solo cuenta la silueta)
//   app-<v>.svg                macOS (Safari «Añadir al Dock» prefiere el SVG): forma y margen de los iconos de Apple
//   apple-touch-icon-<v>.png   iPhone/iPad: cuadrado completo, iOS redondea las esquinas
//   sc-<acceso>-<v>.png        iconos de los accesos directos (menú del icono en Android/Windows)
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'fs';
import { iconFile, icon } from '../js/lib/icons.js';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);

const V = { light: { bg: '#ffffff', fg: '#000000', theme: '#f3f5f7' }, dark: { bg: '#000000', fg: '#ffffff', theme: '#0f1419' } };
const SHORTCUTS = [
  { key: 'inicio', name: 'Mi equipo', icon: 'home', url: './#/inicio', description: 'Página de inicio del equipo' },
  { key: 'sesiones', name: 'Sesiones', icon: 'ball', url: './#/sesiones', description: 'Sesiones de entrenamiento' },
  { key: 'partidos', name: 'Partidos', icon: 'matches', url: './#/partidos', description: 'Partidos, convocatorias y actas' },
  { key: 'calendario', name: 'Calendario', icon: 'calendar', url: './#/calendario', description: 'Calendario y horarios' }
];
mkdirSync('icons', { recursive: true });

// Dibujo del escudo (solo el contenido del SVG de 24×24)
const crest = icon('crest').replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
/** SVG cuadrado de `px` con fondo (o transparente) y el dibujo ocupando `glyph` (fracción del lado). */
function svg({ px, bg, fg, radius = 0, inset = 0, glyph = 0.625, draw = crest, stroke = 2 }) {
  const side = px - 2 * inset;
  const g = side * glyph, s = g / 24, off = inset + (side - g) / 2;
  const plate = bg ? `<rect x="${inset}" y="${inset}" width="${side}" height="${side}" rx="${radius}" fill="${bg}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${px} ${px}" width="${px}" height="${px}">${plate}<g transform="translate(${off} ${off}) scale(${s})" fill="none" stroke="${fg}" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${draw}</g></svg>`;
}

const { chromium } = require('playwright');
const browser = await chromium.launch();
const page = await browser.newPage();
async function png(file, svgText, px) {
  await page.setViewportSize({ width: px, height: px });
  await page.setContent(`<html><body style="margin:0;background:transparent">${svgText}</body></html>`);
  const buf = await page.screenshot({ omitBackground: true, clip: { x: 0, y: 0, width: px, height: px } });
  if (file) writeFileSync(file, buf);
  return buf;
}

for (const [k, v] of Object.entries(V)) {
  writeFileSync(`icons/favicon-${k}.svg`, iconFile('crest', { bg: v.bg, fg: v.fg }) + '\n');
  // macOS: lienzo 1024 con la placa de 824 (margen de 100) y esquinas de 185, como los iconos de Apple
  writeFileSync(`icons/app-${k}.svg`, svg({ px: 1024, bg: v.bg, fg: v.fg, inset: 100, radius: 185, glyph: 0.62 }) + '\n');
  for (const px of [192, 512]) await png(`icons/icon-${px}-${k}.png`, svg({ px, bg: v.bg, fg: v.fg, radius: px * 0.22 }), px);
  await png(`icons/icon-maskable-512-${k}.png`, svg({ px: 512, bg: v.bg, fg: v.fg, glyph: 0.5 }), 512);
  await png(`icons/apple-touch-icon-${k}.png`, svg({ px: 180, bg: v.bg, fg: v.fg, glyph: 0.6 }), 180);
  for (const sc of SHORTCUTS) {
    const draw = icon(sc.icon).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
    await png(`icons/sc-${sc.key}-${k}.png`, svg({ px: 96, bg: v.bg, fg: v.fg, radius: 22, glyph: 0.58, draw }), 96);
  }
}
await png('icons/icon-monochrome-512.png', svg({ px: 512, bg: null, fg: '#ffffff', glyph: 0.5 }), 512);

// favicon.ico con PNG de 16, 32 y 48 (formato ICO con imágenes PNG dentro)
const sizes = [16, 32, 48];
const imgs = [];
for (const px of sizes) imgs.push(await png(null, svg({ px, bg: '#000000', fg: '#ffffff', radius: px * 0.22, glyph: 0.7, stroke: px < 24 ? 2.6 : 2.2 }), px));
const head = Buffer.alloc(6 + 16 * sizes.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(sizes.length, 4);
let offset = head.length;
sizes.forEach((px, i) => {
  const e = 6 + i * 16;
  head.writeUInt8(px, e); head.writeUInt8(px, e + 1); head.writeUInt8(0, e + 2); head.writeUInt8(0, e + 3);
  head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(imgs[i].length, e + 8); head.writeUInt32LE(offset, e + 12);
  offset += imgs[i].length;
});
writeFileSync('favicon.ico', Buffer.concat([head, ...imgs]));
await browser.close();

// Capturas para la ventana de instalación (si ya existen en icons/screens/)
const shots = [
  ['inicio-wide.webp', '1280x800', 'wide', 'Mi equipo: próximo partido, sesiones, lesionados y asistencia'],
  ['acta-wide.webp', '1280x800', 'wide', 'Acta del partido en directo con marcador y cronómetro'],
  ['inicio-narrow.webp', '780x1688', 'narrow', 'Mi equipo en el móvil'],
  ['acta-narrow.webp', '780x1688', 'narrow', 'Acta del partido desde el banquillo']
].filter(([f]) => existsSync(`icons/screens/${f}`));

for (const [k, v] of Object.entries(V)) {
  const manifest = {
    id: './',
    name: 'Club Gestor',
    short_name: 'Club Gestor',
    description: 'Planifica la temporada de tu equipo de fútbol: sesiones, periodización, partidos, actas y estadísticas.',
    lang: 'es',
    dir: 'ltr',
    start_url: './#/inicio',
    scope: './',
    display: 'standalone',
    display_override: ['window-controls-overlay', 'standalone'],
    orientation: 'any',
    background_color: v.theme,
    theme_color: v.theme,
    categories: ['sports', 'productivity', 'education'],
    launch_handler: { client_mode: ['navigate-existing', 'auto'] },
    icons: [
      { src: `icons/icon-192-${k}.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: `icons/icon-512-${k}.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: `icons/icon-maskable-512-${k}.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: 'icons/icon-monochrome-512.png', sizes: '512x512', type: 'image/png', purpose: 'monochrome' },
      { src: `icons/app-${k}.svg`, sizes: 'any', type: 'image/svg+xml', purpose: 'any' }
    ],
    shortcuts: SHORTCUTS.map((s) => ({ name: s.name, short_name: s.name, description: s.description, url: s.url,
      icons: [{ src: `icons/sc-${s.key}-${k}.png`, sizes: '96x96', type: 'image/png' }] })),
    screenshots: shots.map(([f, sizesTxt, form, label]) => ({ src: `icons/screens/${f}`, sizes: sizesTxt, type: 'image/webp', form_factor: form, label }))
  };
  writeFileSync(`manifest-${k}.webmanifest`, JSON.stringify(manifest, null, 2) + '\n');
}
console.log(`Iconos generados en icons/, favicon.ico y manifest-light/dark.webmanifest (${shots.length} capturas)`);
