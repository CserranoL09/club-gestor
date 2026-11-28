#!/usr/bin/env python3
"""Genera js/lib/help-data.js a partir de las fichas de docs/ayuda/*.md (ver docs/ayuda/README.md).

Uso: python3 tools/ayuda.py   (después, python3 tools/versionar.py)
"""
import json, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / 'docs' / 'ayuda'
ROLES = {'admin', 'coordinador', 'entrenador', 'ayudante', 'preparador', 'porteros', 'profesor', 'alumno'}
ERR = []

def items(text):
    """Listas numeradas o con guiones → lista de textos (las líneas sueltas continúan el elemento anterior)."""
    out = []
    for ln in text.strip().splitlines():
        m = re.match(r'^\s*(?:\d+\.|-)\s+(.*)$', ln)
        if m: out.append(m.group(1).strip())
        elif ln.strip() and out: out[-1] += ' ' + ln.strip()
    return out

def parse(path):
    t = path.read_text(encoding='utf-8')
    m = re.match(r'^---\n(.*?)\n---\n(.*)$', t, re.S)
    if not m: ERR.append(f'{path.name}: falta la cabecera ---'); return None
    meta = {}
    for ln in m.group(1).splitlines():
        k, _, v = ln.partition(':'); meta[k.strip()] = v.strip()
    f = {'id': meta.get('id') or path.stem, 'titulo': meta.get('titulo', ''), 'ruta': meta.get('ruta', ''),
         'rutas': [x.strip() for x in meta.get('rutas', '').split(',') if x.strip()],
         'editan': [x.strip() for x in meta.get('editan', '').split(',') if x.strip()],
         'claves': [x.strip() for x in meta.get('claves', '').split(',') if x.strip()],
         'que': '', 'para': '', 'quien': '', 'pasos': [], 'ejemplos': [], 'extra': [], 'tour': [], 'faq': []}
    bad = set(f['editan']) - ROLES
    if bad: ERR.append(f'{path.name}: roles desconocidos en editan: {bad}')
    for sec in re.split(r'^## ', m.group(2), flags=re.M)[1:]:
        head, _, body = sec.partition('\n'); head = head.strip(); body = body.strip()
        h = head.lower()
        if h == 'qué es': f['que'] = ' '.join(body.split())
        elif h == 'para qué sirve': f['para'] = ' '.join(body.split())
        elif h == 'quién puede usarlo': f['quien'] = ' '.join(body.split())
        elif h == 'paso a paso': f['pasos'] = items(body)
        elif h.startswith('ejemplo'):
            f['ejemplos'].append({'titulo': head.split(':', 1)[1].strip() if ':' in head else head, 'pasos': items(body)})
        elif h == 'hazlo conmigo':
            for it in items(body):
                sel, _, txt = it.partition('|')
                if not txt: ERR.append(f'{path.name}: paso de «Hazlo conmigo» sin «|»: {it}')
                f['tour'].append({'sel': sel.strip(), 'texto': txt.strip()})
        elif h == 'preguntas frecuentes':
            for q in re.split(r'^### ', body, flags=re.M)[1:]:
                qh, _, qa = q.partition('\n')
                roles = []
                rm = re.search(r'\{roles:\s*([^}]*)\}', qh)
                if rm:
                    roles = [x.strip() for x in rm.group(1).split(',') if x.strip()]
                    if set(roles) - ROLES: ERR.append(f'{path.name}: roles desconocidos en «{qh}»')
                    qh = qh[:rm.start()]
                f['faq'].append({'q': qh.strip(), 'a': ' '.join(qa.split()), 'roles': roles})
        else:
            f['extra'].append({'titulo': head, 'texto': items(body) or [' '.join(body.split())]})
    for need in ('titulo', 'que', 'para', 'quien'):
        if not f[need]: ERR.append(f'{path.name}: falta «{need}»')
    if not f['pasos']: ERR.append(f'{path.name}: falta «Paso a paso»')
    if not f['ejemplos']: ERR.append(f'{path.name}: falta un ejemplo práctico')
    return f

fichas = [x for x in (parse(p) for p in sorted(SRC.glob('*.md')) if p.name != 'README.md') if x]
ids = [f['id'] for f in fichas]
if len(ids) != len(set(ids)): ERR.append('ids repetidos')
syn = {}
for ln in (SRC / 'sinonimos.txt').read_text(encoding='utf-8').splitlines():
    if not ln.strip() or ln.startswith('#'): continue
    k, _, v = ln.partition(':')
    syn[k.strip()] = [x.strip() for x in v.split(',') if x.strip()]
if ERR:
    print('\n'.join(ERR)); sys.exit(1)
out = ('// Base de conocimiento del asistente de ayuda. Generado por tools/ayuda.py desde docs/ayuda/*.md: no editar a mano.\n'
       '// Solo se carga al abrir el asistente.\n'
       f'export const FICHAS = {json.dumps(fichas, ensure_ascii=False, indent=1)};\n\n'
       f'export const SINONIMOS = {json.dumps(syn, ensure_ascii=False, indent=1)};\n')
(ROOT / 'js' / 'lib' / 'help-data.js').write_text(out, encoding='utf-8')
print(f'{len(fichas)} fichas, {sum(len(f["faq"]) for f in fichas)} preguntas frecuentes, {sum(len(f["ejemplos"]) for f in fichas)} ejemplos, {sum(len(f["tour"]) for f in fichas)} pasos de «Hazlo conmigo»')
