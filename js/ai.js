/* ai.js — Rival IA: con S.ia=1, S.ai es un segundo jugador (contenedor con colonias reales S.ai.cs, tecnologías, misiones…) que se rige por las mismas reglas que tú: cada LVP.ai.p[0] s produce y decide como un humano (construye, investiga, hace naves y coloniza), también con la partida cerrada. Sondeo: los exploradores guardan en S.ai.sd la foto real de cada colonia suya de un objetivo ya desvelado (aiSnd, aiPh; aiBx y aiZp la pintan, aiFr es la frontera). Conquista: aiGo lanza la misión y aiArr la resuelve con aiPct contra la defensa real (dfD) de la colonia; si gana, ocTake la pasa a tu S.cs como colonia ocupada (p.oc).
 * Lee: S.ia, S.ai, S.u, S.cs, S.sm, S.mis, zonas de fog.js y dominion.js (dmAdj, dmFree, dmHas, dmPu, dmSm, dmCan), fgIs, fgVis. Escribe: S.ai, S.cs (ocTake: la colonia conquistada) y dirty; en aiCtx apunta temporalmente S.cs, S.tech, S.net, S.mis, S.sm, S.cnt, S.un y S.cu a los de la IA (y deja S.hist, S.af y S.bo en neutro) y lo restaura siempre.
 * NO debe: tocar S.ru, S.ct, S.rd, S.wr, S.cx, ni nada del jugador fuera de aiCtx; atacarte (fase 7); hacer nada si S.ia es 0. */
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
a.z=b;a.cs=[p];a.tech=Object.fromEntries(Object.keys(T).map(k=>[k,0]));a.net={m:0,c:0,g:0};a.mis=[];a.sm={};a.cnt={rep:0,sac:0,trd:0,ref:0,cor:0,sacT:[],rp:0};a.un={};a.cu=0;a.t=now;a.n=0;return true}
/* Contexto de la IA: ejecuta f() con los campos por jugador de S (colonias, tecnologías, red, misiones, vasallos, contadores, desbloqueos, cultura) apuntando a los de la IA y con S.hist, S.af y S.bo en neutro, SP en su colonia, sin avisos ni repintado (LOG, render) y con el reloj que ponga f en Date.now. Siempre lo restaura todo (try/finally), también si f falla */
function aiCtx(f){const a=S.ai,K=['cs','tech','net','mis','sm','cnt','un','cu'],N={hist:[],af:[],bo:0},sv={},sp=SP,lg=LOG,rn=render,dn=Date.now;
K.forEach(k=>{sv[k]=S[k];S[k]=a[k]});for(const k in N){sv[k]=S[k];S[k]=N[k]}LOG=[];render=()=>{};
try{return f()}finally{K.forEach(k=>{a[k]=S[k];S[k]=sv[k]});for(const k in N)S[k]=sv[k];SP=sp;LOG=lg;render=rn;Date.now=dn}}
/* Decisiones de la IA en una colonia (dentro de aiCtx): como un humano que mira qué puede hacer, prueba las acciones de siempre (build, research, ship), que validan solas requisitos, huecos y materiales; sin materiales no hace nada. Prefiere lo menos desarrollado respecto a su peso (AIB edificios, AIT tecnologías). Orden: reparar lo dañado, enviar el colonizador, encargar uno, obras, investigaciones y, solo con lo que sobra, corsarios */
const AIB={m:1.2,c:1,g:.8,z:.8,a:.8,s:.5,l:.5,u:.4,w:.4,t:.3},AIT={z:100,o:100,p:2,c:1.5,q:.7,e:1.5,l:1,m:1,s:.6,d:1};
function aiBot(p,cd){if(p.oc)return;SP=p.id;const run=(W,L,go,full)=>{for(let n=0;n<8&&!full();n++){const ks=Object.keys(W).sort((x,y)=>L(x)/W[x]-L(y)/W[y]);if(!ks.some(go))break}},
cap=()=>ocN()+S.mis.filter(m=>m.k==='c').length<1+S.tech.c;
if(p.fl.c>0&&cap()&&S.mis.length<1+S.tech.m){const t=cd.filter(id=>S.tech.p>=need(U(id),p.id)).sort((x,y)=>dst(x,p.id)-dst(y,p.id))[0];if(t!=null){p.fl.c--;S.mis.push({k:'c',to:t,end:Date.now()+travT(t,p.id)*1000,n:1,pr:exPc('c',t,1),o:p.id});cd.splice(cd.indexOf(t),1)}}
if(cd.length&&cap()&&!p.fl.c&&!(p.sq&&p.sq.t==='c')&&!p.sqq.some(i=>i.t==='c')&&!S.mis.some(m=>m.k==='c'))ship('c');
for(const k of p.dm.slice())repair(k);
run(AIB,k=>vb(p)[k],k=>{const n=used(p);build(k);return used(p)>n},()=>used(p)>=slots());
run(Object.fromEntries(Object.entries(AIT).filter(([k])=>T[k])),k=>rqL(p,k),k=>{const n=rqUsed(p);research(k);return rqUsed(p)>n},()=>rqUsed(p)>=rqN(p));
const r=R(p);for(let n=0;n<2&&sUsed(p)<slots()&&r.m>=capK(p,'m')*.5&&r.c>=capK(p,'c')*.5;n++){const u=sUsed(p);ship('r');if(sUsed(p)===u)break}}
/* un turno de la IA en el instante `now`: produce y termina sus colas como cualquier jugador (advPl de engine.js), resuelve sus misiones y decide */
function aiTurn(now){const cd=aiCd(),dt=LVP.ai.p[0];
aiCtx(()=>{Date.now=()=>now;advPl(now,dt,dt,0);S.mis=S.mis.filter(m=>{if(m.end>now)return true;done(m);return false});S.cs.slice().forEach(p=>aiBot(p,cd))})}
/* la llama advance: quita lo que el jugador le ha ganado (misma colonia), inicia la IA y recupera los turnos que tocan (hasta LVP.ai.p[1] de golpe, también con la partida cerrada); si un turno falla no rompe advance; true si cambia algo */
function aiRun(now){if(!aiOn())return false;const a=S.ai,Q=LVP.ai.p,ms=Q[0]*1000;
if(a.cs.some(p=>S.cs.some(c=>c.id===p.id))){a.cs=a.cs.filter(p=>!S.cs.some(c=>c.id===p.id));a.mis=a.mis.filter(m=>a.cs.some(c=>c.id===m.o));dirty=true}
for(const k in a.sd)if(!a.cs.some(c=>'p'+c.id===k)){delete a.sd[k];dirty=true}
if(!a.cs.length&&a.n>0)return false;
if(!a.z||!a.cs.length){a.z=0;if(now<a.t)return false;if(!aiInit(now)){a.t=now+6e4;return false}dirty=true;return true}
if(a.t>now+ms)a.t=now;const q=Math.floor((now-a.t)/ms),k=Math.min(Q[1],q);if(k<1)return false;
try{for(let i=1;i<=k;i++){aiTurn(a.t+i*ms);a.n++}}catch(e){console.warn('IA:',e)}
a.t=q>k?now:a.t+k*ms;dirty=true;return true}

/* Sondeo: objetivo de la IA (colonia, o zona con colonias suyas, ya desveladas; id de misión `to`), frontera con tus zonas ancla (misma regla de contigüidad que el puesto de avanzada, `dmCan`) y foto real del último sondeo de cada colonia en S.ai.sd['p<id>'] */
const aiKy=to=>'p'+to,aiSn=to=>aiOn()&&(to>=1000?to<2000&&aiZ(to-1000)&&fgIs(to):aiPl(to)&&fgVis(to)),aiFr=i=>dmCan(i)==='',aiFt=to=>{const i=to>=1000?to-1000:fgGeo().of[to];return i!=null&&aiFr(i)},aiNv=f=>(f.r||0)+(f.f||0)+(f.a||0),aiAg=t=>{const s=Math.round((Date.now()-t)/1000);return s<60?'un momento':fmtT(s)};
/* colonias de la IA que cubre un objetivo (la colonia, o las de la zona) y sus fotos de sondeo (solo las que existen) */
const aiCo=to=>{const g=fgGeo();return S.ai.cs.filter(c=>to>=1000?g.of[c.id]===to-1000:c.id===to)},aiFo=to=>aiCo(to).map(c=>S.ai.sd['p'+c.id]).filter(Boolean);
/* foto real de una colonia en el instante t: naves, Armamento y Blindaje de la IA, Murallas, Torretas, poder de su flota y defensa real (dfD), calculados con las reglas de la IA (aiCtx) */
const aiPh=(c,t)=>aiCtx(()=>{const f={},a=S.tech.a||0;['r','f','a'].forEach(x=>f[x]=(c.fl||{})[x]||0);return{t,f,a,b:S.tech.f||0,w:lv(c,'w'),tr:lv(c,'t'),pw:Math.round(rdPw(c.fl||{})*(1+LVP.ar*a)),df:Math.round(10*dfD(c))/10}});
/* defensa real de una colonia suya ahora mismo */
const aiDfC=id=>{const c=S.ai.cs.find(x=>x.id===id);return c?aiCtx(()=>dfD(c)):0};
/* la llama done (engine) al llegar una misión x con ia: tirada con m.pr; los exploradores se gastan siempre; con éxito guarda la foto de ahora de cada colonia del objetivo (una sola tirada por zona) con la hora de llegada, hasta 60 colonias */
function aiSnd(m){const u=U(m.to),a=S.ai,z=m.to>=1000;let tx;
if(Math.random()>=m.pr)tx=`Sondeo fallido en ${u.name}: se pierde ${m.n>1?m.n+' exploradores':'el explorador'}`;
else if(!aiSn(m.to))tx=`Sondeo de ${u.name}: ya no hay nada que sondear`;
else{const cs=aiCo(m.to);cs.forEach(c=>{const k=aiKy(c.id),ks=Object.keys(a.sd);if(!a.sd[k]&&ks.length>=60){ks.sort((x,y)=>a.sd[x].t-a.sd[y].t);delete a.sd[ks[0]]}a.sd[k]=aiPh(c,m.end)});dirty=true;
const fo=aiFo(m.to),nv=fo.reduce((q,e)=>q+aiNv(e.f),0),pw=fo.reduce((q,e)=>q+e.pw,0);tx=`Sondeo de ${u.name} completado: ${z?cs.length+' colonia'+(cs.length>1?'s, ':', '):''}${fmt(nv)} naves, fuerza ${fmt(pw)}${z?'':', defensa '+fmt(fo[0].df)}`}
histAdd('x',m.to,tx,0,'exp');toast(tx,null,'m')}
/* bloque de altura fija (5 líneas) de una ficha o panel: último sondeo (o «sin sondear»), naves por modelo, fuerza y defensa, tecnologías y defensas, y frontera; en una zona suma las colonias sondeadas (defensa, Murallas y Torretas: la mayor) */
function aiBx(to){const fo=aiOn()?aiFo(to):[],n=aiOn()?aiCo(to).length:0,e=fo.length,fr=aiFt(to),mx=k=>Math.max(...fo.map(x=>x[k])),fs=['r','f','a'].map(t=>[t,fo.reduce((q,x)=>q+x.f[t],0)]).filter(x=>x[1]),l=(s,c)=>`<div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis${c?';color:'+c:''}">${s||'&nbsp;'}</div>`;
return`<div class=st style="margin-top:6px;height:80px;overflow:hidden;font-size:11px;line-height:15px">${l(`<b style="color:${LVP.ai.c}">${LVP.ai.n}</b> · ${e?'sondeo hace '+aiAg(Math.min(...fo.map(x=>x.t)))+(to>=1000?` · ${e}/${n} colonias`:''):'sin sondear'}`)}${l(e?fs.map(([t,v])=>`${SH[t].n}s ${fmt(v)}`).join(' · ')||'Sin naves':'')}${l(e?`Fuerza <b>${fmt(fo.reduce((q,x)=>q+x.pw,0))}</b> · Defensa <b>${fmt(mx('df'))}</b>`:'')}${l(e?`Arm. <b>${mx('a')}</b> · Blind. <b>${mx('b')}</b> · Murallas <b>${mx('w')}</b> · Torretas <b>${mx('tr')}</b>`:'')}${l(`Frontera: <b>${fr?'sí':'no'}</b>`,fr?'#6fcf97':'')}</div>`}
/* panel del mapa de una zona de la IA desvelada: bloque de sondeo y botón «Sondear» (misma modal que explorar) */
function aiZp(zid){const u=U(zid),bm=S.mis.find(m=>m.to===zid),cw=bm?'En camino':aiCqWhy(zid),n=need(u,SP),off=bm?`En camino (<span data-end="${bm.end}"></span>)`:S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<n?`Fuera de alcance: Propulsión ${n}`:selFl().e<1?'Necesitas un explorador':'';
return`<div class=card><div class=pl>${gly('alien',34,LVP.ai.c)}<div><b>${u.name} · ${LVP.ai.n}</b><div class=st>Distancia ${u.dist} · Dificultad ${exDf(zid)}/5</div></div></div>${aiBx(zid)}<div style="margin-top:8px"><button class=go ${off?'disabled':''} onclick="exOpen(${zid})">Sondear (${fmtT(travT(zid,SP))})</button>${mpWy(off)}${bm?rcEx(bm):''}</div><div style=\"margin-top:6px\"><button class=go style=\"background:#e8a86a\" ${cw?'disabled':''} onclick=\"openRaid(${zid},2)\">Conquistar</button>${bm?'':mpWy(cw)}</div></div>`}

/* Conquista de una colonia de la IA: misión k:'r' con cq (to = id del planeta; ida y vuelta como un saqueo). Se puede ir sin sondear. Al llegar la flota (a la mitad) se resuelve con aiPct contra la defensa real de la colonia (dfD): con éxito el botín va en m.rs (lo cobra tu Hogar al volver, sin pasar de capN); con fallo pierdes naves como en un saqueo. Con éxito la colonia pasa a ser tuya como ocupada (ocTake): su flota se disuelve, sus colas se pierden, sale de su red y robas todo lo que almacenaba (o su parte de la red). Las zonas se conquistarán con los puestos de avanzada (fase 7) */
function aiCqWhy(to){if(!aiSn(to))return'No es territorio de la IA';if(to>=1000)return'Disponible en una próxima versión';if(!aiFt(to))return'Requiere una zona contigua a una dominada';if(S.mis.some(m=>m.to===to))return'Misión en curso';if(S.mis.length>=1+S.tech.m)return'Sin misiones libres (Flotas coordinadas)';const n=need(U(to),SP);if(S.tech.p<n)return`Fuera de alcance: Propulsión ${n}`;if(rdN(selFl())<1)return'Necesitas corsarios';return''}
function aiGo(to,f){const w=aiCqWhy(to),n=rdN(f);if(w){toast(w);return}if(n<1||rdTy().some(t=>(f[t]||0)<0||(selFl()[t]||0)<(f[t]||0)))return;
const fl={};rdTy().forEach(t=>{if(f[t]>0){fl[t]=f[t];selFl()[t]-=f[t]}});S.mis.push({k:'r',to,n,f:fl,end:Date.now()+2*travT(to,SP)*1000,o:SP,cq:1});change()}
/* pasa la colonia id de la IA a tu S.cs como ocupada (oc:1): roba todo lo almacenado (o, en red, red ÷ colonias de la red) y devuelve {lo,n} = botín y defensores disueltos; sin colas, sin red, sin flota; la IA pierde sus misiones desde ella y su sondeo */
function ocTake(id){const a=S.ai,c=a.cs.find(x=>x.id===id);if(!c)return null;const lo={m:0,c:0,g:0},mb=a.cs.filter(x=>x.nj).length;let n=0;
for(const k of'mcg'){if(c.nj){const v=Math.floor((a.net[k]||0)/mb);a.net[k]-=v;lo[k]=v}else lo[k]=Math.floor(c.r[k]||0);c.r[k]=0}
for(const t in c.fl){n+=c.fl[t]||0;c.fl[t]=0}['q','rq','sq'].forEach(k=>delete c[k]);c.bq=[];c.sqq=[];c.rqq=[];c.nj=0;c.oc=1;
a.cs=a.cs.filter(x=>x.id!==id);a.mis=a.mis.filter(m=>m.o!==id);delete a.sd[aiKy(id)];S.cs.push(c);return{lo,n}}
/* la llama advance al llegar la flota: resuelve y deja en m.f/m.n las supervivientes; m.rs = botín a cobrar al volver ({m,c,g}) */
function aiArr(m){const u=U(m.to),fl=mFl(m),c=aiOn()&&S.ai.cs.find(x=>x.id===m.to);let tx;m.rs={m:0,c:0,g:0};
if(!c)tx=`${u.name}: ya no es territorio de la IA; la flota vuelve.`;
else if(Math.random()<aiPct(fl,aiDfC(m.to))){const t=ocTake(m.to),l=t.lo;m.rs=l;dirty=true;
tx=`${u.name} cae en tu poder: ${t.n?`sus ${t.n} defensores, sin mando ni esperanza, arrojan las armas y desertan en la noche`:'nadie queda en pie para defenderla'}. La colonia queda ocupada${l.m+l.c+l.g>0?` y requisas ${l.m} de metal, ${l.c} de cristal y ${l.g} de gas, que llegan a tu Hogar con la flota`:''}.`}
else{const lo={},left={};rdTy().forEach(x=>{const n=fl[x]||0,e=rdLost(n,x),i=Math.floor(e);lo[x]=Math.min(n,x==='r'?Math.ceil(e):i+(Math.random()<e-i?1:0));left[x]=n-lo[x]});m.f=left;m.n=rdN(left);const lt=rdTy().filter(x=>lo[x]>0).map(x=>`${lo[x]} ${SH[x].n.toLowerCase()}${lo[x]>1?'s':''}`);tx=`Ataque fallido en ${u.name}: `+(lt.length?`pierdes ${lt.join(', ')}.`:'no pierdes ninguna nave.')}
histAdd('r',m.to,tx,0,'rai');toast(tx,null,'r');dirty=true}
function aiDone(m){if(!m.rs)aiArr(m);const o=mOr(m),fl=mFl(m),h=S.cs[0],r=R(h),b=typeof m.rs==='object'?m.rs:{};rdTy().forEach(x=>{o.fl[x]=(o.fl[x]||0)+(fl[x]||0)});for(const k of'mcg')if(b[k]>0)r[k]=Math.max(r[k],Math.min(capN(h,k),r[k]+b[k]));toast(`La flota vuelve de ${U(m.to).name}`,null,'r')}
