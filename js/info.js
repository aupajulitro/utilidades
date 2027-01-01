/* info.js — Modal de información de edificios e investigaciones (la ⓘ de las tarjetas de Colonia y Laboratorio): imagen grande, texto largo, qué da y qué desbloquea el nivel actual y el siguiente. infoB(k) / infoT(k) / infoS(t) (naves del Astillero, sin niveles).
 * Lee: S, P(SP), B, T, SH y las fórmulas de rules (prod, rbT, capK, maxL, RQ, trq, lv). Escribe: nada (los botones de la ficha de «Ver colonia» llaman a repair, cancelRR, accel y dbOpen).
 * NO debe: mutar S, tocar colas, guardado ni fórmulas. Los textos largos (INLB, INLT) son solo ambientación; las cifras salen de rules (y de `LVP` de data, `cvAt`, `warnP`) o, las que aún no tienen función, de las descripciones de data. Se cierra con closeM(). */
const INLB={z:'Todo asentamiento empieza con una sala sin ventanas y un puñado de pantallas que nadie se atreve a apagar. Desde el Centro de mando se reparten los turnos, se vigilan los suministros y se decide qué se construye primero. Cuanto más crece, más lejos puede mirar la colonia sin perder el rumbo.',
m:'Los primeros colonos aprendieron pronto que el cielo no regala nada y que el metal duerme bajo el polvo. Taladros, cintas y turnos sin descanso arrancan al planeta el hierro con el que se levanta todo lo demás. Cada nivel es un pozo más hondo y una cuadrilla más grande.',
c:'En las vetas profundas el cristal crece en silencio durante millones de años, frío y cargado de luz atrapada. Extraerlo exige paciencia y manos finas: un golpe de más y la veta se hace polvo. De él salen los circuitos, las lentes y casi toda la tecnología que se resiste a ser de metal.',
g:'Bajo la corteza, las bolsas de gas esperan una grieta por la que escapar. Los extractores las perforan, las comprimen y las envían a los depósitos, donde alimentarán motores, reactores y laboratorios. Es un trabajo silbante, inestable e imprescindible.',
a:'Producir no sirve de nada si no hay dónde guardar. Los almacenes son naves enormes de hormigón y acero, con grúas que nunca duermen y un inventario que nadie termina de contar. Cada nivel amplía los muelles y deja crecer la ambición de la colonia.',
s:'En la dársena, entre andamios y chispas de soldadura, nace todo lo que cruza el vacío. Un explorador es apenas un casco y unas lentes; un acorazado, una promesa de hierro. Cuanto más avanzado es el astillero, más pesadas y más extrañas son las naves que salen de él.',
l:'Bajo una luz blanca y con un zumbido constante, un equipo de científicos discute en voz baja lo que aún no sabe. El laboratorio convierte cristal, gas y paciencia en conocimiento. Su nivel marca hasta dónde llega la ciencia de esta colonia.',
u:'Aulas, bibliotecas y una cafetería siempre llena. La Universidad forma a quienes dirigirán las obras, afinarán las máquinas y harán las preguntas incómodas. Una colonia que enseña termina haciéndolo todo más rápido y mejor.',
h:'Largas pistas y grúas magnéticas esperan a las naves de carga que unirán esta colonia con las demás. Con la tecnología Redes de transporte, lo que se produce aquí deja de ser solo de aquí y pasa a la despensa común del imperio. Es el primer paso para dejar de sentirse solo.',
o:'Música, juegos, un cine con asientos que no encajan y partidos improvisados en la cantina. Una colonia cansada es una colonia peligrosa, y el ocio es la válvula por la que escapa la presión. Cada nivel trae risas que ninguna mina puede dar.',
k:'Un trozo de verde en mitad del metal: árboles que nadie debería poder cultivar aquí, bancos, el murmullo de un riachuelo artificial. Los colonos pasean por él sin hablar de trabajo. Es barato y funciona: la rebelión baja cuando alguien puede sentarse bajo un árbol.',
w:'Piedra, acero y un poco de orgullo. Las Murallas no detienen a un ejército, pero hacen que el primer asalto cueste caro y que cualquier atacante se lo piense dos veces. Cada nivel es un tramo más alto y más grueso.',
t:'Sobre las murallas, ojos fríos giran en busca de movimiento. Las torretas disparan antes de que nadie dé la orden y no se cansan ni dudan. Quien las ha visto actuar prefiere negociar.',
p:'Cada mercader que atraca trae noticias, caprichos y monedas de otros mundos. El Puerto comercial ofrece muelles, tabernas y precios que regatear. Con más muelles llegan más visitas, y menos refugiados a la deriva.',
d:'Pequeñas máquinas con alas o con patas, ensambladas por otras máquinas, que reparan, transportan y vigilan sin cobrar. La Fábrica de drones acorta las obras y aprieta la producción. Los colonos las llaman «las abejas» y ya no saben vivir sin ellas.',
v:'Un mástil, un radar y operadores que miran al cielo y a los instrumentos a la vez. La Estación escucha las tormentas antes de que lleguen y avisa de rocas que aún son un punto en la oscuridad. Cuando suena la alarma, la colonia ya está a cubierto.',
r:'Un arco de metal oscuro que se abre sobre la nada. Dicen que atraviesa el espacio hasta el Arca, la obra más grande que ha emprendido tu gente. Quien lo cruza con la mirada siente que todo lo vivido hasta ahora ha sido preparación.'};
const INLS={e:'Un casco ligero, unas lentes enormes y un piloto que sabe que no volverá a casa con la nave. Los exploradores van delante, miran lo que nadie ha mirado y envían lo que ven antes de que el vacío se los trague. Sin ellos, el mapa sería un espejo de la oscuridad.',
m:'Lleva más palabras que carga: mapas, semillas, cuentos y la paciencia de quien sabe que un pueblo no se convence en un día. El misionero no conquista; se queda a escuchar, enseña a cultivar y regresa, si regresa, con un nuevo aliado a quien rendir cuentas.',
c:'Dentro caben semillas, herramientas, planos y cientos de sueños en hibernación. El colonizador no regresa: se posa, se abre y se convierte en el primer edificio de un mundo nuevo. Quien sube a bordo sabe que ya no hay vuelta atrás.',
r:'Pequeños, rápidos y un poco sucios. Los corsarios viven del botín y de los despistes del enemigo. No son la nave más temida del cielo, pero hay pocas que se atrevan a ir tan lejos por tan poco.',
f:'Más blindaje, más cañones y menos sitio para la carga. La fragata no huye de una pelea: la busca, porque sabe que sale cara a quien se la da. Sus capitanes presumen de volver con menos agujeros que el resto.',
k:'Un casco panzudo, casi sin armas y con bodegas del tamaño de un almacén. Los cargueros no ganan batallas, pero sin ellos nadie se llevaría el botín a casa. Se les ve rezagados en cada saqueo, y cobran su parte igual.',
a:'Una fortaleza con motores. Cada placa del acorazado se ha pensado para aguantar lo que otros no aguantan, y cada cañón para que el enemigo se lo piense. Cuando aparece en el horizonte, los puestos rivales empiezan a negociar.'};
const INLT={j:'Una nave a mano es un oficio; cien naves son una cadena. Con plantillas, utillaje compartido y relevos de turno, el astillero deja de montar una a una y empieza a sacar lotes enteros.',
p:'Cada generación de motores acorta el vacío entre mundos. Los ingenieros hablan de empuje y de eficiencia; los pilotos, de volver antes a casa.',
c:'Fundar un mundo exige más que una nave: manuales, semillas, voluntarios y mucha suerte. Los equipos de colonización aprenden de cada fracaso, y los fracasos en el espacio salen caros.',
m:'Una nave sola es una apuesta; una flota, un plan. Con protocolos comunes y rutas que no se cruzan, tu imperio sostiene varias misiones a la vez sin que se estorben.',
n:'Raíles, esclusas y convoyes automáticos tejen una red invisible entre colonias. Lo que cae en un almacén queda a disposición de todos, y la distancia deja de ser excusa.',
x:'Regatear es un arte con teoría. Tus agentes aprenden cuándo ceder, cuándo callar y cuándo levantarse de la mesa. Los mercaderes siguen quedándose su parte, pero cada vez más pequeña.',
d:'Cálculo de cargas, ángulos de tiro, materiales que aguantan impactos. Esta ciencia permite que Murallas y Torretas crezcan hasta alturas que antes eran impensables.',
l:'Quien sabe de logística gana guerras sin disparar. Inventarios, rutas, turnos y estibas: con mejores métodos, los almacenes y las fábricas de drones alcanzan niveles que antes se desbordaban, y el control de las colas llega con el primer nivel.',
y:'Tu gente estudia la guerra a regañadientes, porque la necesidad lo ha pedido. Formaciones, señuelos, retiradas a tiempo. Con ellas se abre la posibilidad de saquear los puestos rivales.',
q:'Hojas de ruta, calendarios y reuniones que alargan el día. Planificar con antelación permite tener obras y naves en espera, listas para ocupar un hueco en cuanto aparezca.',
e:'Pequeñas mejoras que nadie aplaude: una válvula mejor ajustada, una cinta que no se atasca, un turno reorganizado. Sumadas, hacen que cada mina produzca más con lo mismo.',
b:'Rediseñar bodegas es un rompecabezas de palancas y bisagras. Cada ajuste libera espacio para un poco más de botín, sea cual sea el casco que lo transporta.',
a:'Cañones más precisos, cargas mejor contenidas, objetivos más claros. El armamento no cambia el valor de las tripulaciones, pero les da más razones para volver a casa.',
f:'Placas, redundancias y mamparos que se cierran solos. Cuando todo sale mal, el blindaje hace que menos naves se queden en el camino.',
r:'Un planeta saqueado se pone en guardia. Con rutas variadas, horarios cambiantes y atajos que solo conocen tus capitanes, el desgaste del botín se suaviza.',
v:'El casco de un acorazado es una ciudad con motores. Reunir en un solo diseño lo mejor de las bodegas, el armamento y el blindaje exigió años de pruebas. El resultado es la nave más temible de tu flota.',
i:'Los primeros colonos llegaban con lo puesto. Con convoyes, la colonia nueva nace con provisiones, herramientas y un colchón para los primeros días, que son los más duros.',
h:'Una colonia sana repara antes de que algo se rompa. Los equipos de mantenimiento llevan sus herramientas a todas partes y ya saben de memoria dónde fallan las cosas.',
s:'Sensores silenciosos, mapas robados y un par de infiltrados con buena memoria. El espionaje aumenta la probabilidad de que un explorador vuelva con información, hace más frecuentes los hallazgos en ruta y reduce el riesgo de piratas.',
w:'Hasta hoy tu gente miraba al cielo con ojos de explorador. Un mando militar la obliga a mirarlo también como quien lo defiende: mapas de operaciones, cadenas de mando y planes que se ensayan antes de que haga falta usarlos. Nadie celebra este día, pero el imperio deja de ser un blanco fácil y empieza a tener opinión sobre quién merece su respeto.',
o:'Los números siempre estuvieron ahí, esperando a que alguien se tomara la molestia de leerlos. Con una oficina que lleva las cuentas del imperio, qué entra, qué sale y qué se pierde por el camino, la riqueza deja de ser un golpe de suerte y se convierte en un oficio. Aburrido, quizá; rentable, seguro.',
z:'El imperio ya no cabe en un solo cielo. Cartógrafos, pilotos y colonos sueñan con horizontes que no figuran en ningún mapa, y alguien tiene que ponerles presupuesto y calendario. Con un programa de expansión el sueño se vuelve plan, y cada viaje deja de ser una aventura para parecerse más a una promesa.'};
/* Qué da cada nivel L de un edificio: (L,p,q) con q = copia de la colonia con ese edificio a nivel L. Las cifras por nivel salen de LVP (data.js) cuando también las usan las fórmulas; las que viven en engine, trade, events, stats o map siguen escritas a mano (ver BACKLOG). */
const infN=x=>String(+x.toFixed(2)).replace('.',','),infS=L=>Math.round(100*(1-1/(1+LVP.lb*L))),infQ=(p,k,L)=>({...p,b:{...p.b,[k]:L},dm:(p.dm||[]).filter(x=>x!==k)});
const infM=k=>(L,p,q)=>{const r=prod(q,IDX[k]);return `Produce ${infN(r)}/s (${fmt(r*3600)}/h). Tendencia de rebelión del planeta: ${infN(rbT(q))} %.`};
const INEB={z:L=>`Los demás edificios (salvo Ocio y Parque) pueden llegar al nivel ${L+2}.`,m:infM('m'),c:infM('c'),g:infM('g'),
a:(L,p,q)=>`Capacidad de la colonia: ${fmt(capK(q,'m'))} de metal, ${fmt(capK(q,'c'))} de cristal y ${fmt(capK(q,'g'))} de gas.`,
s:L=>`Puede construir: ${Object.keys(SH).filter(t=>t!=='s'&&SH[t].s<=L).map(t=>SH[t].n).join(', ')}. Naves un ${infS(L)} % más rápidas de construir.`,
l:L=>`Permite investigar tecnologías hasta el nivel ${L}; investigaciones un ${infS(L)} % más rápidas.`,
u:L=>`Producción +${Math.round(100*LVP.up*L)} % y tiempos de obras, investigaciones y naves un ${LVT.r(LVP.ut,L)} % más rápidos (se suma a la Fábrica de drones).`,
d:L=>`Producción +${Math.round(100*LVP.up*L)} % y tiempos de obras, investigaciones y naves un ${LVT.r(LVP.ut,L)} % más rápidos (se suma a la Universidad).`,
mu:L=>`+${LVP.mu[0]*L} de cultura por hora${L?` y +${LVT.p(LVP.mu[1])} % al máximo de cultura (fijo, no sube con el nivel)`:''}.`,
h:()=>'Puede unirse a la red de recursos compartidos (requiere la tecnología Redes de transporte).',
o:L=>`−${LVP.oc*L} de rebelión hacia la que tiende el planeta.`,k:L=>`−${LVP.oc*L} de rebelión hacia la que tiende el planeta.`,
w:L=>`+${Math.round(100*LVP.w*L)} % de defensa sobre el poder de la flota de la colonia (suma con las Torretas). Defensa mínima de ${infN(LVP.dd[0]*L)} aunque no haya flota.`,t:L=>`+${Math.round(100*LVP.t*L)} % de defensa sobre el poder de la flota de la colonia (suma con las Murallas). Defensa mínima de ${infN(LVP.dd[0]*L)} aunque no haya flota.`,
p:L=>`Visitas ${Math.round(100*LVP.pt*L)} % más frecuentes, ${Math.round(100*LVP.pm*L)} % más de lo que dejan los mercaderes y menos refugiados.`,
v:(L,p,q)=>`Preaviso del ${Math.round(100*warnP(q))} % de los eventos de este planeta (la tormenta dura la mitad y el meteorito no hace daño).`,
r:()=>`+${LVT.p(LVP.ak[0])} % de producción y −${LVP.ak[1]} de rebelión hacia la que tiende el planeta (con el Arca completa).`};
/* Qué da cada nivel L de una tecnología. */
const INET={j:L=>L?`Lotes en el Astillero: ${LVP.sb.slice(0,L).map(([n,d])=>`×${LVT.k(n)} (−${Math.round(100*d)} % de tiempo)`).join(', ')}.`:'',
p:L=>`Alcance hasta distancia ${2+2*L}`+(L?`; viajes un ${Math.round(100*LVP.pv*L)} % más rápidos.`:'.'),
c:L=>`Hasta ${1+L} colonia${L?'s':''}. Éxito de cada colonizador: ${Math.round(100*(LVP.cb+LVP.xs*L))} % base, ajustado por la dificultad del planeta.`,
m:L=>`Hasta ${1+L} ${L?'misiones simultáneas':'misión simultánea'}.`,
n:L=>L?'Los planetas con Hangar de transporte pueden unirse a la red de recursos compartidos.':'',
x:L=>`Comisión de los mercaderes: ${Math.round(100*(LVP.cm[0]-LVP.cm[1]*L))} %.`,
d:L=>`Murallas y Torretas láser pueden llegar al nivel ${2*L}.`,
l:L=>`Almacén y Fábrica de drones pueden llegar al nivel ${2*L}.`,
y:L=>L?'Puedes saquear puestos rivales.':'',
q:L=>`${1+L} hueco${L?'s':''} en las colas de obras y de naves de cada planeta.`,
e:L=>`+${Math.round(100*LVP.ee*L)} % de producción en todas las minas.`,
b:L=>`+${Math.round(100*LVP.bc*L)} % de capacidad de carga de las naves de saqueo.`,
a:L=>`+${Math.round(100*LVP.ar*L)} % de poder de ataque en saqueos.`,
f:L=>`−${Math.round(100*LVP.bf*L)} % de naves perdidas en un saqueo fallido.`,
r:L=>`Desgaste del botín por saqueo: ×${infN(LVP.rt[0]+LVP.rt[1]*L)}.`,
v:L=>L?'Puedes construir el Acorazado (requiere Astillero de nivel 4).':'',
i:L=>L?`Cada colonizador puede llevar hasta ${fmt(cvAt(L))} de cada recurso.`:'',
h:L=>`Reparaciones un ${Math.round(100*LVP.mt*L)} % más rápidas.`,
s:L=>`Éxito de cada explorador: ${Math.round(100*(LVP.xb+LVP.xs*L))} % base. Hallazgos al explorar con éxito: ${Math.round(100*(LVP.ev[0]+LVP.ev[1]*L))} % (de ellos, ${LVP.pi[0]-LVP.pi[1]*L} % son piratas).`};
/* Qué desbloquea alcanzar el nivel L de una tecnología ('' si nada). */
const INUT={j:L=>`Lotes de ×${LVT.k(LVP.sb[L-1][0])} en el Astillero.`,
p:L=>(L===1?'La sección Colonización del Puerto. ':'')+`Planetas a distancia ${2*L+1}-${2*L+2}.`+(L%2===0&&L<=6?` Junto a Colonización ${L}, Convoyes de colonización nivel ${L/2}.`:''),
c:L=>L%2===0&&L<=6?`Junto a Propulsión ${L}, Convoyes de colonización nivel ${L/2}.`:'',
n:L=>L===1?'Los Hangares pueden conectar colonias a la red.':'',
x:L=>L===1?'La sección Comercio de Imperio.':'',
d:L=>`Murallas y Torretas láser, niveles ${2*L-1}-${2*L}.`,
l:L=>`Almacén y Fábrica de drones, niveles ${2*L-1}-${2*L}.`+(L===1?' Y la sección Colas de Imperio.':''),
y:L=>L===1?'La sección Saqueos del Puerto.':'',
v:L=>L===1?'El Acorazado (con Astillero de nivel 4).':'',
b:L=>L===5?'Cuenta para Ingeniería naval.':'',a:L=>L===5?'Cuenta para Ingeniería naval.':'',
f:L=>L===3?'Cuenta para Ingeniería naval.':'',r:L=>L===3?'Cuenta para Ingeniería naval.':''};
/* Tecnologías (y niveles) que pasan a poder subirse al llegar a L en la tecnología k (sale de TDEP de rules.js; Convoyes e Ingeniería naval ya tienen su texto en INUT). */
const infoUnD=(k,L)=>{const a=[];for(const j in TDEP){if('iv'.indexOf(j)>=0)continue;const r=TDEP[j].find(([x])=>x===k);if(!r)continue;const ns=[];for(let n=1;n<=T[j].max;n++)if(r[1](n)===L)ns.push(n);if(ns.length)a.push(T[j].n+(ns.length>1?` niveles ${ns[0]}-${ns[ns.length-1]}`:` nivel ${ns[0]}`))}return a.length?'Permite subir: '+a.join(', ')+'.':''};
/* Qué desbloquea el nivel L de un edificio: recorre los requisitos (RQ) del resto de edificios y apunta los que pasan de no cumplirse a cumplirse al subir de L-1 a L. */
function infoUnB(p,k,L){if(L<1||k==='z')return'';const pf=B[k].n+' ',b0={...p.b,[k]:L-1},b1={...p.b,[k]:L},g={};
for(const j in B){if(j===k||j==='r'||(B[j].mo&&!p.mn))continue;const lim=maxL(p,j),ts=[];for(let t=1;t<=lim;t++)if(RQ(p,j,t,b0).some(x=>x.startsWith(pf))&&!RQ(p,j,t,b1).some(x=>x.startsWith(pf)))ts.push(t);
if(ts.length){const r=ts.length===lim&&lim>1?'todos los niveles':ts.length>1?`niveles ${ts[0]}-${ts[ts.length-1]}`:`nivel ${ts[0]}`;(g[r]=g[r]||[]).push(B[j].n)}}
return Object.entries(g).map(([r,a])=>`${a.join(', ')}: ${r}`).join(' · ')}
const infoBox=(t,d,u,r)=>`<div style="border-top:1px solid var(--ln);margin-top:10px;padding-top:6px"><b>${t}</b><p>${d}</p><p>${gly('unlock')} ${u||'Nada nuevo.'}</p>${r?`<p>${gly('lock')} Para subirlo: ${r}</p>`:''}</div>`;
function infoOpen(img,name,sub,lore,sum,boxes){const m=$('#md');m.style.display='flex';
m.innerHTML=`<div class=card style="width:100%;max-width:420px;max-height:85vh;overflow:auto"><div class=big>${img}</div><div style="text-align:center"><b style="font-size:18px">${name}</b><div class=st>${sub}</div></div><p style="color:var(--tx);line-height:1.5;margin:10px 0 6px">${lore}</p><p class=st style="margin:0">${sum}</p>${boxes}<button class="go mbt mcl" style="margin-top:12px" onclick="closeM()">Cerrar</button></div>`;m.firstChild.scrollTop=0}
Object.assign(INLB,{n:'Bajo el polvo gris de la luna hay vetas que la colonia no podía alcanzar desde abajo. Unas pocas máquinas y mucha paciencia las convierten en más metal, cristal y gas.',e:'Lanzar desde la luna cuesta menos que despegar del planeta. Un muelle de raíles y contrapesos ahorra distancia a cada misión que sale de la colonia.',b:'Excavado en roca, lejos de los rebeldes y de las manos largas del enemigo. Lo que se guarda aquí no se lo lleva nadie.',i:'Un plato orientado al vacío, sin atmósfera que moleste. Desde la luna se ve venir lo que el planeta aún no sabe que le espera.',j:'Silencio, gravedad baja y ningún vecino. Un laboratorio donde las ideas se pueden cuidar de a una más.'});
/* maravillas (textos a aprobar) */
Object.assign(INLB,{f:'Un horno del tamaño de una ciudad, alimentado sin descanso. Todo lo que la colonia arranca al planeta pasa por sus crisoles y sale multiplicado.',q:'Salas sin fin donde se guarda todo lo que tu pueblo ha aprendido. Aquí ninguna pregunta se empieza desde cero.',x:'Una fortaleza anclada en la luna, con los cañones vueltos al vacío. Quien quiera la colonia tendrá que pasar antes bajo ella.',y:'Cúpulas con un bosque de cada mundo que habéis pisado. La gente pasea, discute y olvida por qué quería rebelarse.'});
Object.assign(INEB,{f:()=>`+${LVT.p(LVP.wd.f-1)} % de producción en esta colonia.`,q:()=>`Investigaciones un ${LVT.p(1-LVP.wd.q)} % más cortas en esta colonia.`,x:()=>`+${LVT.p(LVP.wd.x-1)} % de defensa en esta colonia.`,y:()=>`−${LVP.wd.y[0]} de rebelión hacia la que tiende ${scV('mat',0)?'':` y cultura ×${LVP.wd.y[1]}`} en esta colonia.`});
Object.assign(INEB,{n:L=>`Suma ${LVP.lu[0]} puntos al bonus de la mina lunar en metal, cristal y gas (hasta un ${LVP.lm[0]+LVP.lu[0]} %).`,e:L=>`Las misiones que salen de esta colonia recorren ${LVP.lu[1]} anillo menos que sin el muelle (${LVP.lm[1]+LVP.lu[1]} en total con la luna).`,b:L=>`Se salva el ${LVT.p(LVP.lu[2])} % de lo que roban en ataques rebeldes y contraataques.`,i:L=>`Suma ${LVT.p(LVP.lu[3])} puntos al preaviso de tormentas solares y meteoritos (el tope del preaviso sigue en ${LVT.p(LVP.vg[1])} %).`,j:L=>`Añade ${LVP.lu[4]} hueco a la cola de investigación de esta colonia (${RQN+LVP.lu[4]} en total).`});
function infoB(k,act){const p=P(SP);if(!p||!B[k])return;const L=p.b[k],mx=maxL(p,k),dm=p.dm&&p.dm.includes(k),eff=l=>l||'zacmg'.includes(k)?INEB[k](l,p,infQ(p,k,l)):'Aún sin efecto.';
let h=infoBox(`Nivel actual (${L})`,(dm?gly('warn')+' '+dmTx(p,k)+'. ':'')+eff(L),infoUnB(p,k,L));
h+=L<mx?infoBox(`Nivel siguiente (${L+1})`,eff(L+1),infoUnB(p,k,L+1),RQ(p,k,L+1).join(', ')):'<p class=st style="margin-top:10px">Nivel máximo en este planeta.</p>';
infoOpen(bic(k,L,dm,p.id),B[k].n,`Nivel ${L}/${mx} · ${U(p.id).name}`,INLB[k]||'',B[k].d+reqTxt(k),h);if(act)infoBtns(p,k)}
/* Ficha abierta desde «Ver colonia» (act): reparar, cancelar, acelerar y desmantelar, con las mismas funciones que la tarjeta de Colonia; se rehace solo si cambia el estado del edificio */
let IBK=null,IBT=0;
const infoOn=()=>!!$('#inb')&&$('#md').style.display!=='none';
const infoSg=(p,k)=>JSON.stringify([p.id,p.b[k],p.dm.includes(k),p.q&&[p.q.k,p.q.rep,p.q.acc],p.bq,p.dm.includes(k)?'':dbWhy(p,k)]);
function infoAct(p,k){if(p.oc)return'';if(!p.dm.includes(k))return dbEx(p,k);
const ra=p.q&&p.q.rep&&p.q.k===k,rqi=(p.bq||[]).find(it=>it.rep&&it.k===k),cr=repC(p,k),c=ra?(p.q.acc?null:cr):rqi?rqi.c:cr,fl=used(p)>=slots();
const st=ra?`<p class=st>Reparándose · <span data-end="${p.q.end}"></span></p>`:rqi?'<p class=st>En cola de reparación</p>':'';
const bt=ra?`<div class=row style="gap:8px;margin-top:8px"><button class=go style="background:#ff8a8a" onclick="cancelRR('${k}')">Cancelar</button>${rpAcc(p)}</div>`:rqi?`<button class="go nw" style="margin-top:8px;background:#ff8a8a" onclick="cancelRR('${k}')">Cancelar</button>`:`<button class="go nw" style="margin-top:8px" ${fl?'disabled data-off=1':`data-cost='${JSON.stringify(cr)}'`} onclick="repair('${k}')">${fl?aR('Reparar',`Cola llena (${used(p)}/${slots()})`):'Reparar'}</button>`;
return`${st}<div class=chs${rqi?' style="opacity:.45"':''}>${c?(rqi?chipsS(c):chips(c)):''}<i class=ch>${gly('clock')} ${fmtT(repT(p,k))}</i></div>${bt}`}
function infoBtns(p,k){const e=document.createElement('div');e.id='inb';e.setAttribute('onclick','infoRef()');e.innerHTML=infoAct(p,k);if(e.innerHTML)e.style.margin='10px 0';const c=$('#md>.card');c.querySelector(':scope>p').before(e);
if(p.q&&p.q.rep&&p.q.k===k)c.querySelector('.big').innerHTML=prg(bic(k,p.b[k],false,p.id),p.q.end,repT(p,k));
IBK={k,id:p.id,s:infoSg(p,k)};if(!IBT)IBT=setInterval(()=>{if(!S||!infoOn()){clearInterval(IBT);IBT=0;return}infoRef()},1000);prgUpd();tick(1)}
function infoRef(){if(!infoOn())return;const p=P(SP);if(!p||p.id!==IBK.id){closeM();return}if(infoSg(p,IBK.k)===IBK.s)return;const y=$('#md>.card').scrollTop;infoB(IBK.k,1);$('#md>.card').scrollTop=y}
const infoBx=(t,a)=>`<div style="border-top:1px solid var(--ln);margin-top:10px;padding-top:6px"><b>${t}</b>${a.filter(Boolean).map(x=>x.startsWith('<div')?x:`<p>${x}</p>`).join('')}</div>`;
/* Modal de una nave del Astillero (la ⓘ de sus tarjetas): como infoB/infoT, pero sin niveles: cuántas tienes, lo que hacen con tus mejoras y lo que cuesta y exige construirla. Solo lectura. */
function infoS(t){const p=P(SP),d=SH[t];if(!p||!d)return;const hm=p.fl[t]||0,tt=statsFl(t),a=S.tech.a||0,b=S.tech.b||0,s=lv(p,'s');
const st=[`En este planeta: <b>${hm}</b> · en otros planetas o en vuelo: <b>${tt-hm}</b> · total: <b>${tt}</b>`];
if(d.pw)st.push(`Poder ${infN(d.pw*(1+LVP.ar*a))} · carga ${fmt(Math.round(d.cg*(1+LVP.bc*b)))} (con tus mejoras).`,`Si un saqueo falla, se pierde un ${Math.round(100*rdLost(1,t))} % de las naves de este modelo enviadas (con tu Blindaje).`);
if(t==='e')st.push(`Éxito por unidad: <b style="color:${semC(Math.round(100*exPc('x',0,1)),70,40)}">${Math.round(100*exPc('x',0,1))} %</b> en un planeta de dificultad 1 (con tu Espionaje); baja ${Math.round(100*LVP.xd)} puntos por cada punto más de dificultad.`);
if(t==='m')st.push(`Éxito por unidad: <b style="color:${semC(Math.round(100*exPc('c',0,1)),70,40)}">${Math.round(100*exPc('c',0,1))} %</b> en un planeta de dificultad 1 (con tu Colonización); baja ${Math.round(100*LVP.xd)} puntos por cada punto más de dificultad. Se gasta siempre al llegar.`);
if(t==='c')st.push(`Éxito por unidad: <b style="color:${semC(Math.round(100*exPc('c',0,1)),70,40)}">${Math.round(100*exPc('c',0,1))} %</b> en un planeta de dificultad 1 (con tu Colonización); baja ${Math.round(100*LVP.xd)} puntos por cada punto más de dificultad.`,cvMax()?`Puede llevar hasta ${fmt(cvMax())} de cada recurso (Convoyes de colonización).`:'Sin Convoyes de colonización no lleva recursos.');
const bd=[`<div class=chs>${chipsS(d.b)}${d.cu?cuCh(d.cu):''}<i class=ch>${gly('clock')} ${fmtT(tS(t,p))}</i></div>`,`Astillero nivel ${d.s} (tienes ${s}).`,shUn(t)?gly('unlock')+' Disponible para construir.':gly('lock')+' '+shUnT(t)];
infoOpen(sic(t),d.n,`Astillero nivel ${d.s}`,INLS[t]||'',d.d,infoBx('Tu flota',st)+infoBx('Construirla en este planeta',bd))}
function infoT(k){const p=P(SP),L=S.tech[k],mx=T[k].max,eff=l=>l||'pcmqxrs'.includes(k)?INET[k](l)||'Aún sin efecto.':'Aún sin efecto.',un=l=>l<1?'':[INUT[k]?INUT[k](l):'',infoUnD(k,l)].filter(Boolean).join(' ');
let h=infoBox(`Nivel actual (${L})`,eff(L),un(L));
if(L<mx){const nl=k==='h'?Math.max(3,L+1):L+1,lb=lv(p,'l');h+=infoBox(`Nivel siguiente (${L+1})`,eff(L+1),un(L+1),[lb<nl?`Laboratorio nivel ${nl} (tienes ${lb})`:'',trq(k,L).replace(/^Requiere /,'')].filter(Boolean).join(' · '))}
else h+='<p class=st style="margin-top:10px">Nivel máximo.</p>';
infoOpen(tic(k),T[k].n,`Nivel ${L}/${mx}`,INLT[k]||'',T[k].d,h)}