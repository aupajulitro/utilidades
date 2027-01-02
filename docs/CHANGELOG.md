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
6. **Cascada y especificidad** (`!important`, `.card.card`, sombreadas) · EN CURSO. `style.css` ya no tiene `:not(#_)` (v735) ni `.card.card` (v736).
   - **Quedan** (v738): `!important` 168, sin contar comentarios. Tanda de la cabecera (`.hd`) HECHA: sus 9 restantes ganan a estilos en línea y llevan comentario. Tanda de los botones de pie (`.mbt`) HECHA: solo quedan sus 3 `margin`, con comentario.
   - **Cómo se sustituye**, por este orden: quitarlo sin más si nada compite; reordenar con la misma especificidad; bajar la competidora con `:where()` (`:not(:where(…))` la excluye sin sumar peso); o poner una clase real (toca JS: `BUILD` e INDEX). Nunca clases repetidas, ids ni `!important` nuevos, ni `@layer`.
   - **Por familias**: las reglas que compiten por el mismo componente y propiedad van en la misma tanda, y se comparan los estilos calculados antes y después, con y sin incursión: con una página de prueba de combinaciones de clases (incluido el orden dentro de `.mbr`) y con el juego cargado sin red.
   - 6b: los `!important` sobrantes, en tandas por componente. La prueba de estilos calculados cubre las clases que llevan los elementos de cada tanda. Cada `!important`: si gana a especificidad, se quita aquí; si gana a un estilo en línea, se queda con comentario hasta la fase 7; si hace falta por otra causa, se queda con el motivo.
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

- 2027-01-02 · v738 · Fase 6b (`!important` de los botones de pie) de «PLAN EN CURSO · Limpieza de la UI»: se quitan 12 `!important`, sin cambios de aspecto. `style.css`, `index.html`, `CHANGELOG.md`, `CHANGELOG-ARCHIVADO.md`. Probar en móvil y PC, sin incursión y con ella: «Cerrar» y «Entendido» al pie de las modales, guía, crónicas y el aviso de ataque con sus dos botones.
- 2027-01-02 · v737 · Fase 6b (`!important` de la cabecera) de «PLAN EN CURSO · Limpieza de la UI»: se quitan 17 `!important` y las declaraciones tapadas de los cuadros de recursos, sin cambios de aspecto. `style.css`, `index.html`, `CHANGELOG.md`. Probar la cabecera en móvil y PC, sin incursión y con ella: recursos, fila de iconos, colonias y línea de rebelión.
- 2027-01-02 · v736 · Fase 6b (`.card.card`) de «PLAN EN CURSO · Limpieza de la UI»: las fichas y cabeceras dejan de repetir la clase para ganar peso, sin cambios de aspecto. `style.css`, `index.html`, `CHANGELOG.md`. Probar en móvil y PC, sin incursión y con ella: acordeones y subacordeones (abiertos y cerrados), fichas con nivel y con cola, y «¿Qué está parado?».
- 2027-01-02 · v735 · Fase 6 («`:not(#_)`») de «PLAN EN CURSO · Limpieza de la UI»: las reglas de botones de modal, pestañas y pastillas dejan de usar `:not(#_)`, que desaparece de `style.css`, y se borran las reglas que no llegaban a verse, sin cambios de aspecto. `style.css`, `index.html`, `CHANGELOG.md`. Probar en móvil y PC, sin incursión y con ella: botones de cerrar y de pie, aviso de ataque, eventos y encargo, Políticas (incluidas las opciones apagadas), «Desmantelar nivel», pestañas y pastillas del mapa.
- 2027-01-02 · v734 · Fase 6b («Desbloquear») de «PLAN EN CURSO · Limpieza de la UI»: en Laboratorio el botón pasa a ser plano en todos sus estados, como las demás casillas; en el árbol no cambia. `style.css`, `index.html`, `ARCHITECTURE.md`, `CHANGELOG.md`. Probar en móvil y PC, sin incursión y con ella: «Desbloquear» en Laboratorio y en el árbol (se puede, no se puede, en curso, en cola y partida finalizada).
