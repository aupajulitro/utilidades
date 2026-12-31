# CHANGELOG (1 línea por cambio, lo más nuevo arriba) Historial anterior en CHANGELOG-ARCHIVADO.md (solo en el repo); si hace falta algo de ahí, pídeselo al usuario

## Historial

- 2026-12-31 · v698 · La guía explica que la Fragata y algunas tecnologías se consiguen con cualquier ataque con éxito a rivales. `guide.js`, `index.html`. Probar: Guía → temas de naves y Saqueos.
- 2026-12-31 · v697 · [regla] Blindaje de campaña, Rutas de saqueo y la Fragata cuentan cualquier ataque con éxito a rivales, no solo saqueos (antes «3 por nivel saqueos», «nivel+2 planetas saqueados» y «10 saqueos»; ahora ataques), también para la IA. `ai.js`, `dominion.js`, `engine.js`, `invasion.js`, `poi.js`, `rules.js`, `storage.js`, `index.html`. Probar: cargar una partida real y mirar esos requisitos; someter un puesto o derrotar un pirata y ver que suma.
- 2026-12-31 · v696 · El reborde exterior de las ventanas vuelve a estrecharse en diagonal bajo la cabecera y sobre el pie, en vez de cortarse en recto. `mfr-body.webp` (en `img/ui`), `style.css`, `index.html`. Probar en móvil: una ventana corta (confirmación), una alta con scroll (Archivo) y un evento.
- 2026-12-31 · v695 · Limpieza final de Acero: se quita una clase sin uso en las ventanas de evento y decisión, sin cambios de aspecto. `choices.js`, `evcard.js`, `index.html`. Probar: un evento con recompensa y una decisión ganada y otra fallada.
- 2026-12-31 · v694 · `theme.css` se une a `style.css` y se quita lo que solo servía al Clásico, sin cambios de aspecto. `style.css`, `index.html`, fuera `theme.css`. Probar en móvil y PC: las 5 secciones, menú de la cuenta, modales, mapa, árbol y «Ver colonia».
- 2026-12-31 · v693 · Acero es el único aspecto del juego y desaparece el selector de tema. `friends.js`, `index.html`, fuera `theme.js`. Probar en móvil y PC: un dispositivo que usaba el Clásico, el acceso y «Editar cuenta» (nombre, título y marco).
