/* guide.js — guía para nuevos jugadores: modal sobre #md con páginas (Anterior / Siguiente), una por sección.
 * Lee: P(SP) y tabAct (solo para deshabilitar «Ir a…»); iconos de ui-art (bic, tic, sic, planet, prg, prgUpd) y RN. Escribe: DOM, localStorage je_guide (quita el puntito de «nueva»).
 * NO debe: mutar S, tocar colas, guardado ni fórmulas. Textos cualitativos: sin cifras que cambien con las reglas (si hace falta una, sale de rules.js).
 * Para añadir o cambiar una página basta con tocar el array GUIDE. */
let GD=0;
const gdNew=()=>{try{return !localStorage.getItem('je_guide')}catch(e){return false}};
const gdG='#6fcf97',gdY='#f2c94c',gdN='#2a3b5e';
const gdSf=f=>{try{return f()}catch(e){return ''}};
const gdSq=(c,f)=>`<i style="display:inline-block;width:16px;height:16px;border-radius:4px;border:2px solid ${c};background:${f?c:'transparent'};vertical-align:-3px;margin-right:3px"></i>`;
const gdLg=(c,f,t)=>`<span style="margin-right:10px;white-space:nowrap">${gdSq(c,f)}${t}</span>`;
const gdRow=h=>`<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:8px">${h}</div>`;
const gdIc=(h,t)=>`<div style="text-align:center;font-size:11px;color:var(--mu)">${h}<div>${t}</div></div>`;
const GUIDE=[
{t:'Bienvenido a Colonias Estelares',
v:()=>gdRow(gdIc(gdSf(()=>planet(0,84)),'Tu Hogar'))+gdRow(['m','c','g'].map(k=>`<span class="ch ${k}">${RN[k]}</span>`).join('')),
b:`<p>Empiezas con un solo planeta, el <b>Hogar</b>. Tu meta: crecer hasta tener un imperio de colonias y completar <b>El Arca</b>.</p><p>Todo se paga con tres recursos: <b>metal</b>, <b>cristal</b> y <b>gas</b>. Se producen solos, incluso con el juego cerrado: al volver verás qué ha pasado mientras no estabas.</p><p>Arriba tienes tus colonias, los recursos y la ${gly('reward')} de objetivos. Abajo, las cinco secciones: Colonia, Laboratorio, Astillero, Puerto e Imperio.</p>`},
{t:'Colonia: construir',
v:()=>gdRow(gdIc(gdSf(()=>bic('m',3)),'Minas')+gdIc(gdSf(()=>bic('a',3)),'Almacén')+gdIc(gdSf(()=>bic('l',3)),'Laboratorio')+gdIc(gdSf(()=>bic('s',3)),'Astillero'))+gdRow(gdIc(gdSf(()=>prg(bic('m',3),Date.now()+21600000,36000)),'En obra, aclarándose')),
b:`<p>Aquí construyes y mejoras edificios. Las <b>minas</b> producen, el <b>almacén</b> guarda más, y el <b>laboratorio</b> y el <b>astillero</b> abren sus secciones.</p><p>Cada edificio tiene una casilla por nivel:</p><div style="margin:4px 0 8px;line-height:2">${gdSq(gdG,1)}${gdSq(gdG,1)}${gdSq(gdG,1)}${gdSq(gdG,0)}${gdSq(gdN,0)}${gdSq(gdN,0)}<br>${gdLg(gdG,1,'hecho')}${gdLg(gdY,1,'en obra')}${gdLg(gdY,0,'en cola')}${gdLg(gdG,0,'puedes subirlo')}${gdLg(gdN,0,'aún no')}</div><p><b>Toca la casilla de borde verde</b> para construir ese nivel; si ya hay una obra, queda en cola. Un coste en rojo es lo que te falta, con el tiempo que tardarás en reunirlo:</p><p><span class="ch">1.200 metal</span> <span class="ch lack">900 cristal · en 2 min</span></p><p>Mientras un edificio está en obra o se repara, su imagen se <b>oscurece y se va aclarando</b> como las agujas de un reloj, con el porcentaje hecho en el centro. Lo mismo ocurre con las investigaciones y las naves.</p><p>La <b>ⓘ</b> de cada edificio cuenta qué da cada nivel, y «${gly('city')} Ver colonia» te la enseña dibujada, con las obras y reparaciones en curso a la vista.</p>`,
g:{l:'Ir a Colonia',v:'b'}},
{t:'Laboratorio: investigar',
v:()=>gdRow(gdIc(gdSf(()=>tic('p')),'Propulsión')+gdIc(gdSf(()=>tic('c')),'Colonización')+gdIc(gdSf(()=>tic('s')),'Espionaje')+gdIc(gdSf(()=>tic('i')),'Convoyes')),
b:`<p>Necesitas un Laboratorio en la colonia. Las tecnologías suben por niveles, con las mismas casillas que los edificios, y cada colonia puede tener una <b>cola de investigaciones</b>.</p><p>Muchas exigen otra tecnología, y no solo para empezar: para subir de nivel suele hacer falta que otra rama haya subido también, así que conviene <b>repartir el esfuerzo</b> en vez de maximizar una sola. El <b>${gly('tree')} Árbol de tecnologías</b> muestra qué abre qué, en amarillo lo que te falta (con lo que ya tienes) y desde él también se investiga. La que se está investigando enseña su progreso en la imagen, en la lista y en el árbol.</p><p><b>Propulsión</b> acorta los viajes y amplía el alcance; <b>Espionaje</b> y <b>Colonización</b> mejoran las posibilidades de explorar y colonizar.</p>`,
g:{l:'Ir a Laboratorio',v:'i'}},
{t:'Astillero: naves',
v:()=>gdRow(gdIc(gdSf(()=>sic('e')),'Explorador')+gdIc(gdSf(()=>sic('c')),'Colonizador')+gdIc(gdSf(()=>sic('r')),'Corsario')+gdIc(gdSf(()=>sic('s')),'Suministros')),
b:`<p>Necesitas un Astillero. Cada nave tiene su trabajo: el <b>explorador</b> descubre, el <b>colonizador</b> funda colonias, el <b>corsario</b> saquea y la <b>nave de suministros</b> lleva recursos entre colonias.</p><p>Se construyen una a una, con cola, y la que está en construcción se va aclarando en su imagen con el porcentaje en el centro. Otros modelos de saqueo (fragata, carguero, acorazado) se consiguen saqueando o investigando; la ⓘ de cada nave dice cómo.</p><p>Si te sobra una nave, <b>desmantelarla</b> te devuelve parte de su coste.</p>`,
g:{l:'Ir a Astillero',v:'f'}},
{t:'Puerto: explorar y colonizar',
v:()=>gdRow(gdIc(gdSf(()=>planet(2,56)),'Colonia')+gdIc(gdSf(()=>planet(5,56)),'Explorado')+gdIc(gdSf(()=>planet(7,56,true)),'Sin explorar')),
b:`<p>El Puerto se activa con un Astillero. En <b>Colonización</b> ves los planetas (o abre el <b>${gly('map')} mapa</b>).</p><p>El universo está cubierto de <b>niebla por zonas</b>: explora una zona para que aparezcan sus planetas y puestos rivales.</p><p>En el <b>${gly('map')} mapa</b> tus misiones en vuelo se ven como naves: <b>toca una</b> para ver qué hace y cuánto le falta, y cancelarla desde ahí; si la cancelas, la verás volver a casa. Cuando haya mucho que ver, los filtros de arriba (<b>Lugares</b> y <b>Misiones</b>) ocultan colonias, planetas, puestos rivales o cada tipo de misión.</p><p>Explorar y colonizar tienen riesgo: antes de enviar ves el <b>% de éxito</b> y la dificultad, y enviar más unidades lo sube. Las unidades se gastan al llegar, salga bien o mal. Una misión en vuelo se puede cancelar y las naves vuelven.</p>`,
g:{l:'Ir a Puerto',v:'p'}},
{t:'Puerto: saqueos',
v:()=>gdRow(gdIc(gdSf(()=>sic('r')),'Corsario')+gdIc(gdSf(()=>sic('f')),'Fragata')+gdIc(gdSf(()=>sic('k')),'Carguero')+gdIc(gdSf(()=>sic('a')),'Acorazado')),
b:`<p>Con la tecnología de saqueo puedes asaltar puestos rivales ya explorados. Antes de enviar ves el <b>% de éxito</b> (tu poder frente a su defensa) y el <b>botín</b>, que está limitado por la carga de tus naves.</p><p>Si falla, pierdes parte de la flota. Cada saqueo <b>desgasta</b> el botín del puesto durante unas horas.</p><p>Si saqueas mucho un mismo puesto puede <b>contraatacar</b>: vigila su «Contraataque %» y usa <b>Diplomacia</b> para pagar un tributo y bajar el riesgo.</p>`,
g:{l:'Ir a Saqueos',v:'p',s:'s'}},
{t:'Imperio: el panel de control',
v:()=>gdRow(`<div style="width:220px;max-width:100%"><div style="font-size:11px;color:var(--mu);margin-bottom:3px">Almacén de metal</div><div style="height:10px;border-radius:5px;background:var(--bg);border:1px solid var(--ln);overflow:hidden"><div style="width:72%;height:100%;background:${gdG}"></div></div><div style="font-size:11px;color:var(--mu);margin-top:3px">Se llena en 3 h</div></div>`),
b:`<p><b>Estadísticas</b>: producción por hora de cada colonia, una <b>gráfica</b> de cómo ha ido la producción de todo el imperio en las últimas horas (las bajadas suelen ser tormentas o daños; las líneas discontinuas, ratos sin sesión, estimados), tus naves y cuánto falta para que se llene cada almacén (con el almacén lleno se deja de acumular).</p><p><b>Eventos</b>: lo último que ha pasado (saqueos, visitas, ataques, misiones…). <b>Comercio</b>: intercambiar un recurso por otro, cuando investigas su tecnología. <b>Colas</b>: todo lo que tienes en marcha (obras, reparaciones, investigaciones, naves y misiones), de un vistazo, con su imagen y, si está en curso, su progreso.</p>`,
g:{l:'Ir a Imperio',v:'e'}},
{t:'Red y suministros',
v:()=>gdRow(gdIc(gly('net',40),'Red')+gdIc(gdSf(()=>sic('s')),'Suministros')),
b:`<p>Las colonias unidas a la <b>red ${gly('net')}</b> comparten metal, cristal y gas: lo que produce una lo puede gastar cualquiera. Se activa con la tecnología de redes de transporte y el Hangar; la ⓘ de cada uno dice qué te falta.</p><p>Una colonia que no está en la red puede <b>pedir suministros</b>: naves de suministros llevan recursos desde otra colonia (el viaje tiene su riesgo). Marcando «repetir envío» se crea una <b>ruta</b> automática.</p>`,
g:{l:'Ir a Colonia',v:'b'}},
{t:'Rebelión y sucesos',
v:()=>gdRow(gdIc(gly('warn',40),'Rebelión')+gdIc(gly('storm',40),'Tormenta')+gdIc(gly('shield',40),'Escudo')),
b:`<p>Bajo los recursos ves la <b>rebelión</b> de la colonia. Si sube mucho, habrá ataques rebeldes: <b>Murallas</b> y <b>Torretas láser</b> los frenan.</p><p>De vez en cuando ocurren sucesos: tormentas solares (menos producción un rato), meteoritos y hallazgos. La <b>Estación de vigilancia</b> te avisa antes. Los visitantes pueden traer <b>refugiados</b>, y tú decides si acogerlos.</p><p>El <b>${gly('shield')} escudo</b>, que dan algunas recompensas, te protege de ataques y robos mientras dure.</p>`},
{t:'Objetivos y El Arca',
v:()=>gdRow(gdIc(gly('reward',40),'Objetivos')+gdIc(gly('ark',40),'El Arca')),
b:`<p>La <b>${gly('reward')}</b> abre los <b>objetivos</b>: metas por categorías que dan recompensas (recursos, aceleradores, escudo). Cuando parpadea «¡Recompensa disponible!», reclámala.</p><p><b>El Arca</b> es el proyecto final, en el Hogar: seis partes de cinco niveles que se pagan con los recursos de la red. Para empezar exige varios edificios del Hogar al máximo. Completada da un bonus de producción y menos rebelión, y las demás colonias lo reciben con el Portal al Arca.</p>`,
g:{l:'Abrir Objetivos',f:'closeM();openObj()'}}];
function openGuide(){GD=0;try{localStorage.setItem('je_guide','1')}catch(e){}const d=$('#gdd');if(d)d.remove();const m=$('#md');m.innerHTML='<div class="card gd" id=gdc style="width:100%;max-width:420px;max-height:88vh;overflow:auto;margin:0"><div id=gdb></div></div>';m.style.display='flex';gdDraw()}
function gdDraw(){const n=GUIDE.length,g=GUIDE[GD],l=GD===n-1,ok=!g.g||!g.g.v||tabAct(g.g.v,P(SP));
const bt=g.g?`<button class=go style="background:#e8a86a;margin-bottom:8px" ${ok?'':'disabled'} onclick="${g.g.f||`gdGo('${g.g.v}','${g.g.s||''}')`}">${g.g.l}${ok?'':' · aún no disponible aquí'}</button>`:'';
$('#gdb').innerHTML=`<div class=st>Guía · ${GD+1} de ${n}</div><b style="display:block;font-size:17px;margin:2px 0 10px">${g.t}</b>${g.v()}${g.b}${bt}<div style="display:flex;gap:8px"><button style="flex:1;background:#26344f;color:var(--tx)" ${GD?'':'disabled'} onclick="gdStep(-1)">‹ Anterior</button><button style="flex:1" onclick="${l?'closeM()':'gdStep(1)'}">${l?'¡A jugar!':'Siguiente ›'}</button></div><div style="text-align:center;margin:8px 0 2px">${GUIDE.map((x,i)=>`<span onclick="gdTo(${i})" style="display:inline-block;padding:8px 4px;cursor:pointer"><i style="display:block;width:8px;height:8px;border-radius:50%;background:${i===GD?'var(--ok)':'var(--ln)'}"></i></span>`).join('')}</div><button style="background:#26344f;color:var(--tx)" onclick="closeM()">Cerrar</button>`;
$('#gdc').scrollTop=0;prgUpd()}
function gdTo(i){GD=Math.max(0,Math.min(GUIDE.length-1,i));gdDraw()}
function gdStep(d){gdTo(GD+d)}
function gdGo(v,s){closeM();if(s&&tabVis('r')){SUBP=s;go(v)}else tabGo(v)}
