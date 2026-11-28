// Genera el icono de la pestaña y los de la app instalada (PWA) en las dos variantes, a partir de js/lib/icons.js.
// Uso: node tools/iconos-app.mjs   (los PNG los pinta Chromium con Playwright, que ya está instalado en el entorno de pruebas)
import { writeFileSync } from 'fs';
import { iconFile } from '../js/lib/icons.js';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const V = { light: { bg: '#ffffff', fg: '#000000', theme: '#f3f5f7' }, dark: { bg: '#000000', fg: '#ffffff', theme: '#0f1419' } };
const { chromium } = require('playwright');
const browser = await chromium.launch();
const page = await browser.newPage();
for (const [k, v] of Object.entries(V)) {
  writeFileSync(`icons/favicon-${k}.svg`, iconFile('crest', { bg: v.bg, fg: v.fg }) + '\n');
  for (const [name, px, pad] of [[`icon-192-${k}.png`, 192, 0], [`icon-512-${k}.png`, 512, 0], [`icon-maskable-512-${k}.png`, 512, 0.1], [`apple-touch-icon-${k}.png`, 180, 0]]) {
    // «maskable»: el dibujo cabe en la zona segura (80 %) y el fondo llena el cuadrado.
    const inner = iconFile('crest', { bg: v.bg, fg: v.fg, px: Math.round(px * (1 - 2 * pad)) }).replace('rx="14"', pad || name.startsWith('apple') ? 'rx="0"' : 'rx="14"');
    await page.setViewportSize({ width: px, height: px });
    await page.setContent(`<html><body style="margin:0;background:${pad || name.startsWith('apple') ? v.bg : 'transparent'};display:grid;place-items:center;width:${px}px;height:${px}px">${inner}</body></html>`);
    await page.screenshot({ path: `icons/${name}`, omitBackground: !pad && !name.startsWith('apple') });
  }
  writeFileSync(`manifest-${k}.webmanifest`, JSON.stringify({
    name: 'Club Gestor', short_name: 'Club Gestor', description: 'Gestión de la temporada de un equipo de fútbol.',
    lang: 'es', start_url: './#/inicio', scope: './', display: 'standalone', background_color: v.theme, theme_color: v.theme,
    icons: [
      { src: `icons/icon-192-${k}.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: `icons/icon-512-${k}.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: `icons/icon-maskable-512-${k}.png`, sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      { src: `icons/favicon-${k}.svg`, sizes: 'any', type: 'image/svg+xml', purpose: 'any' }
    ]
  }, null, 2) + '\n');
}
await browser.close();
console.log('Iconos de la app generados en icons/ y manifest-*.webmanifest');
