// Buscador del asistente de ayuda (sin IA): palabras, sinónimos, raíces y faltas de ortografía en español.
// Módulo puro (sin DOM) para poder probarlo fuera del navegador: tools/ayuda-test.mjs.

const STOP = new Set(`a al algo algun alguna alguno ante antes aqui asi aun cada como con contra cual cuales cuando de del desde donde
  durante e el ella ellos en entre era es esa ese eso esta estan este esto estos estas fue ha hacer hace hago hay he la las le les lo los
  me mas mi mis mucho muy nada ni no nos o os otra otro para pero poco por porque puede puedo pueden puedes que quien se sea ser si sin
  sobre solo su sus tambien te tengo tiene tienen tu tus un una uno unos unas usar uso y ya yo quiero quieres necesito debo deberia
  favor hola gracias ayuda ayudame dime explica explicame app aplicacion club gestor manera forma hacerlo saber donde esta veo ver`.split(/\s+/).filter(Boolean));

/** minúsculas, sin tildes ni signos */
export function normalize(s) {
  return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9+\-\s]/g, ' ').replace(/(^|\s)[-+]+|[-+]+(\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
}

const SUFFIXES = ['aciones', 'iciones', 'amientos', 'imientos', 'amiento', 'imiento', 'acion', 'icion', 'ciones', 'cion', 'mente',
  'ando', 'iendo', 'ados', 'adas', 'idos', 'idas', 'ado', 'ada', 'ido', 'ida', 'ar', 'er', 'ir', 'es', 's', 'a', 'o', 'e'];
/** Raíz aproximada: quita plurales, género y terminaciones verbales frecuentes (raíz de 4 letras como mínimo). */
export function stem(w) {
  if (w.length <= 4 || /\d/.test(w)) return w;
  w = w.replace(/qu(?=[ei])/g, 'c');   // convoque → convoce (convocar), equivoque → equivoce
  for (const s of SUFFIXES) if (w.endsWith(s) && w.length - s.length >= 4) return w.slice(0, -s.length);
  return w;
}
export const tokens = (s) => normalize(s).split(' ').filter((w) => w && !STOP.has(w) && (w.length > 1 || /\d/.test(w)));

/** Distancia de edición limitada (para faltas: «periodisacion», «convocaroria»). */
function within(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i]; let best = i;
    for (let j = 1; j <= b.length; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)
        - (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? 1 : 0));
      if (cur[j] < best) best = cur[j];
    }
    if (best > max) return false;
    prev = cur;
  }
  return prev[b.length] <= max;
}

const FIELD = { titulo: 5, claves: 4, faq: 2.5, ejemplo: 1.5, que: 1.2, para: 1.2, otros: 0.5 };

/** Índice: por ficha, peso de cada raíz; por pregunta frecuente, sus raíces. */
export function buildIndex(fichas, sinonimos = {}) {
  const docs = fichas.map((f) => {
    const w = new Map();
    const add = (text, weight) => { for (const t of tokens(text)) { const s = stem(t); w.set(s, Math.max(w.get(s) || 0, weight) + 0.02); } };
    add(f.titulo, FIELD.titulo);
    f.claves.forEach((c) => add(c, FIELD.claves));
    f.faq.forEach((q) => add(q.q, FIELD.faq));
    f.ejemplos.forEach((e) => { add(e.titulo, FIELD.ejemplo); e.pasos.forEach((p) => add(p, FIELD.otros)); });
    add(f.que, FIELD.que); add(f.para, FIELD.para);
    [...f.pasos, f.quien, ...f.faq.map((q) => q.a), ...f.extra.flatMap((x) => x.texto)].forEach((p) => add(p, FIELD.otros));
    const faqs = f.faq.map((q) => ({ q, stems: new Set(tokens(q.q).map(stem)) }));
    return { f, w, faqs };
  });
  const df = new Map();
  for (const d of docs) for (const s of d.w.keys()) df.set(s, (df.get(s) || 0) + 1);
  const idf = new Map();
  for (const d of docs) for (const s of d.w.keys()) if (!idf.has(s)) idf.set(s, Math.log(1 + docs.length / (df.get(s) || 1)) * (df.has(s) ? 1 : 0.6));
  // Sinónimos: cada forma (también de varias palabras) → raíces de la palabra principal.
  const syn = [];
  for (const [main, list] of Object.entries(sinonimos)) {
    const to = tokens(main).map(stem);
    for (const form of list) {
      const n = normalize(form);
      if (n) syn.push({ phrase: n.includes(' ') ? n : null, stem: n.includes(' ') ? null : stem(n), to });
    }
    syn.push({ phrase: null, stem: stem(normalize(main)), to });
  }
  return { docs, idf, vocab: [...idf.keys()], syn };
}

/** Raíces de la consulta (con su peso): las palabras escritas pesan 1; las que añaden los sinónimos, 0,7. */
function queryStems(index, text) {
  const norm = normalize(text);
  const own = tokens(text).map(stem);
  const out = new Map(own.map((s) => [s, 1]));
  for (const s of index.syn) {
    const hit = s.phrase ? (` ${norm} `).includes(` ${s.phrase} `) : own.includes(s.stem);
    if (hit) for (const t of s.to) if (!out.has(t)) out.set(t, 0.7);
  }
  return { own, all: out };
}

/** Términos del índice que casan con una raíz: exacto 1; prefijo 0,8; con una o dos letras cambiadas 0,7. */
function matchesOf(index, s, cache) {
  if (cache.has(s)) return cache.get(s);
  const res = [];
  for (const v of index.vocab) {
    if (v === s) res.push([v, 1]);
    else if (s.length >= 4 && v.length >= 4 && (v.startsWith(s) || s.startsWith(v)) && Math.min(v.length, s.length) >= 5) res.push([v, 0.8]);
    else if (s.length >= 5 && within(s, v, s.length >= 8 ? 2 : 1)) res.push([v, 0.7]);
  }
  cache.set(s, res);
  return res;
}

/**
 * Busca la mejor ficha (y, si la hay, la pregunta frecuente que mejor encaja).
 * @param ctx { fichaId } ficha de la página actual (desempata a su favor)
 * @returns { ficha, faq, score, coverage, alternativas[] } o { ficha: null, … } si no hay nada fiable.
 */
export function search(index, text, ctx = {}) {
  const { own, all } = queryStems(index, text);
  if (!all.size) return { ficha: null, faq: null, score: 0, coverage: 0, alternativas: [] };
  const cache = new Map();
  const matched = new Set();
  const scored = index.docs.map((d) => {
    let score = 0;
    for (const [s, qw] of all) {
      let best = 0;
      for (const [v, sim] of matchesOf(index, s, cache)) {
        const w = d.w.get(v);
        if (w) { const x = sim * w * index.idf.get(v); if (x > best) best = x; }
      }
      if (best) { score += best * qw; if (qw === 1) matched.add(s); }
    }
    // Pregunta frecuente que mejor encaja (proporción de las raíces de la consulta que están en la pregunta)
    let faq = null, faqScore = 0;
    for (const q of d.faqs) {
      let hit = 0, tot = 0;
      for (const [s, qw] of all) {
        const idf = Math.max(...matchesOf(index, s, cache).map(([v]) => index.idf.get(v) || 0), 0.5);
        tot += qw * idf;
        const sim = Math.max(0, ...[...q.stems].map((t) => (t === s ? 1 : (t.length >= 5 && s.length >= 5 && (t.startsWith(s) || s.startsWith(t))) ? 0.8 : (s.length >= 5 && within(s, t, s.length >= 8 ? 2 : 1)) ? 0.7 : 0)));
        hit += sim * qw * idf;
      }
      const r = tot ? hit / tot : 0;
      if (r > faqScore) { faqScore = r; faq = q.q; }   // q.q: la pregunta frecuente { q, a, roles }
    }
    const here = ctx.fichaId && d.f.id === ctx.fichaId ? 1.12 : 1;
    return { d, score: (score + faqScore * 12) * here, faq: faqScore >= 0.6 ? faq : null, faqScore };
  }).sort((a, b) => b.score - a.score);
  const coverage = own.length ? own.filter((s) => matched.has(s)).length / own.length : (matched.size ? 1 : 0);
  const top = scored[0];
  if (!top || top.score < 4 || coverage < 0.34 || (coverage < 0.5 && top.faqScore < 0.6)) {
    return { ficha: null, faq: null, score: top?.score || 0, coverage, alternativas: scored.slice(0, 3).filter((x) => x.score > 2).map((x) => x.d.f) };
  }
  return {
    ficha: top.d.f, faq: top.faq, score: top.score, coverage,
    alternativas: scored.slice(1, 4).filter((x) => x.score > top.score * 0.45).slice(0, 2).map((x) => x.d.f)
  };
}

/** Ficha de una página: '/config' + tab 'excel' → la que declara '/config?tab=excel'. */
export function fichaForPage(fichas, path, tab = '') {
  const segs = path.split('/').filter(Boolean);
  let best = null, bestRank = -1;
  for (const f of fichas) {
    for (const r of f.rutas) {
      const [p, q = ''] = r.split('?');
      const ps = p.split('/').filter(Boolean);
      if (ps.length !== segs.length || !ps.every((s, i) => s.startsWith(':') || s === segs[i])) continue;
      const wantTab = new URLSearchParams(q).get('tab');
      if (wantTab && wantTab !== tab) continue;
      if (!wantTab && tab && !['identidad', 'club'].includes(tab) && p === '/config') continue;
      const rank = (wantTab ? 10 : 0) + ps.filter((s) => !s.startsWith(':')).length;
      if (rank > bestRank) { best = f; bestRank = rank; }
    }
  }
  return best;
}

/** 3–4 preguntas para esta página y este rol. */
export function suggestions(fichas, ficha, role, n = 4) {
  const fits = (q) => !q.roles.length || q.roles.includes(role);
  const out = [];
  const take = (f) => { for (const q of f?.faq || []) if (out.length < n && fits(q) && !out.includes(q.q)) out.push(q.q); };
  take(ficha);
  const extra = { profesor: 'profesor', alumno: 'alumno', coordinador: 'panel-club', admin: 'panel-club' }[role];
  if (out.length < n && extra) take(fichas.find((f) => f.id === extra));
  if (out.length < n) take(fichas.find((f) => f.id === 'problemas'));
  return out.slice(0, n);
}

/** Qué puede hacer este rol con la ficha. */
export function roleNote(ficha, role, label) {
  if (!ficha.editan.length || !role) return '';
  if (role === 'profesor' && !ficha.editan.includes('profesor')) return `Como profesor puedes verlo y dejar comentarios, pero no cambiarlo.`;
  const can = ficha.editan.includes(role) || (role === 'alumno' && ficha.editan.includes('admin'));
  return can ? `Con tu rol (${label}) puedes usarlo y editarlo.` : `Con tu rol (${label}) puedes verlo, pero no editarlo.`;
}
