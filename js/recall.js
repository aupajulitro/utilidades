/* recall.js — Cancelar misiones en vuelo (explorar, colonizar, saquear, trasladar flota, comerciar con Cargueros): botón en Flota → Misiones en curso + modal de confirmación; la misión pasa a una de vuelta (k:'b') que dura el tiempo ya recorrido y al llegar devuelve naves y recursos; guarda `st` (cuándo empieza a volver) para que el mapa la dibuje.
 * Lee/Escribe: S.mis, la flota (p.fl) y los recursos del planeta de origen (vía R). Estado propio de sesión, no se guarda: RCM (misión del modal abierto).
 * NO debe: tocar colas, Firebase ni fórmulas de rules. Acoplamientos: toast, change, closeM (como dismantle/convoy); engine→rcDone.
 */
let RCM=null;
const rcFind=(to,end)=>S.mis.find(m=>m.to===to&&m.end===end&&'xcrtq'.includes(m.k));
const rcT=m=>{const t=travT(m.to,mOr(m).id);return m.k==='r'||m.k==='q'?2*t:t};
const rcEl=(m,now=Date.now())=>Math.max(0,Math.min(rcT(m),rcT(m)-(m.end-now)/1000));
const rcOff=m=>(m.k==='r'||m.k==='q')&&2*rcEl(m)>rcT(m);
const rcNm=m=>m.to>=100&&m.to<1000&&!S.rk.includes(m.to)?'un puesto rival':U(m.to).name;
const RCK={x:'exploración',c:'colonización',r:'saqueo',t:'traslado',q:'comercio'},rcKn=m=>m.cq?'conquista':m.gr?'refuerzo':m.mc?'trato':m.nt?'civilización':m.ia?'sondeo':RCK[m.k];
function rcEx(m){if(!'xcrtq'.includes(m.k))return'';const off=rcOff(m);return`<button class=go style="margin-top:8px;background:#e8a86a" ${off?'disabled':''} onclick="rcOpen(${m.to},${m.end})">Cancelar misión</button>${off?'<div class=st data-why style="margin-top:6px;color:#f2c94c">Ya está de vuelta</div>':''}`}
function rcOpen(to,end){const m=rcFind(to,end);if(!m)return;if(rcOff(m))return toast('Ya está de vuelta: no se puede cancelar');RCM={to,end};const o=m.res?P(m.o)||S.cs[0]:null,md=$('#md');md.style.display='flex';
md.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>Cancelar ${rcKn(m)} de ${rcNm(m)}</b><p class=st>${m.k==='r'?'Vuelven tus '+mTx(m):m.k==='q'?(m.n>1?'Vuelven tus '+m.n+' Cargueros':'Vuelve tu Carguero'):m.k==='t'?'Vuelven tus '+xfTx(m):m.k==='c'?(m.nt?(m.n>1?'Vuelven los '+m.n+' misioneros':'Vuelve el misionero'):m.n>1?'Vuelven los '+m.n+' colonizadores':'Vuelve el colonizador'):(m.n>1?'Vuelven los '+m.n+' exploradores':'Vuelve el explorador')} en <b>${fmtT(Math.round(rcEl(m)))}</b> (el tiempo ya recorrido). No pierdes nada${m.k==='r'?(m.cq?' y la conquista no se llega a hacer':' y el saqueo no se llega a hacer'):''}.${o?` Los recursos ${m.k==='t'||m.k==='q'?'':'del convoy '}vuelven a ${U(o.id).name}.`:''}${m.cu?` La cultura (${fmt(m.cu)}) vuelve entonces, sin pasar del tope.`:''}</p>
<div class=row style="gap:8px;margin-top:6px"><button class="go mcl" style="background:#26344f;color:var(--tx)" onclick="closeM()">Mantener</button><button class=go style="background:#e8a86a" onclick="rcSend()">Cancelar misión</button></div></div>`}
function rcSend(){const r=RCM;RCM=null;closeM();if(r)recall(r.to,r.end)}
function recall(to,end){const m=rcFind(to,end);if(!m||rcOff(m))return;const t=Date.now(),el=Math.round(rcEl(m)),r={k:'b',w:m.k,to:m.to,st:t,end:t+el*1000};for(const x of['n','f','res','o','cu','nt','ia','mc','mv'])if(m[x]!=null)r[x]=m[x];S.mis[S.mis.indexOf(m)]=r;if(m.mc&&S.mc.e===m.mv)S.mc.u=0;
toast(`Misión cancelada (${rcKn(m)} de ${rcNm(m)}): vuelven en ${fmtT(el)}`);const y=$('#app').scrollTop;change();$('#app').scrollTop=y}
function rcDone(m){const nm=rcNm(m);let t;
if(m.w==='r'){const fl=mFl(m),f=mOr(m).fl;rdTy().forEach(x=>{f[x]=(f[x]||0)+(fl[x]||0)});t=`La flota de saqueo ha vuelto de ${nm}`}
else if(m.w==='t'||m.w==='q'){const f=mOr(m).fl;for(const x in m.f||{})f[x]=(f[x]||0)+m.f[x];t=m.w==='q'?`Los Cargueros han vuelto de ${nm}`:`La flota ha vuelto de ${nm}`;if(m.res){const o=mOr(m);for(const k in m.res)R(o)[k]+=m.res[k];t+=`; los recursos vuelven a ${U(o.id).name}`}}
else if(m.w==='x'){mOr(m).fl.e+=m.n||1;t=m.n>1?`Los ${m.n} exploradores han vuelto de ${nm}`:`El explorador ha vuelto de ${nm}`}
else{mOr(m).fl[m.nt?'m':'c']+=m.n||1;t=m.nt?(m.n>1?`Los ${m.n} misioneros han vuelto de ${nm}`:`El misionero ha vuelto de ${nm}`):m.n>1?`Los ${m.n} colonizadores han vuelto de ${nm}`:`El colonizador ha vuelto de ${nm}`;if(m.res){const o=P(m.o)||S.cs[0];for(const k in m.res)R(o)[k]+=m.res[k];t+=`; los recursos vuelven a ${U(o.id).name}`}}

if(m.cu){cuAdd(m.cu,mOr(m));t+=cuM()?'; recuperas lo pagado en lugar de cultura':'; recuperas la cultura (sin pasar del tope)'}
toast(t,null,'f')}
