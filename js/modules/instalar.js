// Instalar la app: botón «Instalar» cuando el navegador lo ofrece e instrucciones para cada sistema y navegador.
import { esc, toast } from '../ui.js';
import { icon, plate } from '../lib/icons.js';
import { detect, guide, isStandalone, OS, BROWSERS } from '../lib/platform.js';

const BROWSERS_FOR = {
  android: ['chrome', 'samsung', 'edge', 'firefox', 'opera'],
  ios: ['safari', 'chrome', 'edge', 'firefox'],
  windows: ['chrome', 'edge', 'firefox'],
  mac: ['safari', 'chrome', 'edge', 'firefox'],
  linux: ['chrome', 'edge', 'firefox'],
  chromeos: ['chrome']
};
const DEVICE_ICON = { android: 'phone', ios: 'phone', windows: 'laptop', mac: 'laptop', linux: 'laptop', chromeos: 'laptop' };
const txt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

export async function render(el) {
  const me = detect(navigator.userAgent, navigator.maxTouchPoints || 0);
  let sel = { ...me, os: OS[me.os] ? me.os : 'windows' };
  if (!BROWSERS_FOR[sel.os].includes(sel.browser)) sel.browser = BROWSERS_FOR[sel.os][0];

  el.innerHTML = `
    <div class="page-head"><div><h1>${plate('install', { size: 'title' })}Instalar la app</h1>
      <p>Club Gestor se instala como una aplicación más: con su icono, en su propia ventana y abriendo aunque no haya conexión. Es gratis y no ocupa casi nada; tus datos son los mismos que en la web.</p></div></div>
    <section class="card install-status" data-status aria-live="polite"></section>
    <section class="card">
      <div class="install-for">
        <label for="inOs">Instrucciones para</label>
        <select id="inOs">${Object.entries(OS).map(([k, n]) => `<option value="${k}"${k === sel.os ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select>
        <label for="inBrowser">con</label>
        <select id="inBrowser"></select>
      </div>
      <div data-guide></div>
    </section>
    <p class="hint">¿Dudas? Pulsa el botón «?» y pregunta «cómo instalo la app».</p>`;

  const status = el.querySelector('[data-status]');
  function paintStatus() {
    const detected = `${OS[me.os] || 'este dispositivo'} · ${BROWSERS[me.browser]}`;
    if (isStandalone()) {
      status.innerHTML = `<p class="success">${icon('ok')} Ya estás usando Club Gestor instalada en este dispositivo.</p>`;
      return;
    }
    const can = !!window.__installPrompt;
    status.innerHTML = `<div class="install-row">${plate(DEVICE_ICON[me.os] || 'laptop')}
      <div><strong>Estás en ${esc(detected)}</strong><br><small class="muted">${can ? 'Tu navegador puede instalarla con un clic.' : 'Sigue los pasos de abajo para tu dispositivo.'}</small></div>
      ${can ? `<button class="btn primary" type="button" data-install>${icon('install')} Instalar Club Gestor</button>` : ''}</div>`;
    status.querySelector('[data-install]')?.addEventListener('click', async () => {
      const ev = window.__installPrompt;
      if (!ev) return;
      ev.prompt();
      const { outcome } = await ev.userChoice;
      window.__installPrompt = null;
      if (outcome === 'accepted') toast('Club Gestor se está instalando.');
      paintStatus();
    });
  }
  function paintGuide() {
    const os = el.querySelector('#inOs').value;
    const br = el.querySelector('#inBrowser');
    const keep = br.value;
    br.innerHTML = BROWSERS_FOR[os].map((b) => `<option value="${b}">${esc(BROWSERS[b])}</option>`).join('');
    br.value = BROWSERS_FOR[os].includes(keep) ? keep : (os === me.os && BROWSERS_FOR[os].includes(me.browser) ? me.browser : BROWSERS_FOR[os][0]);
    const g = guide({ os, browser: br.value, iosVersion: os === me.os ? me.iosVersion : 0, firefoxVersion: os === me.os ? me.firefoxVersion : 0 });
    el.querySelector('[data-guide]').innerHTML = `
      <div class="install-guide" data-os="${os}" data-browser="${br.value}">
        <h2>${icon(DEVICE_ICON[os])} ${esc(OS[os])} · ${esc(BROWSERS[br.value])}</h2>
        ${g.steps.length ? `<ol class="install-steps">${g.steps.map((s) => `<li>${plate(s.icon, { size: 'sm' })}<span class="step-text">${txt(s.text)}</span></li>`).join('')}</ol>` : ''}
        ${g.after.filter(Boolean).map((a) => `<p>${txt(a)}</p>`).join('')}
        ${g.note ? `<p class="note">${icon(g.can === 'no' ? 'info' : 'alert')} ${txt(g.note)}</p>` : ''}
      </div>`;
  }
  el.querySelector('#inOs').addEventListener('change', paintGuide);
  el.querySelector('#inBrowser').addEventListener('change', paintGuide);
  el.querySelector('#inBrowser').innerHTML = `<option value="${sel.browser}">${esc(BROWSERS[sel.browser])}</option>`;
  el.querySelector('#inBrowser').value = sel.browser;
  paintStatus();
  paintGuide();
  const onInstallable = () => { if (el.isConnected) paintStatus(); else removeEventListener('clubgestor:installable', onInstallable); };
  addEventListener('clubgestor:installable', onInstallable);
}

// ---------------------------------------------------------------------
// Aviso discreto en Mi equipo: una sola vez por dispositivo (durante esa visita), descartable
// ---------------------------------------------------------------------
const KEY = 'clubgestor:install-hint';
export function installHint({ viewing = false } = {}) {
  if (viewing || isStandalone()) return '';
  try {
    const st = localStorage.getItem(KEY);
    if (!st) { localStorage.setItem(KEY, 'shown'); sessionStorage.setItem(KEY, '1'); }
    else if (!(st === 'shown' && sessionStorage.getItem(KEY) === '1')) return '';
  } catch { return ''; }
  return `<aside class="install-hint no-print" data-install-hint role="note">
    ${icon('install')}<p><strong>Instala Club Gestor en este dispositivo</strong>: se abre como una app, con su icono, y funciona sin conexión.</p>
    <a class="btn small" href="#/instalar">Cómo instalarla</a>
    <button class="icon-btn small" type="button" data-hint-close aria-label="No volver a mostrar">${icon('close')}</button></aside>`;
}
export function wireInstallHint(root) {
  root.querySelector('[data-hint-close]')?.addEventListener('click', (ev) => {
    try { localStorage.setItem(KEY, 'dismissed'); sessionStorage.removeItem(KEY); } catch { /* sin almacenamiento */ }
    ev.currentTarget.closest('[data-install-hint]').remove();
  });
}
