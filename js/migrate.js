/* migrate.js — Migración de una cuenta antigua (por código) a la cuenta actual de Firebase Auth: copia sus partidas, copias e identidad pública.
 * Lee: AUT (uid), GIDX, DB, key, san, glOk, SDK, acI; localStorage je_code (legado: lo propone y lo borra al migrar ese código). Escribe: Firebase migrados/<código> (reclamo, una sola vez), propietarios/<id> {u,c} (si copia la identidad: el código antiguo es la prueba que piden las reglas; sin lectura pública) y colonias/<uid>/{cu,i,p/<id>/s,p/<id>/c/*} copiando de colonias/<código>. Variable de módulo: MGB (migrando); nada en S.
 * NO debe: tocar S, borrar ni modificar el nodo antiguo, copiar la sesión (x), escribir el código antiguo fuera de migrados y propietarios, usar fetch directo (todo por authFetch). */
let MGB=0;
const MGC=['s','c/s0','c/s1','c/s2','c/previa'],mgU=(k,p)=>`${DB}/colonias/${k}/${p}.json`,mgM=k=>`${DB}/migrados/${k}.json`,mgP=i=>`${DB}/propietarios/${i}.json`;
const mgMsg=(t,ok)=>{const e=$('#mgt');if(e){e.textContent=t;e.style.color=ok?'#6fcf97':'#ff8a8a'}};
/* GET de un nodo como texto ('' si no existe); lanza si falla la petición */
async function mgGet(u){const r=await authFetch(u);if(!r.ok)throw new Error('mg');const t=await r.text();return t&&t!=='null'?t:''}
/* Diagnóstico del token (sin uid ni correo): ¿verificado?, ¿su sub coincide con AUT.uid? */
function mgTk(){try{const t=JSON.parse(atob(AUT.id.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));return`verificado=${t.email_verified}, uid=${t.sub===AUT.uid?'ok':'distinto'}`}catch(x){return'ilegible'}}
/* Modal sobre #md: se abre al entrar en una cuenta sin partidas (glEnter); «Empezar de cero» la cierra */
function mgOpen(){const m=$('#md');if(m.style.display==='flex')return;m.style.display='flex';
m.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>¿Tenías una cuenta antigua?</b><p class=st>Si jugabas con un código de cuenta, escríbelo y copiaremos sus partidas a esta cuenta. Lo antiguo no se borra.</p><input id=mgc maxlength=100 placeholder="Código de cuenta antiguo" value="${escH(localStorage.getItem('je_code')||'')}" autocapitalize=off autocomplete=off onkeydown="if(event.key==='Enter')mgGo()"><p class=st id=mgt style="min-height:16px;margin:8px 0 0"></p><div class=btr><button class=mcl id=mgz style="background:#26344f;color:var(--tx)" onclick="closeM()">Empezar de cero</button><button class=go style="background:#e8a86a" id=mgb onclick="mgGo()">Migrar</button></div></div>`}
async function mgGo(){const e=$('#mgc'),b=$('#mgb');if(!e||!b||MGB||b.disabled)return;const c=e.value.trim();if(!c){mgMsg('Escribe el código.');return}
MGB=1;b.disabled=true;e.disabled=true;mgMsg('Buscando la cuenta…',1);let r;
try{r=await mgRun(c)}catch(x){r={e:AUNET}}finally{MGB=0}
if(r.e){const b2=$('#mgb'),e2=$('#mgc');if(b2)b2.disabled=false;if(e2)e2.disabled=false;mgMsg(r.e);return}
const l=localStorage.getItem('je_code');if(l&&key(l)===key(c))localStorage.removeItem('je_code');
closeM();toast(`Cuenta migrada: ${r.n} partida${r.n>1?'s':''}`+(r.cu?'. Esta cuenta conserva su nombre público.':''));glEnter(AUT.uid,0,1)}
/* Acción real: {e} con el texto del error o {n,cu} (partidas copiadas; cu = 1 si no se copió la identidad antigua porque esta cuenta ya tenía una). Reanudable: reclamar de nuevo con el mismo uid sigue; el índice se escribe el último, así que una copia a medias no cuenta como cuenta con partidas */
async function mgRun(c){const o=key(c),d=key(AUT.uid);if(!o)return{e:'Escribe el código.'};
let ix;try{ix=san(JSON.parse(await mgGet(mgU(o,'i'))||'null'))}catch(x){return{e:AUNET}}
const g=ix&&ix.g&&typeof ix.g==='object'?ix.g:{},ids=Object.keys(g).filter(k=>glOk(k)&&g[k]&&typeof g[k].n==='string'&&g[k].n.trim());
if(!ids.length)return{e:'No hay partidas con ese código. Revisa que esté bien escrito.'};
mgMsg('Reclamando el código…',1);let q;
try{q=await authFetch(mgM(o),{method:'PUT',headers:{'if-match':'null_etag'},body:JSON.stringify({u:AUT.uid,t:Date.now()})})}catch(x){return{e:AUNET}}
if(q.status===401){try{const q2=await authFetch(mgM(o),{method:'PUT',body:JSON.stringify({u:AUT.uid,t:Date.now()})});if(q2.ok)q=q2}catch(x){}}
if(q.status===412||q.status===401||q.status===403){let g,m=null;try{g=await authFetch(mgM(o));if(g.ok){const t=await g.text();m=t&&t!=='null'?JSON.parse(t):null}}catch(x){return{e:AUNET}}
if(!g.ok){let d='';try{d=(await q.clone().text()).slice(0,120)}catch(z){}return{e:`La base ha rechazado el reclamo del código (error ${q.status}/${g.status}). Respuesta: ${d||'vacía'}. Token: ${mgTk()}.`}}if(!m)return{e:`No se pudo reclamar el código (error ${q.status}). Inténtalo de nuevo.`};if(m.u!==AUT.uid)return{e:'Ese código ya se migró a otra cuenta. Si es tuyo, entra con esa cuenta.'}}
else if(!q.ok)return{e:'No se pudo reclamar el código. Inténtalo de nuevo.'};
const nw={};let i=0;
for(const id of ids){mgMsg(`Copiando partida ${++i} de ${ids.length}…`,1);let ok=0;
for(const x of MGC){const p=`p/${id}/${x}`;let t;try{t=await mgGet(mgU(o,p))}catch(z){return{e:AUNET}}
if(!t){if(x==='s')break;continue}
let w;try{w=await authFetch(mgU(d,p),{method:'PUT',body:t})}catch(z){return{e:AUNET}}
if(!w.ok)return{e:'No se pudo copiar una partida. Vuelve a intentarlo.'};if(x==='s')ok=1}
if(ok){const s=g[id],e={n:s.n.slice(0,30),t:Math.max(0,+s.t||0)};if(SDK.includes(s.s))e.s=s.s;if(s.a===1)e.a=1;if(s.f===1)e.f=1;nw[id]=e}}
const n=Object.keys(nw).length;if(!n)return{e:'Las partidas de ese código están vacías.'};
let cu=0;mgMsg('Copiando la identidad…',1);
try{const a=await mgGet(mgU(o,'cu')),b=a?JSON.parse(a):null;if(b&&acI(b.id)){const t=await mgGet(mgU(d,'cu')),oc=t?JSON.parse(t):null;
if(oc&&acI(oc.id)&&oc.id!==b.id)cu=1;
else{const pw=await authFetch(mgP(b.id),{method:'PUT',body:JSON.stringify({u:AUT.uid,c:decodeURIComponent(o)})});if(!pw.ok)return{e:'No se pudo copiar la identidad. Vuelve a intentarlo.'};
if(!oc){const w=await authFetch(mgU(d,'cu'),{method:'PUT',headers:{'if-match':'null_etag'},body:JSON.stringify({id:b.id})});if(w.status===412)cu=1;else if(!w.ok)return{e:'No se pudo copiar la identidad. Vuelve a intentarlo.'}}}}}catch(x){return{e:AUNET}}
let w;try{w=await authFetch(mgU(d,'i'),{method:'PUT',body:JSON.stringify({u:'',g:nw})})}catch(x){return{e:AUNET}}
return w.ok?{n,cu}:{e:'No se pudo guardar la lista de partidas. Vuelve a intentarlo.'}}
