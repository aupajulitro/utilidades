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
4. **Botones y acordeones por `onclick`** · HECHA (v717). Las cabeceras llevan `data-acc` y `data-tog`, y los botones `bcv`, `bren`, `bark` y `dbn` (`bark` es la clase común de los controles que abren el Arca). Los `onclick` siguen igual.
4b. **Ganchos residuales: `closeM()` y `:has([style*])`** · HECHA (v718). Los botones con `onclick="closeM()"` llevan la clase `mcl` (también los que lo ponen solo a veces: `confirm.js`, `demolish.js`, `guide.js`, `tutorial.js`), y el observador de `#md` de `index.html` le pone `is-open`. El CSS ya no tiene selectores `[onclick` ni `:has([style*])`.
5. **Colores, barras e imágenes sueltas** (en dos tandas)
   - 5a · HECHA (v719). Archivo de artefactos (`afc`, `afp`), barras (`bar6`, `bar22`), marcos con color propio (`cbd`), políticas y gobernadores (`plc`, `gvh`) y fichas al máximo (`chmx`). Estilos calculados comparados antes y después, sin diferencias; falta verlo en el juego.
   - 5b · PENDIENTE. Los 10 selectores `[style…]` que quedan (26 usos), todos por color, migrando a la vez el JS que lo emite y el CSS:
     - `[style*="26344f"]` (botón Cancelar; reutiliza `mcl` de la fase 4b donde coincidan), `[style*="1d2b49"]`, `[style*="1a2336"]`, ámbar `e8a86a`, rojo `background:#ff8a8a` y `background:none`.
     - La regla de `[data-state="off"]` con `!important`: se quita el estilo en línea que obliga a forzarla y después el `!important`; si alguno sigue siendo necesario, lleva comentario con el motivo.
     - Los colores fijos de marco que siguen en línea junto a `cbd` (`#e8a86a`, `#ff8a8a`, `#5be3b0`). Los que salen de `MKC`, `LVP.ai.c` o `PIK` se quedan.
     - Pedir: nada si se puede leer el repo de GitHub; si no, la salida de `Select-String -Path js\*.js -Pattern 'style=|26344f|1d2b49|1a2336'` y después esos archivos, `index.html` y `style.css`.
     - Al cerrar: actualizar «Aspecto Acero» (ARCHITECTURE, la nota de botones reconocidos por color) y «Elegir una cantidad» (CONVENTIONS, color de Cancelar).
     - Salida: `grep -n "\[style" css/style.css` no devuelve nada, o cada resto queda anotado aquí con su motivo.
     - Probar: la pantalla de cada archivo tocado y los botones apagados, también con incursión.
6. **`:not(#_)`, `!important`, `.card.card` y sombreadas** · PENDIENTE. Solo tras las fases 1 a 5 (4b incluida). Quitar especificidad cambia quién gana en la cascada, así que va por tandas, cada una con su comprobación visual:
   - 6a: bloque `#md`. 6b: bloque `#app`. Aquí se retiran las unas 121 reglas con `:not(#_)` que no dependen de `style` ni `onclick` (158 − 37), con sus `!important` y `.card.card` sobrantes. Las que no cuelguen de `#md` ni de `#app` van en una tanda aparte al final de 6b.
   - 6c, lo último: clasificar las 13 declaraciones sombreadas candidatas. Respaldo intencionado (p. ej. `vh` antes de `dvh`): se queda, con un comentario corto. Duplicado real: se borra la que pierde.
   - Las cifras son anteriores a v713: recontar al empezar.
   - Pedir: `index.html`, `style.css`.
   - Probar: todas las modales de `#md`, Colonia, colas e incursión.
7. **Estilos en línea que el CSS no detecta** · PENDIENTE. Archivo a archivo, con la misma búsqueda de la fase 5. Probar: la pantalla de cada archivo tocado.

## Historial

- 2027-01-01 · v719 · Fase 5a de «PLAN EN CURSO · Limpieza de la UI»: el Archivo de artefactos, las barras, los marcos con color, las políticas y gobernadores y las fichas al máximo usan clases, sin cambios de aspecto. `ark.js`, `chronicle.js`, `colbar.js`, `evcard.js`, `galaxy.js`, `invasion.js`, `map.js`, `merchant.js`, `poi.js`, `policy.js`, `raidbar.js`, `relics.js`, `staff.js`, `stats.js`, `ui-core.js`, `style.css`, `index.html`. Probar: Archivo (cuadrícula y ficha), El Arca, Imperio → Producciones, Políticas y gobernadores, y las fichas con marco de color.
- 2027-01-01 · v718 · Fase 4b de «PLAN EN CURSO · Limpieza de la UI»: los botones de cerrar y la modal abierta se reconocen por las clases `mcl` e `is-open`, sin cambios de aspecto. `ark.js`, `auth.js`, `chronicle.js`, `confirm.js`, `demolish.js`, `dominion.js`, `friends.js`, `galaxy.js`, `games.js`, `godmode.js`, `guide.js`, `info.js`, `merchant.js`, `migrate.js`, `moon.js`, `objectives.js`, `policy.js`, `probe.js`, `push.js`, `recall.js`, `relics.js`, `rename.js`, `scenarios.js`, `storage.js`, `summary.js`, `tutorial.js`, `ui-core.js`, `style.css`, `index.html`. Probar en móvil y PC: abrir y cerrar cada tipo de modal con su botón y con la ✕, y que lo de detrás no se desplace mientras está abierta.
- 2027-01-01 · sin versión (solo docs) · «PLAN EN CURSO · Limpieza de la UI»: nueva fase 4b, alcance cerrado de las fases 4 a 6 y comprobación visual por tanda. `CHANGELOG.md`.
- 2027-01-01 · v717 · Fase 4 de «PLAN EN CURSO · Limpieza de la UI»: los acordeones y los botones Ver colonia, renombrar, abrir el Arca y desmantelar nivel se reconocen por clases y `data-*` en lugar de `onclick`, sin cambios de aspecto. `ark.js`, `city.js`, `idle.js`, `moon.js`, `techgroups.js`, `ui-core.js`, `ui-views.js`, `style.css`, `index.html`. Probar en móvil y PC: Colonia, ficha de edificio, botón y capa del Arca (también en el tutorial) y los acordeones.
- 2027-01-01 · v716 · Fase 3 de «PLAN EN CURSO · Limpieza de la UI»: las casillas de nivel, cola y 44 px y «Desbloquear» usan clases y `data-state` en lugar de estilos en línea, sin cambios de aspecto. `colbar.js`, `galaxy.js`, `levels.js`, `map.js`, `moon.js`, `poi.js`, `raidbar.js`, `render.js`, `shipq.js`, `style.css`, `techgroups.js`, `ui-views.js`, `index.html`. Probar en móvil y PC: Colonia, Laboratorio, árbol, Astillero con cola, Lugares, mapa, incursión y partida finalizada.
- 2027-01-01 · v715 · Fase 2 de «PLAN EN CURSO · Limpieza de la UI»: las casillas de Rival IA, victoria y cultura al crear partida usan las clases `gsw` e `is-on` en lugar de estilos en línea, sin cambios de aspecto. `games.js`, `style.css`, `index.html`. Probar: Crear partida y marcar y desmarcar las tres, en móvil y PC.
