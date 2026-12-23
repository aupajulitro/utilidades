# CHANGELOG (1 línea por cambio, lo más nuevo arriba) Historial anterior en CHANGELOG-ARCHIVO.md (solo en el repo); si hace falta algo de ahí, pídeselo al usuario

## PLAN EN CURSO · Maravillas

**Objetivo (palabras del usuario):** «tres o cuatro edificios enormes de los que solo puedes tener uno en todo el imperio, así que hay que elegir dónde». «Que la IA pueda construirlos también (paridad)», «que las imágenes vayan en un strip aparte de las de los edificios normales», «el Bastión Orbital solo se pueda hacer en una luna» y «un logro para cada una de las maravillas».

**Decisiones tomadas**
- Cuatro maravillas de nivel único; el efecto vale solo en su colonia. Claves de `B` (con `wd:1`, nombres a aprobar): `f` Forja Estelar (+50 % producción), `q` Gran Ateneo (−30 % tiempo de investigación), `x` Bastión Orbital (+50 % defensa), `y` Jardín de los Mundos (−15 rebelión, cultura ×2). Cifras en `LVP.wd`.
- Una de cada por jugador, contando obra y cola (`S.cs`; `aiCtx` ya lo separa para la IA). Caben varias distintas en una colonia.
- Requisitos: Centro de mando 8. El Bastión, además, luna y expedición lunar completa; no lleva `lu` (así `LUK` y el logro de los cinco edificios lunares no cambian).
- Coste 150.000 / 110.000 / 70.000 (sin red exige Almacén 10). Tiempo base `BT` 14.400 s (4 h), reducido como cualquier obra.
- No las dañan ataques ni meteoritos, no cuentan en `dfS` ni en el botín de visitantes. Desmantelar devuelve el 50 %.
- Si la colonia cambia de manos, la maravilla se destruye (en los dos sentidos).
- Imágenes en tira propia `img/strips/wonders.webp` (fuente `img-src/wonders/<clave>.webp`), también en la vista de colonia.
- La IA las construye con las mismas reglas, costes y límites.
- Un logro por maravilla.

**Fase 1 · [regla] Edificios y efectos (jugador) — PENDIENTE**
- Antes → después: no existen → las cuatro, con lo de arriba. Fórmulas: `prod` ×1,5 (`f`), `tT` ×0,7 (`q`), `dfD` ×1,5 (`x`), `rbT` −15 y cultura de `u`,`o`,`k` de esa colonia ×2 en `cuRate` (`y`).
- Tocar: data.js (`B`, `BT`, `LVP.wd`), rules.js (`prod`, `tT`, `dfD`, `rbT`, `cuRate`, `dfS`, `RQ`, `reqTxt`), js/wonders.js nuevo (dónde está cada una, destruir al cambiar de manos, grupo «Maravillas»), storage.js (`norm`: `p.b.f/q/x/y` = 0), battle.js y events.js (excluir del daño), engine.js (botín de `visitor`), ai.js (`ocTake` y la exclusión de daño al recuperar), ui-views.js (grupo en Colonia; `x` en Luna), info.js (`INLB`, `INEB`), ui-art.js (`BI` de respaldo), index.html (BUILD, `MODS`); docs INDEX, STATE, ARCHITECTURE.
- Comprobar al abrir: levels.js y demolish.js (se espera que no cambien).
- Probar: partida real; segunda copia bloqueada (construida, en obra y en cola); Bastión sin luna; desmantelar y rehacer en otra colonia; perder y conquistar una colonia; meteorito y ataque.

**Fase 2 · IA (paridad) — PENDIENTE**
- ai.js (`aiBot`): intenta las maravillas antes que las obras normales. Si en una colonia solo le faltan recursos, ahorra: ese turno no inicia allí obras ni investigaciones.
- Bastión: la IA debe hacer la expedición lunar. moon.js: separar la acción de `lxGo` (hoy toca pantalla) y que `lxRun` pueda avanzar sin `lpRun`; las señales lunares llaman a `chAdd` y `S.ch` no lo intercambia `aiCtx`, así que la IA crearía decisiones al jugador. ai.js (`aiTurn`) llama a la versión sin señales.
- Archivos que pedir: ai.js, moon.js actualizados. No cambian costes ni cifras.
- Probar: con modo dios, turnos de la IA; que no salgan señales ni avisos ajenos; una sola de cada en la IA.

**Fase 3 · Imágenes, vista de colonia y logros — PENDIENTE**
- strips.js (`STRIP_ITEMS.wonders` = f,q,x,y), ui-art.js (`bic`), city.js (tres huecos nuevos en la vista Colonia, los 17 actuales están llenos; `x` en la vista Luna).
- achievements.js: `mwf`, `mwq`, `mwx`, `mwy` (marcadores `wf`, `wq`, `wx`, `wy` = 1 en `achDv`; tema Desarrollo; 30 puntos; nombres a aprobar). «Todos los edificios al máximo» (`ed`) excluye `wd`. No cambia `database.rules.json`.
- Imágenes: 4 de maravillas y 4 de logros (tabla de prompts al abrir la fase). Regenerar `wonders.webp` y las tiras `achievements<n>` a partir de la primera que cambie.
- Probar: imágenes y respaldo sin tira; vista Colonia y Luna en móvil estrecho; logro al construir cada una.

**No se toca:** mapa, misiones, naves, tecnologías, Arca, cuentas, amigos y mensajes, reglas de Firebase.

**Decisiones abiertas:** nombres y textos; coste y tiempo definitivos; la IA casi nunca tiene luna (solo nace en combates), así que su Bastión será raro (se propone aceptarlo); ¿añadir algo al modo dios?; al cerrar la fase 3, ¿actualizar la guía?

- 2026-12-23 · v530 · [visible] La luna en órbita del mapa es gris, con sombra y cráteres. Toca mapfx.js, index.html (BUILD 529→530) y CHANGELOG. Probar: colonia con luna en el mapa, de cerca y de lejos.
- 2026-12-23 · v529 · [visible] La guía explica el mapa animado y ya no llama verde a la línea de alcance. Toca guide.js, index.html (BUILD 528→529) y CHANGELOG. Probar: Guía → Explorar y colonizar → El mapa y buscador («luna»).
- 2026-12-23 · v528 · [visible] Mapa animado: rocas, gas y nebulosas en las zonas con rasgo, luna en órbita en tus colonias con luna, estela en las naves y fondo algo más tenue. Toca mapfx.js (nuevo), map.js, style.css, index.html (BUILD 527→528, MODS) y CHANGELOG, INDEX, ARCHITECTURE. Probar: los tres rasgos, pastilla Rasgos, colonia con luna, naves en vuelo, arrastre y zoom en el móvil, reducir movimiento.
- 2026-12-23 · v527 · [visible] Mapa: el alcance se pinta con línea discontinua blanco azulado, para no confundirlo con las fronteras verdes. Toca map.js, index.html (BUILD 526→527) y CHANGELOG, INDEX, ARCHITECTURE. Probar: alcance junto a zonas controladas, con y sin nebulosa.
- 2026-12-23 · v526 · [visible] Mapa: el alcance con nebulosas es un solo contorno cerrado y el tinte de fuera es más suave. Toca map.js, index.html (BUILD 525→526) y CHANGELOG, INDEX, ARCHITECTURE. Probar: nebulosa cortada por el borde del alcance, dos nebulosas vecinas, zoom y móvil.
- 2026-12-23 · v525 · [visible] Ondas del mapa: un solo anillo fino; las anomalías ya no la lanzan y no salen las de señales ya exploradas ni puntos de incursión destruidos. Toca events.js, invasion.js, moon.js, poi.js, shockwave.js, style.css, index.html (BUILD 524→525) y CHANGELOG, INDEX, ARCHITECTURE. Probar: señal lunar e incursión con modo dios (mapa abierto, cerrado y atendida antes de abrirlo); explorar una anomalía sin onda.
- 2026-12-23 · v524 · [visible] Las pestañas En curso / Finalizadas / Todas van en negrita y la elegida en verde; la guía del menú de la cuenta ya habla de correo y contraseña. Toca style.css, guide.js, index.html (BUILD 523→524) y CHANGELOG. Probar: pestañas en el móvil y Guía → Tu cuenta.
- 2026-12-23 · v523 · [visible] La guía explica las pestañas y los filtros de partidas. Toca guide.js, index.html (BUILD 522→523) y CHANGELOG. Probar: Guía → Tu cuenta → Partidas y buscador («filtrar»).
- 2026-12-23 · v522 · [visible] Menú de partidas: el botón de quitar filtros es rojo y deja todo como al entrar (filtros, texto del buscador y pestaña de estado). Toca games.js, style.css, index.html (BUILD 521→522) y CHANGELOG, INDEX. Probar: cambiar de pestaña, buscar y filtrar, y pulsar el botón rojo.
- 2026-12-23 · v521 · [visible] Menú de partidas: filtrar es un botón con icono y contador, con otro al lado para quitar los filtros; la modal de filtros lleva iconos. Toca games.js, icons.js, style.css, index.html (BUILD 520→521) y CHANGELOG, INDEX. Probar: marcar y quitar filtros desde los dos botones y la modal, móvil estrecho.
- 2026-12-23 · v520 · [visible] Menú de partidas: pestañas En curso / Finalizadas / Todas con contador, filtros de semilla y rival en una modal («Filtros») y filtros activos a la vista. Toca games.js, style.css, index.html (BUILD 519→520) y CHANGELOG, INDEX, STATE, ARCHITECTURE. Probar: cambiar de pestaña, buscar, marcar y quitar filtros, cuenta sin partidas o sin ninguna en curso, móvil estrecho.
- 2026-12-22 · v519 · [visible] La guía explica la escolta, la veteranía y las notas de campo de los lugares de interés. Toca guide.js, index.html (BUILD 518→519) y CHANGELOG. Probar: Guía → Lugares de interés y buscador («escolta»).
- 2026-12-22 · v518 · [visible] [regla] Puntos de interés: con poder 10 en casa la emboscada baja del 25 % al 15 %; cada 5 lugares del mismo tipo, +10 % de premio (tope +30 %); notas de campo variables. Toca fieldnotes.js (nuevo), data.js, rules.js, poi.js, index.html (BUILD 517→518, MODS) y CHANGELOG, INDEX, ARCHITECTURE, CONVENTIONS. Probar: ficha con y sin escolta, en Lugares y en el mapa; explorar ruinas y anomalía; puesto pirata igual que antes; móvil estrecho; smoke test.
- 2026-12-22 · v517 · [visible] Onda de choque en el mapa al aparecer una señal lunar, descubrir una anomalía o lanzarse una incursión; si el mapa está cerrado, se ve al abrirlo. Toca shockwave.js (nuevo), events.js, invasion.js, map.js, moon.js, poi.js, style.css, index.html (BUILD 516→517, MODS) y CHANGELOG, INDEX, STATE, ARCHITECTURE. Probar: modo dios (incursión, señal lunar) con el mapa abierto y cerrado; anomalía de Lugares; repintado a media onda; reducir movimiento; smoke test.
- 2026-12-22 · v516 · [visible] [regla] Mercader errante: aparece 4 h cada 12-24 h en una zona desvelada y vende un artefacto o 3 aceleradores, que se pagan enviando Cargueros. Toca merchant.js (nuevo), barter.js, data.js, engine.js, godmode.js, icons.js, map.js, readonly.js, recall.js, state.js, storage.js, ui-views.js, index.html (BUILD 515→516, MODS) y CHANGELOG, INDEX, STATE, ARCHITECTURE. Probar: forzarlo con modo dios; comprar artefacto y aceleradores; cancelar antes de la mitad; que se marche con la flota en camino; recargar; partida finalizada; smoke test.
- 2026-12-22 · v515 · [visible] Resumen al ganar: duración, gráfica de producción de toda la partida y grandes hitos; se abre solo al ganar y desde Imperio → Eventos. Toca summary.js (nuevo), engine.js, games.js, storage.js, stats.js, history.js, index.html (BUILD 514→515, MODS) y CHANGELOG, INDEX, STATE, ARCHITECTURE. Probar: cargar una partida real; victoria con modo dios y con «Un nuevo comienzo»; derrota sin resumen; partida ya ganada; gráfica de Producciones igual que antes; móvil estrecho; smoke test.
- 2026-12-22 · v514 · [visible] El lápiz de renombrar queda cuadrado y con el icono centrado, a la misma altura que los botones vecinos. Toca style.css, ui-views.js, index.html (BUILD 513→514) y CHANGELOG. Probar: Colonia en el Hogar y en otra colonia, móvil estrecho.
- 2026-12-22 · v513 · [visible] Colonias con nombre propio (máx. 10): botón de lápiz junto a «Ver colonia», que sale también en mapa, fichas y crónica. Toca rename.js (nuevo), state.js, storage.js, ui-views.js, colbar.js, map.js, readonly.js, index.html (BUILD 512→513, MODS) y CHANGELOG, INDEX, STATE, ARCHITECTURE. Probar: renombrar el Hogar y otra colonia; cabecera, mapa, Lugares, Colas y crónica; vaciar el nombre; recargar; partida finalizada (lápiz gris); móvil estrecho; smoke test.
- 2026-12-22 · v512 · [visible] Refugiados: en vez de botones, dos cajas pulsables (Aceptar, con el coste en rojo si falta, y Rechazar). Al fallar una decisión, la frase sale centrada en una caja «Sin premio», separada del botón. Toca choices.js, evcard.js, style.css, index.html (BUILD 511→512) y CHANGELOG, INDEX, ARCHITECTURE. Probar: refugiados con y sin recursos (el rojo se quita al llegar), aceptar, rechazar y dejar caducar; ganar y fallar una decisión.
