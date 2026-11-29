#!/usr/bin/env python3
"""Copia a js/vendor/lucide-icons.js solo los iconos de Lucide que usa la app.

Uso: python3 tools/iconos.py <carpeta icons de lucide-static>
(npm pack lucide-static@0.460.0 && tar xzf lucide-static-0.460.0.tgz → package/icons)
La lista de iconos está en USADOS; el nombre de la app → nombre en Lucide vive en js/lib/icons.js.
"""
import re, sys, pathlib

VERSION = '0.460.0'
USADOS = sorted(set('''
house layout-dashboard shield users message-square calendar book-open settings calendar-range
clipboard-list chart-column graduation-cap user menu sun-moon sparkles x printer file-spreadsheet
share-2 copy search-x wifi-off triangle-alert lock eye check circle-check trending-up repeat timer
notebook-pen bandage rectangle-vertical arrow-left-right pencil swords flag arrow-up-right
arrow-down-left target puzzle ruler trophy map-pin mail hourglass construction hard-drive-download
archive-restore eraser flag-triangle-right compass backpack library moon sun star circle-help
contact land-plot file-down file-up user-round info circle-alert log-out
share square-plus ellipsis-vertical monitor-down smartphone laptop app-window pin
'''.split()))

src = pathlib.Path(sys.argv[1])
out = ['// Iconos de Lucide v' + VERSION + ' (licencia ISC, ver lucide-LICENSE.txt). Generado por tools/iconos.py: no editar a mano.',
       '// Solo el contenido de cada <svg> (rejilla 24×24, trazo 2, extremos redondeados).',
       'export const LUCIDE = {']
for n in USADOS:
    t = (src / f'{n}.svg').read_text()
    inner = t[t.index('>', t.index('<svg')) + 1:t.rindex('</svg>')]
    inner = re.sub(r'\s+', ' ', inner).replace(' />', '/>').replace('> <', '><').strip()
    out.append(f"  '{n}': '{inner}',")
out[-1] = out[-1].rstrip(',')
out.append('};\n')
root = pathlib.Path(__file__).resolve().parent.parent
(root / 'js/vendor/lucide-icons.js').write_text('\n'.join(out))
(root / 'js/vendor/lucide-LICENSE.txt').write_text((src.parent / 'LICENSE').read_text())
print(len(USADOS), 'iconos')
