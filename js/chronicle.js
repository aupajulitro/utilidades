/* chronicle.js — Libro de crónicas: los grandes hitos del imperio (primera colonia, primera luna, el Arca…) con su fecha, y el relato épico que se compone al pintarlos, en un libro de páginas de piedra o cristal que se abre desde el icono de la cabecera (`openChron`) y desde una entrada de Imperio → Eventos (`crView`).
 * Lee/Escribe: S.cr [{k,t,p?}] (hito, ms de cuando ocurrió o 0 si se dedujo de una partida antigua, id de planeta o zona) y S.crn [k] (páginas sin leer: `crChk` las añade al escribirlas en vivo y `crDraw` las quita al verlas); solo lee el resto de S. La llaman advance (engine, `crChk`), prep (storage, `crPrep`), render (cabecera) e histView (history, `crView`). Estado de sesión: CRI (página abierta), CRM (hitos con imagen), CRP, CRT (gesto); nada de eso se guarda.
 * NO debe: guardar prosa en S (el texto se compone al leer), tocar colas, recursos, reglas ni localStorage. Textos épicos: a aprobar. */
const crN=id=>{if(!Number.isInteger(id))return'';try{const u=U(id);return u&&u.name?escH(u.name):''}catch(e){return''}},
crI=(k,e)=>{const h=S.hist.find(x=>x.k===k&&(!e||x.e===e));return h?{p:h.pid,t:h.t}:0},
crP=f=>{const p=S.cs.find(f);return p?{p:p.id}:0},
crV=nt=>{const k=Object.keys(S.sm||{}).find(k=>!!S.sm[k].nt===!!nt);return k?{p:+k.slice(1)}:0};
/* Hito: [clave, título, condición () → falsy o {p?,t?}, recuerdo n → frase para el puente, variantes de texto n → frase]; el orden de la lista es el de las partidas antiguas (sin fecha) */
const CRH=[
['col','El segundo hogar',()=>S.cs.length>1&&{p:S.cs[1].id},n=>`la fundación de ${n}`,[
n=>`Una nave cruzó el vacío y echó anclas en ${n}. Donde solo hubo roca y silencio se encendieron las primeras luces: el Hogar dejó de estar solo.`,
n=>`Los colonos pisaron ${n} con las botas aún frías de la travesía. Clavaron su bandera en el polvo y juraron que aquel mundo también sería suyo.`]],
['red','El hilo invisible',()=>crP(p=>p.nj),n=>`la red que unió a ${n}`,[
n=>`Entre ${n} y el Hogar se tendió un hilo invisible. Desde entonces los almacenes respiraron a una sola voz y ningún mundo pasó hambre en soledad.`,
n=>`La red cobró vida en ${n}: lo que uno guardaba, todos lo compartían.`]],
['lab','La llama del saber',()=>crP(p=>p.b.l>0),n=>`el primer laboratorio`,[
n=>`Se encendió el primer laboratorio y, con él, la costumbre de preguntar. Los sabios trazaron sus primeras ecuaciones en la penumbra.`,
n=>`Entre probetas y mapas estelares nació el Laboratorio. La curiosidad tuvo por fin un lugar donde vivir.`]],
['ast','Del polvo, las naves',()=>crP(p=>p.b.s>0),n=>`el primer astillero`,[
n=>`El primer astillero abrió sus compuertas y el humo de la forja subió hacia el cielo. Lo que fue sueño empezó a tener casco y motores.`,
n=>`Sonaron los martillos en el astillero y el imperio supo que ya no estaba atado al suelo.`]],
['uni','Flores en la piedra',()=>crP(p=>p.b.u>0||p.b.o>0||p.b.k>0),n=>`el despertar de la cultura`,[
n=>`Entre muros de metal surgió algo que no se podía pesar: aulas, plazas y fiestas. Los colonos descubrieron que también se vive de canciones.`,
n=>`La cultura echó raíces, y con ella la certeza de que el imperio sería recordado por algo más que sus naves.`]],
['pla','Un mundo con nombre',()=>{const i=S.known.find(x=>x!==0);return i!=null&&{p:i}},n=>`la visita a ${n}`,[
n=>`Los exploradores pusieron nombre a ${n} y lo anotaron en los mapas. Un punto más del cielo dejó de ser misterio.`,
n=>`${n} dejó de ser un destello lejano: ya tenía cartas, rutas y un lugar en las historias.`]],
['zon','Más allá del horizonte',()=>S.fg.length>0&&{p:S.fg[0]},n=>`la exploración de ${n}`,[
n=>`El primer explorador volvió de ${n} con los ojos llenos de estrellas nuevas. El mapa dejó de ser un círculo y se convirtió en promesa.`,
n=>`${n} se desveló ante los viajeros: allí donde todo era niebla aparecieron caminos.`]],
['zon5','El mapa se ensancha',()=>S.fg.length>4&&{p:S.fg[4]},n=>`el descubrimiento de ${n}`,[
n=>`Con ${n} sumaron cinco las regiones sacadas de la niebla. Los cartógrafos pidieron más tinta y los capitanes, más rumbos.`,
n=>`Cinco regiones conocidas y todavía quedaba cielo: ${n} confirmó que el universo no tenía prisa por acabarse.`]],
['col3','Tres soles',()=>S.cs.length>2&&{p:S.cs[2].id},n=>`el tercer mundo, ${n}`,[
n=>`Con ${n} fueron tres los mundos que alzaron sus luces. Ya no se hablaba de un puesto perdido, sino de un pueblo que echaba raíces entre las estrellas.`,
n=>`${n} se unió a los demás y los cronistas empezaron a contar los mundos con los dedos de una mano.`]],
['col5','Cinco estrellas en la mano',()=>S.cs.length>4&&{p:S.cs[4].id},n=>`la fundación de ${n}`,[
n=>`Cuando ${n} encendió sus fuegos, el imperio abarcaba cinco mundos. Los viejos mapas se quedaron cortos y hubo que dibujar otros nuevos.`,
n=>`Cinco mundos y cinco banderas: ${n} cerró la mano del imperio, y la mano se hizo puño.`]],
['riv','No estamos solos',()=>S.rk.length>0&&{p:S.rk[0]},n=>`el hallazgo de ${n}`,[
n=>`Entre el polvo estelar se alzó un puesto ajeno: ${n}. Alguien más había mirado hacia las estrellas, y no todos venían en son de paz.`,
n=>`Los instrumentos detectaron vida en ${n}. El imperio supo que el cielo tenía vecinos, y que los vecinos tenían banderas.`]],
['cor','Velas negras',()=>(S.cnt.cor|0)>0&&{},n=>`los primeros corsarios`,[
n=>`Salieron del astillero los primeros corsarios, ligeros y hambrientos. Las rutas del imperio ganaron guardianes… y también depredadores.`,
n=>`Se botó al primer corsario. Su sombra fue corta, pero su leyenda ya empezaba.`]],
['sac','El primer botín',()=>(S.cnt.sac|0)>0&&{p:S.cnt.sacT[0]},n=>`el saqueo de ${n}`,[
n=>`Los corsarios cayeron sobre ${n} y regresaron con las bodegas llenas. Por primera vez el imperio supo que también era capaz de tomar.`,
n=>`Tras el saqueo de ${n}, las bodegas olían a metal ajeno. Los cronistas dudaron entre llamarlo hazaña o pecado.`]],
['sac10','Azote de las estrellas',()=>(S.cnt.sac|0)>9&&{},n=>`las diez incursiones victoriosas`,[
n=>`Diez veces atacaron los corsarios y diez veces volvieron con el botín. Los puestos rivales empezaron a cerrar sus puertas al ver una vela en el horizonte.`,
n=>`La fama de la flota corrió de puesto en puesto: diez asaltos y ninguna duda.`]],
['reb','El pueblo alza la voz',()=>crI('a'),n=>`la revuelta en ${n}`,[
n=>`En ${n} estalló la revuelta. Los muros resistieron, pero quedó claro que gobernar es más que mandar: hay que escuchar.`,
n=>`Gritos y chispas en ${n}: los rebeldes golpearon donde dolía. El imperio aprendió que el descontento también tiene puños.`]],
['cx','La venganza llega del cielo',()=>crI('c'),n=>`el contraataque de los puestos rivales`,[
n=>`Los saqueados no olvidaron. Una flota rival cayó sobre ${n} para cobrar sus deudas con intereses.`,
n=>`El eco de los saqueos volvió convertido en fuego: los rivales contraatacaron y el imperio probó su propia medicina.`]],
['ano','Una grieta en el cielo',()=>crI('x','ano'),n=>`la anomalía descubierta`,[
n=>`Los exploradores hallaron una anomalía que hacía cantar a los instrumentos. Las minas respiraron con una fuerza que nadie supo explicar.`,
n=>`Un resplandor sin nombre brotó del vacío: la anomalía. Quien la tocó juró que oía la música de las esferas.`]],
['rui','Voces de piedra',()=>crI('x','rui'),n=>`las ruinas halladas`,[
n=>`Entre el polvo aparecieron ruinas de una civilización anterior. Los sabios copiaron sus grabados sin atreverse a leerlos en voz alta.`,
n=>`Bajo el polvo dormían ruinas antiguas. El imperio comprendió que no era el primero en soñar con las estrellas.`]],
['pir','Bandera sin patria',()=>crI('x','pir'),n=>`la emboscada pirata`,[
n=>`Donde se esperaba un hallazgo había una emboscada: los piratas habían olido el botín. La travesía costó sangre, pero dejó una lección.`,
n=>`Los piratas surgieron de la sombra. Desde ese día los capitanes miran dos veces cada pecio.`]],
['vis','Mercaderes del vacío',()=>crI('v'),n=>`la visita de los mercaderes`,[
n=>`Una nave desconocida pidió permiso para atracar: eran mercaderes de rutas lejanas. Trajeron noticias, especias y la certeza de que el comercio también conquista.`,
n=>`Los primeros mercaderes llegaron con las bodegas llenas de maravillas. El puerto, por fin, olió a mundo.`]],
['tra','Rutas del comercio',()=>(S.cnt.trd|0)>0&&{},n=>`el primer trato`,[
n=>`Se selló el primer trato comercial y las bodegas cambiaron de dueño sin una sola bala. La paz, descubrió el imperio, también rinde dividendos.`,
n=>`Las naves de carga volvieron colmadas de lo que no se había producido. Así empezó el oficio de comerciar.`]],
['ref','Las puertas abiertas',()=>(S.cnt.ref|0)>0&&{},n=>`la acogida de los refugiados`,[
n=>`Una nave de refugiados pidió asilo y el imperio abrió sus puertas. Los recién llegados trajeron manos, historias y una deuda de gratitud.`,
n=>`Acoger a los que huían fue una decisión difícil y hermosa. Los refugiados se quedaron, y con ellos creció el imperio.`]],
['bw','El arte de la guerra',()=>(S.tech.w|0)>0&&{},n=>`el mando militar`,[
n=>`Se abrió el mando militar y los estrategas dibujaron planes sobre mesas de metal. La guerra dejó de ser un impulso para convertirse en ciencia.`,
n=>`Los generales por fin tuvieron escuela. El imperio aprendió a pelear con la cabeza antes que con el puño.`]],
['bo','La mano que cuenta',()=>(S.tech.o|0)>0&&{},n=>`la gestión económica`,[
n=>`Los contables tomaron la palabra y el imperio supo cuánto valía cada tornillo. La gestión económica hizo del metal una música ordenada.`,
n=>`Nació la gestión económica: los almacenes dejaron de ser montones y se volvieron arte.`]],
['bz','Hacia lo desconocido',()=>(S.tech.z|0)>0&&{},n=>`el programa de expansión`,[
n=>`El programa de expansión abrió mapas nuevos y rutas largas. El imperio dejó de esperar al futuro y salió a buscarlo.`,
n=>`Los navegantes recibieron su programa de expansión: ya no se trataba de llegar, sino de quedarse.`]],
['erd','Peticiones de los vasallos',()=>crI('e'),n=>`el primer encargo de un vasallo`,[
n=>`Un vasallo envió un mensajero con una petición. Gobernar, comprendió el imperio, es también saber hacer favores.`,
n=>`Llegó el primer encargo desde un mundo sometido. Cumplirlo o no sería ya una decisión de estado.`]],
['tit','El primer vasallo',()=>crV(0),n=>`la sumisión de ${n}`,[
n=>`${n} se arrodilló ante la bandera del imperio y pasó a ser un puesto títere. El tributo empezó a fluir, y con él, la sombra de la corona.`,
n=>`Cayó ${n}, y con su caída nació el primer vasallo. Se juró lealtad entre inciensos y una buena dosis de miedo.`]],
['nat','Pueblos que despiertan',()=>crV(1),n=>`la civilización de ${n}`,[
n=>`Los misioneros llegaron a ${n} y los nativos escucharon. Un pueblo entero abrió los ojos a un cielo más grande y juró fidelidad.`,
n=>`En ${n} amaneció algo nuevo: la civilización. Los nativos aprendieron el idioma del imperio y le ofrecieron su tributo.`]],
['ava','Una bandera en la frontera',()=>{const k=Object.keys(S.av||{})[0];return k?{p:1000+ +k.slice(1)}:0},n=>`el puesto de avanzada en ${n}`,[
n=>`El imperio clavó un puesto de avanzada en ${n}. Donde no había nada se alzó una torre, y la zona pasó a llevar su nombre.`,
n=>`${n} vio levantarse un puesto de avanzada: pequeño, tosco y suficiente para reclamar el cielo que lo rodeaba.`]],
['pol','La forma de gobernar',()=>crP(p=>p.pl&&p.pl.k),n=>`la política de ${n}`,[
n=>`${n} adoptó su primera política. Entre decretos y debates se decidió qué clase de mundo quería ser.`,
n=>`En ${n} se escribió la primera ley de gobierno. Ya no se mandaba a ciegas: se mandaba con rumbo.`]],
['gov','Una mano firme',()=>crP(p=>p.gv&&p.gv.a&&p.gv.a.length),n=>`el primer gobernador`,[
n=>`Un gobernador tomó las riendas de ${n}. Con él, el imperio aprendió a delegar sin perder el hilo.`,
n=>`${n} tuvo por fin quien le diera nombre y orden: el primer gobernador juró cuidar de su gente.`]],
['art','La primera reliquia',()=>(S.af||[]).length>0&&{},n=>`el primer artefacto`,[
n=>`Entre los restos se halló un artefacto de origen incierto. Pesaba poco y brillaba mucho: la primera pieza de una historia más vieja que el imperio.`,
n=>`Unas manos cuidadosas sacaron una reliquia de entre los escombros. Todo el que la veía callaba.`]],
['lun','Una luna entre los escombros',()=>crP(p=>p.mn),n=>`la luna de ${n}`,[
n=>`De los restos de la batalla brotó una luna sobre ${n}. Lo que fue ruina se hizo faro y la noche dejó de ser del todo oscura.`,
n=>`Los escombros se fundieron y ${n} ganó una luna. Los poetas dijeron que el cielo había querido cicatrizar la herida.`]],
['lxd','Huellas en la luna',()=>crP(p=>p.mn&&lxDone(p)),n=>`la expedición lunar de ${n}`,[
n=>`La expedición lunar de ${n} cumplió su último paso. Bajo el polvo gris aguardaban cimientos para quien se atreviera a construir.`,
n=>`Paso a paso, la luna de ${n} abrió sus puertas a la civilización.`]],
['inc','El cielo se oscurece',()=>crI('i'),n=>`la incursión alienígena`,[
n=>`Del fondo del cielo llegaron formas que nadie había nombrado. La incursión alienígena ensombreció las zonas y las minas trabajaron con miedo.`,
n=>`Los instrumentos chillaron: algo ajeno cruzaba la frontera. Comenzó la incursión y, con ella, la hora de los valientes.`]],
['ivw','Los invasores se retiran',()=>crI('i','ivw'),n=>`la victoria sobre la incursión`,[
n=>`El último punto de la incursión se apagó. Los alienígenas se desvanecieron como habían llegado y el cielo, por fin, volvió a ser de los vivos.`,
n=>`La flota aplastó la incursión. Se dice que aquella noche nadie durmió, pero por una vez fue de alegría.`]],
['art6','La mitad de un enigma',()=>(S.af||[]).length>5&&{},n=>`la mitad del archivo de reliquias`,[
n=>`Seis artefactos reposaban ya en el Archivo. Cada uno susurraba su parte de un secreto que empezaba a tener forma.`,
n=>`Seis reliquias formaron un círculo y, por un instante, las luces del Archivo parecieron respirar.`]],
['art12','El Archivo completo',()=>(S.af||[]).length>11&&{},n=>`el archivo de reliquias completo`,[
n=>`Doce reliquias, doce voces, un mismo canto. El Archivo quedó completo y se dice que, por un instante, los muros recordaron a sus constructores.`,
n=>`Cuando la última pieza ocupó su sitio el Archivo cantó. Los sabios lloraron sin saber por qué.`]],
['log','El imperio es reconocido',()=>Object.values(S.ob||{}).some(v=>v>0)&&{},n=>`el primer logro del imperio`,[
n=>`El imperio recibió su primer reconocimiento. Era un pequeño honor, pero los cronistas escribieron su fecha en letras grandes.`,
n=>`Se alcanzó el primer logro. Nada cambió, salvo la certeza de que se podía llegar más lejos.`]],
['ark0','Se pone la primera piedra',()=>arkN()>0&&{},n=>`el inicio del Arca`,[
n=>`Se puso la primera piedra del Arca. Todo el imperio miró hacia el Hogar: había empezado la obra de las obras.`,
n=>`Un nuevo casco brotó en el Hogar. Era solo una cuaderna, pero ya se la llamaba Arca.`]],
['ark5','El Arca a medio camino',()=>arkPct()>=50&&{},n=>`el Arca a medio construir`,[
n=>`El Arca ya era la mitad de sí misma. Sus costillas se elevaban hacia el cielo y los niños la señalaban sin saber que era su futuro.`,
n=>`Mitad acero, mitad esperanza: el Arca dominó el horizonte del Hogar.`]],
['ark','El Arca',()=>arkDone()&&{},n=>`el Arca completada`,[
n=>`El Arca quedó terminada. Sus motores despertaron, su coraza refulgió y el imperio comprendió que había construido algo mayor que sí mismo.`,
n=>`La última cuaderna del Arca cayó en su sitio. Fue el fin de una obra y quizá el comienzo de un éxodo.`]],
['por','Un Arca en cada mundo',()=>arkDone()&&(c=>c.length>1&&c.length>=1+T.c.max&&c.every(p=>!p.id||p.b.r>0)&&{})(S.cs.filter(p=>!p.oc)),n=>`los portales al Arca en todas las colonias`,[
n=>`Cada colonia del imperio abrió su Portal al Arca. Desde el último mundo hasta el primero, todos quedaron unidos bajo una misma sombra de acero y una misma esperanza.`,
n=>`Se encendió el último Portal y no quedó ninguna colonia sin el suyo. El imperio entero miraba al Arca como quien mira a casa.`]],
['aiv','La caída del Dominio Vorn',()=>S.ia===1&&S.ai&&S.ai.dv>0&&{t:S.ai.dv},n=>`la caída del ${LVP.ai.n}`,[
n=>`El ${LVP.ai.n} perdió su última colonia y su último puesto. Sus naves, sin puerto al que volver, se apagaron una a una y el emblema rojo desapareció del mapa para siempre.`,
n=>`Cayó el último bastión del ${LVP.ai.n}. Los cronistas anotaron la fecha con tinta firme: el imperio ya no tenía rival.`]]
];
const crD=k=>CRH.find(h=>h[0]===k),
crTot=()=>CRH.filter(h=>h[0]!=='aiv'||S.ia===1).length,
crHs=s=>{let h=7;for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h},
crDt=t=>t?new Date(t).toLocaleString('es-ES',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'}):'Fecha perdida en los archivos';
/* Icono de GLY de cada hito para el marco de la página mientras no exista img/chronicle/<clave>.webp */
const CRG={col:'planet',red:'net',lab:'research',ast:'ship',uni:'culture',pla:'planet',zon:'fog',zon5:'map',col3:'city',col5:'city',riv:'raid',cor:'shipm',sac:'raid',sac10:'raid',reb:'warn',cx:'shield',ano:'anomaly',rui:'city',pir:'raid',vis:'cargo',tra:'cargo',ref:'refugee',bw:'tgw',bo:'tgo',bz:'tgz',erd:'errand',tit:'puppet',nat:'native',ava:'outpost',pol:'govern',gov:'govern',art:'relic',lun:'moon',lxd:'moon',inc:'alien',ivw:'shield',art6:'relic',art12:'relic',log:'reward',ark0:'ark',ark5:'ark',ark:'ark',por:'ark',aiv:'alien'};
let CRI=0,CRP=0,CRT=0;const CRM=new Set();
/* Anota los hitos cumplidos que aún no están (la llama advance cada segundo); `back` = deducción de una partida antigua: sin fecha (0) salvo lo que sale del historial, y sin aviso */
function crChk(now,back){try{const a=S.cr||(S.cr=[]);for(const h of CRH){if(a.some(e=>e.k===h[0]))continue;const r=h[2]();if(!r)continue;const e={k:h[0],t:r.t||(back?0:now)};if(Number.isInteger(r.p))e.p=r.p;a.push(e);dirty=true;if(!back){(S.crn||(S.crn=[])).push(h[0])}if(!back)toast('Nueva página en el Libro de crónicas: '+h[1])}}catch(x){console.warn('crChk',x)}}
/* Sanea S.cr y S.crn al cargar (la llama prep): descarta lo mal formado y repetido (S.crn, lo que no esté en S.cr) y, si S.cr no existía, deduce los hitos ya cumplidos (sin páginas sin leer) */
function crPrep(){const o=Array.isArray(S.cr),a=[];if(o)for(const e of S.cr)if(e&&crD(e.k)&&!a.some(x=>x.k===e.k)&&isFinite(+e.t)&&+e.t>=0){const r={k:e.k,t:Math.floor(+e.t)};if(Number.isInteger(e.p))r.p=e.p;a.push(r)}S.cr=a.slice(0,CRH.length);S.crn=(Array.isArray(S.crn)?S.crn:[]).filter((k,i,x)=>x.indexOf(k)===i&&S.cr.some(e=>e.k===k));if(!o)crChk(0,1)}
/* Texto de una página: puente con el hito anterior (por orden de fecha) y una variante del hito, elegida con una semilla fija para que no cambie al repintar */
function crTx(e,pv){const h=crD(e.k),n=crN(e.p)||'un mundo lejano';let s=h[4][crHs(e.k+(e.p||0))%h[4].length](n);if(pv){const r=crD(pv.k)[3](crN(pv.p)||'un mundo lejano');s=[`Tras ${r}, la historia no se detuvo.`,`Pasado ${r}, los cronistas pasaron la página.`,`Con ${r} aún fresco en la memoria, el imperio siguió adelante.`][crHs(e.k+'b')%3]+' '+s}return s}
const crOrd=()=>(S.cr||[]).filter(e=>crD(e.k)).sort((x,y)=>(x.t||0)-(y.t||0)||CRH.indexOf(crD(x.k))-CRH.indexOf(crD(y.k)));
/* Páginas del libro: una por hito {e,pv} en orden cronológico y, si faltan hitos o no hay ninguno, una última de cristal apagado {z: cuántos faltan} */
function crPgs(){const a=crOrd(),f=Math.max(0,crTot()-a.length),r=a.map((e,i)=>({e,pv:a[i-1]}));if(f||!r.length)r.push({z:f});return r}
function crPg(g){if(g.z!=null)return `<div class="crp cr0"><div class=crda>Páginas en blanco</div><div class=crt>Lo que aún no ha ocurrido</div><div class=crf>${gly('chron',44,'#8fa3c8')}</div><div class=crx>${g.z>1?'Quedan '+g.z+' páginas':g.z?'Queda 1 página':'Todo está escrito'} por escribir. La historia continúa: cada hito que logres aparecerá aquí, en su sitio.</div></div>`;
const e=g.e,k=e.k,im=CRM.has(k)?`<img src="img/chronicle/${k}.webp" alt="">`:gly(CRG[k]&&GLY[CRG[k]]?CRG[k]:'chron',44,'#e8a86a');
return `<div class=crp><div class=crda>${crDt(e.t)}</div><div class=crt>${crD(k)[1]}</div><div class=crf>${im}</div><div class=crx>${crTx(e,g.pv)}</div></div>`}
/* Pinta la página CRI en #crb (`d` = 'l' o 'r': sentido de la animación) y la da por leída (la quita de S.crn y, si era la última, el punto de la cabecera) */
function crDraw(d){const m=$('#crb');if(!m)return;const a=crPgs(),n=a.length;CRI=Math.max(0,Math.min(n-1,CRI));const g=a[CRI];
if(g.e&&(S.crn||[]).includes(g.e.k)){S.crn=S.crn.filter(k=>k!==g.e.k);dirty=true;if(!S.crn.length){const x=$('#crd');if(x)x.remove()}}
const un=S.crn||[];
m.innerHTML=`<div class="crw${d?' cr'+d:''}" ontouchstart="crTs(event)" ontouchend="crTe(event)">${crPg(g)}</div><div class=crdt>${a.map((x,i)=>`<i class="${x.e&&un.includes(x.e.k)?'un ':''}${i===CRI?'on':''}"></i>`).join('')}</div><div class=crnv><button onclick="crGo(-1)" ${CRI?'':'disabled'} aria-label="Página anterior">‹</button><span>${CRI+1} / ${n}</span><button onclick="crGo(1)" ${CRI<n-1?'':'disabled'} aria-label="Página siguiente">›</button></div><button class=crcl onclick="closeM()">Cerrar</button>`}
function crGo(d){const i=CRI+d;if(i<0||i>=crPgs().length)return;CRI=i;crDraw(d>0?'l':'r')}
/* Desliz horizontal sobre la página (≥ 50 px, claramente más horizontal que vertical, ≤ 800 ms); swipe.js no actúa con una modal abierta */
function crTs(e){const t=e.changedTouches[0];CRT={x:t.clientX,y:t.clientY,t:Date.now()}}
function crTe(e){if(!CRT)return;const t=e.changedTouches[0],dx=t.clientX-CRT.x,dy=t.clientY-CRT.y,ms=Date.now()-CRT.t;CRT=0;if(Math.abs(dx)>=50&&Math.abs(dx)>Math.abs(dy)*1.5&&ms<=800)crGo(dx<0?1:-1)}
/* Prueba una vez, al abrir el libro, qué ilustraciones img/chronicle/<clave>.webp existen; las que no, usan el icono de CRG */
function crProbe(){if(CRP)return;CRP=1;for(const h of CRH){const i=new Image();i.onload=()=>{CRM.add(h[0]);if($('#crb'))crDraw()};i.src='img/chronicle/'+h[0]+'.webp'}}
/* Abre el libro sobre #md (card #crc con #crb dentro, para no borrar la ✕ común) en la primera página sin leer o, si no hay, en la última escrita */
function openChron(){const m=$('#md'),a=crPgs(),un=S.crn||[];let i=a.findIndex(x=>x.e&&un.includes(x.e.k));if(i<0){i=a.length-1;if(i>0&&a[i].z!=null)i--}CRI=i;
m.innerHTML=`<div class=card id=crc><div class=crh>${gly('chron',20,'#e8a86a')} Libro de crónicas</div><div id=crb></div></div>`;m.style.display='flex';crProbe();crDraw()}
/* Entrada de Imperio → Eventos: abre el libro; punto verde si hay páginas sin leer */
function crView(){const a=crOrd();return `<div class=card style="cursor:pointer;margin-top:8px;border:1px solid #e8a86a55" onclick="openChron()"><div class=row><b>${gly('chron',18,'#e8a86a')} Libro de crónicas${(S.crn||[]).length?' <span class=crbd></span>':''}</b><span class=st>${a.length}/${crTot()} ›</span></div></div>`}
