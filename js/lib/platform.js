// Dispositivo y navegador, y cómo se instala Club Gestor en cada uno (página «Instalar la app»).
// Puro (sin DOM) salvo isStandalone(): se puede probar con cualquier user agent.

export const OS = { android: 'Android', ios: 'iPhone o iPad', windows: 'Windows', mac: 'Mac', linux: 'Linux', chromeos: 'Chromebook' };
export const BROWSERS = { chrome: 'Chrome', edge: 'Edge', samsung: 'Samsung Internet', firefox: 'Firefox', safari: 'Safari', opera: 'Opera', other: 'otro navegador' };

/** @param ua user agent  @param touch nº de puntos táctiles (los iPad con iPadOS dicen ser un Mac) */
export function detect(ua = '', touch = 0) {
  let os = 'other';
  if (/Android/i.test(ua)) os = 'android';
  else if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && touch > 1)) os = 'ios';
  else if (/CrOS/i.test(ua)) os = 'chromeos';
  else if (/Windows/i.test(ua)) os = 'windows';
  else if (/Macintosh|Mac OS X/i.test(ua)) os = 'mac';
  else if (/Linux|X11/i.test(ua)) os = 'linux';
  let browser = 'other';
  if (/EdgA?\/|EdgiOS/i.test(ua)) browser = 'edge';
  else if (/SamsungBrowser/i.test(ua)) browser = 'samsung';
  else if (/OPR\/|OPiOS|Opera/i.test(ua)) browser = 'opera';
  else if (/FxiOS|Firefox\//i.test(ua)) browser = 'firefox';
  else if (/CriOS|Chrome\//i.test(ua)) browser = 'chrome';
  else if (/Safari\//i.test(ua)) browser = 'safari';
  const iosVersion = +(ua.match(/OS (\d+)_(\d+)/)?.slice(1, 3).join('.') || 0);
  const firefoxVersion = +(ua.match(/Firefox\/(\d+)/)?.[1] || 0);
  return { os, browser, iosVersion, firefoxVersion };
}

export const isStandalone = () => matchMedia('(display-mode: standalone)').matches || matchMedia('(display-mode: window-controls-overlay)').matches
  || matchMedia('(display-mode: minimal-ui)').matches || navigator.standalone === true;

/**
 * Pasos para instalar en ese sistema y navegador.
 * @returns { can: 'prompt'|'manual'|'no', steps: [{ icon, text }], after: [texto], note }
 *   can = 'prompt': el navegador puede ofrecer el botón «Instalar» (si no lo ofrece, valen los pasos)
 */
export function guide({ os, browser, iosVersion = 0, firefoxVersion = 0 }) {
  const desktopPin = {
    windows: 'Aparece en el menú Inicio. Para tenerla a mano: clic derecho sobre su icono en la barra de tareas → «Anclar a la barra de tareas».',
    mac: 'Aparece en Aplicaciones y en el Dock mientras está abierta. Para dejarla fija: clic derecho en su icono del Dock → Opciones → «Mantener en el Dock».',
    linux: 'Aparece en el menú de aplicaciones de tu escritorio; desde ahí puedes añadirla a favoritos o al panel.',
    chromeos: 'Aparece en el menú de aplicaciones. Para fijarla: clic derecho en su icono → «Fijar en la estantería».'
  };
  if (os === 'ios') {
    const old = iosVersion && iosVersion < 16.4;
    if (browser === 'safari' || browser === 'other') {
      return { can: 'manual', steps: [
        { icon: 'ios-share', text: 'Pulsa el botón **Compartir** (el cuadrado con una flecha hacia arriba), abajo en el iPhone o arriba en el iPad.' },
        { icon: 'add-home', text: 'Desliza hacia abajo y elige **«Añadir a pantalla de inicio»**.' },
        { icon: 'check', text: 'Deja el nombre «Club Gestor» y pulsa **«Añadir»**.' }
      ], after: ['El icono aparece en la pantalla de inicio. Ábrela siempre desde ahí: se abre a pantalla completa, sin la barra de Safari.'],
      note: old ? 'Tu iPhone tiene una versión de iOS anterior a la 16.4: actualízalo en Ajustes → General → Actualización de software para que la app funcione bien.' : '' };
    }
    return { can: 'manual', steps: [
      { icon: 'ios-share', text: `En ${BROWSERS[browser]}, pulsa **Compartir** (el cuadrado con una flecha hacia arriba, en la barra de direcciones o en el menú).` },
      { icon: 'add-home', text: 'Elige **«Añadir a pantalla de inicio»** y pulsa **«Añadir»**.' }
    ], after: ['El icono aparece en la pantalla de inicio.'],
    note: 'Si no ves «Añadir a pantalla de inicio», abre esta misma dirección en Safari y hazlo desde allí.' };
  }
  if (os === 'android') {
    const menu = {
      chrome: [{ icon: 'kebab', text: 'Toca el menú **⋮** (arriba a la derecha).' }, { icon: 'add-home', text: 'Elige **«Instalar aplicación»** (o «Añadir a pantalla de inicio» → «Instalar»).' }],
      edge: [{ icon: 'menu', text: 'Toca el menú **…** (abajo).' }, { icon: 'add-home', text: 'Elige **«Añadir al teléfono»** → «Instalar».' }],
      samsung: [{ icon: 'menu', text: 'Toca el menú **☰** (abajo a la derecha).' }, { icon: 'add-home', text: 'Elige **«Añadir página a»** → **«Pantalla de inicio»**.' }],
      firefox: [{ icon: 'kebab', text: 'Toca el menú **⋮**.' }, { icon: 'add-home', text: 'Elige **«Añadir a la pantalla de inicio»** (o «Instalar»).' }],
      opera: [{ icon: 'kebab', text: 'Toca el menú **⋮**.' }, { icon: 'add-home', text: 'Elige **«Añadir a…»** → **«Pantalla de inicio»**.' }]
    }[browser] || [{ icon: 'kebab', text: 'Abre el menú del navegador.' }, { icon: 'add-home', text: 'Busca **«Instalar»** o **«Añadir a pantalla de inicio»**.' }];
    return { can: ['chrome', 'edge', 'samsung', 'opera'].includes(browser) ? 'prompt' : 'manual', steps: menu,
      after: ['El icono aparece en la pantalla de inicio y en el cajón de aplicaciones, y se abre a pantalla completa. Mantén pulsado el icono para ir directo a Sesiones, Partidos o Calendario.'],
      note: browser === 'other' ? 'Si tu navegador no lo permite, ábrela en Chrome.' : '' };
  }
  // Ordenador
  if (browser === 'firefox') {
    if (os === 'windows' && (!firefoxVersion || firefoxVersion >= 143)) {
      return { can: 'manual', steps: [
        { icon: 'install', text: 'Pulsa el botón de **aplicaciones web** de la barra de direcciones (Firefox 143 o posterior).' },
        { icon: 'pinned', text: 'Firefox la añade a la barra de tareas y al menú Inicio; acepta anclarla si te lo pregunta.' }
      ], after: [desktopPin.windows], note: firefoxVersion && firefoxVersion < 143 ? 'Actualiza Firefox (menú ☰ → Ayuda → Acerca de Firefox) o usa Chrome o Edge.' : '' };
    }
    return { can: 'no', steps: [], after: [], note: `Firefox ${os === 'windows' ? 'anterior a la versión 143' : `para ${OS[os] || 'este sistema'}`} no instala webs como aplicación. Abre esta dirección en ${os === 'mac' ? 'Safari, Chrome o Edge' : 'Chrome o Edge'} y sigue los pasos desde allí; tus datos son los mismos.` };
  }
  if (os === 'mac' && browser === 'safari') {
    return { can: 'manual', steps: [
      { icon: 'window', text: 'En la barra de menús, abre **Archivo** (o el botón Compartir).' },
      { icon: 'add-home', text: 'Elige **«Añadir al Dock»** y pulsa **«Añadir»** (macOS Sonoma 14 o posterior).' }
    ], after: ['Club Gestor queda en el Dock y en Aplicaciones, en su propia ventana.'], note: '' };
  }
  if (['chrome', 'edge', 'opera'].includes(browser) || (os === 'chromeos')) {
    const how = browser === 'edge'
      ? 'o en el menú **…** → **«Aplicaciones»** → **«Instalar este sitio como aplicación»**.'
      : 'o en el menú **⋮** busca **«Instalar Club Gestor…»** (dentro de «Enviar, guardar y compartir» en las versiones nuevas).';
    return { can: 'prompt', steps: [
      { icon: 'install', text: `Pulsa **«Instalar»** aquí arriba, o el icono de instalar (una pantalla con una flecha) a la derecha de la barra de direcciones, ${how}` },
      { icon: 'check', text: 'Confirma con **«Instalar»**: se abre en su propia ventana.' }
    ], after: [desktopPin[os] || ''], note: '' };
  }
  return { can: 'no', steps: [], after: [], note: 'Este navegador no permite instalar webs como aplicación. Ábrela en Chrome o Edge (o Safari en un Mac o un iPhone).' };
}
