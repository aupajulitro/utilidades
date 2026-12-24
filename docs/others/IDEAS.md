Juego colonias

Apple (cnhprjhmvt@privaterelay.appleid.com): 16:20


Julitro: limite agotado hasta 25 a las 6:00


Julio: 18:00


OrtilujZGZ: 17:20


PREGUNTAS: 


BUGS: 
Las naves me hacen un efecto de halo extraño cuando van por el mapa es normal?

no de deja explorar dice q “no hace falta en esta lección” pero estoy en una
partida normal no en tutoriales y soda en todas


MEJORAS:


MATERIALES:
1.- Modificador de vetas de minerales agotables (tal vez esto debería ser siempre así?)

2.- Asteroides minables con una nueva nave.

ESCENARIOS:


MODIFICADOR:
1.- Todo tiene un precio: en el mercado negro se puede comprar y vender cultura (no es barata) con logro (como dice la convención o si no lo dice que lo diga…

2.- la cultura del capital: la cultura no existe, lo que suele costar cultura ahora se compra con materiales

3.-


OTROS:
1.- Capitanes: unos pocos con nombre que mandan flotas y ganan experiencia con los éxitos (y logro por subirlos).

3.- Micro-animaciones contextuales en city.js: reflejar tormentas solares, escudos activos o el estado del Arca en el ambiente de la vista de colonia sin tocar la lógica

5.- Modo multijugador: Se crea una partida y puedes invitar a 1 amigo a unirse (un botón en sección de amigos) y le llega la solicitud de unión y si acepta les aparece la partida en su lista de partidas de la cuenta. Una vez ha aceptado el otro el creador inicia la partida y ya pueden entrar y la partida es como una partida con osos pero q los dos son humanos…


ARQUITECTURA:
- Responsive Versión tablet y PC






Los entiendo como dos escenarios nuevos, que se sumarían a los que ya hay. El logro ya lo exige la convención («Escenarios con logro»), así que cada uno llevará el suyo y el prompt de su imagen.

Súbeme estos 18 (en orden alfabético):

achievements.js: los dos logros
actions.js: pago del Misionero
ai.js: cómo gasta cultura el rival
chronicle.js: la página de cultura del libro
data.js: escenarios y cifras
dominion.js: saldo, costes y pagos de cultura
index.html: BUILD
info.js: textos que prometen cultura
levels.js: botones en verde o gris
policy.js: el bonus de cultura de la política Ocio
PROMPTS_IMAGES.md
recall.js: devoluciones al cancelar
render.js: icono de cultura de la cabecera
rules.js: fórmulas de cultura
shipq.js: el Misionero en el Astillero
stats.js: tarjeta y gráfica de cultura
storage.js: guardado y compatibilidad
trade.js: cultura en el Contrabando

No se toca: las reglas de las partidas normales, engine.js, map.js, games.js, scenarios.js, los Intercambios (barter.js) ni database.rules.json. No hacen falta dependencias. Si al ver el código necesito algún archivo más, te lo diré.

Dos efectos que ya veo:

Sin cultura, su página del Libro de crónicas no se podría escribir nunca y bloquearía el logro del libro completo. Habrá que descontarla en ese escenario.
Dos logros más en «Retos» suben lo necesario para su título y su marco, así que quien ya los tenga podría perderlos hasta conseguir los nuevos.

Con los archivos delante te propondré en el plan el precio de compra y venta de la cultura, su equivalencia en materiales y si cada escenario lleva rival IA o semilla.
