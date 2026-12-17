/* engine.js — Simulación: advance(now) avanza el tiempo, termina colas y misiones, eventos (visitantes, rebeldes); newGame, genRU (con `f`, partida nueva con rival: cada puesto lleva su defensa base `df`), sync de red.
 * Lee/Escribe: S. Acoplamientos conocidos: toast (ui-core), norm/key (storage), startNext/nextShip/startNextR (actions).
 * NO debe: construir HTML ni leer localStorage. Con `S.fin` (partida finalizada) advance no hace nada. Llama a crChk (chronicle.js) al final de advance y a gxRun (galaxy.js) para la llegada del Arca y a aiRun (ai.js) para el rival IA (y a aiSnd al resolver un sondeo); advPl es la producción y las colas de un jugador, que también usa la IA; taShift adelanta también el viaje del Arca (S.gx.e).
 * Movido tal cual de juego-espacial.html original; ver ARCHITECTURE.md. */
function sync(){S.cs.forEach(p=>{if(!p.nj&&!p.oc&&S.tech.n>=1&&p.b.h>=1){for(const k of['m','c','g']){S.net[k]+=R(p)[k];R(p)[k]=0}p.nj=1;toast('Conectado a la red: '+U(p.id).name,p.id,'b')}})}
/* Arranque viable: alcanzable desde el origen `o` (id; hoy solo el Hogar, 0, donde distancia = dist) hay 1 planeta a ≤2 anillos y 3 a ≤4, y el más lejano está en 14-15 (así MPM, zonas y viaje del Arca no varían). */
const uvOk=(u,o)=>{const d=u.filter(x=>x.id!==o).map(x=>x.dist);return d.filter(x=>x<=2).length>=1&&d.filter(x=>x<=4).length>=3&&Math.max(...d)>=14};
function newGame(sd,ia){sd=SDK.includes(sd)?sd:'';const q=sd?LVP.sd[sd]:{},rc=q.rc||0,rm=q.rm||12,r=rng(Date.now()),sy=['Kor','Vex','Ael','Zan','Tir','Oru','Nex','Lum','Yra','Dax','Pel','Mor'];
const u=[{id:0,name:'Hogar',dist:0,rich:[8,6,4].map(x=>Math.min(rm,x+rc))}];
for(let t=0,nm;t<50;t++){u.length=1;nm=new Set();
for(let i=1;i<=30;i++){let n;do n=sy[Math.floor(r()*12)]+sy[Math.floor(r()*12)].toLowerCase()+'-'+(1+Math.floor(r()*9));while(nm.has(n));nm.add(n);
u.push({id:i,name:n,dist:Math.max(1,Math.ceil(Math.sqrt(r())*15)),rich:[0,1,2].map(()=>Math.max(2,Math.min(rm,Math.round(2+r()*10)+rc)))})}
if(uvOk(u,0))break}
return{sd,ia:ia===1?1:0,t:Date.now(),net:{m:0,c:0,g:0},u,tech:{p:0,c:0,e:0},fleet:{e:1,c:0},known:[0],mis:[],
cs:[{id:0,b:{m:1,c:1,g:0,a:0,s:0,l:0,u:0,d:0,h:0,o:0,k:0,w:0,t:0},r:{m:400,c:200,g:0}}],...(ia===1?{ru:genRU(1)}:{})}}

function done(m){if(m.k==='b')return rcDone(m);const u=U(m.to);if(m.to>=3000)return poDone(m);if(m.cq)return aiDone(m);if(m.sb||m.av||m.nt)return dmDone(m);
if(m.k==='x'&&m.ia)aiSnd(m);else if(m.k==='x'){const ok=m.n==null||Math.random()<m.pr;if(ok){if(m.to>=1000){if(!S.fg.includes(m.to))S.fg.push(m.to)}else{const kl=m.to>=100?S.rk:S.known;if(!kl.includes(m.to))kl.push(m.to)}}if(m.n==null)mOr(m).fl.e++;EVK='';const ev=ok&&m.n!=null?exEvt(m.to,m.end):'',tx=(ok?(m.to>=1000?fgTx(m.to):'Exploración de '+u.name+' completada'):'Exploración fallida en '+u.name+': se pierde '+(m.n>1?m.n+' exploradores':'el explorador'))+(ev?'. '+ev:'');histAdd('x',m.to,tx,0,ev?EVK:'exp');toast(tx,null,m.to>=100&&m.to<1000?'r':'m')}
else if(m.k==='r'&&m.to>=2000)ivDone(m);
else if(m.k==='r'){const fl=mFl(m),ch=rdPct(fl,u),key='p'+m.to,cnt=S.rd[key]||0;
if(Math.random()<ch){const l=rdLoot(fl,u).real;S.rd[key]=cnt+1;S.wr[key]={w:wrW(m.to,m.end)+1,t:m.end};cxPlan(m.to,cnt+1);S.cnt.sac++;if(!S.cnt.sacT.includes(m.to))S.cnt.sacT.push(m.to);const t=S.cs[0];for(const k in l)R(t)[k]+=l[k];rdTy().forEach(x=>{const f=mOr(m).fl;f[x]=(f[x]||0)+(fl[x]||0)});
S.ev=`Saqueo en ${u.name}: botín de ${l.m} de metal, ${l.c} de cristal y ${l.g} de gas.`;if(!S.un.k&&Math.random()<.12){S.un.k=1;S.ev+=' ¡Recompensa del saqueo: has desbloqueado el Carguero!'}histAdd('r',m.to,S.ev,0,'rai');toast(S.ev,null,'r')}
else{const lo={};rdTy().forEach(x=>{const n=fl[x]||0,e=rdLost(n,x),i=Math.floor(e);lo[x]=Math.min(n,x==='r'?Math.ceil(e):i+(Math.random()<e-i?1:0));{const f=mOr(m).fl;f[x]=(f[x]||0)+n-lo[x]}});const lt=rdTy().filter(x=>lo[x]>0).map(x=>`${lo[x]} ${SH[x].n.toLowerCase()}${lo[x]>1?'s':''}`);S.ev=`Saqueo fallido en ${u.name}: `+(m.f?(lt.length?`pierdes ${lt.join(', ')}.`:'no pierdes ninguna nave.'):`pierdes ${lo.r} corsario(s).`);histAdd('r',m.to,S.ev,0,'rai');toast(S.ev,null,'r')}}
else if(m.k==='t')xfDone(m);
else if(m.k==='q')bzDone(m);
else if(m.n!=null&&Math.random()>=m.pr){let w='';if(m.res){const o=P(m.o)||S.cs[0];for(const k in m.res)R(o)[k]+=m.res[k];w='; los recursos vuelven a '+U(o.id).name}const tx='Colonización fallida en '+u.name+': se pierde '+(m.n>1?m.n+' colonizadores':'el colonizador')+w;histAdd('x',m.to,tx,0,'col');toast(tx,null,'m')}
else if(ocN()<1+S.tech.c){S.cs.push({id:m.to,b:{m:0,c:0,g:0,a:0,s:0,l:0,u:0,d:0,h:0,o:0,k:0,w:0,t:0},r:{m:150,c:80,g:0}});norm(S.cs[S.cs.length-1]);if(m.res)for(const k in m.res)S.cs[S.cs.length-1].r[k]+=m.res[k];{const q=S.sm&&S.sm['p'+m.to],w=q&&q.nt?' (asimilas a sus nativos: empieza de cero)':'';if(w)delete S.sm['p'+m.to];histAdd('x',m.to,'Nueva colonia: '+u.name+w,0,'col');toast('Nueva colonia: '+u.name+w,m.to,'b')}}
else{mOr(m).fl.c+=m.n||1;let w='';if(m.res){const o=P(m.o)||S.cs[0];for(const k in m.res)R(o)[k]+=m.res[k];w='; los recursos vuelven a '+U(o.id).name}const tx='No hay capacidad para colonizar '+u.name+w;histAdd('x',m.to,tx,0,'col');toast(tx,null,'m')}}
let SVB=[];
function visitor(fk){const lvl=S.cs.reduce((a,p)=>a+lv(p,'p'),0);
if(!S.rf&&(fk==='rf'||!fk&&Math.random()<.3/(1+LVP.pr*lvl))){const q=S.cs[Math.floor(Math.random()*S.cs.length)],pool=R(q),c={};for(const k of['m','c','g'])c[k]=Math.floor(pool[k]*.15);
S.rf={pid:q.id,c,exp:Date.now()+600000};S.ev=`Llegan refugiados a ${U(q.id).name}: decide si los aceptas.`;histAdd('v',q.id,S.ev,1,'rf');evShow('rf',q.id,S.ev);return}
let pw=0;S.cs.forEach(p=>{for(const k in p.b)if(k!=='v'&&k!=='r'&&!B[k].lu)pw+=p.b[k]});for(const k in S.tech)if(k!=='i'&&k!=='h'&&k!=='s'&&k!=='j'&&!TGR.some(g=>g.k===k))pw+=2*S.tech[k];
const f=(.6+Math.random()*.8)*(1+LVP.pm*lvl),g={m:Math.round((40+pw*14)*f),c:Math.round((30+pw*10)*f),g:Math.round((12+pw*4)*f)};
const p=S.cs[Math.floor(Math.random()*S.cs.length)],who=['Unos mercaderes','Unos peregrinos','Una nave a la deriva'][Math.floor(Math.random()*3)];
for(const k in g)R(p)[k]+=g[k];
S.ev=`${who} han visitado ${U(p.id).name} y dejan ${g.m} de metal, ${g.c} de cristal y ${g.g} de gas.`;histAdd('v',p.id,S.ev,0,'vis');evShow('vis',p.id,S.ev,0,{t:'Recibes',s:'+',r:g})}
function attack(p,w){const n=U(p.id).name,a=dfA(p),D=dfD(p),b=btRun(p,a,w===0?.1:w===1?1:a/(a+D),'a');p.ra=Date.now();
if(b.q<.5){p.rb=Math.max(LVP.rm,p.rb-3);S.cnt.rep++}
S.ev=`Ataque separatista en ${n}${b.q<.5?' (en su mayoría repelido)':''}: ${btTx(b.st)}${b.t}`;histAdd('a',p.id,S.ev,0,'reb',b.r);evShow('reb',p.id,S.ev,b.r)}
function taShift(x){S.cs.forEach(p=>{for(const k of['q','rq','sq'])if(p[k])p[k].end-=x});S.mis.forEach(m=>{m.end-=x;if(m.st)m.st-=x});if(gxFly())S.gx.e-=x}
/* Producción y colas de un jugador (las colonias de S.cs): produce `dp` s (una colonia ocupada, `p.oc`, reparte su producción: el ocupante cobra `LVP.ai.p[6]` en su primera colonia sin `oc`, sin pasar de `capN`, y el resto se queda en la propia colonia, sin pasar de su almacén), termina obras, reparaciones, investigaciones y naves hasta `now` y devuelve true si cambia algo. `pl` = 1 solo para el jugador humano: suma la cultura (`cuPay`) y permite los ataques rebeldes; la IA (ai.js) la llama dentro de `aiCtx` con `pl` = 0 */
function advPl(now,dt,dp,pl){const hg=S.cs.find(x=>!x.oc);S.cs.forEach(p=>{if(p.oc){for(let i=0;i<3;i++){const k='mcg'[i],v=prod(p,i)*dp,q=R(p),c=capK(p,k);q[k]=Math.max(q[k],Math.min(c,q[k]+v*(1-LVP.ai.p[6])));if(hg&&v>0){const r=R(hg);r[k]=Math.max(r[k],Math.min(capN(hg,k),r[k]+v*LVP.ai.p[6]))}}return}if(p.nj)return;for(let i=0;i<3;i++){const k='mcg'[i],c=capK(p,k);if(R(p)[k]<c)R(p)[k]=Math.min(c,R(p)[k]+prod(p,i)*dp)}});
if(S.cs.some(p=>p.nj)){const m=mem();for(let i=0;i<3;i++){const k='mcg'[i],c=m.reduce((a,p)=>a+capK(p,k),0);if(S.net[k]<c)S.net[k]=Math.min(c,S.net[k]+m.reduce((a,p)=>a+prod(p,i),0)*dp)}}
if(pl)cuPay(dt);let ch=false;
S.cs.forEach(p=>{while(p.q&&p.q.end<=now){const e=p.q.end,k=p.q.k;if(p.q.rep){p.dm=p.dm.filter(x=>x!==k);S.cnt.rp=(S.cnt.rp||0)+1;toast(`${B[k].n} de ${U(p.id).name} reparado`,p.id,'b')}else{p.b[k]++;if(!p.oc)toast(`${B[k].n} de ${U(p.id).name} mejorado`,p.id,'b')}delete p.q;startNext(p,e);ch=true}
p.rb+=(rbT(p)-p.rb)*Math.min(1,dt/600);if(pl&&dt<=120&&!(S.sh>0)&&now-(p.ra||0)>=LVP.rc*1000&&Math.random()<1-Math.exp(-dt*p.rb/LVP.rk)){attack(p);ch=true}});
S.cs.forEach(p=>{while(p.rq&&p.rq.end<=now){const e=p.rq.end;S.tech[p.rq.k]++;toast('Investigación completada: '+T[p.rq.k].n,p.id,'i');delete p.rq;startNextR(p,e);ch=true}while(p.sq&&p.sq.end<=now){const e=p.sq.end;const n=p.sq.n||1;p.fl[p.sq.t]+=n;if(p.sq.t==='r')S.cnt.cor+=n;toast(n>1?`Lote ×${n}: ${SH[p.sq.t].n} completado`:SH[p.sq.t].n+(SH[p.sq.t].fm?' construida':' construido'),p.id,'f');delete p.sq;nextShip(p,e);ch=true}});
return ch}
function advance(now){if(S.fin)return false;const dt=Math.min((now-S.t)/1000,172800),ov=S.ta>0?Math.max(0,Math.min(now,S.ta)-(now-dt*1000))/1000:0,xt=ov*(LVP.ta[0]-1),dp=dt+xt;S.t=now;if(dt<=0)return false;gmRush(now);if(xt>0)taShift(xt*1000);if(S.sh>0&&dt<=120)S.sh=Math.max(0,S.sh-dt*1000);
let ch=advPl(now,dt,dp,1);
S.mis.forEach(m=>{if(m.cq&&m.k==='r'&&!m.rs&&(m.end<=now||rcOff(m))){aiArr(m);ch=true}if(m.sb&&m.k==='r'&&!m.rs&&(m.end<=now||rcOff(m))){dmArr(m);ch=true}if(m.k==='r'&&m.to>=2000&&!m.rs&&(m.end<=now||rcOff(m))){m.to>=3000?poArr(m):ivArr(m);ch=true}});S.mis=S.mis.filter(m=>{if(m.end>now)return true;ch=true;done(m);return false});if(SVB.length)S.mis.push(...SVB.splice(0));if(S.rf&&S.rf.exp<=now){histRes('Los refugiados se marcharon sin que decidieras.');delete S.rf;ch=true}if(S.nv<=now){visitor();S.nv=now+(900+Math.random()*900)*1000/(1+LVP.pt*S.cs.reduce((a,p)=>a+lv(p,'p'),0));ch=true}if(evento(now,dt))ch=true;if(cxRun(now,dt))ch=true;if(ivRun(now,dt))ch=true;if(poTick(now))ch=true;if(lxRun(now))ch=true;if(gxRun(now))ch=true;dmPay(now,dt);if(erRun(now,dt))ch=true;if(aiRun(now,dt))ch=true;if(ocRun(now,dt))ch=true;phTake(now);crChk(now);sync();return ch}

/* Histórico de producción: cada PHI ms anota la producción por hora del imperio (suma de todas las colonias) y la cultura por hora (`cu`, v322) en S.ph y deja las últimas PHN; lo dibuja stats.js */
const PHI=6e5,PHN=144;
function phTake(now){const a=S.ph||(S.ph=[]);while(a.length&&a[a.length-1].t>now)a.pop();if(a.length&&now-a[a.length-1].t<PHI)return;const o={t:now,m:0,c:0,g:0};S.cs.forEach(p=>{for(let i=0;i<3;i++)o['mcg'[i]]+=prod(p,i)*3600*(p.oc?LVP.ai.p[6]:1)});for(const k of'mcg')o[k]=Math.round(o[k]);o.cu=Math.round((+cuRate()||0)*100)/100;a.push(o);if(a.length>PHN)a.splice(0,a.length-PHN);dirty=true}

function genRU(f){const r=rng(Date.now()),sy=['Gor','Skar','Vyl','Drax','Nor','Hesk','Ruk','Thal'];return Array.from({length:16},(_,i)=>{const u={id:100+i,name:sy[Math.floor(r()*8)]+sy[Math.floor(r()*8)].toLowerCase()+'-R'+(i+1),dist:Math.max(1,Math.ceil(Math.sqrt(r())*9)),rich:[0,1,2].map(()=>Math.max(2,Math.min(12,Math.round(2+r()*10))))};if(f){const d=Math.max(1,Math.ceil(Math.sqrt(r())*9));u.df=Math.ceil(d*d/2)}return u})}
