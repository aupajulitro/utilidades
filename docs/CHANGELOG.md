# CHANGELOG (1 línea por cambio, lo más nuevo arriba) Historial anterior en CHANGELOG-ARCHIVO.md (solo en el repo); si hace falta algo de ahí, pídeselo al usuario

## PLAN EN CURSO · Hogares aleatorios
**Objetivo del usuario (sus palabras):** «En partidas multijugador el planeta hogar de todos debe estar en un lugar aleatorio del mapa, no solo el del segundo jugador». Hoy el único multijugador es el Rival IA (`S.ia` = 1): el Hogar de los dos jugadores aparece en un lugar aleatorio del mapa.

**Decisiones ya tomadas**
- Solo partidas nuevas con Rival IA. Las partidas antiguas y las nuevas sin rival no cambian (Hogar en el centro, sin `S.hm`).
- `dist` de cada planeta y puesto pasa a ser anillos desde el centro de la galaxia (el (0,0) del mapa); el Hogar de cada jugador es un punto del mapa, no el centro.
- La riqueza de minas ya es aleatoria e independiente de la distancia (v412): no se toca.
- Defensa de los puestos rivales: aleatoria por puesto, sin relación con su posición (antes subía con la distancia al Hogar porque este era el centro; ahora carece de sentido). Se sortea al crear la partida y queda fija en el puesto.
- Los dos Hogares salen al azar con una separación mínima y cada uno debe cumplir la comprobación de arranque viable (`uvOk`) desde su posición.
- Coste de un puesto de avanzada: sigue siendo por anillos de zona, pero medidos desde la zona del Hogar de quien lo construye.
- Incursiones y puntos de interés: sin cambio (ver decisiones abiertas).

**[regla] valores antes → después (solo partidas nuevas con rival; se aplica con OK en cada fase)**
- Posición del Hogar: siempre en el centro → aleatoria, la tuya y la de la IA (la IA elegía la zona libre más lejana → aleatoria con separación mínima).
- Defensa de un puesto rival: `⌈dist²/2⌉ + 2 + crecimiento` con `dist` 1-9 desde tu Hogar → `base + 2 + crecimiento`, con `base` = `⌈d²/2⌉`, `d = ⌈√azar·9⌉` sorteada una vez por puesto (misma distribución, 3-43 sin crecimiento) y guardada en `df`.
- Coste de un puesto de avanzada: anillos de la zona medidos desde tu Hogar → desde el Hogar de quien lo construye.
- Distancia y Propulsión exigida desde el Hogar: `U(to).dist` → distancia geométrica desde la posición real del Hogar (la fórmula de las demás colonias, `dst0`).

**Fase 1 · PENDIENTE · Estado y defensa fija de los puestos**
- Alcance: campo nuevo `S.hm` = {x,y} (posición del Hogar en el mapa; nulo por defecto en `prep`, que lo sanea; sin él el Hogar está en (0,0)); campo nuevo `df` en cada puesto de `S.ru` (defensa base, entero ≥ 1; solo en partidas nuevas con rival; sin él, `rdDef` usa la fórmula actual); `genRU` lo sortea cuando se le pide; `rdDef` lo lee. `newGame` todavía no genera `S.hm`: la fase deja el estado y la defensa listos y no cambia el aspecto del mapa.
- [regla]: defensa de los puestos rivales, ver arriba.
- Funciones y archivos: `genRU`, `newGame` (llama a `genRU` con rival) en engine.js; `rdDef` en rules.js; `prep` (`S.hm`, `S.ru[..].df`) en storage.js; STATE, INDEX, ARCHITECTURE.
- Archivos que hay que pedir: engine.js, rules.js, storage.js (ya subidos).
- No se toca: mapa, niebla, distancias, `aiInit`, dominio, minas, costes, tiempos, combate, Arca, galaxia, guía.
- Decisiones abiertas: ninguna.
- Pruebas: partida nueva con rival (defensas distintas y fijas al recargar), partida nueva sin rival y partida antigua idénticas (misma defensa que antes), cargar un JSON de la v441, sondear y saquear un puesto, smoke test.

**Fase 2 · PENDIENTE · Geometría, Hogares aleatorios y activación**
- Alcance: `newGame` con rival genera el universo en coordenadas absolutas, elige la posición del Hogar (`S.hm`, con margen para que quepa el vecindario) y comprueba `uvOk` generalizado (1 planeta a ≤2 anillos, 3 a ≤4 y el más lejano en 14-15 desde el centro) desde su posición y desde la de la IA; `aiInit` elige un planeta libre al azar con separación mínima y viabilidad en vez del más lejano; `mpPos` coloca el Hogar en `S.hm`; `dst0` y `need` miden geométricamente desde el Hogar real; `fgGeo` pone la semilla de la zona 0 y el origen de `z.dist` en `S.hm`; `dmCo` mide los anillos desde la zona central del jugador activo (`dmC`).
- [regla]: posición del Hogar, distancia y coste del puesto de avanzada, ver arriba.
- Funciones y archivos: `newGame`, `uvOk` (engine.js); `aiInit` (ai.js); `fgGeo` (fog.js); `mpPos`, `MPM`, `MPH` y el centrado del mapa (map.js); `dst0`, `need`, `travT` (rules.js); `dmC`, `dmCo`, `dmZ` (dominion.js); `prep` si hace falta sanear algo más (storage.js); STATE, INDEX, ARCHITECTURE.
- Archivos que hay que pedir: engine.js, ai.js, fog.js, map.js, rules.js, dominion.js, storage.js.
- No se toca: economía, costes y tiempos, combate, cultura, Arca y galaxia (fase 3), guía.
- Decisiones abiertas: separación mínima entre Hogares (propuesta: 8 anillos); margen del Hogar respecto al borde de la galaxia; si el más lejano sigue en 14-15 anillos desde el centro; si la caché de `fgGeo` y de `mpPos` debe incluir `S.hm`.
- Pruebas: varias partidas nuevas con rival (Hogares en sitios distintos, separados y con arranque viable; mapa centrado en tu Hogar; zona central y anillos coherentes), distancia y Propulsión de cada destino frente al mapa, explorar zonas contiguas, puesto de avanzada y coste, la IA coloniza y ataca desde su sitio, recargar, partida antigua y sin rival idénticas, smoke test.

**Fase 3 · PENDIENTE · Galaxia, Arca y fichas que pintan distancias**
- Alcance: viaje del Arca a la nueva galaxia (`gxT`, `gxG`: hoy suponen el Hogar en el centro), borde de la galaxia, fichas y textos que muestran distancia o alcance, incursiones y puntos de interés (zonas y `dist` coherentes con el nuevo origen), modo dios (ocultar zonas) y guía.
- Archivos que hay que pedir: galaxy.js, rules.js, map.js, raidbar.js, colbar.js, places.js, poi.js, invasion.js, info.js, stats.js, godmode.js y guide.js (esta última solo si pides actualizarla).
- No se toca: economía, costes y tiempos, combate, cultura.
- Decisiones abiertas: defensa de las incursiones (`LVP.iv[5]`) y de los puestos piratas (`LVP.po.dp`), hoy ligadas a la distancia de zona: ¿se dejan o también se sortean?
- Pruebas: lanzar el Arca (duración y recorrido coherentes con el nuevo Hogar), incursión y puntos de interés en zonas lejanas y cercanas, todas las fichas de Lugares y del mapa sin saltos de alto, modo dios, partidas antiguas.

**Al cerrar cada fase:** marcar HECHA (versión), ajustar las siguientes con lo aprendido y comprobar que el bloque basta para la siguiente. Al cerrar la última, borrar el bloque.
- 2026-12-17 · v441 · [visible] Libro de crónicas: nuevo hito «Un Arca en cada mundo», que se escribe cuando tienes el Arca completa, tantas colonias como permite el cupo con Colonización al máximo (`1 + T.c.max`, contando el Hogar y sin las ocupadas) y el Portal al Arca construido en todas salvo el Hogar. No cambia ninguna regla ni estado (las partidas que ya lo cumplan lo recibirán con «fecha perdida» solo si `S.cr` no existía; si no, se anota al siguiente avance con la hora de ese momento). Texto a aprobar; imagen nueva `img/chronicle/por.webp` (mientras, icono del Arca). Toca chronicle.js (`CRH`, `CRG`), index.html (BUILD 440→441) y CHANGELOG, ARCHITECTURE. Probar: con el modo dios (botón del libro) o una partida con el Arca completa: con una colonia sin Portal no sale; al construir el último Portal sale la página y el aviso; colonia ocupada sin Portal no cuenta; recargar mantiene la página; partida antigua que ya lo cumple lo anota al cargar.
- 2026-12-17 · v440 · [visible] Guía al día (temas «Dominio y títeres», «El Dominio Vorn»: Sondear y Frontera y conquista): el puesto de avanzada se defiende con naves y con módulos defensivos (torretas y escudo) y el sondeo de un puesto suyo ve los suyos. No cambia ninguna regla. Toca guide.js, index.html (BUILD 439→440) y CHANGELOG. Probar: abrir los temas «Dominio y títeres» y «El Dominio Vorn» y leer los párrafos nuevos.
- 2026-12-17 · v439 · [visible] [regla] Puestos de avanzada: módulos defensivos Torretas (+2 de poder fijo por nivel) y Escudo (+12 % de la defensa total por nivel), 5 niveles cada uno, que compras con los recursos del Hogar (o de la red si está en ella) desde la casilla «Módulos defensivos» de la ficha de tu puesto en el mapa; se pierden si el puesto cae. Regla: defensa de un puesto `5 + guarnición·(1+Arm)` → `(5 + 2·Torretas + guarnición·(1+Arm))·(1+0,12·Escudo)` (sin módulos, igual que antes); coste por nivel = base × 1,6^nivel (Torretas 400/300/150, Escudo 300/450/300 de metal/cristal/gas), sin cultura ni tiempo de obra. La IA compra 1 nivel por turno en su puesto más débil, solo con el almacén de su Hogar por encima del 50 % en metal y cristal; el sondeo de un puesto suyo ve sus módulos (en la ficha y el informe salen como «Escudo» y «Torretas»). Textos a aprobar. Toca ai.js, data.js (`LVP.am`), dominion.js, map.js, rules.js (`amL`, `amC`, `avDf`), storage.js (`amSan`, `prep`), index.html (BUILD 438→439) y CHANGELOG, STATE, INDEX, ARCHITECTURE. Probar: casilla de módulos en tu puesto (modal, coste en rojo, defensa antes → después, comprar, repintado de la ficha sin saltos de alto), puesto al máximo (casilla gris con aviso), recargar con módulos, sondear un puesto de la IA que tenga módulos (Escudo y Torretas en la ficha, el sondeo y el informe), conquistar un puesto con módulos (se pierden), que la IA los compre con la partida abierta y cerrada, partida antigua y partida sin rival idénticas.
- 2026-12-17 · v437 · [visible] Informe de sondeo: las minas ya muestran su máximo (el de la riqueza del planeta; salía «undefined») y en las pastillas el nivel, la barra y el máximo van en blanco, con solo el nombre en el color del borde. No cambia ninguna regla. Toca probe.js (`prCh`, `prEn`), index.html (BUILD 436→437) y CHANGELOG. Probar: informe de una colonia de la IA sondeada con edificios y el ojo de una ocupada (minas con su máximo, sin «undefined»).
