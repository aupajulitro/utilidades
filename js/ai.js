/* ai.js — Rival IA: con S.ia=1, S.ai es un segundo jugador (contenedor con colonias reales S.ai.cs, tecnologías, misiones…) que se rige por las mismas reglas que tú: cada LVP.ai.p[0] s produce y decide como un humano (construye, investiga, hace naves y coloniza), también con la partida cerrada. Sondeo: los exploradores guardan en S.ai.sd la foto real de cada colonia suya de un objetivo ya desvelado (aiSnd, aiPh; aiBx y aiZp la pintan, aiFr es la frontera). Conquista: aiGo lanza la misión y aiArr la resuelve con aiPct contra la defensa real (dfD) de la colonia; si gana, ocTake la pasa a tu S.cs como colonia ocupada (p.oc). Ataque de la IA (solo con la partida abierta): aiAtk lanza una misión S.ai.mis {k:'r',cq:1,at:1} contra una colonia tuya contigua a sus zonas y aiAtkRun/aiAtkArr la resuelven con aiAt contra tu dfD real; si gana, ocTake(id,1) la pasa a S.ai.cs como ocupada; ocTake sobre una colonia con p.oc la devuelve a su dueño con edificios dañados. Niebla propia: S.ai.fg/known/rk; explora zonas y planetas con exploradores y sondea tus colonias (misión x con sp, aiSnp, foto en S.ai.sp) y ataca solo con esa foto. Hogar: el de cada jugador solo cae si es lo único que le queda (S.ai.h; aiHg).
 * Lee: S.ia, S.ai, S.u, S.cs, S.sm, S.mis, zonas de fog.js y dominion.js (dmAdj, dmFree, dmHas, dmPu, dmSm, dmCan), fgIs, fgVis. Escribe: S.ai, S.cs (ocTake: la colonia que cambia de manos), S.sh/S.hist solo para leer y avisar (histAdd, evShow) y dirty; en aiCtx apunta temporalmente S.cs, S.tech, S.net, S.mis, S.sm, S.cnt, S.un, S.cu, S.fg, S.known y S.rk a los de la IA (y deja S.hist, S.af, S.afn y S.bo en neutro) y lo restaura siempre.
 * NO debe: tocar S.ru, S.ct, S.rd, S.wr, S.cx, ni nada del jugador fuera de aiCtx; hacer nada si S.ia es 0; atacarte con la partida cerrada ni al Hogar. */
/* colonias que cuentan para el cupo: las ocupadas (p.oc, conquistadas al otro jugador) no cuentan */
const ocN=()=>S.cs.filter(c=>!c.oc).length;
const aiOn=()=>S.ia===1&&!!S.ai,aiZl=()=>aiOn()?[...new Set(S.ai.cs.map(c=>fgGeo().of[c.id]))]:[],aiZ=i=>aiOn()&&aiZl().includes(i),aiPl=id=>aiOn()&&S.ai.cs.some(c=>c.id===id),aiSg=()=>aiOn()?S.ai.cs.map(c=>c.id).join():'';
/* zona libre para expandirse: ni central, ni suya, ni con puesto de avanzada, puestos rivales, colonias, vasallos o misiones del jugador */
const aiFz=i=>{const g=fgGeo();return i>0&&!aiZ(i)&&!dmHas(i)&&dmFree(i)&&!S.cs.some(c=>g.of[c.id]===i)&&!dmPu().some(u=>g.of[u.id]===i)&&!S.mis.some(m=>m.to===1000+i)};
/* planeta libre: no es del jugador (colonia, vasallo, misión en camino) ni de la IA (colonia o misión en camino); solo fuera de aiCtx, con el estado del jugador */
const aiFp=id=>id>0&&!P(id)&&!dmSm(id)&&!aiPl(id)&&!S.mis.some(m=>m.to===id)&&!S.ai.mis.some(m=>m.to===id);
const aiFl=i=>{const g=fgGeo();return S.u.filter(u=>g.of[u.id]===i&&aiFp(u.id))};
/* planetas que la IA puede colonizar: libres, en una zona suya o libre y contigua a una suya */
const aiCd=()=>{const g=fgGeo(),ad=dmAdj(),zs=aiZl();return S.u.filter(u=>{const i=g.of[u.id];return i>0&&aiFp(u.id)&&(zs.includes(i)||aiFz(i)&&ad[i]&&[...ad[i]].some(j=>zs.includes(j)))}).map(u=>u.id)};
/* origen: la zona libre más lejana del Hogar con planetas libres; su primera colonia es real, como la de una partida nueva */
function aiInit(now){const g=fgGeo(),a=S.ai;let b=-1,bs=-1;g.z.forEach((z,i)=>{if(!aiFz(i))return;const n=aiFl(i).length;if(!n)return;const s=z.dist*10+n;if(s>bs){bs=s;b=i}});if(b<0)return false;
const p={id:aiFl(b)[0].id,b:{m:1,c:1,g:0,a:0,s:0,l:0,u:0,d:0,h:0,o:0,k:0,w:0,t:0},r:{m:400,c:200,g:0}};norm(p);
a.z=b;a.cs=[p];a.tech=Object.fromEntries(Object.keys(T).map(k=>[k,0]));a.net={m:0,c:0,g:0};a.mis=[];a.sm={};a.cnt={rep:0,sac:0,trd:0,ref:0,cor:0,sacT:[],rp:0};a.un={};a.cu=0;a.h=p.id;a.fg=[];a.known=[p.id];a.rk=[];a.sp={};a.t=now;a.n=0;return true}
/* Contexto de la IA: ejecuta f() con los campos por jugador de S (colonias, tecnologías, red, misiones, vasallos, contadores, desbloqueos, cultura, niebla) apuntando a los de la IA y con S.hist, S.af, S.afn y S.bo en neutro, SP en su colonia, sin avisos ni repintado (LOG, render) y con el reloj que ponga f en Date.now. Siempre lo restaura todo (try/finally), también si f falla */
function aiCtx(f){const a=S.ai,K=['cs','tech','net','mis','sm','cnt','un','cu','fg','known','rk'],N={hist:[],af:[],afn:[],bo:0},sv={},sp=SP,lg=LOG,rn=render,dn=Date.now;
K.forEach(k=>{sv[k]=S[k];S[k]=a[k]});for(const k in N){sv[k]=S[k];S[k]=N[k]}LOG=[];render=()=>{};
try{return f()}finally{K.forEach(k=>{a[k]=S[k];S[k]=sv[k]});for(const k in N)S[k]=sv[k];SP=sp;LOG=lg;render=rn;Date.now=dn}}
/* Decisiones de la IA en una colonia (dentro de aiCtx): como un humano que mira qué puede hacer, prueba las acciones de siempre (build, research, ship), que validan solas requisitos, huecos y materiales; sin materiales no hace nada. Prefiere lo menos desarrollado respecto a su peso (AIB edificios, AIT tecnologías). Orden: enviar el colonizador (solo a planetas que ha explorado), encargar uno, explorar y sondear, reparar lo dañado, obras, investigaciones y, solo con lo que sobra, corsarios */
const AIB={m:1.2,c:1,g:.8,z:.8,a:.8,s:.5,l:.5,u:.4,w:.4,t:.3},AIT={z:100,o:100,p:2,c:1.5,q:.7,e:1.5,l:1,m:1,s:.6,d:1};
function aiBot(p,cd,hu){if(p.oc)return;SP=p.id;const a=S.ai,Q=LVP.ai.p,run=(W,L,go,full)=>{for(let n=0;n<8&&!full();n++){const ks=Object.keys(W).sort((x,y)=>L(x)/W[x]-L(y)/W[y]);if(!ks.some(go))break}},
cap=()=>ocN()+S.mis.filter(m=>m.k==='c').length<1+S.tech.c,kn=()=>cd.filter(id=>fgVis(id)&&S.known.includes(id));
if(p.fl.c>0&&cap()&&S.mis.length<1+S.tech.m){const t=kn().filter(id=>S.tech.p>=need(U(id),p.id)).sort((x,y)=>dst(x,p.id)-dst(y,p.id))[0];if(t!=null){p.fl.c--;S.mis.push({k:'c',to:t,end:Date.now()+travT(t,p.id)*1000,n:1,pr:exPc('c',t,1),o:p.id});cd.splice(cd.indexOf(t),1)}}
if(kn().length&&cap()&&!p.fl.c&&!(p.sq&&p.sq.t==='c')&&!p.sqq.some(i=>i.t==='c')&&!S.mis.some(m=>m.k==='c'))ship('c');
/* explorar como un humano (un explorador en casa y un hueco de misión): sondear tus colonias que puede atacar (sin foto o con foto vieja), explorar los planetas libres que quiere colonizar y las zonas contiguas a lo desvelado */
if(S.mis.length<1+S.tech.m){const now=Date.now(),bz=id=>S.mis.some(m=>m.to===id),ok=id=>S.tech.p>=need(U(id),p.id),g=fgGeo(),tg=[];
hu.forEach(h=>{const e=a.sp['p'+h.id];if(h.id&&fgVis(h.id)&&(h.oc||aiFa(g.of[h.id]))&&!bz(h.id)&&(!e||now-e.t>2*Q[3]*1000)&&ok(h.id))tg.push({id:h.id,sp:1,r:0})});
cd.forEach(id=>{if(fgVis(id)&&!S.known.includes(id)&&!bz(id)&&ok(id))tg.push({id,r:1})});
g.z.forEach((z,i)=>{const id=1000+i;if(i&&!fgIs(id)&&!fgAdjWhy(id)&&!bz(id)&&ok(id))tg.push({id,r:2})});
const t=tg.sort((x,y)=>x.r-y.r||dst(x.id,p.id)-dst(y.id,p.id))[0];
if(t){if(p.fl.e>0){const n=Math.min(2,p.fl.e),m={k:'x',to:t.id,end:now+travT(t.id,p.id)*1000,n,pr:exPc('x',t.id,n),o:p.id};if(t.sp)m.sp=1;p.fl.e-=n;S.mis.push(m)}else if(!(p.sq&&p.sq.t==='e')&&!p.sqq.some(i=>i.t==='e'))ship('e')}}
for(const k of p.dm.slice())repair(k);
run(AIB,k=>vb(p)[k],k=>{const n=used(p);build(k);return used(p)>n},()=>used(p)>=slots());
run(Object.fromEntries(Object.entries(AIT).filter(([k])=>T[k])),k=>rqL(p,k),k=>{const n=rqUsed(p);research(k);return rqUsed(p)>n},()=>rqUsed(p)>=rqN(p));
const r=R(p);for(let n=0;n<2&&sUsed(p)<slots()&&r.m>=capK(p,'m')*.5&&r.c>=capK(p,'c')*.5;n++){const u=sUsed(p);ship('r');if(sUsed(p)===u)break}}
/* un turno de la IA en el instante `now`: produce y termina sus colas como cualquier jugador (advPl de engine.js), resuelve sus misiones (sus sondeos de tus colonias, `sp`, se resuelven fuera de aiCtx con tu estado: aiSnp) y decide */
function aiTurn(now){const cd=aiCd(),dt=LVP.ai.p[0],hu=S.cs.map(c=>({id:c.id,oc:c.oc})),pend=[];
aiCtx(()=>{Date.now=()=>now;advPl(now,dt,dt,0);S.mis=S.mis.filter(m=>{if(m.at||m.end>now)return true;if(m.sp){pend.push(m);return false}done(m);return false});S.cs.slice().forEach(p=>aiBot(p,cd,hu))});
pend.forEach(aiSnp)}
/* la llama advance: quita lo que el jugador le ha ganado (misma colonia), inicia la IA y recupera los turnos que tocan (hasta LVP.ai.p[1] de golpe, también con la partida cerrada); si un turno falla no rompe advance; true si cambia algo */
function aiRun(now,dt){if(!aiOn())return false;const a=S.ai,Q=LVP.ai.p,ms=Q[0]*1000;
if(a.cs.some(p=>S.cs.some(c=>c.id===p.id))){a.cs=a.cs.filter(p=>!S.cs.some(c=>c.id===p.id));a.mis=a.mis.filter(m=>a.cs.some(c=>c.id===m.o));dirty=true}
for(const k in a.sd)if(!a.cs.some(c=>'p'+c.id===k)){delete a.sd[k];dirty=true}
for(const k in a.sp)if(!S.cs.some(c=>'p'+c.id===k)){delete a.sp[k];dirty=true}
if(!a.cs.length&&a.n>0)return false;
if(!a.z||!a.cs.length){a.z=0;if(now<a.t)return false;if(!aiInit(now)){a.t=now+6e4;return false}dirty=true;return true}
const at=aiAtkRun(now,dt)|aiAtk(now,dt);if(a.t>now+ms)a.t=now;const q=Math.floor((now-a.t)/ms),k=Math.min(Q[1],q);if(k<1)return!!at;
try{for(let i=1;i<=k;i++){aiTurn(a.t+i*ms);a.n++}}catch(e){console.warn('IA:',e)}
a.t=q>k?now:a.t+k*ms;dirty=true;return true}

/* Sondeo: objetivo de la IA (colonia, o zona con colonias suyas, ya desveladas; id de misión `to`), frontera con tus zonas ancla (misma regla de contigüidad que el puesto de avanzada, `dmCan`) y foto real del último sondeo de cada colonia en S.ai.sd['p<id>'] */
const aiKy=to=>'p'+to,aiSn=to=>aiOn()&&(to>=1000?to<2000&&aiZ(to-1000)&&fgIs(to):aiPl(to)&&fgVis(to)),aiFr=i=>dmCan(i)==='',aiFt=to=>{const i=to>=1000?to-1000:fgGeo().of[to];return i!=null&&aiFr(i)},aiNv=f=>(f.r||0)+(f.f||0)+(f.a||0),aiAg=t=>{const s=Math.round((Date.now()-t)/1000);return s<60?'un momento':fmtT(s)};
/* colonias de la IA que cubre un objetivo (la colonia, o las de la zona) y sus fotos de sondeo (solo las que existen) */
const aiCo=to=>{const g=fgGeo();return S.ai.cs.filter(c=>to>=1000?g.of[c.id]===to-1000:c.id===to)},aiFo=to=>aiCo(to).map(c=>S.ai.sd['p'+c.id]).filter(Boolean);
/* foto real de una colonia en el instante t: naves, Armamento y Blindaje del dueño, Murallas, Torretas, poder de su flota y defensa real (dfD), con las reglas de quien esté en S: aiSh con el estado actual (el tuyo, fuera de aiCtx), aiPh con el de la IA */
const aiSh=(c,t)=>{const f={},a=S.tech.a||0;['r','f','a'].forEach(x=>f[x]=(c.fl||{})[x]||0);return{t,f,a,b:S.tech.f||0,w:lv(c,'w'),tr:lv(c,'t'),pw:Math.round(rdPw(c.fl||{})*(1+LVP.ar*a)),df:Math.round(10*dfD(c))/10}},aiPh=(c,t)=>aiCtx(()=>aiSh(c,t));
/* defensa real de una colonia suya ahora mismo */
const aiDfC=id=>{const c=S.ai.cs.find(x=>x.id===id);return c?aiCtx(()=>dfD(c)):0};
/* la llama done (engine) al llegar una misión x con ia: tirada con m.pr; los exploradores se gastan siempre; con éxito guarda la foto de ahora de cada colonia del objetivo (una sola tirada por zona) con la hora de llegada, hasta 60 colonias */
function aiSnd(m){const u=U(m.to),a=S.ai,z=m.to>=1000;let tx;
if(Math.random()>=m.pr)tx=`Sondeo fallido en ${u.name}: se pierde ${m.n>1?m.n+' exploradores':'el explorador'}`;
else if(!aiSn(m.to))tx=`Sondeo de ${u.name}: ya no hay nada que sondear`;
else{const cs=aiCo(m.to);cs.forEach(c=>{const k=aiKy(c.id),ks=Object.keys(a.sd);if(!a.sd[k]&&ks.length>=60){ks.sort((x,y)=>a.sd[x].t-a.sd[y].t);delete a.sd[ks[0]]}a.sd[k]=aiPh(c,m.end)});dirty=true;
const fo=aiFo(m.to),nv=fo.reduce((q,e)=>q+aiNv(e.f),0),pw=fo.reduce((q,e)=>q+e.pw,0);tx=`Sondeo de ${u.name} completado: ${z?cs.length+' colonia'+(cs.length>1?'s, ':', '):''}${fmt(nv)} naves, fuerza ${fmt(pw)}${z?'':', defensa '+fmt(fo[0].df)}`}
histAdd('x',m.to,tx,0,'exp');toast(tx,null,'m')}
/* sondeo de la IA a una colonia tuya (misión x con sp, que resuelve aiTurn fuera de aiCtx, con tu estado): una tirada con m.pr, los exploradores ya se gastaron al salir; con éxito guarda en S.ai.sp la foto de ahora (aiSh con tus reglas) con la hora de llegada, hasta 60 colonias; no se te avisa, igual que ella no sabe cuándo la sondeas */
function aiSnp(m){const a=S.ai,c=P(m.to);if(!c||Math.random()>=m.pr)return;const k=aiKy(m.to),ks=Object.keys(a.sp);if(!a.sp[k]&&ks.length>=60){ks.sort((x,y)=>a.sp[x].t-a.sp[y].t);delete a.sp[ks[0]]}a.sp[k]=aiSh(c,m.end);dirty=true}
/* bloque de altura fija (5 líneas) de una ficha o panel: último sondeo (o «sin sondear»), naves por modelo, fuerza y defensa, tecnologías y defensas, y frontera; en una zona suma las colonias sondeadas (defensa, Murallas y Torretas: la mayor) */
function aiBx(to){const fo=aiOn()?aiFo(to):[],n=aiOn()?aiCo(to).length:0,e=fo.length,fr=aiFt(to),mx=k=>Math.max(...fo.map(x=>x[k])),fs=['r','f','a'].map(t=>[t,fo.reduce((q,x)=>q+x.f[t],0)]).filter(x=>x[1]),l=(s,c)=>`<div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis${c?';color:'+c:''}">${s||'&nbsp;'}</div>`;
return`<div class=st style="margin-top:6px;height:80px;overflow:hidden;font-size:11px;line-height:15px">${l(`<b style="color:${LVP.ai.c}">${LVP.ai.n}</b> · ${e?'sondeo hace '+aiAg(Math.min(...fo.map(x=>x.t)))+(to>=1000?` · ${e}/${n} colonias`:''):'sin sondear'}`)}${l(e?fs.map(([t,v])=>`${SH[t].n}s ${fmt(v)}`).join(' · ')||'Sin naves':'')}${l(e?`Fuerza <b>${fmt(fo.reduce((q,x)=>q+x.pw,0))}</b> · Defensa <b>${fmt(mx('df'))}</b>`:'')}${l(e?`Arm. <b>${mx('a')}</b> · Blind. <b>${mx('b')}</b> · Murallas <b>${mx('w')}</b> · Torretas <b>${mx('tr')}</b>`:'')}${l(`Frontera: <b>${fr?'sí':'no'}</b>`,fr?'#6fcf97':'')}</div>`}
/* panel del mapa de una zona de la IA desvelada: bloque de sondeo y botón «Sondear» (misma modal que explorar) */
function aiZp(zid){const u=U(zid),bm=S.mis.find(m=>m.to===zid),cw=bm?'En camino':aiCqWhy(zid),n=need(u,SP),off=bm?`En camino (<span data-end="${bm.end}"></span>)`:S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<n?`Fuera de alcance: Propulsión ${n}`:selFl().e<1?'Necesitas un explorador':'';
return`<div class=card><div class=pl>${gly('alien',34,LVP.ai.c)}<div><b>${u.name} · ${LVP.ai.n}</b><div class=st>Distancia ${u.dist} · Dificultad ${exDf(zid)}/5</div></div></div>${aiBx(zid)}<div style="margin-top:8px"><button class=go ${off?'disabled':''} onclick="exOpen(${zid})">Sondear (${fmtT(travT(zid,SP))})</button>${mpWy(off)}${bm?rcEx(bm):''}</div><div style=\"margin-top:6px\"><button class=go style=\"background:#e8a86a\" ${cw?'disabled':''} onclick=\"openRaid(${zid},2)\">Conquistar</button>${bm?'':mpWy(cw)}</div></div>`}

/* Conquista de una colonia de la IA: misión k:'r' con cq (to = id del planeta; ida y vuelta como un saqueo). Se puede ir sin sondear. Al llegar la flota (a la mitad) se resuelve con aiPct contra la defensa real de la colonia (dfD): con éxito el botín va en m.rs (lo cobra tu Hogar al volver, sin pasar de capN); con fallo pierdes naves como en un saqueo. Con éxito la colonia pasa a ser tuya como ocupada (ocTake): su flota se disuelve, sus colas se pierden, sale de su red y robas todo lo que almacenaba (o su parte de la red). Las zonas se conquistarán con los puestos de avanzada (fase 7) */
/* el Hogar de la IA (S.ai.h) solo se puede conquistar cuando es la única colonia propia que le queda (las ocupadas, p.oc, no cuentan) */
const aiHg=id=>aiOn()&&S.ai.h===id&&S.ai.cs.filter(c=>!c.oc).length>1;
function aiCqWhy(to){if(!aiSn(to))return'No es territorio de la IA';if(to>=1000)return'Disponible en una próxima versión';if(aiHg(to))return'Su Hogar solo cae si es lo único que le queda';if(!aiFt(to)&&!(S.ai.cs.find(c=>c.id===to)||{}).oc)return'Requiere una zona contigua a una dominada';if(S.mis.some(m=>m.to===to))return'Misión en curso';if(S.mis.length>=1+S.tech.m)return'Sin misiones libres (Flotas coordinadas)';const n=need(U(to),SP);if(S.tech.p<n)return`Fuera de alcance: Propulsión ${n}`;if(rdN(selFl())<1)return'Necesitas corsarios';return''}
function aiGo(to,f){const w=aiCqWhy(to),n=rdN(f);if(w){toast(w);return}if(n<1||rdTy().some(t=>(f[t]||0)<0||(selFl()[t]||0)<(f[t]||0)))return;
const fl={};rdTy().forEach(t=>{if(f[t]>0){fl[t]=f[t];selFl()[t]-=f[t]}});S.mis.push({k:'r',to,n,f:fl,end:Date.now()+2*travT(to,SP)*1000,o:SP,cq:1});change()}
/* cambia de manos la colonia id. ai=0: de la IA a tu S.cs; ai=1: de tu S.cs a S.ai.cs. Sus defensores desertan, sus colas se pierden y sale de la red. Si la colonia no estaba ocupada (p.oc=0) queda ocupada (oc=1) y el vencedor roba todo lo almacenado (o, en red, red ÷ colonias de la red: lo cobra tu Hogar al volver m.rs, o el primer planeta de la IA); si estaba ocupada por el otro (oc=1), vuelve a su dueño original sin oc, como estaba, con algún edificio dañado (1 por cada LVP.ai.p[5] niveles, mín. 1; sin causa; los lunares no) y sin robo. Devuelve {lo,n,ls,cost,rec,dm}: botín, defensores disueltos (total, por modelo y su coste), si era una recuperación y edificios dañados */
function ocTake(id,ai){const a=S.ai,from=ai?S.cs:a.cs,c=from.find(x=>x.id===id);if(!c)return null;const net=ai?S.net:a.net,mb=Math.max(1,from.filter(x=>x.nj).length),rec=c.oc===1,lo={m:0,c:0,g:0},ls={},cost={m:0,c:0,g:0};let n=0,d=0;
if(!rec)for(const k of'mcg'){if(c.nj){const v=Math.floor((net[k]||0)/mb);net[k]-=v;lo[k]=v}else lo[k]=Math.floor(c.r[k]||0);c.r[k]=0}
for(const t in c.fl){const q=c.fl[t]||0;if(q>0&&SH[t]){n+=q;ls[t]=q;for(const k of'mcg')cost[k]+=(SH[t].b[k]||0)*q}c.fl[t]=0}['q','rq','sq'].forEach(k=>delete c[k]);c.bq=[];c.sqq=[];c.rqq=[];c.nj=0;
if(rec){c.oc=0;const ks=Object.keys(c.b).filter(k=>B[k]&&!B[k].lu&&c.b[k]>0&&!c.dm.includes(k)),t=Object.keys(c.b).reduce((q,k)=>q+(B[k]&&!B[k].lu?c.b[k]:0),0);for(let i=0,m=Math.max(1,Math.floor(t/LVP.ai.p[5]));i<m&&ks.length;i++){c.dm.push(ks.splice(Math.floor(Math.random()*ks.length),1)[0]);d++}}else c.oc=1;
from.splice(from.indexOf(c),1);
if(ai){a.cs.push(c);if(SP===id)SP=S.cs[0].id;if(!rec)aiCtx(()=>{const h=S.cs.find(x=>!x.oc&&x!==c);if(h){const r=R(h);for(const k of'mcg')r[k]=Math.max(r[k],Math.min(capN(h,k),r[k]+lo[k]))}})}
else{S.cs.push(c);delete a.sd[aiKy(id)];a.mis=a.mis.filter(m=>m.o!==id)}
return{lo,n,ls,cost,rec,dm:d}}
/* la llama advance al llegar la flota: resuelve y deja en m.f/m.n las supervivientes; m.rs = botín a cobrar al volver ({m,c,g}) */
function aiArr(m){const u=U(m.to),fl=mFl(m),c=aiOn()&&S.ai.cs.find(x=>x.id===m.to);let tx;m.rs={m:0,c:0,g:0};
if(!c)tx=`${u.name}: ya no es territorio de la IA; la flota vuelve.`;
else if(aiHg(m.to))tx=`${u.name}: su Hogar vuelve a estar protegido; la flota vuelve.`;
else if(Math.random()<aiPct(fl,aiDfC(m.to))){const t=ocTake(m.to,0),l=t.lo;m.rs=l;dirty=true;
tx=t.rec?`${u.name} vuelve a ser tuya: ${t.n?`sus ${t.n} soldados de ocupación huyen`:'el ocupante se retira sin lucha'}. La colonia está como la dejó, y ${t.dm?`${t.dm} edificio${t.dm>1?'s han quedado dañados':' ha quedado dañado'} en los combates`:'no queda nada dañado'}.`:`${u.name} cae en tu poder: ${t.n?`sus ${t.n} defensores, sin mando ni esperanza, arrojan las armas y desertan en la noche`:'nadie queda en pie para defenderla'}. La colonia queda ocupada${l.m+l.c+l.g>0?` y requisas ${l.m} de metal, ${l.c} de cristal y ${l.g} de gas, que llegan a tu Hogar con la flota`:''}.`}
else{const lo={},left={};rdTy().forEach(x=>{const n=fl[x]||0,e=rdLost(n,x),i=Math.floor(e);lo[x]=Math.min(n,x==='r'?Math.ceil(e):i+(Math.random()<e-i?1:0));left[x]=n-lo[x]});m.f=left;m.n=rdN(left);const lt=rdTy().filter(x=>lo[x]>0).map(x=>`${lo[x]} ${SH[x].n.toLowerCase()}${lo[x]>1?'s':''}`);tx=`Ataque fallido en ${u.name}: `+(lt.length?`pierdes ${lt.join(', ')}.`:'no pierdes ninguna nave.')}
histAdd('r',m.to,tx,0,'rai');toast(tx,null,'r');dirty=true}
function aiDone(m){if(!m.rs)aiArr(m);const o=mOr(m),fl=mFl(m),h=S.cs[0],r=R(h),b=typeof m.rs==='object'?m.rs:{};rdTy().forEach(x=>{o.fl[x]=(o.fl[x]||0)+(fl[x]||0)});for(const k of'mcg')if(b[k]>0)r[k]=Math.max(r[k],Math.min(capN(h,k),r[k]+b[k]));toast(`La flota vuelve de ${U(m.to).name}`,null,'r')}

/* Ataque de la IA a una colonia tuya (solo con la partida abierta, dt ≤ 120 s; con la app cerrada solo se desarrolla). Objetivos: tus colonias (no el Hogar) en su zona de origen o contiguas a ella (aiAn, aiFa: la misma regla que tu frontera, donde solo la zona central y las dominadas son ancla; las que ella ocupaba y tú tienes, p.oc, no exigen frontera), sin otro ataque en camino a ellas y solo si tiene su foto de sondeo (S.ai.sp). Cada turno (LVP.ai.p[0]) con probabilidad LVP.ai.p[2] —y pasado el enfriamiento S.ai.ak, LVP.ai.p[3]— manda la flota entera de su colonia más fuerte, con su Propulsión y huecos de misión, contra el objetivo más flojo según su foto de sondeo (S.ai.sp[..].df) cuya defensa supere en menos de LVP.ai.p[4] a su poder; el escudo (S.sh) la frena. Misión en S.ai.mis: {k:'r',cq:1,at:1,to,o,st,end,n,f}, ida y vuelta; se resuelve a la mitad con aiAt (rules.js) contra tu dfD real */
const aiAn=()=>aiOn()&&S.ai.z?[S.ai.z]:[],aiFa=i=>{const ad=dmAdj(),an=aiAn();return an.includes(i)||[...(ad[i]||[])].some(j=>an.includes(j))};
const aiTg=()=>{const g=fgGeo();return S.cs.filter(p=>p.id&&(p.oc||aiFa(g.of[p.id]))&&!S.ai.mis.some(m=>m.at&&m.to===p.id))};
function aiAtk(now,dt){const a=S.ai,Q=LVP.ai.p;if(dt>120){a.ak=Math.max(a.ak,now+3e5);return false}
if(!a.ak){a.ak=now+Q[3]*1000;dirty=true;return false}
if(a.ak>now)return false;a.ak=now+Q[0]*1000;dirty=true;
if(S.sh>0||a.mis.some(m=>m.at)||Math.random()>=Q[2])return false;const tg=aiTg().filter(p=>a.sp['p'+p.id]);if(!tg.length)return false;
const o=aiCtx(()=>{if(S.mis.length>=1+S.tech.m)return null;let b=null,w=0;S.cs.forEach(p=>{if(p.oc)return;const v=rdPw(p.fl);if(v>w){w=v;b=p}});return b&&{id:b.id,fl:Object.fromEntries(rdTy().filter(t=>b.fl[t]>0).map(t=>[t,b.fl[t]])),A:w*(1+LVP.ar*(S.tech.a||0)),pp:S.tech.p}});if(!o)return false;
let best=null;for(const p of tg){const D=a.sp['p'+p.id].df;if(o.A<D+Q[4])continue;const r=aiCtx(()=>({n:need(U(p.id),o.id),t:travT(p.id,o.id)}));if(r.n>o.pp)continue;if(!best||D<best.D)best={p,D,t:r.t}}
if(!best)return false;const n=rdN(o.fl),c=a.cs.find(x=>x.id===o.id);for(const t in o.fl)c.fl[t]-=o.fl[t];
a.mis.push({k:'r',cq:1,at:1,to:best.p.id,o:o.id,st:now,end:now+2*best.t*1000,n,f:o.fl});a.ak=now+Q[3]*1000;
const tx=`${LVP.ai.n} lanza ${n} naves contra ${U(best.p.id).name}: llegan en ${fmtT(best.t)}. Su fuerza: ${fmt(o.A)}; tu defensa allí, según su último sondeo: ${fmt(best.D)}.`;histAdd('c',best.p.id,tx,0,'aia');evShow('aia',best.p.id,tx);return true}
/* misiones de ataque de la IA: a la mitad del viaje se resuelven (si la app estuvo cerrada, la flota da media vuelta sin combate) y al llegar a casa devuelven las naves supervivientes a su colonia de origen */
function aiAtkRun(now,dt){const a=S.ai;let ch=0;a.mis=a.mis.filter(m=>{if(!m.at)return true;if(!m.rs&&now>=m.st+(m.end-m.st)/2){if(dt<=120)aiAtkArr(m);else m.rs=1;ch=1}
if(m.end>now)return true;const c=a.cs.find(x=>x.id===m.o);if(c)rdTy().forEach(t=>{c.fl[t]=(c.fl[t]||0)+(m.f[t]||0)});ch=1;dirty=true;return false});return!!ch}
/* resolución: tu escudo la detiene; si no, éxito con aiAt(poder de la IA con su Armamento, tu dfD); con éxito ocTake(id,1) (tu colonia pasa a la IA como ocupada, o vuelve a ella si la ocupabas tú), con fallo la IA pierde naves (rdLost con su Blindaje) y tú no pierdes nada; deja m.rs=1 y en m.f/m.n las supervivientes; informe de combate (r) con lo que te roban, tus defensores disueltos y su coste */
function aiAtkArr(m){const p=P(m.to),nm=U(m.to).name,K=LVP.ai.n;m.rs=1;let tx,r;
if(!p)tx=`${K} llega a ${nm}, que ya no es tuya: su flota da media vuelta.`;
else if(S.sh>0)tx=`Tu escudo detiene el ataque del ${K} a ${nm}: su flota da media vuelta.`;
else{const A=aiCtx(()=>rdPw(m.f)*(1+LVP.ar*(S.tech.a||0))),D=dfD(p),rp=Math.round(100*D/(A+D))||0,z={m:0,c:0,g:0};
delete S.ai.sp['p'+m.to];if(Math.random()<aiAt(A,D)){const t=ocTake(m.to,1),l=t.lo;r={rp,st:l,g:z,n:t.cost,ls:t.ls};
tx=t.rec?`${K} recupera ${nm}: ${t.n?`tus ${t.n} soldados de ocupación huyen`:'tus ocupantes se retiran sin lucha'}. Vuelve a ser suya como la dejaste, con ${t.dm} edificio${t.dm>1?'s dañados':' dañado'}.`:`${K} arrolla las defensas de ${nm} (${fmt(A)} contra ${fmt(D)}) y la ocupa${t.n?`: tus ${t.n} defensores, sin esperanza, desertan`:''}${l.m+l.c+l.g>0?`. Se llevan ${l.m} de metal, ${l.c} de cristal y ${l.g} de gas`:''}. Su producción ya no es tuya hasta que la recuperes.`}
else{const x=aiCtx(()=>{const lo={},left={};rdTy().forEach(t=>{const n=m.f[t]||0,e=rdLost(n,t),i=Math.floor(e);lo[t]=Math.min(n,t==='r'?Math.ceil(e):i+(Math.random()<e-i?1:0));left[t]=n-lo[t]});return{lo,left}});m.f=Object.fromEntries(Object.entries(x.left).filter(e=>e[1]>0));m.n=rdN(m.f);r={rp,st:z,g:z,n:z,ls:{}};const lt=rdTy().filter(t=>x.lo[t]>0).map(t=>`${x.lo[t]} ${SH[t].n.toLowerCase()}${x.lo[t]>1?'s':''}`);
tx=`Tus defensas repelen el ataque del ${K} a ${nm} (${fmt(D)} contra ${fmt(A)}): ${lt.length?`pierde ${lt.join(', ')}`:'no pierde ninguna nave'}.`}}
histAdd('c',m.to,tx,0,'aia',r);evShow('aia',m.to,tx,r);dirty=true}
