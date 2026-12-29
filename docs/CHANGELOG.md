# CHANGELOG (1 línea por cambio, lo más nuevo arriba) Historial anterior en CHANGELOG-ARCHIVADO.md (solo en el repo); si hace falta algo de ahí, pídeselo al usuario

## PLAN EN CURSO · Dominio por puesto de avanzada

**Objetivo (palabras del usuario):** «lo primero q haga falta en una zona es dominarla con un puesto avanzado (o tomar el del q lo tenga) y entonces ya puedas civilizar, hacer vasallo, re civilizar, robar vasallo u ocupar. Si tienes el puesto se pone verde y está controlada y si la tiene el otro roja. Si no tienes la zona o la tiene otro jugador solo puedes comerciar o saquear. Así defiendes a los vasallos, que no se pueden reforzar, defendiendo el puesto de la zona».

**Decisiones tomadas** (valen igual para ti y para la IA)
- Zona Hogar (la central del jugador, `S.ai.z` la de la IA): no admite puesto. Su dueño actúa en ella sin puesto y el otro puede atacar lo que haya allí sin puesto.
- El Hogar solo se puede atacar si es lo último que le queda a su dueño: sin otras colonias, vasallos ni puestos.
- Fuera de las zonas Hogar, colonizar (también asimilar), civilizar y someter exigen puesto propio en la zona. No hay colonias ni vasallos en zonas sin puesto.
- Perder el puesto no quita nada más: colonias y vasallos siguen siendo tuyos (producción y tributo), pero el otro puede atacarlos.
- Tomar un puesto solo da el puesto y el acceso a la zona: cada colonia o vasallo se gana con su combate o misión, y lo libre se puede colonizar, civilizar o someter.
- Someter todos los puestos rivales deja de dominar la zona.
- Se puede construir un puesto en zonas con puestos rivales, y en zonas con colonias o vasallos del otro que no tengan puesto.
- Cultura: solo la cuestan el puesto y civilizar nativos (a través del Misionero). Someter es gratis.
- Saquear: solo puestos rivales libres (como hoy, no los vasallos ni colonias del otro). Comerciar, igual que hoy.
- Misión en vuelo que al llegar ya no cumple el requisito de puesto: la flota vuelve y se devuelven los costes (recursos, colonizadores, misioneros, cultura).
- Partidas en curso: se regala el puesto (sin guarnición ni módulos) en cada zona no Hogar sin puesto donde haya colonias o vasallos, tuyos o de la IA; si hay de los dos, para quien tenga más y en empate para ti. Los puestos regalados cuentan como zonas dominadas (suben el coste en cultura del siguiente).

**Deducido de lo anterior (corregir si no es así)**
- En la zona Hogar del otro solo se ataca lo suyo: lo libre no se puede colonizar, civilizar ni someter.
- Reconquistar una colonia tuya ocupada también exige tu puesto en la zona (salvo en una zona Hogar).
- La contigüidad para construir y para atacar sigue como hoy. El coste del puesto, su guarnición, sus módulos y las fórmulas de combate no cambian.

### Fase 1 · Tus acciones, puestos, colores, partidas en curso y tutorial — HECHA (v666)
- Además: el primer puesto no cuesta cultura (100 → 0), y la IA ya puede levantar puestos en zonas con puestos rivales (sin eso no podría someter).
- `[regla]` Colonizar, civilizar y someter fuera de tu zona Hogar: sin puesto → exigen puesto propio.
- `[regla]` Puesto en zonas con puestos rivales, o con cosas del otro sin puesto: no → sí.
- `[regla]` Cultura al someter: `cuCo()` (en «La cultura del capital», sus materiales) → 0.
- `[regla]` Zona dominada: todos los rivales sometidos o puesto → solo puesto (más la central).
- Color de zona (mapa y fichas): verde con tu puesto (y tu zona Hogar), rojo con puesto de la IA (y su zona Hogar), sin color el resto.
- Migración: `S.zp` (0 por defecto en `prep`, 1 tras el regalo; `newGame` lo crea a 1). Regalo único según las decisiones, escribiendo `S.av` / `S.ai.av`. Las misiones `sb` en vuelo con `cu` la siguen devolviendo si fallan o se cancelan.
- Funciones: `dmZ`, `dmCand`, `dmOth`, `dmAvWhy`, `dmSbWhy`, `dmGo`, `dmArr`, `dmCivWhy`, `dmDone`, `send`, `done` (colonización), `openRaid(id,1)`, `cbAct`, `rbAct`, `mpSvg`, `mpZone`, `prep`, `newGame`, `tuMap`.
- Tutorial (lecciones que colonizan o someten): el mapa de la lección arranca con el puesto ya puesto en la zona, sin objetivo nuevo.
- Entre fase 1 y fase 2 la IA puede seguir colonizando y conquistando como hoy.
- Archivos: `actions.js`, `ai.js`, `colbar.js`, `data.js`, `dominion.js`, `engine.js`, `index.html`, `map.js`, `raidbar.js`, `raids.js`, `rules.js`, `storage.js`, `tutorial.js`, `CHANGELOG-ARCHIVADO.md`.
- Pruebas: partida real con vasallos y colonias fuera del Hogar (aparecen los puestos una sola vez, también tras recargar); zona con rivales sin puesto (solo explorar, saquear, comerciar); construir el puesto y someter sin cultura; cancelar y fallar misiones; partida nueva; escenarios «La cultura del capital» y «Un solo mundo»; lecciones del tutorial; `test/smoke.html`.

### Fase 2 · Ataques, defensa, Hogar e IA — PENDIENTE
- Ya hecho en la fase 1: puestos de la IA en zonas con rivales, y la IA necesita puesto para someter y civilizar.
- `[regla]` Atacar un puesto: solo sin planetas ni vasallos del dueño en la zona (`avPr`) → siempre (con frontera y, para ti, sondeo como hoy), y antes que lo demás.
- `[regla]` Conquistar colonia o vasallo del otro fuera de las zonas Hogar: con frontera → además, puesto propio en la zona. En zonas Hogar, sin puesto.
- `[regla]` Hogar atacable: sin otras colonias propias → sin otras colonias, vasallos ni puestos.
- IA: primero el puesto y luego colonizar o atacar; puede levantar puestos en zonas con colonias o vasallos tuyos sin puesto (`AIZB`, `aiBz`). `send` y `done` eximen hoy a la IA de la regla de colonizar (`!AIX`): quitarlo.
- Misiones `cq`, `at` y colonizaciones de la IA en vuelo que ya no cumplen: vuelven sin combate.
- Regalo de nuevo (`S.zp` 1 → 2) para lo que la IA haya colonizado entre fases.
- Funciones: `aiCqWhy`, `aiGo`, `aiArr`, `aiHg`, `avPr`, `avTake`, `aiTg`, `aiTz`, `aiAtk`, `aiAtkArr`, `aiLose`, `aiFz`, `aiCd`, `aiBot`, `aiTurn`, `cbAct`, `rbAct`, `zpAct`, `prep`.
- Archivos (a revisar al abrir la fase): `ai.js`, `colbar.js`, `dominion.js`, `index.html`, `map.js`, `raidbar.js`, `raids.js`, `storage.js`.
- Decisión abierta: si las colonias del otro que ocupa un jugador cuentan para proteger su Hogar. Propuesta: sí (no le queda «nada más» de ningún tipo).
- Pruebas: con el modo dios, atacar puesto defendido y luego lo demás; perder tu puesto y conservar lo tuyo; la IA ataca puesto antes que vasallos; zona Hogar de ambos; fin de partida en los dos sentidos.

### Fase 3 · Textos y guía — PENDIENTE
- Motivos de botones, textos del puesto de avanzada y de las fichas, ayudas y guía (preguntar antes por la guía, según CONVENTIONS).
- Revisar logros y crónicas que hablen de dominar zonas y las lecciones del tutorial.
- Archivos (a revisar al abrir la fase): `chronicle.js`, `data.js`, `guide.js`, `index.html`, `info.js`, `map.js`, `tutorial.js`.

**No se toca en ninguna fase:** combate de defensa y sus fórmulas, saqueo de puestos libres, comercio, lugares de interés, incursión alienígena, encargos, tema visual.

## Historial

- 2026-12-29 · v666 · [regla] Dominio por puesto de avanzada (fase 1 del plan): fuera del Hogar, colonizar, civilizar y someter exigen puesto; puesto también en zonas con rivales; someter sin cultura (antes `cuCo()` → 0); primer puesto sin cultura (100 → 0); zona dominada = puesto o central; en partidas en curso se regalan los puestos. `actions.js`, `ai.js`, `colbar.js`, `dominion.js`, `engine.js`, `map.js`, `raids.js`, `storage.js`, `tutorial.js`, `index.html`. Probar: las pruebas de la fase 1.
- 2026-12-29 · v665 · La línea de rebelión y defensas ocupa siempre dos líneas, y la cabecera no cambia de alto al pasar de colonia. `style.css`, `index.html`. Probar en móvil y en ambos temas: colonias con y sin preaviso, y con escudo y tormenta a la vez.
- 2026-12-29 · v664 · Tema «Acero»: los pilotos van pegados a la izquierda de la placa, dos arriba y uno abajo, y el planeta y los indicadores vuelven a su sitio. `theme.css`, `index.html`. Probar en móvil: colonia central y laterales, y pantalla estrecha.
- 2026-12-29 · v663 · Tema «Acero»: el Arca, la luna y la red pasan a ser pilotos en triángulo dentro de la placa de cada colonia, encendidos si los tiene. `render.js`, `theme.css`, `style.css`, `index.html`. Probar en móvil: deslizar colonias con y sin luna y red, pantalla estrecha y el tema Clásico.
- 2026-12-29 · v662 · Las cantidades grandes de «Recibes» y «Pierdes» ya no se salen de su caja, y en Acero el título de los eventos sube a la cabecera. `evcard.js`, `style.css`, `theme.css`, `index.html`. Probar en móvil: refugiados con cifras de millones, un evento normal, un ataque de la IA y una decisión de anomalía.
- 2026-12-29 · v661 · Tema «Acero»: cabecera y menú inferior como el borde metálico de una consola, de lado a lado; recursos en pantallitas azules sobre las colonias, iconos en casquillos y planetas con los indicadores al lado. `theme.css`, `index.html`, `img/ui/metal|rail-top|rail-bot.webp`. Probar en móvil: las 5 secciones con scroll, varias colonias, pantalla estrecha con luna y red, y el tema Clásico.
- 2026-12-29 · v660 · Tema «Acero»: el fondo de las pestañas lleva la misma cuadrícula que las modales. `theme.css`, `index.html`. Probar en móvil: que se vea al desplazar sin estorbar la lectura.
- 2026-12-29 · v659 · Tema «Acero»: las pestañas pasan a estilo de pantalla como Objetivos (paneles, franjas de sección, botones, casillas, filtros y pastillas), sin marcos de metal. `theme.css`, `index.html`. Probar en móvil: las 5 secciones y sus sub-pestañas, menú de la cuenta, mapa, «Ver colonia» y el tema Clásico.
- 2026-12-29 · v658 · Tema «Acero»: en la cabecera los planetas van centrados sobre su nombre y, al deslizar, crecen poco a poco hacia el centro sin recolocarse. `render.js`, `theme.css`, `index.html`, `INDEX.md`. Probar en móvil: deslizar despacio y rápido, tocar una lateral, nombres largos, rebelión alta y una sola colonia.
- 2026-12-29 · v657 · Tema «Acero»: en las modales de evento, Aceptar, Rechazar y el resto de cajas y botones usan la barra de flechas, sin esquinas redondeadas. `theme.css`, `index.html`, `img/ui/ch-ok|ch-red|ch-blue|ch-amb.webp`. Probar en móvil: refugiados, un encargo (con y sin recursos), una decisión de anomalía, un evento con recompensa y un ataque de la IA.
- 2026-12-29 · v656 · Tema «Acero»: la cabecera es un marco fijo tras el que se deslizan las colonias (la que queda en el centro pasa a ser la actual); arreglado el aro del árbol que tapaba las imágenes de edificios fuera del Hogar. `render.js`, `theme.css`, `index.html`, `img/ui/hd-frame|hd-back.webp` (fuera `hd-mid|hd-side.webp`). Probar en móvil: deslizar y tocar colonias, una colonia que no sea el Hogar y el árbol.
- 2026-12-29 · v655 · Tema «Acero»: en la cabecera, los iconos van arriba y las colonias son placas, con la actual en el centro y las demás a los lados. `render.js`, `theme.css`, `index.html`, `img/ui/hd-mid|hd-side.webp`. Probar en móvil: con una y varias colonias, rebelión alta, nombres largos y el tema Clásico.
- 2026-12-29 · v654 · Tema «Acero»: en el Archivo de artefactos, cada familia va en su bloque con franja de título, como en Objetivos. `relics.js`, `theme.css`, `index.html`. Probar: la cuadrícula en el móvil, que entren las tres columnas.
- 2026-12-29 · v653 · Tema «Acero»: en Objetivos, cada sección lleva la franja de título de Políticas y gobernadores. `objectives.js`, `theme.css`, `index.html`. Probar: esa ventana, con una sección completada si la tienes.
- 2026-12-29 · v652 · Tema «Acero»: el marco de la ficha de una reliquia lleva las esquinas encendidas, como los paneles. `theme.css`, `index.html`. Probar: ficha de una pieza conseguida y de otra sin conseguir.
- 2026-12-29 · v651 · Tema «Acero»: en el Archivo se quitan los marcos dorados y la ficha de una pieza sin conseguir sale también tachada. `theme.css`, `index.html`. Probar: cuadrícula y fichas de una pieza conseguida y de otra sin conseguir.
- 2026-12-29 · v650 · Tema «Acero»: en el Archivo, las piezas sin conseguir son huecos tachados con un aspa. `theme.css`, `index.html`. Probar: cuadrícula y ficha de una pieza que no tengas.
- 2026-12-29 · v649 · Tema «Acero»: la cuadrícula de las modales llega hasta los raíles (el marco tenía el interior opaco). `theme.css`, `index.html`, `img/ui/modal-body.webp`. Probar: una modal corta y una con scroll.
- 2026-12-29 · v648 · Tema «Acero»: la cabecera de la guía dice el tema abierto; las crónicas pierden la piedra y el marco de metal y sus flechas y los botones de la guía son de pantalla. `theme.css`, `index.html`. Probar: guía (índice y un tema) y crónicas.
- 2026-12-29 · v647 · Tema «Acero»: el interior de las modales es una pantalla (cuadrícula, paneles con esquinas de luz, botones planos con brillo). `theme.css`, `index.html`; fuera `img/ui/mb-main|mb-gray.webp`. Probar en móvil: Guía, Objetivos, Archivo, Políticas y una confirmación.
- 2026-12-29 · v646 · Tema «Acero»: dentro de las modales ya no hay marcos de metal; las cajas, barras y casillas llevan líneas de luz tenues. `theme.css`, `index.html`. Probar en móvil: una ficha con costes, Políticas y gobernadores, Archivo, crónicas, Arca y Crear partida.
- 2026-12-28 · v645 · La línea de rebelión y defensas vuelve a ser una línea de texto; en Acero la capacidad de los recursos va en su propia línea y «Ver colonia» y el lápiz recuperan el marco de botón. `render.js`, `theme.css`, `style.css`, `index.html`. Probar en móvil y en ambos temas: Colonia con cifras largas.
- 2026-12-28 · v644 · Tema «Acero»: todos los botones de cerrar de las modales son grises. `theme.css`, `index.html`. Probar: Objetivos, crónicas, guía, una ficha ⓘ y el aviso «Mientras no estabas».
- 2026-12-28 · v643 · Archivo de artefactos: sin la frase de arriba y la tercera columna ya no queda pisada por el marco. `relics.js`, `index.html`. Probar en móvil y en ambos temas: la cuadrícula y una ficha.
- 2026-12-28 · v642 · Tema «Acero»: se quita el hueco que quedaba bajo la cabecera de las modales (Políticas y gobernadores). `theme.css`, `index.html`. Probar: esa modal y alguna más.
- 2026-12-28 · v641 · Arreglados en Acero el título de Objetivos, crónicas y guía, que no subía a la cabecera, y el scroll de Objetivos al reclamar; Políticas y gobernadores pierde la frase de arriba. `index.html`, `theme.css`, `policy.js`. Probar: esas modales y reclamar un objetivo estando abajo.
- 2026-12-28 · v640 · Tema «Acero»: modales con el marco de tu captura (cabecera fija con título y ✕ roja), paneles de línea fina y botones biselados. `theme.css`, `style.css`, `index.html`, `img/ui/modal-head|modal-body|modal-x|mb-main|mb-gray.webp` (fuera `modal.svg` y `title.svg`). Probar en móvil: Objetivos, Archivo, una confirmación, un saqueo, un evento, refugiados y el tema Clásico.
- 2026-12-28 · v639 · Tema «Acero»: el título y la ✕ forman la franja superior del marco de las modales y el contenido deja de ir pegado al borde. `theme.css`, `index.html`, `img/ui/modal.svg` y `title.svg` (sustituyen a los `.webp`). Probar en móvil: Objetivos, Archivo, crónicas y una con scroll.
- 2026-12-28 · v638 · Tema «Acero»: modales con marco atornillado y el título y la ✕ en su barra, menú inferior con hexágonos e iconos, aviso emergente en franja azul y estado de la colonia en placas (roja con rebelión alta). `theme.css`, `style.css`, `render.js`, `index.html`, `img/ui/modal|title|hex|hex-on|alert|info.webp`. Probar en móvil: varias modales (una larga con scroll, crónicas, guía, un evento), las 5 secciones, un aviso y el tema Clásico.
- 2026-12-28 · v637 · Tema «Acero»: en «Crear partida» las semillas ya no se pintan de color chillón y las tres opciones se marcan igual (marco y fondo ámbar). `theme.css`, `index.html`. Probar: elegir cada semilla y activar Rival IA, victoria y Mercado de cultura.
