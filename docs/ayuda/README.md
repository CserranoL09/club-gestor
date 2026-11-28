# Base de conocimiento del asistente de ayuda

Una ficha por módulo. El asistente («?» en la app) responde con estas fichas, sin IA y sin enviar nada fuera del navegador.
Al cambiar una ficha: `python3 tools/ayuda.py` (genera `js/lib/help-data.js`) y `python3 tools/versionar.py`.

## Formato de cada ficha

```
---
id: clave-unica
titulo: Nombre que se ve
ruta: #/pagina                 (enlace «Abrir …»)
rutas: /pagina, /pagina/:id, /config?tab=excel   (páginas en las que esta ficha es «la de aquí»)
editan: admin, entrenador      (roles que pueden cambiarlo; el resto lo ve)
claves: palabras, que, la, gente, usaría
---
## Qué es
## Para qué sirve
## Quién puede usarlo
## Paso a paso            (lista numerada)
## Ejemplo: título        (lista numerada; puede haber varios)
## Hazlo conmigo          (- selector CSS | texto del paso, sobre la pantalla de esa ficha)
## Preguntas frecuentes
### ¿Pregunta? {roles: profesor, alumno}    (las etiquetas de rol son opcionales: deciden a quién se le sugiere)
Respuesta.
```

Roles: admin (Dirección), coordinador, entrenador (principal), ayudante (2.º entrenador / delegado), preparador, porteros,
profesor y alumno (club personal de formación). `sinonimos.txt` agrupa palabras que significan lo mismo.
