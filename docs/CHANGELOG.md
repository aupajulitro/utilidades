# CHANGELOG (1 línea por cambio, lo más nuevo arriba) Historial anterior en CHANGELOG-ARCHIVO.md (solo en el repo); si hace falta algo de ahí, pídeselo al usuario

## PLAN EN CURSO · Segunda galaxia
**Objetivo (palabras del usuario):** al lanzar el Arca (ya completa) se descubre un planeta en otra galaxia, que en el mapa es un círculo más pequeño con solo ese planeta. El Arca hace un viaje solo de ida, de duración el doble de lo que se tarda del Hogar al borde de la galaxia. En el Hogar el botón del Arca se sustituye por uno que lleva al nuevo planeta; en el nuevo planeta se ve el Arca. El planeta no tiene edificios: solo una tarjeta con imagen, un texto final largo y un botón «Un nuevo comienzo» que por ahora no hace nada. La distancia máxima que hoy puede salirse del mapa se corta en el borde del círculo de la galaxia.

**Decisiones tomadas:**
- Solo ida: sin vuelta ni cancelación. El Arca conserva su bonus (`arkBn` no cambia; sin `[regla]`).
- El planeta se descubre al lanzar. Se lanza una sola vez, desde la ventana del Arca, solo en el Hogar y con `arkDone()`.
- Estado propio `S.gx = {t,e}` (salida y llegada en ms; 0 = sin lanzar), fuera de `S.mis` (no se toca recall, Misiones ni cancelación). Valor por defecto en `prep`.
- Planeta con id 5000 (`gxU` en state.js, rango nuevo: 4000-4999 es el puesto de avanzada). `mpPh` y `mpXY` de map.js deben tratar 5000 antes del caso `>=4000`.
- `MPM` y `fgGeo` no cambian: el círculo pequeño va fuera y solo crece `MPH` (encuadre) tras lanzar; al crecer, el fondo de estrellas se regenera (cosmético). Si algo moviera zonas o planetas de partidas existentes, es `[regla]` y se habla antes.
- Código nuevo en `js/galaxy.js` (cabecera de 3 líneas, en `MODS` tras `ark`).
- Imagen en `img/galaxy/` (128×128, tabla de prompts al llegar a la fase 3) y texto final a aprobar.

**Fase 1 · PENDIENTE · Lanzar, estado y llegada.**
- Alcance: `S.gx` y su valor por defecto en `prep`; botón «Lanzar expedición» en `arkOpen` (solo `arkDone()`, Hogar, una vez); duración `gxT()` = 2 × `⌈(MPM+1)·20/(1+LVP.pv·Propulsión)⌉` s, fijada al lanzar (cifra del 2 en `LVP.gx`); `arkBtn` se sustituye tras lanzar por «Ir a la nueva galaxia» (abre el mapa en el id 5000, `mpGo`); `gxRun(now)` desde `advance` avisa al llegar; el viaje sale en Colas (`queueView`) y en `stripL`.
- `[regla]`: ninguna (todo nuevo; `LVP.gx` y `gxT` son añadidos).
- Archivos: `ark.js`, `data.js`, `engine.js`, `index.html` (`MODS`, `BUILD`), `rules.js`, `state.js`, `storage.js`, `ui-core.js`, `ui-views.js` y `js/galaxy.js` (nuevo).
- No se toca: `fog.js`, `recall.js`, `engine.js` salvo la llamada a `gxRun`, `arkBn`, colas, batalla, dominio.
- Decisión abierta: si el botón del Hogar lleva al planeta aunque el Arca aún viaje (se propone que sí).
- Pruebas: partida antigua (sin `S.gx`), Arca incompleta (sin botón), lanzar, recargar a mitad de viaje, llegada con la app cerrada, Colas y `stripL`, colonia que no es el Hogar.

**Fase 2 · PENDIENTE · Mapa.**
- Alcance: segundo círculo pequeño fuera de la galaxia con su planeta (id 5000, `mpPh`/`mpXY`/`mpPos` y `MPH` ampliado solo tras lanzar); línea y nave del Arca en vuelo; panel inferior del planeta; anillos de distancia y línea de alcance recortados con `clipPath` al círculo de la galaxia (solo dibujo); el Arca visible en el planeta al llegar.
- `[regla]`: ninguna.
- Archivos: `galaxy.js`, `map.js`, `index.html` (`BUILD`); pedir `ui-views.js` si hace falta pastilla o ficha.
- No se toca: `fog.js`/`fgGeo`, `MPM`, reglas, `S.mis`.
- Decisiones abiertas: pastilla del mapa para el viaje (por defecto, sin pastilla); posición y radio del círculo pequeño.
- Pruebas: partida antigua sin lanzar (mapa idéntico), tras lanzar (zoom, arrastre, fondo), móvil estrecho, anillos recortados, Arca en vuelo y llegada.

**Fase 3 · PENDIENTE · Tarjeta final.**
- Alcance: tarjeta del planeta (modal sobre `#md`) con imagen de la galaxia, Arca (`arkImg`), texto final largo y botón «Un nuevo comienzo» sin efecto; entrada en la guía si se aprueba.
- `[regla]`: ninguna. Textos e imagen a aprobar.
- Archivos: `galaxy.js`, `index.html`; `guide.js` y `godmode.js` solo con OK.
- Pruebas: tarjeta antes y después de llegar, botón inerte, móvil estrecho.


- 2026-12-12 · v378 · [visible] Libro de crónicas como libro: icono propio en la cabecera (con punto de página nueva) y páginas de piedra o cristal, con fuente de crónica y marco para la imagen, que se pasan deslizando o con flechas; al final, una página apagada con las que faltan. La tarjeta de Eventos solo lo abre. Campo nuevo `S.crn` (páginas sin leer). Toca chronicle.js, icons.js, render.js, style.css, guide.js, index.html (BUILD 377→378; fuente IM Fell English) y CHANGELOG, STATE, INDEX, ARCHITECTURE, BACKLOG. Probar: partida antigua (sin puntos), página nueva en vivo (punto y aviso), deslizar en móvil, cabecera a 360 px, libro vacío.
- 2026-12-12 · v377 · [visible] Libro de crónicas en la guía (tema Imperio) y dos botones del modo dios para probarlo: quitar la última página y regenerarla, y vaciarlo y deducirlo como una partida antigua. Toca guide.js, godmode.js, index.html (BUILD 376→377) y CHANGELOG, INDEX, ARCHITECTURE. Probar: guía → Imperio (bloque nuevo), modo dios con y sin páginas, y que la página regenerada salga con aviso.
- 2026-12-12 · v376 · [visible] Libro de crónicas: tarjeta en Imperio → Eventos que va anotando los hitos del imperio (primera colonia, luna, artefactos, vasallos, incursión, Arca…) y los cuenta como una historia épica que cambia según el orden en que ocurren; las partidas antiguas se rellenan con lo ya cumplido, sin fecha. Textos a aprobar. Toca js/chronicle.js (nuevo), engine.js, history.js, storage.js, index.html (BUILD 375→376) y CHANGELOG, ARCHITECTURE, INDEX, STATE. Probar: partida antigua (hitos sin fecha), partida nueva (libro vacío y nueva página con aviso al cumplir uno), cargar, recorrer las 5 pestañas, móvil estrecho. Plan en el bloque «PLAN EN CURSO · Crónicas».

- 2026-12-12 · v375 · [visible] Modales de evento: bloque «Recibes» / «Pierdes» aparte del texto, con cada material en su color y chips para artefactos, tecnologías, bonus y tiempos (visitas, refugiados, hallazgos, tormenta, meteorito, anomalías, ruinas, piratas, lugares de interés y encargos); los informes de combate no cambian. Toca css/style.css, engine.js, errands.js, evcard.js, events.js, poi.js, relics.js, index.html (BUILD 374→375) y CHANGELOG, CONVENTIONS, INDEX, ARCHITECTURE. Probar: forzar cada suceso con el modo dios (visita, refugiados, hallazgo, tecnología, tormenta, meteorito), explorar ruinas y anomalías (con y sin artefacto), piratas, lugares de interés, un encargo con y sin recursos, y móvil estrecho.

- 2026-12-11 · v374 (a confirmar) · [visible] App instalada en iPhone: la barra de estado deja de ser translúcida (`default`) y la ventana ya llega al borde inferior; arriba, el contenido empieza bajo la barra. Hay que borrar la app del inicio y volver a añadirla. Toca index.html (BUILD 373→374) y CHANGELOG. Probar: app reinstalada (menú pegado abajo, cabecera, mapa, colonia, árbol, modales) y modo web (sin cambios).
- 2026-12-11 · v373 (a confirmar) · [visible] Quitado el recuadro de depuración de la app instalada (v370-v372); el hueco inferior en iPhone sigue pendiente: iOS da a la ventana 812 pt de 874. Toca index.html (BUILD 372→373) y CHANGELOG. Probar: la app carga normal, sin recuadro.
- 2026-12-11 · v369 (a confirmar) · [visible] App instalada en iPhone: la zona segura inferior ya no deja tanto hueco bajo el menú (se reserva el 40 % del margen de iOS; en el navegador no cambia). Toca style.css, index.html (BUILD 368→369) y CHANGELOG. Probar: app instalada y modo web (menú, botón ▴, final del scroll, panel del mapa).
- 2026-12-11 · v367 · [visible] Guía al día con la cabecera nueva: mapa, árbol, punto de objetivos, cultura y políticas y gobernadores. Toca guide.js, index.html (BUILD 366→367) y CHANGELOG. Probar: temas Inicio, Colonia, Laboratorio, Explorar, Dominio y Objetivos.
- 2026-12-11 · v366 · [visible] Cabecera: el aviso «¡Recompensa disponible!» pasa a ser un punto en la medalla; mapa y árbol de tecnologías se abren desde la cabecera (apagados sin Astillero / sin Laboratorio en la colonia) y salen de Puerto y Laboratorio. Toca render.js, style.css, ui-views.js, index.html (BUILD 365→366) y CHANGELOG, INDEX, ARCHITECTURE. Probar: punto al tener recompensa y al reclamarla, mapa y árbol desde cada sección, colonia sin Laboratorio, cabecera en móvil estrecho.
- 2026-12-11 · v365 · [visible] Cabecera: la cultura queda solo como icono (punto si puedes lanzar una misión de cultura) y abre su modal; icono nuevo de políticas con todas las colonias, su política y gobernadores; las dos tarjetas salen de Colonia. Toca dominion.js, icons.js, policy.js, render.js, staff.js, ui-views.js, index.html (BUILD 364→365) y CHANGELOG, INDEX, ARCHITECTURE. Probar: punto, modal de cultura, cambiar política (con coste) y gobernadores en una colonia no seleccionada, enfriamientos, móvil estrecho.
- 2026-12-11 · v364 · [visible] Guía nueva: índice de temas, buscador y páginas en bloques cortos con «Saber más»; Luna, Dominio y Mercado tienen tema propio. Toca guide.js, style.css, index.html (BUILD 364) y CHANGELOG, INDEX, ARCHITECTURE. Probar: índice, cada tema, buscar con y sin tildes, botones «Ir a…», móvil estrecho.
- 2026-12-11 · v363 · [visible] Modal del encargo: arreglado el contenido duplicado (un bloque dentro de un párrafo hacía que el navegador sacara el texto fuera del contenedor que se repinta cada segundo). Toca errands.js, index.html (BUILD 362→363) y CHANGELOG. Pruebas pendientes: abrir un encargo y esperar unos segundos (no se duplica), con recursos y con corsarios.
- 2026-12-11 · v362 · [visible] Modal del encargo: lo que pide sale en grande y en el color de cada material (en rojo si no te llega), sin las explicaciones bajo los botones, y Decidir luego y Rechazar van en la misma fila bajo Cumplir. Toca errands.js, evcard.js, style.css, index.html (BUILD 361→362) y CHANGELOG, INDEX. Pruebas pendientes: encargo de recursos con y sin materiales suficientes, de corsarios, móvil estrecho.
