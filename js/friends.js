/* friends.js — Amigos (sección del menú de la cuenta): buscar cuentas por nombre, enviar solicitud con texto, solicitudes recibidas (con filtro por nombre; la etiqueta «Nueva» y el bolito se quitan al abrir la solicitud, `sr[..].v`; ver, aceptar, rechazar), cancelar las enviadas (desde los resultados de Añadir), lista de amigos con filtro, editar la cuenta (nombre, título y marco), detalle (cara a cara contigo, sus mejores logros y su cuadrícula de logros) y eliminar amigo (con confirmación; desaparece para los dos, junto con la conversación); el botón de mensaje abre el chat de messages.js.
 * Lee/escribe: Firebase bloqueos/<id>, cuentas/<id>/{am,sr,se,ns} con PATCH multi-ruta atómico (`acPatch` de account.js) y nombres (búsqueda por prefijo con orderBy="$key"). Variables de módulo: FRS (sub-sección: b añadir, s solicitudes, l amigos), FRQ (filtro de la lista), FRX (filtro de solicitudes), FRB (búsqueda), FRR (resultados: null sin resultado, false si falló), FRC (caché de nombres ajenos), FRT/FRG (espera y número de la búsqueda), FRL (cargando), FRE (error de carga), FRP (ficha de amigo abierta {i,p,k}), FRK (título, marco y tema en edición {t,m,t0,m0,th}); nada en S ni localStorage.
 * NO debe: tocar S, la partida ni localStorage, escribir fuera de cuentas y nombres ni definir reglas de juego. */
let FRS='b',FRQ='',FRX='',FRB='',FRR=null,FRC={},FRT=0,FRG=0,FRL=0,FRE=0,FRP=null,FRK=null;
const frOn=()=>!S&&!GAME&&!!code&&!!GIDX,frPend=()=>ACC&&ACD===key()?Object.values(ACC.sr).filter(q=>!q.v).length:0,
frRaw=()=>ACC&&ACD===key()?Object.keys(ACC.ns).filter(i=>ACC.am[i]).length:0,frDotA=()=>frPend()+frRaw(),frDot=()=>frDotA()+msN()+achNew().length,
frSt=i=>i===ACC.id?'yo':ACC.bl[i]?'bl':ACC.am[i]?'am':ACC.se[i]?'se':ACC.sr[i]?'sr':'ok',
frD=t=>t?new Date(t).toLocaleDateString('es-ES'):'—',
frB=(c,ic,lb,f)=>`<button type=button class="gib ${c}" aria-label="${lb}" title="${lb}" onclick="${f}">${gly(ic,18)}</button>`,
frCl='<button class=go style="margin-top:12px;background:#26344f;color:var(--tx)" onclick="closeM()">Cerrar</button>',
frNmOf=i=>(FRC[i]||{n:'…'}).n,frLv=i=>achSt((FRC[i]||{}).l,34,1),frCs=i=>(FRC[i]||{}).c||{},
frHd=(p,a)=>{const c=csSh(p);return`<div class="frh${csFc(c)}"${csFs(c)}>${achSt(achOf(p.vg),40)}<div style="min-width:0"><b>${escH(p.n)}</b>${csTt(c)}<span class=st>Cuenta creada el ${frD(p.t)} · ${Object.keys(p.am).length} ${Object.keys(p.am).length===1?'amigo':'amigos'}</span></div>${a?`<div style="display:flex;gap:6px;margin-left:auto">${a}</div>`:''}</div>`};
/* Carga de la cuenta al entrar en el menú o en Amigos; reinicia lo de sesión si cambió de cuenta */
async function frInit(){if(FRL)return;FRL=1;FRE=0;
try{if(ACC&&ACD!==key()){ACC=null;ACD='';FRR=null;FRB='';FRQ='';FRX='';FRS='b'}FRC={};FRE=!await acLoad()}catch(e){FRE=1}finally{FRL=0}
if(!FRE&&GSC==='m')msPurge();if(frOn())render()}
/* Un amigo recién aceptado (ns) mantiene su etiqueta «Nuevo» y su parte del bolito hasta que abres su ficha o le escribes: se borra de Firebase y de ACC y se repinta */
function frSeen(i){if(!ACC||!ACC.ns[i])return;delete ACC.ns[i];acPatch({[`cuentas/${ACC.id}/ns/${i}`]:null});if(frOn())render()}
function frRetry(){FRE=0;render()}
/* Nombres de otras cuentas: se leen una vez y se repinta lo abierto */
function frNm(ids){const m=ids.filter(i=>!FRC[i]);if(!m.length)return;m.forEach(i=>FRC[i]={n:'…'});
Promise.all(m.map(async i=>{const p=await acGet(i);FRC[i]={n:p?p.n||'(sin nombre)':'?',l:p?achOf(p.vg):0,c:csSh(p)}})).then(frRp)}
function frRp(){const a=$('#frr'),b=$('#frl'),c=$('#frv'),d=$('#frbl');if(d)d.innerHTML=frBlq();if(a)a.innerHTML=frRes();if(b)b.innerHTML=frLst();if(c)c.innerHTML=frSol()}
function frRes(){if(!FRB)return'';
if(FRR===false)return'<p class=st style="color:#ff8a8a">No se pudo buscar. Comprueba la conexión y las reglas de Firebase.</p>';
if(FRR===null)return'<p class=st>Buscando…</p>';
if(!FRR.length)return'<p class=st>Ninguna cuenta empieza por ese nombre.</p>';
frNm(FRR.map(x=>x.i).filter(i=>i!==ACC.id));
return'<p class="st gsh">Resultados</p>'+FRR.map(x=>{const s=frSt(x.i),T={yo:['user','Tú',''],am:['friends','Amigo','#5be3b0'],se:['clock','Solicitud enviada','#f2c94c'],sr:['clock','Te ha enviado una solicitud','#f2c94c'],bl:['lock','Bloqueada','#ff8a8a']}[s],
b=s==='ok'?frB('ok','plus','Enviar solicitud',`frInv('${x.i}')`):s==='se'?frB('rd','close','Cancelar solicitud',`frCanAsk('${x.i}')`):s==='am'?frB('','user','Detalle',`frDet('${x.i}')`):s==='sr'?frB('ok','user','Ver solicitud',`frReq('${x.i}')`):s==='bl'?frB('','unlock','Desbloquear',`frUnblk('${x.i}')`):'';
const c=s==='yo'?csSh(ACC):frCs(x.i);return`<div class="card glr msrr${csFc(c)}"${csFs(c)}><div class=row>${frLv(x.i)}<div class=gln><div class=gnl><b>${escH(x.n)}</b></div>${csTt(c)}${T?`<span class="st glt"><span style="color:${T[2]||'var(--mu)'}">${gly(T[0],12)} ${T[1]}</span></span>`:''}</div><div class=gla>${b}</div></div></div>`}).join('')}
function frSol(){const l=Object.entries(ACC.sr).sort((a,b)=>b[1].t-a[1].t);if(!l.length)return'<p class=st>No tienes solicitudes pendientes.</p>';frNm(l.map(e=>e[0]));
const q=FRX.toLowerCase(),r=l.filter(e=>frNmOf(e[0]).toLowerCase().includes(q));if(!r.length)return'<p class=st>Ninguna solicitud coincide.</p>';
return r.map(([i,x])=>`<div class="card glr${csFc(frCs(i))}"${csFs(frCs(i))}><div class=row>${frLv(i)}<div class=gln><div class=gnl><b>${escH(frNmOf(i))}</b>${x.v?'':'<span class="glf en">Nueva</span>'}</div>${csTt(frCs(i))}<span class="st glt"><span>${frD(x.t)}</span></span></div><div class=gla>${frB('ok','user','Ver solicitud',`frReq('${i}')`)}</div></div></div>`).join('')}
function frLst(){const l=Object.keys(ACC.am);if(!l.length)return'<p class=st>Aún no tienes amigos. Búscalos en «Añadir».</p>';frNm(l);
const q=FRQ.toLowerCase(),r=l.map(i=>[i,frNmOf(i)]).filter(e=>e[1].toLowerCase().includes(q)).sort((a,b)=>a[1].localeCompare(b[1]));
if(!r.length)return'<p class=st>Ningún amigo coincide.</p>';
return r.map(([i,n])=>`<div class="card glr${csFc(frCs(i))}"${csFs(frCs(i))}><div class=row>${frLv(i)}<div class=gln><div class=gnl><b>${escH(n)}</b>${ACC.ns[i]?'<span class="glf en">Nuevo</span>':''}</div>${csTt(frCs(i))}</div><div class=gla>${frB('','user','Detalle',`frDet('${i}')`)}${frB('','msg','Enviar mensaje',`frMsg('${i}')`)}${frB('rd','trash','Eliminar amigo',`frDelAsk('${i}')`)}</div></div></div>`).join('')}
/* Lista de cuentas bloqueadas, bajo la de amigos */
function frBlq(){const l=Object.keys(ACC.bl);if(!l.length)return'';frNm(l);
return'<p class="st gsh">Bloqueadas</p>'+l.map(i=>`<div class="card glr"><div class=row>${frLv(i)}<div class=gln><div class=gnl><b>${escH(frNmOf(i))}</b></div></div><div class=gla>${frB('','unlock','Desbloquear',`frUnblk('${i}')`)}</div></div></div>`).join('')}
function frBody(){return FRS==='b'?`${glIn('frb','Buscar cuentas por nombre',FRB,'frFind','maxlength=20')}<div id=frr>${frRes()}</div>`
:FRS==='s'?`${Object.keys(ACC.sr).length?glIn('frs','Filtrar solicitudes',FRX,'frFilS'):''}<div id=frv>${frSol()}</div>`
:`${Object.keys(ACC.am).length?glIn('frf','Filtrar amigos',FRQ,'frFil'):''}<div id=frl>${frLst()}</div><div id=frbl>${frBlq()}</div>`}
/* Contenido de la sección Amigos (lo llama glView de games.js) */
function frView(){if(!ACC||ACD!==key()){
if(FRE)return`<div class=gwp><b>No se pudo cargar</b><p class=st>Comprueba la conexión y que las reglas de Firebase permitan leer y escribir «cuentas» y «nombres».</p><button class=go style="width:auto;padding:10px 18px" onclick="frRetry()">Reintentar</button></div>`;
frInit();return'<p class=st style="text-align:center">Cargando…</p>'}
const T=[['b','Añadir','plus'],['s','Solicitudes','errand'],['l','Amigos','friends']];
return`<div class="gsn frt">${T.map(t=>`<button type=button class="${t[0]===FRS?'on':''}" onclick="frSub('${t[0]}')">${gly(t[2],20)}${t[1]}${(t[0]==='s'?frPend():t[0]==='l'?frRaw():0)?'<i class=fdt></i>':''}</button>`).join('')}</div><div>${frBody()}</div>`}
function frSub(k){FRS=k;FRC={};render()}
function frFil(v){FRQ=v;frRp()}
function frFilS(v){FRX=v;frRp()}
/* Búsqueda por prefijo: se actualiza en sitio (sin render, para no perder el foco del campo) */
function frFind(v){FRB=v.toLowerCase().replace(/[^a-z0-9_-]/g,'');clearTimeout(FRT);const g=++FRG;
if(!FRB){FRR=null;frRp();return}
frRp();
FRT=setTimeout(async()=>{let r=null;
try{const q=x=>encodeURIComponent(JSON.stringify(x)),u=await authFetch(`${DB}/nombres.json?orderBy=${q('$key')}&startAt=${q(FRB)}&endAt=${q(FRB+'\uf8ff')}&limitToFirst=8`);
if(u.ok){const d=san(await u.json());r=Object.values(d&&typeof d==='object'?d:{}).filter(x=>x&&acI(x.i)&&typeof x.n==='string'&&acOk(x.n)).map(x=>({i:x.i,n:x.n})).sort((a,b)=>a.n.toLowerCase().localeCompare(b.n.toLowerCase()))}else r=false}catch(e){r=false}
if(g!==FRG||FRS!=='b')return;FRR=r;frRp()},250)}
/* Modales: el contenido va en #frm para que la ✕ común (hija directa de la tarjeta) no se borre al rellenarlo */
function frMd(h){const m=$('#md');m.style.display='flex';m.innerHTML=`<div class=card style="width:100%;max-width:420px"><div id=frm>${h}</div></div>`}
async function frPr(i,f){frMd('<p class=st>Cargando…</p>');const p=await acGet(i),b=$('#frm');if(!b)return;
if(!p||!p.n){b.innerHTML=`<b>Cuenta</b><p class=st>No se pudo cargar la cuenta.</p>${frCl}`;return}b.innerHTML=f(p)}
function frDet(i){frSeen(i);frPr(i,p=>{FRP={i,p,k:''};stpLoad('achievements',frImg);return frCard()})}
/* Cifras de una cuenta: nivel, puntos, logros, victorias y partidas creadas */
function frNums(vg,pc){const l=achCalc(vg),n=achPt(l);return[achLv(n).L,n,l.filter(e=>e.t).length,Object.keys(vg).length,pc||0]}
/* Hitos de una cuenta: victorias por tipo, máximos de una partida y totales de todas (de `vg` y de las fotos `pg`) */
function frHit(vg){const w=Object.values(vg),p=Object.values(ACPG.get(vg)||{}),mx=k=>p.reduce((a,x)=>Math.max(a,x[k]||0),0),sm=k=>p.reduce((a,x)=>a+(x[k]||0),0);
return[w.filter(x=>x.x==='i').length,w.filter(x=>x.x==='a'||(!x.x&&x.a!==1)).length,mx('co'),mx('zm'),mx('vs'),mx('tc'),sm('sa'),sm('ex')]}
/* Ficha del amigo: cara a cara contigo (en ámbar el que va por delante) y sus cuatro logros de más puntos; tocar uno abre la cuadrícula en él */
function frCard(){const{i,p}=FRP,c=frHit(p.vg),d=frHit(ACC.vg),a=frNums(p.vg,p.pc),b=frNums(ACC.vg,ACC.pc),top=achCalc(p.vg).filter(e=>e.t).sort((x,y)=>y.p-x.p||y.t-x.t).slice(0,4);
return`<div id=frc><b>Detalle de la cuenta</b>${frHd(p,frB('','msg','Enviar mensaje',`frMsg('${i}')`)+(frSt(i)==='am'?frB('rd','trash','Eliminar amigo',`frDelAsk('${i}')`):'')+frB('rd','lock','Bloquear',`frBlkAsk('${i}')`))}${ACC.am[i]?`<p class=st>Sois amigos desde el ${frD(ACC.am[i])}</p>`:''}<div class=frvs><span>Cara a cara</span><i>${escH(p.n)}</i><i>Tú</i>${['Nivel','Puntos','Logros','Victorias','Partidas creadas'].map((t,j)=>`<span>${t}</span><b class="${a[j]>b[j]?'w':''}">${a[j]}</b><b class="${b[j]>a[j]?'w':''}">${b[j]}</b>`).join('')}</div>
<div class=frvs><span>Hitos</span><i>${escH(p.n)}</i><i>Tú</i>${['Victorias sobre la IA','Victorias con el Arca','Colonias a la vez','Zonas dominadas','Vasallos a la vez','Tecnologías al máximo','Saqueos con éxito','Exploraciones con éxito'].map((t,j)=>`<span>${t}</span><b class="${c[j]>d[j]?'w':''}">${c[j]}</b><b class="${d[j]>c[j]?'w':''}">${d[j]}</b>`).join('')}</div>
<button type=button class=go onclick="frAch()">${gly('trophy',16)}Ver sus logros</button>
${top.length?`<span class=st>Sus mayores hazañas</span><div class="achg frhz">${top.map(e=>`<button type=button class="ach on" onclick="frAch('${e.k}')"><span class=ai>${achIm(e,44)}</span>${e.n}</button>`).join('')}</div>`:'<p class=st>Aún no ha desbloqueado ningún logro.</p>'}
${frCl}</div>`}
/* Cuadrícula de logros del amigo en la misma modal; si ya está abierta se repinta en sitio y conserva su scroll */
function frAch(k){const m=$('#frm');if(!m||!FRP)return;if(k)FRP.k=k;const e=$('#achf'),h=achGrid(FRP.p.vg,FRP.k,'frAch');
if(e){const y=e.querySelector('.achg').scrollTop;e.innerHTML=h;e.querySelector('.achg').scrollTop=y;return}
m.innerHTML=`<b class=frt2>Logros de ${escH(FRP.p.n)}</b><div id=achf>${h}</div><button type=button class=go style="margin-top:8px;background:#26344f;color:var(--tx)" onclick="frBack()">Volver</button>`;
if(k){const s=$('#achf .ach.sel');if(s)s.scrollIntoView({block:'nearest'})}}
function frBack(){const m=$('#frm');if(m&&FRP)m.innerHTML=frCard()}
/* Al cargar las tiras de imágenes, repinta lo que esté abierto de la ficha */
function frImg(){if($('#achf'))frAch();else if($('#frc'))frBack()}
/* Eliminar amigo: confirmación con cfOpen y PATCH atómico que lo quita de las dos cuentas (am y ns) y borra la conversación (msWipe) */
function frDelAsk(i){if(!ACC||!ACC.am[i]){toast('Ya no sois amigos');return}const n=escH((FRC[i]||{}).n||'esta cuenta');cfOpen({t:'Eliminar amigo',i:`<b>${n}</b> dejará de ser tu amigo y tú el suyo: desaparecerá de la lista de los dos. Para volver a serlo habrá que enviar una solicitud nueva. <b>La conversación se borrará para los dos</b> y no se puede recuperar.`,g:'Eliminar',c:'#ff8a8a',f:()=>frDel(i)})}
async function frDel(i){if(ACB||!ACC)return;ACB=1;
try{if(!await acLoad()){toast('No se pudo conectar con Firebase');return}
if(!ACC.am[i]){toast('Ya no sois amigos');if(frOn())render();return}
const me=ACC.id,w=await msWipe(i);if(!w){toast('No se pudo conectar con Firebase');return}
if(!await acPatch({...w,[`cuentas/${me}/am/${i}`]:null,[`cuentas/${i}/am/${me}`]:null,[`cuentas/${me}/ns/${i}`]:null,[`cuentas/${i}/ns/${me}`]:null})){toast('No se pudo eliminar. Inténtalo de nuevo');return}
delete ACC.am[i];delete ACC.ns[i];delete ACC.ch[i];toast('Amigo eliminado');if(frOn())render()}
finally{ACB=0}}
function frMsg(i){closeM();msOpen(i)}
/* Bloquear: deja de ser amigo, borra las solicitudes en los dos sentidos y la conversación, y anota el id en bloqueos (privado); las reglas impiden que la otra cuenta te envíe solicitudes */
function frBlkAsk(i){if(!ACC||!ACC.id){toast('La cuenta no está cargada');return}const n=escH(frNmOf(i));cfOpen({t:'Bloquear cuenta',i:`<b>${n}</b> no podrá enviarte solicitudes${ACC.am[i]?' y <b>dejaréis de ser amigos</b>':''}. Podrás desbloquearla desde «Amigos». <b>La conversación, si la hay, se borrará para los dos</b> y no se puede recuperar.`,g:'Bloquear',c:'#ff8a8a',f:()=>frBlk(i)})}
async function frBlk(i){if(ACB||!ACC)return;ACB=1;
try{if(!await acLoad()){toast('No se pudo conectar con Firebase');return}
const me=ACC.id,t=Date.now(),w=await msWipe(i);if(!w){toast('No se pudo conectar con Firebase');return}
const o={...w,[`bloqueos/${me}/${i}`]:t};for(const k of['am','ns','sr','se'])o[`cuentas/${me}/${k}/${i}`]=null;for(const k of['am','ns','sr','se'])o[`cuentas/${i}/${k}/${me}`]=null;
if(!await acPatch(o)){toast('No se pudo bloquear. Inténtalo de nuevo');return}
for(const k of['am','ns','sr','se'])delete ACC[k][i];delete ACC.ch[i];ACC.bl[i]=t;toast('Cuenta bloqueada');if(frOn())render()}
finally{ACB=0}}
async function frUnblk(i){if(ACB||!ACC||!ACC.bl[i])return;ACB=1;
try{if(!await acPatch({[`bloqueos/${ACC.id}/${i}`]:null})){toast('No se pudo desbloquear. Inténtalo de nuevo');return}
delete ACC.bl[i];toast('Cuenta desbloqueada');if(frOn())render()}
finally{ACB=0}}
function frNo(i,s){if(s==='sr')frReq(i);else toast(s==='bl'?'Has bloqueado esa cuenta':s==='am'?'Ya sois amigos':s==='se'?'Ya has enviado una solicitud a esa cuenta':'Esa cuenta eres tú')}
function frInv(i){const s=frSt(i);if(s!=='ok'){frNo(i,s);return}
frPr(i,p=>`<b>Solicitar amistad</b>${frHd(p)}<textarea id=frx maxlength=140 rows=3 placeholder="Hola, ¿quieres ser mi amigo?"></textarea><div class=fra><button class=go style="flex:1;background:#26344f;color:var(--tx)" onclick="closeM()">Cancelar</button><button class=go style="flex:1" onclick="frSend('${i}')">Enviar solicitud</button></div>`)}
async function frSend(i){if(ACB)return;ACB=1;
try{const e=$('#frx'),x=((e?e.value:'')||'').replace(/[<>"'`]/g,'').replace(/\s+/g,' ').trim().slice(0,140)||'Hola, ¿quieres ser mi amigo?';
if(!await acLoad()){toast('No se pudo conectar con Firebase');return}
const s=frSt(i);if(s!=='ok'){closeM();frNo(i,s);return}
const t=Date.now();if(!await acPatch({[`cuentas/${ACC.id}/se/${i}`]:t,[`cuentas/${i}/sr/${ACC.id}`]:{x,t}})){toast('No se pudo enviar la solicitud');return}
ACC.se[i]=t;closeM();toast('Solicitud enviada');frRp()}
finally{ACB=0}}
/* Cancelar una solicitud enviada: confirmación con cfOpen y PATCH atómico que la borra de las dos cuentas (se y sr); relee antes por si ya la han aceptado */
function frCanAsk(i){if(!ACC||!ACC.se[i]){toast('Esa solicitud ya no existe');frRp();return}const n=escH(frNmOf(i)||'esta cuenta');cfOpen({t:'Cancelar solicitud',i:`Se retirará tu solicitud de amistad a <b>${n}</b>. Podrás enviarle otra cuando quieras.`,g:'Cancelar solicitud',c:'#ff8a8a',f:()=>frCan(i)})}
async function frCan(i){if(ACB||!ACC)return;ACB=1;
try{if(!await acLoad()){toast('No se pudo conectar con Firebase');return}
const s=frSt(i);if(s!=='se'){toast(s==='am'?'Ya sois amigos':'Esa solicitud ya no existe');if(frOn())render();return}
if(!await acPatch({[`cuentas/${ACC.id}/se/${i}`]:null,[`cuentas/${i}/sr/${ACC.id}`]:null})){toast('No se pudo cancelar. Inténtalo de nuevo');return}
delete ACC.se[i];toast('Solicitud cancelada');frRp()}
finally{ACB=0}}
function frReq(i){const q=ACC.sr[i];if(!q){toast('Esa solicitud ya no existe');return}
if(!q.v){q.v=1;acPatch({[`cuentas/${ACC.id}/sr/${i}/v`]:1});if(frOn())render()}
frPr(i,p=>`<b>Solicitud de amistad</b>${frHd(p)}<div class=frq>${escH(q.x)||'Hola, ¿quieres ser mi amigo?'}</div><div class=fra><button class=go style="flex:1;background:#26344f;color:#ff8a8a" onclick="frAns('${i}',0)">${gly('close',16)}Rechazar</button><button class=go style="flex:1" onclick="frAns('${i}',1)">${gly('check',16)}Aceptar</button></div><button class=go style="margin-top:12px;background:#26344f;color:#ff8a8a" onclick="frBlkAsk('${i}')">${gly('lock',16)}Bloquear</button>${frCl.replace('Cerrar','Decidir luego')}`)}
async function frAns(i,ok){if(ACB||!ACC||!ACC.sr[i])return;ACB=1;
try{const s0=ok?achSnap():null,me=ACC.id,t=Date.now(),o={[`cuentas/${me}/sr/${i}`]:null,[`cuentas/${i}/se/${me}`]:null};
if(ok){o[`cuentas/${me}/am/${i}`]=t;o[`cuentas/${i}/am/${me}`]=t;o[`cuentas/${me}/se/${i}`]=null;o[`cuentas/${i}/sr/${me}`]=null;o[`cuentas/${i}/ns/${me}`]=t}
if(!await acPatch(o)){toast('No se pudo completar. Inténtalo de nuevo');return}
closeM();await acLoad();achNote(s0);FRC={};toast(ok?'Ahora sois amigos':'Solicitud rechazada');if(frOn())render()}
finally{ACB=0}}
/* Editar cuenta: nombre, título y marco. Los bloqueados salen apagados con lo conseguido; la vista previa y las opciones se repintan en sitio, sin borrar el nombre escrito */
function frPk(){const u=csUn(ACC.vg),c={t:u.find(x=>x.k===FRK.t&&x.t),m:u.find(x=>x.k===FRK.m&&x.m)},
op=(f,x)=>{const ok=x&&x[f],v=x?x.k:'',q=x?(f==='t'?x.qt:x.qm):0;return`<button type=button class="csb${x&&f==='m'?' mk'+csFc({m:x}):''}${FRK[f]===v&&(!x||ok)?' on':''}"${x?` style="--fm:${x.c}"`:''}${x&&!ok?' disabled':''} onclick="frPick('${f}','${v}')">${!x?'Ninguno':f==='t'?`<b style="color:${x.c}">${x.ti}</b><span>${x.n}</span>`:`<b>${x.n}</b>`}${x&&!ok?`<span>${gly('lock',11)} <span style="display:inline;color:${semC(x.h/q*100,70,40)}">${x.h}/${q}</span> logros</span>`:''}</button>`};
return`<p class=st>Tema · solo en este dispositivo</p><div class=cso>${[['','Clásico'],['a','Acero']].map(([v,n])=>`<button type=button class="csb${FRK.th===v?' on':''}" onclick="frPick('th','${v}')"><b>${n}</b></button>`).join('')}</div><div class="card glr${csFc(c)}"${csFs(c)}><div class=gln><div class=gnl><b>${escH(ACC.n)}</b></div>${csTt(c)}</div></div><p class=st>Título · con la mitad de los logros de un tema; con todos, mejora</p><div class=cso>${[null,...u].map(x=>op('t',x)).join('')}</div><p class=st>Marco · con tres cuartas partes de los logros de un tema</p><div class=cso>${[null,...u].map(x=>op('m',x)).join('')}</div>`}
function frEdit(){if(!ACC||!ACC.n)return;const c=ACC.cos||{};FRK={t:c.t||'',m:c.m||'',t0:c.t||'',m0:c.m||'',th:thGet()};
frMd(`<b>Editar cuenta</b><p class=st>Nombre que verán los demás: de 3 a 20 caracteres (letras, números, _ y -). Solo puedes cambiarlo una vez cada 24 horas.${ACC.tn+ACNW>Date.now()?` Podrás hacerlo en ${fmtT(Math.ceil((ACC.tn+ACNW-Date.now())/1000))}.`:''}</p><input id=acn maxlength=20 value="${escH(ACC.n)}" autocapitalize=off autocomplete=off onkeydown="if(event.key==='Enter')frEdSave()"><div id=cse>${frPk()}</div><p id=acer class=st style="color:#ff8a8a;min-height:16px;margin:0"></p><div class=fra><button class=go style="flex:1;background:#26344f;color:var(--tx)" onclick="closeM()">Cancelar</button><button class=go style="flex:1" onclick="frEdSave()">Guardar</button></div>`)}
function frPick(f,v){const e=$('#cse');if(!FRK||!e)return;FRK[f]=v;e.innerHTML=frPk()}
/* Solo escribe lo que ha cambiado: una elección guardada que ahora está bloqueada no se borra si no se toca */
async function frEdSave(){const e=$('#acn'),m=$('#acer');if(!e||!FRK||!ACC)return;const n=e.value.trim();
if(FRK.th!==thGet())thSet(FRK.th);
if(n!==ACC.n){const r=await acSetName(n);if(r){if(m)m.textContent=r;return}}
if(FRK.t!==FRK.t0||FRK.m!==FRK.m0){if(ACB)return;ACB=1;let ok=false;try{ok=await csSave({t:FRK.t,m:FRK.m})}finally{ACB=0}
if(!ok){if(m)m.textContent='No se pudo guardar el título o el marco. Comprueba la conexión y las reglas de Firebase.';return}}
closeM();toast('Cuenta guardada');if(frOn())render()}
/* Primera elección del nombre público */
function frAsk(){frMd(`<b>Elige tu nombre</b><p class=st>Es el nombre que verán los demás al buscarte. De 3 a 20 caracteres: letras, números, _ y -. Después solo podrás cambiarlo una vez cada 24 horas.</p><input id=acn maxlength=20 value="${escH(ACC?ACC.n:'')}" autocapitalize=off autocomplete=off onkeydown="if(event.key==='Enter')frName()"><p id=acer class=st style="color:#ff8a8a;min-height:16px;margin:0"></p><div class=fra><button class=go style="flex:1;background:#26344f;color:var(--tx)" onclick="closeM()">Cancelar</button><button class=go style="flex:1" onclick="frName()">Guardar</button></div>`)}
async function frName(){const e=$('#acn'),m=$('#acer');if(!e)return;const r=await acSetName(e.value.trim());if(r){if(m)m.textContent=r;return}closeM();toast('Nombre guardado');if(frOn())render()}
/* Con la cuenta cargada (en el menú o con una partida abierta), cada 30 s se mira si hay solicitudes, amigos nuevos (el bolito) o amigos que te han eliminado; solo repinta en el menú y no con un campo de texto enfocado (con partida abierta, `tick` actualiza el bolito del icono de perfil) */
setInterval(()=>{if(!code||document.hidden||FRL||!ACC||ACD!==key())return;const sg=()=>frPend()+'/'+frRaw()+'/'+Object.keys(ACC.am).length+'/'+msSg()+'/'+achNew().length,n=sg(),s0=achSnap();FRL=1;
acLoad().then(ok=>{FRL=0;if(ok)achNote(s0);if(ok&&sg()!==n&&frOn()&&!/INPUT|TEXTAREA/.test((document.activeElement||{}).tagName||''))render()},()=>{FRL=0})},30000);
