/* moon.js — Luna de una colonia (v261, v263): la vista Luna de la vista de colonia (pastillas Colonia / Luna `moonTabs`, `CIV`, botón ⓘ `moonBd`), los acordeones Planeta / Luna de la pestaña Colonia (`cmAcc`, `cmTog`) y la tarjeta con su foto y sus mejoras (`moonOpen`, modal sobre `#md`).
 * Lee: P(SP) (mn, mr, lx), U, LVP, LX, lmP, gly, chips de coste, closeM. Escribe (v331-v333, solo `lxPay`, `lxStep`, `lpGo` y `lpRun`): `p.lx`, `p.lp`, `p.fl.e` y `R(p)` de la colonia; nada de localStorage; estado propio (no se guarda): MNI (¿existe img/moon/moon.webp?), CIV (vista elegida), CMA (acordeones abiertos). Imagen: img/moon/moon.webp (si falta, el icono `moon` de GLY).
 * Expedición lunar (v331): cadena de pasos (`LX`, `LVP.lx`) que hay que completar antes de construir en la luna; cada paso es una orden local de la colonia con coste y temporizador que gasta un explorador de `p.fl.e` mientras dura (no es una misión: no sale en el mapa ni en Colas). `lxCard` (tarjeta con la lista de pasos y ✓ amarilla; la usa el acordeón Luna de `view`), `lxCity` (resumen en la vista Luna de city.js), `lxOpen`/`lxLive` (modal), `lxGo` (orden del jugador), `lxRun` (la llama `advance`); `lxPay` (pagar un paso) y `lxStep` (terminarlos) no tocan la pantalla ni las señales y los usa también la IA.
 * Señales lunares (v333): con la cadena completa, cada luna recibe de vez en cuando una señal (`LP`, `LVP.lp`; `p.lp` = {k,t,e,n}) que se explora con una orden local (`lpGo`, gasta 1 explorador `LVP.lp.ex` s, sin misión) y deja un premio pendiente de decisión (choices.js); `lpRun` (la llama `lxRun`) las crea, las caduca y paga; `lpCard` (acordeón Luna y modal), `lpBd` (insignia en la vista Luna).
 * NO debe: mutar S fuera de `lxPay`/`lxStep`/`lpGo`/`lpRun`, tocar colas, guardado ni fórmulas; las cifras salen de LVP, no se escriben aquí. */
let MNI=0,CIV=0,CMA={};
if(typeof Image!=='undefined'){const im=new Image();im.onload=()=>{MNI=1};im.src='img/moon/moon.webp'}
const mnPc=x=>Math.round(x*100)+' %';
/* Vista Luna de la colonia (v263): `CIV` (0 Colonia, 1 Luna; solo de sesión) lo cambian las pastillas `moonTabs` con `moonSet`; `moonBd(p)` el botón ⓘ (arriba a la derecha de `#cit`) que abre la tarjeta `moonOpen`; la ilustración y sus edificios los pinta city.js. */
const moonSet=v=>{CIV=v;ciRef()};
function moonTabs(p){if(!p||!p.mn)return'';const b=(v,ic,t)=>`<button type="button" onclick="moonSet(${v})" style="display:flex;align-items:center;gap:6px;padding:7px 14px;border-radius:18px;font:700 13px system-ui,sans-serif;cursor:pointer;${CIV===v?'background:#1d2b49;color:var(--tx);border:2px solid #8fa3c8':'background:#0f1626;color:#7d8fb5;border:1px solid #2c3a58'}">${gly(ic,16)}${t}</button>`;
return`<div style="position:absolute;left:0;right:0;top:calc(var(--sat,0px) + 52px);display:flex;justify-content:center;gap:8px;z-index:2">${b(0,'sun','Colonia')}${b(1,'moon','Luna')}</div>`}
function moonBd(p){if(!p||!p.mn)return'';return`<div onclick="moonOpen()" aria-label="Luna" style="position:absolute;left:90%;top:8%;width:11%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:#1a2336;border:2px solid #8fa3c8;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#8fa3c8;font-size:22px">ⓘ</div>`}
/* Acordeón de la pestaña Colonia (Planeta / Luna), como los de Laboratorio (`lbAcc`): cabecera tocable y debajo, plegable y cerrado al entrar, `inner`; `CMA` = abiertos (no se guarda; `view` lo vacía al salir de Colonia o sin luna) */
function cmAcc(k,t,ic,c,n,x,inner){const o=!!CMA[k];return`<div class=card onclick="cmTog('${k}')" style="display:flex;align-items:center;gap:12px;cursor:pointer"><span style="display:flex;color:${c}">${gly(ic,28,c)}</span><div style="flex:1"><b>${t}</b><div class=st>${n} edificios</div></div>${x?`<div class=st style="flex:none;white-space:nowrap;font-size:11px">${x}</div>`:''}<span id=cmc${k} style="color:var(--mu);font-size:14px">${o?'▴':'▾'}</span></div><div id=cmb${k} style="display:${o?'block':'none'}">${inner}</div>`}
function cmTog(k){CMA[k]=!CMA[k];const b=$('#cmb'+k),c=$('#cmc'+k);if(b)b.style.display=CMA[k]?'block':'none';if(c)c.textContent=CMA[k]?'▴':'▾'}
/* Tarjeta de la luna de la colonia seleccionada */
function moonOpen(){const p=P(SP),m=$('#md');if(!S||!p||!p.mn||m.style.display==='flex')return;
const mi=['metal','cristal','gas'].map((n,i)=>[n,Math.round((lmP(p,i)-1)*100)]).filter(x=>x[1]>0).map(x=>`+${x[1]} % de ${x[0]}`).join(', ')||'sin bonus',
ln=(t,d)=>`<div style="margin-top:10px"><b>${t}</b><div class=st>${d}</div></div>`;
m.style.display='flex';
m.innerHTML=`<div class=card style="width:100%;max-width:420px;max-height:80vh;overflow:auto">${MNI?'<div style="width:100%;max-width:280px;aspect-ratio:1;margin:0 auto 10px;border-radius:12px;background:url(img/moon/moon.webp) center/cover;border:1px solid #2a3b5e"></div>':`<div style="width:100%;max-width:280px;aspect-ratio:1;margin:0 auto 10px;border-radius:12px;background:#111c31;border:1px solid #2a3b5e;display:flex;align-items:center;justify-content:center;color:#8fa3c8">${gly('moon',96)}</div>`}<b style="display:block;text-align:center;font-size:18px">Luna de ${U(p.id).name}</b><p class=st style="text-align:center">Un satélite natural en órbita de la colonia, con una pequeña explotación minera y una base de apoyo.</p>
<div style="margin-top:12px"><b>Mejoras de la luna</b></div>
${ln('Escombros','Tras un ataque, los escombros devuelven el '+mnPc(LVP.de[3])+' del coste de lo perdido (una colonia sin luna recupera el '+mnPc(LVP.de[0])+').')}
${ln('Defensa','La defensa de la colonia aumenta un '+mnPc(LVP.de[4])+'.')}
${ln('Mina lunar','Aumenta la producción de esta colonia: '+mi+'.')}
${ln('Viajes','Las misiones que salen de esta colonia recorren '+lmB(p.id)+' anillos menos de distancia: viajes más cortos, menos Propulsión necesaria y más alcance.')}
<button class=go style="margin-top:14px;background:#26344f;color:var(--tx)" onclick="closeM()">Cerrar</button></div>`}
/* Expedición lunar (v331): `p.lx` = {n pasos hechos, t fin (ms) del paso en curso, 0 si no hay}; rules.js (`lxN`, `lxDone`) la usa para bloquear los edificios lunares */
const lxC=n=>({m:LVP.lx[n][1],c:LVP.lx[n][2],g:LVP.lx[n][3]});
function lxWhy(p){if(lxDone(p))return'Completa';if(p.lx.t>0)return'Expedición en curso';if(!(p.fl.e>0))return'Requiere un explorador en casa';if(!afford(R(p),lxC(lxN(p))))return'Faltan recursos';return''}
/* Tarjeta de la cadena (como arkPart): lista de pasos con ✓ amarilla, el paso siguiente con su coste (chips con data-k/data-n: `tick` los pone en rojo con lack) y su botón; con `b` verdadero va sin el `.card` (dentro de la modal) */
function lxCard(p,b){const n=lxN(p),L=LVP.lx.length,w=n<L?lxWhy(p):'',r=R(p),x=LX[n];
const rows=LX.map((y,j)=>{const d=j<n,nx=j===n;return`<div style="display:flex;align-items:center;gap:8px;padding:3px 0;opacity:${d||nx?1:.45}"><span style="width:18px;text-align:center;color:${d?'#f2c94c':nx?'#e8a86a':'var(--tx)'}">${d?'✓':nx?'▶':'○'}</span><span class=st style="margin:0;${nx?'color:#e8a86a;font-weight:700':''}">${j+1}. ${y.n}</span></div>`}).join('');
let a;if(n>=L)a='<p class=st style="margin-top:10px;color:var(--ok)">✓ Expedición completada: ya puedes construir en la luna.</p>';
else{const c=lxC(n);a=`<div style="margin-top:10px"><b>Paso ${n+1}: ${x.n}</b><div class=st>${x.d}</div><div class=chs style="margin-top:6px">${['m','c','g'].map(k=>`<i class="ch ${k}${r[k]<c[k]?' lack':''}" data-k="${k}" data-n="${c[k]}">${fmt(c[k])} ${RN[k]}</i>`).join('')}</div><div class=st>Duración: ${fmtT(LVP.lx[n][0])} · gasta 1 explorador mientras dura.</div></div>${p.lx.t>0?`<div class=st style="margin-top:8px;color:#f2c94c">En curso · <span data-end="${p.lx.t}"></span></div>`:`<button class="go nw" style="margin-top:8px${w?';background:#26344f;color:var(--tx)':''}" onclick="lxGo()">${w?`Iniciar paso ${n+1} · ${w}`:`Iniciar paso ${n+1}`}</button>`}`}
return`${b?'<div>':'<div class=card>'}<div class=row><b style="font-size:16px">${gly('moon',20,'#8fa3c8')} Expedición lunar</b><span class=lv>${n}/${L}</span></div><p class=st>Antes de construir en la luna hay que prepararla. Cada paso necesita un explorador de la colonia.</p><div>${rows}</div>${a}</div>`}
/* Resumen en el centro de la vista Luna mientras la cadena no está completa: tocarlo abre la modal */
function lxCity(p){const n=lxN(p),L=LVP.lx.length;return`<div onclick="lxOpen()" style="position:absolute;left:50%;top:50%;width:62%;transform:translate(-50%,-50%);padding:14px 10px;border-radius:14px;background:#0f1626ee;border:2px solid #f2c94c;text-align:center;cursor:pointer"><b>Expedición lunar ${n}/${L}</b><div class=st>${p.lx.t>0?'En marcha: '+LX[n].n:LX[n].n}</div><div class=st>Toca para ver los pasos</div></div>`}
let LXT=0,LXQ='';
const lxSg=p=>JSON.stringify([p.id,p.lx,p.lp,p.fl.e]);
function lxOpen(){const p=P(SP),m=$('#md');if(!S||!p||!p.mn||m.style.display==='flex')return;m.style.display='flex';
m.innerHTML=`<div class=card style="width:100%;max-width:420px;max-height:85vh;overflow:auto"><div id=lxb>${lxIn(p,1)}</div><button class=go style="margin-top:12px;background:#26344f;color:var(--tx)" onclick="closeM()">Cerrar</button></div>`;LXQ=lxSg(p);if(!LXT)LXT=setInterval(lxLive,1000)}
/* mientras la modal está abierta, la repinta cada segundo solo si cambia algo; se para sola al cerrarla */
function lxLive(){const b=$('#lxb'),w=$('#md'),p=S&&P(SP);if(!b||!p||!w||w.style.display==='none'){clearInterval(LXT);LXT=0;return}if(lxSg(p)!==LXQ){LXQ=lxSg(p);b.innerHTML=lxIn(p,1)}}
/* Acción real: paga el paso, gasta el explorador y fija el fin (sin pantalla: la usan `lxGo` y la IA) */
function lxPay(p){if(!p.mn||lxWhy(p))return;const n=lxN(p),c=lxC(n),r=R(p);for(const k in c)r[k]-=c[k];p.fl.e--;p.lx.t=Date.now()+LVP.lx[n][0]*1000}
/* Orden del jugador */
function lxGo(){const p=P(SP);if(!S||!p||!p.mn)return;const w=lxWhy(p);if(w){toast(w);return}const n=lxN(p),y=$('#app').scrollTop;lxPay(p);toast(`Expedición lunar: ${LX[n].n} (${fmtT(LVP.lx[n][0])})`);change();$('#app').scrollTop=y;lxLive()}
/* Termina los pasos cuyo tiempo ha llegado, devuelve el explorador y suma el paso, en las colonias de S.cs (las del jugador o, dentro de aiCtx, las de la IA) */
function lxStep(now){let ch=false;S.cs.forEach(p=>{if(p.lx&&p.lx.t>0&&p.lx.t<=now){const n=lxN(p);p.lx={n:Math.min(LVP.lx.length,n+1),t:0};p.fl.e++;ch=true;toast(`Expedición lunar en ${U(p.id).name}: ${LX[n].n} completado`+(lxDone(p)?'. ¡Ya puedes construir en la luna!':''),p.id,'b')}});return ch}
/* La llama `advance` (también con la sesión cerrada): pasos de la expedición y señales lunares del jugador */
function lxRun(now){const ch=lxStep(now),c2=lpRun(now);return ch||c2}
/* Señales lunares (v333): `p.lp` = {k tipo de `LP` o '', t creación (ms), e fin (ms) de la exploración (0 = no se explora), n próximo intento de aparición (ms)}; solo con la luna y la expedición completa */
const lxIn=(p,b)=>lxDone(p)?lpCard(p,b):lxCard(p,b),lpT=()=>(LVP.lp.pn[0]+Math.random()*LVP.lp.pn[1])*1000;
function lpWhy(p){if(!p.lp.k)return'No hay señal';if(p.lp.e>0)return'Exploración en curso';if(!(p.fl.e>0))return'Requiere un explorador en casa';return''}
/* Tarjeta de la señal (en el acordeón Luna, sobre los edificios, y en la modal; con `b` va sin el `.card` y, sin señal, con un texto) */
function lpCard(p,b){const q=p.lp;if(!q.k)return b?'<div><b>Señal lunar</b><p class=st>No hay ninguna señal ahora mismo. Aparecen de vez en cuando en la luna y desaparecen si no las visitas.</p></div>':'';
const x=LP[q.k],w=lpWhy(p);
return`${b?'<div>':'<div class=card>'}<div class=row><b style="font-size:16px">${gly(x.g,20,x.c)} Señal lunar: ${x.n}</b></div><p class=st>${x.d}</p><div class=st>Exploración: ${fmtT(LVP.lp.ex)} · gasta 1 explorador mientras dura.</div>${q.e>0?`<div class=st style="margin-top:8px;color:#f2c94c">Explorando · <span data-end="${q.e}"></span></div>`:`<div class=st style="margin-top:6px">Desaparece en <span data-end="${q.t+LVP.lp.cd*36e5}"></span></div><button class="go nw" style="margin-top:8px${w?';background:#26344f;color:var(--tx)':''}" onclick="lpGo()">${w?`Explorar · ${w}`:'Explorar'}</button>`}</div>`}
/* Insignia tocable de la señal en la vista Luna: abre la modal */
function lpBd(p){const x=LP[p.lp.k];return`<div onclick="lxOpen()" aria-label="Señal lunar" style="position:absolute;left:10%;top:8%;width:11%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:#1a2336;border:2px solid ${x.c};cursor:pointer;display:flex;align-items:center;justify-content:center">${gly(x.g,22,x.c)}</div>`}
/* Acción real: gasta el explorador y fija el fin de la exploración */
function lpGo(id){const p=P(id===undefined?SP:id);if(!S||!p||!p.mn)return;const w=lpWhy(p);if(w){toast(w);return}const y=$('#app').scrollTop;p.fl.e--;p.lp.e=Date.now()+LVP.lp.ex*1000;toast(`Exploración de la señal lunar: ${LP[p.lp.k].n} (${fmtT(LVP.lp.ex)})`);change();$('#app').scrollTop=y;lxLive()}
/* Señales de todas las colonias, fuera de la luna: fichas de Puerto → Lugares (`lpPc`) y de Misiones en curso (`lpMs`, solo las que se exploran) */
const lpAll=()=>S.cs.filter(p=>p.mn&&p.lp&&p.lp.k),
lpIm=p=>{const x=LP[p.lp.k],im=`<div class=ic>${gly(x.g,30,x.c)}</div>`;return`<span class=qi>${p.lp.e>0?prg(im,p.lp.e,LVP.lp.ex):im}</span>`},
lpSq=(st,f,lb,ic)=>`<div role=button aria-label="${lb}" onclick="${f}" style="width:44px;height:44px;flex:none;box-sizing:border-box;border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;${RBS[st]}">${gly(ic,22)}</div>`;
function lpPc(p){const q=p.lp,w=lpWhy(p),run=q.e>0;
return`<div class=card><div class=row><div class=pl>${lpIm(p)}<div><b>Señal lunar: ${LP[q.k].n}</b><div class=st>Luna de ${U(p.id).name}</div></div></div>${lpSq(run?'run':w?'off':'ok',w?`toast('${w}')`:`lpGo(${p.id})`,'Explorar señal','scout')}</div><div class=st style="margin-top:6px">${run?'Explorando':'Desaparece en'} <span data-end="${run?q.e:q.t+LVP.lp.cd*36e5}"></span></div></div>`}
function lpMs(p){return`<div class=card><div class=row><div class=pl>${lpIm(p)}<div><b>Explorando señal lunar: ${LP[p.lp.k].n}</b><div class=st>Luna de ${U(p.id).name}</div></div></div><div style="display:flex;align-items:center;gap:8px"><span class=lv data-end="${p.lp.e}"></span>${lpSq('off',"toast('Esta exploración no se puede cancelar')",'Cancelar misión','recall')}</div></div></div>`}
/* Premio seguro de la señal: producción de la colonia × 60 × minutos × reparto; queda pendiente de decisión (choices.js), que lo entrega sin pasar de `capN` */
function lpPay(p,q){S.cnt.lun=(S.cnt.lun||0)+1;const k=q.k,mn=LVP.lp.mn[0]+LVP.lp.mn[1]*(S.tech.s||0),w=LVP.lp.rw[k],g={};for(let i=0;i<3;i++)g['mcg'[i]]=Math.max(0,Math.round(prod(p,i)*60*mn*w[i]));
chAdd({k,to:p.id,t:q.e,r:g});toast(`Señal lunar (${LP[k].n}) en ${U(p.id).name} explorada: espera tu decisión.`,p.id,'b')}
/* La llama `lxRun` (y esta `advance`): paga las exploraciones terminadas y devuelve el explorador, caduca las señales sin explorar y, cuando toca, crea una nueva (como mucho una por luna; con una ausencia larga solo sale una) */
function lpRun(now){let ch=false;S.cs.forEach(p=>{if(!p.mn||!lxDone(p))return;let q=p.lp;
if(q.e>0){if(q.e>now)return;lpPay(p,q);p.fl.e++;q=p.lp={k:'',t:0,e:0,n:q.n};ch=true}
else if(q.k&&now>q.t+LVP.lp.cd*36e5){q=p.lp={k:'',t:0,e:0,n:q.n};ch=true}
if(!q.n)q.n=now+lpT();else if(now>=q.n){q.n=now+lpT();if(!q.k){q.k=LPK[Math.floor(Math.random()*LPK.length)];q.t=now;ch=true;toast('Nueva señal lunar en '+U(p.id).name+': '+LP[q.k].n,p.id,'b')}}
if(q.k&&!q.e&&now-q.t<5000)swAdd(p.id,LP[q.k].c,()=>{const l=(P(p.id)||{}).lp;return !!l&&!!l.k&&!l.e&&l.t===q.t},'lp'+p.id+'_'+q.t)});return ch}
