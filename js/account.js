/* account.js — Entidad «cuenta»: la identidad pública de quien juega, distinta del uid de Firebase Auth y del correo (que nunca se escriben en cuentas ni nombres). Aquí crecerán logros, hitos y lo social.
 * Lee/escribe: Firebase colonias/<uid>/cu {id} (enlace uid → id; se crea con if-match null_etag), bloqueos/<id> {<id>:ms} (cuentas bloqueadas; privado), cuentas/<id> {n,t,tn,am,ma,sr,se,ns,ch,vg,pg,pc,vis,cos} (tn = ms del último cambio de nombre, ma = máximo de amigos; cos = título y marco elegidos, lo escribe cosmetics.js; perfil público: nombre, creación, victorias vg {idPartida:{t,s?,a?}} y fotos de partida pg {idPartida:{t, y marcadores de 2-3 letras minúsculas con un entero 1 a 1.000.000}} (las escriben achievements.js), amigos, solicitudes recibidas (con v = 1 si ya la abriste) y enviadas, amigos nuevos sin ver, chats {idAmigo:{t,l?}} con el ms del último mensaje y si hay sin leer; los escribe messages.js) y nombres/<minúsculas> {i,n} (nombre único; con if-match null_etag) y propietarios/<id> {u} (enlaza el id público con el uid; sin lectura pública, solo lo leen las reglas de la base para saber quién es dueño de cada id; se escribe antes que cu). Variables de módulo: ACC (cuenta cargada {id,n,t,am,sr,se,ns,ch,vg,pg}; id vacío = aún sin identidad), ACD (clave de la cuenta que la cargó), ACB (escritura en curso), ACPG (WeakMap: el `pg` de cada perfil, ligado a su objeto `vg`, para que `achCalc(vg)` y `achOf(vg)` lo vean sin cambiar a quien los llama); nada en S ni localStorage.
 * NO debe: tocar S, guardar la partida, definir reglas de juego ni escribir el uid ni el correo fuera de propietarios (nunca en cuentas ni nombres). */
let ACC=null,ACD='',ACB=0;
const ACNW=864e5;
const ACPG=new WeakMap(),ACX=new WeakMap();
const acOk=n=>/^[A-Za-z0-9_-]{3,20}$/.test(n),acI=i=>/^c[a-z0-9]{9}$/.test(i),acK=n=>n.toLowerCase(),
acU=i=>`${DB}/cuentas/${i}.json`,acPU=i=>`${DB}/propietarios/${i}.json`,acL=()=>`${DB}/colonias/${key()}/cu.json`,acBU=i=>`${DB}/bloqueos/${i}.json`,acNU=n=>`${DB}/nombres/${acK(n)}.json`,
acNew=()=>'c'+Array.from(crypto.getRandomValues(new Uint8Array(9)),b=>'abcdefghijklmnopqrstuvwxyz0123456789'[b%36]).join('');
/* Perfil de Firebase → forma segura (lo que llega de fuera pasa por san) */
function acP(d){d=san(d);d=d&&typeof d==='object'?d:{};const o={n:typeof d.n==='string'&&acOk(d.n)?d.n:'',t:Math.max(0,+d.t||0),am:{},sr:{},se:{},ns:{},ch:{},vg:{},pg:{},pc:Math.min(1e6,Math.max(0,Math.floor(+d.pc||0))),vis:{},cos:csCl(d.cos),ma:{},tn:Math.max(0,+d.tn||0)};
for(const k in d.ma)if(/^a[0-9]{1,2}$/.test(k)&&+d.ma[k]>0)o.ma[k]=+d.ma[k];
for(const k in d.vis)if(/^[a-z0-9_]{1,12}$/.test(k)&&+d.vis[k]===1)o.vis[k]=1;
for(const k in d.am)if(acI(k))o.am[k]=Math.max(1,+d.am[k]||1);
for(const k in d.se)if(acI(k))o.se[k]=Math.max(1,+d.se[k]||1);
for(const k in d.ns)if(acI(k))o.ns[k]=Math.max(1,+d.ns[k]||1);
for(const k in d.ch){const x=d.ch[k];if(acI(k)&&x&&typeof x==='object'){o.ch[k]={t:Math.max(0,+x.t||0)};if(+x.l===1)o.ch[k].l=1}}
for(const k in d.vg){const x=d.vg[k];if(/^g[a-z0-9]{6,20}$/.test(k)&&x&&typeof x==='object'&&+x.t>0){o.vg[k]={t:+x.t};if(SDK.includes(x.s))o.vg[k].s=x.s;if(+x.a===1)o.vg[k].a=1;if(x.x==='i'||x.x==='a')o.vg[k].x=x.x}}
for(const k in d.pg){const x=d.pg[k];if(/^g[a-z0-9]{6,20}$/.test(k)&&x&&typeof x==='object'&&+x.t>0){const q={t:+x.t};for(const c in x){if(!/^[a-z]{2,3}$/.test(c))continue;const v=Math.floor(+x[c]);if(v>=1)q[c]=Math.min(v,1e6)}o.pg[k]=q}}
for(const k in d.sr){const x=d.sr[k];if(acI(k)&&x&&typeof x==='object'&&+x.t>0){o.sr[k]={x:typeof x.x==='string'?x.x.slice(0,140):'',t:Math.max(0,+x.t||0)};if(+x.v===1)o.sr[k].v=1}}
ACPG.set(o.vg,o.pg);ACX.set(o.vg,o);return o}
/* Perfil de la cuenta `i`; null si no se pudo leer (una cuenta que no existe da n vacío) */
async function acGet(i){try{const r=await authFetch(acU(i));return r.ok?acP(await r.json()):null}catch(e){return null}}
/* Cuentas bloqueadas (nodo privado bloqueos/<id>); si no se puede leer, se queda con `d` */
async function acBlq(i,d){try{const r=await authFetch(acBU(i));if(!r.ok)return d;const x=san(await r.json()),o={};for(const k in x)if(acI(k))o[k]=Math.max(1,+x[k]||1);return o}catch(e){return d}}
/* Máximo de amigos: `ma.a<n>` = ms en que se llegó a `n` amigos (umbrales de los logros de amigos); solo se añade, así eliminar un amigo no quita logros ni nivel */
function acMa(){if(!ACC||!ACC.id)return;const l=Object.values(ACC.am).sort((a,b)=>a-b),o={};for(const e of ACHA){const q=e[5];if(e[4]==='am'&&l.length>=q&&!ACC.ma['a'+q]){ACC.ma['a'+q]=l[q-1];o[`cuentas/${ACC.id}/ma/a${q}`]=l[q-1]}}if(Object.keys(o).length)acPatch(o)}
/* ms que faltan para poder cambiar el nombre a `n`; la primera elección y cambiar solo mayúsculas no esperan */
const acWait=n=>ACC&&ACC.n&&ACC.tn&&acK(n)!==acK(ACC.n)?Math.max(0,ACC.tn+ACNW-Date.now()):0;
/* Carga en ACC la cuenta de este uid; false si falla */
async function acLoad(){const c=key();
try{const r=await authFetch(acL());if(!r.ok)return false;const l=san(await r.json());let a={id:'',n:'',t:0,am:{},sr:{},se:{},ns:{},ch:{},vg:{},pg:{},pc:0,vis:{},cos:{},ma:{},tn:0,bl:{}};ACPG.set(a.vg,a.pg);
if(l&&acI(l.id)){const p=await acGet(l.id);if(!p)return false;a={id:l.id,...p,bl:await acBlq(l.id,ACC&&ACD===c&&ACC.bl||{})}}
if(key()!==c)return false;ACX.set(a.vg,a);ACC=a;ACD=c;acMa();await achSeed();return true}catch(e){return false}}
/* Escritura atómica en varias rutas a la vez (PATCH sobre la raíz); un valor null borra */
async function acPatch(o){try{return(await authFetch(`${DB}/.json`,{method:'PATCH',body:JSON.stringify(o)})).ok}catch(e){return false}}
/* Elegir o cambiar el nombre público: devuelve '' si va bien o el texto del error. La primera vez crea además la identidad (id). Si se corta entre medias puede quedar un nombre reservado a esta cuenta, que se recupera al reintentarlo */
async function acSetName(n){if(ACB)return'Espera un momento…';if(!ACC)return'La cuenta no está cargada';if(!acOk(n))return'Usa de 3 a 20 caracteres: letras, números, _ y -';
ACB=1;
try{if(!ACC.id){const id=acNew(),pr=await authFetch(acPU(id),{method:'PUT',body:JSON.stringify({u:AUT.uid})});if(!pr.ok)return'No se pudo crear la cuenta';
const r=await authFetch(acL(),{method:'PUT',headers:{'if-match':'null_etag'},body:JSON.stringify({id})});
if(r.ok)ACC.id=id;else if(r.status===412){await acLoad();if(!ACC||!ACC.id)return'No se pudo crear la cuenta'}else return'No se pudo crear la cuenta'}
if(ACC.n)await acLoad();
const w=acWait(n);if(w)return`Podrás cambiar el nombre en ${fmtT(Math.ceil(w/1000))}`;
const k=acK(n),o=ACC.n?acK(ACC.n):'',t=ACC.t||Date.now();
if(k!==o){const q=await authFetch(acNU(n),{method:'PUT',headers:{'if-match':'null_etag'},body:JSON.stringify({i:ACC.id,n})});
if(!q.ok){if(q.status!==412)return'No se pudo guardar el nombre';const v=await authFetch(acNU(n)),x=v.ok?san(await v.json()):null;if(!x||x.i!==ACC.id)return'Ese nombre ya está en uso'}}
const u={[`nombres/${k}`]:{i:ACC.id,n},[`cuentas/${ACC.id}/n`]:n,[`cuentas/${ACC.id}/t`]:t};if(o&&o!==k){u[`nombres/${o}`]=null;u[`cuentas/${ACC.id}/tn`]={'.sv':'timestamp'}}
if(!await acPatch(u)){if(k!==o)await acPatch({[`nombres/${k}`]:null});return'No se pudo guardar el nombre'}
if(o&&o!==k)ACC.tn=Date.now();ACC.n=n;ACC.t=t;ACD=key();await achSeed();return''}
catch(e){return'No se pudo conectar con Firebase'}finally{ACB=0}}
