// Service worker de Club Gestor: permite instalar la app y abrirla sin conexión.
// Solo guarda los archivos propios de la app (HTML, CSS, JS, iconos). Nunca guarda nada de Supabase (datos ni imágenes):
// esas peticiones van siempre por la red y, sin conexión, los cambios esperan en la cola de store.js.
// La versión y la lista de archivos las escribe tools/versionar.py: no editar a mano el bloque marcado.

// versión:inicio
const VERSION = '0.27.0';
const PRECACHE = [
  "./",
  "index.html",
  "css/app.css?v=0.27.0",
  "js/app.js?v=0.27.0",
  "js/config.js?v=0.27.0",
  "js/lib/acta.js?v=0.27.0",
  "js/lib/backup.js?v=0.27.0",
  "js/lib/calendar.js?v=0.27.0",
  "js/lib/charts.js?v=0.27.0",
  "js/lib/clubdata.js?v=0.27.0",
  "js/lib/comments.js?v=0.27.0",
  "js/lib/dates.js?v=0.27.0",
  "js/lib/excelbook.js?v=0.27.0",
  "js/lib/excelimport.js?v=0.27.0",
  "js/lib/help-data.js?v=0.27.0",
  "js/lib/help-search.js?v=0.27.0",
  "js/lib/help.js?v=0.27.0",
  "js/lib/icons.js?v=0.27.0",
  "js/lib/images.js?v=0.27.0",
  "js/lib/layout.js?v=0.27.0",
  "js/lib/macro.js?v=0.27.0",
  "js/lib/matches.js?v=0.27.0",
  "js/lib/methodology.js?v=0.27.0",
  "js/lib/morpho.js?v=0.27.0",
  "js/lib/periodization.js?v=0.27.0",
  "js/lib/platform.js?v=0.27.0",
  "js/lib/players.js?v=0.27.0",
  "js/lib/post.js?v=0.27.0",
  "js/lib/print.js?v=0.27.0",
  "js/lib/seasonstats.js?v=0.27.0",
  "js/lib/sectioncomments.js?v=0.27.0",
  "js/lib/sessions.js?v=0.27.0",
  "js/lib/xlsx.js?v=0.27.0",
  "js/modules/acta.js?v=0.27.0",
  "js/modules/asistente-club.js?v=0.27.0",
  "js/modules/bienvenida.js?v=0.27.0",
  "js/modules/calendario-horarios.js?v=0.27.0",
  "js/modules/calendario.js?v=0.27.0",
  "js/modules/club-form.js?v=0.27.0",
  "js/modules/club.js?v=0.27.0",
  "js/modules/comentarios.js?v=0.27.0",
  "js/modules/config-copia.js?v=0.27.0",
  "js/modules/config-excel.js?v=0.27.0",
  "js/modules/config-identidad.js?v=0.27.0",
  "js/modules/config-inicio.js?v=0.27.0",
  "js/modules/config-instalaciones.js?v=0.27.0",
  "js/modules/config-personas.js?v=0.27.0",
  "js/modules/config-temporadas.js?v=0.27.0",
  "js/modules/config.js?v=0.27.0",
  "js/modules/equipos.js?v=0.27.0",
  "js/modules/estadisticas.js?v=0.27.0",
  "js/modules/inicio.js?v=0.27.0",
  "js/modules/instalar.js?v=0.27.0",
  "js/modules/invitacion.js?v=0.27.0",
  "js/modules/jugador.js?v=0.27.0",
  "js/modules/list.js?v=0.27.0",
  "js/modules/login.js?v=0.27.0",
  "js/modules/macrociclo.js?v=0.27.0",
  "js/modules/metodologia-modelo.js?v=0.27.0",
  "js/modules/metodologia-objetivos.js?v=0.27.0",
  "js/modules/metodologia-plantillas.js?v=0.27.0",
  "js/modules/metodologia-tareas.js?v=0.27.0",
  "js/modules/metodologia.js?v=0.27.0",
  "js/modules/morfociclo.js?v=0.27.0",
  "js/modules/partidos.js?v=0.27.0",
  "js/modules/perfil.js?v=0.27.0",
  "js/modules/periodizacion.js?v=0.27.0",
  "js/modules/placeholder.js?v=0.27.0",
  "js/modules/planificacion.js?v=0.27.0",
  "js/modules/plantilla.js?v=0.27.0",
  "js/modules/postpartido.js?v=0.27.0",
  "js/modules/prepartido.js?v=0.27.0",
  "js/modules/profesor.js?v=0.27.0",
  "js/modules/sesion.js?v=0.27.0",
  "js/modules/sesiones.js?v=0.27.0",
  "js/modules/unirse.js?v=0.27.0",
  "js/nav.js?v=0.27.0",
  "js/router.js?v=0.27.0",
  "js/session.js?v=0.27.0",
  "js/store.js?v=0.27.0",
  "js/supabase.js?v=0.27.0",
  "js/ui.js?v=0.27.0",
  "js/vendor/lucide-icons.js?v=0.27.0",
  "js/vendor/supabase-js-2.118.0.min.js?v=0.27.0",
  "js/version.js?v=0.27.0",
  "icons/app-dark.svg",
  "icons/app-light.svg",
  "icons/apple-touch-icon-dark.png",
  "icons/apple-touch-icon-light.png",
  "icons/favicon-dark.svg",
  "icons/favicon-light.svg",
  "icons/icon-192-dark.png",
  "icons/icon-192-light.png",
  "icons/icon-512-dark.png",
  "icons/icon-512-light.png",
  "icons/icon-maskable-512-dark.png",
  "icons/icon-maskable-512-light.png",
  "icons/icon-monochrome-512.png",
  "icons/sc-calendario-dark.png",
  "icons/sc-calendario-light.png",
  "icons/sc-inicio-dark.png",
  "icons/sc-inicio-light.png",
  "icons/sc-partidos-dark.png",
  "icons/sc-partidos-light.png",
  "icons/sc-sesiones-dark.png",
  "icons/sc-sesiones-light.png",
  "favicon.ico",
  "manifest-light.webmanifest",
  "manifest-dark.webmanifest"
];
// versión:fin

const PREFIX = 'club-gestor-';
const CACHE = PREFIX + VERSION;
const SCOPE = new URL(self.registration.scope).pathname;

self.addEventListener('install', (ev) => {
  // Si algún archivo falla se instala igual (se pedirá por la red la próxima vez).
  ev.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(PRECACHE.map((u) => c.add(new Request(u, { cache: 'reload' }))))));
});

const num = (name) => name.slice(PREFIX.length).split('.').map((n) => +n || 0);
const newer = (a, b) => { const x = num(a), y = num(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };

self.addEventListener('activate', (ev) => {
  ev.waitUntil((async () => {
    // Se conserva la versión anterior por si queda una pestaña abierta con ella; las más viejas se borran.
    const names = (await caches.keys()).filter((n) => n.startsWith(PREFIX) && n !== CACHE).sort((a, b) => (newer(a, b) ? -1 : 1));
    await Promise.all(names.slice(1).map((n) => caches.delete(n)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (ev) => {
  if (ev.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (ev) => {
  const req = ev.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;           // Supabase, fuentes y CDN: siempre por la red, sin caché
  if (!url.pathname.startsWith(SCOPE)) return;
  if (req.cache === 'no-store' || url.searchParams.has('t')) return;   // comprobación de versión nueva
  if (req.mode === 'navigate') { ev.respondWith(page(req)); return; }
  if (req.cache === 'reload') { ev.respondWith(fromNetwork(req)); return; }
  ev.respondWith(caches.match(req).then((hit) => hit || fromNetwork(req)));
});

async function fromNetwork(req) {
  const res = await fetch(req);
  if (res.ok && res.type === 'basic') {
    const copy = res.clone();
    caches.open(CACHE).then((c) => c.put(req, copy));
  }
  return res;
}

/** La página: primero la red (así siempre llega la última versión) y, sin conexión, la guardada. */
async function page(req) {
  try {
    const res = await Promise.race([fetch(req), new Promise((_, no) => setTimeout(() => no(new Error('lenta')), 8000))]);
    const path = new URL(req.url).pathname;
    if (res.ok && (path === SCOPE || path === SCOPE + 'index.html')) {
      const copy = res.clone();
      caches.open(CACHE).then((c) => c.put(SCOPE, copy));
    }
    return res;
  } catch {
    return (await caches.match(SCOPE)) || (await caches.match(SCOPE + 'index.html')) ||
      new Response('<!doctype html><meta charset="utf-8"><title>Club Gestor</title><p style="font:16px system-ui;padding:24px">Sin conexión. Club Gestor se abrirá cuando vuelva la conexión.</p>',
        { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }
}
