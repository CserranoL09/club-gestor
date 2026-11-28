---
id: acta
titulo: Acta del partido (desde el banquillo)
ruta: #/partidos
rutas: /partidos/:id/acta
editan: admin, entrenador, ayudante
claves: acta, partido en directo, banquillo, marcador, cronometro, gol, gol rival, tarjeta amarilla, tarjeta roja, cambio, sustitucion, minuto, asistencia de gol, origen del gol, abp, transicion, deshacer, contadores, me equivoque, editar evento, corregir evento, borrar evento
---
## Qué es
El acta del partido (hoja PARTIDO) pensada para el móvil o la tableta en el banquillo: marcador fijo, cronómetro por partes, botones grandes de Gol, Gol rival, Amarilla, Roja y Cambio, lista de eventos y tabla de convocados con goles, asistencias, tarjetas y minutos calculados solos.

## Para qué sirve
Apuntar el partido en directo sin papel. Los minutos de cada jugador se calculan con los titulares y los cambios, y alimentan el postpartido y las estadísticas.

## Quién puede usarlo
Dirección, entrenador principal y 2.º entrenador / delegado.

## Paso a paso
1. Antes de empezar, haz la convocatoria y los titulares en el Prepartido.
2. «Iniciar» el cronómetro; la pantalla no se apaga mientras corre.
3. En cada acción pulsa el botón grande (Gol, Gol rival, Amarilla, Roja, Cambio), elige el jugador y el origen. El minuto lo pone el cronómetro.
4. «Siguiente parte» en el descanso. «Deshacer el último» si te equivocas.
5. La tabla de convocados se rellena sola; cualquier celda se puede corregir a mano.

## Ejemplo: Registrar un gol de ABP en el acta desde el banquillo
1. Minuto 23: córner y gol de cabeza de Mario.
2. Pulsa «Gol» → jugador Mario → asistente Pablo (el que saca el córner) → origen «ABP».
3. Nota: «córner al segundo palo». Guardar.
4. El marcador sube a 1–0, Mario suma un gol y Pablo una asistencia en la tabla.
5. Si no hay cobertura en el campo, se guarda en el móvil y se envía al volver la conexión.

## Ejemplo: Cambio en el minuto 50
1. Pulsa «Cambio» → entra Leo, sale Nico.
2. Los minutos de Nico se cortan en el 50 y los de Leo empiezan a contar.

## Hazlo conmigo
- [data-run] | Inicia o pausa el cronómetro del partido.
- .ev-buttons | Botones grandes para cada acción: gol, gol rival, tarjetas y cambio.
- [data-undo] | Deshace el último evento si te equivocas.

## Preguntas frecuentes
### ¿Cómo apunto un gol en el acta? {roles: entrenador, ayudante, admin, alumno}
Pulsa «Gol», elige al goleador, el asistente si lo hay y el origen (combinativo, directo, transición o ABP). El minuto lo pone el cronómetro; se puede escribir a mano.

### Me he equivocado de jugador en un gol
Toca el lápiz del evento en la lista para editarlo, o «Deshacer el último» si fue lo último que apuntaste.

### ¿Funciona sin cobertura en el campo?
Sí. Los eventos se guardan en el dispositivo y se envían solos al volver la conexión. No cierres la sesión hasta que se envíen.

### Los minutos de un jugador no son correctos
La tabla los calcula con titulares, cambios y la roja. Si hubo algo especial, corrige la celda a mano (queda marcada) y con ↺ vuelve al cálculo.
