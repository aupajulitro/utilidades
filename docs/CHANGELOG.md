# CHANGELOG (1 línea por cambio, lo más nuevo arriba) Historial anterior en CHANGELOG-ARCHIVADO.md (solo en el repo); si hace falta algo de ahí, pídeselo al usuario

## PLAN EN CURSO · Variantes, eventos, luna e imágenes de la vista de colonia

**Objetivo (palabras del usuario):** «¿Variantes de colonia con un bg igual pero cambiando color?». «Rehacer eventos de colonia (Arca con la fase construcción y construida, con imágenes y bien… escudo y tormenta solar, también durante la incursión)». «Rehacer luna con algo tipo lo de colonia». «Imágenes de edificios nuevas con lo puesto en luna y colonia».

**Decidido:** solo cambia lo que se ve; no hay reglas, tiempos ni campos nuevos en `S` o `p`. Cada fase se entrega por separado, con `BUILD` subido y docs al día, y la guía (`js/guide.js`) se actualiza una sola vez, al final del plan, con todo lo hecho en sus fases (incluido el color por planeta de la fase 1).

**Común:** funciones de partida en `city.js` (`SC`, `CIR`, `ciScene`, `ciHtml`, `ciAm`, `ciFx`, `ciSg`, `ciRef`); capas en `img/city/scene/` (lienzo 1344×756). Lo que cambie lo dibujado tiene que entrar en `ciSg` para que la vista se repinte sola.

### Fase 1 · Color por planeta — HECHA (v610)
- Fuera del Hogar, una capa `.cstn` (mezcla `color`, opacidad .3) con el tono del planeta (`plHue`) tiñe fondo, capas y luna del cielo. Sin estado ni imágenes nuevas.
- Para las fases siguientes: lo que se dibuje antes de `.cstn` en `ciScene` sale teñido (p. ej. el Arca); los efectos de `ciFx` quedan fuera.

### Fase 2 · Escudo, tormenta solar e incursión — HECHA (v611)
- Dibujados por código en `ciFx(p)`, encima de la vista y sin toques: cúpula cian (`S.sh`), luz ámbar y estelas en el cielo (`p.st`) y platillos con borde rojo (`ivB(p.id,0)<1`). Se paran con «reducir movimiento». El escudo se fuerza en el modo dios.
- Para la fase 3: el cielo (arriba) lo comparten la tormenta y los platillos; el Arca no debe depender de que quede despejado.

### Fase 3 · Arca en construcción y construida — PENDIENTE (código hecho en v612; faltan las imágenes)
- Hecho: capas `arkwip.webp` y `arkfull.webp` en el hueco [40,108,186,140] de `ciScene`; al tocar abre `arkOpen`; lanzada el Arca no se ve.
- Prompts en `PROMPTS_IMAGES.md` (estilo E). Falta: generar las dos imágenes, recortarlas y ajustar el hueco si hace falta.
- Alcance: el Arca en la vista, solo en el Hogar, con dos imágenes propias: en construcción (desde el primer nivel) y completa (`arkDone`). Va en la meseta del Portal al Arca (arriba a la izquierda), libre en el Hogar porque el Portal solo existe en colonias, sin tapar la luna del cielo.
- Toca: `city.js` (`ciScene`, `ciSg`), `style.css`, `img/city/scene/` (dos capas nuevas), `PROMPTS_IMAGES.md`. Pedir: `city.js`, `style.css`, `ark.js`, `composicion.jpeg`, `bg.webp`, `r.webp`, `img/ark/ark.webp`, `PROMPTS_IMAGES.md`.
- No se toca: costes, requisitos ni ventana del Arca.
- Decidido: al tocarla abre la ventana del Arca; cuando ya ha partido no se ve nada.
- Probar: sin Arca, en construcción, completa y lanzada (modo dios `arcn`).

### Fase 3b · Incursión con imágenes — PENDIENTE
- Alcance: los platillos en SVG de `ciFx` se sustituyen por imágenes (naves con fondo transparente). Escudo, tormenta y borde rojo no cambian.
- Toca: `city.js` (`ciFx`), `style.css` (`.cfiv`), `img/city/scene/` (imágenes nuevas), `PROMPTS_IMAGES.md`. Pedir: `city.js`, `style.css`, `composicion.jpeg`, `PROMPTS_IMAGES.md`.
- No se toca: `invasion.js` ni la penalización.
- Decisiones abiertas: cuántas naves distintas (propuesta: 1, repetida en tres tamaños); si se conserva el rayo.
- Probar: con incursión (modo dios), junto a escudo y tormenta, en móvil.

### Fase 4 · Luna como la colonia — PENDIENTE
- Alcance: la vista Luna pasa de huecos a una ilustración que se forma al construir, con una capa tocable por edificio (`n`, `e`, `b`, `i`, `j` y el Bastión `x`), obra, daño y niveles como en la colonia. Se mantienen la expedición, las señales y el botón ⓘ.
- Toca: `city.js` (`ciHtml`, `ciPos`, `ciTile` y una tabla como `SC`), `style.css`, `img/city/scene/` (fondo y capas de la luna), `PROMPTS_IMAGES.md`. Pedir: `city.js`, `moon.js`, `style.css`, `PROMPTS_IMAGES.md`, `x.webp`, `moonbg.webp` y la ilustración completa de la luna (hay que generarla antes).
- No se toca: reglas lunares, `p.lx`, `p.lp`, luna del cielo de la colonia.
- Decisiones abiertas: si los edificios sin construir dejan hueco tocable; si conviene partir la fase en dos (ilustración y recortes).
- Probar: luna sin edificios, con cada uno, con todos, en obra, dañados, con expedición y con señal.

### Fase 5 · Imágenes de edificios nuevas — PENDIENTE (después de la 4)
- Alcance: las imágenes de las fichas pasan a ser las mismas que se ven en la colonia y en la luna.
- Toca: `img/strips/buildings.webp`, `city.webp` y `wonders.webp`, `img-src/`, `index.html` (`BUILD`). Sin claves nuevas en `STRIP_BLD`.
- Pedir: las capas finales de `img/city/scene/`, las imágenes sueltas de `img-src/buildings`, `city` y `wonders`, y `strips.js`.
- No se toca: capas de la ilustración, `strips.js` (salvo que no cuadren las claves).
- Decisiones abiertas: sacarlas recortando las capas sobre un fondo común (propuesta) o generarlas aparte.
- Probar: Colonia, Colas, «¿Qué está parado?», maravillas, vista Luna y guía.


- 2026-12-27 · v612 · [docs] Prompts de las dos capas del Arca (`arkwip`, `arkfull`) con estilo propio para las capas de la colonia. Toca PROMPTS_IMAGES y CHANGELOG. Sin cambios en el juego.
- 2026-12-27 · v612 · [visible] «Ver colonia»: en el Hogar se verá el Arca en obra o completa, y al tocarla se abre su ventana (fase 3 del plan; faltan las dos imágenes). Toca city.js, style.css, index.html (BUILD 611→612), ARCHITECTURE, CHANGELOG e INDEX. Probar: con las imágenes subidas, sin Arca, en obra, completa (modo dios) y lanzada.
- 2026-12-27 · v611 · [docs] Plan en curso: decisiones de la fase 3 (Arca solo en el Hogar, dos imágenes) y nueva fase 3b (incursión con imágenes). Toca CHANGELOG. Sin cambios en el juego.
- 2026-12-27 · v611 · [visible] «Ver colonia»: nuevo efecto del escudo, vuelve la tormenta solar y se ve la incursión en las colonias afectadas; el modo dios pone y quita el escudo (fase 2 del plan). Toca city.js, style.css, godmode.js, index.html (BUILD 610→611), ARCHITECTURE, CHANGELOG e INDEX. Probar: cada efecto solo y los tres a la vez, en móvil, y con «reducir movimiento».
- 2026-12-27 · v610 · [docs] La guía del plan en curso se actualiza al final, no fase por fase. Toca CHANGELOG. Sin cambios en el juego.
- 2026-12-27 · v610 · [visible] «Ver colonia»: fuera del Hogar, la escena toma el color de la atmósfera del planeta (fase 1 del plan). Toca city.js, style.css, ui-art.js, index.html (BUILD 609→610), ARCHITECTURE, CHANGELOG e INDEX. Probar: varias colonias y el Hogar, con edificios en obra y dañados, también en el móvil.
- 2026-12-27 · v609 · [docs] Plan en curso «Variantes, eventos, luna e imágenes de la vista de colonia» en 5 fases (bloque de arriba); sus dos ideas salen del BACKLOG. Toca CHANGELOG y BACKLOG. Sin cambios en el juego.
- 2026-12-27 · v609 · [regla] [visible] Mundo con historia (antes no existía): cada 24–48 h un pueblo civilizado trae una historia de 2 decisiones, con premio seguro o doble al 60 %. Toca stories.js (nuevo), choices.js, data.js, engine.js, storage.js, index.html (BUILD 608→609), ARCHITECTURE, CHANGELOG, INDEX y STATE. Probar: con un pueblo civilizado, las dos partes, recargar entre ellas y perder el pueblo.
- 2026-12-27 · v608 · [docs] BACKLOG: sustituir las imágenes de edificios, después de rehacer la luna. Toca BACKLOG y CHANGELOG. Sin cambios en el juego.
- 2026-12-27 · v608 · [visible] Guía: cuenta que en «Ver colonia» la luna se ve en el cielo si la colonia la tiene. Toca guide.js, index.html (BUILD 607→608) y CHANGELOG. Probar: la guía, en la página de edificios.
- 2026-12-27 · v607 · [visible] «Ver colonia»: se quita el Bastión del cielo; queda solo la luna. Toca city.js, index.html (BUILD 606→607), ARCHITECTURE, CHANGELOG e INDEX. Probar: colonia con luna y Bastión, y la vista Luna.
- 2026-12-27 · v606 · [visible] «Ver colonia»: la luna del cielo sale solo en colonias con luna, con el Bastión a su lado si está construido; recorte del Bastión limpio. Toca city.js, img/city/scene/bg.webp, moon.webp (nueva) y x.webp, index.html (BUILD 605→606), ARCHITECTURE, CHANGELOG e INDEX. Probar: sin luna, con luna, con Bastión y la vista Luna.
- 2026-12-27 · v605 · [visible] «Ver colonia»: botón «Nv» para ocultar o mostrar los niveles de los edificios, también en la Luna; se recuerda en el dispositivo (je_lv). Toca city.js, style.css, index.html (BUILD 604→605), ARCHITECTURE, CHANGELOG, INDEX y STATE. Probar: ocultar, cambiar a Luna, cerrar y recargar.
- 2026-12-27 · v604 · [visible] «Ver colonia»: las carreteras salen en tres tramos, cada uno con las Murallas y la Universidad, el Museo o el Centro de ocio, y el tramo del Ocio entra ya en la puerta. Toca city.js, img/city/scene/via_mu, via_o y via_u.webp (nuevas; se borra via.webp), index.html (BUILD 603→604), ARCHITECTURE, CHANGELOG e INDEX. Probar: Murallas solas (sin carreteras), con cada uno de los tres edificios y con todos.
- 2026-12-26 · v603 · [visible] «Ver colonia»: se quita por ahora el efecto del Arca; el escudo se queda. Toca city.js, guide.js, style.css, index.html (BUILD 602→603), ARCHITECTURE, BACKLOG, CHANGELOG e INDEX. Probar: la vista con el Arca en obra, completa o de viaje (sin efecto) y con escudo.
- 2026-12-26 · v602 · [visible] Guía: cuenta que desde «Ver colonia» se repara y desmantela tocando el edificio, y deja de mencionar la tormenta solar en esa vista. Toca guide.js, index.html (BUILD 601→602) y CHANGELOG. Probar: la guía, en la página de edificios.
- 2026-12-26 · v601 · [visible] «Ver colonia»: al tocar un edificio, su ficha deja repararlo, cancelar y acelerar la reparación y desmantelarlo, también en la vista Luna (fase 7, última del plan). Toca city.js, demolish.js, info.js, index.html (BUILD 600→601), INDEX, ARCHITECTURE y CHANGELOG. Probar: reparar, acelerar, cancelar y desmantelar desde la vista; con la cola llena y en partida finalizada.
- 2026-12-26 · v600 · [visible] «Ver colonia»: nuevos recortes de Universidad, Museo, Ocio y Laboratorio, sin muralla ni carreteras de más; la escalera baja sale con el Museo (fase 4b del plan). Toca city.js, img/city/scene/l, mu, o, u y via.webp, index.html (BUILD 599→600) y CHANGELOG. Probar: cada edificio solo, con y sin Murallas, en obra, dañado y al tocarlo.
- 2026-12-26 · v599 · [visible] «Ver colonia»: las carreteras salen todas con las Murallas y la muralla tiene el borde y dos torres rematados (fase 4a del plan). Toca city.js, img/city/scene/via.webp y w.webp, index.html (BUILD 598→599), INDEX, ARCHITECTURE y CHANGELOG. Probar: Murallas solas, con Universidad, Museo y Ocio, en obra, dañadas y al tocarlas.
- 2026-12-26 · v598 · [docs] La fase 4 del plan se divide en 4a (Murallas y carreteras) y 4b (Universidad, Museo, Ocio y Laboratorio). Toca CHANGELOG. Sin cambios en el juego.
- 2026-12-26 · v598 · [visible] «Ver colonia»: nuevos recortes de las maravillas: la Forja Estelar y los anillos del Gran Ateneo sin parches de cielo, y el Jardín de los Mundos con la cúpula entera (fase 6 del plan). Toca city.js, img/city/scene/f, q e y.webp, index.html (BUILD 596→598) y CHANGELOG. Probar: cada maravilla sola, con las Murallas, en obra, dañada y al tocarla.
- 2026-12-26 · v597 · [visible] «Ver colonia»: nuevos recortes de Centro de mando, minas, Extractor, Estación de vigilancia, Torretas, Portal y Parque, sin montaña, cielo ni muralla de más (fase 5 del plan). Toca city.js, img/city/scene/c, g, k, m, r, t, v y z.webp, index.html (BUILD 596→597) y CHANGELOG. Probar: cada edificio solo, todos juntos, en obra, dañados y al tocarlos.
- 2026-12-26 · v596 · [visible] «Ver colonia»: nuevos recortes del Puerto comercial (dique derecho y suelo hasta el Hangar, grúa ajustada) y del Hangar (cortado en el límite del edificio); el Puerto deja de verse estrechado (fase 3 del plan). Toca city.js, img/city/scene/h.webp y p.webp, index.html (BUILD 595→596) y CHANGELOG. Probar: la vista con Puerto solo, Hangar solo y los dos; en obra, dañados y al tocarlos.
- 2026-12-26 · v595 · [docs] Fases 1 y 2 del plan marcadas como hechas; BACKLOG, ARCHITECTURE e INDEX al día sin la tormenta en la vista. Sin cambios en el juego.
- 2026-12-26 · v595 · [regla] [visible] Astillero y Fábrica de drones requieren Almacén 1 (antes, no pedían Almacén); en «Ver colonia», el tramo de muelle pasa de la capa del Astillero a la del Almacén. Toca rules.js, city.js, img/city/scene/a.webp y s.webp, index.html (BUILD 594→595), INDEX y CHANGELOG. Probar: colonia sin Almacén (no deja construir ninguno de los dos) y la vista con Almacén solo y con Astillero.
- 2026-12-26 · v594 · [visible] «Ver colonia»: se quita el ambiente de tormenta (fase 1 del plan). Toca city.js y BUILD. Probar: con tormenta solar activa la vista no la anima; escudo y Arca siguen.
- 2026-12-26 · v593 · [docs] Plan en curso «Refinado de la vista de colonia» en 7 fases (bloque de arriba). Toca CHANGELOG. Sin cambios en el juego.
- 2026-12-26 · v593 · [visible] «Ver colonia»: la capa de la carretera trasera se funde con la de la Fábrica de drones y road.webp se borra del repo; en las docs, composition.jpeg pasa a composicion.jpeg. Toca city.js, img/city/scene/d.webp, index.html (BUILD 592→593), INDEX, ARCHITECTURE y CHANGELOG. Probar: abrir la vista con la Fábrica, con y sin Extractor y Almacén.
- 2026-12-26 · v592 · [visible] «Ver colonia»: la carretera trasera del Almacén sale solo con la Fábrica de drones, no con el Astillero. Toca city.js, index.html (BUILD 591→592), ARCHITECTURE y CHANGELOG. Probar: abrir la vista con Almacén y Astillero (sin carretera) y luego con la Fábrica.
- 2026-12-26 · v591 · [visible] «Ver colonia»: se cierra la rendija en la capa del Extractor de gas y se quitan restos del Almacén en la de la Fábrica de drones. Toca img/city/scene/d.webp y g.webp, index.html (BUILD 590→591) y CHANGELOG. Probar: abrir la vista con el extractor y la Fábrica, con y sin Almacén.
- 2026-12-26 · v590 · [visible] «Ver colonia»: la Fábrica de drones trae las carreteras que la rodean, el Extractor de gas recupera la acera de su esquina y se corrigen la posición y el tamaño de las capas de la Fábrica, el Almacén y la carretera. Toca city.js, img/city/scene/d.webp y g.webp, index.html (BUILD 589→590), ARCHITECTURE y CHANGELOG. Probar: abrir la vista con el extractor y la Fábrica, con y sin Almacén, y tocar la Fábrica.
- 2026-12-26 · v589 · [visible] «Ver colonia»: la carretera junto al Almacén pasa a su propia capa, que sale con Fábrica de drones o Astillero. Toca city.js, img/city/scene/a.webp y road.webp (nueva), index.html (BUILD 588→589), INDEX, ARCHITECTURE y CHANGELOG. Probar: abrir la vista con el Almacén solo y luego con la Fábrica o el Astillero.
- 2026-12-26 · v588 · [visible] «Ver colonia»: el extractor de gas ya no arrastra trozos de carretera; esos tramos pasan a las vías que salen con Universidad, Museo u Ocio. Toca img/city/scene/g.webp y via.webp, index.html (BUILD 587→588) y CHANGELOG. Probar: abrir la vista con el extractor solo y luego con Universidad o Museo.
- 2026-12-26 · v587 · [visible] «Ver colonia» es una ilustración que se forma al construir: una capa tocable por edificio, oscurecida en obra y teñida si está dañada; el Bastión pasa a su propio dibujo en la vista Luna. Toca city.js, style.css, index.html (BUILD 586→587), img/city/scene/, INDEX y ARCHITECTURE. Probar: abrir la vista, tocar edificios, construir uno, dañar otro y mirar la Luna.
- 2026-12-26 · v586 · [regla] [visible] Logros reorganizados: Dominio se divide en Imperio y Pueblos (título Benefactor), Edificios pasa a familias, maravillas y Ciudad perfecta, y el Portal al Arca va a Luna y Arca. Toca achievements.js, cosmetics.js, index.html (BUILD 585→586), LOGROS, PROMPTS_IMAGES, INDEX, ARCHITECTURE, STATE y CHANGELOG. Probar: Logros y «Editar cuenta» (equipar Benefactor).
- 2026-12-26 · v585 · [regla] [visible] Logros: 13 nombres nuevos para quitar los «Señor de…» y las parejas que se confundían; claves, puntos y grupos no cambian. Toca achievements.js, index.html (BUILD 584→585), LOGROS, PROMPTS_IMAGES y CHANGELOG. Probar: abrir Logros (Combate, Exploración, Economía, Dominio, Desarrollo, Luna y Arca y Cuenta).
- 2026-12-26 · v584 · [regla] [visible] Títulos: Centinela → Corsario (superior Rey corsario), Visionario → Selenauta, Soberano → Monarca (superior Monarca absoluto) y Señor de los confines → Amo de los confines. Toca cosmetics.js, index.html (BUILD 583→584), LOGROS y CHANGELOG. Probar: «Editar cuenta».
- 2026-12-26 · v583 · [docs] LOGROS.md al día: marco con tres cuartas partes, títulos superiores y forma de cada marco. Toca LOGROS y CHANGELOG. Sin cambios en el juego.
- 2026-12-26 · v583 · [regla] [visible] Cosméticos: el marco de cada tema pasa de pedir todos sus logros a tres cuartas partes, y con todos el título cambia solo a una versión superior. Toca cosmetics.js, friends.js, guide.js, index.html (BUILD 582→583), INDEX, ARCHITECTURE y CHANGELOG. Probar: «Editar cuenta» y Guía → Títulos y marcos.
- 2026-12-26 · v582 · [visible] Marcos con forma propia en cada tema de Logros (esquinas y remate en SVG), en la cuenta, Amigos, Mensajes y «Editar cuenta». Toca cosmetics.js, friends.js, messages.js, style.css, index.html (BUILD 581→582), INDEX, ARCHITECTURE, CONVENTIONS y CHANGELOG. Probar: elegir cada marco y mirar las cinco vistas.
- 2026-12-25 · v581 · [regla] [visible] Con Rival IA, al crear partida se elige si derrotarla da la victoria (sí por defecto, como antes); si no, la IA desaparece, la partida sigue y solo gana el Arca. Logro «Más allá de la guerra» (30 puntos), etiqueta, filtro y guía. Toca achievements.js, ai.js, engine.js, games.js, guide.js, storage.js, index.html (BUILD 580→581) y docs. Probar: crear con «no», derrotar a la IA (modo dios) y seguir jugando; crear con «sí» y ver la victoria.
