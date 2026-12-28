Juego colonias

Apple (cnhprjhmvt@privaterelay.appleid.com): 13:20


Julitro: 13:00


Julio: 17:30


OrtilujZGZ: 17:10


PREGUNTAS: 


BUGS: 


MEJORAS:
un evento que sea un gran impacto en el planeta que deja todos los edificios dañados pero forma una luna solo pueda saltar en planetas que no tienen luna


ESCENARIOS:


MODIFICADOR:


OTROS:


ARQUITECTURA:
Responsive Versión tablet y PC

Versión sin amigos ni mensajes y sin firebase, full local y que pueda ser validada por Apple Store y App Store 




index
style
friends
games
ui-core
ui-views
render

fase 1 del plan

Primero reviso los archivos que has subido contra las docs y miro las láminas en el repo.

Tus archivos cuadran con las docs en lo que toca a esta fase (BUILD 630), y las láminas ya las leo del repo.

Plan de la fase 1 (v631)

js/theme.js y css/theme.css nuevos, con las piezas de _1, _2 y _6 en img/ui/*.webp; index.html los carga y sube el BUILD.
En «Editar cuenta», selector «Clásico / Acero» que se aplica al pulsar Guardar y se recuerda en je_th, solo en ese dispositivo.
Solo cambian friends.js e index.html: los colores escritos en los JS los cubro desde el CSS, como ya hace el tinte de incursión, así que games.js, render.js, ui-core.js, ui-views.js y style.css quedan igual.
Riesgos: marcos deformados al estirar, menos ancho en móvil, botón de peligro teñido (no hay rojo en las láminas) y el tinte de incursión, que tendrá que seguir viéndose con Acero.
Docs: STATE, ARCHITECTURE, INDEX y CHANGELOG; partidas, Firebase y reglas no se tocan.

¿Me das el OK con el nombre «Acero»? Lo propongo porque «Hangar» ya es un edificio; si prefieres otro, dímelo.