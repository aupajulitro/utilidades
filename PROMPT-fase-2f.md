# Prompt para la fase 2f (cifras copiadas a mano: restos)

Pégalo tal cual en un chat nuevo del Project «Colonias Estelares». Los `.md` del Project ya están al día hasta la v131.

---

Continuamos con «Colonias Estelares». Quiero hacer la **fase 2f del punto de cifras copiadas a mano**: terminar de pasar a `LVP` (data.js) las cifras que quedaron escritas a mano tras las fases 2a-2e (v127 a v131, ver CHANGELOG). Mismo método y mismas reglas de siempre (CONVENTIONS): valores y textos visibles idénticos, sin `[regla]` salvo que yo lo apruebe.

## Qué ya sé que queda (puede haber más; hay que comprobarlo)
- **Tormenta solar**: el 50 % de producción (`prod` de rules.js, `p.st>Date.now()?.5:1`), las duraciones de 10 min / 5 min con preaviso (`evento` de events.js) y los textos que lo repiten (avisos de `evento`, `statsTmp` de stats.js y la tarjeta de Colonia de ui-views.js).
- **Arca**: el +10 % de producción (`prod`, `arkBn`), el −10 de rebelión (`rbT`) y el texto de `B.r` (data.js); casi seguro también hay textos en ark.js (descripciones y `AKL`) y puede haber en info.js (`INEB.r`). Comprobar.
- Otras cifras de eventos que vi de paso en `evento` (probabilidades .35 / .65 / .95 de los tipos de evento, intervalo entre eventos, tiempo de la tormenta con preaviso): **decidir conmigo si entran o no**; no tienen texto con cifra, así que su valor es menor.
- No entran las cifras estructurales (el doble del nivel de Logística o de Ingeniería defensiva, `1+L` de Planificación, Flotas coordinadas y Colonización), ni los colores, anchos de barra y demás cifras de presentación.

## Cómo quiero que lo hagas
1. **Primero, ninguna edición.** Pídeme una búsqueda completa de cifras, para localizar todas las copias (en 2c, 2d y 2e había más sitios de los que decían las docs). Dame el comando para PowerShell y para Linux/macOS, y pídeme que te suba el resultado como archivo: `Select-String -Path js\*.js -Pattern '\d+ ?%' | Out-File cifras.txt` (Linux/macOS: `grep -nE "[0-9]+ ?%" js/*.js > cifras.txt`). Con eso, clasifícalo: lo que sigue a mano, lo que ya sale de `LVP` y lo que es otra cosa, y dime qué archivos subir.
2. **Plan de 5 líneas con riesgos** y espera mi OK antes de tocar nada (data.js, rules.js, events.js y storage.js son zona sensible). Avísame si algún archivo que subo no coincide con las docs.
3. **Técnica** (la misma de las otras fases): cada cifra nueva en `LVP` (declarada la primera de data.js) con su comentario; descripciones de `B`, `T` y `SH` generadas con `LVT` (en `SH`, con el `{s}` que se sustituye tras el literal); conservar los nombres que otros módulos ya usan (como `SUC` y `SUR`); decimales solo donde las fórmulas ya los usaban; cuando una comparación mezcla enteros y porcentajes (como `Math.random()*100<25-3*es`), dejar la cifra en puntos enteros para que salga idéntico al bit; sin cambiar el orden de las operaciones.
4. **Verificación**: (a) deshaciendo `LVP.x` a su literal, el código de cada archivo tocado coincide carácter a carácter con el anterior (salvo comentarios); (b) un script de Node que compara el código viejo y el nuevo (textos de `B`/`T`/`SH`, `INEB`/`INET`, las fórmulas y las vistas afectadas, con `Math.random` y `Date.now` fijos para que no haya ruido) y que detecta una errata puesta a propósito. Mi prueba en el navegador va aparte y te la pasaré yo.
5. **Entrega según CONVENTIONS**: archivos modificados completos y los `.md` afectados (CHANGELOG con su línea de la v132 o la siguiente según el `BUILD` real de index.html, INDEX, y BACKLOG si cambia algo), en orden alfabético, como archivos descargables y presentados con `present_files`; el chat solo lleva el resumen. Subir `BUILD`. Terminar con lo que tengo que probar en el navegador, concreto (pantalla, ⓘ y número esperado), y con la comprobación final por búsqueda de que no quedan cifras antiguas.
6. Si algún cambio toca lo que ve o usa el jugador, termina con «¿Actualizo también la guía?». Si no, no preguntes.

## Para cerrarlo
Cuando yo confirme que todo está probado, deja el CHANGELOG con «Probado en el navegador por el usuario» y dime si queda algo apuntado en el BACKLOG. Al cerrarlo, la observación de textos de Universidad/Fábrica frente a Laboratorio/Astillero sigue siendo un punto aparte; no lo toques sin que te lo pida.
