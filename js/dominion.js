/* dominion.js — Dominio de zonas (v274, fase 1): contigüidad de zonas, puestos rivales sometidos (títeres, `S.sm`), puesto de avanzada (`S.av`; sin él no se coloniza, civiliza ni somete fuera de la zona Hogar), cultura que cuesta ambas cosas (`S.cu`, v283), zona dominada con el borde verde en el mapa y ficha del puesto de avanzada.
 * Lee: S.ru, S.rk, S.sm, S.av, S.cs, S.mis, S.tech, S.cx, p.fl, R(p), zonas de fog.js y rasgos de zones.js. Escribe: S.sm, S.av, S.cx (anula contraataques del puesto sometido), S.mis, p.fl y los recursos de la colonia de origen (vía dmGo, dmAvGo, dmDone) y del Hogar o la red (tributo de los títeres, dmPay, v277; pago de niveles de mina, dmIvGo, v280), y S.sm[..].n (niveles comprados, v280); estado de sesión propio DMA, DMB, DMV, DMT, DIM, DIT, DCM (no se guarda).
 * 7b-2b-1: `dmC`/`dmOth` hacen que dmZ, dmCand, cuN y dmDone sirvan al jugador activo (la IA dentro de `aiCtx`, con su `S.av`). 7b-2b-2: `dmOv` (vasallo del otro jugador) la leen dmSbWhy, dmArr, dmCivWhy y dmDone; dmPay, ctRun, dmIvGo y las sumisiones y civilizaciones también las corre la IA dentro de `aiCtx` (con su `S.sm` y su `S.ct`). * NO debe: tocar colas, guardado, fórmulas (usa rdPct, rdDef, exPc, need, travT de rules), S.rd, S.wr ni S.cnt. Someter reutiliza el modal de saqueo (`openRaid(id,1)` de raids.js); el puesto de avanzada usa `qtyOpen` (v328). */
let DMA=null,DMT=0;
const dmSm=id=>!!(S.sm&&S.sm['p'+id]),dmHas=i=>!!(S.av&&S.av['z'+i]);
/* zona central del jugador activo (0; la de origen de la IA, `S.ai.z`, mientras corre `aiCtx`) y zona ocupada por el otro jugador (el jugador mira a la IA: su zona de origen, sus puestos o su misión de puesto; la IA, lo que el jugador ocupa, `AIZB`, calculado por `aiCtx` fuera de su contexto) */
const dmC=()=>AIX?S.ai.z:0,dmOth=i=>AIX?AIZB.has(i):aiOn()&&(i===S.ai.z||aiAvO(i)||S.ai.mis.some(m=>m.av&&m.to===1000+i));
/* ¿es vasallo del otro jugador (puesto sometido o nativo civilizado)? El jugador mira `S.ai.sm`; la IA, `AIVB` (tus vasallos y colonias, calculados por `aiCtx` antes de intercambiar el estado) */
const dmOv=id=>AIX?AIVB.has(id):aiOn()&&!!S.ai.sm['p'+id];
/* v298: nativos civilizados. Viven en `S.sm['p'+id]` (id de planeta < 100) con `nt:1`: son títeres de un planeta colonizable; `dmNt(id)` ¿es nativo civilizado? y `dmPu()` todos los vasallos (puestos rivales sometidos y nativos) como objetos de `U` */
const dmNt=id=>!!(S.sm&&S.sm['p'+id]&&S.sm['p'+id].nt),dmPu=()=>Object.keys(S.sm||{}).map(k=>U(+k.slice(1))).filter(u=>u&&u.rich);
/* Zonas contiguas (comparten un tramo de borde en los polígonos de fgGeo): se calcula al leer y se cachea por el objeto de fgGeo; nada se guarda */
function dmAdj(){const g=fgGeo();if(DMA&&DMA.g===g)return DMA.a;const a=g.z.map(()=>new Set()),
dp=(p,s,t)=>{const dx=t[0]-s[0],dy=t[1]-s[1],q=Math.max(0,Math.min(1,((p[0]-s[0])*dx+(p[1]-s[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(s[0]+dx*q-p[0],s[1]+dy*q-p[1])};
g.z.forEach((z,i)=>z.po.forEach((p,k)=>{const q=z.po[(k+1)%z.po.length];if(Math.hypot(q[0]-p[0],q[1]-p[1])<1)return;const m=[(p[0]+q[0])/2,(p[1]+q[1])/2];
g.z.forEach((y,j)=>{if(j===i||a[i].has(j))return;if(y.po.some((s,l)=>dp(m,s,y.po[(l+1)%y.po.length])<.5)){a[i].add(j);a[j].add(i)}})}));DMA={g,a};return a}
/* Zonas dominadas (con puesto de avanzada; la central cuenta siempre) y zonas ancla (las dominadas; las colonias ya no cuentan): desde una ancla o su contigua se puede someter y construir */
function dmZ(){const g=fgGeo(),dom=new Set(),anc=new Set([dmC()]);
g.z.forEach((z,i)=>{if(i===dmC()||dmHas(i))dom.add(i)});
dom.forEach(i=>anc.add(i));return{dom,anc}}
/* v282: tramos del borde de la zona `i` que dan al exterior del imperio, es decir, los que NO comparte con una zona dominada (`dom`, de dmZ); los que dan al borde del mapa también cuentan. Se calcula al leer y se cachea por el objeto de fgGeo (como dmAdj); devuelve el trazo SVG ('' si no hay) */
let DMB=null;
const dmDp=(p,s,t)=>{const dx=t[0]-s[0],dy=t[1]-s[1],q=Math.max(0,Math.min(1,((p[0]-s[0])*dx+(p[1]-s[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(s[0]+dx*q-p[0],s[1]+dy*q-p[1])};
function dmBr(i,dom){const g=fgGeo();if(!DMB||DMB.g!==g)DMB={g,e:[]};
if(!DMB.e[i]){const z=g.z[i],a=dmAdj()[i];DMB.e[i]=z.po.map((p,k)=>{const q=z.po[(k+1)%z.po.length],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];return{p,q,n:[...a].filter(j=>g.z[j].po.some((s,l)=>dmDp(m,s,g.z[j].po[(l+1)%g.z[j].po.length])<.5))}})}
let d='',x=null;DMB.e[i].forEach(o=>{if(o.n.some(j=>dom.has(j)))return;d+=(x===o.p?'L':'M'+o.p[0].toFixed(1)+' '+o.p[1].toFixed(1)+'L')+o.q[0].toFixed(1)+' '+o.q[1].toFixed(1);x=o.q});return d}
/* Frontera de las zonas de `set` con las esquinas redondeadas (también donde se juntan dos zonas): {zona: trazo}. Cada tramo lleva media curva en cada extremo, así conserva su color */
function dmRound(set){const g=fgGeo(),v=[],sg=[],out={},at=p=>v.find(o=>Math.hypot(o.p[0]-p[0],o.p[1]-p[1])<3)||v[v.push({p,s:[]})-1];
set.forEach(i=>{if(!g.z[i])return;dmBr(i,set);DMB.e[i].forEach(o=>{if(o.n.some(j=>set.has(j)))return;const a=at(o.p),b=at(o.q);if(a===b)return;const e={i,a,b};sg.push(e);a.s.push(e);b.s.push(e)})});
const f=p=>p[0].toFixed(1)+' '+p[1].toFixed(1),mix=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],
cut=(a,b)=>mix(a.p,b.p,Math.min(10/Math.hypot(b.p[0]-a.p[0],b.p[1]-a.p[1]),.45)),
end=(e,a,b)=>{if(a.s.length!==2)return{m:a.p,c:null,t:a.p};const o=a.s[a.s[0]===e?1:0],t=cut(a,b),u=cut(a,o.a===a?o.b:o.a),c=mix(a.p,t,.5);return{m:mix(c,mix(a.p,u,.5),.5),c,t}};
sg.forEach(e=>{const x=end(e,e.a,e.b),y=end(e,e.b,e.a);out[e.i]=(out[e.i]||'')+'M'+f(x.m)+(x.c?'Q'+f(x.c)+' '+f(x.t):'')+'L'+f(y.t)+(y.c?'Q'+f(y.c)+' '+f(y.m):'')});return out}
function dmCan(i){const{anc}=dmZ();if(anc.has(i))return'';const a=dmAdj();for(const j of anc)if(a[i]&&a[i].has(j))return'';return'Requiere una zona contigua a una dominada'}
/* Solo el puesto (o la zona Hogar propia) permite colonizar, civilizar y someter en una zona; `dmPw(id)`: ¿se puede en la zona del planeta o puesto `id`? */
const DMNP='Requiere un puesto de avanzada en la zona',dmPw=id=>{const i=fgGeo().of[id];return i==null||i===dmC()||dmHas(i)};
const dmFree=i=>!S.ru.some(u=>fgGeo().of[u.id]===i),dmCand=i=>FGON&&i>0&&i!==dmC()&&i<fgGeo().z.length&&fgRv().has(i)&&!dmHas(i)&&!dmOth(i);
/* v283: cultura. Saldo en `S.cu`; N = zonas dominadas sin la central; el saldo no pasa de `cuCap` (las devoluciones tampoco, y nunca se resta saldo por el tope). Se paga al enviar (`m.cu`) y vuelve si la misión falla o se cancela */
const cuN=()=>[...dmZ().dom].filter(i=>i!==dmC()).length,cuCo=()=>cuCoN(cuN()),cuCap=()=>Math.round(LVP.cu[5]*cuCo()*(1+LVP.mu[1]*S.cs.filter(p=>lv(p,'mu')).length));
/* El primer puesto de avanzada no cuesta cultura */
const avCu=()=>cuN()?cuCo():0;
/* Escenario «La cultura del capital» (`mat` de LVP.sc): no hay saldo de cultura; `v` puntos de cultura se pagan y se devuelven en materiales (`cuMat`) de la colonia `p` (por defecto la seleccionada) */
const cuM=()=>scV('mat',0),cuMat=v=>({m:v*cuM()[0],c:v*cuM()[1],g:v*cuM()[2]}),
cuPlus=(c,v)=>{const x=cuMat(v),o={...c};for(const k in x)o[k]=(o[k]||0)+x[k];return o},
cuHas=(v,p)=>!v||(cuM()?afford(R(p||P(SP)),cuMat(v)):(S.cu||0)>=v),
cuTake=(v,p)=>{if(!cuM()){S.cu-=v;return}const r=R(p||P(SP)),x=cuMat(v);for(const k in x)r[k]-=x[k]},
cuCs=(c,p)=>Object.keys(c).filter(k=>c[k]>0).map(k=>dpLack(k,c[k],p)).join(' · ');
function cuAdd(x,p){if(cuM()){const r=R(p||S.cs[0]),c=cuMat(x);for(const k in c)r[k]+=c[k];return}const v=S.cu||0;S.cu=Math.max(v,Math.min(cuCap(),v+x))}
const cuPay=dt=>{const e=AIX?0:Math.max(0,Math.min(dt,((S.eo||0)-S.t)/1000+dt));cuAdd(cuBase()*(dt+e*(LVP.eo[1]-1))/3600)};
/* Modal de cultura (icono de la cabecera): solo lectura, se repinta cada segundo */
let CUT=0;
function cuBody(){const v=S.cu||0,m=cuCap(),r=cuRate(),t=cuRateP()*eoM(),w=cuWhy(),l=(a,b)=>`<div class=row style="margin-top:6px"><span>${a}</span><b>${b}</b></div>`;
return l('Saldo / máximo',fmt(Math.floor(v))+' / '+fmt(m))+l('Producción por hora','+'+fmt(r))+l('De tus colonias','+'+fmt(r-t))+l('De tus títeres y pueblos','+'+fmt(t))+l('Hasta el máximo',v>=m?'Al máximo':r>0?fmtT(Math.ceil((m-v)/r*3600)):'Sin producción')+l('Zonas dominadas (sin la central)',cuN())+`<div class=st style="margin-top:10px">Siguiente puesto de avanzada: <b>${cuLn()}</b></div><div class=st style="margin-top:4px;min-height:18px;color:${semC(w?0:1,1,0)}">${w?dmZy(w):'Puedes lanzar una misión de cultura.'}</div>`}
function cuOpen(){const m=$('#md');m.style.display='flex';
m.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>Cultura</b><div id=cub>${cuBody()}</div><button class="go mbt mcl" style="margin-top:12px;background:#26344f;color:var(--tx)" onclick="closeM()">Cerrar</button></div>`;
clearInterval(CUT);CUT=setInterval(()=>{const e=$('#cub');if(!e||m.style.display==='none'){clearInterval(CUT);return}e.innerHTML=cuBody()},1000)}
function cuBack(m){if(!m.cu)return'';cuAdd(m.cu,mOr(m));delete m.cu;return cuM()?' Recuperas lo pagado en lugar de cultura.':' Recuperas la cultura (sin pasar del tope).'}
/* v309: solo una misión de cultura a la vez. Cuenta una sumisión hasta que llega (`rs`) y un puesto de avanzada hasta que se resuelve; las canceladas (vueltas `k:'b'`) ya no llevan la marca */
const cuFly=()=>S.mis.some(m=>m.av||m.sb&&!m.rs&&m.cu||m.cq&&m.cu);
const cuWhy=()=>cuFly()?'Otra misión de cultura en camino':cuM()?(cuHas(avCu())?'':'Cultura insuficiente: faltan materiales'):(S.cu||0)<avCu()?`Cultura insuficiente (llevas ${fmt(Math.floor(S.cu||0))}/${fmt(avCu())})`:'';
function cuLn(){const c=avCu();if(!c)return'sin coste (primer puesto)';if(cuM())return cuCs(cuMat(c),P(SP));const v=S.cu||0,r=cuRate(),ok=v>=c;return`<span${ok?'':' class=lack style="color:#ff8a8a"'}>${fmt(c)} de cultura (tienes ${fmt(Math.floor(v))})${ok?'':r>0?' en '+fmtT(Math.ceil((c-v)/r*3600)):' · sin producción'}</span>`}
/* v302: chip del coste en cultura de una nave (ficha del Astillero e ⓘ): en rojo si no alcanza, con el tiempo que falta; lo repinta el intervalo de abajo (`data-cuch`) */
function cuChT(v){if(cuM())return'Total: '+cuCs(cuPlus(sbC(SH.m.b,v/SH.m.cu),v),P(SP));
const h=S.cu||0,r=cuRate(),ok=h>=v;return`${gly('culture',12,ok?undefined:'currentColor')} ${fmt(v)} Cultura${ok?'':v>cuCap()?' · supera el tope':r>0?' en '+fmtT(Math.ceil((v-h)/r*3600)):' · sin producción'}`}
const cuNo=v=>!cuM()&&(S.cu||0)<v,cuCh=v=>`<i class="ch${cuNo(v)?' lack':''}" data-cuch=${v}${cuNo(v)?' style="color:#ff8a8a"':''}>${cuChT(v)}</i>`;
/* Repinta cada segundo los costes de cultura a la vista (`.dmcu`) y las casillas del panel de zona del mapa (`zpUpd` de map.js) */
setInterval(()=>{if(!S)return;document.querySelectorAll('[data-cuch]').forEach(e=>{const v=+e.dataset.cuch,no=cuNo(v),h=cuChT(v);e.classList.toggle('lack',no);e.style.color=no?'#ff8a8a':'';if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}});
document.querySelectorAll('.dmcu').forEach(e=>{const h=cuLn();if(e.dataset.h!==h){e.dataset.h=h;e.innerHTML=h}});
zpUpd()},1000);
/* Motivo por el que no se puede someter el puesto `id` desde la colonia seleccionada ('' si se puede) */
function dmSbWhy(id){const u=U(id);if(!S.rk.includes(id))return'Explora el puesto primero';if(dmSm(id))return'Ya es un títere';if(dmOv(id))return'Ya es vasallo de otro jugador';if(S.mis.length>=1+S.tech.m)return'Sin misiones libres (Flotas coordinadas)';const n=need(u,SP);if(S.tech.p<n)return`Fuera de alcance: Propulsión ${n}`;if(!dmPw(id))return DMNP;return rdN(selFl())<1?'Necesitas corsarios':''}
/* Acción real de someter (la llama sendRaid con la flota elegida en el modal de saqueo): misión `k:'r'` con `sb:1`, ida y vuelta como un saqueo */
function dmGo(to,f){const n=rdN(f),w=dmSbWhy(to);if(w){toast(w);return}if(n<1||rdTy().some(t=>(f[t]||0)<0||(selFl()[t]||0)<(f[t]||0))||S.mis.some(m=>m.to===to))return;
const fl={};rdTy().forEach(t=>{if(f[t]>0){fl[t]=f[t];selFl()[t]-=f[t]}});S.mis.push({k:'r',to,n,f:fl,end:Date.now()+2*travT(to,SP)*1000,o:SP,sb:1});change()}
/* Puesto de avanzada: coste de la zona `i` (metal, cristal, gas × anillos de distancia) y motivo por el que no se puede construir */
const dmCo=i=>{const d=S.hm&&AIX?fgRg(i,mpXY(S.ai.h)||[0,0]):fgGeo().z[i].dist,b=LVP.dm[0];return{m:b[0]*d,c:b[1]*d,g:b[2]*d}};
function dmAvWhy(i){const to=1000+i;if(!dmCand(i))return'No se puede construir aquí';if(S.mis.some(m=>m.to===to))return'Misión en curso hacia la zona';const w=dmCan(i);if(w)return w;if(S.mis.length>=1+S.tech.m)return'Sin misiones libres (Flotas coordinadas)';const n=need(U(to),SP);if(S.tech.p<n)return`Fuera de alcance: Propulsión ${n}`;return selFl().c<1?'Necesitas un colonizador':cuWhy()}
/* Coste con `lack` en rojo recurso a recurso (CONVENTIONS); lo repinta cada segundo el intervalo DMT mientras el modal está abierto */
function dmCs(i){const c=cuM()?cuPlus(dmCo(i),avCu()):dmCo(i),p=P(SP),r=R(p);return[['m','metal'],['c','cristal'],['g','gas']].map(([k,n])=>{const v=c[k],ok=r[k]>=v,s=ok?0:avT(p,{[k]:v}),w=ok?'':s>0?' en '+fmtT(s):s===-1?' · mejora el almacén':' · sin producción';return`<span${ok?'':' class=lack style="color:#ff8a8a"'}>${fmt(v)} ${n}${w}</span>`}).join(' · ')}
/* v328: uno o varios colonizadores (suben el éxito, como colonizar y civilizar); el coste en recursos y cultura se paga una sola vez y los colonizadores se gastan todos al llegar. Modal sobre `qtyOpen`; estado de sesión `DAM` */
let DAM=null;
function dmAvPc(){const pc=Math.round(100*exPc('c',1000+DAM.i,DAM.n));return`Éxito <b style="color:${semC(pc,70,40)}">${pc}%</b> · dificultad ${exDf(1000+DAM.i)}/5`}
function dmAvUpd(){const e=$('#dap');if(DAM&&e)e.innerHTML=dmAvPc()}
function dmAvOpen(i){const w=dmAvWhy(i);if(w){toast(w);return}const Z=fgGeo().z[i],to=1000+i;DAM={i,n:1};
qtyOpen({t:'Construir puesto de avanzada',i:`Envías colonizadores a <b>${Z.name}</b> para levantar un puesto de avanzada: la zona pasa a estar dominada, podrás colonizar, civilizar, someter y conquistar en ella y expandirte a las contiguas. Viaje ${fmtT(travT(to,SP))}. Cuantos más envíes, más probable es el éxito. Se gastan todos al llegar, salga bien o mal; el coste solo se gasta si sale bien (si falla, vuelve a ${U(SP).name}).`,
pre:`<div class=st id=dap>${dmAvPc()}</div><div class=st>Coste (una sola vez): <span id=dmc>${dmCs(i)}</span>${cuM()?'':`<br>Cultura: <span class=dmcu>${cuLn()}</span>${avCu()?' (vuelve si falla)':''}`}</div>`,
rows:[{mn:1,mt:1,h:'Colonizadores',mx:()=>selFl().c,get:()=>DAM.n,set:v=>{DAM.n=Math.max(1,Math.min(selFl().c,Math.floor(+v||1)))},fm:n=>String(n)}],
gt:'Construir',go:'dmAvSend()',u:dmAvUpd});
clearInterval(DMT);DMT=setInterval(()=>{const e=$('#dmc');if(!e){clearInterval(DMT);DMT=0;return}e.innerHTML=dmCs(i)},1000)}
function dmAvSend(){const d=DAM;if(!d)return;DAM=null;closeM();dmAvGo(d.i,d.n)}
/* Acción real: paga el coste de R(colonia seleccionada), gasta el colonizador y lanza la misión `k:'c'` con `av:1` a la zona */
function dmAvGo(i,n){const to=1000+i,w=dmAvWhy(i);if(w){toast(w);return}const p=P(SP),c=dmCo(i);n=Math.max(1,Math.min(selFl().c,Math.floor(+n||1)));const cu=avCu();if(!afford(R(p),cuM()?cuPlus(c,cu):c)){toast('Faltan recursos para el puesto de avanzada');dmAvOpen(i);return}
const r=R(p);for(const k in c)r[k]-=c[k];cuTake(cu,p);selFl().c-=n;S.mis.push({k:'c',to,n,pr:exPc('c',to,n),end:Date.now()+travT(to,SP)*1000,res:{...c},o:SP,av:1,cu});toast((n>1?n+' colonizadores':'Colonizador')+' en camino a '+fgGeo().z[i].name+' ('+fmtT(travT(to,SP))+')');change()}
/* v275: la sumisión se resuelve al llegar la flota al puesto (la llama `advance`); `m.rs` la marca resuelta y la vuelta solo trae las naves */
function dmArr(m){const u=U(m.to),fl=mFl(m);let tx;m.rs=1;
if(!S.ru.some(r=>r.id===m.to)||dmSm(m.to)||dmOv(m.to))tx=`${u.name}: ya no se puede someter; la flota vuelve.`+cuBack(m);
else if(!dmPw(m.to))tx=`${u.name}: sin puesto de avanzada en la zona no se puede someter; la flota vuelve.`+cuBack(m);
else if(Math.random()<rdPct(fl,u)){if(!AIX)S.cnt.sub=(S.cnt.sub||0)+1;atkAdd(m.to);S.sm=S.sm||{};S.sm['p'+m.to]={t:Math.min(Date.now(),m.end-travT(m.to,mOr(m).id)*1000)};S.cx=S.cx.filter(c=>c.from!==m.to);delete m.cu;tx=`${u.name} se somete y pasa a ser un puesto títere: ya no es saqueable ni ataca`}
else{const lo={},left={};rdTy().forEach(x=>{const n=fl[x]||0,e=rdLost(n,x),i=Math.floor(e);lo[x]=Math.min(n,x==='r'?Math.ceil(e):i+(Math.random()<e-i?1:0));left[x]=n-lo[x]});m.f=left;m.n=rdN(left);const lt=rdTy().filter(x=>lo[x]>0).map(x=>`${lo[x]} ${SH[x].n.toLowerCase()}${lo[x]>1?'s':''}`);tx=`Sumisión fallida en ${u.name}: `+(lt.length?`pierdes ${lt.join(', ')}.`:'no pierdes ninguna nave.')+cuBack(m)}
histAdd('r',m.to,tx,0,'rai');toast(tx,null,'r')}
/* v298 (v301: uno o varios, que suben el éxito y se gastan todos; v302: la misión ya no cuesta cultura; la paga la nave al construirse, `SH.m.cu`): civilizar nativos. Un Misionero (nave `m`) viaja a un planeta colonizable (explorado, no colonizado) de una zona dominada; con éxito (`exPc('c')`) pasa a ser un pueblo civilizado (`S.sm[..]` con `nt:1`, `dmDone`) que se comporta como un títere. Las misiones anteriores a v302 que pagaron cultura (`m.cu`) la recuperan si fallan o se cancelan. Asimilarlo es colonizarlo con un colonizador como siempre (engine.js `done` lo quita de `S.sm`) */
const dmCivZ=id=>{const z=fgGeo().of[id];return z!=null&&dmZ().dom.has(z)};
function dmCivWhy(id){const u=U(id);if(!u||id<1||id>=100||P(id))return'No es colonizable';if(aiPl(id))return'Territorio de la IA';if(dmOv(id))return'Ya lo ha civilizado otro jugador';if(!S.known.includes(id))return'Explora el planeta primero';if(dmSm(id))return'Ya está civilizado';if(!dmCivZ(id))return DMNP;if(S.mis.some(m=>m.to===id))return'Misión en curso';if(S.mis.length>=1+S.tech.m)return'Sin misiones libres (Flotas coordinadas)';const n=need(u,SP);if(S.tech.p<n)return`Fuera de alcance: Propulsión ${n}`;return(selFl().m||0)<1?'Necesitas un misionero':''}
let DCM=null;
function dmCivPc(){const pc=Math.round(100*exPc('c',DCM.id,DCM.n));return`Éxito <b style="color:${semC(pc,70,40)}">${pc}%</b> · dificultad ${exDf(DCM.id)}/5`}
function dmCivUpd(){const e=$('#dcp');if(DCM&&e)e.innerHTML=dmCivPc()}
function dmCivOpen(id){const w=dmCivWhy(id);if(w){toast(w);return}const u=U(id);DCM={id,n:1};
qtyOpen({t:'Civilizar a los nativos',i:`Envías misioneros a <b>${u.name}</b> para civilizar a sus nativos: el planeta pasa a ser un pueblo civilizado que, como un puesto títere, produce, te paga tributo${cuM()?'':' y da cultura'}, con sus minas creciendo solas y la posibilidad de invertir en él. Más adelante podrás asimilarlo y convertirlo en colonia desde cero, perdiendo lo invertido. Viaje ${fmtT(travT(id,SP))}. Cuantos más envíes, más probable es el éxito. Se gastan todos al llegar, salga bien o mal.`,
pre:`<div class=st id=dcp>${dmCivPc()}</div>`,
rows:[{mn:1,mt:1,h:'Misioneros',mx:()=>selFl().m,get:()=>DCM.n,set:v=>{DCM.n=Math.max(1,Math.min(selFl().m,Math.floor(+v||1)))},fm:n=>String(n)}],
gt:'Civilizar',go:'dmCivSend()',u:dmCivUpd})}
function dmCivSend(){const d=DCM;if(!d)return;DCM=null;closeM();dmCivGo(d.id,d.n)}
function dmCivGo(id,n){const w=dmCivWhy(id);if(w){toast(w);return}n=Math.max(1,Math.min(selFl().m,Math.floor(+n||1)));selFl().m-=n;S.mis.push({k:'c',to:id,n,pr:exPc('c',id,n),end:Date.now()+travT(id,SP)*1000,o:SP,nt:1});toast((n>1?n+' misioneros':'Misionero')+' en camino a '+U(id).name+' ('+fmtT(travT(id,SP))+')');change()}
/* Llegada de una misión de puesto de avanzada (`av`) o vuelta de una de someter (`sb`); la llama `done` de engine.js. Sin tocar S.rd, S.wr ni S.cnt */
function dmDone(m){const u=U(m.to),o=mOr(m);let tx;
if(m.nt){if(P(m.to)||dmSm(m.to)||dmOv(m.to)||!dmPw(m.to)){o.fl.m=(o.fl.m||0)+(m.n||1);tx=`${u.name} ya no se puede civilizar; ${m.n>1?`los ${m.n} misioneros vuelven`:'el misionero vuelve'}.`+cuBack(m)}
else if(Math.random()<m.pr){if(!AIX)S.cnt.civ=(S.cnt.civ||0)+1;S.sm=S.sm||{};S.sm['p'+m.to]={t:Math.min(Date.now(),m.end),nt:1};delete m.cu;tx=`${u.name}: los nativos se civilizan y pasan a ser un pueblo que te paga tributo`}
else tx=`Civilización fallida en ${u.name}: ${m.n>1?`se pierden los ${m.n} misioneros`:'se pierde el misionero'}.`+cuBack(m);
histAdd('x',m.to,tx,0,'col');toast(tx,null,'m');return}
if(m.av){const i=m.to-1000,nm=(fgGeo().z[i]||u).name,bk=()=>{let w='';if(m.res){for(const k in m.res)R(o)[k]+=m.res[k];w='; los recursos vuelven a '+U(o.id).name}return w};S.av=S.av||{};
if(dmHas(i)){o.fl.c+=m.n||1;tx=`${nm} ya tiene un puesto de avanzada`+bk()+'.'+cuBack(m)}
else if(dmOth(i)){o.fl.c+=m.n||1;tx=`${nm} ya no está libre: otro jugador se te ha adelantado`+bk()+'.'+cuBack(m)}
else if(Math.random()<m.pr){S.av['z'+i]=m.end;if(!AIX)S.cnt.avb=(S.cnt.avb||0)+1;delete m.cu;tx=`Puesto de avanzada construido en ${nm}: la zona queda dominada`}
else tx=`Puesto de avanzada fallido en ${nm}: se pierde el colonizador`+bk()+'.'+cuBack(m);
histAdd('x',m.to,tx,0,'col');toast(tx,null,'m');return}
if(!m.rs)dmArr(m);const fl=mFl(m);rdTy().forEach(x=>{o.fl[x]=(o.fl[x]||0)+(fl[x]||0)});toast(`La flota vuelve de ${u.name}`,null,'r')}
/* Modo dios (v276): somete (`sm`) o levanta un puesto de avanzada (`av`) en el objetivo válido más cercano, sin flota ni coste; devuelve su nombre o '' */
function dmForce(k){const g=fgGeo();if(k==='nt'){const u=S.u.filter(x=>x.id>0&&x.id<100&&!P(x.id)&&S.known.includes(x.id)&&!dmSm(x.id)&&dmCivZ(x.id)).sort((a,b)=>a.dist-b.dist)[0];if(!u)return'';S.sm=S.sm||{};S.sm['p'+u.id]={t:Date.now(),nt:1};return u.name}if(k==='sm'){const u=S.ru.filter(r=>S.rk.includes(r.id)&&!dmSm(r.id)&&dmPw(r.id)).sort((a,b)=>a.dist-b.dist)[0];if(!u)return'';S.sm=S.sm||{};S.sm['p'+u.id]={t:Date.now()};S.cx=S.cx.filter(c=>c.from!==u.id);return U(u.id).name}
const i=g.z.map((z,i)=>i).filter(i=>dmCand(i)&&!dmCan(i)).sort((a,b)=>g.z[a].dist-g.z[b].dist)[0];if(i==null)return'';S.av=S.av||{};S.av['z'+i]=Date.now();return g.z[i].name}
/* Modo dios (v278): adelanta `h` horas la sumisión de todos los títeres (resta tiempo a `S.sm[..].t`) para ver subir niveles y tributo sin esperar; devuelve cuántos */
function dmAdv(h){let n=0;for(const k in S.sm||{}){S.sm[k].t-=h*36e5;n++}return n}
/* v288: `ctRun`/`ctRev` (control de zona y rebelión, `S.ct`; las llama `dmPay`) y el modal «Invertir» muestra la relación. v285: la inversión admite también niveles de Universidad, Centro de ocio y Parque (`S.sm[..].b`, `dmBl`, `dmBc`, `dmCuB` de rules; dan cultura, `cuRateP`); `dmIvMb`, `dmIvCo(id,q,b)` y `dmIvGo(id,q,b)` los llevan. v280: inversión del jugador: paga niveles de mina de un títere desde el Hogar (o la red); se suman a los que suben por tiempo (`S.sm[..].n`, `dmLv` de rules) con tope `u.rich`. Coste: el de subir tu propia mina ese nivel × `LVP.dm[3]` (`dmIc`). Modal sobre `qtyOpen`, como `dpOpen` de diplomacy.js */
let DIM=null,DIT=0;
const dmIvL=id=>dmLv(U(id),S.sm['p'+id].t,Date.now()),dmIvMx=i=>S.tu?0:Math.max(0,U(DIM.id).rich[i]-dmIvL(DIM.id)[i]);
/* Tutorial: en el títere solo se puede levantar el Parque que pida para dejar de tener mala relación */
const dmTuK=id=>Math.max(0,dmRq(id)-dmRh(id));
function dmIvWhy(id){if(!dmSm(id))return'No es un títere';if(S.tu)return dmTuK(id)?'':TUNO;const u=U(id),L=dmIvL(id),b=dmBl(id);return u.rich.every((r,i)=>L[i]>=r)&&'uok'.split('').every(x=>b[x]>=B[x].max)?'Todo al máximo':''}
/* v285: `b` = niveles de Universidad, Centro de ocio y Parque que se compran ({u,o,k}); `dmIvMb(x)` los que aún caben en el edificio `x` */
const dmIvMb=x=>S.tu?(x==='k'?dmTuK(DIM.id):0):Math.max(0,B[x].max-dmBl(DIM.id)[x]);
function dmIvCo(id,q,b){const L=dmIvL(id),c={m:0,c:0,g:0},B0=dmBl(id);b=b||{};q.forEach((n,i)=>{for(let j=0;j<n;j++){const x=dmIc(i,L[i]+j);for(const k in x)c[k]+=x[k]}});'uok'.split('').forEach(y=>{for(let j=0;j<(b[y]||0);j++){const x=dmBc(y,B0[y]+j);for(const k in x)c[k]+=x[k]}});return c}
function dmIvUpd(){if(!DIM||!$('#dmic')){clearInterval(DIT);DIT=0;return}
const id=DIM.id,u=U(id),t=S.sm['p'+id].t,L=dmIvL(id),q=DIM.q.map((x,i)=>Math.min(x,dmIvMx(i))),bb={u:Math.min(DIM.b.u,dmIvMb('u')),o:Math.min(DIM.b.o,dmIvMb('o')),k:Math.min(DIM.b.k,dmIvMb('k'))},c=dmIvCo(id,q,bb),a=dmTr(u,t,Date.now()),b=dmTrL(L.map((l,i)=>l+q[i])).map(x=>x*ctM(id)),nm=['m','c','g'],B0=dmBl(id),c0=dmCuB(B0),c1=dmCuB({u:B0.u+bb.u,o:B0.o+bb.o,k:B0.k+bb.k});DIM.q=q;DIM.b=bb;
$('#dmid').textContent='uok'.split('').map(x=>B[x].n+' '+B0[x]+(bb[x]?' → '+(B0[x]+bb[x]):'')).join(' · ');
{const sl=L.reduce((x,y)=>x+y,0),sq=q.reduce((x,y)=>x+y,0),h0=B0.o+B0.k,h1=h0+bb.o+bb.k,r0=dmRqN(sl),r1=dmRqN(sl+sq),n0=Math.sign(h0-r0),n1=Math.sign(h1-r1),N=['mala','neutra','buena'];
$('#dmif').innerHTML=`${N[n0+1]} (pide ${r0}, tienes ${h0})`+(n1!==n0||r1!==r0||h1!==h0?` → ${N[n1+1]} (pide ${r1}, tienes ${h1})`:'')+` · control <span style="color:${ctCl(ctV(id))}">${ctV(id)}/${LVP.ct[0]}</span>`}
$('#dmie').textContent=c1>c0?`+${fmt(c0)} → +${fmt(c1)}`:`+${fmt(c0)} (sin cambio)`;
$('#dmia').textContent=nm.map((k,i)=>RN[k]+' '+L[i]+(q[i]?' → '+(L[i]+q[i]):'')).join(' · ');
$('#dmib').textContent=nm.map((k,i)=>q[i]?`${fmt(Math.round(a[i]*3600))} → ${fmt(Math.round(b[i]*3600))} ${RN[k].toLowerCase()}`:'').filter(Boolean).join(' · ')||'sin cambio';
$('#dmic').innerHTML=Object.keys(c).filter(k=>c[k]>0).map(k=>dpLack(k,c[k],S.cs[0])).join(' · ')||'sin coste'}
function dmIvOpen(id){const w=dmIvWhy(id);if(w){toast(w);return}const u=U(id),L=dmIvL(id),ks=[0,1,2].filter(i=>!S.tu&&u.rich[i]>L[i]),bs='uok'.split('').filter(x=>S.tu?x==='k':B[x].max>dmBl(id)[x]);DIM={id,q:[0,0,0],b:{u:0,o:0,k:0}};if(ks.length)DIM.q[ks[0]]=1;else DIM.b[bs[0]]=1;
qtyOpen({t:`Invertir en ${u.name}`,i:`Pagas niveles de mina del títere: se suman a los que sube solo (uno cada ${fmtT(LVP.dm[1])}), hasta el máximo de su planeta, y aumentan su producción y el tributo que te da. También puedes levantar Universidad, Centro de ocio y Parque: ${cuM()?'':'dan cultura como en tus colonias, y '}Ocio y Parque mejoran la relación del títere (si es mala, el control de su zona baja). Se paga desde ${S.cs[0].nj?'la red':'el Hogar'}. El pago es definitivo.`,
rows:ks.map(i=>({mn:0,mt:1,h:B['mcg'[i]].n,mx:()=>dmIvMx(i),get:()=>DIM.q[i],set:v=>{DIM.q[i]=Math.max(0,Math.min(dmIvMx(i),Math.floor(+v||0)))},fm:n=>String(n)})).concat(bs.map(x=>({mn:0,mt:1,h:B[x].n,mx:()=>dmIvMb(x),get:()=>DIM.b[x],set:v=>{DIM.b[x]=Math.max(0,Math.min(dmIvMb(x),Math.floor(+v||0)))},fm:n=>String(n)}))),
post:`<div class=st style="margin-top:8px">Niveles de mina: <b id=dmia></b></div><div class=st>Tributo por hora: <b id=dmib></b></div><div class=st>Edificios: <b id=dmid></b></div><div class=st>Relación: <b id=dmif></b></div><div class=st style="display:${cuM()?'none':'block'}">Cultura por hora de este títere: <b id=dmie></b></div><div class=st style="margin-top:8px">Coste: <span id=dmic></span></div>`,gt:'Invertir',go:'dmIvSend()',u:dmIvUpd});
clearInterval(DIT);DIT=setInterval(dmIvUpd,1000)}
function dmIvSend(){if(!DIM)return;const id=DIM.id,q=DIM.q.map((x,i)=>Math.min(x,dmIvMx(i))),b={u:Math.min(DIM.b.u,dmIvMb('u')),o:Math.min(DIM.b.o,dmIvMb('o')),k:Math.min(DIM.b.k,dmIvMb('k'))};if(!q.some(x=>x)&&!'uok'.split('').some(x=>b[x])){toast('Elige al menos un nivel');return}if(!afford(R(S.cs[0]),dmIvCo(id,q,b))){toast('Te faltan recursos para esta inversión');return}DIM=null;closeM();dmIvGo(id,q,b)}
function dmIvGo(id,q,b){if(dmIvWhy(id))return;const u=U(id),s=S.sm['p'+id],L=dmIvL(id),B0=dmBl(id),r=R(S.cs[0]);q=q.map((x,i)=>Math.max(0,Math.min(Math.floor(+x||0),u.rich[i]-L[i])));b=Object.fromEntries('uok'.split('').map(x=>[x,Math.max(0,Math.min(Math.floor(+(b||{})[x]||0),B[x].max-B0[x]))]));const c=dmIvCo(id,q,b),km=q.reduce((a,x)=>a+x,0),kb=b.u+b.o+b.k,k=km+kb;if(k<1||!afford(r,c))return;
for(const x in c)r[x]-=c[x];s.n=(s.n||[0,0,0]).map((x,i)=>x+q[i]);s.b={u:B0.u+b.u,o:B0.o+b.o,k:B0.k+b.k};toast(`Inviertes en ${u.name}: +${k} ${k>1?'niveles':'nivel'}`+(km&&kb?' (minas y edificios)':kb?' de edificios':' de mina'));
const y=$('#app').scrollTop;change();$('#app').scrollTop=y;if($('#mpo')&&!AIX)mpRef()}
/* Módulos defensivos de un puesto de avanzada propio (`S.am['z'+i]` = {t,e}, cifras `LVP.am`, fórmulas `amL`, `amC` y `avDf` de rules.js): Torretas (poder fijo) y Escudo (% de defensa) por nivel, hasta `LVP.am[k].x`. Se pagan con los recursos del Hogar (o de la red) y se pierden si cae el puesto (`avTake`). `amWhy` da el motivo, `amGo` es la acción real (la usa también la IA), `amOpen` abre la modal sobre `qtyOpen` y `amUpd` la repinta cada segundo */
let AMM=null,AMT=0;
const amMx=k=>AMM?LVP.am[k].x-amL(AMM.i,k):0,amWhy=i=>!dmHas(i)?'No hay puesto de avanzada':['t','e'].every(k=>amL(i,k)>=LVP.am[k].x)?'Módulos al máximo':'';
function amUpd(){if(!AMM||!$('#amic')){clearInterval(AMT);AMT=0;return}
const i=AMM.i,q={t:Math.min(AMM.q.t,amMx('t')),e:Math.min(AMM.q.e,amMx('e'))},c=amC(i,q),d0=avDf(i),d1=avDf(i,0,q),f1=x=>fmt(Math.round(10*x)/10);AMM.q=q;
$('#amia').textContent=['t','e'].map(k=>LVP.am[k].n+' '+amL(i,k)+(q[k]?' → '+(amL(i,k)+q[k]):'')).join(' · ');
$('#amib').textContent=f1(d0)+(d1>d0?' → '+f1(d1):'');
$('#amic').innerHTML=Object.keys(c).filter(k=>c[k]>0).map(k=>dpLack(k,c[k],S.cs[0])).join(' · ')||'sin coste'}
function amOpen(i){const w=amWhy(i);if(w){toast(w);return}AMM={i,q:{t:0,e:0}};AMM.q[amL(i,'t')<LVP.am.t.x?'t':'e']=1;
qtyOpen({t:'Módulos defensivos · '+U(1000+i).name,i:`Las Torretas suman poder de defensa fijo al puesto aunque no tenga naves; el Escudo refuerza toda su defensa, naves incluidas. Se pagan desde ${S.cs[0].nj?'la red':'el Hogar'}. Si el puesto cae, los módulos se pierden.`,
rows:['t','e'].filter(k=>amL(i,k)<LVP.am[k].x).map(k=>({mn:0,mt:1,h:LVP.am[k].n,mx:()=>amMx(k),get:()=>AMM.q[k],set:v=>{AMM.q[k]=Math.max(0,Math.min(amMx(k),Math.floor(+v||0)))},fm:n=>String(n)})),
post:`<div class=st style="margin-top:8px">Niveles: <b id=amia></b></div><div class=st>Defensa del puesto: <b id=amib></b></div><div class=st style="margin-top:8px">Coste: <span id=amic></span></div>`,gt:'Construir',go:'amSend()',u:amUpd});
clearInterval(AMT);AMT=setInterval(amUpd,1000)}
function amSend(){if(!AMM)return;const i=AMM.i,q={t:Math.min(AMM.q.t,amMx('t')),e:Math.min(AMM.q.e,amMx('e'))};if(!q.t&&!q.e){toast('Elige al menos un nivel');return}if(!afford(R(S.cs[0]),amC(i,q))){toast('Te faltan recursos para estos módulos');return}AMM=null;closeM();amGo(i,q)}
function amGo(i,q){if(amWhy(i))return false;const r=R(S.cs[0]);q={t:Math.max(0,Math.min(Math.floor(+q.t||0),LVP.am.t.x-amL(i,'t'))),e:Math.max(0,Math.min(Math.floor(+q.e||0),LVP.am.e.x-amL(i,'e')))};const c=amC(i,q);if(!q.t&&!q.e||!afford(r,c))return false;
for(const x in c)r[x]-=c[x];S.am=S.am||{};S.am['z'+i]={t:amL(i,'t')+q.t,e:amL(i,'e')+q.e};dirty=true;toast(`Módulos en ${U(1000+i).name}: +${q.t+q.e} ${q.t+q.e>1?'niveles':'nivel'}`);
const y=$('#app').scrollTop;change();$('#app').scrollTop=y;if($('#mpo')&&!AIX)mpRef();return true}
/* v277: tributo de los títeres al Hogar (o a la red) por los `dt` segundos avanzados, sin pasar del almacén; cada uno cuenta como mucho desde su sumisión y con el nivel de la mitad del tramo. La llama `advance` */
/* v288: control de zona. Cada zona con títeres lleva `S.ct['z'+i]` = {v,t}: control 0-10 y ms de la última evaluación (empieza en 10). Cada 24 h (como mucho 2 pasos por llamada: 48 h de ausencia) suma la relación de sus títeres (`dmRl`: +1 buena, -1 mala); a 0 la zona se rebela (`ctRev`). La llama `dmPay` */
function ctRun(now){S.ct=S.ct||{};const g=fgGeo(),zs={};dmPu().forEach(u=>{const i=g.of[u.id];if(i!=null)(zs[i]=zs[i]||[]).push(u)});
for(const k in S.ct)if(!zs[+k.slice(1)]){delete S.ct[k];dirty=true}
for(const i in zs){const k='z'+i,p=LVP.ct[1]*1000;let e=S.ct[k];if(!e){S.ct[k]={v:LVP.ct[0],t:now};dirty=true;continue}
const n=Math.floor((now-e.t)/p);if(n<1)continue;e.t+=n*p;dirty=true;const d=zs[i].reduce((a,u)=>a+dmRl(u.id),0);
for(let j=Math.min(n,LVP.ct[2]);j>0&&e.v>0;j--)e.v=Math.max(0,Math.min(LVP.ct[0],e.v+d));
if(e.v<=0)ctRev(+i,zs[i])}}
/* Rebelión de una zona: sus títeres dejan de serlo (se pierde lo invertido en ellos) y hay que volver a someterlos pagando cultura; el control vuelve a empezar en 10 */
function ctRev(i,us){const nm=fgGeo().z[i].name,m=us.length>1,nn=us.filter(u=>dmNt(u.id)).length;us.forEach(u=>{delete S.sm['p'+u.id]});delete S.ct['z'+i];
const tx=nn?`${nm} se rebela: pierdes ${us.length} vasallo${m?'s':''} (puestos títere o pueblos civilizados) y lo invertido en ${m?'ellos':'él'}. Tendrás que recuperar${m?'los':'lo'}.`:`${nm} se rebela: pierdes ${us.length} puesto${m?'s':''} títere y lo invertido en ${m?'ellos':'él'}. Tendrás que volver a someter${m?'los':'lo'}.`;histAdd('r',us[0].id,tx,0,'rai');toast(tx,null,'r');dirty=true}
function dmPay(now,dt){ctRun(now);const h=S.cs[0],r=R(h);dmPu().forEach(u=>{const s=S.sm['p'+u.id];if(!s)return;const sec=Math.min(dt,(now-s.t)/1000);if(!(sec>0))return;
dmTr(u,s.t,now-sec*500).forEach((v,i)=>{const k='mcg'[i],c=capN(h,k);if(r[k]<c)r[k]=Math.min(c,r[k]+v*sec)})})}
/* v290: control de zona en el mapa (solo lectura): títeres de una zona, balance diario e insignia (v292: no se toca) */
const ctUs=i=>dmPu().filter(u=>fgGeo().of[u.id]===i),ctHas=i=>ctUs(i).length>0;
const ctDl=us=>us.reduce((a,u)=>a+dmRl(u.id),0),ctSg=d=>d>0?'+'+d:d<0?'−'+(-d):'0';
const ctCl=v=>semC(v,6,3);
function ctBd(z,i){if(!ctHas(i))return'';const v=ctZ(i),c=ctCl(v);
return`<g pointer-events="none" data-t="1" data-x="${z.c[0].toFixed(1)}" data-y="${z.c[1].toFixed(1)}"><rect x="-23" y="-42" width="46" height="18" rx="9" fill="#0d1523" fill-opacity=".92" stroke="${c}" stroke-width="1.5"/><text x="0" y="-29" text-anchor="middle" font-size="11" font-weight="700" fill="${c}">${v}/${LVP.ct[0]}</text></g>`}
/* Mapa: insignia del puesto de avanzada en el centro de la zona (id tocable 4000 + nº de zona; la pinta mpSvg), su panel y el panel de una zona donde se puede construir */
const dmIm=s=>stpOk('dominion','outpost')?stp('dominion','outpost',`width:${s}px;height:${s}px;border-radius:10px`):`<span style="display:flex;width:${s}px;height:${s}px;align-items:center;justify-content:center;background:#13233f;border-radius:10px">${gly('outpost',Math.round(s*.6))}</span>`;
const DMK='#4da3ff';
/* ficha de detalle del puesto de avanzada (casilla de la ficha de zona del mapa); ai = 1, el del rival (textos a aprobar) */
function avInfo(ai){infoOpen(dmIm(128),'Puesto de avanzada',ai?LVP.ai.n:'Tu imperio','Unos módulos presurizados, una baliza y una bandera clavada en roca ajena. Desde aquí se vigilan las rutas de la zona y se prepara el salto a lo que hay más allá.','Fuera de las zonas Hogar, sin él no se puede colonizar, civilizar, someter ni conquistar en la zona.',
infoBx('Efecto',[ai?`La zona queda bajo el control del ${LVP.ai.n} y le abre las zonas contiguas.`:'La zona queda dominada y te abre las zonas contiguas.'])
+infoBx('Defensa',['La forman la base del puesto y las naves de su guarnición.',`Los módulos ${LVP.am.t.n} y ${LVP.am.e.n} la refuerzan.`])
+(ai?infoBx('Conquista',['Hay que tomarlo antes que sus planetas y vasallos de la zona.']):''))}
function dmBd(z,i,zt){if(!dmHas(i))return'';const k=zt&&ztR(i);
if(k){const t=ZT[k],h=(c,f)=>`<path d="M0 -14A14 14 0 0 ${f} 0 14Z" fill="#0d1523" fill-opacity=".9" stroke="${c}" stroke-width="1.8"/>`,ic=(c,x,g,id)=>`<clipPath id="dmc${id}${i}"><rect x="${x}" y="-12" width="12" height="24"/></clipPath><g clip-path="url(#dmc${id}${i})"><svg x="-11" y="-11" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${g}</svg></g>`;
return`<g data-pid="${z.id}" data-t="1" data-x="${z.c[0].toFixed(1)}" data-y="${z.c[1].toFixed(1)}"><circle r="22" fill="transparent"/>${MPS===z.id?'<circle r="18" fill="none" stroke="#fff" stroke-width="1.5"/>':''}${h(t.c,0)}${h(DMK,1)}${ic(t.c,-12,GLY['zt'+k],'l')}${ic(DMK,0,GLY.outpost,'r')}</g>`}
const id=4000+i,x=0;
return`<g data-pid="${id}" data-t="1" data-x="${z.c[0].toFixed(1)}" data-y="${z.c[1].toFixed(1)}"><circle cx="${x}" r="22" fill="transparent"/>${MPS===id?`<circle cx="${x}" r="17" fill="none" stroke="#fff" stroke-width="1.5"/>`:''}<circle cx="${x}" r="13" fill="#0d1523" fill-opacity=".9" stroke="${DMK}" stroke-width="2"/><svg x="${x-8}" y="-8" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${DMK}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${GLY.outpost}</svg></g>`}
/* v327: si el motivo es la cultura, ya lo dice la línea roja de arriba; el amarillo solo sale con otros motivos */
const dmZy=w=>w.startsWith('Cultura insuficiente')?'':w;
