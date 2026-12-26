# CHANGELOG (1 línea por cambio, lo más nuevo arriba) Historial anterior en CHANGELOG-ARCHIVADO.md (solo en el repo); si hace falta algo de ahí, pídeselo al usuario

## PLAN EN CURSO · Refinado de la vista de colonia

**Objetivo (palabras del usuario):** «Revisión y refinado de colonia». Que los recortes de «Ver colonia» queden bien, sobre todo al construir, subir de nivel o estar dañado y, «una vez lo visual esté bien», que al clicar un edificio deje desmantelarlo y repararlo.

**Decisiones tomadas (todas las fases):**
- Sin cambios de reglas, estado ni guardado (ninguna fase es `[regla]`).
- El Astillero y la Fábrica de drones exigen Almacén 1, así que en colonias nuevas siempre se ven con él.
- Cada recorte se ajusta a lo estrictamente necesario. Lo que se quita de una capa y debe seguir viéndose pasa a la capa que le toca o a `bg.webp`; con todo construido debe verse como `img/city/scene/composicion.jpeg`.
- Las carreteras que hoy salen con Universidad, Museo u Ocio (`via`) pasan a salir con las Murallas.
- Al recortar, comprobar cada capa sola, con sus vecinas y con todo construido; en obra (oscurecida) y dañada (teñida).
- Riesgo común: lo que en la composición está tapado por otro edificio no tiene píxeles propios; recuperarlo exige retocar la imagen. Avisar antes de inventarlo.

**Archivos comunes a las fases 3-6:** `js/city.js` (`SC`: posición, etiqueta y silueta), `index.html` (BUILD), `img/city/scene/composicion.jpeg`, `bg.webp` y las capas de la fase. No se tocan: reglas, `data.js`, `engine.js`, guardado, vista Luna.

**Fase 1 · Quitar el efecto de tormenta — HECHA (v594)**
- Alcance: «los efectos de eventos naturales en general creo q hay q revisarlos (por ahora quitarlos de hecho y dejarlos en backlog)». Se quita el ambiente de tormenta de la vista; escudo y Arca se quedan. El tinte de edificio dañado y la penalización de producción no cambian.
- Toca: `js/city.js` (`ciAm`, `ciFx`, `ciSg`), `css/style.css` (estilos `.cf*` que queden sin uso), `index.html`, BACKLOG (entrada), INDEX y ARCHITECTURE.
- Pruebas: con tormenta solar activa (modo dios) la vista no anima nada de tormenta; escudo y Arca siguen.

**Fase 2 · Puerto sur: Astillero, Almacén y Fábrica de drones — HECHA (v595)**
- Astillero (`s`): «se corta un trocito en la izquierda en las grúas y otro en la parte de abajo a la izquierda que deja ver el agua».
- Almacén (`a`): «sacrificaría las vallas de la esquina superior izquierda para q se recortara la imagen por el lateral de la nave y por encima de las cajas y por el suelo de esa esquina», para quitar el efecto raro en obra; «también se está cortando parte de la esquina inferior izquierda», donde un edificio sale a medias.
- Fábrica de drones (`d`): quitar la parte de la nave derecha del Almacén que incluye (efecto raro al subir de nivel); ajustar arriba, sobre todo las chimeneas; añadir el trozo de carretera que sustituye a las rocas del mar entre Almacén y Astillero.

**Fase 3 · Puerto comercial y Hangar de transporte — HECHA (v596)**
- Puerto comercial (`p`): recuperar lo perdido en el dique de la derecha; ajustar arriba y la grúa; debe incluir el suelo que llega hasta la parte inferior del Hangar.
- Hangar (`h`): ajustar arriba; abajo, cortar en el límite del edificio y dejar el dique y el cemento de fuera al Puerto comercial. Las cajas pegadas a la pared van con el Hangar.
- Aprendido: recortar directamente de `composicion.jpeg` y comprobar que el tamaño del `.webp` coincide con el de `SC` (el Puerto comercial se estaba dibujando estrechado).

**Fase 4a · Murallas y carreteras — HECHA (v599)**
- `via` sale con las Murallas y sigue como capa aparte (se pinta al fondo, detrás de los edificios). Trae los viaductos de las puertas, la vuelta de Museo a Parque y la escalera.
- Murallas: borde nítido, sin halo ni restos de láser, y dos torres rematadas copiando la parte alta de otra.
- Aprendido: `w.webp` ya tenía muralla pintada detrás de Universidad, la torre de vigilancia y las parabólicas. Donde un edificio tapa una carretera no hay píxeles: el tramo acaba ahí y se completa al construirlo. Lo que tapaban las chimeneas y el humo del Extractor se copió de la propia vía.

**Fase 4b · Universidad, Museo, Ocio y Laboratorio — HECHA (v600)**
- Ocio (`o`): edificio entero con su esquina inferior izquierda y las aceras, sin carreteras.
- Universidad (`u`): arriba sin muralla, sin carreteras. Museo (`mu`): ajustado arriba, con la escalera baja (quitada de `via`). Laboratorio (`l`): arriba sin muralla ni rocas, parabólicas enteras.
- Aprendido: al medir sobre una ampliación, comprobar la escala real con la rejilla (la imagen puede verse reducida). Queda sin capa un tramo de carretera entre Universidad y Ocio, que ya faltaba antes.

**Fase 5 · Recortes sueltos — HECHA (v597), antes que la 4**
- Centro de mando (`z`): ajustar sobre todo arriba, para que quede mejor en obra.
- Minas de metal y cristal (`m`, `c`): lo estrictamente necesario, sin montaña ni terreno de más.
- Extractor de gas (`g`): ajuste ligero sin tocar la parte de abajo (aceras).
- Estación de vigilancia (`v`): quitar la muralla, sobre todo a la izquierda; ajustar arriba y la parabólica.
- Torretas (`t`): ajustar, sobre todo los láseres.
- Portal al Arca (`r`) y Parque (`k`): ajuste ligero, sobre todo arriba.
- Aprendido: `w.webp` ya tiene muralla detrás de la torre de vigilancia; en `t` los láseres se recortan solo por el haz, sin el paisaje de alrededor.

**Fase 6 · Maravillas — HECHA (v598), antes que la 4**
- Forja Estelar (`f`), Jardín de los Mundos (`y`) y Gran Ateneo (`q`): «ajustar recortes».
- Aprendido: `bg.webp` es idéntico a la composición donde no hay edificios, así que el cielo (huecos de la Forja, anillos del Ateneo) se puede recortar por diferencia, translúcido. Los recortes del Ateneo y del Jardín llevan muescas donde los tapan las torres de la muralla.

**Fase 7 · Reparar y desmantelar desde la vista — PENDIENTE**
- Alcance: al tocar un edificio, poder repararlo y desmantelarlo si cumple los requisitos.
- Propuesta: botones en la ficha que ya abre el toque (`infoB`), usando `repair`, `dbOpen` y `dbWhy` tal cual; coste en rojo (`lack`); en colonia ocupada o partida finalizada, bloqueados como hoy.
- Toca: `js/city.js`, `js/info.js` (o archivo propio si crece), `js/readonly.js` si hiciera falta, `index.html`, INDEX, ARCHITECTURE; preguntar por la guía.
- Pedir: `city.js`, `info.js`, `actions.js`, `demolish.js`, `readonly.js`, `ui-views.js`, `index.html`.
- Decisiones abiertas: si incluye cancelar y acelerar la reparación, y si vale también en la vista Luna.
- Pruebas: reparar un edificio dañado y desmantelar uno desde la vista; la ficha y el dibujo se actualizan.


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
