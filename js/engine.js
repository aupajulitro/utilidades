/* engine.js — Simulación: advance(now) avanza el tiempo, termina colas y misiones, eventos (visitantes, rebeldes); newGame, genRU, sync de red.
 * Lee/Escribe: S. Acoplamientos conocidos: toast (ui-core), norm/key (storage), startNext/nextShip/startNextR (actions).
 * NO debe: construir HTML ni leer localStorage.
 * Movido tal cual de juego-espacial.html original; ver ARCHITECTURE.md. */
function sync(){S.cs.forEach(p=>{if(!p.nj&&S.tech.n>=1&&p.b.h>=1){for(const k of['m','c','g']){S.net[k]+=R(p)[k];R(p)[k]=0}p.nj=1;toast('Conectado a la red: '+U(p.id).name,p.id,'b')}})}
function newGame(){const r=rng(Date.now()),sy=['Kor','Vex','Ael','Zan','Tir','Oru','Nex','Lum','Yra','Dax','Pel','Mor'];
const u=[{id:0,name:'Hogar',dist:0,rich:[8,6,4]}];
for(let i=1;i<=14;i++){const dist=i+(i>2&&r()<.4?1:0);
u.push({id:i,name:sy[Math.floor(r()*12)]+sy[Math.floor(r()*12)].toLowerCase()+'-'+(1+Math.floor(r()*9)),dist,
rich:[0,1,2].map(()=>Math.max(2,Math.min(12,Math.round(2+r()*6+dist*.35))))})}
return{t:Date.now(),net:{m:0,c:0,g:0},u,tech:{p:0,c:0,e:0},fleet:{e:1,c:0},known:[0],mis:[],
cs:[{id:0,b:{m:1,c:1,g:0,a:0,s:0,l:0,u:0,d:0,h:0,o:0,k:0,w:0,t:0},r:{m:400,c:200,g:0}}]}}

function done(m){if(m.k==='b')return rcDone(m);const u=U(m.to);if(m.to>=3000)return poDone(m);
if(m.k==='x'){const ok=m.n==null||Math.random()<m.pr;if(ok){if(m.to>=1000){if(!S.fg.includes(m.to))S.fg.push(m.to)}else{const kl=m.to>=100?S.rk:S.known;if(!kl.includes(m.to))kl.push(m.to)}}if(m.n==null)mOr(m).fl.e++;EVK='';const ev=ok&&m.n!=null?exEvt(m.to,m.end):'',tx=(ok?(m.to>=1000?fgTx(m.to):'Exploración de '+u.name+' completada'):'Exploración fallida en '+u.name+': se pierde '+(m.n>1?m.n+' exploradores':'el explorador'))+(ev?'. '+ev:'');histAdd('x',m.to,tx,0,ev?EVK:'exp');toast(tx,null,m.to>=100&&m.to<1000?'r':'m')}
else if(m.k==='r'&&m.to>=2000)ivDone(m);
else if(m.k==='r'){const fl=mFl(m),ch=rdPct(fl,u),key='p'+m.to,cnt=S.rd[key]||0;
if(Math.random()<ch){const l=rdLoot(fl,u).real;S.rd[key]=cnt+1;S.wr[key]={w:wrW(m.to,m.end)+1,t:m.end};cxPlan(m.to,cnt+1);S.cnt.sac++;if(!S.cnt.sacT.includes(m.to))S.cnt.sacT.push(m.to);const t=S.cs[0];for(const k in l)R(t)[k]+=l[k];rdTy().forEach(x=>{const f=mOr(m).fl;f[x]=(f[x]||0)+(fl[x]||0)});
S.ev=`Saqueo en ${u.name}: botín de ${l.m} de metal, ${l.c} de cristal y ${l.g} de gas.`;if(!S.un.k&&Math.random()<.12){S.un.k=1;S.ev+=' ¡Recompensa del saqueo: has desbloqueado el Carguero!'}histAdd('r',m.to,S.ev,0,'rai');toast(S.ev,null,'r')}
else{const lo={};rdTy().forEach(x=>{const n=fl[x]||0,e=rdLost(n,x),i=Math.floor(e);lo[x]=Math.min(n,x==='r'?Math.ceil(e):i+(Math.random()<e-i?1:0));{const f=mOr(m).fl;f[x]=(f[x]||0)+n-lo[x]}});const lt=rdTy().filter(x=>lo[x]>0).map(x=>`${lo[x]} ${SH[x].n.toLowerCase()}${lo[x]>1?'s':''}`);S.ev=`Saqueo fallido en ${u.name}: `+(m.f?(lt.length?`pierdes ${lt.join(', ')}.`:'no pierdes ninguna nave.'):`pierdes ${lo.r} corsario(s).`);histAdd('r',m.to,S.ev,0,'rai');toast(S.ev,null,'r')}}
else if(m.k==='s')supDone(m);
else if(m.k==='t')xfDone(m);
else if(m.n!=null&&Math.random()>=m.pr){let w='';if(m.res){const o=P(m.o)||S.cs[0];for(const k in m.res)R(o)[k]+=m.res[k];w='; los recursos vuelven a '+U(o.id).name}const tx='Colonización fallida en '+u.name+': se pierde '+(m.n>1?m.n+' colonizadores':'el colonizador')+w;histAdd('x',m.to,tx,0,'col');toast(tx,null,'m')}
else if(S.cs.length<1+S.tech.c){S.cs.push({id:m.to,b:{m:0,c:0,g:0,a:0,s:0,l:0,u:0,d:0,h:0,o:0,k:0,w:0,t:0},r:{m:150,c:80,g:0}});norm(S.cs[S.cs.length-1]);if(m.res)for(const k in m.res)S.cs[S.cs.length-1].r[k]+=m.res[k];histAdd('x',m.to,'Nueva colonia: '+u.name,0,'col');toast('Nueva colonia: '+u.name,m.to,'b')}
else{mOr(m).fl.c+=m.n||1;let w='';if(m.res){const o=P(m.o)||S.cs[0];for(const k in m.res)R(o)[k]+=m.res[k];w='; los recursos vuelven a '+U(o.id).name}const tx='No hay capacidad para colonizar '+u.name+w;histAdd('x',m.to,tx,0,'col');toast(tx,null,'m')}}
let SVB=[];
function supDone(m){const d=P(m.to)||P(m.o)||S.cs[0],n=m.n,rs=m.res||{},x=Math.random(),g={},t=o=>`${o.m||0} de metal, ${o.c||0} de cristal y ${o.g||0} de gas`;let q=1,lost=0,w=0;const rk=supRk(m.es),es=m.es||{},ne=ESM.reduce((a,t)=>a+Math.max(0,Math.floor(+es[t]||0)),0);
if(x<rk.tot){q=0;lost=n;w=2}else if(x<rk.tot+rk.par){q=1-SUR.lo[0]-Math.random()*(SUR.lo[1]-SUR.lo[0]);for(let i=0;i<n;i++)if(Math.random()<SUR.ship)lost++;w=1}
for(const k of['m','c','g']){g[k]=Math.floor((rs[k]||0)*q);R(d)[k]+=g[k]}
const nm=U(d.id).name,sv=n-lost,oh=mOr(m),hm=U(oh.id).name,ts=spT(m.to,oh.id),ec=`la escolta (${ne} ${ne>1?'naves':'nave'})`,nv=((lost?(lost>1?`Se pierden ${lost} naves`:'Se pierde 1 nave')+' de suministros.':'')+(sv>0||ne?` ${sv>0?(sv>1?'Las naves':'La nave')+(ne?' y '+ec:''):ec[0].toUpperCase()+ec.slice(1)} ${sv>1||sv>0&&ne>0?'vuelven':'vuelve'} a ${hm} en ${fmtT(ts)}.`:'')).trim();
if(sv>0||ne){const r={k:'b',w:'s',to:m.to,o:oh.id,n:sv,st:m.end,end:m.end+ts*1000};if(ne){r.es={};ESM.forEach(t=>{const c=Math.max(0,Math.floor(+es[t]||0));if(c)r.es[t]=c})}SVB.push(r)}
S.ev=w===2?`Convoy de suministros perdido en ruta a ${nm}: se pierde toda la carga. ${nv}`:w===1?`Convoy de suministros saqueado en ruta a ${nm}: llegan ${t(g)} (de ${t(rs)}). ${nv}`:`Suministros llegados a ${nm}: ${t(g)}. ${nv}`;histAdd('s',d.id,S.ev,0,'sup');toast(S.ev,d.id,'f')}
function visitor(fk){const lvl=S.cs.reduce((a,p)=>a+lv(p,'p'),0);
if(!S.rf&&(fk==='rf'||!fk&&Math.random()<.3/(1+LVP.pr*lvl))){const q=S.cs[Math.floor(Math.random()*S.cs.length)],pool=R(q),c={};for(const k of['m','c','g'])c[k]=Math.floor(pool[k]*.15);
S.rf={pid:q.id,c,exp:Date.now()+600000};S.ev=`Llegan refugiados a ${U(q.id).name}: decide si los aceptas.`;histAdd('v',q.id,S.ev,1,'rf');evShow('rf',q.id,S.ev);return}
let pw=0;S.cs.forEach(p=>{for(const k in p.b)if(k!=='v'&&k!=='r')pw+=p.b[k]});for(const k in S.tech)if(k!=='i'&&k!=='h'&&k!=='s'&&!TGR.some(g=>g.k===k))pw+=2*S.tech[k];
const f=(.6+Math.random()*.8)*(1+LVP.pm*lvl),g={m:Math.round((40+pw*14)*f),c:Math.round((30+pw*10)*f),g:Math.round((12+pw*4)*f)};
const p=S.cs[Math.floor(Math.random()*S.cs.length)],who=['Unos mercaderes','Unos peregrinos','Una nave a la deriva'][Math.floor(Math.random()*3)];
for(const k in g)R(p)[k]+=g[k];
S.ev=`${who} han visitado ${U(p.id).name} y dejan ${g.m} de metal, ${g.c} de cristal y ${g.g} de gas.`;histAdd('v',p.id,S.ev,0,'vis');evShow('vis',p.id,S.ev)}
function attack(p,w){const n=U(p.id).name;
if(w===0||w!==1&&Math.random()>=rebWin(p)){p.rb=Math.max(0,p.rb-3);S.cnt.rep++;S.ev=`Ataque separatista repelido en ${n}.`;histAdd('a',p.id,S.ev,0,'reb');evShow('reb',p.id,S.ev);return}
const pool=R(p),st={};for(const k of['m','c','g']){st[k]=Math.floor(pool[k]*.2);pool[k]-=st[k]}
const ok=Object.keys(p.b).filter(k=>p.b[k]>0&&!p.dm.includes(k));let d='';if(ok.length){const k=ok[Math.floor(Math.random()*ok.length)];p.dm.push(k);(p.dc=p.dc||{})[k]='a';d=` ${B[k].n} dañado.`}
S.ev=`Ataque separatista en ${n}: roban ${st.m} de metal, ${st.c} de cristal y ${st.g} de gas.${d}`;histAdd('a',p.id,S.ev,0,'reb');evShow('reb',p.id,S.ev)}
function advance(now){const dt=Math.min((now-S.t)/1000,172800);S.t=now;if(dt<=0)return false;gmRush(now);if(S.sh>0&&dt<=120)S.sh=Math.max(0,S.sh-dt*1000);
S.cs.forEach(p=>{if(p.nj)return;for(let i=0;i<3;i++){const k='mcg'[i],c=capK(p,k);if(R(p)[k]<c)R(p)[k]=Math.min(c,R(p)[k]+prod(p,i)*dt)}});
if(S.cs.some(p=>p.nj)){const m=mem();for(let i=0;i<3;i++){const k='mcg'[i],c=m.reduce((a,p)=>a+capK(p,k),0);if(S.net[k]<c)S.net[k]=Math.min(c,S.net[k]+m.reduce((a,p)=>a+prod(p,i),0)*dt)}}
let ch=false;
S.cs.forEach(p=>{while(p.q&&p.q.end<=now){const e=p.q.end,k=p.q.k;if(p.q.rep){p.dm=p.dm.filter(x=>x!==k);S.cnt.rp=(S.cnt.rp||0)+1;toast(`${B[k].n} de ${U(p.id).name} reparado`,p.id,'b')}else{p.b[k]++;toast(`${B[k].n} de ${U(p.id).name} mejorado`,p.id,'b')}delete p.q;startNext(p,e);ch=true}
p.rb+=(rbT(p)-p.rb)*Math.min(1,dt/600);if(dt<=120&&!(S.sh>0)&&p.rb>50&&Math.random()<1-Math.exp(-dt*(p.rb-50)/45000)){attack(p);ch=true}});
S.cs.forEach(p=>{while(p.rq&&p.rq.end<=now){const e=p.rq.end;S.tech[p.rq.k]++;toast('Investigación completada: '+T[p.rq.k].n,p.id,'i');delete p.rq;startNextR(p,e);ch=true}while(p.sq&&p.sq.end<=now){const e=p.sq.end;p.fl[p.sq.t]++;if(p.sq.t==='r')S.cnt.cor++;toast(SH[p.sq.t].n+(SH[p.sq.t].fm?' construida':' construido'),p.id,'f');delete p.sq;nextShip(p,e);ch=true}});
S.mis.forEach(m=>{if(m.k==='r'&&m.to>=2000&&!m.rs&&(m.end<=now||rcOff(m))){m.to>=3000?poArr(m):ivArr(m);ch=true}});S.mis=S.mis.filter(m=>{if(m.end>now)return true;ch=true;done(m);return false});if(SVB.length)S.mis.push(...SVB.splice(0));if(S.rf&&S.rf.exp<=now){histRes('Los refugiados se marcharon sin que decidieras.');delete S.rf;ch=true}if(S.nv<=now){visitor();S.nv=now+(900+Math.random()*900)*1000/(1+LVP.pt*S.cs.reduce((a,p)=>a+lv(p,'p'),0));ch=true}if(evento(now,dt))ch=true;if(cxRun(now,dt))ch=true;if(rtRun(now))ch=true;if(ivRun(now,dt))ch=true;if(poTick(now))ch=true;phTake(now);sync();return ch}

/* Histórico de producción: cada PHI ms anota la producción por hora del imperio (suma de todas las colonias) en S.ph y deja las últimas PHN; lo dibuja stats.js */
const PHI=6e5,PHN=144;
function phTake(now){const a=S.ph||(S.ph=[]);while(a.length&&a[a.length-1].t>now)a.pop();if(a.length&&now-a[a.length-1].t<PHI)return;const o={t:now,m:0,c:0,g:0};S.cs.forEach(p=>{for(let i=0;i<3;i++)o['mcg'[i]]+=prod(p,i)*3600});for(const k of'mcg')o[k]=Math.round(o[k]);a.push(o);if(a.length>PHN)a.splice(0,a.length-PHN);dirty=true}

function genRU(){const r=rng(Date.now()),sy=['Gor','Skar','Vyl','Drax','Nor','Hesk','Ruk','Thal'];return Array.from({length:8},(_,i)=>{const d=i+1+(i>1&&r()<.4?1:0);return{id:100+i,name:sy[Math.floor(r()*8)]+sy[Math.floor(r()*8)].toLowerCase()+'-R'+(i+1),dist:d,rich:[0,1,2].map(()=>Math.max(2,Math.min(12,Math.round(2+r()*6+d*.35))))}})}
