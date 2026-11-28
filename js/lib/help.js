// Asistente de ayuda: panel de chat con la base de conocimiento de docs/ayuda (sin IA, sin enviar nada fuera).
// Se carga al pulsar «?» o la tecla «?»; la base (help-data.js) también se carga solo entonces.
import { esc, toast } from '../ui.js';
import { S, isTeacher, isPersonalClub, roleLabel } from '../session.js';
import { icon } from './icons.js';
import { buildIndex, search, fichaForPage, suggestions, roleNote } from './help-search.js';

let data = null;      // { FICHAS, SINONIMOS, index }
let dlg = null;
let history = [];     // [{ t: 'q', text } | { t: 'a', id, faq, query } | { t: 'none', query }]
let lastFocus = null;
const MAX = 40;

const storeKey = () => `clubgestor:help:${S.user?.id || 'anon'}`;
function load() { try { history = JSON.parse(localStorage.getItem(storeKey()) || '[]'); if (!Array.isArray(history)) history = []; } catch { history = []; } }
function save() { try { localStorage.setItem(storeKey(), JSON.stringify(history.slice(-MAX))); } catch { /* navegador sin almacenamiento */ } }

/** Página y rol actuales. */
function context() {
  const [path, query = ''] = (location.hash.replace(/^#/, '') || '/inicio').split('?');
  const tab = new URLSearchParams(query).get('tab') || '';
  const ficha = fichaForPage(data.FICHAS, path, tab);
  let role = S.member?.role || '';
  let label = role ? roleLabel(role) : '';
  if (S.viewing || (path === '/profesor' && isTeacher()) || (!S.member && isTeacher())) { role = 'profesor'; label = 'Profesor'; }
  else if (S.club && isPersonalClub()) { role = 'alumno'; label = 'Alumno'; }
  return { path, tab, ficha, role, label };
}

const short = (f) => f.titulo.split(/ \(|:/)[0];
/** Texto de las fichas: se escapa y se respetan «comillas» y negritas **así**. */
const txt = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
const list = (items, tag = 'ol') => `<${tag}>${items.map((i) => `<li>${txt(i)}</li>`).join('')}</${tag}>`;

function answerHtml(f, faq, ctx) {
  const here = ctx.ficha?.id === f.id;
  const note = roleNote(f, ctx.role, ctx.label);
  const ej = f.ejemplos[0];
  const tourBtn = f.tour.length
    ? (here ? `<button class="btn small" type="button" data-tour="${esc(f.id)}">${icon('target')} Hazlo conmigo</button>`
      : f.ruta ? `<button class="btn small" type="button" data-tour-go="${esc(f.id)}">${icon('target')} Abrir y hacerlo conmigo</button>` : '')
    : '';
  return `
    <article class="help-answer">
      ${faq ? `<p class="help-faq"><strong>${txt(faq.q)}</strong><br>${txt(faq.a)}</p>` : ''}
      <h3>${txt(f.titulo)}</h3>
      ${faq ? `<p>${txt(f.que)}</p>` : `<p>${txt(f.que)}</p><p>${txt(f.para)}</p>`}
      ${note ? `<p class="help-role">${icon('user')} ${esc(note)}</p>` : ''}
      <details${faq ? '' : ' open'}><summary>Paso a paso</summary>${list(f.pasos)}</details>
      ${ej ? `<details><summary>Ejemplo: ${txt(ej.titulo)}</summary>${list(ej.pasos)}</details>` : ''}
      ${f.ejemplos.slice(1).map((e) => `<details><summary>Ejemplo: ${txt(e.titulo)}</summary>${list(e.pasos)}</details>`).join('')}
      ${f.extra.map((x) => `<details><summary>${txt(x.titulo)}</summary>${list(x.texto, 'ul')}</details>`).join('')}
      <div class="help-actions">
        ${f.ruta && !here ? `<a class="btn small primary" href="${esc(f.ruta)}" data-nav-help>${icon('export')} Abrir ${esc(short(f))}</a>` : ''}
        ${tourBtn}
      </div>
    </article>`;
}

function renderLog() {
  const log = dlg.querySelector('.help-log');
  const ctx = context();
  if (!history.length) {
    log.innerHTML = `<div class="help-msg bot"><p>Hola${S.profile?.full_name ? ', ' + esc(S.profile.full_name.split(' ')[0]) : ''}. Pregúntame cómo hacer cualquier cosa en Club Gestor: te explico la función, con pasos y un ejemplo de fútbol${ctx.ficha ? `. Ahora estás en <strong>${esc(short(ctx.ficha))}</strong>` : ''}.</p></div>`;
    return;
  }
  log.innerHTML = history.map((h) => msgHtml(h, ctx)).join('');
}

function msgHtml(h, ctx) {
  if (h.t === 'q') return `<div class="help-msg me"><p>${esc(h.text)}</p></div>`;
  if (h.t === 'none') {
    const topics = ['sesiones', 'prepartido', 'acta', 'periodizacion', 'plantilla', 'estadisticas', 'excel', 'problemas']
      .map((id) => data.FICHAS.find((f) => f.id === id)).filter(Boolean);
    const alt = (h.alt || []).map((id) => data.FICHAS.find((f) => f.id === id)).filter(Boolean);
    return `<div class="help-msg bot"><p>No he encontrado nada claro sobre «${esc(h.query)}». Prueba con otras palabras (por ejemplo «cómo paso lista» o «convocatoria») o elige un tema:</p>
      <div class="help-chips">${[...alt, ...topics.filter((f) => !alt.includes(f))].slice(0, 8).map((f) => `<button type="button" class="chip" data-ficha="${esc(f.id)}">${esc(short(f))}</button>`).join('')}</div></div>`;
  }
  const f = data.FICHAS.find((x) => x.id === h.id);
  if (!f) return '';
  const faq = h.faq ? f.faq.find((q) => q.q === h.faq) : null;
  const alts = (h.alt || []).map((id) => data.FICHAS.find((x) => x.id === id)).filter(Boolean);
  return `<div class="help-msg bot">${answerHtml(f, faq, ctx)}
    ${alts.length ? `<p class="help-more">También te puede interesar: ${alts.map((a) => `<button type="button" class="linklike" data-ficha="${esc(a.id)}">${esc(short(a))}</button>`).join(' · ')}</p>` : ''}</div>`;
}

function renderSuggestions() {
  const ctx = context();
  const box = dlg.querySelector('.help-sugg');
  const qs = suggestions(data.FICHAS, ctx.ficha, ctx.role);
  box.innerHTML = qs.length ? `<p class="help-sugg-h">${ctx.ficha ? `Sobre ${esc(short(ctx.ficha))}` : 'Preguntas frecuentes'}:</p>
    <div class="help-chips">${qs.map((q) => `<button type="button" class="chip" data-ask="${esc(q)}">${esc(q)}</button>`).join('')}</div>` : '';
}

function ask(text) {
  const q = String(text || '').trim().slice(0, 300);
  if (!q) return;
  const ctx = context();
  const r = search(data.index, q, { fichaId: ctx.ficha?.id });
  history.push({ t: 'q', text: q });
  if (r.ficha) history.push({ t: 'a', id: r.ficha.id, faq: r.faq?.q || null, alt: r.alternativas.map((f) => f.id), query: q });
  else history.push({ t: 'none', query: q, alt: r.alternativas.map((f) => f.id) });
  history = history.slice(-MAX);
  save();
  appendLast(2);
}

function showFicha(id) {
  const f = data.FICHAS.find((x) => x.id === id);
  if (!f) return;
  history.push({ t: 'q', text: short(f) }, { t: 'a', id, faq: null, alt: [] });
  history = history.slice(-MAX);
  save();
  appendLast(2);
}

/** Añade los últimos mensajes sin repintar todo (así el lector de pantalla solo lee lo nuevo). */
function appendLast(n) {
  const log = dlg.querySelector('.help-log');
  if (history.length <= n) log.innerHTML = '';
  const ctx = context();
  log.insertAdjacentHTML('beforeend', history.slice(-n).map((h) => msgHtml(h, ctx)).join(''));
  const first = log.children[log.children.length - n];   // la pregunta: se ve arriba con la respuesta debajo
  first?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}

const isMobile = () => matchMedia('(max-width: 640px)').matches;

function build() {
  dlg = document.createElement('dialog');
  dlg.id = 'helpDlg';
  dlg.className = 'help-panel no-print';
  dlg.setAttribute('aria-labelledby', 'helpTitle');
  dlg.innerHTML = `
    <div class="help-head">
      <h2 id="helpTitle">${icon('help')} Ayuda</h2>
      <button class="btn small" type="button" data-clear>Borrar conversación</button>
      <button class="icon-btn" type="button" data-close aria-label="Cerrar la ayuda">${icon('close')}</button>
    </div>
    <div class="help-log" role="log" aria-live="polite" aria-relevant="additions" tabindex="0" aria-label="Conversación con la ayuda"></div>
    <div class="help-sugg"></div>
    <form class="help-form" autocomplete="off">
      <label class="sr-only" for="helpQ">Escribe tu pregunta</label>
      <input id="helpQ" name="q" maxlength="300" placeholder="Escribe tu duda (p. ej. «cómo paso lista»)" enterkeyhint="send">
      <button class="btn primary" type="submit">Preguntar</button>
    </form>
    <p class="help-foot">Respuestas de la guía de Club Gestor. La conversación solo se guarda en este navegador.</p>`;
  document.body.appendChild(dlg);

  dlg.querySelector('form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const inp = dlg.querySelector('#helpQ');
    ask(inp.value);
    inp.value = '';
    inp.focus();
  });
  dlg.addEventListener('click', (ev) => {
    const t = ev.target.closest('button, a');
    if (!t) return;
    if (t.matches('[data-close]')) closeHelp();
    else if (t.matches('[data-clear]')) {
      history = []; save(); renderLog();
      toast('Conversación borrada de este navegador.');
      dlg.querySelector('#helpQ').focus();
    } else if (t.dataset.ask) ask(t.dataset.ask);
    else if (t.dataset.ficha) showFicha(t.dataset.ficha);
    else if (t.dataset.tour) { closeHelp(false); startTour(t.dataset.tour); }
    else if (t.dataset.tourGo) {
      const f = data.FICHAS.find((x) => x.id === t.dataset.tourGo);
      closeHelp(false);
      pendingTour = f.id;
      location.hash = f.ruta;
    } else if (t.matches('[data-nav-help]') && isMobile()) closeHelp(false);
  });
  // Escape también cierra el panel no modal (escritorio)
  dlg.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') { ev.preventDefault(); closeHelp(); } });
  dlg.addEventListener('close', () => document.body.classList.remove('help-open'));
  window.addEventListener('clubgestor:route', () => {
    if (dlg.open) { renderSuggestions(); }
    if (pendingTour) { const id = pendingTour; pendingTour = null; waitAndTour(id); }
  });
}

let pendingTour = null;
/** Tras abrir la página, espera a que se pinte y empieza el recorrido. */
function waitAndTour(id) {
  const main = document.getElementById('main');
  let tries = 0;
  const tick = () => {
    if ((!main.hasAttribute('aria-busy') && tourSteps(id).length) || tries++ > 40) startTour(id);
    else setTimeout(tick, 150);
  };
  setTimeout(tick, 150);
}

export async function openHelp(question = '') {
  if (!data) {
    const { FICHAS, SINONIMOS } = await import('./help-data.js');
    data = { FICHAS, SINONIMOS, index: buildIndex(FICHAS, SINONIMOS) };
  }
  if (!dlg) build();
  if (dlg.open) { dlg.querySelector('#helpQ').focus(); return; }
  load();
  renderLog();
  renderSuggestions();
  lastFocus = document.activeElement;
  document.body.classList.add('help-open');
  if (isMobile()) dlg.showModal(); else dlg.show();
  const log = dlg.querySelector('.help-log');
  log.scrollTop = log.scrollHeight;
  dlg.querySelector('#helpQ').focus();
  if (question) ask(question);
}

export function closeHelp(restore = true) {
  if (!dlg?.open) return;
  dlg.close();
  document.body.classList.remove('help-open');   // el botón «?» vuelve a verse antes de devolverle el foco
  if (restore) (lastFocus && document.contains(lastFocus) ? lastFocus : document.getElementById('helpBtn'))?.focus();
}

export function toggleHelp() { if (dlg?.open) closeHelp(); else openHelp(); }

// ---------------------------------------------------------------------
// «Hazlo conmigo»: resalta paso a paso los botones de la pantalla actual
// ---------------------------------------------------------------------
const visible = (el) => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
function target(sel) {
  let el = null;
  try { el = [...document.querySelectorAll(sel)].find((x) => visible(x.matches('input[hidden], input[type=file]') ? x.closest('label') : x)) || null; } catch { return null; }
  if (el?.matches('input[hidden], input[type=file]')) el = el.closest('label');
  return el && !el.closest('#helpDlg') ? el : null;
}
const tourSteps = (id) => (data.FICHAS.find((f) => f.id === id)?.tour || []).map((s) => ({ ...s, el: target(s.sel) })).filter((s) => s.el);

let tour = null;
function startTour(id) {
  endTour(false);
  const steps = tourSteps(id);
  if (!steps.length) { toast('En esta pantalla no están esos botones (puede que tu rol no los tenga o que la página aún no tenga datos).', 'err', 6000); return; }
  const ring = document.createElement('div');
  ring.className = 'tour-ring no-print';
  const pop = document.createElement('div');
  pop.className = 'tour-pop no-print';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', 'Hazlo conmigo');
  document.body.append(ring, pop);
  tour = { steps, i: 0, ring, pop, id };
  const place = () => {
    if (!tour) return;
    const r = tour.steps[tour.i].el.getBoundingClientRect();
    Object.assign(ring.style, { top: `${r.top - 6}px`, left: `${r.left - 6}px`, width: `${r.width + 12}px`, height: `${r.height + 12}px` });
    const below = r.bottom + 14 + pop.offsetHeight < innerHeight;
    const left = Math.min(Math.max(8, r.left), innerWidth - pop.offsetWidth - 8);
    Object.assign(pop.style, { top: `${below ? r.bottom + 12 : Math.max(8, r.top - pop.offsetHeight - 12)}px`, left: `${left}px` });
  };
  tour.place = place;
  addEventListener('resize', place);
  addEventListener('scroll', place, true);
  pop.addEventListener('click', (ev) => {
    const b = ev.target.closest('button');
    if (!b) return;
    if (b.dataset.step === 'next') show(tour.i + 1);
    else if (b.dataset.step === 'prev') show(tour.i - 1);
    else endTour(true);
  });
  pop.addEventListener('keydown', (ev) => { if (ev.key === 'Escape') { ev.preventDefault(); endTour(true); } });
  show(0);
}

function show(i) {
  if (!tour) return;
  if (i >= tour.steps.length) { endTour(true); return; }
  tour.i = Math.max(0, i);
  const s = tour.steps[tour.i];
  document.querySelectorAll('.tour-target').forEach((x) => x.classList.remove('tour-target'));
  s.el.classList.add('tour-target');
  s.el.scrollIntoView({ block: 'center', behavior: 'instant' });
  const n = tour.steps.length;
  tour.pop.innerHTML = `<p class="tour-n" aria-live="polite">Paso ${tour.i + 1} de ${n}</p><p class="tour-t">${txt(s.texto)}</p>
    <div class="tour-btns">${tour.i ? '<button class="btn small" type="button" data-step="prev">Anterior</button>' : ''}
      <button class="btn small primary" type="button" data-step="next">${tour.i === n - 1 ? 'Terminar' : 'Siguiente'}</button>
      ${tour.i < n - 1 ? '<button class="btn small" type="button" data-step="end">Salir</button>' : ''}</div>`;
  tour.place();
  requestAnimationFrame(() => { tour?.place(); tour?.pop.querySelector('[data-step=next]').focus(); });
}

function endTour(reopen) {
  if (!tour) return;
  removeEventListener('resize', tour.place);
  removeEventListener('scroll', tour.place, true);
  tour.ring.remove(); tour.pop.remove();
  document.querySelectorAll('.tour-target').forEach((x) => x.classList.remove('tour-target'));
  tour = null;
  if (reopen) openHelp();
}
