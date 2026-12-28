# CHANGELOG (1 línea por cambio, lo más nuevo arriba) Historial anterior en CHANGELOG-ARCHIVADO.md (solo en el repo); si hace falta algo de ahí, pídeselo al usuario

## PLAN EN CURSO · Tema visual nuevo

**Objetivo (palabras del usuario):** un tema nuevo que se pueda elegir en «Editar cuenta», con los elementos de las láminas `ui_example_1` a `ui_example_7` (`img-src/ui/`). «No crees cosas raras».

**Decisiones tomadas**
- El tema nuevo se llama «Acero» (`je_th` = `a`).
- Se usan piezas recortadas de esas láminas (no imitaciones en CSS). Las láminas sin guion bajo (`ui_example1`, `ui_example2`, `ui_example2_limpia`, `ui_example3`) no se usan.
- Estilo oscuro de metal con luces naranja y azul, como las láminas. El tema actual se llama «Clásico», sigue siendo el de por defecto y no cambia.
- El tema se guarda por dispositivo en localStorage (`je_th`): no toca `S`, Firebase ni las reglas del juego.
- Archivos nuevos: `js/theme.js` (en `MODS` tras `util`), `css/theme.css` (todo bajo una clase de `<html>`, se carga tras `style.css` con `?v=BUILD`) e `img/ui/*.webp` (solo se descargan con el tema activo).
- Ningún texto, regla, coste ni tiempo cambia. No entra en el modo dios.
- Sin uso previsto (no meterlos sin pedirlo): radar, palanca, escudos, hexágonos y piezas sueltas de `_3` y `_7`.

**Fase 1 · Base del tema — HECHA (v631)**
- `js/theme.js`, `css/theme.css` e `img/ui/` (botones de `_2` a 96 px de alto, `b-red` teñido del gris, `sl-track`, `sl-thumb` y `frame`, el marco cuadrado de `_6` para tarjetas y modales; `_1` no se ha usado).
- Aprendido: los colores escritos en los JS se cubren desde `theme.css` con selectores `[style*=…]` (no hay que tocar los JS); las casillas y botones con `data-rc` siguen como en Clásico.
- Recorte usado: máscara por brillo y saturación sobre el fondo de cuadrícula, pieza mayor rellena.

**Fase 2a · Casillas — HECHA (v632)**
- `css/theme.css` e `img/ui/sq-*.webp` (marco de `_5`, con las luces teñidas de verde, amarillo y rojo; `_2` no se ha usado).
- Aprendido: no hace falta tocar los JS; las casillas se reconocen por su `style`. El marco va como fondo, así que no cambian de tamaño.

**Fase 2b · Recursos y barras — HECHA (v633)**
- `css/theme.css` e `img/ui/bar.webp` (marco de barra de `_6`); recursos y chips usan `sq-off` y `sq-red`; `_2` no se ha usado.
- Aprendido: basta con CSS (`.rs`, `.ch`, `.achp`). Quedan para la fase 3 la barrita de cada logro (`.apb`, muy fina) y las barras de `stats.js` y `ark.js`.

**Fase 3 · Resto de pantallas — PENDIENTE**
- Alcance: menú de la cuenta (Partidas, Amigos, Mensajes, Logros), mapa, «Ver colonia», árbol, Imperio y modales de evento; preguntar entonces por la guía.
- Piezas: marcos y cabeceras de `_4`, `_5` y `_6`. Incluye las barras que faltan (`.apb`, `stats.js`, `ark.js`).
- Archivos a pedir: `css/theme.css`, `index.html`, `js/games.js`, `js/friends.js`, `js/messages.js`, `js/achievements.js`, `js/map.js`, `js/city.js`, `js/tree.js`, `js/stats.js`, `js/evcard.js` (ajustar al abrir la fase).
- No se toca: las ilustraciones de colonia y luna ni el dibujo del mapa.
- Probar: cada pantalla en ambos temas, en móvil.

- 2026-12-28 · v633 · Tema «Acero» (fase 2b): los recuadros de recursos, los chips de coste y la barra de nivel de Logros llevan marco de metal. `theme.css`, `index.html`, `img/ui/bar.webp`. Probar en móvil: cifras de recursos largas y almacén lleno, chips en rojo, Logros y el tema Clásico.
- 2026-12-28 · v632 · Tema «Acero» (fase 2a): las casillas de nivel, de cola, de las fichas y «Desbloquear» llevan marco de metal. `theme.css`, `index.html`, `img/ui/sq-off|ok|run|red.webp`. Probar: Colonia, Laboratorio, Astillero y Lugares con obra y cola y sin recursos, una ficha de zona y el tema Clásico.
- 2026-12-28 · v631 · Tema «Acero» (fase 1 del plan): se elige en «Editar cuenta», solo en ese dispositivo; cambia botones, pestañas, menú inferior, tarjetas, modales y deslizadores. `theme.js` y `theme.css` (nuevos), `friends.js`, `index.html`, `img/ui/` (nuevas). Probar: cambiar de tema y recargar; las 5 pestañas, una modal con deslizador, botón desactivado y de peligro, en móvil.
- 2026-12-28 · v630 · Vista de colonia: las capas de edificios y carreteras van juntas en `img/strips/city.webp` y sus imágenes ya no se vuelven a bajar en cada versión; las fuentes pasan a `img-src/city/`. `city.js`, `cityatlas.js` (nuevo), `index.html`, `tools/atlas.html` (nuevo). Probar: «Ver colonia» en móvil con edificios en obra, dañados y en una colonia que no sea el Hogar.
- 2026-12-28 · v629 · «Colonia viva»: balizas rojas en las antenas del radar, del laboratorio y del búnker lunares. `cityfx.js`, `index.html`. Probar: vista Luna.
- 2026-12-28 · v628 · «Colonia viva» llega a la Luna: piloto de la mina que parpadea, ojos de buey que suben y bajan de luz y cristales de la señal lunar que laten y destellan. `city.js`, `cityfx.js`, `style.css`, `index.html`. Probar: vista Luna con señal (modo dios) y con la mina o el laboratorio dañados.
- 2026-12-28 · v627 · «Colonia viva»: las ventanas se apagan con su forma real y más suave (se quita la del Centro de mando, que no existía), balizas más pequeñas y translúcidas y la de la grúa del puerto en su sitio. `cityfx.js`, `style.css`, `index.html`. Probar: «Ver colonia» un par de minutos.
- 2026-12-28 · v626 · «Colonia viva»: chispas (astillero y Arca en obra), brillos, balizas, ventanas que se apagan, puertas del hangar y del almacén y estrella fugaz; solo en edificios sanos y sin obra, y nada con «reducir movimiento». `cityfx.js` (nuevo), `city.js`, `style.css`, `index.html`. Probar: «Ver colonia» un par de minutos, con un edificio dañado y en obra.
- 2026-12-28 · v625 · La guía explica el acordeón de «¿Qué está parado?», la ventana del puesto de avanzada y cómo se ven los vasallos del Dominio Vorn en el mapa. `guide.js`. Probar: esas tres páginas.
- 2026-12-28 · v624 · «¿Qué está parado?» es un acordeón cerrado al entrar; en el mapa los vasallos del Dominio Vorn explorados llevan bolito y aro discontinuo rojo; la ficha de zona con puesto de avanzada tiene una casilla que abre su detalle (textos a aprobar). `dominion.js`, `idle.js`, `map.js`, `ui-views.js`. Probar: Imperio → Colas, un vasallo rival en el mapa y la casilla en tu puesto y en el suyo.
- 2026-12-28 · v623 · [regla] Un puesto sin explorar que sea vasallo del Dominio Vorn ya se puede explorar. El Bastión se ve también en la colonia, junto a la luna, y las fotos de edificios fuera del Hogar llevan el color del planeta. `raidbar.js`, `city.js`, `ui-art.js`, `ui-views.js`, `info.js`, `style.css`, `img/city/scene/xsky.webp` (nueva). Probar: explorar ese puesto, el Bastión en obra y construido, y las fotos en el Hogar y en otra colonia.
- 2026-12-28 · v622 · «Ver colonia»: arriba van las pastillas (nombre del planeta, Luna y Niveles); la tarjeta de la Luna se abre tocando la luna del cielo, y la señal lunar es una anomalía pintada en el terreno. `city.js`, `moon.js`, `style.css`, `index.html`, `img/city/scene/anom.webp` (nueva). Probar: colonia con y sin luna, tocar la luna, y señal lunar sin explorar y explorando (modo dios).
- 2026-12-27 · v621 · La ventana del Arca enseña una imagen con el Arca incompleta y otra al completarla (ya no se colorea según el porcentaje); «Lanzar el Arca» usa la de completa. `ark.js`, `galaxy.js`, `img/ark/arkwip.webp` y `arkfull.webp` (sustituyen a `ark.webp`). Probar: abrir el Arca antes y después de completarla y la confirmación de lanzamiento.
- 2026-12-27 · v619 · [docs] Terminado el plan «Variantes, eventos, luna e imágenes de la vista de colonia»: se quita su bloque. Toca CHANGELOG. Sin cambios en el juego.
