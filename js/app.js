// Arranque: tema, sesión, cabecera, novedades, estado de la conexión y router.
import { APP_VERSION, CHANGELOG } from './version.js';
import { isConfigured, checkConnection } from './supabase.js';
import { esc, toast, errMsg, ask } from './ui.js';
import { flushAll, flushQueue, pendingCount } from './store.js';
import { startRouter, rerender } from './router.js';
import { initNav, renderNav } from './nav.js';
import {
  S, initAuth, onChange, signOut, selectClub, selectSeason, selectTeam, visibleTeams, isMyTeam,
  roleLabel, isTeacher, takePendingInvite, homePath, isClubManager, stopViewing, clubSettings
} from './session.js';
import { icon, plateStyle } from './lib/icons.js';

const $ = (id) => document.getElementById(id);
const THEME_KEY = 'clubgestor:theme';
const SEEN_KEY = 'clubgestor:seenVersion';

function store(key, value) {
  try {
    if (value === undefined) return localStorage.getItem(key);
    localStorage.setItem(key, value);
  } catch { return null; }
  return value;
}

// ---------------------------------------------------------------------
// Tema oscuro / claro
// ---------------------------------------------------------------------
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#f3f5f7' : '#0f1419';
  applyAccentText();
  applyIconStyle();
}

// Estilo de iconos del club: «Claro» (fondo blanco, dibujo negro), «Oscuro» (fondo negro, dibujo blanco) o «Automático» (según el tema).
// También cambia el icono de la pestaña y el de la app instalada.
export function applyIconStyle() {
  const theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  const style = plateStyle(S.club ? clubSettings().icon_style : 'auto', theme);
  document.documentElement.dataset.icons = style;
  const fav = document.getElementById('favicon');
  if (fav) fav.href = `icons/favicon-${style}.svg`;
  const touch = document.getElementById('touchIcon');
  if (touch) touch.href = `icons/apple-touch-icon-${style}.png`;
  const man = document.getElementById('manifest');
  if (man) man.href = `manifest-${style}.webmanifest`;
  const bar = document.getElementById('iosBar');   // barra de estado del iPhone con la app instalada
  if (bar) bar.content = theme === 'light' ? 'default' : 'black';
}
window.addEventListener('clubgestor:icon-style', applyIconStyle);

// Color del club como TEXTO: se aclara (tema oscuro) u oscurece (tema claro) hasta llegar a 4,5:1 de contraste.
const lum = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; })
    .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
};
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const mix = (hex, to, t) => {
  const a = parseInt(hex.slice(1), 16), b = parseInt(to.slice(1), 16);
  const c = [16, 8, 0].map((sh) => Math.round(((a >> sh) & 255) * (1 - t) + ((b >> sh) & 255) * t));
  return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
};
export function textTone(hex, theme) {
  const base = /^#[0-9a-f]{6}$/i.test(hex || '') ? hex : '#22c55e';
  const bg = theme === 'light' ? '#eef1f4' : '#1f2832';            // el fondo más desfavorable de cada tema
  const to = theme === 'light' ? '#000000' : '#ffffff';
  for (let t = 0; t <= 1; t += 0.05) { const c = mix(base, to, t); if (contrast(c, bg) >= 4.5) return c; }
  return to;
}
function applyAccentText() {
  const theme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  document.documentElement.style.setProperty('--accent-text', textTone(S.club?.primary_color, theme));
}
// Orden: lo que elige cada persona en su dispositivo (◐) > tema del club > sistema.
const systemTheme = () => (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
const themeFor = () => store(THEME_KEY) || S.club?.theme || systemTheme();
applyTheme(store(THEME_KEY) || systemTheme());
$('themeBtn').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next);
  store(THEME_KEY, next);
});

// ---------------------------------------------------------------------
// Versión y novedades
// ---------------------------------------------------------------------
$('appVersion').textContent = 'v' + APP_VERSION;
// Iconos de la cabecera (el HTML solo lleva el texto para lectores de pantalla)
$('themeBtn').innerHTML = icon('theme');
$('newsBtn').insertAdjacentHTML('afterbegin', icon('news'));
$('userBtn').innerHTML = icon('menu');
document.querySelector('#moreDlg [data-close]').innerHTML = icon('close');

// ---------------------------------------------------------------------
// Asistente de ayuda: botón «?» fijo y tecla «?» (o Ctrl + /). El panel y su base se cargan al abrirlo.
// ---------------------------------------------------------------------
const helpBtn = document.createElement('button');
helpBtn.id = 'helpBtn';
helpBtn.type = 'button';
helpBtn.className = 'help-fab no-print';
helpBtn.setAttribute('aria-label', 'Ayuda (tecla ?)');
helpBtn.setAttribute('aria-haspopup', 'dialog');
helpBtn.title = 'Ayuda · tecla ?';
helpBtn.innerHTML = icon('help');
document.body.appendChild(helpBtn);
const help = () => import('./lib/help.js');
helpBtn.addEventListener('click', () => help().then((m) => m.toggleHelp()).catch((err) => toast(errMsg(err), 'err')));
document.addEventListener('keydown', (ev) => {
  const typing = ev.target.closest?.('input, textarea, select, [contenteditable=""], [contenteditable="true"]');
  if ((ev.key === '?' && !typing && !ev.ctrlKey && !ev.metaKey && !ev.altKey) || ((ev.ctrlKey || ev.metaKey) && ev.key === '/')) {
    if (document.querySelector('dialog[open]:not(#helpDlg)')) return;   // no encima de otro diálogo
    ev.preventDefault();
    help().then((m) => m.toggleHelp());
  }
});
if (store(SEEN_KEY) !== APP_VERSION) $('newsDot').hidden = false;
$('newsBtn').addEventListener('click', () => {
  $('newsBody').innerHTML = CHANGELOG.map((e) => `
    <div class="news-entry">
      <h3>v${esc(e.version)} · ${esc(e.date)}</h3>
      <ul>${e.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
    </div>`).join('');
  $('newsDlg').showModal();
  store(SEEN_KEY, APP_VERSION);
  $('newsDot').hidden = true;
});

// ---------------------------------------------------------------------
// Cabecera: club, temporada, equipo y menú del usuario
// ---------------------------------------------------------------------
// Texto sobre el color del club (botones principales): negro o blanco, el que más contraste tenga.
function readableInk(hex) {
  const c = /^#[0-9a-f]{6}$/i.test(hex || '') ? hex : '#22c55e';
  return contrast(c, '#0b1410') >= contrast(c, '#ffffff') ? '#0b1410' : '#ffffff';
}

function renderHeader() {
  const root = document.documentElement.style;
  const club = S.club;
  applyTheme(themeFor());
  if (club) {
    root.setProperty('--accent', club.primary_color);
    root.setProperty('--accent-2', club.secondary_color);
    root.setProperty('--accent-ink', readableInk(club.primary_color));
    applyAccentText();
    document.documentElement.dataset.font = club.font || 'saira';
  } else {
    ['--accent', '--accent-2', '--accent-ink'].forEach((p) => root.removeProperty(p));
    applyAccentText();
    delete document.documentElement.dataset.font;
  }

  $('clubName').textContent = club?.name || 'Club Gestor';
  const sub = [S.season?.name && 'Temporada ' + S.season.name, S.team?.name, roleLabel()].filter(Boolean);
  $('clubSub').textContent = sub.length ? sub.join(' · ') : (S.user ? 'Sin club' : 'Gestión de la temporada');
  const crest = $('crest');
  // Si la imagen no carga, se ve el degradado con los colores del club.
  crest.style.backgroundImage = S.crestUrl ? `url("${S.crestUrl}"), linear-gradient(135deg, var(--accent), var(--accent-2))` : '';
  crest.textContent = !S.crestUrl && club ? (club.short_name || club.name).slice(0, 3).toUpperCase() : '';
  document.title = club ? `${club.short_name || club.name} · Club Gestor` : 'Club Gestor';

  // Temporada y equipo
  const seasonSel = $('seasonSel');
  const teamSel = $('teamSel');
  seasonSel.innerHTML = S.seasons.length
    ? S.seasons.map((s) => `<option value="${esc(s.id)}"${s.id === S.season?.id ? ' selected' : ''}>${esc(s.name)}</option>`).join('')
    : '<option>Temporada</option>';
  seasonSel.disabled = S.seasons.length < 2;
  const teams = visibleTeams();
  const mine = teams.filter((t) => isMyTeam(t.id));
  const others = teams.filter((t) => !isMyTeam(t.id));
  const opt = (t) => `<option value="${esc(t.id)}"${t.id === S.team?.id ? ' selected' : ''}>${esc(t.name)}</option>`;
  teamSel.innerHTML = !teams.length ? '<option>Sin equipos</option>'
    : mine.length && others.length
      ? `<optgroup label="Mis equipos">${mine.map(opt).join('')}</optgroup><optgroup label="Otros equipos del club">${others.map(opt).join('')}</optgroup>`
      : teams.map(opt).join('');
  teamSel.disabled = teams.length < 2;
  $('ctxBar').hidden = !S.club;

  // Profesor viendo el club de un alumno
  const vb = $('viewBanner');
  vb.hidden = !S.viewing;
  document.body.classList.toggle('viewing', !!S.viewing);
  if (S.viewing) {
    vb.innerHTML = `<span>${icon('eye')} Estás viendo el club de <strong>${esc(S.viewing.student)}</strong> (${esc(S.club?.name || '')}) · solo lectura: puedes dejar comentarios en cada apartado.</span>
      <button class="btn small" type="button" data-stop-view>Volver al panel del profesor</button>`;
    vb.querySelector('[data-stop-view]').addEventListener('click', async () => {
      try { await stopViewing(); location.hash = '#/profesor'; } catch (err) { toast(errMsg(err), 'err'); }
    });
  }

  renderMenu();
}

function renderMenu() {
  const menu = $('userMenu');
  if (!S.user) {
    menu.innerHTML = isConfigured
      ? '<p class="menu-user">Sin sesión</p><a role="menuitem" href="#/login">Entrar o crear cuenta</a>'
      : '<p class="menu-user">Modo de prueba</p><a role="menuitem" href="#/inicio">Inicio</a>';
    return;
  }
  const name = S.profile?.full_name || S.user.email;
  const clubs = S.viewing ? `<button role="menuitem" type="button" data-action="stop-view">← Volver a mi panel de profesor</button><hr>` : S.memberships.length > 1 ? `
    <p class="menu-label">Mis clubes</p>
    ${S.memberships.map((m) => `
      <button role="menuitemradio" type="button" data-club="${esc(m.club.id)}" aria-checked="${m.club.id === S.club?.id}">
        ${m.club.id === S.club?.id ? icon('check') + ' ' : ''}${esc(m.club.name)} <small>${esc(roleLabel(m.role))}</small>
      </button>`).join('')}
    <hr>` : '';
  menu.innerHTML = `
    <p class="menu-user"><strong>${esc(name)}</strong><br><small>${esc(S.user.email || '')}</small></p>
    ${clubs}
    <a role="menuitem" href="#/perfil">${icon('user')} Mi perfil</a>
    ${S.club && !S.viewing ? `<a role="menuitem" href="#/config">${icon('config')} Configuración del club</a>` : ''}
    ${isTeacher() ? `<a role="menuitem" href="#/profesor">${icon('teacher')} Panel del profesor</a>` : ''}
    <a role="menuitem" href="#/unirse">${icon('student')} Unirme a una clase</a>
    <a role="menuitem" href="#/instalar">${icon('install')} Instalar la app</a>
    <a role="menuitem" href="#/bienvenida?nuevo=1">${icon('clubnew')} Crear otro club</a>
    <hr>
    <button role="menuitem" type="button" data-action="logout">${icon('logout')} Cerrar sesión</button>`;
}

const menu = $('userMenu');
function closeMenu() { menu.hidden = true; $('userBtn').setAttribute('aria-expanded', 'false'); }
$('userBtn').addEventListener('click', (ev) => {
  ev.stopPropagation();
  menu.hidden = !menu.hidden;
  $('userBtn').setAttribute('aria-expanded', String(!menu.hidden));
});
document.addEventListener('click', (ev) => { if (!menu.hidden && !menu.contains(ev.target)) closeMenu(); });
document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && !menu.hidden) { closeMenu(); $('userBtn').focus(); } });
menu.addEventListener('click', async (ev) => {
  const el = ev.target.closest('a, button');
  if (!el) return;
  closeMenu();
  if (el.dataset.club && el.dataset.club !== S.club?.id) {
    try { await selectClub(el.dataset.club); location.hash = '#' + homePath(); } catch (err) { toast(errMsg(err), 'err'); }
  }
  if (el.dataset.action === 'stop-view') {
    try { await stopViewing(); location.hash = '#/profesor'; } catch (err) { toast(errMsg(err), 'err'); }
  }
  if (el.dataset.action === 'logout') {
    // Primero se guarda lo que esté a medias; si algo no se puede enviar (sin conexión), se avisa antes de perderlo.
    try { await flushAll(); await flushQueue(); } catch { /* se avisa abajo */ }
    const n = pendingCount();
    if (n && !(await ask(`Tienes ${n === 1 ? 'un cambio' : `${n} cambios`} sin guardar porque no hay conexión. Si cierras la sesión ahora, se perderán. Espera a tener conexión para no perderlos.`,
      { title: '¿Cerrar sesión sin guardar?', yes: 'Cerrar sesión igualmente', no: 'Esperar', danger: true }))) return;
    await signOut();
    toast('Has cerrado la sesión.');
    location.hash = '#/login';
  }
});

$('seasonSel').addEventListener('change', (ev) => selectSeason(ev.target.value));
$('teamSel').addEventListener('change', (ev) => selectTeam(ev.target.value));

// ---------------------------------------------------------------------
// Conexión con Supabase
// ---------------------------------------------------------------------
const BANNERS = {
  'sin-configurar': '<strong>Falta configurar Supabase.</strong> La app funciona en modo de prueba: rellena <code>js/config.js</code> con la Project URL y la clave anon de tu proyecto.',
  'falta-sql': '<strong>Falta instalar la base de datos.</strong> Pega <code>supabase/instalar.sql</code> en el SQL Editor de Supabase y pulsa Run.',
  error: '<strong>No se puede conectar con Supabase.</strong> Revisa tu conexión a internet. Si el proyecto lleva días sin usarse, reactívalo desde el panel de Supabase (Restore project).',
  offline: '<strong>Sin conexión.</strong> Club Gestor se ha abierto desde este dispositivo. Lo que hagas se guarda aquí y se envía solo al volver la conexión; lo que no hayas abierto antes se cargará entonces.'
};
const STATUS = {
  ok: ['on', 'Conectado a Supabase'],
  'falta-sql': ['off', 'Supabase responde, pero falta instalar la base de datos'],
  error: ['off', 'Sin conexión con Supabase'],
  offline: ['off', 'Sin conexión a internet'],
  'sin-configurar': ['', 'Supabase sin configurar']
};
async function showConnection() {
  let state = await checkConnection();
  if (state === 'error' && navigator.onLine === false) state = 'offline';   // sin internet: no es un problema de Supabase
  const conn = $('connStatus');
  conn.className = 'conn ' + STATUS[state][0];
  conn.title = STATUS[state][1];
  conn.setAttribute('aria-label', STATUS[state][1]);
  const banner = $('setupBanner');
  banner.hidden = !BANNERS[state];
  if (BANNERS[state]) banner.innerHTML = BANNERS[state];
}
addEventListener('online', showConnection);
addEventListener('offline', showConnection);

// ---------------------------------------------------------------------
// Protección de rutas
// ---------------------------------------------------------------------
function guard(route, path) {
  if (!isConfigured) return null;                         // modo de prueba: todo abierto
  if (S.recovery && S.user) return path === '/nueva-clave' ? null : '/nueva-clave';
  if (!S.user) return route.public ? null : '/login';
  if (path === '/login') return homePath();
  if (!S.memberships.length && !route.noClub && !S.viewing) return '/bienvenida';
  if (route.managers && !isClubManager()) return '/inicio';   // panel y equipos: Dirección y Coordinación
  return null;
}

// ---------------------------------------------------------------------
// Arranque
// ---------------------------------------------------------------------
showConnection();

// ---------------------------------------------------------------------
// Versión nueva publicada: se avisa y se recarga con los archivos nuevos
// ---------------------------------------------------------------------
let swReg = null;
async function checkUpdate() {
  swReg?.update().catch(() => {});   // el service worker también mira si hay versión nueva
  try {
    const r = await fetch(`js/version.js?t=${Date.now()}`, { cache: 'no-store' });
    const v = (await r.text()).match(/APP_VERSION = '([^']+)'/)?.[1];
    if (!v || v === APP_VERSION) return;
    showUpdateBar(v);
  } catch { /* sin conexión */ }
}
function showUpdateBar(v = '') {
  if (document.getElementById('updateBar')) return;
  const bar = document.createElement('div');
  bar.id = 'updateBar';
  bar.className = 'update-bar';
  bar.setAttribute('role', 'status');
  bar.innerHTML = `<span>Hay una versión nueva de Club Gestor${v ? ` (v${esc(v)})` : ''}.</span><button class="btn small primary" type="button">Actualizar</button>`;
  bar.querySelector('button').addEventListener('click', async (ev) => {
    ev.currentTarget.disabled = true;
    await flushPending();
    await activateNewWorker();
    // Pide de nuevo la página para que el navegador no use la guardada.
    try { await fetch('./', { cache: 'reload' }); await fetch('./index.html', { cache: 'reload' }); } catch { /* sin conexión: se recarga igual */ }
    location.reload();
  });
  document.body.appendChild(bar);
}
/** Si hay un service worker nuevo esperando (o instalándose), lo activa antes de recargar. Nunca sin que la persona pulse «Actualizar». */
async function activateNewWorker() {
  if (!swReg) return;
  try {
    await swReg.update();
    const t0 = Date.now();
    while (swReg.installing && !swReg.waiting && Date.now() - t0 < 10000) await new Promise((r) => setTimeout(r, 200));
    const w = swReg.waiting;
    if (!w) return;
    const changed = new Promise((r) => { navigator.serviceWorker.addEventListener('controllerchange', r, { once: true }); setTimeout(r, 4000); });
    w.postMessage('SKIP_WAITING');
    await changed;
  } catch { /* sin conexión o sin service worker: se recarga igual */ }
}
async function flushPending() { try { (await import('./store.js')).flushAll(); } catch { /* nada pendiente */ } }
// Service worker: app instalable y que abre sin conexión (solo archivos de la app; los datos siguen yendo a Supabase).
if ('serviceWorker' in navigator && (location.protocol === 'https:' || ['localhost', '127.0.0.1'].includes(location.hostname))) {
  navigator.serviceWorker.register('./sw.js', { scope: './' }).then((reg) => {
    swReg = reg;
    if (reg.waiting && navigator.serviceWorker.controller) showUpdateBar();
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      w?.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) showUpdateBar(); });
    });
  }).catch((err) => console.warn('Service worker no registrado:', err));
}
// Aviso de instalación del navegador (Chrome, Edge, Android): se guarda para el botón «Instalar» de la página «Instalar la app».
window.addEventListener('beforeinstallprompt', (ev) => {
  ev.preventDefault();
  window.__installPrompt = ev;
  window.dispatchEvent(new Event('clubgestor:installable'));
});
window.addEventListener('appinstalled', () => {
  window.__installPrompt = null;
  try { localStorage.setItem('clubgestor:installed', '1'); } catch { /* sin almacenamiento */ }
  window.dispatchEvent(new Event('clubgestor:installable'));
});

checkUpdate();
setInterval(checkUpdate, 5 * 60 * 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkUpdate(); });

(async () => {
  try {
    await initAuth();
  } catch (err) {
    console.error(err);
    toast(errMsg(err), 'err', 8000);
  }
  renderHeader();

  let lastUser = S.user?.id || null;
  onChange((ev) => {
    renderHeader();
    renderNav();
    if (ev.detail?.light) return;
    const uid = S.user?.id || null;
    if (uid && uid !== lastUser) {
      // Acaba de entrar: primero una invitación pendiente, si la hay.
      const token = takePendingInvite();
      lastUser = uid;
      if (token) { location.hash = '#/invitacion/' + token; return; }
      if (location.hash.startsWith('#/login') || !location.hash || location.hash === '#/') { location.hash = '#' + homePath(); return; }
    }
    lastUser = uid;
    rerender();
  });

  if (S.user) {
    const token = takePendingInvite();
    if (token) location.replace('#/invitacion/' + token);
  }
  // Sin ruta: cada perfil entra en su página (Dirección y Coordinación, al panel del club).
  if (!location.hash || location.hash === '#' || location.hash === '#/') location.replace('#' + homePath());
  initNav();
  startRouter($('main'), { guard });
})();
