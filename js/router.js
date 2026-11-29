// Rutas por hash (#/modulo/:id). Cada módulo exporta render(el, ctx).
import { MODULES } from './modules/list.js';
import { flushAll } from './store.js';
import { decorateSections, resetSections } from './lib/sectioncomments.js';
import { plate } from './lib/icons.js';

// area: 'account' (cuenta), 'club' (Dirección y Coordinación) o 'team' (trabajo de un equipo).
const ROUTES = [
  { path: '/login', load: () => import('./modules/login.js'), public: true, area: 'account' },
  { path: '/nueva-clave', load: () => import('./modules/login.js'), public: true, area: 'account' },
  { path: '/bienvenida', load: () => import('./modules/bienvenida.js'), noClub: true, area: 'account' },
  { path: '/perfil', load: () => import('./modules/perfil.js'), noClub: true, area: 'account' },
  { path: '/invitacion/:token', load: () => import('./modules/invitacion.js'), public: true, noClub: true, area: 'account' },
  { path: '/unirse', load: () => import('./modules/unirse.js'), noClub: true, area: 'account' },
  { path: '/instalar', load: () => import('./modules/instalar.js'), public: true, noClub: true, area: 'account' },
  { path: '/profesor', load: () => import('./modules/profesor.js'), noClub: true, area: 'account' },

  { path: '/club', load: () => import('./modules/club.js'), area: 'club', managers: true },
  { path: '/equipos', load: () => import('./modules/equipos.js'), area: 'club', managers: true },
  { path: '/calendario', load: () => import('./modules/calendario.js'), area: 'inbox' },
  { path: '/metodologia', load: () => import('./modules/metodologia.js'), area: 'inbox' },
  { path: '/config', load: () => import('./modules/config.js'), key: 'config', area: 'club' },
  { path: '/comentarios', load: () => import('./modules/comentarios.js'), area: 'inbox' },

  { path: '/inicio', load: () => import('./modules/inicio.js'), area: 'team' },
  { path: '/plantilla', key: 'plantilla', load: () => import('./modules/plantilla.js'), area: 'team' },
  { path: '/sesiones', key: 'sesiones', load: () => import('./modules/sesiones.js'), area: 'team' },
  { path: '/sesiones/:id', key: 'sesiones', load: () => import('./modules/sesiones.js'), area: 'team' },
  { path: '/planificacion', load: () => import('./modules/planificacion.js'), area: 'team' },
  { path: '/periodizacion', key: 'periodizacion', load: () => import('./modules/periodizacion.js'), area: 'team' },
  { path: '/macrociclo', key: 'macrociclo', load: () => import('./modules/macrociclo.js'), area: 'team' },
  { path: '/macrociclo/:id', key: 'macrociclo', load: () => import('./modules/macrociclo.js'), area: 'team' },
  { path: '/morfociclo', key: 'morfociclo', load: () => import('./modules/morfociclo.js'), area: 'team' },
  { path: '/partidos', key: 'prepartido', load: () => import('./modules/partidos.js'), area: 'team' },
  { path: '/partidos/:id/prepartido', key: 'prepartido', load: () => import('./modules/prepartido.js'), area: 'team' },
  { path: '/partidos/:id/acta', key: 'partido', load: () => import('./modules/acta.js'), area: 'team' },
  { path: '/partidos/:id/postpartido', key: 'postpartido', load: () => import('./modules/postpartido.js'), area: 'team' },
  { path: '/estadisticas', key: 'estadisticas', load: () => import('./modules/estadisticas.js'), area: 'team' },
  { path: '/jugador/:id', key: 'plantilla', load: () => import('./modules/jugador.js'), area: 'team' }
];

function match(hash) {
  const [path, query = ''] = (hash.replace(/^#/, '') || '/inicio').split('?');
  const parts = path.split('/').filter(Boolean);
  for (const r of ROUTES) {
    const rp = r.path.split('/').filter(Boolean);
    if (rp.length !== parts.length) continue;
    const params = {};
    const ok = rp.every((seg, i) => {
      if (seg.startsWith(':')) { params[seg.slice(1)] = decodeURIComponent(parts[i]); return true; }
      return seg === parts[i];
    });
    if (ok) return { route: r, params, query: new URLSearchParams(query), path };
  }
  return null;
}

let rerenderFn = () => {};
/** Vuelve a pintar la página abierta (p. ej. al cambiar de equipo). */
export function rerender() { rerenderFn(); }

/**
 * @param main   contenedor de la página
 * @param guard  (route, path) => ruta a la que redirigir, o null para seguir
 */
export function startRouter(main, { guard = () => null } = {}) {
  let seq = 0;
  async function go() {
    const found = match(location.hash);
    if (!found) { location.replace('#/inicio'); return; }
    const redirect = guard(found.route, found.path);
    if (redirect && redirect !== found.path) { location.replace('#' + redirect); return; }

    const { route, params, query, path } = found;
    const mod = MODULES.find((m) => m.key === route.key);
    const loader = route.load || (() => import('./modules/placeholder.js'));
    const mine = ++seq;
    main.setAttribute('aria-busy', 'true');
    try {
      await flushAll();                        // guardar lo pendiente de la página anterior
      const view = await loader();
      if (mine !== seq) return;              // se ha cambiado de página mientras cargaba
      resetSections();
      main.innerHTML = '';
      window.dispatchEvent(new CustomEvent('clubgestor:route', { detail: { path, query, route } }));
      await view.render(main, { params, query, path, module: mod, route });
      if (mine === seq) decorateSections(main, route, params).catch((err) => console.warn(err));
    } catch (err) {
      const offline = !navigator.onLine || /dynamically imported module|failed to fetch|importing a module script failed|load failed/i.test(String(err?.message || err));
      (offline ? console.warn : console.error)(err);
      if (mine !== seq) return;
      if (offline) {
        // Sin conexión no se puede descargar el código de esta página: se recarga sola al volver la conexión.
        main.innerHTML = '<div class="card empty"><div class="big">' + plate('offline', { size: 'lg' }) + '</div><h2>Sin conexión</h2><p>Esta página se abrirá cuando vuelva la conexión.</p><p><button class="btn" type="button" data-retry>Reintentar</button></p></div>';
        main.querySelector('[data-retry]').addEventListener('click', () => location.reload());
        window.addEventListener('online', () => location.reload(), { once: true });
      } else {
        main.innerHTML = '<div class="card empty"><div class="big">' + plate('alert', { size: 'lg' }) + '</div><h2>No se ha podido abrir esta página</h2><p>Recarga la página. Si sigue fallando, copia el error de la consola (F12).</p></div>';
      }
    }
    main.removeAttribute('aria-busy');
  }
  rerenderFn = go;
  window.addEventListener('hashchange', () => { go(); main.focus({ preventScroll: true }); window.scrollTo(0, 0); });
  go();
}
