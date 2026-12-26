Juego colonias

Apple (cnhprjhmvt@privaterelay.appleid.com): 9:50


Julitro: 9:20


Julio: 10:30


OrtilujZGZ: 10:20


PREGUNTAS: 


BUGS: 
en el astillero se corta un trocito en laizquierda

la muralla un tiene parte de universidad


MEJORAS:
Efectos en colonia del arca. rehacer con imagenes o quitar



Quiero que «Ver colonia» sea una ilustración que se vaya formando según construyo.

Tengo dos imágenes de 1344×756 (no las tengo a más resolución):
- background.jpeg: el paisaje vacío.
- composicion.jpeg: el mismo paisaje con todos los edificios.

Ya hemos probado que fuera de los edificios coinciden casi al píxel, y que recortando
de composicion.jpeg cada edificio y poniéndolo sobre el fondo queda muy bien.

La idea:
- Cada edificio es una capa WebP transparente que aparece al construirlo,
  y al tocarla se abre su ficha.
- Los recortes los haces tú. Murallas, torretas, puentes y vías irían como capas
  propias o ligadas a un edificio.
- En obra o dañado: oscurecer o teñir la capa. El nivel no cambia el dibujo.
- Hay que decidir el solapamiento entre edificios y casar cada dibujo con el suyo;
  si falta alguno, avísame.
- El Bastión Orbital (el que flota en el cielo) va en la vista Luna, como ahora.
- No cambian reglas ni guardado, y sin librerías.

Adjunto: background.jpeg, composicion.jpeg, js/city.js, js/data.js, css/style.css
e index.html.

por ahora dejemos todo en una carpeta v2 por si esto es un desastre in cluidas imagenes por si esto es un desastre



ESCENARIOS:


MODIFICADOR:


OTROS:
Modo multijugador: Se crea una partida y puedes invitar a 1 amigo a unirse (un botón en sección de amigos) y le llega la solicitud de unión y si acepta les aparece la partida en su lista de partidas de la cuenta. Una vez ha aceptado el otro el creador inicia la partida y ya pueden entrar y la partida es como una partida con IA pero q los dos son humanos…


ARQUITECTURA:
Responsive Versión tablet y PC
