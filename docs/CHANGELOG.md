# CHANGELOG (1 línea por cambio, lo más nuevo arriba) Historial anterior en CHANGELOG-ARCHIVADO.md (solo en el repo); si hace falta algo de ahí, pídeselo al usuario

## PLAN EN CURSO · Acero único tema

**Objetivo** (usuario): «Quiero q acero sea el único theme del juego y el antiguo desaparezca».

**Decisiones**
- Dos fases: Acero está montado encima de los estilos del Clásico y borrarlos de golpe puede romper pantallas.
- No se toca: `S`, guardado, Firebase, reglas, fórmulas, textos de juego (salvo menciones al tema en guía o ajustes) ni las piezas de `img/ui`. Sin `[regla]`.

**Fase 1 · El Clásico desaparece para el jugador — HECHA (v693)**
- La guía no mencionaba temas y no se ha tocado. El archivado del CHANGELOG pasa a la fase 2.

**Fase 2 · Fusión de los CSS — HECHA (v694)**
- Todo está en `css/style.css` (el Acero, al final) y se conserva el prefijo `html.th`. Solo se ha quitado lo que nunca se aplicaba.

**Fase 3 · Restos — PENDIENTE**
- `js/evcard.js` y `js/choices.js`: quitar la clase `mbo`, que ya no tiene ninguna regla. Actualizar INDEX.
- CHANGELOG pasa de 25 entradas: con `CHANGELOG-ARCHIVADO.md`, dejar las 5 más recientes y archivar el resto. Al terminar, borrar este bloque.
- Pedir: `CHANGELOG-ARCHIVADO.md`, `evcard.js`, `choices.js`, `index.html`.
- No se toca: `style.css`, `S`, guardado ni reglas.
- Probar: un evento con recompensa y el resultado de una decisión, ganada y fallada.

## Historial

- 2026-12-31 · v694 · `theme.css` se une a `style.css` y se quita lo que solo servía al Clásico, sin cambios de aspecto. `style.css`, `index.html`, fuera `theme.css`. Probar en móvil y PC: las 5 secciones, menú de la cuenta, modales, mapa, árbol y «Ver colonia».
- 2026-12-31 · v693 · Acero es el único aspecto del juego y desaparece el selector de tema. `friends.js`, `index.html`, fuera `theme.js`. Probar en móvil y PC: un dispositivo que usaba el Clásico, el acceso y «Editar cuenta» (nombre, título y marco).
