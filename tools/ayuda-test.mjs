// Prueba del modo sin IA: ¿cuántas preguntas reales llevan a la ficha esperada?
// Uso: node tools/ayuda-test.mjs [--min 80]
import { readFileSync } from 'fs';
import { FICHAS, SINONIMOS } from '../js/lib/help-data.js';
import { buildIndex, search } from '../js/lib/help-search.js';

const index = buildIndex(FICHAS, SINONIMOS);
const control = JSON.parse(readFileSync(new URL('../docs/ayuda/preguntas-control.json', import.meta.url)));
const run = (list) => list.filter((q) => q.ficha.split('|').includes(search(index, q.pregunta).ficha?.id)).length;
// Lote de control: preguntas escritas después y no usadas para ajustar el buscador.
const ctl = run(control);
const qs = JSON.parse(readFileSync(new URL('../docs/ayuda/preguntas-prueba.json', import.meta.url)));
let ok = 0, top3 = 0;
const fails = [];
for (const q of qs) {
  const r = search(index, q.pregunta);
  const got = r.ficha?.id || '—';
  const want = q.ficha.split('|');   // «a|b»: las dos fichas responden bien
  if (want.includes(got)) ok++;
  else fails.push(`  ✗ «${q.pregunta}» → ${got} (esperada ${q.ficha})${r.faq ? ' · ' + r.faq.q : ''}`);
  if (want.includes(got) || r.alternativas.some((f) => want.includes(f.id))) top3++;
}
// Sin respuesta para lo que no es de la app
const nonsense = ['receta de tortilla de patata', 'qwerty asdf', 'quien gano el mundial'];
const silent = nonsense.filter((t) => !search(index, t).ficha).length;
const pct = Math.round((ok / qs.length) * 1000) / 10;
console.log(`${ok}/${qs.length} preguntas aciertan la ficha (${pct} %); con las sugeridas al lado, ${top3}/${qs.length}.`);
console.log(`Lote de control (no usado para ajustar): ${ctl}/${control.length} (${Math.round(ctl / control.length * 1000) / 10} %).`);
for (const q of control) { const g = search(index, q.pregunta).ficha?.id || '—'; if (!q.ficha.split('|').includes(g)) console.log(`  · control ✗ «${q.pregunta}» → ${g} (esperada ${q.ficha})`); }
console.log(`Preguntas ajenas a la app sin respuesta inventada: ${silent}/${nonsense.length}.`);
if (fails.length) console.log(fails.join('\n'));
const min = +(process.argv[process.argv.indexOf('--min') + 1] || 0);
if (process.argv.includes('--min') && (pct < min || silent < nonsense.length)) process.exit(1);
