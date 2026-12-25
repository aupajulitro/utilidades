/* messages.js — Mensajes (sección del menú de la cuenta): lista de conversaciones por último mensaje, buscador solo entre tus amigos y chat a pantalla completa (enviar, editar o borrar el último mensaje si es tuyo; máx. MSX mensajes por chat: al pasarse se borra el más viejo) y borrado de las conversaciones con cuentas que ya no son amigas.
 * Lee/escribe: Firebase chats/<idA>_<idB>/m/<clave> {a,x,t,e?} (ids ordenados; clave 'm' + ms + 2 letras) y el índice cuentas/<id>/ch/<idAmigo> {t,l?} (ms del último mensaje y 1 si hay sin leer), siempre con PATCH multi-ruta atómico (`acPatch` de account.js). Variables de módulo: MSO (chat abierto), MSM (sus mensajes), MSG (firma de lo pintado), MSE (clave del mensaje que se edita), MSQ (filtro de amigos), MST (intervalo del chat), MSL (leyendo); nada en S ni localStorage.
 * NO debe: tocar S, la partida ni localStorage, escribir fuera de chats y cuentas/<id>/ch ni definir reglas de juego. */
let MSO='',MSM=[],MSG='',MSE='',MSQ='',MST=0,MSL=0;
const MSX=50,MSC=256,
msN=()=>ACC&&ACD===key()?Object.keys(ACC.ch).filter(i=>ACC.ch[i].l&&ACC.am[i]).length:0,
msSg=()=>ACC&&ACD===key()?Object.keys(ACC.ch).map(i=>i+ACC.ch[i].t+(ACC.ch[i].l?'!':'')).join(','):'',
msPr=i=>[ACC.id,i].sort().join('_'),
msT=t=>new Date(t).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'}),
msClean=s=>(s||'').replace(/[<>"'`]/g,'').replace(/\s+/g,' ').trim().slice(0,MSC);
/* Mensajes de un chat de Firebase → lista ordenada de más viejo a más nuevo (lo que llega de fuera pasa por san) */
function msP(d,p){d=san(d);const r=[];if(d&&typeof d==='object')for(const k in d){const x=d[k];if(/^m\d{13}[a-z0-9]{2}$/.test(k)&&x&&typeof x.x==='string'&&p.includes(x.a))r.push({k,a:x.a,x:x.x.slice(0,MSC),t:Math.max(0,+x.t||0),e:x.e===1})}
return r.sort((a,b)=>a.k<b.k?-1:1)}
/* Mensajes del chat con la cuenta `i`; null si no se pudo leer */
async function msGet(i){try{const r=await authFetch(`${DB}/chats/${msPr(i)}/m.json`);return r.ok?msP(await r.json(),[ACC.id,i]):null}catch(e){return null}}
/* Rutas que borran la conversación con `i` (mensajes e índices de las dos cuentas) para sumarlas a un PATCH; null si no se pudieron leer los mensajes */
async function msWipe(i){const me=ACC.id,p=msPr(i),m=await msGet(i);if(m===null)return null;
const o={[`cuentas/${me}/ch/${i}`]:null,[`cuentas/${i}/ch/${me}`]:null};m.forEach(y=>o[`chats/${p}/m/${y.k}`]=null);return o}
/* Borra las conversaciones que queden con cuentas que ya no son amigas; la llama frInit con la cuenta recién leída */
async function msPurge(){if(ACB||!ACC||!ACC.id)return;const me=ACC.id,l=Object.keys(ACC.ch).filter(i=>!ACC.am[i]);if(!l.length)return;ACB=1;
try{for(const i of l){if(!ACC||ACC.id!==me)break;if(ACC.am[i])continue;const o=await msWipe(i);if(o&&await acPatch(o))delete ACC.ch[i]}}
finally{ACB=0}}
/* Nombres de amigos: se leen una vez (caché FRC de friends.js) y se repinta lo abierto */
function msNm(ids){const m=ids.filter(i=>!FRC[i]);if(!m.length)return;m.forEach(i=>FRC[i]={n:'…'});
Promise.all(m.map(async i=>{const p=await acGet(i);FRC[i]={n:p?p.n||'(sin nombre)':'?',l:p?achOf(p.vg):0,c:csSh(p)}})).then(msRp)}
function msRp(){const a=$('#msr'),b=$('#msv');if(a)a.innerHTML=msRes();if(b)b.innerHTML=msLst();msHd()}
/* Cabecera del chat abierto: estrella, nombre, título y marco */
function msHd(){const h=$('#msn');if(!h||!MSO)return;const c=frCs(MSO),v=$('#msb'),t=$('#msti'),b=$('#msh');h.textContent=frNmOf(MSO);if(v)v.innerHTML=achSt((FRC[MSO]||{}).l,30);if(t)t.innerHTML=csTt(c);if(b){b.classList.toggle('fm',!!c.m);b.style.setProperty('--fm',c.m?c.m.c:'')}}
/* Buscador: solo entre tus amigos, con un único botón (enviar mensaje); los resultados llevan cabecera «Resultados», borde discontinuo y si ya hay conversación */
function msRes(){if(!MSQ)return'';const l=Object.keys(ACC.am);msNm(l);const q=MSQ.toLowerCase(),r=l.map(i=>[i,frNmOf(i)]).filter(e=>e[1].toLowerCase().includes(q)).sort((a,b)=>a[1].localeCompare(b[1])).slice(0,8);
if(!r.length)return'<p class=st>Ningún amigo coincide.</p>';
return'<p class="st gsh">Resultados</p>'+r.map(([i,n])=>`<div class="card glr msrr${csFc(frCs(i))}"${csFs(frCs(i))}><div class=row>${frLv(i)}<div class=gln><div class=gnl><b>${escH(n)}</b></div>${csTt(frCs(i))}<span class=st>${ACC.ch[i]?'Ya tenéis conversación':'Sin conversación todavía'}</span></div><div class=gla>${frB('','msg','Enviar mensaje',`msOpen('${i}')`)}</div></div></div>`).join('')}
/* Conversaciones de tus amigos por último mensaje, con la etiqueta «Mensaje nuevo» si hay sin leer */
function msLst(){const l=Object.keys(ACC.ch).filter(i=>ACC.am[i]).sort((a,b)=>ACC.ch[b].t-ACC.ch[a].t);if(!l.length)return'<p class=st>Aún no tienes conversaciones. Busca a un amigo arriba para escribirle.</p>';msNm(l);
return l.map(i=>`<div class="card glr${csFc(frCs(i))}" role=button style="cursor:pointer${frCs(i).m?';--fm:'+frCs(i).m.c:''}" onclick="msOpen('${i}')"><div class=row>${frLv(i)}<div class=gln><div class=gnl><b>${escH(frNmOf(i))}</b>${ACC.ch[i].l?'<span class="glf en">Mensaje nuevo</span>':''}</div>${csTt(frCs(i))}<span class="st glt"><span>${msT(ACC.ch[i].t)}</span></span></div></div></div>`).join('')}
function msFil(v){MSQ=v.toLowerCase().replace(/[^a-z0-9_-]/g,'');msRp()}
/* Contenido de la sección Mensajes (lo llama glView de games.js); sin la cuenta cargada, la pantalla de carga o de error de friends.js */
function msView(){if(!ACC||ACD!==key())return frView();
return`${glIn('msq','Buscar entre tus amigos',MSQ,'msFil','maxlength=20')}<div id=msr>${msRes()}</div><p class="st gsh">Conversaciones</p><div id=msv>${msLst()}</div>`}
/* Chat a pantalla completa (capa #mso fuera de #md y de #app, bajo las modales) */
function msOpen(i){if(!ACC||!acI(i)||!ACC.am[i]){toast('Solo puedes escribir a tus amigos');return}
frSeen(i);MSO=i;MSM=[];MSG='';MSE='';msNm([i]);
let o=$('#mso');if(!o){o=document.createElement('div');o.id='mso';document.body.appendChild(o)}
o.innerHTML=`<div class=msw><div class=msh id=msh><span id=msb>${frLv(i)}</span><div style="flex:1;min-width:0"><b id=msn style="display:block">${escH(frNmOf(i))}</b><span id=msti></span></div><button type=button aria-label=Cerrar onclick="msClose()">✕</button></div><div id=msl class=msl><p class=st style="text-align:center">Cargando…</p></div><div id=msa class=msa></div><div id=mse class=mse style="display:none"></div><textarea id=msx maxlength=${MSC} rows=2 placeholder="Escribe un mensaje" oninput="msCn()"></textarea><div class=msf><span id=mscn class=st></span><button class=go id=mssb onclick="msSend()">Enviar</button></div></div>`;
msHd();msCn();msLoad(1);clearInterval(MST);MST=setInterval(()=>{if(!document.hidden)msLoad(0)},10000)}
function msClose(){clearInterval(MST);MST=0;MSO='';MSM=[];MSE='';const o=$('#mso');if(o)o.remove();if(frOn()){render();acLoad().then(()=>{if(frOn()&&!MSO)render()})}}
/* Contador «x de 256» (verde, amarillo cerca del límite, rojo al llegar) */
function msCn(){const e=$('#msx'),c=$('#mscn');if(!e||!c)return;const n=e.value.length;c.innerHTML=`<span style="color:${semC(n,200,240)}">${n}</span> de ${MSC}`}
/* Lee el chat; al abrirlo y cada 10 s. Si el último mensaje es del amigo, se marca como leído (l) */
async function msLoad(f){if(!MSO||MSL)return;MSL=1;const i=MSO;
try{if(!ACC.am[i]){toast('Ya no sois amigos');msClose();return}
const m=await msGet(i);if(i!==MSO)return;
if(m===null){const l=$('#msl');if(f&&l)l.innerHTML='<p class=st style="color:#ff8a8a;text-align:center">No se pudo cargar el chat. Comprueba la conexión y las reglas de Firebase.</p>';return}
const g=m.map(z=>z.k+z.e+z.x).join('|'),z=m.length?m[m.length-1]:null;
if(f||g!==MSG){MSM=m;MSG=g;msRl(f)}
if(z&&z.a===i&&(f||ACC.ch[i]&&ACC.ch[i].l)){if(ACC.ch[i])delete ACC.ch[i].l;acPatch({[`cuentas/${ACC.id}/ch/${i}/l`]:null})}}
finally{MSL=0}}
/* Pinta mensajes (más viejo arriba) y, bajo ellos, editar y borrar solo si el último es tuyo; `f` o estar abajo del todo = bajar al final */
function msRl(f){const l=$('#msl'),a=$('#msa');if(!l||!a)return;const me=ACC.id,m=MSM,z=m.length?m[m.length-1]:null;
if(MSE&&!(z&&z.k===MSE&&z.a===me))msEc();
const bt=l.scrollHeight-l.scrollTop-l.clientHeight<40;
l.innerHTML=m.length?m.map(x=>`<div class="msm ${x.a===me?'me':'th'}"><div class=mbb>${escH(x.x)}</div><span class=mst>${msT(x.t)}${x.e?' · editado':''}</span></div>`).join(''):'<p class=st style="text-align:center">Aún no hay mensajes. Escribe el primero.</p>';
if(f||bt)l.scrollTop=l.scrollHeight;
a.innerHTML=z&&z.a===me&&!MSE?`<span class=st>Tu último mensaje</span>${frB('','edit','Editar mensaje','msEd()')}${frB('rd','trash','Borrar mensaje','msDelAsk()')}`:''}
function msEd(){const z=MSM.length?MSM[MSM.length-1]:null,e=$('#msx');if(!z||z.a!==ACC.id||!e)return;MSE=z.k;e.value=z.x;msCn();
$('#mssb').textContent='Guardar';const b=$('#mse');b.style.display='flex';b.innerHTML=`<span class=st>Editando tu último mensaje</span><button type=button class=gib aria-label="Cancelar edición" onclick="msEc()">${gly('close',16)}</button>`;msRl();e.focus()}
function msEc(){MSE='';const e=$('#msx'),b=$('#mse'),s=$('#mssb');if(e)e.value='';if(b)b.style.display='none';if(s)s.textContent='Enviar';msCn();if(e)msRl()}
/* Enviar o guardar la edición: relee la cuenta y el chat antes de escribir; nuevo mensaje, índices de las dos cuentas y recorte a MSX en un solo PATCH */
async function msSend(){if(ACB||!MSO)return;const i=MSO,e=$('#msx'),x=msClean(e?e.value:'');if(!x){toast('Escribe un mensaje');return}
ACB=1;
try{if(!await acLoad()){toast('No se pudo conectar con Firebase');return}
if(!ACC.am[i]){toast('Ya no sois amigos');msClose();return}
const me=ACC.id,m=await msGet(i);if(m===null){toast('No se pudo conectar con Firebase');return}
const z=m.length?m[m.length-1]:null,p=msPr(i);
if(MSE){if(!z||z.k!==MSE||z.a!==me){toast('Ya no es tu último mensaje');if(i===MSO){MSM=m;MSG='';msEc()}return}
if(x!==z.x&&!await acPatch({[`chats/${p}/m/${z.k}`]:{a:me,x,t:z.t,e:1}})){toast('No se pudo guardar el cambio');return}
if(x!==z.x){z.x=x;z.e=true}
if(i===MSO){MSM=m;MSG='';msEc()}toast('Mensaje editado');return}
const t=Math.max(Date.now(),z?z.t+1:0),k='m'+t+Array.from(crypto.getRandomValues(new Uint8Array(2)),b=>'abcdefghijklmnopqrstuvwxyz0123456789'[b%36]).join(''),
o={[`chats/${p}/m/${k}`]:{a:me,x,t},[`cuentas/${me}/ch/${i}`]:{t},[`cuentas/${i}/ch/${me}`]:{t,l:1}};
m.slice(0,Math.max(0,m.length-MSX+1)).forEach(y=>o[`chats/${p}/m/${y.k}`]=null);
if(!await acPatch(o)){toast('No se pudo enviar el mensaje');return}
m.push({k,a:me,x,t,e:false});ACC.ch[i]={t};
if(i===MSO){MSM=m.slice(-MSX);MSG='';if(e)e.value='';msCn();msRl(1)}}
finally{ACB=0}}
/* Borrar el último mensaje (solo si es tuyo): confirmación con cfOpen; los índices de las dos cuentas pasan al mensaje anterior o desaparecen si no queda ninguno */
function msDelAsk(){const z=MSM.length?MSM[MSM.length-1]:null;if(!z||z.a!==ACC.id)return;cfOpen({t:'Borrar mensaje',i:'Se borrará <b>tu último mensaje</b> para los dos. No se puede deshacer.',g:'Borrar',c:'#ff8a8a',f:()=>msDel(z.k)})}
async function msDel(k){if(ACB||!MSO)return;const i=MSO;ACB=1;
try{if(!await acLoad()){toast('No se pudo conectar con Firebase');return}
const m=await msGet(i),q=await acGet(i);if(m===null||!q){toast('No se pudo conectar con Firebase');return}
const me=ACC.id,z=m.length?m[m.length-1]:null;
if(!z||z.k!==k||z.a!==me){toast('Ya no es tu último mensaje');if(i===MSO){MSM=m;MSG='';msRl()}return}
const pv=m.length>1?m[m.length-2]:null,o={[`chats/${msPr(i)}/m/${k}`]:null};
if(pv){o[`cuentas/${me}/ch/${i}/t`]=pv.t;o[`cuentas/${me}/ch/${i}/l`]=null;o[`cuentas/${i}/ch/${me}/t`]=pv.t;o[`cuentas/${i}/ch/${me}/l`]=pv.a===me&&q.ch[me]&&q.ch[me].l?1:null}
else{o[`cuentas/${me}/ch/${i}`]=null;o[`cuentas/${i}/ch/${me}`]=null}
if(!await acPatch(o)){toast('No se pudo borrar. Inténtalo de nuevo');return}
if(pv)ACC.ch[i]={t:pv.t};else delete ACC.ch[i];
toast('Mensaje borrado');if(i===MSO){m.pop();MSM=m;MSG='';msRl()}}
finally{ACB=0}}
