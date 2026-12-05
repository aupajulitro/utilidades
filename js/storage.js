/* storage.js — Persistencia: Firebase (juego_espacial/<code>, juego_espacial_copias), copias y archivos, migración de partidas (norm, prep), load/save/logout.
 * localStorage: je_code, je_sp (lee), je_bk_<code>. Escribe S al cargar.
 * NO debe: contener reglas de juego. Campos nuevos de S: valor por defecto en norm/prep, nunca renombrar.
 * Movido tal cual de juego-espacial.html original; ver ARCHITECTURE.md. */

const DB='https://lista-compra-3e6a2-default-rtdb.europe-west1.firebasedatabase.app';
/* Seguridad de datos externos: todo lo que llega de Firebase o de un archivo pasa por san() (al principio de prep) y okS() antes de usarse */
let SAN=0;
const escH=s=>String(s).replace(/[&<>"'`]/g,c=>'&#'+c.charCodeAt(0)+';');
function san(o,d=0){if(d>24){SAN++;return null}
if(typeof o==='string'){const s=o.replace(/[<>"'`]/g,'');if(s!==o)SAN++;if(s.length>2000){SAN++;return s.slice(0,2000)}return s}
if(typeof o==='number'){if(!isFinite(o)||Math.abs(o)>1e15){SAN++;return isFinite(o)?Math.sign(o)*1e15:0}return o}
if(Array.isArray(o)){if(o.length>2000){SAN++;o.length=2000}for(let i=0;i<o.length;i++)o[i]=san(o[i],d+1);return o}
if(o&&typeof o==='object'){for(const k of Object.keys(o)){if(k==='__proto__'||k==='constructor'||k==='prototype'||k.length>100){delete o[k];SAN++;continue}o[k]=san(o[k],d+1)}return o}
return o}
const okS=d=>!!d&&typeof d==='object'&&typeof d.t==='number'&&Array.isArray(d.u)&&!!d.tech&&typeof d.tech==='object'&&!!d.fleet&&typeof d.fleet==='object'&&Array.isArray(d.cs)&&d.cs.length>0&&d.cs.every(p=>!!p&&typeof p==='object'&&typeof p.id==='number'&&!!p.b&&typeof p.b==='object'&&!!p.r&&typeof p.r==='object');
const cdWeak=c=>!!c&&c.trim().length<10;
function cdHint(){const e=$('#cdw');if(e)e.textContent=cdWeak($('#cd').value)?'Código corto: cualquiera podría adivinarlo y entrar en tu partida. Para una partida nueva, usa uno largo.':''}
function cdGen(){const a=new Uint8Array(16),c='abcdefghjkmnpqrstuvwxyz23456789';crypto.getRandomValues(a);const s=Array.from(a,x=>c[x%c.length]).join('').replace(/(.{4})(?=.)/g,'$1-');$('#cd').value=s;const e=$('#cdw');if(e)e.textContent='Apúntalo: es la llave de tu partida. Si ya tienes una partida, no lo uses aquí (se crearía una nueva).'}
function norm(p){p.bq=p.bq||[];p.sqq=p.sqq||[];p.rqq=p.rqq||[];for(const k of['o','k','w','t','p','v','r'])p.b[k]=p.b[k]||0;if(p.b.z==null)p.b.z=Math.min(10,Math.max(0,Math.max(...['m','c','g','a','s','l','u','d','h','w','t','p'].map(x=>p.b[x]||0))-2));p.rb0=p.rb0??(p.id?8+(p.id*7)%23:10);p.rb=p.rb??p.rb0;p.dm=p.dm||[];p.dc=p.dc||{};p.st=p.st||0;p.fl=p.fl||{};for(const k of'ecrfkas')p.fl[k]=p.fl[k]||0;if(p.rr){const r=p.rr;delete p.rr;const it={k:r.k,c:r.c,rep:1};if(r.acc)it.acc=1;if(!p.q)p.q={...it,end:r.end};else p.bq.unshift({...it,L:p.b[r.k]})}}
const key=()=>encodeURIComponent(code.replace(/[.$#\[\]\/]/g,'_'));
let ET=null,SV=0,CK=0;
async function save(){if(!S||!code||SV)return;SV=1;advance(Date.now());
try{if(!await seOk()){SV=0;return}const r=await fetch(`${DB}/juego_espacial/${key()}.json`,{method:'PUT',headers:ET?{'if-match':ET}:{},body:JSON.stringify(S),keepalive:true});
if(r.status===412){SV=0;st='Partida actualizada en otro dispositivo';setSt();toast('Partida actualizada en otro dispositivo: recargando');load(code);return}
if(!r.ok)throw 0;ET=r.headers.get('ETag');dirty=false;st='Guardado';autoBackup()}
catch(e){st='Sin guardar (revisa la conexión o las reglas de Firebase)'}SV=0;setSt()}
async function checkNew(){if(!S||!code||dirty||!ET||SV||CK)return;CK=1;
try{const r=await fetch(`${DB}/juego_espacial/${key()}.json`,{headers:{'X-Firebase-ETag':'true'}});const e=r.headers.get('ETag');if(r.ok&&e&&e!==ET&&!dirty&&!SV){CK=0;load(code);return}}catch(e){}CK=0}
let BK={};
async function autoBackup(){const n=Date.now(),lk='je_bk_'+code;if(n-(+localStorage.getItem(lk)||0)<18e5)return;
try{const r=await fetch(`${DB}/juego_espacial_copias/${key()}/s${Math.floor(n/18e5)%3}.json`,{method:'PUT',body:JSON.stringify(S)});if(r.ok)localStorage.setItem(lk,n)}catch(e){}}
function dlBackup(){advance(Date.now());const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));a.download=`colonias-${new Date().toISOString().slice(0,16).replace(/[:T]/g,'-')}.json`;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function restState(d){if(!okS(d)){toast('El archivo no es una partida válida');return}
cfOpen({t:'Restaurar copia',i:'Esto reemplazará tu partida actual por la copia. Antes se guardará una copia "previa" de la actual.',g:'Restaurar',x:'openBk()',f:()=>restDo(d)})}
function restDo(d){closeM();try{fetch(`${DB}/juego_espacial_copias/${key()}/previa.json`,{method:'PUT',body:JSON.stringify(S)})}catch(e){}
S=JSON.parse(JSON.stringify(d));prep();S.t=Date.now();SP=S.cs.some(c=>c.id===SP)?SP:S.cs[0].id;dirty=true;ET=null;toast('Copia restaurada');save();render()}
function restFile(inp){const f=inp.files[0];if(!f)return;if(f.size>5e6){toast('El archivo es demasiado grande para ser una partida');return}const r=new FileReader();r.onload=()=>{try{restState(JSON.parse(r.result))}catch(e){toast('El archivo no es una partida válida')}};r.readAsText(f)}
async function openBk(){const m=$('#md');m.style.display='flex';let lst='';
try{const r=await fetch(`${DB}/juego_espacial_copias/${key()}.json`);BK=(await r.json())||{};const it=Object.entries(BK).filter(([k,v])=>/^(s[0-2]|previa)$/.test(k)&&v&&v.cs).sort((a,b)=>b[1].t-a[1].t);
lst=it.length?it.map(([k,v])=>`<button class=go style="margin-top:8px;background:#26344f;color:var(--tx)" onclick="restState(BK.${k})">${k==='previa'?'Restaurar la partida previa a la última restauración':'Restaurar copia de hace '+fmtT(Math.round((Date.now()-v.t)/1000))}</button>`).join(''):'<p class=st>Aún no hay copias automáticas.</p>'}catch(e){lst='<p class=st>No se pudieron leer las copias automáticas.</p>'}
m.innerHTML=`<div class=card style="width:100%;max-width:420px;max-height:80vh;overflow:auto"><b>Copias de seguridad</b><p class=st>Además de tu partida, se guarda una copia automática cada 30 minutos (las 3 últimas).</p>${cdWeak(code)?'<p class=st style="color:#f2c94c">Tu código de partida es corto y fácil de adivinar. Para cambiarlo: descarga una copia, entra con un código largo nuevo y usa «Restaurar desde archivo».</p>':''}<button class=go onclick="dlBackup()">Descargar copia (archivo)</button><button class=go style="margin-top:8px;background:#26344f;color:var(--tx)" onclick="$('#bf').click()">Restaurar desde archivo</button><input type=file id=bf accept=".json,application/json" style="display:none" onchange="restFile(this)"><div class=st style="margin-top:12px">Copias automáticas</div>${lst}<button class=go style="margin-top:12px;background:none;color:var(--mu);border:1px solid var(--ln)" onclick="closeM()">Cerrar</button></div>`}
function setSt(){const e=$('#st');if(e)e.textContent=st}
function prep(){san(S);if(SAN){console.warn('san: '+SAN+' valores corregidos al cargar');SAN=0}S.mis=S.mis||[];S.known=S.known||[0];S.fleet.r=S.fleet.r||0;for(const k of['f','k','a','s'])S.fleet[k]=S.fleet[k]||0;S.un=S.un||{};S.rd=S.rd||{};S.tr=S.tr||{};S.tb=S.tb||{};S.wr=S.wr||{};for(const k in S.rd)if(!S.wr[k])S.wr[k]={w:S.rd[k],t:Date.now()};S.ru=S.ru||genRU();S.rk=S.rk||[];S.rv=S.rv||{};S.rl=S.rl||{};S.ru.forEach(u=>{if(S.rv['p'+u.id]==null)S.rv['p'+u.id]=Date.now()});for(const k in T)S.tech[k]=S.tech[k]||0;for(const g of TGR)if(!S.tech[g.k]&&(g.t.some(k=>S.tech[k]>0)||S.cs.some(p=>(p.rq&&g.t.includes(p.rq.k))||(p.rqq||[]).some(i=>g.t.includes(i.k)))))S.tech[g.k]=1;S.cs.forEach(norm);{const h=S.cs[0];for(const k in S.fleet)if(S.fleet[k]>0){h.fl[k]=(h.fl[k]||0)+S.fleet[k];S.fleet[k]=0}}S.cs.forEach(p=>{p.b.u=p.b.u||0;p.b.d=p.b.d||0;p.b.h=p.b.h||0});S.net=S.net||{m:0,c:0,g:0};S.fleet.s=0;S.cs.forEach(p=>{p.fl.s=0;const rf=c=>{const r=R(p);for(const x in c)r[x]+=c[x]};if(p.sq&&p.sq.t==='s'){rf(p.sq.c);delete p.sq}p.sqq=p.sqq.filter(i=>{if(i.t!=='s')return true;rf(i.c);return false});if(!p.sq&&p.sqq.length)nextShip(p,Date.now())});if(S.rq){S.cs[0].rq=S.rq;delete S.rq}if(S.sq){S.cs[0].sq=S.sq;delete S.sq}S.nv=S.nv||Date.now()+(300+Math.random()*300)*1000;{const sv=+localStorage.getItem('je_sp');SP=S.cs.some(c=>c.id===sv)?sv:S.cs[0].id}S.cnt=S.cnt||{};for(const k of['rep','sac','trd','ref','cor','rp'])S.cnt[k]=S.cnt[k]||0;S.cnt.sacT=S.cnt.sacT||[];S.acc=S.acc||0;S.sh=S.sh||0;S.ne=S.ne||Date.now()+(1200+Math.random()*1200)*1000;S.hist=S.hist||[];S.cx=S.cx||[];S.rt=S.rt||[];S.bo=S.bo||0;S.fg=S.fg||[];S.iv=S.iv&&typeof S.iv==='object'?S.iv:{};S.iv.pts=(Array.isArray(S.iv.pts)?S.iv.pts:[]).filter(x=>Number.isInteger(x)&&x>0);S.iv.ne=+S.iv.ne||Date.now()+LVP.iv[0]*1000;S.ph=(Array.isArray(S.ph)?S.ph:[]).filter(x=>x&&typeof x.t==='number'&&typeof x.m==='number'&&typeof x.c==='number'&&typeof x.g==='number').slice(-PHN);S.ark=S.ark||{};for(const k of'smchwa')S.ark[k]=S.ark[k]||0;S.po=(Array.isArray(S.po)?S.po:[]).filter(x=>x&&typeof x==='object'&&Number.isInteger(x.id)&&x.id>=3000&&Number.isInteger(x.z)&&PKS.includes(x.k)&&[x.t,x.x,x.y,x.dist].every(v=>typeof v==='number')&&x.dist>=1&&Array.isArray(x.rich)&&x.rich.length===3&&x.rich.every(v=>typeof v==='number')).slice(0,40);S.pi=Math.max(3000,+S.pi||0,...S.po.map(x=>x.id+1));S.pn=+S.pn||Date.now()+(LVP.po.pn[0]+Math.random()*LVP.po.pn[1])*1000;
if(!S.ob){S.ob={};for(const c of OB){let i=0;while(i<c.l.length&&obOk(c.l[i]))i++;S.ob[c.id]=i}}for(const c of OB)if(S.ob[c.id]==null)S.ob[c.id]=0}
async function load(c){const fresh=!S;code=c.trim();if(!code)return;localStorage.setItem('je_code',code);err='';st='Cargando…';S=null;render();
try{let r;try{r=await fetch(`${DB}/juego_espacial/${key()}.json`,{headers:{'X-Firebase-ETag':'true'}})}catch(e){r=await fetch(`${DB}/juego_espacial/${key()}.json`)}
if(!r.ok)throw 0;ET=r.headers.get('ETag');const d=await r.json();if(d&&!okS(d)){err='La partida guardada no tiene un formato válido; no se ha cargado ni modificado.';render();return}if(fresh)await seClaim();
S=d||newGame();prep();const away=d?Date.now()-S.t:0,t0=tot();const h0=new Set(S.hist);LOG=[];advance(Date.now());const evl=LOG;LOG=null;dirty=!d;if(away>9e5)showAway(away,t0,evl,S.hist.filter(e=>!h0.has(e)));st=d?'Partida cargada':'Partida nueva';if(!d)save()}
catch(e){S=null;err='No se pudo conectar con Firebase. Comprueba las reglas de la base de datos.'}render()}
function logout(){code='';S=null;localStorage.removeItem('je_code');render()}

/* Vistas */
