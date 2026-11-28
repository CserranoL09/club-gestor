---
id: excel
titulo: Excel: exportar e importar
ruta: #/config?tab=excel
rutas: /config?tab=excel
editan: admin, entrenador
claves: excel, exportar a excel, importar excel, mi excel, plantilla control competicion, xlsx, csv, temporada pasada, hojas, descargar excel, subir excel
---
## Qué es
Configuración → Excel: «Exportar temporada a Excel» (un .xlsx con las hojas SESIÓN, PERIODIZACIÓN, MACROCICLO, MORFOCICLO, PREPARTIDO, PARTIDO, POSTPARTIDO, PLANTILLA y ESTADÍSTICAS) e «Importar desde mi Excel». Además, cada módulo tiene su botón «Excel» para exportar solo lo que estás viendo.

## Para qué sirve
Llevarte tus datos cuando quieras y traer a la app el trabajo que ya tenías en tu Excel «Control competición».

## Quién puede usarlo
Exportan quienes ven el equipo. Importan la Dirección y el entrenador principal.

## Paso a paso
1. Configuración → Excel → «Elegir archivo…» y elige tu Excel (.xlsx, .xls, .ods o .csv).
2. La app detecta jugadores, partidos (convocatoria, minutos, goles, tarjetas, prepartido, acta y evaluación), la sesión y la periodización.
3. En la vista previa marca qué importar; se ignoran los textos de ejemplo («Jugador 1», «dd/mm/aaaa»).
4. «Importar lo marcado». Avisa antes de sustituir lo que ya existe.

## Ejemplo: Importar mi Excel de la temporada pasada
1. Crea la temporada 2025/26 en Configuración → Temporadas y elígela arriba.
2. Configuración → Excel → «Elegir archivo…» → «Control competición 2025-26.xlsx».
3. La vista previa muestra 19 jugadores y 26 partidos. Desmarca las jornadas que no se jugaron.
4. «Importar lo marcado». En Estadísticas ya tienes los minutos y goles de la temporada pasada.

## Hazlo conmigo
- [data-export] | Descarga toda la temporada en un Excel con una hoja por módulo.
- label:has([data-file]) | Elige tu Excel para importarlo; antes verás una vista previa.

## Preguntas frecuentes
### ¿Puedo importar mi Excel de la temporada pasada? {roles: entrenador, admin, alumno}
Sí: Configuración → Excel → «Elegir archivo…». Lee la plantilla «Control competición», un Excel exportado por la app o un CSV de jugadores. Elige antes la temporada correcta arriba.

### ¿Cómo exporto solo una sesión o un partido a Excel?
En la página de esa sesión, periodización, macrociclo, morfociclo, prepartido, acta o postpartido, botón «Excel».

### El Excel no se descarga
Si la librería de Excel no se puede cargar (sin conexión), la app descarga un CSV en su lugar. Vuelve a intentarlo con conexión.
