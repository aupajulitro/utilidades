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
   - 5b · HECHA (v720). No queda ningún selector `[style…]`: los botones usan `bsec`, `bcd` (`is-on`), `bac`, `brd`, `bln`, `boff` y `trd`, y los marcos fijos `cba`, `cbr`, `cbg` y `cbch`. El tinte de incursión en bloques y campos que no son botón se conserva con `ivt`. Los `!important` de `html.inv` (incluido el de `[data-state="off"]`) siguen porque sin ellos cambia el aspecto; cada uno lleva su motivo. Estilos calculados comparados antes y después: solo difiere `bln` fuera de una ficha, donde no se usa. Falta verlo en el juego.
6. **Cascada y especificidad** (`:not(#_)`, `!important`, `.card.card`, sombreadas) · EN CURSO. Solo tras las fases 1 a 5 (4b incluida).
   - **Al empezar, recontar** sobre `style.css` sin comentarios y anotar aquí las cifras. Referencia (v719):
     - `:not(#_)`: 302 usos en 156 reglas, todas colgadas de `html…th`. Por selector: 51 con uno, 106 con dos (`:not(#_):not(#_)`) y 13 con tres (`:not(#_):not(#_):not(#_)`).
     - Reparto de esas reglas: 22 solo de `#md`, 18 solo de `#app`, 15 de los dos y 101 de ninguno.
     - `!important`: 198 en 91 reglas. `.card.card`: 8 usos en 6 reglas.
   - **Cómo se sustituye**, por este orden de preferencia:
     1. Quitarlo sin más, si ninguna regla compite por esa propiedad.
     2. Reordenar: la regla que debe ganar va después de la otra, con la misma especificidad.
     3. Bajar la especificidad de la competidora con `:where()`.
     4. Poner una clase o variante real en el elemento (toca JS: `BUILD` e INDEX).
   - Nunca se apilan más `:not(#_)`, clases repetidas, ids ni `!important` nuevos, y no se usa `@layer` (invierte la prioridad de los `!important`).
   - **Por familias**: todas las reglas que compiten por el mismo componente y propiedad van en la misma tanda, y también todas las partes de un selector con comas; quitar peso a una sola cambia quién gana. Antes de cada tanda se listan las competidoras y después se comparan los estilos calculados, como en la 5a, sin incursión y con ella.
   - **`!important`**, uno a uno: si gana a especificidad, se quita aquí; si gana a un estilo en línea, se queda con comentario hasta la fase 7; si hace falta por otra causa, se queda con el motivo.
   - 6a: `#md`, incluidas las reglas `:is(#md,#app)`, que se comprueban en los dos sitios. PARCIAL (v721): quitadas las partes que no cambian ningún estilo calculado; quedan 254 usos en 135 reglas (v722) (de 302 en 156).
     - Quedan en `#md`: dos grupos que compiten entre sí, los botones de pie y de eventos (`.mbt`, `#evc`, `.mcl`, `#plh`) y las pestañas y pastillas (`.tab`, `.mpr`, con `#app`). Quitarlos de uno en uno cambia quién gana: hay que bajar las competidoras con `:where()` o reordenar el grupo entero. En v722 se probó a quitar un nivel por grupo y por regla: las otras 16 reglas del grupo cambian algún estilo.
     - Comprobación usada: el juego cargado sin red con una partida nueva, sus vistas y modales, estilos calculados antes y después a 390 y 1200 px, con y sin incursión. Lo que no aparece en ellas o depende de `:active` no se ha tocado.
   - 6b: las de solo `#app` y, después, las que no cuelgan de `#md` ni de `#app`, en tandas por zona (cabecera, menú inferior, resto), con sus `!important` y `.card.card` sobrantes.
     - Menú inferior HECHO (v723): sus 17 reglas quedan sin `:not(#_)`; quedan 218 usos en 118 reglas. Comprobado con una página de prueba (marcado del menú, seis tamaños, con y sin incursión y estados forzados).
     - Cabecera HECHA (v724): de sus 53 reglas se quitan 95 de 101 niveles de `:not(#_)`; quedan 109 usos en 70 reglas. Comprobado con la cabecera generada por el juego (tres estados, cinco tamaños, con y sin incursión).
     - Resto, primera pasada (v725): quedan 82 usos en 55 reglas. Pendientes las 31 reglas de fuera de `#md` que no aparecían en las vistas generadas (Desbloquear, logros, pastillas, filtros, botones del mapa y del árbol) y las 16 de `#md`.
     - Resto, segunda pasada (v726): quedan 58 usos en 37 reglas. Comprobado con las vistas generadas (pestañas, modales, mapa, árbol, vista de colonia y menú de la cuenta), estados forzados por pares, con y sin incursión, a cinco anchos. Bajar un nivel más en lo que queda cambia algún estilo: hace falta `:where()` en la competidora o reordenar cada familia (`.cas` y `.tgb`; botones `.go` de `#md` y `#evc`, con `.mbt`; pestañas y pastillas; `.hd>.tabs>.tab`; `.gib`, `.mpz`; `.tpl`, `.mpcl`). `.card button.go.bln` no aparece en ninguna vista y no se ha tocado.
     - Casillas, parcial (v727): quedan 54 usos en 34 reglas (`!important` sigue en 198). Comprobado con una página de prueba de `.cas` en todos sus estados y marcas, en `#app`, `#md`, `#tro` y `#mpo`, sin ninguna diferencia. «Desbloquear» y las reglas de cola y cancelar conservan su `:not(#_)`: compiten con las reglas genéricas de botones de ficha y con la de pantalla de `#app`.
     - Casillas en cola y de cancelar (v728): con OK del usuario pasan en `#app` al estilo de pantalla del resto; quedan 52 usos en 32 reglas y `!important` sube a 200 (dos declaraciones en «Desbloquear» en cola, con su motivo).
   - 6c, lo último: clasificar las declaraciones sombreadas. Con selector y contexto idénticos hay 8 candidatas: `height` en `.gmw` y en `.hd::before`; `color` y `text-shadow` en `.mht`; `flex` en `.gmb button`; `--pad` en `html.th`; `padding-bottom` en `html.sc.th #app`; `bottom` en `#tt`. Respaldo intencionado (p. ej. `vh` antes de `dvh`): se queda, con un comentario corto. Duplicado real: se borra la que pierde.
   - Pedir: nada si se puede leer el repo; si no, `index.html`, `style.css`.
   - Probar: todas las modales de `#md`, Colonia, colas, cabecera, menú inferior, incursión y partida finalizada; `#mpo`, `#cio` y `#tro` no deben cambiar.
7. **Estilos en línea residuales** (los que el CSS no detecta) · PENDIENTE. Archivo a archivo, en tandas.
   - Referencia (v719): 768 `style=` en 66 de los 89 `.js`; unos 450 fijan fondo, borde, color, tamaño o letra (cifra por patrón, incluye calculados legítimos); 103 usos de `.style.` en 48 archivos.
   - La fase 5 no los caza: buscar en los `.js` `style=` con `background|border|color|width|height|font-size`, los `style="${…}"` y las constantes con CSS, y las asignaciones `.style.` y `cssText`.
   - Cada resto se migra a clase o `data-*`, o es uno de los permitidos (CONVENTIONS, «Estilos desde JS»). Una excepción nueva se anota allí con su motivo, no solo en este bloque.
   - Al cerrar cada tanda, quitar los `!important` que quedaban solo por esos estilos.
   - Salida: la búsqueda solo devuelve casos permitidos.
   - Probar: la pantalla de cada archivo tocado, en PC, móvil y con incursión.

**Criterio de cierre del plan:**
- Cambios mínimos, sin reescritura; mismas funciones globales y `onclick`, sin tocar estado, guardado, reglas ni la geometría del chasis.
- Cada tanda pasa `test/smoke.html` y la comprobación visual en PC, móvil y `html.inv`.
- ARCHITECTURE, CONVENTIONS e INDEX describen el estado final donde haya cambiado.
- No quedan `[style`, `[onclick`, `:not(#_)` ni `.card.card` en `style.css`, y cada `!important` que quede lleva su motivo; cualquier resto se anota aquí y pide OK antes de borrar el bloque.

**Fuera de este plan:** la estabilidad del JS (guardas, `try/finally`, timers y listeners, `dirty` y persistencia en los 89 `.js`) se sigue aparte (BACKLOG). Si al migrar un archivo aparece un fallo de ese tipo, se anota y no se arregla en la misma tanda.

## Historial

- 2027-01-02 · v728 · En las pestañas del juego, las casillas en cola, de cancelar y del rival pierden el marco metálico y quedan planas como las demás. `style.css`, `index.html`, `ARCHITECTURE.md`, `CHANGELOG.md`. Probar en móvil y PC, sin incursión y con ella: Colonia, Laboratorio, Astillero con cola y Puerto → Lugares y Misiones.
- 2027-01-02 · v727 · Fase 6b (casillas, parcial) de «PLAN EN CURSO · Limpieza de la UI»: se borran dos reglas que no llegaban a verse y `.is-full` deja de usar `:not(#_)`, sin cambios de aspecto. `style.css`, `index.html`, `CHANGELOG.md`. Probar en móvil y PC, sin incursión y con ella: Colonia, Laboratorio y Astillero con cola.
- 2027-01-02 · v726 · Fase 6b (resto, segunda pasada) de «PLAN EN CURSO · Limpieza de la UI»: menos especificidad sobrante en 20 reglas (mapa, árbol, menú de la cuenta, Desbloquear y modales), sin cambios de aspecto. `style.css`, `index.html`, `CHANGELOG.md`. Probar en móvil y PC, sin incursión y con ella: mapa, árbol, menú de la cuenta, «Desbloquear», pestañas y una modal de evento.
- 2027-01-02 · v725 · Fase 6b (resto, primera pasada) de «PLAN EN CURSO · Limpieza de la UI»: menos especificidad sobrante en las reglas de las pestañas del juego, sin cambios de aspecto. `style.css`, `index.html`, `CHANGELOG.md`. Probar: Colonia, Laboratorio, Puerto, Mercado e Imperio, sin incursión y con ella, y una partida finalizada.
- 2027-01-02 · v724 · Fase 6b (cabecera) de «PLAN EN CURSO · Limpieza de la UI»: se quita casi toda la especificidad sobrante de la cabecera, sin cambios de aspecto. `style.css`, `index.html`, `CHANGELOG.md`. Probar: la cabecera en móvil, tablet y PC, con varias colonias, avisos y con incursión.
- 2027-01-02 · v723 · Fase 6b (menú inferior) de «PLAN EN CURSO · Limpieza de la UI»: las reglas del menú dejan de usar `:not(#_)`, sin cambios de aspecto. `style.css`, `index.html`, `CHANGELOG.md`. Probar: el menú en móvil (vertical), tablet y PC, activo, apagado y con incursión.
- 2027-01-02 · v722 · Fase 6a (parcial) de «PLAN EN CURSO · Limpieza de la UI»: se quita especificidad sobrante en dos reglas de los botones de pie, sin cambios de aspecto. `style.css`, `index.html`, `CHANGELOG.md`. Probar: pulsar un botón de pie y mirar una modal con dos, sin incursión y con ella.
- 2027-01-02 · v721 · Fase 6a (parcial) de «PLAN EN CURSO · Limpieza de la UI»: se quita especificidad sobrante en las reglas de `#md`, sin cambios de aspecto. `style.css`, `index.html`, `CHANGELOG.md`. Probar en PC y móvil, sin incursión y con ella: modales, Colonia, Mercado y mapa.
- 2027-01-02 · v720 · Fase 5b de «PLAN EN CURSO · Limpieza de la UI»: los colores de botón y los marcos fijos pasan a clases y `style.css` queda sin selectores `[style…]`, sin cambios de aspecto. Los `.js` de botones y marcos, `style.css`, `index.html` y las docs. Probar en PC y móvil, sin incursión y con ella: modales (Cancelar y acción), Ver colonia, doctrina y gobernador elegidos, «Acelerar» usado, Imperio → Producciones, mapa y partida finalizada.
- 2027-01-01 · sin versión (solo docs) · «PLAN EN CURSO · Limpieza de la UI»: fases 5b, 6 y 7 rehechas con el recuento de v719, las dependencias de incursión y el criterio de cierre; la estabilidad del JS queda en BACKLOG. `BACKLOG.md`, `CHANGELOG.md`.
- 2027-01-01 · v719 · Fase 5a de «PLAN EN CURSO · Limpieza de la UI»: el Archivo de artefactos, las barras, los marcos con color, las políticas y gobernadores y las fichas al máximo usan clases, sin cambios de aspecto. `ark.js`, `chronicle.js`, `colbar.js`, `evcard.js`, `galaxy.js`, `invasion.js`, `map.js`, `merchant.js`, `poi.js`, `policy.js`, `raidbar.js`, `relics.js`, `staff.js`, `stats.js`, `ui-core.js`, `style.css`, `index.html`. Probar: Archivo (cuadrícula y ficha), El Arca, Imperio → Producciones, Políticas y gobernadores, y las fichas con marco de color.
- 2027-01-01 · v718 · Fase 4b de «PLAN EN CURSO · Limpieza de la UI»: los botones de cerrar y la modal abierta se reconocen por las clases `mcl` e `is-open`, sin cambios de aspecto. `ark.js`, `auth.js`, `chronicle.js`, `confirm.js`, `demolish.js`, `dominion.js`, `friends.js`, `galaxy.js`, `games.js`, `godmode.js`, `guide.js`, `info.js`, `merchant.js`, `migrate.js`, `moon.js`, `objectives.js`, `policy.js`, `probe.js`, `push.js`, `recall.js`, `relics.js`, `rename.js`, `scenarios.js`, `storage.js`, `summary.js`, `tutorial.js`, `ui-core.js`, `style.css`, `index.html`. Probar en móvil y PC: abrir y cerrar cada tipo de modal con su botón y con la ✕, y que lo de detrás no se desplace mientras está abierta.
- 2027-01-01 · sin versión (solo docs) · «PLAN EN CURSO · Limpieza de la UI»: nueva fase 4b, alcance cerrado de las fases 4 a 6 y comprobación visual por tanda. `CHANGELOG.md`.
- 2027-01-01 · v717 · Fase 4 de «PLAN EN CURSO · Limpieza de la UI»: los acordeones y los botones Ver colonia, renombrar, abrir el Arca y desmantelar nivel se reconocen por clases y `data-*` en lugar de `onclick`, sin cambios de aspecto. `ark.js`, `city.js`, `idle.js`, `moon.js`, `techgroups.js`, `ui-core.js`, `ui-views.js`, `style.css`, `index.html`. Probar en móvil y PC: Colonia, ficha de edificio, botón y capa del Arca (también en el tutorial) y los acordeones.
- 2027-01-01 · v716 · Fase 3 de «PLAN EN CURSO · Limpieza de la UI»: las casillas de nivel, cola y 44 px y «Desbloquear» usan clases y `data-state` en lugar de estilos en línea, sin cambios de aspecto. `colbar.js`, `galaxy.js`, `levels.js`, `map.js`, `moon.js`, `poi.js`, `raidbar.js`, `render.js`, `shipq.js`, `style.css`, `techgroups.js`, `ui-views.js`, `index.html`. Probar en móvil y PC: Colonia, Laboratorio, árbol, Astillero con cola, Lugares, mapa, incursión y partida finalizada.
- 2027-01-01 · v715 · Fase 2 de «PLAN EN CURSO · Limpieza de la UI»: las casillas de Rival IA, victoria y cultura al crear partida usan las clases `gsw` e `is-on` en lugar de estilos en línea, sin cambios de aspecto. `games.js`, `style.css`, `index.html`. Probar: Crear partida y marcar y desmarcar las tres, en móvil y PC.
