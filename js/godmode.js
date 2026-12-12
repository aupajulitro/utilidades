/* godmode.js — Modo dios (solo pruebas, v212): se abre manteniendo pulsada la pastilla del Hogar; contraseña global (hash en Firebase), interruptores (materiales infinitos, obras/investigaciones/naves y viajes instantáneos), forzar sucesos, sumar materiales a la red y volver a ocultar zonas sin colonia (v218).
 * Lee/Escribe: S (recursos, S.net, S.cu, p.lx (terminar el paso de la expedición lunar), p.lp (forzar una señal lunar), S.ct (control de zona de los títeres), S.dc y S.wc (completar o renovar los desafíos diarios y los retos semanales), S.mis (terminar ya todas las misiones) y S.gx (terminar el viaje del Arca o rehacer su relato), y lo que escriban evento/visitor/attack al forzarlos; con «Ocultar zonas», una sola vez y tras confirmar: S.fg, S.known, S.rk, S.po, S.iv); Firebase juego_espacial_modo (solo la contraseña, nunca S). Los interruptores viven en variables de módulo: no se guardan.
 * NO debe: guardar nada en S ni en localStorage, definir reglas o fórmulas, ni aparecer en la guía. */
const GMS={inf:0,ins:0,trv:0},GMB=1e12,GMI=2e5,GMG='background:#26344f;color:var(--tx)';
const GMO=[['inf','Materiales infinitos'],['ins','Obras, investigaciones y naves instantáneas'],['trv','Viajes instantáneos']];
const GME=[['storm','Tormenta solar'],['met','Meteorito'],['find','Hallazgo de recursos'],['tech','Hallazgo de tecnología'],['vis','Visitantes'],['rf','Refugiados'],['re0','Ataque rebelde repelido'],['re1','Ataque rebelde con daños'],['cx0','Contraataque rival repelido'],['cx1','Contraataque rival con daños'],['inv','Incursión alienígena'],['ivw','Victoria sobre la incursión'],['po','Señal de interés'],['pa','Emboscada (un punto pasa a puesto pirata)'],['mn','Crear luna (colonia seleccionada)'],['lx','Terminar el paso lunar en curso'],['lp','Señal lunar (colonia seleccionada)'],['dc','Completar los desafíos de hoy'],['dn','Nuevos desafíos de hoy'],['er','Encargo de un vasallo'],['wc','Completar los retos de la semana'],['wn','Nuevos retos de la semana'],['af','Hallazgo de artefacto'],['sm','Someter el puesto más cercano'],['av','Puesto de avanzada más cercano'],['sa','Adelantar títeres 12 h'],['cu','Llenar la cultura'],['c1','Bajar el control de las zonas a 1'],['c10','Subir el control de las zonas a 10'],['nt','Civilizar el planeta más cercano'],['cr','Libro de crónicas: quitar la última página y regenerarla'],['crv','Libro de crónicas: vaciarlo y deducirlo como una partida antigua'],['mi','Terminar ya todas las misiones en vuelo (y el viaje del Arca)'],['gxr','Arca: ver de nuevo el relato de la llegada']];
let GMU=0,GMH=null,GMT=0,GMF=0,GMX=[0,0];
const gmOn=()=>GMS.inf||GMS.ins||GMS.trv;
const gmBd=()=>gmOn()?`<span style="color:#f2c94c">${gly('warn')} Modo dios</span> `:'';
const gmB64=b=>btoa(String.fromCharCode(...new Uint8Array(b))),gmUn=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function gmDer(pw,salt,it){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveBits']);return gmB64(await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:it,hash:'SHA-256'},k,256))}
const gmBody=h=>{const b=$('#gmb');if(b)b.innerHTML=h};
const gmMsg=t=>{const e=$('#gme');if(e)e.textContent=t},gmNote=t=>{const e=$('#gmn');if(e)e.textContent=t};
const gmBt=(a,b)=>`<div class=btr><button style="${GMG}" onclick="closeM()">Cancelar</button><button class=go style="background:#e8a86a" onclick="${a}">${b}</button></div>`;
/* Ventana: tarjeta #gmc con #gmb dentro (se repinta solo #gmb, para no borrar la ✕ común) */
function gmOpen(){if(!S)return;const m=$('#md');if(m.style.display==='flex')return;m.style.display='flex';m.innerHTML='<div class=card id=gmc style="width:100%;max-width:420px;max-height:80vh;overflow:auto"><div id=gmb></div></div>';GMU?gmDraw():gmAuth()}
async function gmAuth(){gmBody('<b>Modo dios</b><p class=st>Comprobando…</p>');
try{if(!(window.crypto&&crypto.subtle))throw 'c';const r=await fetch(`${DB}/juego_espacial_modo.json`);if(!r.ok)throw r.status;const j=await r.json();if(j==null)return gmNew();
const d=san(j),ok=/^[A-Za-z0-9+\/]{20,100}={0,2}$/;
if(!d||typeof d!=='object'||!ok.test(d.s)||!ok.test(d.h)||!Number.isInteger(d.i)||d.i<1e5||d.i>2e6)throw 'v';GMH=d;gmAsk()}
catch(e){gmBody(`<b>Modo dios</b><p class=st style="color:#ff8a8a">${e==='c'?'Este navegador no permite el cifrado (hace falta https).':e==='v'?'La contraseña guardada no es válida.':e===401||e===403?'Firebase no deja acceder al nodo juego_espacial_modo: hay que añadir su regla (Realtime Database, Reglas), igual que la de juego_espacial_sesion.':'No se pudo leer la contraseña ('+(typeof e==='number'?'error '+e:'sin conexión o bloqueado')+').'}</p><button class=go style="${GMG}" onclick="closeM()">Cerrar</button>`)}}
function gmNew(){gmBody(`<b>Crear la contraseña del modo dios</b><p class=st>Aún no hay ninguna. Será la misma para todas las partidas. Mínimo 8 caracteres.</p><input id=gmp1 type=password placeholder="Contraseña" autocomplete=off><input id=gmp2 type=password placeholder="Repite la contraseña" autocomplete=off onkeydown="if(event.key==='Enter')gmMake()"><p class=st id=gme style="color:#ff8a8a;min-height:16px"></p>${gmBt('gmMake()','Crear')}`)}
async function gmMake(){const a=$('#gmp1'),b=$('#gmp2');if(!a||!b)return;if(a.value.length<8)return gmMsg('Mínimo 8 caracteres');if(a.value!==b.value)return gmMsg('Las contraseñas no coinciden');
try{const s=crypto.getRandomValues(new Uint8Array(16)),h=await gmDer(a.value,s,GMI);
const r=await fetch(`${DB}/juego_espacial_modo.json`,{method:'PUT',headers:{'if-match':'null_etag'},body:JSON.stringify({s:gmB64(s),h,i:GMI,t:Date.now()})});
if(r.status===412)return gmAuth();if(!r.ok)throw r.status;GMU=1;gmDraw()}catch(e){gmMsg(e===401||e===403?'Firebase no deja acceder al nodo juego_espacial_modo: hay que añadir su regla (Realtime Database, Reglas), igual que la de juego_espacial_sesion.':'No se pudo guardar la contraseña ('+(typeof e==='number'?'error '+e:'sin conexión o bloqueado')+')')}}
function gmAsk(){gmBody(`<b>Modo dios</b><p class=st>Escribe la contraseña.</p><input id=gmp1 type=password placeholder="Contraseña" autocomplete=off onkeydown="if(event.key==='Enter')gmEnter()"><p class=st id=gme style="color:#ff8a8a;min-height:16px"></p>${gmBt('gmEnter()','Entrar')}`)}
async function gmEnter(){const a=$('#gmp1');if(!a||!GMH||!a.value)return;
try{const h=await gmDer(a.value,gmUn(GMH.s),GMH.i);if(h!==GMH.h){a.value='';return gmMsg('Contraseña incorrecta')}GMU=1;GMH=null;gmDraw()}catch(e){gmMsg('No se pudo comprobar la contraseña')}}
function gmDraw(){if(!S)return;const net=S.cs.some(p=>p.nj);
gmBody(`<b>Modo dios</b><p class=st>Solo para pruebas: lo que hagas se guarda en la partida. Los interruptores se apagan al recargar.</p>${GMO.map(([k,n])=>`<div class=row style="margin:8px 0"><span>${n}</span><button class="tab${GMS[k]?' on':''}" onclick="gmTog('${k}')">${GMS[k]?'Activado':'Desactivado'}</button></div>`).join('')}
<p class=st style="margin-top:12px">Colonia donde se fuerzan los sucesos</p><div style="display:flex;flex-wrap:wrap;gap:6px">${S.cs.map(c=>`<button class="tab${c.id===SP?' on':''}" onclick="gmSel(${c.id})">${U(c.id).name}</button>`).join('')}</div>
<p class=st style="margin-top:12px">Forzar un suceso (en la colonia elegida; salen al cerrar esta ventana)</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">${GME.map(([k,n])=>`<button style="${GMG}" onclick="gmEv('${k}')">${n}</button>`).join('')}</div>
${net?`<p class=st style="margin-top:12px">Sumar a la red (metal, cristal y gas, cada uno)</p><div class=btr>${[[1e5,'+100 k'],[1e6,'+1 M'],[1e7,'+10 M']].map(([n,t])=>`<button style="${GMG}" onclick="gmNet(${n})">${t}</button>`).join('')}</div>`:'<p class=st style="margin-top:12px">Esta partida no tiene colonias en red.</p>'}
<p class=st style="margin-top:12px">Zonas descubiertas</p><button style="${GMG};width:100%" onclick="gmHideAsk()">Ocultar zonas sin colonia</button>
<p class=st id=gmn style="min-height:16px;color:#6fcf97"></p><div class=btr><button style="${GMG}" onclick="gmOff()">Apagar todo</button><button class=go style="background:#e8a86a" onclick="closeM()">Cerrar</button></div>`)}
/* Elegir colonia: cambia la colonia seleccionada del juego (selPlanet) y repinta la ventana conservando su scroll */
function gmSel(id){if(!GMU||!S||!S.cs.some(c=>c.id===id))return;const y=($('#gmc')||{}).scrollTop||0;selPlanet(id);gmDraw();const c=$('#gmc');if(c)c.scrollTop=y}
/* Materiales infinitos: se mantienen los recursos en GMB; al apagar, lo inflado se recorta a la capacidad */
function gmTop(){S.cs.forEach(p=>{const r=R(p);for(const k of'mcg')if(r[k]<GMB)r[k]=GMB})}
function gmClamp(){S.cs.forEach(p=>{const r=R(p);for(const k of'mcg')if(r[k]>=GMB/2)r[k]=Math.min(r[k],capN(p,k))})}
function gmTog(k){if(!GMU||!S||!(k in GMS))return;GMS[k]=GMS[k]?0:1;if(k==='inf'){if(GMS.inf)gmTop();else gmClamp()}gmDraw();change()}
function gmOff(){if(!GMU||!S)return;const i=GMS.inf;GMS.inf=GMS.ins=GMS.trv=0;if(i)gmClamp();gmDraw();change()}
function gmEv(k){if(!GMU||!S||!GME.some(e=>e[0]===k))return;if(k==='rf'&&S.rf)return gmNote('Ya hay refugiados pendientes');
if(k==='mi'){const n=Date.now();let c=0;S.mis.forEach(m=>{if(m.end>n){m.end=n;c++}});if(gxFly()&&S.gx.e>n){S.gx.e=n;c++}if(!c)return gmNote('No hay misiones en vuelo ni el Arca viajando');gmNote('Terminadas: '+c+' (se resuelven al cerrar esta ventana)');dirty=true;return change()}
if(k==='gxr'){if(!gxOn()||!S.gx.a)return gmNote('El Arca aún no ha llegado');S.gx.a=1;dirty=true;return gmNote('El relato saldrá al cerrar esta ventana')}
if(k==='cu'){const c=cuCap();if((S.cu||0)>=c)return gmNote('La cultura ya está al tope');S.cu=c;gmNote('Cultura al tope: '+fmt(c));return change()}
if(k==='c1'||k==='c10'){const ks=Object.keys(S.ct||{});if(!ks.length)return gmNote('No hay zonas con títeres');const v=k==='c1'?1:LVP.ct[0],t=Date.now()-LVP.ct[1]*1000;ks.forEach(z=>{S.ct[z].v=v;if(k==='c1'&&S.ct[z].t>t)S.ct[z].t=t});gmNote('Control a '+v+' en '+ks.length+' zona'+(ks.length>1?'s':'')+(k==='c1'?' (la próxima evaluación es ya)':''));return change()}
if(k==='lx'){const p=P(SP);if(!p.lx||!(p.lx.t>0))return gmNote('No hay ningún paso de la expedición lunar en curso');p.lx.t=Date.now();lxRun(Date.now());gmNote('Paso lunar terminado');return change()}
if(k==='lp'){const p=P(SP);if(!p.mn||!lxDone(p))return gmNote('Hace falta una luna con la expedición lunar completa');if(p.lp.k)return gmNote('Ya hay una señal lunar');p.lp.k=LPK[Math.floor(Math.random()*LPK.length)];p.lp.t=Date.now();gmNote('Señal lunar: '+LP[p.lp.k].n);return change()}
if(k==='dc'){dcChk();if(!S.dc.ch.length)return gmNote('Hoy no hay desafíos posibles');S.dc.ch.forEach(e=>{e.b=Math.min(e.b,dcV(e.k)-e.m)});gmNote('Desafíos completados: reclámalos en Objetivos');return change()}
if(k==='dn'){if(!dcNew())return gmNote('No hay desafíos posibles ahora');gmNote('Desafíos nuevos: míralos en Objetivos');return change()}
if(k==='wc'){wcChk();if(!S.wc.ch.length)return gmNote('Esta semana no hay retos posibles');S.wc.ch.forEach(e=>{e.b=Math.min(e.b,dcV(e.k)-e.m)});gmNote('Retos completados: reclámalos en Objetivos');return change()}
if(k==='cr'){const o=crOrd();if(!o.length)return gmNote('El libro está vacío');const e=o[o.length-1];S.cr=S.cr.filter(x=>x!==e);crChk(Date.now());gmNote('Página regenerada: '+crD(e.k)[1]);return change()}
if(k==='crv'){S.cr=[];crChk(0,1);dirty=true;gmNote('Libro vaciado y deducido de nuevo: '+S.cr.length+' páginas');return change()}
if(k==='wn'){if(!wcNew())return gmNote('No hay retos posibles ahora');gmNote('Retos nuevos: míralos en Objetivos');return change()}
if(k==='er'){if(S.er&&S.er.p)return gmNote('Ya hay un encargo pendiente');if(!erNew(Date.now()))return gmNote('No hay vasallos con la relación por debajo de buena');gmNote('Encargo lanzado: sale al cerrar esta ventana');return change()}
if(k==='sa'){const n=dmAdv(12);if(!n)return gmNote('No tienes puestos títere');gmNote('Títeres adelantados 12 h: '+n);return change()}
if(k==='sm'||k==='av'||k==='nt'){const n=dmForce(k);if(!n)return gmNote(k==='sm'?'No hay puestos explorados al alcance de tus zonas':k==='nt'?'No hay planetas explorados sin colonizar en zonas dominadas':'No hay zonas descubiertas donde construir');gmNote((k==='sm'?'Sometido: ':k==='nt'?'Civilizado: ':'Puesto de avanzada en ')+n);return change()}
if(k==='vis'||k==='rf')visitor(k);else if(k==='re0'||k==='re1')attack(P(SP),+k[2]);else if(k==='cx0'||k==='cx1')cxHit({from:S.ru[Math.floor(Math.random()*S.ru.length)].id,n:3},+k[2]);
 else if(k==='inv'){if(!ivRun(Date.now(),0,1))return gmNote('No se puede: ya hay una incursión o faltan zonas descubiertas')}else if(k==='ivw'){if(!ivOn())return gmNote('No hay ninguna incursión activa');const z=S.iv.pts[0];S.iv.pts=[];S.iv.ne=Date.now()+LVP.iv[0]*1000;ivEnd('Los puntos de incursión han sido destruidos: la incursión alienígena ha terminado.',2000+z)}else if(k==='po'){if(!poTick(Date.now(),1))return gmNote('No se puede: no hay zonas descubiertas con hueco')}else if(k==='pa'){if(!poAmb(Date.now()))return gmNote('No hay ningún lugar de interés libre: lanza antes una señal')}else if(k==='mn'){const p=P(SP);if(p.mn)return gmNote('Esta colonia ya tiene una luna');p.mn=1;p.mr=moonMine(Math.random)}else if(k==='af'){const t=afDrop(1);if(!t)return gmNote('Ya tienes los 12 artefactos');histAdd('x',P(SP).id,t,0,'exp');toast(t)}else evento(Date.now(),0,k);
gmNote('Lanzado: '+GME.find(e=>e[0]===k)[1]);change()}
/* Ocultar zonas sin colonia (acción única, no interruptor): devuelve la niebla a las zonas descubiertas que no tienen colonia, como si nunca se hubieran explorado. Se saltan las que tienen una misión en camino hacia ellas, hacia un planeta o hacia un punto de su interior. */
function gmZ(){const g=fgGeo(),col=new Set(S.cs.map(c=>g.of[c.id])),h=[],b=[];fgRv().forEach(i=>{if(i<1||col.has(i)||!g.z[i])return;
(S.mis.some(m=>m.to===1000+i||m.to===2000+i||g.of[m.to]===i||(S.po||[]).some(p=>p.id===m.to&&p.z===i))?b:h).push(i)});return{g,h,b}}
function gmHideAsk(){if(!GMU||!S)return;const{h,b}=gmZ();if(!h.length)return gmNote(b.length?'Nada que ocultar: las zonas sin colonia tienen misiones en camino':'No hay zonas descubiertas sin colonia');
cfOpen({t:'Ocultar zonas sin colonia',i:`Vuelven a la niebla <b>${h.length}</b> zona${h.length>1?'s':''} sin colonia, con sus planetas y puestos rivales explorados, sus lugares de interés y sus puntos de incursión.${b.length?` Se saltan ${b.length} con misiones en camino.`:''} <b>No se puede deshacer.</b>`,g:'Ocultar',f:gmHide,c:'#ff8a8a'})}
function gmHide(){if(!GMU||!S)return;const{g,h,b}=gmZ();if(!h.length)return;const hs=new Set(h),inZ=id=>hs.has(g.of[id]);
S.fg=(S.fg||[]).filter(id=>!hs.has(id-1000));S.known=S.known.filter(id=>!inZ(id));S.rk=S.rk.filter(id=>!inZ(id));
S.po=(S.po||[]).filter(p=>!hs.has(p.z));poClean();
if(S.iv&&S.iv.pts.length){const n=S.iv.pts.length;S.iv.pts=S.iv.pts.filter(z=>!hs.has(z));if(!S.iv.pts.length&&n)S.iv.ne=Date.now()+LVP.iv[0]*1000}
toast('Zonas ocultas: '+h.length+(b.length?' (se saltan '+b.length+' con misiones en camino)':''));change()}
function gmNet(n){if(!GMU||!S||!S.cs.some(p=>p.nj)||!(n>0))return;for(const k of'mcg')S.net[k]+=n;gmNote('Red: +'+fmt(n)+' de metal, cristal y gas');change()}
/* Ganchos: advance llama a gmRush (adelanta el fin de lo que está en curso; un elemento de cola por segundo) y tick a gmTick; sin sesión se apaga todo */
function gmRush(now){if(GMS.ins)S.cs.forEach(p=>{for(const q of[p.q,p.rq,p.sq])if(q&&q.end>now)q.end=now;if(p.lx&&p.lx.t>now)p.lx.t=now;if(p.lp&&p.lp.e>now)p.lp.e=now});if(GMS.trv){S.mis.forEach(m=>{if(m.end>now)m.end=now});if(gxFly()&&S.gx.e>now)S.gx.e=now}}
function gmTick(){if(!S){if(GMU||gmOn()){GMU=0;GMS.inf=GMS.ins=GMS.trv=0}return}if(GMS.inf)gmTop()}
/* Pulsación larga (1,5 s) sobre la pastilla del Hogar (data-pid="0"); un movimiento de más de 10 px la cancela y el clic que sigue a la pulsación larga se descarta */
const gmCl=()=>{clearTimeout(GMT);GMT=0},gmHm=e=>e.target.closest&&e.target.closest('.tab[data-pid="0"]');
document.addEventListener('pointerdown',e=>{if(!gmHm(e)||!S||e.button>0)return;gmCl();GMX=[e.clientX,e.clientY];GMT=setTimeout(()=>{GMT=0;GMF=1;gmOpen()},1500)});
document.addEventListener('pointermove',e=>{if(GMT&&Math.hypot(e.clientX-GMX[0],e.clientY-GMX[1])>10)gmCl()});
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,()=>{gmCl();if(GMF)setTimeout(()=>{GMF=0},300)}));
document.addEventListener('click',e=>{if(GMF){GMF=0;e.stopPropagation();e.preventDefault()}},true);
document.addEventListener('contextmenu',e=>{if(gmHm(e))e.preventDefault()});
