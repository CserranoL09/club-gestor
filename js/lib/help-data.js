// Base de conocimiento del asistente de ayuda. Generado por tools/ayuda.py desde docs/ayuda/*.md: no editar a mano.
// Solo se carga al abrir el asistente.
export const FICHAS = [
 {
  "id": "acta",
  "titulo": "Acta del partido (desde el banquillo)",
  "ruta": "#/partidos",
  "rutas": [
   "/partidos/:id/acta"
  ],
  "editan": [
   "admin",
   "entrenador",
   "ayudante"
  ],
  "claves": [
   "acta",
   "partido en directo",
   "banquillo",
   "marcador",
   "cronometro",
   "gol",
   "gol rival",
   "tarjeta amarilla",
   "tarjeta roja",
   "cambio",
   "sustitucion",
   "minuto",
   "asistencia de gol",
   "origen del gol",
   "abp",
   "transicion",
   "deshacer",
   "contadores",
   "me equivoque",
   "editar evento",
   "corregir evento",
   "borrar evento"
  ],
  "que": "El acta del partido (hoja PARTIDO) pensada para el móvil o la tableta en el banquillo: marcador fijo, cronómetro por partes, botones grandes de Gol, Gol rival, Amarilla, Roja y Cambio, lista de eventos y tabla de convocados con goles, asistencias, tarjetas y minutos calculados solos.",
  "para": "Apuntar el partido en directo sin papel. Los minutos de cada jugador se calculan con los titulares y los cambios, y alimentan el postpartido y las estadísticas.",
  "quien": "Dirección, entrenador principal y 2.º entrenador / delegado.",
  "pasos": [
   "Antes de empezar, haz la convocatoria y los titulares en el Prepartido.",
   "«Iniciar» el cronómetro; la pantalla no se apaga mientras corre.",
   "En cada acción pulsa el botón grande (Gol, Gol rival, Amarilla, Roja, Cambio), elige el jugador y el origen. El minuto lo pone el cronómetro.",
   "«Siguiente parte» en el descanso. «Deshacer el último» si te equivocas.",
   "La tabla de convocados se rellena sola; cualquier celda se puede corregir a mano."
  ],
  "ejemplos": [
   {
    "titulo": "Registrar un gol de ABP en el acta desde el banquillo",
    "pasos": [
     "Minuto 23: córner y gol de cabeza de Mario.",
     "Pulsa «Gol» → jugador Mario → asistente Pablo (el que saca el córner) → origen «ABP».",
     "Nota: «córner al segundo palo». Guardar.",
     "El marcador sube a 1–0, Mario suma un gol y Pablo una asistencia en la tabla.",
     "Si no hay cobertura en el campo, se guarda en el móvil y se envía al volver la conexión."
    ]
   },
   {
    "titulo": "Cambio en el minuto 50",
    "pasos": [
     "Pulsa «Cambio» → entra Leo, sale Nico.",
     "Los minutos de Nico se cortan en el 50 y los de Leo empiezan a contar."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-run]",
    "texto": "Inicia o pausa el cronómetro del partido."
   },
   {
    "sel": ".ev-buttons",
    "texto": "Botones grandes para cada acción: gol, gol rival, tarjetas y cambio."
   },
   {
    "sel": "[data-undo]",
    "texto": "Deshace el último evento si te equivocas."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo apunto un gol en el acta?",
    "a": "Pulsa «Gol», elige al goleador, el asistente si lo hay y el origen (combinativo, directo, transición o ABP). El minuto lo pone el cronómetro; se puede escribir a mano.",
    "roles": [
     "entrenador",
     "ayudante",
     "admin",
     "alumno"
    ]
   },
   {
    "q": "Me he equivocado de jugador en un gol",
    "a": "Toca el lápiz del evento en la lista para editarlo, o «Deshacer el último» si fue lo último que apuntaste.",
    "roles": []
   },
   {
    "q": "¿Funciona sin cobertura en el campo?",
    "a": "Sí. Los eventos se guardan en el dispositivo y se envían solos al volver la conexión. No cierres la sesión hasta que se envíen.",
    "roles": []
   },
   {
    "q": "Los minutos de un jugador no son correctos",
    "a": "La tabla los calcula con titulares, cambios y la roja. Si hubo algo especial, corrige la celda a mano (queda marcada) y con ↺ vuelve al cálculo.",
    "roles": []
   }
  ]
 },
 {
  "id": "alumno",
  "titulo": "Unirse a una clase (alumnos)",
  "ruta": "#/unirse",
  "rutas": [
   "/unirse"
  ],
  "editan": [
   "alumno"
  ],
  "claves": [
   "unirme a una clase",
   "codigo de clase",
   "alumno",
   "estudiante",
   "curso de entrenador",
   "profesor",
   "mi profesor",
   "modo formacion",
   "practicas"
  ],
  "que": "La página para que un alumno una su club a la clase de su profesor con un código de 6 caracteres.",
  "para": "Que el profesor pueda ver tu club (sin cambiar nada) y dejarte correcciones en cada apartado.",
  "quien": "Cualquier persona con su club creado (normalmente, el club personal del modo formación).",
  "pasos": [
   "Menú ☰ → «Unirme a una clase».",
   "Escribe el código que te dio el profesor (6 caracteres) y elige qué club unes.",
   "Listo: el profesor ya te ve en su panel."
  ],
  "ejemplos": [
   {
    "titulo": "Primer día del curso",
    "pasos": [
     "El profesor escribe en la pizarra el código «K7P2QX».",
     "Creas tu club personal desde la bienvenida («Por mi cuenta») con tu equipo de prácticas.",
     "☰ → «Unirme a una clase» → «K7P2QX».",
     "Durante el curso, los comentarios del profesor te salen en «Comentarios pendientes» de Mi equipo."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "¿Cómo me uno a la clase de mi profesor?",
    "a": "Menú ☰ → «Unirme a una clase» y escribe el código de 6 caracteres.",
    "roles": [
     "alumno"
    ]
   },
   {
    "q": "Me dice que no hay ninguna clase con ese código",
    "a": "Revisa el código (letras y números, sin espacios) y pide al profesor que lo confirme; puede haberlo cambiado. Tras 10 intentos fallidos se bloquea una hora.",
    "roles": [
     "alumno"
    ]
   },
   {
    "q": "¿El profesor puede borrar o cambiar mi trabajo?",
    "a": "No. Solo lo ve y comenta.",
    "roles": [
     "alumno"
    ]
   },
   {
    "q": "¿Cómo respondo a las correcciones del profesor?",
    "a": "En Mi equipo, «Comentarios pendientes», o en el apartado marcado: abre el comentario, «Responder» y, cuando lo corrijas, «Marcar como resuelto».",
    "roles": [
     "alumno"
    ]
   }
  ]
 },
 {
  "id": "asistente",
  "titulo": "Cómo usar este asistente",
  "ruta": "#/inicio",
  "rutas": [],
  "editan": [],
  "claves": [
   "ayuda",
   "asistente",
   "como funciona la ayuda",
   "hazlo conmigo",
   "atajo",
   "teclado",
   "borrar conversacion",
   "preguntas",
   "chat"
  ],
  "que": "Este panel de ayuda: respondes con tus palabras y te explica la función, con pasos, un ejemplo de fútbol y un enlace a la página. Funciona sin conexión a ningún servicio externo y la conversación solo se guarda en tu navegador.",
  "para": "Resolver dudas sin salir de lo que estás haciendo.",
  "quien": "Todo el mundo, en cualquier página.",
  "pasos": [
   "Pulsa el botón «?» (abajo a la derecha) o la tecla «?» del teclado.",
   "Toca una de las preguntas sugeridas para esta página o escribe la tuya («cómo paso lista», «no me llega el correo»).",
   "«Abrir …» te lleva a la página; «Hazlo conmigo» resalta paso a paso los botones de la pantalla.",
   "«Borrar conversación» la elimina de este navegador. Escape cierra el panel."
  ],
  "ejemplos": [
   {
    "titulo": "Dudas en el banquillo",
    "pasos": [
     "En el acta, pulsa «?» y toca «¿Cómo apunto un gol en el acta?».",
     "Pulsa «Hazlo conmigo»: se resaltan el cronómetro y los botones de gol uno a uno."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "¿Se guarda lo que pregunto en algún sitio?",
    "a": "Solo en este navegador, para que veas la conversación al volver. «Borrar conversación» la elimina. No se envía a ningún servidor.",
    "roles": []
   }
  ]
 },
 {
  "id": "calendario",
  "titulo": "Calendario y horarios",
  "ruta": "#/calendario",
  "rutas": [
   "/calendario"
  ],
  "editan": [
   "admin",
   "coordinador",
   "entrenador",
   "ayudante",
   "preparador",
   "porteros"
  ],
  "claves": [
   "calendario",
   "horario",
   "horarios",
   "reservas",
   "reservar",
   "semana",
   "mes",
   "ics",
   "google calendar",
   "outlook",
   "generar sesiones",
   "horario base",
   "solape",
   "cuando entrenamos"
  ],
  "que": "El calendario del club con sesiones, partidos y reservas de todos los equipos, en vista semana o mes, con colores por equipo. Incluye el horario base de cada equipo.",
  "para": "Saber quién usa cada campo y cuándo, reservar, crear las sesiones de la semana de una vez y llevar el calendario al móvil (.ics).",
  "quien": "Lo ve todo el club. Reservan y editan horarios el cuerpo técnico de cada equipo y quien lo supervisa.",
  "pasos": [
   "Elige vista Semana o Mes y filtra por equipo o categoría.",
   "«+ Nuevo»: sesión, partido o reserva suelta, con campo y parte del campo.",
   "Pestaña Horarios: define los días, horas y campo de cada equipo.",
   "«Generar sesiones de la semana» crea las sesiones vacías según el horario (sin duplicar ni pisar días de partido).",
   "«Descargar .ics» para importarlo en Google Calendar, Outlook o el móvil."
  ],
  "ejemplos": [
   {
    "titulo": "Horario del Alevín A lunes y miércoles",
    "pasos": [
     "Horarios → Alevín A: lunes y miércoles de 18:00 a 19:30 en Campo 1, mitad.",
     "Cada domingo pulsa «Generar sesiones de la semana».",
     "Las dos sesiones aparecen en Sesiones listas para rellenar."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-new]",
    "texto": "Añade una sesión, un partido o una reserva suelta."
   },
   {
    "sel": "[data-generate]",
    "texto": "Crea de una vez las sesiones de la semana según el horario base."
   },
   {
    "sel": "[data-ics]",
    "texto": "Descarga el calendario para tu móvil o Google Calendar."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo paso el calendario a mi móvil?",
    "a": "En Calendario pulsa «Descargar .ics» y ábrelo en el móvil o impórtalo en Google Calendar u Outlook.",
    "roles": []
   },
   {
    "q": "Me sale «Solapa con otra reserva»",
    "a": "Otro equipo usa la misma instalación (o la misma parte) a esa hora. Cambia la hora o la parte del campo, o reserva igualmente si lo habéis acordado.",
    "roles": []
   },
   {
    "q": "¿Cómo creo todas las sesiones de la semana de golpe?",
    "a": "Define el horario base en la pestaña Horarios y pulsa «Generar sesiones de la semana».",
    "roles": [
     "entrenador",
     "ayudante",
     "admin",
     "alumno"
    ]
   }
  ]
 },
 {
  "id": "comentarios",
  "titulo": "Comentarios y supervisión",
  "ruta": "#/comentarios",
  "rutas": [
   "/comentarios"
  ],
  "editan": [
   "admin",
   "coordinador",
   "entrenador",
   "ayudante",
   "preparador",
   "porteros",
   "profesor"
  ],
  "claves": [
   "comentarios",
   "comentar",
   "comentario por apartado",
   "burbuja",
   "resolver",
   "responder",
   "corregir",
   "correcciones del profesor",
   "supervision",
   "bandeja",
   "pendientes"
  ],
  "que": "Los comentarios de supervisión: el profesor, la Dirección o la Coordinación comentan en cualquier apartado (el botón de comentario junto a cada título) y el cuerpo técnico responde y los marca como resueltos. La bandeja Comentarios los reúne todos.",
  "para": "Corregir y orientar sin reuniones: «En esta tarea falta la variante con portero», «El informe del partido 5 está pendiente».",
  "quien": "Comentan el profesor, la Dirección y la Coordinación. Responde y resuelve el cuerpo técnico del equipo.",
  "pasos": [
   "Junto a cada título hay un botón de comentario; con un número si ya tiene comentarios (resaltado si hay alguno sin resolver).",
   "Púlsalo, escribe y «Publicar». Dentro del hilo se puede «Responder».",
   "Cuando esté hecho, «Marcar como resuelto».",
   "Comentarios (bandeja): filtra por abiertos o resueltos y por equipo; «Ir al apartado» abre la página comentada."
  ],
  "ejemplos": [
   {
    "titulo": "El coordinador revisa una sesión del Infantil A",
    "pasos": [
     "Entra al equipo desde el Panel del club y abre la sesión del martes.",
     "En el título «Tarea 2» pulsa el botón de comentario: «Añade una variante en inferioridad».",
     "El entrenador lo ve marcado en su inicio, responde «Hecho, 3×4» y lo marca como resuelto."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "¿Dónde veo los comentarios que me han dejado?",
    "a": "En la bandeja Comentarios y en la tarjeta «Comentarios pendientes» de Mi equipo. Los apartados con comentarios llevan el botón marcado con un número.",
    "roles": [
     "entrenador",
     "ayudante",
     "alumno",
     "preparador",
     "porteros"
    ]
   },
   {
    "q": "¿Cómo marco un comentario como resuelto?",
    "a": "Abre el comentario y pulsa «Marcar como resuelto». Sigue visible en «Resueltos».",
    "roles": []
   }
  ]
 },
 {
  "id": "configuracion",
  "titulo": "Configuración del club (identidad)",
  "ruta": "#/config",
  "rutas": [
   "/config"
  ],
  "editan": [
   "admin"
  ],
  "claves": [
   "configuracion",
   "ajustes",
   "escudo",
   "colores",
   "tema",
   "oscuro",
   "claro",
   "tipografia",
   "letra",
   "estilo de iconos",
   "iconos",
   "datos del club",
   "alertas",
   "entrenadores ven otros equipos"
  ],
  "que": "Configuración → Club: nombre, escudo, colores, tema por defecto, estilo de iconos, tipografía, datos de contacto, acceso de los entrenadores y alertas del panel. Las pestañas de arriba llevan a Página inicial, Temporadas y equipos, Personas, Instalaciones, Excel y Copia de seguridad.",
  "para": "Que la app tenga la imagen de tu club y funcione como lo organizáis.",
  "quien": "La Dirección edita; el resto lo ve. Todo se guarda solo al cambiarlo.",
  "pasos": [
   "Sube el escudo (PNG o JPG; se recorta en cuadrado).",
   "Elige los colores o una combinación rápida y mira la vista previa.",
   "Tema por defecto (oscuro o claro). Cada persona puede cambiarlo en su dispositivo con el botón de tema de la cabecera.",
   "«Estilo de iconos»: Automático, Claro (fondo blanco, dibujo negro) u Oscuro (fondo negro, dibujo blanco).",
   "«Acceso de los entrenadores»: si lo activas, el cuerpo técnico ve (sin editar) los demás equipos."
  ],
  "ejemplos": [
   {
    "titulo": "Poner los colores del club antes de presentarlo a las familias",
    "pasos": [
     "Sube el escudo y elige «Azul y oro».",
     "Tipografía de títulos «Oswald».",
     "Estilo de iconos «Claro» para que se vea limpio al proyectarlo."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "#id_crest",
    "texto": "Aquí subes el escudo."
   },
   {
    "sel": ".swatches",
    "texto": "Combinaciones rápidas de colores; la vista previa de abajo cambia al momento."
   },
   {
    "sel": ".icon-style",
    "texto": "Estilo de los iconos: Automático, Claro u Oscuro."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo cambio el escudo y los colores?",
    "a": "Configuración → Club: «Subir escudo» y los selectores de color. Se guarda solo.",
    "roles": [
     "admin",
     "alumno"
    ]
   },
   {
    "q": "¿Cómo pongo el tema claro?",
    "a": "El botón de tema de la cabecera lo cambia en tu dispositivo. El tema por defecto del club está en Configuración → Club.",
    "roles": []
   },
   {
    "q": "¿Pueden los entrenadores ver los otros equipos?",
    "a": "Configuración → Club → «Acceso de los entrenadores»: activa «Los entrenadores pueden ver los demás equipos». Solo verán, sin editar.",
    "roles": [
     "admin"
    ]
   }
  ]
 },
 {
  "id": "copia",
  "titulo": "Copia de seguridad y compartir",
  "ruta": "#/config?tab=copia",
  "rutas": [
   "/config?tab=copia"
  ],
  "editan": [
   "admin",
   "entrenador"
  ],
  "claves": [
   "copia de seguridad",
   "backup",
   "descargar copia",
   "restaurar",
   "json",
   "pasar a otro club",
   "compartir sesion",
   "compartir partido",
   "importar sesion",
   "imagenes sin usar",
   "espacio",
   "liberar espacio"
  ],
  "que": "Configuración → Copia de seguridad: descargar todo el club en un archivo JSON, restaurarlo (como club nuevo, o sustituyendo un equipo o una temporada) y limpiar imágenes sin usar. Además, «Compartir» en una sesión, un prepartido o un postpartido descarga solo eso para pasarlo a otro club.",
  "para": "Tener tus datos a salvo, llevarte tu trabajo a otro club y compartir sesiones o partidos con otros entrenadores.",
  "quien": "Descargar: cualquiera que vea el club. Restaurar sobre un equipo: Dirección o su entrenador principal; sobre una temporada o borrar imágenes: solo la Dirección.",
  "pasos": [
   "«Descargar copia» (marca «Incluir las imágenes» si quieres escudo e imágenes de tareas).",
   "Para restaurar: «Elegir copia…»; verás lo que contiene y eliges cómo restaurarla.",
   "Para compartir una sesión: en la sesión, «Compartir»; el otro entrenador la importa en Sesiones → «Importar sesión». Los jugadores se emparejan por nombre o dorsal."
  ],
  "ejemplos": [
   {
    "titulo": "Pasar mi sesión de rondos a un compañero de otro club",
    "pasos": [
     "Abre la sesión → «Compartir»: se descarga un JSON.",
     "Envíaselo por WhatsApp o email.",
     "Él abre Sesiones → «Importar sesión» y elige el archivo; se crea en su equipo con la asistencia emparejada por nombre."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-down]",
    "texto": "Descarga la copia de todo el club."
   },
   {
    "sel": "label:has([data-file])",
    "texto": "Elige un archivo de copia para restaurarlo; antes verás qué contiene."
   },
   {
    "sel": "[data-scan]",
    "texto": "Busca imágenes que ya no usa nada para liberar espacio."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo hago una copia de seguridad del club?",
    "a": "Configuración → Copia de seguridad → «Descargar copia». Guarda el archivo en tu ordenador o en tu nube.",
    "roles": [
     "admin",
     "entrenador",
     "alumno"
    ]
   },
   {
    "q": "¿Cómo comparto una sesión con otro entrenador?",
    "a": "En la sesión, «Compartir» descarga un archivo; el otro entrenador lo importa en Sesiones → «Importar sesión».",
    "roles": []
   },
   {
    "q": "¿La copia incluye los comentarios o los datos de otras personas?",
    "a": "No. Lleva el club, temporadas, equipos, plantillas, sesiones, biblioteca, metodología, planificaciones, partidos e instalaciones, pero no comentarios ni datos personales de otras cuentas.",
    "roles": []
   }
  ]
 },
 {
  "id": "cuenta",
  "titulo": "Cuenta, contraseña y perfil",
  "ruta": "#/perfil",
  "rutas": [
   "/login",
   "/nueva-clave",
   "/perfil"
  ],
  "editan": [],
  "claves": [
   "entrar",
   "iniciar sesion",
   "login",
   "registrarme",
   "crear cuenta",
   "contrasena",
   "olvidado",
   "cambiar contrasena",
   "perfil",
   "nombre",
   "cerrar sesion",
   "salir",
   "soy profesor",
   "borrar cuenta"
  ],
  "que": "La entrada a la app (#/login) y tu perfil (#/perfil): nombre, contraseña, la casilla «soy profesor» y los clubes a los que perteneces.",
  "para": "Entrar con contraseña o con un enlace por email, recuperar la contraseña, cambiar tu nombre y salir de un club.",
  "quien": "Todo el mundo.",
  "pasos": [
   "En #/login pestaña «Crear cuenta»: nombre, email y contraseña (mínimo 8 caracteres, que no sea de las más usadas ni contenga tu email).",
   "Si la has olvidado, «¿Has olvidado la contraseña?» te envía un enlace para poner una nueva.",
   "En Mi perfil cambias tu nombre, la contraseña y marcas «Soy profesor» si das clase.",
   "Para salir: menú ☰ (arriba a la derecha) → «Cerrar sesión»."
  ],
  "ejemplos": [
   {
    "titulo": "Ordenador compartido del club",
    "pasos": [
     "Entra en el ordenador del vestuario con tu cuenta y pasa la asistencia.",
     "Antes de irte, menú ☰ → «Cerrar sesión».",
     "Si quedaba algo guardado sin conexión, la app avisa antes de salir: espera a que se envíe o confirma descartarlo. Nunca se envía con la cuenta de otra persona."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "No me llega el correo de confirmación o de la contraseña",
    "a": "Mira en Spam y en Promociones y espera unos minutos. Si sigue sin llegar, avisa a quien administra la app: el envío de correos de Supabase tiene un límite por hora y hay que configurar un correo propio (SMTP). Mientras tanto puedes entrar con la contraseña si ya la tienes.",
    "roles": []
   },
   {
    "q": "¿Qué contraseña puedo poner?",
    "a": "Al menos 8 caracteres, que no sea de las más usadas (como 12345678 o «password») y que no contenga tu email. Apúntala en un sitio seguro.",
    "roles": []
   },
   {
    "q": "¿Cómo cambio mi nombre o mi contraseña?",
    "a": "Menú ☰ → «Mi perfil». Ahí cambias el nombre y la contraseña.",
    "roles": []
   },
   {
    "q": "¿Cómo me marco como profesor?",
    "a": "En Mi perfil activa «Soy profesor». Aparecerá el Panel del profesor en el menú.",
    "roles": [
     "profesor"
    ]
   }
  ]
 },
 {
  "id": "equipos",
  "titulo": "Equipos",
  "ruta": "#/equipos",
  "rutas": [
   "/equipos"
  ],
  "editan": [
   "admin"
  ],
  "claves": [
   "equipos",
   "crear equipo",
   "nuevo equipo",
   "categoria",
   "modalidad",
   "f7",
   "f11",
   "futbol 7",
   "futbol 11",
   "entrar al equipo",
   "cuerpo tecnico del equipo"
  ],
  "que": "La lista de equipos de la temporada con su cuerpo técnico, jugadores y lesionados, y el botón «Entrar al equipo».",
  "para": "Ver quién lleva cada equipo y entrar a trabajar en él. Los equipos se crean y editan en Configuración → Temporadas y equipos.",
  "quien": "Dirección y Coordinación. La Dirección crea, edita y archiva equipos.",
  "pasos": [
   "Abre Equipos y localiza el equipo.",
   "«Entrar al equipo» para trabajar dentro.",
   "Para crear uno: Configuración → Temporadas y equipos → «Nuevo equipo» (nombre, categoría, F11/F7, partes y minutos, máximo de convocados)."
  ],
  "ejemplos": [
   {
    "titulo": "Crear el Infantil B a mitad de temporada",
    "pasos": [
     "Configuración → Temporadas y equipos → «Nuevo equipo».",
     "Nombre «Infantil B», categoría Infantil, F11, 2 partes de 35 minutos, 18 convocados.",
     "Configuración → Personas: invita a su entrenador directamente a ese equipo.",
     "Recibe la plantilla de sesión y el morfociclo predeterminados de su etapa (Metodología → Plantillas)."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "¿Cómo creo un equipo?",
    "a": "Configuración → Temporadas y equipos → «Nuevo equipo». Indica categoría, modalidad (F11 o F7), partes, minutos por parte y máximo de convocados.",
    "roles": [
     "admin",
     "alumno"
    ]
   },
   {
    "q": "¿Qué cambia entre F7 y F11?",
    "a": "El número de titulares (7 u 11), los sistemas del prepartido y el máximo de convocados (14 en F7, 18 en F11 por defecto).",
    "roles": []
   }
  ]
 },
 {
  "id": "estadisticas",
  "titulo": "Estadísticas de la temporada",
  "ruta": "#/estadisticas",
  "rutas": [
   "/estadisticas"
  ],
  "editan": [],
  "claves": [
   "estadisticas",
   "goleadores",
   "maximo goleador",
   "minutos jugados",
   "porcentaje de minutos",
   "titularidades",
   "convocatorias",
   "asistencias",
   "tarjetas",
   "goles a favor",
   "goles en contra",
   "puntos",
   "racha",
   "por jornadas",
   "graficos",
   "nota media",
   "asistencia a entrenamientos"
  ],
  "que": "Los acumulados de la temporada por jugador (convocatorias, titularidades, minutos y % de los posibles, goles por origen, asistencias, tarjetas, asistencia a entrenamientos, nota media), la vista «Por jornadas» y la del equipo (puntos, racha, goles por origen y por tramos de 15 minutos, notas por fase) con gráficos.",
  "para": "Repartir minutos con justicia, ver quién marca y cómo, y preparar las reuniones con familias o con la Coordinación. Se calcula sola con el acta y el postpartido.",
  "quien": "Todo el que ve el equipo. No se edita: sale de lo apuntado en partidos y sesiones.",
  "pasos": [
   "Abre Estadísticas y elige la vista: Jugadores, Por jornadas o Equipo.",
   "Filtra por jornadas o fechas (por ejemplo, solo la primera vuelta).",
   "Toca una columna para ordenar (minutos, goles…).",
   "«Excel» o «Imprimir / Guardar PDF»."
  ],
  "ejemplos": [
   {
    "titulo": "Revisar el reparto de minutos a mitad de temporada en un Alevín",
    "pasos": [
     "Vista Jugadores, filtro jornadas 1–13.",
     "Ordena por «% de minutos»: Leo está en el 31 % y Nico en el 88 %.",
     "En los próximos partidos da más minutos a Leo y vuelve a mirarlo en un mes."
    ]
   },
   {
    "titulo": "¿Cuándo nos marcan los goles?",
    "pasos": [
     "Vista Equipo → «Goles por tramos de 15 minutos».",
     "Si la mayoría llegan entre el 60 y el 75, revisa los cambios y el esfuerzo en el morfociclo."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-filters]",
    "texto": "Filtra por jornadas o por fechas."
   },
   {
    "sel": "[data-excel]",
    "texto": "Descarga las estadísticas en Excel."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo veo los minutos que ha jugado cada jugador?",
    "a": "Estadísticas → vista Jugadores: columnas de minutos y % de los posibles. Toca la columna para ordenar.",
    "roles": []
   },
   {
    "q": "¿Quién es el máximo goleador?",
    "a": "Estadísticas → vista Jugadores → ordena por goles. También se ve el origen de cada gol (combinativo, directo, transición, ABP).",
    "roles": []
   },
   {
    "q": "Las estadísticas salen vacías",
    "a": "Se calculan con los partidos jugados: hace falta el acta (resultado y eventos) o el postpartido. Revisa también el filtro de jornadas.",
    "roles": []
   }
  ]
 },
 {
  "id": "excel",
  "titulo": "Excel: exportar e importar",
  "ruta": "#/config?tab=excel",
  "rutas": [
   "/config?tab=excel"
  ],
  "editan": [
   "admin",
   "entrenador"
  ],
  "claves": [
   "excel",
   "exportar a excel",
   "importar excel",
   "mi excel",
   "plantilla control competicion",
   "xlsx",
   "csv",
   "temporada pasada",
   "hojas",
   "descargar excel",
   "subir excel"
  ],
  "que": "Configuración → Excel: «Exportar temporada a Excel» (un .xlsx con las hojas SESIÓN, PERIODIZACIÓN, MACROCICLO, MORFOCICLO, PREPARTIDO, PARTIDO, POSTPARTIDO, PLANTILLA y ESTADÍSTICAS) e «Importar desde mi Excel». Además, cada módulo tiene su botón «Excel» para exportar solo lo que estás viendo.",
  "para": "Llevarte tus datos cuando quieras y traer a la app el trabajo que ya tenías en tu Excel «Control competición».",
  "quien": "Exportan quienes ven el equipo. Importan la Dirección y el entrenador principal.",
  "pasos": [
   "Configuración → Excel → «Elegir archivo…» y elige tu Excel (.xlsx, .xls, .ods o .csv).",
   "La app detecta jugadores, partidos (convocatoria, minutos, goles, tarjetas, prepartido, acta y evaluación), la sesión y la periodización.",
   "En la vista previa marca qué importar; se ignoran los textos de ejemplo («Jugador 1», «dd/mm/aaaa»).",
   "«Importar lo marcado». Avisa antes de sustituir lo que ya existe."
  ],
  "ejemplos": [
   {
    "titulo": "Importar mi Excel de la temporada pasada",
    "pasos": [
     "Crea la temporada 2025/26 en Configuración → Temporadas y elígela arriba.",
     "Configuración → Excel → «Elegir archivo…» → «Control competición 2025-26.xlsx».",
     "La vista previa muestra 19 jugadores y 26 partidos. Desmarca las jornadas que no se jugaron.",
     "«Importar lo marcado». En Estadísticas ya tienes los minutos y goles de la temporada pasada."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-export]",
    "texto": "Descarga toda la temporada en un Excel con una hoja por módulo."
   },
   {
    "sel": "label:has([data-file])",
    "texto": "Elige tu Excel para importarlo; antes verás una vista previa."
   }
  ],
  "faq": [
   {
    "q": "¿Puedo importar mi Excel de la temporada pasada?",
    "a": "Sí: Configuración → Excel → «Elegir archivo…». Lee la plantilla «Control competición», un Excel exportado por la app o un CSV de jugadores. Elige antes la temporada correcta arriba.",
    "roles": [
     "entrenador",
     "admin",
     "alumno"
    ]
   },
   {
    "q": "¿Cómo exporto solo una sesión o un partido a Excel?",
    "a": "En la página de esa sesión, periodización, macrociclo, morfociclo, prepartido, acta o postpartido, botón «Excel».",
    "roles": []
   },
   {
    "q": "El Excel no se descarga",
    "a": "Si la librería de Excel no se puede cargar (sin conexión), la app descarga un CSV en su lugar. Vuelve a intentarlo con conexión.",
    "roles": []
   }
  ]
 },
 {
  "id": "imprimir",
  "titulo": "Imprimir y guardar en PDF",
  "ruta": "#/sesiones",
  "rutas": [],
  "editan": [],
  "claves": [
   "imprimir",
   "pdf",
   "guardar pdf",
   "descargar pdf",
   "papel",
   "impresora",
   "enviar por whatsapp",
   "a4",
   "apaisado",
   "hoja de sesion"
  ],
  "que": "El botón «Imprimir / Guardar PDF» de cada módulo: una vista limpia en blanco, con el escudo y los colores del club, sin botones ni comentarios, y el nombre del PDF ya puesto.",
  "para": "Llevar la sesión en papel al campo, colgar la convocatoria en el vestuario o enviar documentos en PDF.",
  "quien": "Todo el que ve la página.",
  "pasos": [
   "En la página, «Imprimir / Guardar PDF» (si hay varias opciones, elige una).",
   "En Chrome, en «Destino» elige «Guardar como PDF».",
   "En Safari: Archivo → Exportar como PDF. En iPhone o iPad: Compartir → Imprimir y después Compartir en la vista previa."
  ],
  "ejemplos": [
   {
    "titulo": "La sesión en papel para el campo",
    "pasos": [
     "Abre la sesión del martes → «Imprimir / Guardar PDF».",
     "Sale en 1–2 páginas con las tareas, sus imágenes y la asistencia.",
     "Guarda como PDF «Sesión 12 2026-10-14 Alevín A» y envíalo al 2.º entrenador."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "¿Cómo guardo en PDF desde el iPhone?",
    "a": "Pulsa «Imprimir / Guardar PDF», luego en la hoja de impresión Compartir → Guardar en Archivos o envíalo por WhatsApp.",
    "roles": []
   },
   {
    "q": "La periodización no cabe en la hoja",
    "a": "Se imprime en A4 apaisado ajustada al ancho. Si aún así no cabe, en la ventana de impresión baja la escala.",
    "roles": []
   }
  ]
 },
 {
  "id": "inicio",
  "titulo": "Mi equipo (página de inicio)",
  "ruta": "#/inicio",
  "rutas": [
   "/inicio"
  ],
  "editan": [
   "admin"
  ],
  "claves": [
   "inicio",
   "mi equipo",
   "portada",
   "resumen",
   "tarjetas",
   "proximo partido",
   "cuenta atras",
   "botones",
   "pagina principal"
  ],
  "que": "La portada de tu equipo: tarjetas con el próximo partido, la última y la próxima sesión, el microciclo actual, los lesionados, la asistencia de las últimas 4 semanas y los comentarios pendientes, y debajo los botones de cada módulo.",
  "para": "Ver de un vistazo cómo va la semana y entrar a cualquier módulo con un toque.",
  "quien": "Todo el cuerpo técnico del equipo. La Dirección decide qué botones y tarjetas salen (Configuración → Página inicial). Si un botón muestra el candado «Solo ver», con tu rol puedes consultarlo pero no editarlo.",
  "pasos": [
   "Arriba elige temporada y equipo si tienes más de uno.",
   "Toca una tarjeta para ir a su detalle (por ejemplo «Próximo partido» abre el prepartido).",
   "Toca un botón de módulo (Sesiones, Periodización, Prepartido…) para trabajar en él."
  ],
  "ejemplos": [
   {
    "titulo": "Lunes antes del entreno",
    "pasos": [
     "Abre Mi equipo: la tarjeta «Próximo partido» marca 5 días.",
     "«Jugadores lesionados» muestra a Hugo: lo tendrás en cuenta en la sesión.",
     "«Asistencia» está en 82 %: entra en Sesiones para pasar lista hoy."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "#widgets",
    "texto": "Estas tarjetas resumen la semana: próximo partido, sesiones, microciclo, lesionados, asistencia y comentarios."
   },
   {
    "sel": ".modules",
    "texto": "Cada botón abre un módulo. El candado indica que con tu rol solo puedes verlo."
   },
   {
    "sel": "#teamSel",
    "texto": "Si llevas varios equipos, aquí cambias de uno a otro."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo cambio el orden de los botones de inicio?",
    "a": "Configuración → Página inicial: arrastra o usa las flechas, oculta los que no uses y renómbralos si quieres.",
    "roles": [
     "admin",
     "alumno"
    ]
   },
   {
    "q": "¿Qué significa el candado «Solo ver»?",
    "a": "Que tu rol no puede editar ese módulo; puedes consultarlo. Por ejemplo, el preparador físico ve el prepartido pero no lo cambia.",
    "roles": []
   },
   {
    "q": "No veo mi equipo",
    "a": "Pide a la Dirección que te asigne el equipo en Configuración → Personas. Si tienes varios, elígelo en el desplegable de arriba.",
    "roles": []
   }
  ]
 },
 {
  "id": "instalaciones",
  "titulo": "Instalaciones",
  "ruta": "#/config?tab=instalaciones",
  "rutas": [
   "/config?tab=instalaciones"
  ],
  "editan": [
   "admin",
   "coordinador"
  ],
  "claves": [
   "campos",
   "campo",
   "vestuarios",
   "salas",
   "mitad de campo",
   "cuartos",
   "reservar campo",
   "ocupacion"
  ],
  "que": "Configuración → Instalaciones: los campos (que se reservan completos, por mitades o por cuartos), vestuarios y otras salas.",
  "para": "Que el calendario sepa qué cabe a la vez y avise si dos equipos se solapan.",
  "quien": "Dirección y Coordinación.",
  "pasos": [
   "Escribe el nombre y el tipo (campo, vestuario, sala) y pulsa «Añadir», o usa «Añadir 2 campos y 2 vestuarios de ejemplo».",
   "En los campos elige si se dividen en mitades o cuartos.",
   "Ordénalas con las flechas."
  ],
  "ejemplos": [
   {
    "titulo": "Campo municipal compartido por cuatro equipos de F7",
    "pasos": [
     "Crea «Campo 1» dividido en cuartos.",
     "En el calendario, cada equipo de F7 reserva un cuarto de 18:00 a 19:30.",
     "Si un quinto equipo intenta reservar a esa hora, la app avisa del solape."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "¿Cómo indico que el campo se divide en mitades?",
    "a": "Configuración → Instalaciones: en el campo, elige «por mitades» o «por cuartos». Las reservas podrán ocupar una parte.",
    "roles": [
     "admin",
     "coordinador"
    ]
   }
  ]
 },
 {
  "id": "instalar",
  "titulo": "Instalar la app en el móvil o el ordenador",
  "ruta": "#/instalar",
  "rutas": [
   "/instalar"
  ],
  "editan": [],
  "claves": [
   "instalar",
   "instalar la app",
   "descargar la app",
   "app",
   "aplicacion",
   "icono",
   "icono en el escritorio",
   "pantalla de inicio",
   "anadir a pantalla de inicio",
   "dock",
   "barra de tareas",
   "acceso directo",
   "android",
   "iphone",
   "ipad",
   "windows",
   "mac",
   "linux",
   "chromebook",
   "pwa"
  ],
  "que": "Club Gestor se puede instalar como una aplicación más, sin tiendas: con su icono en la pantalla de inicio, el Dock o la barra de tareas, en su propia ventana y abriendo aunque no haya conexión. Es la misma web, con los mismos datos.",
  "para": "Abrirla de un toque en el campo o en el ordenador del club, a pantalla completa, y que se abra aunque no haya cobertura (lo que hagas se envía al volver la conexión).",
  "quien": "Todo el mundo, en cada dispositivo que use. Menú ☰ → «Instalar la app» o Mi perfil → «Instalar la app».",
  "pasos": [
   "Abre «Instalar la app»: detecta tu dispositivo y tu navegador.",
   "Si sale el botón «Instalar Club Gestor», púlsalo y confirma.",
   "Si no, sigue los pasos que te muestra: en iPhone, Compartir → «Añadir a pantalla de inicio»; en Android, menú ⋮ → «Instalar aplicación»; en un Mac con Safari, Archivo → «Añadir al Dock».",
   "A partir de ahí ábrela siempre desde su icono."
  ],
  "ejemplos": [
   {
    "titulo": "El iPhone del banquillo",
    "pasos": [
     "Abre la app en Safari y entra con tu cuenta.",
     "Compartir → «Añadir a pantalla de inicio» → «Añadir».",
     "El sábado, abre Club Gestor desde el icono: va a pantalla completa y el acta funciona aunque no haya cobertura."
    ]
   },
   {
    "titulo": "El ordenador del club con Windows",
    "pasos": [
     "Abre la app en Chrome o Edge y pulsa «Instalar» (o el icono de instalar de la barra de direcciones).",
     "Clic derecho en su icono de la barra de tareas → «Anclar a la barra de tareas».",
     "Mantén pulsado (o clic derecho) el icono para ir directo a Sesiones, Partidos o Calendario."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-install]",
    "texto": "Si tu navegador lo permite, este botón la instala con un clic."
   },
   {
    "sel": "#inOs",
    "texto": "Elige otro dispositivo para ver sus pasos (por ejemplo, el iPhone de tu ayudante)."
   },
   {
    "sel": ".install-steps",
    "texto": "Sigue estos pasos en tu dispositivo."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo instalo la app en el móvil?",
    "a": "En iPhone o iPad: Safari → Compartir → «Añadir a pantalla de inicio». En Android: Chrome → menú ⋮ → «Instalar aplicación». La página «Instalar la app» te muestra los pasos de tu móvil.",
    "roles": []
   },
   {
    "q": "¿Cómo pongo el icono en el ordenador?",
    "a": "Con Chrome o Edge (Windows, Mac, Linux o Chromebook) pulsa «Instalar» en la página «Instalar la app» o el icono de instalar de la barra de direcciones. En Mac con Safari: Archivo → «Añadir al Dock».",
    "roles": []
   },
   {
    "q": "En Firefox no me deja instalarla",
    "a": "Firefox solo instala webs como aplicación en Windows (versión 143 o posterior) y en Android. En Mac o Linux, ábrela en Chrome, Edge o Safari.",
    "roles": []
   },
   {
    "q": "¿Hay que descargarla de Google Play o del App Store?",
    "a": "No hace falta: se instala desde el navegador, gratis, y se actualiza sola. Cuando hay una versión nueva sale el aviso «Actualizar».",
    "roles": []
   },
   {
    "q": "¿Funciona sin conexión una vez instalada?",
    "a": "Sí, se abre y lo que hagas se guarda en el dispositivo hasta que vuelva la conexión. Las páginas con datos que nunca abriste necesitan conexión la primera vez.",
    "roles": []
   }
  ]
 },
 {
  "id": "macrociclo",
  "titulo": "Macrociclos (porteros, condicional…)",
  "ruta": "#/macrociclo",
  "rutas": [
   "/macrociclo",
   "/macrociclo/:id"
  ],
  "editan": [
   "admin",
   "entrenador",
   "ayudante",
   "preparador",
   "porteros"
  ],
  "claves": [
   "macrociclo",
   "macrociclos",
   "porteros",
   "condicional",
   "preparacion fisica",
   "contenidos por semanas",
   "fases",
   "nivel",
   "marcar semanas"
  ],
  "que": "Contenidos por semanas de un área (hoja MACROCICLO): grupos e ítems en filas, semanas de la temporada en columnas, fases pintables y marcas ✖ o nivel 1–3. Puede haber varios por equipo.",
  "para": "Que el entrenador de porteros o el preparador físico planifiquen su parte y vean cuántas semanas trabajan cada contenido.",
  "quien": "Dirección, entrenador principal y 2.º entrenador; el preparador físico los del área condicional y el entrenador de porteros los de porteros.",
  "pasos": [
   "«+ Nuevo macrociclo» a partir de una plantilla: Porteros (con los grupos del Excel), Condicional, En blanco o las del club.",
   "Pincel «Fase» para pintar Preparatorio, Competitivo o Transición.",
   "Pincel de marca (✖ o nivel 1–3) y toca o arrastra sobre las semanas de cada contenido.",
   "El total de semanas por contenido se calcula solo."
  ],
  "ejemplos": [
   {
    "titulo": "Plan de porteros del Juvenil",
    "pasos": [
     "«+ Nuevo macrociclo» → plantilla Porteros.",
     "En «Blocajes» marca nivel 3 en pretemporada y nivel 2 en competición.",
     "En «Juego con los pies» marca ✖ una semana de cada dos.",
     "Exporta a Excel para el cuaderno del portero."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-new]",
    "texto": "Crea un macrociclo desde una plantilla."
   },
   {
    "sel": "[data-brush]",
    "texto": "Elige el pincel de fase o de marca y toca las semanas."
   }
  ],
  "faq": [
   {
    "q": "Soy entrenador de porteros, ¿qué puedo editar?",
    "a": "Los macrociclos de tu área (porteros) y los morfociclos de tus equipos, además de tus tareas en las sesiones. También lo controla la base de datos.",
    "roles": [
     "porteros",
     "preparador"
    ]
   }
  ]
 },
 {
  "id": "metodologia",
  "titulo": "Metodología del club",
  "ruta": "#/metodologia",
  "rutas": [
   "/metodologia"
  ],
  "editan": [
   "admin",
   "coordinador"
  ],
  "claves": [
   "metodologia",
   "modelo de juego",
   "principios",
   "subprincipios",
   "fases",
   "ataque",
   "defensa",
   "transicion",
   "objetivos por categoria",
   "biblioteca de tareas",
   "tareas del club",
   "proponer tarea",
   "aprobar tarea",
   "plantillas del club",
   "sesion tipo"
  ],
  "que": "La forma de jugar y entrenar del club: modelo de juego (principios y subprincipios por fase y etapa), objetivos por categoría, biblioteca de tareas y plantillas (sesión tipo, morfociclo y macrociclo).",
  "para": "Que todos los equipos trabajen con el mismo idioma. Las sesiones sugieren los objetivos de tu categoría y puedes insertar tareas de la biblioteca.",
  "quien": "La Dirección y la Coordinación la mantienen. Todo el club la consulta; los entrenadores proponen tareas y la Coordinación las aprueba o las rechaza con motivo.",
  "pasos": [
   "Modelo de juego: añade principios por fase (Ataque, Defensa, Transición ofensiva, Transición defensiva, ABP) con texto e imagen.",
   "Objetivos: por categoría, técnicos, tácticos, condicionales y psicológicos.",
   "Tareas: las oficiales y las propuestas; «Aprobar» o «Rechazar» con motivo.",
   "Plantillas: sesión tipo, morfociclo y macrociclo por etapa; los equipos nuevos las reciben."
  ],
  "ejemplos": [
   {
    "titulo": "Principio «Salida de balón desde portero» para fútbol base",
    "pasos": [
     "Modelo de juego → Ataque → «+ Principio», etapa Fútbol base.",
     "Texto: «El portero juega corto con los centrales abiertos; el pivote baja a recibir entre ellos».",
     "Sube la imagen de la pizarra.",
     "En la biblioteca, aprueba la tarea «Rondo 4+2 de salida» que propuso el entrenador del Infantil A."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "¿Cómo propongo una tarea a la biblioteca del club?",
    "a": "En una sesión, en el bloque de la tarea, «Guardar en la biblioteca». Llega como propuesta y la Coordinación la aprueba.",
    "roles": [
     "entrenador",
     "ayudante",
     "preparador",
     "porteros"
    ]
   },
   {
    "q": "¿Cómo aprueba la Coordinación una tarea?",
    "a": "Metodología → Tareas → Propuestas: «Aprobar» o «Rechazar» indicando el motivo.",
    "roles": [
     "coordinador",
     "admin"
    ]
   },
   {
    "q": "¿Para qué sirven los objetivos por categoría?",
    "a": "Al crear una sesión de un Infantil, la app muestra los objetivos del club para Infantil como guía.",
    "roles": []
   }
  ]
 },
 {
  "id": "morfociclo",
  "titulo": "Morfociclo (semana tipo)",
  "ruta": "#/morfociclo",
  "rutas": [
   "/morfociclo"
  ],
  "editan": [
   "admin",
   "entrenador",
   "ayudante",
   "preparador",
   "porteros"
  ],
  "claves": [
   "morfociclo",
   "semana tipo",
   "dia de partido",
   "md",
   "p+1",
   "p-1",
   "md-1",
   "tension",
   "resistencia",
   "velocidad",
   "recuperacion",
   "intensidad",
   "dos partidos",
   "semana estandar"
  ],
  "que": "La semana tipo de lunes a domingo (hoja MORFOCICLO): filas de principios, táctica, temática, intensidad, espacio, volumen, intervalos, recuperación y estrategia, por día. Días coloreados por intensidad.",
  "para": "Decidir qué toca cada día según el partido. Al crear una sesión, la app muestra como guía la columna de ese día del morfociclo predeterminado.",
  "quien": "Todo el cuerpo técnico del equipo.",
  "pasos": [
   "«+ Nuevo»: «Semana estándar», «Semana con dos partidos», en blanco o duplicando otro.",
   "Elige el día de partido y, si quieres, «Ver como días respecto al partido» (P+1, P−4… P−1, Partido).",
   "Rellena las celdas; se guardan solas. Añade o reordena filas.",
   "Marca uno como predeterminado (★): es el que guía las sesiones."
  ],
  "ejemplos": [
   {
    "titulo": "Infantil con partido el sábado",
    "pasos": [
     "Día de partido: sábado. Activa la vista respecto al partido.",
     "Martes (P−4): espacio reducido, intensidad alta, volumen medio.",
     "Jueves (P−2): espacios amplios, velocidad y ABP.",
     "Viernes (P−1): activación corta y estrategia.",
     "Al crear la sesión del martes verás la guía «P−4» con esos valores."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-new]",
    "texto": "Crea un morfociclo nuevo."
   },
   {
    "sel": "[data-md]",
    "texto": "Elige el día de partido."
   },
   {
    "sel": "[data-rel]",
    "texto": "Muestra los días respecto al partido (P−1, P+1…)."
   }
  ],
  "faq": [
   {
    "q": "¿Qué hago una semana con dos partidos?",
    "a": "Crea un morfociclo «Semana con dos partidos» y úsalo esa semana; deja el estándar como predeterminado.",
    "roles": []
   },
   {
    "q": "¿Para qué sirve el morfociclo predeterminado?",
    "a": "Es el que la app usa como guía al crear sesiones: muestra lo que toca ese día.",
    "roles": []
   }
  ]
 },
 {
  "id": "pagina-inicial",
  "titulo": "Página inicial (botones y tarjetas)",
  "ruta": "#/config?tab=inicio",
  "rutas": [
   "/config?tab=inicio"
  ],
  "editan": [
   "admin"
  ],
  "claves": [
   "ordenar botones",
   "ocultar modulo",
   "renombrar boton",
   "tarjetas de inicio",
   "personalizar inicio",
   "quitar boton"
  ],
  "que": "Configuración → Página inicial: el orden, el nombre y la visibilidad de los botones de «Mi equipo» y qué tarjetas resumen salen.",
  "para": "Dejar a mano lo que más usáis y ocultar lo que no (por ejemplo, Macrociclo en las escuelas de fútbol base).",
  "quien": "La Dirección. Afecta a todos los equipos del club.",
  "pasos": [
   "Arrastra cada fila (o usa ↑ ↓) para ordenar.",
   "Quita la casilla para ocultar un botón; escribe otro nombre para renombrarlo («Sesiones» → «Entrenos»).",
   "En «Tarjetas» elige cuáles salen y en qué orden."
  ],
  "ejemplos": [
   {
    "titulo": "Escuela de fútbol 7 sin preparador físico",
    "pasos": [
     "Oculta Macrociclo y Morfociclo.",
     "Renombra Sesiones a «Entrenos».",
     "Pon primero las tarjetas «Próximo partido» y «Asistencia»."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "¿Cómo oculto un módulo que no uso?",
    "a": "Configuración → Página inicial: quita la casilla del botón. También desaparece de la navegación si se ocultan todos los de ese grupo.",
    "roles": [
     "admin",
     "alumno"
    ]
   }
  ]
 },
 {
  "id": "panel-club",
  "titulo": "Panel del club",
  "ruta": "#/club",
  "rutas": [
   "/club"
  ],
  "editan": [
   "admin",
   "coordinador"
  ],
  "claves": [
   "panel",
   "club",
   "direccion",
   "coordinacion",
   "todos los equipos",
   "alertas",
   "resumen del club",
   "supervisar",
   "vista general"
  ],
  "que": "La vista de la Dirección y la Coordinación: una tarjeta por equipo con sesiones de la semana, asistencia, próximo partido, último resultado, informes pendientes, jugadores y comentarios abiertos, más las alertas del club.",
  "para": "Supervisar todos los equipos sin entrar uno a uno y detectar problemas: un equipo sin entrenador, sin sesiones esta semana, con el informe del partido atrasado o con asistencia baja.",
  "quien": "La Dirección (todos los equipos) y la Coordinación (sus equipos). Los entrenadores entran directamente en «Mi equipo».",
  "pasos": [
   "Filtra por categoría, modalidad o «Solo con alertas».",
   "Toca «Entrar al equipo» para ver su trabajo; arriba sale la franja «Viendo Alevín A · Volver al club».",
   "«Configurar alertas» cambia qué avisos salen (por ejemplo, asistencia por debajo del 70 %).",
   "«Excel» o «Imprimir / PDF» para llevar el panel a la reunión de coordinación."
  ],
  "ejemplos": [
   {
    "titulo": "Reunión de coordinación del lunes",
    "pasos": [
     "Activa «Solo con alertas»: aparecen el Cadete A (informe del partido sin hacer a los 3 días) y el Benjamín B (sin sesiones esta semana).",
     "Entra en el Cadete A, abre su último partido y deja un comentario en el postpartido: «Falta el informe, ¿lo cerramos hoy?».",
     "Vuelve al club y descarga el panel en PDF para la reunión."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-filter=\"alertas\"]",
    "texto": "Marca esta casilla para ver solo los equipos con algún aviso."
   },
   {
    "sel": "[data-enter]",
    "texto": "«Entrar al equipo» abre el trabajo de ese equipo (en solo ver si eres Coordinación)."
   },
   {
    "sel": "[data-excel]",
    "texto": "Descarga el panel a Excel; al lado tienes Imprimir / PDF."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo cambio las alertas del panel?",
    "a": "Configuración → Club → «Alertas del panel»: activa o desactiva cada aviso y ajusta los días u horas. Pon 0 para desactivar las que llevan número.",
    "roles": [
     "admin"
    ]
   },
   {
    "q": "¿Puede la Coordinación editar las sesiones de un equipo?",
    "a": "No. La Coordinación lo ve todo, comenta en cada apartado e invita al cuerpo técnico de sus equipos, pero el trabajo diario lo edita el cuerpo técnico.",
    "roles": [
     "coordinador",
     "admin"
    ]
   }
  ]
 },
 {
  "id": "partidos",
  "titulo": "Partidos (lista y calendario de liga)",
  "ruta": "#/partidos",
  "rutas": [
   "/partidos"
  ],
  "editan": [
   "admin",
   "entrenador",
   "ayudante"
  ],
  "claves": [
   "partidos",
   "jornada",
   "rival",
   "local",
   "visitante",
   "calendario de liga",
   "pegar calendario",
   "nuevo partido",
   "resultado",
   "estado del partido",
   "importar partido"
  ],
  "que": "La lista de partidos de la temporada con jornada, fecha, local y visitante, resultado y estado (pendiente, convocado, jugado, con informe). Desde cada partido se abren el prepartido, el acta y el postpartido.",
  "para": "Tener la liga cargada y llegar a cada partido con un toque.",
  "quien": "Crean partidos la Dirección, el entrenador principal y el 2.º entrenador / delegado; el resto los ve.",
  "pasos": [
   "«+ Nuevo partido» para uno suelto, o «Pegar calendario» para toda la liga.",
   "En «Pegar calendario», una línea por partido: jornada;fecha;rival;casa o fuera;hora. Revisa la vista previa.",
   "Filtra por estado; cada fila abre Prepartido, Partido (acta) y Postpartido."
  ],
  "ejemplos": [
   {
    "titulo": "Cargar la primera vuelta de la liga",
    "pasos": [
     "Copia del calendario de la federación las líneas, por ejemplo «1;12/09/2026;CD Rival;casa;11:00».",
     "Partidos → «Pegar calendario» → pega las 13 jornadas.",
     "Revisa la vista previa y «Añadir partidos». El equipo propio se pone solo como local o visitante."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-new]",
    "texto": "Crea un partido suelto."
   },
   {
    "sel": "[data-import1]",
    "texto": "Importa un partido que te compartieron desde otro club."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo meto todo el calendario de la liga de golpe?",
    "a": "Partidos → «Pegar calendario»: una línea por partido con «jornada;fecha;rival;casa;hora». Revisa la vista previa y añádelos.",
    "roles": [
     "entrenador",
     "ayudante",
     "admin",
     "alumno"
    ]
   },
   {
    "q": "¿Qué significan los estados del partido?",
    "a": "Pendiente: sin convocatoria. Convocado: con convocatoria. Jugado: con resultado. Con informe: el postpartido está marcado como terminado.",
    "roles": []
   }
  ]
 },
 {
  "id": "periodizacion",
  "titulo": "Periodización de la temporada",
  "ruta": "#/periodizacion",
  "rutas": [
   "/periodizacion"
  ],
  "editan": [
   "admin",
   "entrenador"
  ],
  "claves": [
   "periodizacion",
   "periorizacion",
   "temporada por semanas",
   "pretemporada",
   "periodo competitivo",
   "transicion",
   "vacaciones",
   "navidad",
   "semana santa",
   "macrociclo",
   "mesociclo",
   "microciclo",
   "numerar microciclos",
   "contenidos",
   "ir a hoy",
   "pintar semanas"
  ],
  "que": "El calendario de la temporada por semanas (hoja PERIORIZACIÓN): meses y días calculados solos, periodos (Preparatorio, Competitivo, Transición), macrociclos, mesociclos, microciclos numerados, contenidos y puntos de sesiones y partidos.",
  "para": "Ver la temporada entera, saber en qué microciclo estás y marcar qué contenidos trabajas cada semana. Sesiones e Inicio toman de aquí el periodo y el microciclo.",
  "quien": "Editan la Dirección y el entrenador principal. El resto del cuerpo técnico, la Coordinación y el profesor la ven.",
  "pasos": [
   "«Crear periodización»: llega hecha con pretemporada, temporada, vacaciones de Navidad y Semana Santa, dos macrociclos, cuatro mesociclos y microciclos numerados.",
   "Elige un pincel (periodo, macrociclo o mesociclo) y toca o arrastra sobre las semanas para pintarlas.",
   "Microciclos: número de inicio y opción de no contar las semanas de vacaciones.",
   "Contenidos: «+ Contenido» con nombre y área; márcalo en cada semana con ✖ o nivel 1–3.",
   "«Ir a hoy» lleva a la semana actual. En el móvil se ve por meses."
  ],
  "ejemplos": [
   {
    "titulo": "Pretemporada de 5 semanas para un Cadete",
    "pasos": [
     "«Crear periodización».",
     "Pincel «Preparatorio»: pinta las 5 primeras semanas de agosto y septiembre.",
     "«+ Contenido» «Resistencia aeróbica» (área condicional): nivel 3 en las semanas 1–2, nivel 2 en la 3–4.",
     "«+ Contenido» «Salida de balón» (táctica): ✖ desde la semana 3.",
     "Comprueba que el microciclo 1 empieza en la primera semana de competición."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-create]",
    "texto": "Si aún no hay periodización, este botón la crea ya hecha."
   },
   {
    "sel": "[data-brush]",
    "texto": "Elige un pincel y toca o arrastra sobre las semanas para pintarlas."
   },
   {
    "sel": "[data-cadd]",
    "texto": "Añade un contenido y márcalo por semanas."
   },
   {
    "sel": "[data-today]",
    "texto": "Salta a la semana actual."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo marco las vacaciones de Navidad?",
    "a": "Ya vienen marcadas al crearla. Para cambiarlas, en la leyenda usa el periodo de vacaciones como pincel y píntalo sobre las semanas. Activa la opción de no contar esas semanas como microciclo.",
    "roles": [
     "entrenador",
     "admin",
     "alumno"
    ]
   },
   {
    "q": "¿Cómo cambio el color o el nombre de un periodo?",
    "a": "En la leyenda de la periodización, cambia el nombre y el color; «+ Periodo» añade otro.",
    "roles": []
   },
   {
    "q": "¿Cómo sé en qué microciclo estamos?",
    "a": "La semana actual sale resaltada; pulsa «Ir a hoy». La tarjeta «Microciclo actual» de Mi equipo también lo indica.",
    "roles": []
   }
  ]
 },
 {
  "id": "personas",
  "titulo": "Personas, roles e invitaciones",
  "ruta": "#/config?tab=personas",
  "rutas": [
   "/config?tab=personas",
   "/invitacion/:token"
  ],
  "editan": [
   "admin",
   "coordinador"
  ],
  "claves": [
   "que puede hacer cada rol",
   "que hace cada rol",
   "funciones de cada rol",
   "invitar",
   "invitacion",
   "enlace",
   "cuerpo tecnico",
   "roles",
   "rol",
   "permisos",
   "asignar equipo",
   "quitar persona",
   "segundo entrenador",
   "delegado",
   "preparador fisico",
   "entrenador de porteros",
   "coordinador",
   "whatsapp",
   "pasar administracion"
  ],
  "que": "Configuración → Personas: quién está en el club, con qué rol y en qué equipos, y las invitaciones pendientes.",
  "para": "Invitar al cuerpo técnico con un enlace, cambiar roles, asignar equipos, quitar personas y pasar la administración del club.",
  "quien": "La Dirección con todo el club. La Coordinación invita al cuerpo técnico de sus equipos.",
  "pasos": [
   "Configuración → Personas → «Invitar a alguien» (o «+ Invitar a este equipo» en la tarjeta del equipo).",
   "Elige el rol (Coordinación, Entrenador principal, 2.º entrenador / delegado, Preparador físico, Entrenador de porteros), los equipos y, si quieres, la especialidad.",
   "Copia el enlace y envíalo por WhatsApp o email. Caduca si no se usa.",
   "Cuando la persona lo abre y entra con su cuenta, aparece en la lista con su rol."
  ],
  "ejemplos": [
   {
    "titulo": "Dar de alta al preparador físico de dos equipos",
    "pasos": [
     "«Invitar a alguien» → rol «Preparador físico», equipos Cadete A e Infantil A, especialidad «Readaptador».",
     "«Copiar enlace» y pégalo en su WhatsApp.",
     "Al entrar, podrá editar en esos equipos solo la parte condicional: su objetivo y sus tareas en las sesiones, y macrociclos y morfociclos."
    ]
   }
  ],
  "extra": [
   {
    "titulo": "Qué puede hacer cada rol",
    "texto": [
     "Dirección: todo el club, configuración y personas.",
     "Coordinación: ve y comenta sus equipos e invita a su cuerpo técnico; no edita el trabajo diario.",
     "Entrenador principal: todo su equipo (plantilla, sesiones, planificación y partidos).",
     "2.º entrenador / delegado: sesiones, asistencia, planificación y prepartido y acta del partido.",
     "Preparador físico y Entrenador de porteros: su parte en sesiones, macrociclos y morfociclos."
    ]
   }
  ],
  "tour": [
   {
    "sel": "[data-team-card]",
    "texto": "Cada tarjeta es un equipo con su cuerpo técnico; los equipos sin entrenador principal llevan aviso."
   },
   {
    "sel": "[data-copy]",
    "texto": "Copia el enlace de una invitación para enviarlo otra vez."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo invito a mi segundo entrenador?",
    "a": "Configuración → Personas → «+ Invitar a este equipo», rol «2.º entrenador / delegado» y tu equipo. Copia el enlace y envíaselo. Si eres entrenador y no ves Personas, pídeselo a la Dirección o la Coordinación.",
    "roles": [
     "entrenador",
     "admin",
     "alumno",
     "coordinador"
    ]
   },
   {
    "q": "La invitación dice que ya no es válida",
    "a": "Ha caducado o ya se usó. Pide a quien te invitó que cree una nueva desde Configuración → Personas.",
    "roles": []
   },
   {
    "q": "¿Cómo paso la Dirección del club a otra persona?",
    "a": "Configuración → Personas → en esa persona, «Pasar la administración». Tú quedarás con otro rol.",
    "roles": [
     "admin"
    ]
   }
  ]
 },
 {
  "id": "planificacion",
  "titulo": "Planificación (periodización, macrociclo y morfociclo)",
  "ruta": "#/planificacion",
  "rutas": [
   "/planificacion"
  ],
  "editan": [
   "admin",
   "entrenador"
  ],
  "claves": [
   "planificacion",
   "planificar",
   "plan de temporada",
   "ciclos",
   "por donde empiezo a planificar"
  ],
  "que": "La puerta a los tres niveles de planificación: Periodización (la temporada por semanas), Macrociclo (contenidos por semanas de un área, como porteros o condicional) y Morfociclo (la semana tipo).",
  "para": "Planificar de lo general a lo concreto: la temporada, luego los contenidos y por último cada semana y cada sesión.",
  "quien": "Periodización: Dirección y entrenador principal. Macrociclo y morfociclo: también el preparador físico y el entrenador de porteros en lo suyo.",
  "pasos": [
   "Crea la Periodización: ya viene con pretemporada, temporada, vacaciones y ciclos.",
   "Crea el Morfociclo con tu día de partido.",
   "Si tienes preparador o entrenador de porteros, que creen su Macrociclo.",
   "Al crear sesiones, la app toma el periodo, el microciclo y la guía del día de esas planificaciones."
  ],
  "ejemplos": [
   {
    "titulo": "Planificar el microciclo de un Infantil con partido el sábado",
    "pasos": [
     "Periodización: comprueba en qué microciclo estás (por ejemplo, microciclo 12, periodo Competitivo).",
     "Morfociclo: día de partido sábado y «Ver como días respecto al partido»: martes es P−4, miércoles P−3, jueves P−2, viernes P−1.",
     "Martes (P−4): fuerza y espacios reducidos; jueves (P−2): velocidad y ABP; viernes: activación.",
     "En Sesiones crea las del martes y el jueves: la guía del morfociclo aparece en cada una."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "¿Por dónde empiezo a planificar la temporada?",
    "a": "Primero la Periodización (la temporada por semanas), después el Morfociclo (tu semana tipo) y por último las sesiones. El macrociclo es opcional, para áreas como porteros o condicional.",
    "roles": [
     "entrenador",
     "alumno",
     "admin"
    ]
   }
  ]
 },
 {
  "id": "plantilla",
  "titulo": "Plantilla y ficha del jugador",
  "ruta": "#/plantilla",
  "rutas": [
   "/plantilla",
   "/jugador/:id"
  ],
  "editan": [
   "admin",
   "entrenador"
  ],
  "claves": [
   "plantilla",
   "jugadores",
   "anadir jugador",
   "dorsal",
   "posicion",
   "pie",
   "lesionado",
   "ausente",
   "disponible",
   "inactivo",
   "pegar lista",
   "copiar de otro equipo",
   "ficha del jugador",
   "dar de baja"
  ],
  "que": "Los jugadores del equipo: dorsal, nombre, posición, pie, año, estado (disponible, lesionado, ausente) y activo. Cada jugador tiene su ficha con asistencia y estadísticas.",
  "para": "Tener la plantilla al día para la asistencia, las convocatorias, el acta y las estadísticas.",
  "quien": "Editan la Dirección y el entrenador principal; el resto del cuerpo técnico la ve.",
  "pasos": [
   "En la última fila escribe dorsal, nombre y posición y pulsa «+ Añadir». Cada fila se edita en el sitio y se guarda sola.",
   "Toca el estado para cambiarlo: disponible → lesionado → ausente.",
   "«Pegar lista» para traer la plantilla desde el Excel (una línea por jugador: dorsal; nombre; posición).",
   "«Copiar de otro equipo» para traer jugadores de otro equipo o temporada.",
   "«Ficha» abre los datos del jugador: minutos, goles, asistencia y notas."
  ],
  "ejemplos": [
   {
    "titulo": "Pasar la plantilla del Excel en un minuto",
    "pasos": [
     "En tu Excel selecciona las columnas Dorsal, Nombre y Posición de los 18 jugadores y cópialas.",
     "Plantilla → «Pegar lista» → pega.",
     "Revisa la vista previa: los dorsales repetidos salen marcados.",
     "«Añadir jugadores»."
    ]
   },
   {
    "titulo": "Un jugador se lesiona el martes",
    "pasos": [
     "Toca su estado hasta «Lesionado».",
     "En Mi equipo aparece en «Jugadores lesionados» y el prepartido avisa si lo convocas."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-new]",
    "texto": "En esta fila escribes dorsal, nombre y posición del jugador nuevo y pulsas «+ Añadir»."
   },
   {
    "sel": "[data-status]",
    "texto": "Toca el estado para cambiarlo: disponible, lesionado o ausente."
   },
   {
    "sel": "[data-excel]",
    "texto": "Exporta la plantilla a Excel."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo añado jugadores rápido desde mi Excel?",
    "a": "Plantilla → «Pegar lista»: copia del Excel las columnas dorsal, nombre y posición y pégalas. Revisa la vista previa y pulsa «Añadir jugadores».",
    "roles": [
     "entrenador",
     "admin",
     "alumno"
    ]
   },
   {
    "q": "Me dice que el dorsal está repetido",
    "a": "Cada dorsal es único entre los jugadores activos. Cambia uno de los dos o marca como inactivo al que ya no juega.",
    "roles": []
   },
   {
    "q": "¿Qué pasa si quito a un jugador que ya ha jugado partidos?",
    "a": "La app propone marcarlo como inactivo para no perder sus estadísticas. Así deja de salir en convocatorias pero conserva sus datos.",
    "roles": []
   },
   {
    "q": "¿Cómo marco a un jugador como lesionado?",
    "a": "Toca su estado en la plantilla hasta que ponga «Lesionado».",
    "roles": []
   }
  ]
 },
 {
  "id": "postpartido",
  "titulo": "Informe postpartido",
  "ruta": "#/partidos",
  "rutas": [
   "/partidos/:id/postpartido"
  ],
  "editan": [
   "admin",
   "entrenador",
   "ayudante"
  ],
  "claves": [
   "postpartido",
   "informe",
   "informe del partido",
   "evaluacion",
   "valoracion",
   "notas",
   "nota de jugadores",
   "goles en contra",
   "origen de los goles",
   "evaluacion colectiva",
   "captacion",
   "jugadores rivales",
   "scouting",
   "informe terminado"
  ],
  "que": "El informe del partido (hoja POSTPARTIDO): datos del partido, minutos y goles de cada jugador tomados del acta, goles en contra por origen, evaluación colectiva por fases con nota 1–5, evaluación individual por acciones y notas, y captación de jugadores rivales.",
  "para": "Analizar el partido y guardar las notas que luego salen en las estadísticas y en la ficha de cada jugador.",
  "quien": "Dirección, entrenador principal y 2.º entrenador / delegado. La Coordinación y el profesor lo ven y comentan.",
  "pasos": [
   "Abre el partido → Postpartido. Disponibles, convocados, titulares y minutos vienen del prepartido y del acta.",
   "Revisa los goles en contra: se apuntan a los que estaban en el campo; corrígelos si hace falta.",
   "Evaluación colectiva: conservación, progresión, finalización, recuperación, contención y protección, con nota y comentario.",
   "Evaluación individual: notas 1–5 por jugador.",
   "«Marcar informe como terminado»: en Partidos sale «Con informe»."
  ],
  "ejemplos": [
   {
    "titulo": "Informe tras perder 1–2 con dos goles a la contra",
    "pasos": [
     "Goles en contra: origen «transición»; aparecen apuntados a los que estaban en el campo.",
     "Evaluación colectiva: Contención 2/5, «nos pillan con los laterales muy arriba».",
     "Notas individuales: media del equipo 3,1.",
     "Captación: dorsal 10 del rival, mediapunta zurdo, nivel 4.",
     "«Marcar informe como terminado»."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-recalc]",
    "texto": "Vuelve a tomar del acta los datos que corregiste a mano."
   },
   {
    "sel": "[data-done]",
    "texto": "Marca el informe como terminado."
   }
  ],
  "faq": [
   {
    "q": "¿Por qué el panel del club dice que falta el informe?",
    "a": "El postpartido no está marcado como terminado pasados los días de la alerta. Ábrelo y pulsa «Marcar informe como terminado».",
    "roles": [
     "entrenador",
     "admin",
     "coordinador"
    ]
   },
   {
    "q": "¿De dónde salen los minutos del postpartido?",
    "a": "Del prepartido y del acta. Si corriges uno a mano queda marcado; «Quitar las correcciones y recalcular» vuelve a lo calculado.",
    "roles": []
   }
  ]
 },
 {
  "id": "prepartido",
  "titulo": "Prepartido y convocatoria",
  "ruta": "#/partidos",
  "rutas": [
   "/partidos/:id/prepartido"
  ],
  "editan": [
   "admin",
   "entrenador",
   "ayudante"
  ],
  "claves": [
   "prepartido",
   "convocatoria",
   "convocar",
   "convocados",
   "citacion",
   "hora de citacion",
   "titulares",
   "once inicial",
   "sistema",
   "1-4-3-3",
   "1-4-4-2",
   "1-3-3",
   "alineacion",
   "campo",
   "fichas",
   "planteamiento",
   "rival",
   "abp a favor",
   "abp en contra",
   "imprimir convocatoria"
  ],
  "que": "La preparación del partido (hoja PREPARTIDO): jornada, fecha, hora, citación, lugar, rival, convocatoria, titulares, sistema dibujado en un mini-campo, planteamiento de ataque, defensa y rival, y ABP a favor y en contra.",
  "para": "Hacer la convocatoria, decidir el once y dejar escrito el plan. Se imprime para el vestuario o se envía en PDF.",
  "quien": "Dirección, entrenador principal y 2.º entrenador / delegado. El resto lo ve.",
  "pasos": [
   "Abre el partido → Prepartido. Rellena hora de citación y lugar.",
   "«Convocar disponibles» o toca a cada jugador. Avisa si convocas a un lesionado y si pasas del máximo (18 en F11, 14 en F7).",
   "Marca los titulares (11 o 7; avisa si no cuadra).",
   "Elige el sistema y arrastra las fichas en el campo con el ratón o el dedo.",
   "Escribe el planteamiento y las ABP. «Imprimir / Guardar PDF» → «Convocatoria» para el vestuario."
  ],
  "ejemplos": [
   {
    "titulo": "Convocatoria de un Alevín (F7) para el sábado a las 10:00",
    "pasos": [
     "Citación 9:15 en el campo del rival.",
     "«Copiar del partido anterior» y cambia a Hugo (lesionado) por Leo.",
     "Sistema 1-3-3; arrastra a Nico de extremo derecho a mediapunta.",
     "ABP a favor: «Córner corto con Pablo y centro al segundo palo».",
     "«Imprimir / Guardar PDF» → Convocatoria y envíala al grupo de las familias."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-allfree]",
    "texto": "Convoca de una vez a todos los disponibles."
   },
   {
    "sel": "[data-prev]",
    "texto": "Copia la convocatoria del partido anterior."
   },
   {
    "sel": "[data-sys]",
    "texto": "Elige el sistema; luego arrastra las fichas en el campo."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo imprimo o envío la convocatoria a las familias?",
    "a": "En el prepartido, «Imprimir / Guardar PDF» → Convocatoria. Puedes incluir el sistema dibujado. En el móvil, comparte el PDF por WhatsApp.",
    "roles": []
   },
   {
    "q": "Me avisa de que hay convocados no disponibles",
    "a": "Has convocado a alguien marcado como lesionado o ausente en la plantilla. Quítalo o cambia su estado si ya está recuperado.",
    "roles": []
   },
   {
    "q": "¿Cómo cambio la posición de un jugador en el campo?",
    "a": "Arrastra su ficha en el mini-campo con el ratón o el dedo. Si cambias de sistema, las fichas se recolocan.",
    "roles": []
   }
  ]
 },
 {
  "id": "primeros-pasos",
  "titulo": "Primeros pasos",
  "ruta": "#/bienvenida",
  "rutas": [
   "/bienvenida"
  ],
  "editan": [],
  "claves": [
   "empezar",
   "comenzar",
   "crear club",
   "alta",
   "nuevo club",
   "registrarme",
   "por donde empiezo",
   "configurar",
   "primer dia",
   "asistente de alta"
  ],
  "que": "La bienvenida que ves al entrar por primera vez. Ofrece tres caminos: crear tu club, aceptar una invitación o trabajar por tu cuenta (modo formación, para alumnos y profesores).",
  "para": "Dejar la app lista en pocos minutos: club con escudo y colores, temporada con sus fechas, equipos con su categoría y modalidad (F11 o F7) y el cuerpo técnico invitado.",
  "quien": "Cualquier persona con cuenta. Quien crea el club queda como Dirección. Si te ha invitado alguien, no crees un club: abre el enlace de la invitación.",
  "pasos": [
   "Entra con tu cuenta y elige «Crear mi club».",
   "Paso 1: nombre, nombre corto, escudo y colores.",
   "Paso 2: temporada (por ejemplo 2026/27) con fecha de inicio y fin.",
   "Paso 3: equipos. Puedes usar las categorías típicas (Prebenjamín, Benjamín, Alevín, Infantil, Cadete, Juvenil) y elegir F11 o F7.",
   "Paso 4: cuerpo técnico. Cada persona recibe su propio enlace de invitación para enviarlo por WhatsApp o email.",
   "Al terminar entras en el Panel del club."
  ],
  "ejemplos": [
   {
    "titulo": "Montar una escuela con cuatro equipos en diez minutos",
    "pasos": [
     "Crea «CD Las Rozas», nombre corto «CDLR», sube el escudo.",
     "Temporada 2026/27 del 1 de agosto al 30 de junio.",
     "Añade Benjamín A (F7), Alevín A (F7), Infantil A (F11) y Cadete A (F11).",
     "En el paso 4 pon a Marta como entrenadora principal del Alevín A y copia su enlace al grupo de WhatsApp de entrenadores.",
     "Cuando Marta abra el enlace entrará directamente en «Mi equipo» del Alevín A."
    ]
   },
   {
    "titulo": "Alumno de un curso de entrenador",
    "pasos": [
     "En la bienvenida elige «Por mi cuenta (modo formación)».",
     "Crea tu club personal con un solo equipo (el que entrenas en prácticas).",
     "Después ve al menú ☰ → «Unirme a una clase» y escribe el código de 6 caracteres que te dio tu profesor."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "¿Por dónde empiezo si soy entrenador y no hay club?",
    "a": "Crea tu club desde la bienvenida con tu equipo; serás la Dirección y podrás invitar a tu 2.º entrenador. Si tu club ya usa la app, pide a la Dirección un enlace de invitación en vez de crear otro club.",
    "roles": [
     "entrenador",
     "alumno"
    ]
   },
   {
    "q": "Me han invitado pero me pide crear un club",
    "a": "Abre el enlace de invitación que te enviaron (empieza por la dirección de la app y termina en #/invitacion/…). Al aceptarlo entras en tu equipo sin crear nada.",
    "roles": []
   },
   {
    "q": "¿Puedo tener varios clubes?",
    "a": "Sí. Desde el menú ☰ → «Crear otro club», y para cambiar de uno a otro, en el mismo menú, «Mis clubes».",
    "roles": []
   }
  ]
 },
 {
  "id": "problemas",
  "titulo": "Problemas frecuentes",
  "ruta": "#/perfil",
  "rutas": [],
  "editan": [],
  "claves": [
   "problema",
   "error",
   "no funciona",
   "no me deja",
   "pantalla en blanco",
   "no llega el correo",
   "spam",
   "safari antiguo",
   "iphone antiguo",
   "ios",
   "permisos",
   "no puedo editar",
   "candado",
   "solo ver",
   "no veo mi equipo",
   "version nueva",
   "actualizar",
   "lento"
  ],
  "que": "Las dudas y fallos más habituales y cómo resolverlos.",
  "para": "Salir del paso sin esperar a nadie.",
  "quien": "Todo el mundo.",
  "pasos": [
   "Busca tu caso en las preguntas de abajo.",
   "Si no se resuelve, recarga la página y vuelve a probar.",
   "Si sigue, cuéntaselo a la Dirección del club con una captura."
  ],
  "ejemplos": [
   {
    "titulo": "Un entrenador nuevo no puede editar las sesiones",
    "pasos": [
     "Mira su rol en Configuración → Personas: es «Preparador físico».",
     "Ese rol solo edita su parte. Si debe editarlo todo, la Dirección le cambia el rol a «Entrenador principal» o «2.º entrenador»."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "No me llega el correo",
    "a": "Mira en Spam y Promociones y espera unos minutos. El correo lo envía Supabase con un límite por hora; si no llega nunca, quien administra la app debe configurar un correo propio (SMTP). Si ya tienes contraseña, entra con ella.",
    "roles": []
   },
   {
    "q": "En el iPhone o iPad sale que el navegador es demasiado antiguo",
    "a": "La app necesita iOS 16.4 o posterior. En Ajustes → General → Actualización de software actualiza el sistema; si no se puede, úsala en un ordenador o en otro dispositivo.",
    "roles": []
   },
   {
    "q": "No puedo editar: sale un candado o «Solo ver»",
    "a": "Tu rol no permite editar eso en este equipo. Debajo del título se explica quién puede. Pide a la Dirección que revise tu rol o tus equipos en Configuración → Personas.",
    "roles": []
   },
   {
    "q": "No veo mi equipo o un módulo",
    "a": "Puede que no tengas el equipo asignado o que la Dirección haya ocultado ese módulo. Revisa el selector de equipo de arriba y pregunta a la Dirección.",
    "roles": []
   },
   {
    "q": "La página se queda en blanco o algo no carga",
    "a": "Recarga la página. Si aparece «Hay una versión nueva», pulsa «Actualizar». Sin conexión, la página se abrirá sola al volver.",
    "roles": []
   }
  ]
 },
 {
  "id": "profesor",
  "titulo": "Panel del profesor",
  "ruta": "#/profesor",
  "rutas": [
   "/profesor"
  ],
  "editan": [
   "profesor"
  ],
  "claves": [
   "profesor",
   "panel del profesor",
   "clase",
   "clases",
   "crear clase",
   "codigo de clase",
   "alumnos",
   "corregir",
   "correccion",
   "abrir club del alumno",
   "seguimiento",
   "evaluar alumnos",
   "exportar resumen"
  ],
  "que": "El panel para quien da clase: tus clases con su código de 6 caracteres, los alumnos de cada una con su club, equipos, sesiones, partidos, informes terminados, tus comentarios abiertos y la última actividad.",
  "para": "Seguir el trabajo de los alumnos, entrar en su club en solo lectura y corregirles con comentarios en cada apartado.",
  "quien": "Las personas marcadas como «Soy profesor» en Mi perfil. El profesor nunca puede cambiar nada del alumno, solo comentar.",
  "pasos": [
   "Mi perfil → activa «Soy profesor».",
   "Panel del profesor → «+ Nueva clase» y dale nombre («Nivel 1 · Grupo mañana»).",
   "«Copiar» el código y dáselo a los alumnos; si se filtra, «Cambiar código».",
   "Ordena la tabla tocando una columna o busca por nombre.",
   "«Abrir club» entra en el club del alumno en solo lectura, con el aviso «Estás viendo el club de…»."
  ],
  "ejemplos": [
   {
    "titulo": "Cómo corrige el profesor a un alumno",
    "pasos": [
     "En la clase, ordena por «Última actividad» y abre el club de Lucía.",
     "Ve a su sesión del jueves: en el título «Tarea 1» pulsa el botón de comentario y escribe «El espacio es grande para 4×4: prueba 20×15 m».",
     "En el Prepartido comenta el apartado «Sistema»: «Justifica por qué 1-3-3 contra este rival».",
     "«Volver al panel del profesor»: la columna de comentarios abiertos de Lucía marca 2.",
     "Lucía los ve en su inicio, responde y los marca como resueltos."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-new]",
    "texto": "Crea una clase nueva."
   },
   {
    "sel": "[data-copy]",
    "texto": "Copia el código de la clase para dárselo a los alumnos."
   },
   {
    "sel": "[data-open]",
    "texto": "Entra en el club del alumno en solo lectura para corregir."
   },
   {
    "sel": "[data-xlsx]",
    "texto": "Exporta el resumen de la clase a Excel."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo creo una clase y doy el código a mis alumnos?",
    "a": "Panel del profesor → «+ Nueva clase». Copia el código de 6 caracteres y compártelo; cada alumno lo escribe en menú ☰ → «Unirme a una clase».",
    "roles": [
     "profesor"
    ]
   },
   {
    "q": "¿Cómo corrijo el trabajo de un alumno?",
    "a": "En su fila, «Abrir club». Entras en solo lectura; en cada apartado tienes el botón de comentario para dejar la corrección. El alumno la ve marcada y la resuelve.",
    "roles": [
     "profesor"
    ]
   },
   {
    "q": "¿Puedo cambiar algo del club del alumno?",
    "a": "No. Solo ves y comentas; también lo impide la base de datos.",
    "roles": [
     "profesor"
    ]
   },
   {
    "q": "¿Cómo exporto las notas o el seguimiento de la clase?",
    "a": "En la clase, «Exportar resumen de la clase» descarga un Excel con cada alumno y su actividad.",
    "roles": [
     "profesor"
    ]
   }
  ]
 },
 {
  "id": "sesiones",
  "titulo": "Sesiones de entrenamiento",
  "ruta": "#/sesiones",
  "rutas": [
   "/sesiones",
   "/sesiones/:id"
  ],
  "editan": [
   "admin",
   "entrenador",
   "ayudante",
   "preparador",
   "porteros"
  ],
  "claves": [
   "sesion",
   "entrenamiento",
   "nueva sesion",
   "crear sesion",
   "crear entrenamiento",
   "preparar el entreno",
   "tareas",
   "calentamiento",
   "vuelta a la calma",
   "asistencia",
   "pasar lista",
   "material",
   "objetivos",
   "duracion",
   "series",
   "recuperacion",
   "biblioteca",
   "duplicar sesion",
   "imagen de la tarea",
   "rondo",
   "ficha de sesion"
  ],
  "que": "La ficha de cada entrenamiento (hoja SESIÓN del Excel): datos, cuerpo técnico, objetivos, material, asistencia y las tareas (calentamiento, tareas principales y vuelta a la calma) con su estructura, desarrollo, variantes, roles e imagen.",
  "para": "Preparar el entreno, pasar lista y guardar lo que se hizo. El tiempo de las tareas se calcula solo (series × duración + recuperaciones) y avisa si pasas de la duración prevista.",
  "quien": "Todo el cuerpo técnico del equipo. El preparador físico y el entrenador de porteros editan solo su objetivo, su rol y sus tareas. La Coordinación y el profesor la ven y comentan.",
  "pasos": [
   "Sesiones → «+ Nueva sesión»: el número, el periodo y el microciclo se ponen solos.",
   "Rellena objetivos (salen sugerencias del morfociclo y de la metodología del club) y material.",
   "«+ Tarea» o «Insertar desde la biblioteca». En cada tarea pon series, duración y recuperación, desarrollo e imagen.",
   "Asistencia: «Todos disponibles» y toca a los que faltan (D disponible, L lesionado, A ausente).",
   "«Duplicar» en la lista para reutilizar una sesión otra semana."
  ],
  "ejemplos": [
   {
    "titulo": "Sesión de martes (MD-4) de un Infantil",
    "pasos": [
     "«+ Nueva sesión» para el martes; la guía del morfociclo propone «Tensión: espacios reducidos, intensidad alta».",
     "Calentamiento: rondo 5×2, 1 serie de 10'.",
     "Tarea 1: «Juego de posición 6+3 contra 4», 4 series de 4' con 1' de recuperación, espacio 30×25 m.",
     "Tarea 2: «Finalización 3×2 + portero», 3 series de 5'.",
     "Vuelta a la calma 8'. El total marca 60 de 75 minutos previstos.",
     "Pasa lista con «Todos disponibles» y toca a Leo como ausente."
    ]
   }
  ],
  "extra": [],
  "tour": [
   {
    "sel": "[data-new]",
    "texto": "Crea una sesión nueva: número, periodo y microciclo se ponen solos."
   },
   {
    "sel": "[data-import1]",
    "texto": "Importa una sesión que te hayan compartido desde otro club (archivo JSON)."
   },
   {
    "sel": "[data-dup]",
    "texto": "Duplica una sesión para reutilizarla."
   }
  ],
  "faq": [
   {
    "q": "¿Cómo pongo una tarea de la biblioteca del club en mi sesión?",
    "a": "En la sesión, «Insertar desde la biblioteca» y elige la tarea. Se copia y la puedes adaptar.",
    "roles": []
   },
   {
    "q": "¿Cómo paso lista?",
    "a": "En la sesión, apartado Asistencia: «Todos disponibles» y toca a los que faltan para marcarlos como lesionado o ausente. También puedes marcar en qué tareas participó cada uno.",
    "roles": [
     "entrenador",
     "ayudante",
     "admin",
     "alumno"
    ]
   },
   {
    "q": "Sale un aviso de que supera la duración",
    "a": "La suma de las tareas (series × duración + recuperaciones) pasa de la duración prevista de la sesión. Ajusta series o tiempos, o cambia la duración.",
    "roles": []
   },
   {
    "q": "¿Cómo añado una imagen o dibujo a una tarea?",
    "a": "En la tarea, «Imagen»: sube una foto o captura de tu pizarra táctica (se reduce sola).",
    "roles": []
   },
   {
    "q": "Soy preparador físico y no puedo cambiar una tarea",
    "a": "Puedes editar tu objetivo, tu rol y las tareas que creaste tú; las del entrenador principal solo las ves. Esto también lo impide la base de datos.",
    "roles": [
     "preparador",
     "porteros"
    ]
   }
  ]
 },
 {
  "id": "sin-conexion",
  "titulo": "Guardado automático y sin conexión",
  "ruta": "#/inicio",
  "rutas": [],
  "editan": [],
  "claves": [
   "guardar",
   "guardado",
   "no se guarda",
   "sin conexion",
   "offline",
   "internet",
   "wifi",
   "cobertura",
   "conflicto",
   "otra persona cambio",
   "sobrescribir",
   "version nueva",
   "actualizar"
  ],
  "que": "La app guarda sola cada cambio (lo indica «Guardando… / Guardado» arriba). Sin conexión, lo guarda en el dispositivo y lo envía al volver.",
  "para": "No perder nada en el campo sin cobertura ni tener que pulsar «Guardar».",
  "quien": "Todo el mundo.",
  "pasos": [
   "Escribe con normalidad; arriba verás «Guardado».",
   "Si sale «Sin conexión: se guardará al volver», sigue trabajando.",
   "Al volver la conexión se envía solo. Si otra persona cambió lo mismo entretanto, la app pregunta si sobrescribir con lo tuyo o quedarte con su versión.",
   "Si aparece «Hay una versión nueva», pulsa «Actualizar»."
  ],
  "ejemplos": [
   {
    "titulo": "Acta en un campo sin cobertura",
    "pasos": [
     "Apuntas los goles y los cambios: arriba pone «Sin conexión».",
     "Al llegar a casa con wifi, abre la app: los eventos se envían solos.",
     "No cierres la sesión antes de que se envíen; si lo intentas, la app avisa."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "¿Tengo que pulsar guardar?",
    "a": "No. Todo se guarda solo; mira el indicador «Guardado» de la cabecera.",
    "roles": []
   },
   {
    "q": "¿Qué pasa si no hay internet en el campo?",
    "a": "Lo que hagas se guarda en el móvil y se envía al volver la conexión. Las páginas que no hayas abierto antes no se pueden descargar sin conexión: se abrirán solas al volver.",
    "roles": []
   },
   {
    "q": "Dice que otra persona cambió lo mismo",
    "a": "Dos personas editaron el mismo dato. Elige «Sobrescribir con lo mío» o «Descartar lo mío» para quedarte con su versión.",
    "roles": []
   }
  ]
 },
 {
  "id": "temporadas",
  "titulo": "Temporadas y equipos",
  "ruta": "#/config?tab=temporadas",
  "rutas": [
   "/config?tab=temporadas"
  ],
  "editan": [
   "admin"
  ],
  "claves": [
   "nueva temporada",
   "cambiar de temporada",
   "temporada siguiente",
   "archivar",
   "copiar plantilla",
   "pasar jugadores",
   "fin de temporada",
   "crear equipo"
  ],
  "que": "Configuración → Temporadas y equipos: las temporadas del club, cuál es la actual y sus equipos.",
  "para": "Empezar la temporada nueva a partir de la anterior (equipos, plantillas y morfociclos), archivar lo viejo y crear o editar equipos.",
  "quien": "La Dirección.",
  "pasos": [
   "«Nueva temporada»: nombre (2027/28) y fechas.",
   "Marca qué copiar de la anterior: equipos, plantillas y morfociclos.",
   "Márcala como temporada actual cuando empiece.",
   "Archiva la anterior si ya no la vais a tocar (se sigue pudiendo consultar)."
  ],
  "ejemplos": [
   {
    "titulo": "Pasar de 2026/27 a 2027/28 en junio",
    "pasos": [
     "Nueva temporada 2027/28 del 1/8/2027 al 30/6/2028, copiando equipos y plantillas.",
     "Renombra Alevín A a Infantil A y cambia la modalidad a F11.",
     "En Plantilla de cada equipo, quita a los que suben de categoría (o márcalos como inactivos)."
    ]
   }
  ],
  "extra": [],
  "tour": [],
  "faq": [
   {
    "q": "¿Cómo empiezo la temporada siguiente sin perder la anterior?",
    "a": "Configuración → Temporadas y equipos → «Nueva temporada» copiando lo que quieras. La anterior se queda intacta y se puede consultar en el selector de temporada de arriba.",
    "roles": [
     "admin",
     "alumno"
    ]
   }
  ]
 }
];

export const SINONIMOS = {
 "sesion": [
  "entreno",
  "entrenamiento",
  "entrenos",
  "entrenamientos",
  "practica",
  "tarea",
  "tareas",
  "ejercicio",
  "ejercicios"
 ],
 "plantilla": [
  "jugadores",
  "jugador",
  "chavales",
  "ninos",
  "futbolistas",
  "equipo",
  "dorsal",
  "dorsales",
  "ficha"
 ],
 "convocatoria": [
  "convocar",
  "convocados",
  "citacion",
  "citar",
  "lista"
 ],
 "prepartido": [
  "alineacion",
  "once",
  "titulares",
  "sistema",
  "formacion",
  "dibujo",
  "planteamiento",
  "pizarra"
 ],
 "acta": [
  "gol",
  "goles",
  "tarjeta",
  "amarilla",
  "roja",
  "cambio",
  "cambios",
  "sustitucion",
  "marcador",
  "cronometro",
  "banquillo",
  "en directo"
 ],
 "postpartido": [
  "informe",
  "valoracion",
  "evaluacion",
  "nota",
  "notas",
  "analisis"
 ],
 "estadisticas": [
  "datos",
  "numeros",
  "goleadores",
  "goleador",
  "minutos",
  "cifras",
  "rendimiento",
  "graficos"
 ],
 "periodizacion": [
  "temporada",
  "planificacion",
  "mesociclo",
  "macrociclos",
  "ciclos",
  "pretemporada",
  "vacaciones",
  "navidad"
 ],
 "microciclo": [
  "semana",
  "semanal"
 ],
 "morfociclo": [
  "semana tipo",
  "dia de partido",
  "md"
 ],
 "macrociclo": [
  "porteros",
  "condicional",
  "contenidos por semanas"
 ],
 "calendario": [
  "agenda",
  "horario",
  "horarios",
  "reserva",
  "reservas",
  "campo",
  "cuando"
 ],
 "instalaciones": [
  "campo",
  "campos",
  "vestuario",
  "vestuarios",
  "sala",
  "mitad",
  "cuartos"
 ],
 "excel": [
  "hoja",
  "hojas",
  "xlsx",
  "csv",
  "plantilla excel",
  "exportar",
  "importar"
 ],
 "copia": [
  "backup",
  "respaldo",
  "restaurar",
  "seguridad",
  "json",
  "compartir"
 ],
 "imprimir": [
  "pdf",
  "papel",
  "impresora",
  "imprimible",
  "descargar pdf"
 ],
 "contrasena": [
  "clave",
  "password",
  "contraseña",
  "olvidado",
  "olvide"
 ],
 "correo": [
  "email",
  "mail",
  "emails",
  "confirmacion",
  "verificacion",
  "enlace"
 ],
 "profesor": [
  "profe",
  "docente",
  "tutor",
  "corregir",
  "correccion",
  "clase",
  "curso"
 ],
 "alumno": [
  "estudiante",
  "alumnos",
  "estudiantes",
  "alumna"
 ],
 "clase": [
  "codigo",
  "grupo"
 ],
 "personas": [
  "invitar",
  "invitacion",
  "invitaciones",
  "staff",
  "cuerpo tecnico",
  "entrenadores",
  "roles",
  "rol"
 ],
 "permisos": [
  "permiso",
  "editar",
  "no puedo",
  "bloqueado",
  "candado",
  "solo ver"
 ],
 "conexion": [
  "offline",
  "internet",
  "wifi",
  "datos moviles",
  "sin red",
  "cobertura"
 ],
 "safari": [
  "iphone",
  "ipad",
  "ios",
  "apple",
  "pantalla en blanco",
  "navegador antiguo"
 ],
 "abp": [
  "balon parado",
  "corner",
  "corners",
  "saque de esquina",
  "falta directa",
  "estrategia"
 ],
 "lesionado": [
  "lesion",
  "lesionados",
  "baja",
  "bajas",
  "enfermo",
  "ausente"
 ],
 "asistencia": [
  "faltas",
  "falta de asistencia",
  "presentes",
  "ausencias",
  "lista de asistencia"
 ],
 "escudo": [
  "logo",
  "colores",
  "imagen del club",
  "identidad",
  "tema",
  "oscuro",
  "claro",
  "iconos"
 ],
 "comentarios": [
  "comentario",
  "comentar",
  "correcciones",
  "observaciones",
  "feedback",
  "mensajes"
 ],
 "metodologia": [
  "modelo de juego",
  "principios",
  "subprincipios",
  "objetivos",
  "biblioteca"
 ],
 "club": [
  "direccion",
  "director",
  "coordinacion",
  "coordinador",
  "panel"
 ]
};
