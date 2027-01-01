# CHANGELOG (1 línea por cambio, lo más nuevo arriba) Historial anterior en CHANGELOG-ARCHIVADO.md (solo en el repo); si hace falta algo de ahí, pídeselo al usuario

## PLAN EN CURSO · Limpieza de la UI

**Objetivo (palabras del usuario):** «audites y limpies la UI de mi juego web (tema único «Acero») y dejes documentadas las convenciones del proyecto para no volver a meter deuda visual»: eliminar CSS defensivo o acoplado (`:not(#_)`, `.card.card`, `[style*=…]`, `[onclick*=…]`, `!important` innecesarios) y reglas duplicadas o sombreadas, y sacar de `js/*.js` los estilos en línea de color, estado, borde, fondo o tamaño fijo. Por fases, sin reescritura total.

**Decisiones tomadas:**
- Reglas de edición: sección de CSS y estilos de CONVENTIONS.md (ya escrita).
- `data-state` = `done`, `ok`, `run`, `queue`, `err`, `off`; marcas `is-on`, `is-max`, `is-ro`, `is-open`, `is-full`, `is-rv`.
- En línea solo quedan valores calculados por instancia (`--p`, `--tn`, `--k`, posiciones, tamaños y zoom en runtime), el color de `semC` y el del rival (`--fc`).
- No se tocan mecánicas, textos, nombres de funciones, IDs de capas, rutas de `img/ui/` ni la geometría del chasis (`--x`/`--y`, `rail-*`, `ft-phone.webp`, `#mpo`, `#cio`, `#tro`).
- Un selector acoplado solo se borra cuando todos los JS que lo alimentan están migrados.
- Cada fase pide los archivos al día, sube `BUILD` y, si cambia cómo se reconoce algo, actualiza ARCHITECTURE («Aspecto Acero») e INDEX.

**Punto de partida** (`style.css` anterior a v713): 891 reglas; `:not(#_)` 308 veces en 158 reglas; `!important` 216 en 98; `[style` 177 en 61; `[onclick` 44 en 21; `.card.card` 8; 13 declaraciones sombreadas candidatas (algunas son respaldos intencionados, como `vh` y `dvh`). `#cio`, `#tro` y `#mpo` no tienen `:not(#_)` ni `[style`. Solo 37 de las 158 reglas con `:not(#_)` usan `style` u `onclick`.

**Comprobación visual (fases 4 a 7, en cada tanda):** `test/smoke.html` no detecta cambios de aspecto. Antes de subir la tanda se capturan las vistas de referencia con la versión publicada, y después se repiten con la nueva, en la misma partida de pruebas y en móvil (menos de 900 px) y PC.
- Incursión (`html.inv`, forzada con el modo dios): cabecera, menú inferior, Colonia y una modal.
- Modales con scroll: una alta (guía y Archivo) arriba del todo y al final, una corta (confirmación) y un evento.
- Colas activas: obra, investigación y nave en curso y en cola, y una misión, en Colonia, Laboratorio, Astillero e Imperio → Colas.
- `prefers-reduced-motion` activado (DevTools → Rendering, o «Reducir movimiento» en el teléfono): mapa, «Ver colonia» y una cola; las animaciones siguen paradas o reducidas como antes.
- Además, las vistas propias de la tanda.
- Vale si solo cambian cifras y cuentas atrás; cualquier otra diferencia se corrige antes de marcar la fase HECHA.

**Fases:**
1. **Menú inferior** · HECHA (v714). `style.css`: las cinco reglas `html.th nav button[onclick*="'b'"]` (y `i`, `p`, `k`, `e`) pasan a `[data-tab="…"]`, que `render.js` ya pone desde v713. Pedir: `style.css`, `index.html`. Probar: los cinco iconos, activos e inactivos, en móvil, tablet y PC, y con incursión.
2. **Crear partida** · HECHA (v715). Las reglas de `closeM()` son las de los botones de cualquier modal: pasan a la fase 6. Casillas Rival IA, victoria y cultura: selectores `[onclick*="glIa()"]`, `glNw()` y `glCb()`. Pedir: `games.js`, `style.css`, `index.html`. Comprobar si las reglas de `closeM()` cercanas son de la misma modal. Probar: crear partida y marcar y desmarcar las tres.
3. **Casillas de nivel, cola y 44 px, y «Desbloquear»** · HECHA (v716). Salen de `casA` y `casSq` con `data-state`; con ellas pasaron a clases la fila de casillas (`.casr`), la línea de tiempo (`.casl`), el hueco de requisitos (`.lvsl`) y «Nivel máximo» (`.lvmx`). Las etiquetas de requisitos (`lvCp`, `LVOK`) siguen en línea (fase 7). Probar: Colonia, Laboratorio, `#tro`, Astillero con cola activa, Lugares, paneles de `#mpo`, viaje del Arca y partida finalizada.
4. **Botones y acordeones por `onclick`** · PENDIENTE. `arkOpen`, `rnOpen`, `dbOpen`, `ciOpen` y `Tog(`. Incluye `html.tu [onclick^="arkOpen"]`: pasa a una clase común en todos los controles que abren el Arca (botón de `arkBtn` y capa de `ciScene`), sin cambiar qué se ve en el tutorial. Los `onclick` no se quitan ni cambian (`readonly.js` los reconoce): solo se añaden clases o `data-*`. Pedir: `ark.js`, `city.js`, `demolish.js`, `godmode.js`, `history.js`, `index.html`, `moon.js`, `places.js`, `style.css`, `techgroups.js`, `ui-core.js`, `ui-views.js` (confirmar antes los emisores con `Select-String -Path js\*.js,index.html -Pattern 'arkOpen|rnOpen|dbOpen|ciOpen|Tog\('`). Probar: Colonia, ficha de edificio en `#cio`, tutorial (botón y capa del Arca) y acordeones de todas las secciones y del modo dios. Ojo: las reglas de `ciOpen` y `rnOpen` fuerzan el aspecto de botón sobre las genéricas; comprobarlo al migrarlas.
4b. **Ganchos residuales: `closeM()` y `:has([style*])`** · PENDIENTE. Cierra lo que la fase 2 dejó aplazado; no espera a la fase 6.
   - `[onclick*="closeM()"]` pasa a una clase (`mcl`) en los botones que hoy casan con el selector, incluidos los de `onclick` compuesto (`closeM();…`), revisando uno a uno. Los que hoy no casan (p. ej. el Cancelar propio `x` de `cfOpen`) no la reciben.
   - `:has(#md[style*="display: flex"])` pasa a `:has(#md.is-open)`. La clase la pone y la quita el observador de `#md` de `index.html` según `display`, sin tocar cada módulo que abre modales (a confirmar al ver `index.html`).
   - Pedir: `index.html`, `style.css` y los archivos que salgan en `Select-String -Path js\*.js,index.html -Pattern 'closeM\('`.
   - Salida: `grep -nE "\[onclick|:has\([^)]*\[style" css/style.css` no devuelve nada; si queda algo, se migra en esta fase.
   - Probar: abrir y cerrar cada tipo de modal, con su botón y con la ✕, y lo que cambia detrás mientras está abierta.
5. **Colores, barras e imágenes sueltas** · PENDIENTE. El resto de `[style…]`, migrando a la vez el JS que lo emite y el CSS. Entran expresamente (nombres a confirmar con `style.css`):
   - `[style*="26344f"]` (botón Cancelar; reutiliza `mcl` de la fase 4b donde coincidan), `[style*="1d2b49"]` y `[style*="1a2336"]`.
   - La regla de `[data-state="off"]` con `!important`: se quita el estilo en línea que obliga a forzarla y después el `!important`; si alguno sigue siendo necesario, lleva comentario con el motivo.
   - Las reglas del Archivo de artefactos que reconocen `aspect-ratio:1;background:#111c31`: pasan a clases en `relics.js`.
   - Pedir: primero la salida de `Select-String -Path js\*.js -Pattern 'style=|26344f|1d2b49|1a2336|111c31'`; después solo esos archivos, `index.html`, `relics.js` y `style.css`.
   - Al cerrar: actualizar «Aspecto Acero» (ARCHITECTURE, la nota de botones reconocidos por color) y «Elegir una cantidad» (CONVENTIONS, color de Cancelar).
   - Salida: `grep -n "\[style" css/style.css` no devuelve nada, o cada resto queda anotado aquí con su motivo.
   - Probar: la pantalla de cada archivo tocado, el Archivo (cuadrícula y ficha) y los botones apagados, también con incursión.
6. **`:not(#_)`, `!important`, `.card.card` y sombreadas** · PENDIENTE. Solo tras las fases 1 a 5 (4b incluida). Quitar especificidad cambia quién gana en la cascada, así que va por tandas, cada una con su comprobación visual:
   - 6a: bloque `#md`. 6b: bloque `#app`. Aquí se retiran las unas 121 reglas con `:not(#_)` que no dependen de `style` ni `onclick` (158 − 37), con sus `!important` y `.card.card` sobrantes. Las que no cuelguen de `#md` ni de `#app` van en una tanda aparte al final de 6b.
   - 6c, lo último: clasificar las 13 declaraciones sombreadas candidatas. Respaldo intencionado (p. ej. `vh` antes de `dvh`): se queda, con un comentario corto. Duplicado real: se borra la que pierde.
   - Las cifras son anteriores a v713: recontar al empezar.
   - Pedir: `index.html`, `style.css`.
   - Probar: todas las modales de `#md`, Colonia, colas e incursión.
7. **Estilos en línea que el CSS no detecta** · PENDIENTE. Archivo a archivo, con la misma búsqueda de la fase 5. Probar: la pantalla de cada archivo tocado.

## Historial

- 2027-01-01 · sin versión (solo docs) · «PLAN EN CURSO · Limpieza de la UI»: nueva fase 4b, alcance cerrado de las fases 4 a 6 y comprobación visual por tanda. `CHANGELOG.md`.
- 2027-01-01 · v716 · Fase 3 de «PLAN EN CURSO · Limpieza de la UI»: las casillas de nivel, cola y 44 px y «Desbloquear» usan clases y `data-state` en lugar de estilos en línea, sin cambios de aspecto. `colbar.js`, `galaxy.js`, `levels.js`, `map.js`, `moon.js`, `poi.js`, `raidbar.js`, `render.js`, `shipq.js`, `style.css`, `techgroups.js`, `ui-views.js`, `index.html`. Probar en móvil y PC: Colonia, Laboratorio, árbol, Astillero con cola, Lugares, mapa, incursión y partida finalizada.
- 2027-01-01 · v715 · Fase 2 de «PLAN EN CURSO · Limpieza de la UI»: las casillas de Rival IA, victoria y cultura al crear partida usan las clases `gsw` e `is-on` en lugar de estilos en línea, sin cambios de aspecto. `games.js`, `style.css`, `index.html`. Probar: Crear partida y marcar y desmarcar las tres, en móvil y PC.
- 2027-01-01 · v714 · Fase 1 de «PLAN EN CURSO · Limpieza de la UI»: los iconos del menú inferior se enganchan por `data-tab`, sin cambios de aspecto. `style.css`, `index.html`. Probar: los cinco iconos, activos e inactivos, en móvil, tablet y PC, y con incursión.
- 2027-01-01 · v713 · El modo dios se abre manteniendo pulsado el botón Colonia del menú inferior, no la pastilla del Hogar. `godmode.js`, `render.js`, `style.css`, `index.html`. Probar en iPhone y PC: toque corto en Colonia, mantener 1,5 s y mantener la pastilla del Hogar (ya no abre nada).
- 2027-01-01 · v712 · Los pilotos de luna, red y Arca de la cabecera pasan junto al planeta, dentro del recuadro de la colonia. `style.css`, `index.html`. Probar en móvil y PC: una colonia con y sin luna, un nombre largo y deslizar entre colonias.
- 2027-01-01 · v711 · Las placas, botones y la pantalla del mapa salen recortados de la composición en lugar de estar dibujados por código. `style.css`, `mp-top.webp`, `mp-foot.webp`, `mp-btn.webp`, `mp-btn-on.webp`, `mp-screen.webp` (nuevos, en `img/ui`), `index.html`. Probar en móvil y PC: los tres botones, la ✕, Centrar y cambiar de colonia abajo.
- 2027-01-01 · v710 · Corrige la colonia actual descentrada en la cabecera, que dejaba el nombre y los iconos fuera del recuadro. `render.js`, `index.html`. Probar en iPhone y PC: cambiar de colonia tocando y deslizando, y esperar unos segundos.
- 2027-01-01 · v709 · La guía describe las placas nuevas del mapa y el botón Rasgos. `guide.js`, `index.html`. Probar: Guía → El mapa y Rasgos de zona.
- 2027-01-01 · v708 · El mapa estrena placas metálicas arriba y abajo y una retícula alrededor de la galaxia; «Rasgos» es un interruptor sin contador y la colonia actual, las misiones y Centrar van abajo. `map.js`, `style.css`, `index.html`. Probar en móvil y PC: los tres botones, la ✕, cambiar de colonia abajo, tocar un planeta, una zona y una nave, y Centrar.
- 2027-01-01 · v707 · El árbol estrena selector de colonia, contador de investigaciones y fondo de pantalla con cantoneras. `tree.js`, `style.css`, `index.html`. Probar: cambiar de colonia, abrir un nodo, un bloque cerrado y arrastrar y hacer zoom.
- 2027-01-01 · v706 · El árbol de tecnologías lleva el marco y los botones de «Ver colonia» y deja a la vista los iconos, los recursos y el menú. `city.js`, `tree.js`, `style.css`, `index.html`. Probar en móvil y PC: los tres bloques, tocar un nodo, investigar, un bloque cerrado, salir con la ✕ y desde el menú, y volver a abrir «Ver colonia».
- 2027-01-01 · v705 · Corrige la v704: la consola del menú queda encima de «Ver colonia» y ya no sale cortada. `style.css`, `index.html`. Probar en el teléfono: borde superior de la consola entero, edificios de abajo y las cinco secciones.
- 2027-01-01 · v704 · En el teléfono, «Ver colonia» llega hasta la consola del menú, que hace de borde inferior. `style.css`, `index.html`. Probar: Colonia y Luna, abrir los edificios de abajo, tocar las cinco secciones y la ✕.
- 2027-01-01 · v703 · El marco de «Ver colonia» se pinta de otra forma en móvil, donde no salía en iPhone (la v702 fue solo una prueba de caché). `style.css`, `index.html`. Probar en iPhone: Colonia y Luna; en PC, que el marco siga igual.
- 2027-01-01 · v701 · «Ver colonia» lleva marco metálico y botones nuevos y deja a la vista los iconos, los recursos y el menú. `city.js`, `style.css`, `ci-frame.webp` (nuevo, en `img/ui`), `index.html`. Probar en móvil y PC: Colonia y Luna, arrastrar la ilustración, abrir un edificio y salir con la ✕ y desde el menú.
- 2026-12-31 · v700 · La guía explica el Gran impacto. `guide.js`, `index.html`. Probar: Guía → La luna, Sucesos, Maravillas y Daños.
- 2026-12-31 · v699 · [regla] Evento nuevo «Gran impacto» (1 % de los sucesos aleatorios, solo colonias sin luna y no ocupadas): daña todos los edificios y forma una luna; la Estación de vigilancia puede evitarlo. También en el modo dios. `data.js`, `events.js`, `evcard.js`, `godmode.js`, `strips.js` (subir junto con la tira `events.webp` regenerada con `imp`), `index.html`. Probar: modo dios → Gran impacto en una colonia sin luna y reparar un edificio.
- 2026-12-31 · v698 · La guía explica que la Fragata y algunas tecnologías se consiguen con cualquier ataque con éxito a rivales. `guide.js`, `index.html`. Probar: Guía → temas de naves y Saqueos.
- 2026-12-31 · v697 · [regla] Blindaje de campaña, Rutas de saqueo y la Fragata cuentan cualquier ataque con éxito a rivales, no solo saqueos (antes «3 por nivel saqueos», «nivel+2 planetas saqueados» y «10 saqueos»; ahora ataques), también para la IA. `ai.js`, `dominion.js`, `engine.js`, `invasion.js`, `poi.js`, `rules.js`, `storage.js`, `index.html`. Probar: cargar una partida real y mirar esos requisitos; someter un puesto o derrotar un pirata y ver que suma.
- 2026-12-31 · v696 · El reborde exterior de las ventanas vuelve a estrecharse en diagonal bajo la cabecera y sobre el pie, en vez de cortarse en recto. `mfr-body.webp` (en `img/ui`), `style.css`, `index.html`. Probar en móvil: una ventana corta (confirmación), una alta con scroll (Archivo) y un evento.
- 2026-12-31 · v695 · Limpieza final de Acero: se quita una clase sin uso en las ventanas de evento y decisión, sin cambios de aspecto. `choices.js`, `evcard.js`, `index.html`. Probar: un evento con recompensa y una decisión ganada y otra fallada.
- 2026-12-31 · v694 · `theme.css` se une a `style.css` y se quita lo que solo servía al Clásico, sin cambios de aspecto. `style.css`, `index.html`, fuera `theme.css`. Probar en móvil y PC: las 5 secciones, menú de la cuenta, modales, mapa, árbol y «Ver colonia».
- 2026-12-31 · v693 · Acero es el único aspecto del juego y desaparece el selector de tema. `friends.js`, `index.html`, fuera `theme.js`. Probar en móvil y PC: un dispositivo que usaba el Clásico, el acceso y «Editar cuenta» (nombre, título y marco).
