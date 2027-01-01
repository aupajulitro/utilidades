/* godmode.js — Modo dios (solo pruebas, v212): se abre manteniendo pulsado el botón Colonia del menú inferior; contraseña global (hash en Firebase), interruptores (materiales infinitos, obras/investigaciones/naves y viajes instantáneos), forzar sucesos, sumar materiales a la red, construir o investigar todo, completar el Arca, vaciar recursos y volver a ocultar zonas sin colonia; ventana de altura fija con la colonia y los interruptores siempre arriba y el resto en acordeones.
 * Lee/Escribe: S (recursos, S.net, S.cu, p.lx (terminar el paso de la expedición lunar), p.lp (forzar una señal lunar), S.ct (control de zona de los títeres), S.dc y S.wc (completar o renovar los desafíos diarios y los retos semanales), S.mis (terminar ya todas las misiones) y S.gx (terminar el viaje del Arca o rehacer su relato), S.ark (completar el Arca), y lo que escriban evento/visitor/attack al forzarlos; con construir, investigar o vaciar, tras confirmar: p.b, p.dm, p.q, p.bq, p.lx, p.fl.e, S.tech, p.rq, p.rqq y los recursos; con «Ocultar zonas», una sola vez y tras confirmar: S.fg, S.known, S.rk, S.po, S.iv); Firebase juego_espacial_modo (solo la contraseña, nunca S). Los interruptores viven en variables de módulo: no se guardan.
 * NO debe: guardar nada en S ni en localStorage, definir reglas o fórmulas, ni aparecer en la guía. */
const GMS={inf:0,ins:0,trv:0},GMB=1e12,GMI=2e5,GMG='background:#26344f;color:var(--tx)';
const GMO=[['inf','Materiales infinitos'],['ins','Obras, investig. y naves al instante'],['trv','Viajes instantáneos']];
const GME=[['storm','Tormenta solar'],['sh1','Escudo activado 1 h'],['sh0','Escudo quitado'],['met','Meteorito'],['imp','Gran impacto'],['find','Hallazgo de recursos'],['tech','Hallazgo de tecnología'],['cul','Hallazgo cultural'],['oro','Edad de oro'],['vis','Visitantes'],['rf','Refugiados'],['re0','Ataque rebelde repelido'],['re1','Ataque rebelde con daños'],['cx0','Contraataque rival repelido'],['cx1','Contraataque rival con daños'],['inv','Incursión alienígena'],['ivw','Victoria sobre la incursión'],['po','Señal de interés'],['mc','Mercader errante'],['pa','Emboscada (un punto pasa a puesto pirata)'],['cad','Cadena de exploración'],['arcn','Completar el Arca'],['mn','Crear luna (colonia elegida)'],['lx','Terminar el paso lunar en curso'],['lp','Señal lunar (colonia elegida)'],['dc','Completar los desafíos de hoy'],['dn','Nuevos desafíos de hoy'],['er','Encargo de un vasallo'],['wc','Completar los retos de la semana'],['wn','Nuevos retos de la semana'],['af','Hallazgo de artefacto'],['sm','Someter el puesto más cercano'],['av','Puesto de avanzada más cercano'],['sa','Adelantar títeres 12 h'],['cu','Llenar la cultura'],['c1','Bajar el control de las zonas a 1'],['c10','Subir el control de las zonas a 10'],['nt','Civilizar el planeta más cercano'],['cr','Crónicas: quitar la última página y regenerarla'],['mi','Terminar misiones en vuelo y viaje del Arca'],['gxr','Arca: ver de nuevo el relato de la llegada'],['aiw','Victoria sobre la IA'],['ail','Tu derrota (finaliza la partida)'],['ais','Sondeo instantáneo (ella y tú)'],['ait','Un turno suyo'],['aik','Un ataque suyo'],['aif','Llenar su flota de combate'],['ob','Construir todos los edificios'],['it','Investigar todas las tecnologías'],['vr','Vaciar recursos']];
/* Acordeones del panel: [id, título, elementos]; un elemento es una clave de GME o un par [etiqueta, clave1, texto1, clave2, texto2] */
const GMC=[['ev','Eventos',['storm',['Escudo','sh1','Activar 1 h','sh0','Quitar'],'met','imp','find','tech','cul','oro','vis','rf','mc',['Ataque rebelde','re0','Repelido','re1','Con daños'],['Contraataque rival','cx0','Repelido','cx1','Con daños']]],['iv','Incursión y lugares de interés',['inv','ivw','po','pa','cad']],['dm','Dominio y cultura',['sm','av','nt','sa','cu','er',['Control de las zonas','c1','Bajar a 1','c10','Subir a 10']]],['lu','Luna',['mn','lx','lp']],['ai','Rival IA',['aiw','ail','ais','ait','aik','aif']],['pr','Progreso',['ob','it','arcn','af','cr','dc','wc',['Desafíos y retos nuevos','dn','Desafíos','wn','Retos'],'mi','gxr']]];
let GMU=0,GMH=null,GMT=0,GMF=0,GMX=[0,0],GMA={};
const gmOn=()=>GMS.inf||GMS.ins||GMS.trv;
const gmBd=()=>gmOn()?`<span style="color:#f2c94c">${gly('warn')} Modo dios</span> `:'';
const gmB64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),gmUn=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function gmDer(pw,salt,it){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);return gmB64(await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:it,hash:'SHA-256'},k,256))}
const gmBody=h=>{const b=$('#gmb');if(b)b.innerHTML=h;const c=$('#gmc');if(c)c.style.height=''};
const gmMsg=t=>{const e=$('#gme');if(e)e.textContent=t},gmNote=t=>{const e=$('#gmn');if(e)e.textContent=t};
const gmBt=(a,b)=>`<div class=btr><button class=mcl style="${GMG}" onclick="closeM()">Cancelar</button><button class=go style="background:#e8a86a" onclick="${a}">${b}</button></div>`;
/* Ventana: tarjeta #gmc con #gmb dentro (se repinta solo #gmb, para no borrar la ✕ común) */
function gmOpen(){if(!S||$('#md').style.display==='flex')return;GMA={};gmShow()}
function gmShow(){const m=$('#md');m.style.display='flex';m.innerHTML='<div class=card id=gmc style="width:100%;max-width:420px;max-height:calc(100vh - 24px - var(--sab));max-height:calc(100dvh - 24px - var(--sab));overflow:hidden"><div id=gmb style="height:100%"></div></div>';GMU?gmDraw():gmAuth()}
/* Confirmaciones del panel: al aceptar, cancelar o cerrar con la ✕ se vuelve al panel con los mismos acordeones y scroll */
function gmBack(y,f){closeM();if(f)f();if(!S)return;gmShow();const l=$('#gml');if(l)l.scrollTop=y}
function gmCf(o){const y=($('#gml')||{}).scrollTop||0,f=o.f;cfOpen({...o,f:()=>gmBack(y,f),x:`gmBack(${y})`});setTimeout(()=>{const b=$('#md .mx');if(b)b.onclick=()=>gmBack(y)})}
async function gmAuth(){gmBody('<b>Modo dios</b><p class=st>Comprobando…</p>');
try{if(!(window.crypto&&crypto.subtle))throw 'c';const r=await authFetch(`${DB}/juego_espacial_modo.json`);if(!r.ok)throw r.status;const j=await r.json();if(j==null)return gmNew();
const d=san(j),ok=/^[A-Za-z0-9+\/]{20,100}={0,2}$/;
if(!d||typeof d!=='object'||!ok.test(d.s)||!ok.test(d.h)||!Number.isInteger(d.i)||d.i<1e5||d.i>2e6)throw 'v';GMH=d;gmAsk()}
catch(e){gmBody(`<b>Modo dios</b><p class=st style="color:#ff8a8a">${e==='c'?'Este navegador no permite el cifrado (hace falta https).':e==='v'?'La contraseña guardada no es válida.':e===401||e===403?'Firebase no deja acceder al nodo juego_espacial_modo: hay que añadir su regla (Realtime Database, Reglas), igual que la de juego_espacial_sesion.':'No se pudo leer la contraseña ('+(typeof e==='number'?'error '+e:'sin conexión o bloqueado')+').'}</p><button class="go mcl" style="${GMG}" onclick="closeM()">Cerrar</button>`)}}
function gmNew(){gmBody(`<b>Crear la contraseña del modo dios</b><p class=st>Aún no hay ninguna. Será la misma para todas las partidas. Mínimo 8 caracteres.</p><input id=gmp1 type=password placeholder="Contraseña" autocomplete=off><input id=gmp2 type=password placeholder="Repite la contraseña" autocomplete=off onkeydown="if(event.key==='Enter')gmMake()"><p class=st id=gme style="color:#ff8a8a;min-height:16px"></p>${gmBt('gmMake()','Crear')}`)}
async function gmMake(){const a=$('#gmp1'),b=$('#gmp2');if(!a||!b)return;if(a.value.length<8)return gmMsg('Mínimo 8 caracteres');if(a.value!==b.value)return gmMsg('Las contraseñas no coinciden');
try{const s=crypto.getRandomValues(new Uint8Array(16)),h=await gmDer(a.value,s,GMI);
const r=await authFetch(`${DB}/juego_espacial_modo.json`,{method:'PUT',headers:{'if-match':'null_etag'},body:JSON.stringify({s:gmB64(s),h,i:GMI,t:Date.now()})});
if(r.status===412)return gmAuth();if(!r.ok)throw r.status;GMU=1;gmDraw()}catch(e){gmMsg(e===401||e===403?'Firebase no deja acceder al nodo juego_espacial_modo: hay que añadir su regla (Realtime Database, Reglas), igual que la de juego_espacial_sesion.':'No se pudo guardar la contraseña ('+(typeof e==='number'?'error '+e:'sin conexión o bloqueado')+')')}}
function gmAsk(){gmBody(`<b>Modo dios</b><p class=st>Escribe la contraseña.</p><input id=gmp1 type=password placeholder="Contraseña" autocomplete=off onkeydown="if(event.key==='Enter')gmEnter()"><p class=st id=gme style="color:#ff8a8a;min-height:16px"></p>${gmBt('gmEnter()','Entrar')}`)}
async function gmEnter(){const a=$('#gmp1');if(!a||!GMH||!a.value)return;
try{const h=await gmDer(a.value,gmUn(GMH.s),GMH.i);if(h!==GMH.h){a.value='';return gmMsg('Contraseña incorrecta')}GMU=1;GMH=null;gmDraw()}catch(e){gmMsg('No se pudo comprobar la contraseña')}}
const gmBt2=(k,n,sm)=>`<button style="${GMG};padding:8px;font-size:13px;min-height:40px;margin:0${sm?';width:auto;flex:1':''}" onclick="gmEv('${k}')">${n}</button>`;
const gmNm=k=>(GME.find(e=>e[0]===k)||[0,k])[1];
const gmSec=(id,t,n,inner)=>`<button class=tab style="width:100%;justify-content:space-between;border-radius:10px;margin:0 0 6px" onclick="gmTg('${id}')"><span>${t} <span class=st>· ${n}</span></span><span id="gmv_${id}">${GMA[id]?'▴':'▾'}</span></button><div id="gmq_${id}" style="display:${GMA[id]?'block':'none'};margin:0 0 10px">${inner}</div>`;
const gmIt=x=>Array.isArray(x)?`<div class=row style="grid-column:1/-1;gap:6px"><span style="font-size:13px">${x[0]}</span><span style="display:flex;gap:6px;flex:none">${gmBt2(x[1],x[2],1)}${gmBt2(x[3],x[4],1)}</span></div>`:gmBt2(x,gmNm(x));
function gmDraw(){if(!S)return;const y=($('#gml')||{}).scrollTop||0,net=S.cs.some(p=>p.nj);
const sec=GMC.filter(c=>c[0]!=='ai'||S.ia).map(([id,t,it])=>gmSec(id,t,it.length,`<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">${it.map(gmIt).join('')}</div>`));
const rec=gmSec('rec','Recursos',4,(net?`<p class=st style="margin:0 0 6px">Sumar a la red (metal, cristal y gas, cada uno)</p><div class=btr style="margin:0">${[[1e5,'+100 k'],[1e6,'+1 M'],[1e7,'+10 M']].map(([n,t])=>`<button style="${GMG};padding:8px" onclick="gmNet(${n})">${t}</button>`).join('')}</div>`:'<p class=st style="margin:0">Esta partida no tiene colonias en red.</p>')+`<button style="${GMG};width:100%;padding:8px;margin:6px 0 0" onclick="gmEv('vr')">Vaciar recursos</button>`);
const map=gmSec('map','Mapa',1,`<button style="${GMG};width:100%;padding:8px;margin:0" onclick="gmHideAsk()">Ocultar zonas sin colonia</button>`);
gmBody(`<div style="display:flex;flex-direction:column;height:100%;gap:8px"><div><b>Modo dios</b><p class=st style="margin:2px 0 6px">Solo pruebas: lo que hagas se guarda en la partida. Los interruptores se apagan al recargar. Los sucesos salen al cerrar esta ventana.</p>
<select aria-label="Colonia" onchange="gmSel(+this.value)" style="width:100%;margin:0 0 6px;padding:8px;min-height:40px;font-size:16px;border:0;border-radius:10px;color-scheme:dark;${GMG}">${S.cs.map(c=>`<option value=${c.id}${c.id===SP?' selected':''}>${U(c.id).name}</option>`).join('')}</select>
<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">${GMO.map(([k,n])=>`<button class="tab${GMS[k]?' on':''}" style="justify-content:center;text-align:center;font-size:12px;line-height:1.2;min-height:48px;border-radius:12px;padding:6px;margin:0;${GMS[k]?'background:#1d4d41':''}" onclick="gmTog('${k}')">${n}</button>`).join('')}</div>
<button style="${GMG};width:100%;padding:6px;margin:6px 0 0;font-size:13px" onclick="gmOff()">Apagar todo</button></div>
<div id=gml style="flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain">${rec}${sec.join('')}${map}</div>
<div><p class=st id=gmn style="min-height:16px;margin:0 0 6px;color:#6fcf97"></p><button class="go mcl" style="background:#e8a86a;margin:0" onclick="closeM()">Cerrar</button></div></div>`);
const c=$('#gmc');if(c){c.style.height='calc(100vh - 24px - var(--sab))';c.style.height='calc(100dvh - 24px - var(--sab))'}const l=$('#gml');if(l)l.scrollTop=y}
/* Acordeón: abre o cierra en sitio, sin repintar la ventana */
function gmTg(k){if(!GMU)return;GMA[k]=!GMA[k];const b=$('#gmq_'+k),v=$('#gmv_'+k);if(b)b.style.display=GMA[k]?'block':'none';if(v)v.textContent=GMA[k]?'▴':'▾'}
/* Elegir colonia: cambia la colonia seleccionada del juego (selPlanet) y repinta la ventana (`gmDraw` conserva el scroll) */
function gmSel(id){if(!GMU||!S||!S.cs.some(c=>c.id===id))return;selPlanet(id);gmDraw()}
/* Materiales infinitos: se mantienen los recursos en GMB; al apagar, lo inflado se recorta a la capacidad */
function gmTop(){S.cs.forEach(p=>{const r=R(p);for(const k of'mcg')if(r[k]<GMB)r[k]=GMB})}
function gmClamp(){S.cs.forEach(p=>{const r=R(p);for(const k of'mcg')if(r[k]>=GMB/2)r[k]=Math.min(r[k],capN(p,k))})}
function gmTog(k){if(!GMU||!S||!(k in GMS))return;GMS[k]=GMS[k]?0:1;if(k==='inf'){if(GMS.inf)gmTop();else gmClamp()}gmDraw();change()}
function gmOff(){if(!GMU||!S)return;const i=GMS.inf;GMS.inf=GMS.ins=GMS.trv=0;if(i)gmClamp();gmDraw();change()}
function gmEv(k){if(!GMU||!S||!GME.some(e=>e[0]===k))return;if(k==='rf'&&S.rf)return gmNote('Ya hay refugiados pendientes');
if(k==='ob'||k==='it'||k==='vr')return gmAsk3(k);
if(k==='imp'&&(P(SP).mn||P(SP).oc))return gmNote(P(SP).mn?'Esta colonia ya tiene una luna':'La colonia está ocupada');
if((k==='cul'||k==='oro')&&!(cuRate()>0))return gmNote('No produces cultura');
if(k==='cad'){if(cnOn())return gmNote('Ya hay una cadena activa');const t=cnSpawn(2);if(!t)return gmNote('No hay zonas descubiertas');gmNote(t.trim());return change()}
if(k==='mi'){const n=Date.now();let c=0;S.mis.forEach(m=>{if(m.end>n){m.end=n;c++}});if(gxFly()&&S.gx.e>n){S.gx.e=n;c++}if(!c)return gmNote('No hay misiones en vuelo ni el Arca viajando');gmNote('Terminadas: '+c+' (se resuelven al cerrar esta ventana)');dirty=true;return change()}
if(k==='arcn'){if(gxOn())return gmNote('El Arca ya partió');if(arkDone())return gmNote('El Arca ya está completa');S.ark=Object.fromEntries([...'smchwa'].map(x=>[x,5]));gmNote('Arca completa: lánzala desde el Hogar');dirty=true;return change()}
if(k==='gxr'){if(!gxOn()||!S.gx.a)return gmNote('El Arca aún no ha llegado');S.gx.a=1;dirty=true;return gmNote('El relato saldrá al cerrar esta ventana')}
if(k==='sh1'||k==='sh0'){S.sh=k==='sh1'?36e5:0;dirty=true;gmNote(k==='sh1'?'Escudo activado 1 h':'Escudo quitado');return change()}
if(k==='cu'){const c=cuCap();if((S.cu||0)>=c)return gmNote('La cultura ya está al tope');S.cu=c;gmNote('Cultura al tope: '+fmt(c));return change()}
if(k==='c1'||k==='c10'){const ks=Object.keys(S.ct||{});if(!ks.length)return gmNote('No hay zonas con títeres');const v=k==='c1'?1:LVP.ct[0],t=Date.now()-LVP.ct[1]*1000;ks.forEach(z=>{S.ct[z].v=v;if(k==='c1'&&S.ct[z].t>t)S.ct[z].t=t});gmNote('Control a '+v+' en '+ks.length+' zona'+(ks.length>1?'s':'')+(k==='c1'?' (la próxima evaluación es ya)':''));return change()}
if(k==='lx'){const p=P(SP);if(!p.lx||!(p.lx.t>0))return gmNote('No hay ningún paso de la expedición lunar en curso');p.lx.t=Date.now();lxRun(Date.now());gmNote('Paso lunar terminado');return change()}
if(k==='lp'){const p=P(SP);if(!p.mn||!lxDone(p))return gmNote('Hace falta una luna con la expedición lunar completa');if(p.lp.k)return gmNote('Ya hay una señal lunar');p.lp.k=LPK[Math.floor(Math.random()*LPK.length)];p.lp.t=Date.now();gmNote('Señal lunar: '+LP[p.lp.k].n);return change()}
if(k==='dc'){dcChk();if(!S.dc.ch.length)return gmNote('Hoy no hay desafíos posibles');S.dc.ch.forEach(e=>{e.b=Math.min(e.b,dcV(e.k)-e.m)});gmNote('Desafíos completados: reclámalos en Objetivos');return change()}
if(k==='dn'){if(!dcNew())return gmNote('No hay desafíos posibles ahora');gmNote('Desafíos nuevos: míralos en Objetivos');return change()}
if(k==='wc'){wcChk();if(!S.wc.ch.length)return gmNote('Esta semana no hay retos posibles');S.wc.ch.forEach(e=>{e.b=Math.min(e.b,dcV(e.k)-e.m)});gmNote('Retos completados: reclámalos en Objetivos');return change()}
if(k==='cr'){const o=crOrd();if(!o.length)return gmNote('El libro está vacío');const e=o[o.length-1];S.cr=S.cr.filter(x=>x!==e);crChk(Date.now());gmNote('Página regenerada: '+crD(e.k)[1]);return change()}
if(k[0]==='a'&&k.length===3&&k!=='af'){const w=aiGm({aiw:'win',ail:'lose',ais:'snd',ait:'turn',aik:'atk',aif:'fl'}[k]);if(w)return gmNote(w);gmNote('Hecho: '+GME.find(e=>e[0]===k)[1]);return change()}
if(k==='wn'){if(!wcNew())return gmNote('No hay retos posibles ahora');gmNote('Retos nuevos: míralos en Objetivos');return change()}
if(k==='er'){if(S.er&&S.er.p)return gmNote('Ya hay un encargo pendiente');if(!erNew(Date.now()))return gmNote('No hay vasallos con la relación por debajo de buena');gmNote('Encargo lanzado: sale al cerrar esta ventana');return change()}
if(k==='sa'){const n=dmAdv(12);if(!n)return gmNote('No tienes puestos títere');gmNote('Títeres adelantados 12 h: '+n);return change()}
if(k==='sm'||k==='av'||k==='nt'){const n=dmForce(k);if(!n)return gmNote(k==='sm'?'No hay puestos explorados al alcance de tus zonas':k==='nt'?'No hay planetas explorados sin colonizar en zonas dominadas':'No hay zonas descubiertas donde construir');gmNote((k==='sm'?'Sometido: ':k==='nt'?'Civilizado: ':'Puesto de avanzada en ')+n);return change()}
if(k==='vis'||k==='rf')visitor(k);else if(k==='re0'||k==='re1')attack(P(SP),+k[2]);else if(k==='cx0'||k==='cx1')cxHit({from:S.ru[Math.floor(Math.random()*S.ru.length)].id,n:3},+k[2]);
 else if(k==='inv'){if(!ivRun(Date.now(),0,1))return gmNote('No se puede: ya hay una incursión o faltan zonas descubiertas')}else if(k==='ivw'){if(!ivOn())return gmNote('No hay ninguna incursión activa');const z=S.iv.pts[0];S.iv.pts=[];S.iv.ne=Date.now()+LVP.iv[0]*1000;ivEnd('Los puntos de incursión han sido destruidos: la incursión alienígena ha terminado.',2000+z)}else if(k==='po'){if(!poTick(Date.now(),1))return gmNote('No se puede: no hay zonas descubiertas con hueco')}else if(k==='mc'){if(!mcTick(Date.now(),1))return gmNote('No se puede: no hay zonas descubiertas')}else if(k==='pa'){if(!poAmb(Date.now()))return gmNote('No hay ningún lugar de interés libre: lanza antes una señal')}else if(k==='mn'){const p=P(SP);if(p.mn)return gmNote('Esta colonia ya tiene una luna');p.mn=1;p.mr=moonMine(Math.random)}else if(k==='af'){const t=afDrop(1);if(!t)return gmNote('Ya tienes los 12 artefactos');histAdd('x',P(SP).id,t,0,'exp');toast(t)}else evento(Date.now(),0,k);
gmNote('Lanzado: '+GME.find(e=>e[0]===k)[1]);change()}
/* Construir todo, investigar todo y vaciar recursos (acciones únicas, con confirmación). Fuera quedan las maravillas y las tecnologías que piden saqueos (f, r) o dependen de ellas (v) */
function gmAsk3(k){const p=P(SP),n=U(p.id).name,red=p.nj?'la red':n;
if(k==='ob'&&p.oc)return gmNote('No se puede construir en una colonia ocupada');
if(k==='vr'&&GMS.inf)return gmNote('Apaga antes los materiales infinitos');
const[t,i,g,f]={ob:['Construir todos los edificios',`<b>${n}</b> pasa a tener sus edificios al máximo, sin maravillas; se reparan los daños y se quitan sus obras en cola${p.mn?' y se completa la expedición lunar':''}.`,'Construir',()=>gmAll(p.id)],
it:['Investigar todas las tecnologías','Todas pasan al máximo salvo Blindaje de campaña, Rutas de saqueo e Ingeniería naval; se quitan de las colas.','Investigar',gmTech],
vr:['Vaciar recursos',`El metal, el cristal y el gas de <b>${red}</b> quedan a cero.`,'Vaciar',()=>gmEmpty(p.id)]}[k];
gmCf({t,i:i+' <b>No se puede deshacer.</b>',g,f,c:'#ff8a8a'})}
function gmAll(id){const p=P(id);if(!GMU||!S||!p||p.oc)return;
const ks=Object.keys(B).filter(k=>!B[k].wd&&(!B[k].lu||p.mn)&&(k!=='r'||(p.id&&arkDone())));
ks.forEach(k=>{p.b[k]=Math.max(p.b[k]||0,maxL(p,k))});p.dm=(p.dm||[]).filter(k=>!ks.includes(k));
if(p.mn){if(p.lx.t>0)p.fl.e++;p.lx={n:LVP.lx.length,t:0}}
if(p.q&&ks.includes(p.q.k))p.q=null;p.bq=(p.bq||[]).filter(e=>!ks.includes(e.k));if(!p.q&&p.bq.length)startNext(p,Date.now());
dirty=true;toast('Edificios al máximo');change()}
function gmTech(){if(!GMU||!S)return;const ks=Object.keys(T).filter(k=>!['f','r','v'].includes(k));
ks.forEach(k=>{S.tech[k]=T[k].max});
S.cs.forEach(p=>{if(p.rq&&ks.includes(p.rq.k))p.rq=null;p.rqq=(p.rqq||[]).filter(e=>!ks.includes(e.k));if(!p.rq&&p.rqq.length)startNextR(p,Date.now())});
dirty=true;toast('Tecnologías al máximo');change()}
function gmEmpty(id){const p=P(id);if(!GMU||!S||!p||GMS.inf)return;const r=R(p);for(const k of'mcg')r[k]=0;dirty=true;toast('Recursos vaciados');change()}
/* Ocultar zonas sin colonia (acción única, no interruptor): devuelve la niebla a las zonas descubiertas que no tienen colonia, como si nunca se hubieran explorado. Se saltan las que tienen una misión en camino hacia ellas, hacia un planeta o hacia un punto de su interior. */
function gmZ(){const g=fgGeo(),col=new Set(S.cs.map(c=>g.of[c.id])),h=[],b=[];fgRv().forEach(i=>{if(i<1||col.has(i)||!g.z[i])return;
(S.mis.some(m=>m.to===1000+i||m.to===2000+i||g.of[m.to]===i||(S.po||[]).some(p=>p.id===m.to&&p.z===i))?b:h).push(i)});return{g,h,b}}
function gmHideAsk(){if(!GMU||!S)return;const{h,b}=gmZ();if(!h.length)return gmNote(b.length?'Nada que ocultar: las zonas sin colonia tienen misiones en camino':'No hay zonas descubiertas sin colonia');
gmCf({t:'Ocultar zonas sin colonia',i:`Vuelven a la niebla <b>${h.length}</b> zona${h.length>1?'s':''} sin colonia, con sus planetas y puestos rivales explorados, sus lugares de interés y sus puntos de incursión.${b.length?` Se saltan ${b.length} con misiones en camino.`:''} <b>No se puede deshacer.</b>`,g:'Ocultar',f:gmHide,c:'#ff8a8a'})}
function gmHide(){if(!GMU||!S)return;const{g,h,b}=gmZ();if(!h.length)return;const hs=new Set(h),inZ=id=>hs.has(g.of[id]);
S.fg=(S.fg||[]).filter(id=>!hs.has(id-1000));S.known=S.known.filter(id=>!inZ(id));S.rk=S.rk.filter(id=>!inZ(id));
S.po=(S.po||[]).filter(p=>!hs.has(p.z));poClean();
if(S.iv&&S.iv.pts.length){const n=S.iv.pts.length;S.iv.pts=S.iv.pts.filter(z=>!hs.has(z));if(!S.iv.pts.length&&n)S.iv.ne=Date.now()+LVP.iv[0]*1000}
toast('Zonas ocultas: '+h.length+(b.length?' (se saltan '+b.length+' con misiones en camino)':''));change()}
function gmNet(n){if(!GMU||!S||!S.cs.some(p=>p.nj)||!(n>0))return;for(const k of'mcg')S.net[k]+=n;gmNote('Red: +'+fmt(n)+' de metal, cristal y gas');change()}
/* Ganchos: advance llama a gmRush (adelanta el fin de lo que está en curso; un elemento de cola por segundo) y tick a gmTick; sin sesión se apaga todo */
function gmRush(now){if(GMS.ins)S.cs.forEach(p=>{for(const q of[p.q,p.rq,p.sq])if(q&&q.end>now)q.end=now;if(p.lx&&p.lx.t>now)p.lx.t=now;if(p.lp&&p.lp.e>now)p.lp.e=now});if(GMS.trv){S.mis.forEach(m=>{if(m.end>now)m.end=now});if(gxFly()&&S.gx.e>now)S.gx.e=now}}
function gmTick(){if(!S){if(GMU||gmOn()){GMU=0;GMS.inf=GMS.ins=GMS.trv=0}return}if(GMS.inf)gmTop()}
/* Pulsación larga (1,5 s) sobre el botón Colonia del menú (data-tab="b"); un movimiento de más de 10 px la cancela y el clic que sigue a la pulsación larga se descarta */
const gmCl=()=>{clearTimeout(GMT);GMT=0},gmHm=e=>e.target.closest&&e.target.closest('nav button[data-tab="b"]');
document.addEventListener('pointerdown',e=>{if(!gmHm(e)||!S||e.button>0)return;gmCl();GMX=[e.clientX,e.clientY];GMT=setTimeout(()=>{GMT=0;GMF=1;gmOpen()},1500)});
document.addEventListener('pointermove',e=>{if(GMT&&Math.hypot(e.clientX-GMX[0],e.clientY-GMX[1])>10)gmCl()});
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,()=>{gmCl();if(GMF)setTimeout(()=>{GMF=0},300)}));
document.addEventListener('click',e=>{if(GMF){GMF=0;e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('contextmenu',e=>{if(gmHm(e))e.preventDefault()});
