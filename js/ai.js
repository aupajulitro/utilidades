/* ai.js — Rival IA: con S.ia=1, S.ai es un segundo jugador (contenedor con colonias reales S.ai.cs, tecnologías, misiones…) que se rige por las mismas reglas que tú: cada LVP.ai.p[0] s produce y decide como un humano (construye, investiga, hace naves y coloniza), también con la partida cerrada. Sondeo: los exploradores guardan en S.ai.sd la foto de un objetivo suyo ya desvelado (aiSnd; aiBx y aiZp la pintan, aiFr es la frontera).
 * Lee: S.ia, S.ai, S.u, S.cs, S.sm, S.mis, zonas de fog.js y dominion.js (dmAdj, dmFree, dmHas, dmPu, dmSm, dmCan), fgIs, fgVis. Escribe: S.ai y dirty; en aiCtx apunta temporalmente S.cs, S.tech, S.net, S.mis, S.sm, S.cnt, S.un y S.cu a los de la IA (y deja S.hist, S.af y S.bo en neutro) y lo restaura siempre.
 * NO debe: tocar S.ru, S.ct, S.rd, S.wr, S.cx, ni nada del jugador fuera de aiCtx; atacar (fases 5-7); hacer nada si S.ia es 0. */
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
/* Decisiones de la IA en una colonia (dentro de aiCtx): como un humano que mira qué puede hacer, prueba las acciones de siempre (build, research, ship), que validan solas requisitos, huecos y materiales; sin materiales no hace nada. Prefiere lo menos desarrollado respecto a su peso (AIB edificios, AIT tecnologías). Orden: enviar el colonizador, encargar uno, obras, investigaciones y, solo con lo que sobra, corsarios */
const AIB={m:1.2,c:1,g:.8,z:.8,a:.8,s:.5,l:.5,u:.4},AIT={z:100,o:100,p:2,c:1.5,q:.7,e:1.5,l:1,m:1,s:.6};
function aiBot(p,cd){SP=p.id;const run=(W,L,go,full)=>{for(let n=0;n<8&&!full();n++){const ks=Object.keys(W).sort((x,y)=>L(x)/W[x]-L(y)/W[y]);if(!ks.some(go))break}},
cap=()=>S.cs.length+S.mis.filter(m=>m.k==='c').length<1+S.tech.c;
if(p.fl.c>0&&cap()&&S.mis.length<1+S.tech.m){const t=cd.filter(id=>S.tech.p>=need(U(id),p.id)).sort((x,y)=>dst(x,p.id)-dst(y,p.id))[0];if(t!=null){p.fl.c--;S.mis.push({k:'c',to:t,end:Date.now()+travT(t,p.id)*1000,n:1,pr:exPc('c',t,1),o:p.id});cd.splice(cd.indexOf(t),1)}}
if(cd.length&&cap()&&!p.fl.c&&!(p.sq&&p.sq.t==='c')&&!p.sqq.some(i=>i.t==='c')&&!S.mis.some(m=>m.k==='c'))ship('c');
run(AIB,k=>vb(p)[k],k=>{const n=used(p);build(k);return used(p)>n},()=>used(p)>=slots());
run(Object.fromEntries(Object.entries(AIT).filter(([k])=>T[k])),k=>rqL(p,k),k=>{const n=rqUsed(p);research(k);return rqUsed(p)>n},()=>rqUsed(p)>=rqN(p));
const r=R(p);for(let n=0;n<2&&sUsed(p)<slots()&&r.m>=capK(p,'m')*.5&&r.c>=capK(p,'c')*.5;n++){const u=sUsed(p);ship('r');if(sUsed(p)===u)break}}
/* un turno de la IA en el instante `now`: produce y termina sus colas como cualquier jugador (advPl de engine.js), resuelve sus misiones y decide */
function aiTurn(now){const cd=aiCd(),dt=LVP.ai.p[0];
aiCtx(()=>{Date.now=()=>now;advPl(now,dt,dt,0);S.mis=S.mis.filter(m=>{if(m.end>now)return true;done(m);return false});S.cs.slice().forEach(p=>aiBot(p,cd))})}
/* la llama advance: quita lo que el jugador le ha ganado (misma colonia), inicia la IA y recupera los turnos que tocan (hasta LVP.ai.p[1] de golpe, también con la partida cerrada); si un turno falla no rompe advance; true si cambia algo */
function aiRun(now){if(!aiOn())return false;const a=S.ai,Q=LVP.ai.p,ms=Q[0]*1000;
if(a.cs.some(p=>S.cs.some(c=>c.id===p.id))){a.cs=a.cs.filter(p=>!S.cs.some(c=>c.id===p.id));a.mis=a.mis.filter(m=>a.cs.some(c=>c.id===m.o));dirty=true}
if(!a.z||!a.cs.length){a.z=0;if(now<a.t)return false;if(!aiInit(now)){a.t=now+6e4;return false}dirty=true;return true}
if(a.t>now+ms)a.t=now;const q=Math.floor((now-a.t)/ms),k=Math.min(Q[1],q);if(k<1)return false;
try{for(let i=1;i<=k;i++){aiTurn(a.t+i*ms);a.n++}}catch(e){console.warn('IA:',e)}
a.t=q>k?now:a.t+k*ms;dirty=true;return true}

/* Sondeo: objetivo de la IA (planeta o zona ya desvelados, id de misión `to`), clave `p<id>`/`z<n>` en S.ai.sd, frontera con tus zonas ancla (misma regla de contigüidad que el puesto de avanzada, `dmCan`) y foto del último sondeo */
const aiKy=to=>to>=1000?'z'+(to-1000):'p'+to,aiSn=to=>aiOn()&&(to>=1000?to<2000&&aiZ(to-1000)&&fgIs(to):aiPl(to)&&fgVis(to)),aiFr=i=>dmCan(i)==='',aiFt=to=>{const i=to>=1000?to-1000:fgGeo().of[to];return i!=null&&aiFr(i)},aiNv=f=>(f.r||0)+(f.f||0)+(f.a||0),aiAg=t=>{const s=Math.round((Date.now()-t)/1000);return s<60?'un momento':fmtT(s)};
/* la llama done (engine) al llegar una misión x con ia: tirada con m.pr; los exploradores se gastan siempre; con éxito guarda la foto (naves, tecnología, fuerza y defensa de ahora) con la hora de llegada, hasta 60 objetivos */
function aiSnd(m){const u=U(m.to),a=S.ai;let tx;
if(Math.random()>=m.pr)tx=`Sondeo fallido en ${u.name}: se pierde ${m.n>1?m.n+' exploradores':'el explorador'}`;
else if(!aiSn(m.to))tx=`Sondeo de ${u.name}: ya no hay nada que sondear`;
else{const k=aiKy(m.to),ks=Object.keys(a.sd);if(!a.sd[k]&&ks.length>=60){ks.sort((x,y)=>a.sd[x].t-a.sd[y].t);delete a.sd[ks[0]]}
const f=aiFs(),pw=Math.round(aiPw()),df=aiDf();a.sd[k]={t:m.end,f:{r:f.r||0,f:f.f||0,a:f.a||0},a:a.tech.a||0,b:a.tech.f||0,pw,df};dirty=true;tx=`Sondeo de ${u.name} completado: ${fmt(aiNv(f))} naves, fuerza ${fmt(pw)}, defensa ${fmt(df)}`}
histAdd('x',m.to,tx,0,'exp');toast(tx,null,'m')}
/* bloque de altura fija (5 líneas) de una ficha o panel: último sondeo (o «sin sondear»), naves por modelo, fuerza y defensa, tecnologías y frontera */
function aiBx(to){const e=aiOn()&&S.ai.sd[aiKy(to)],fr=aiFt(to),l=(s,c)=>`<div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis${c?';color:'+c:''}">${s||'&nbsp;'}</div>`;
return`<div class=st style="margin-top:6px;height:80px;overflow:hidden;font-size:11px;line-height:15px">${l(`<b style="color:${LVP.ai.c}">${LVP.ai.n}</b> · ${e?'sondeo hace '+aiAg(e.t):'sin sondear'}`)}${l(e?['r','f','a'].filter(t=>e.f[t]).map(t=>`${SH[t].n}s ${fmt(e.f[t])}`).join(' · ')||'Sin naves':'')}${l(e?`Fuerza <b>${fmt(e.pw)}</b> · Defensa <b>${fmt(e.df)}</b>`:'')}${l(e?`Armamento <b>${e.a}</b> · Blindaje <b>${e.b}</b>`:'')}${l(`Frontera: <b>${fr?'sí':'no'}</b>`,fr?'#6fcf97':'')}</div>`}
/* panel del mapa de una zona de la IA desvelada: bloque de sondeo y botón «Sondear» (misma modal que explorar) */
function aiZp(zid){const u=U(zid),bm=S.mis.find(m=>m.to===zid),cw=bm?'En camino':aiCqWhy(zid),n=need(u,SP),off=bm?`En camino (<span data-end="${bm.end}"></span>)`:S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<n?`Fuera de alcance: Propulsión ${n}`:selFl().e<1?'Necesitas un explorador':'';
return`<div class=card><div class=pl>${gly('alien',34,LVP.ai.c)}<div><b>${u.name} · ${LVP.ai.n}</b><div class=st>Distancia ${u.dist} · Dificultad ${exDf(zid)}/5</div></div></div>${aiBx(zid)}<div style="margin-top:8px"><button class=go ${off?'disabled':''} onclick="exOpen(${zid})">Sondear (${fmtT(travT(zid,SP))})</button>${mpWy(off)}${bm?rcEx(bm):''}</div><div style=\"margin-top:6px\"><button class=go style=\"background:#e8a86a\" ${cw?'disabled':''} onclick=\"openRaid(${zid},2)\">Conquistar</button>${bm?'':mpWy(cw)}</div></div>`}

/* Conquista: desactivada hasta la fase 6 (ocupación). Quedan la razón del botón, la acción que avisa y el cierre de las misiones `cq` de partidas anteriores, que solo devuelven la flota */
function aiCqWhy(to){return aiSn(to)?'Disponible en una próxima versión':'No es territorio de la IA'}
function aiGo(to,f){toast(aiCqWhy(to))}
function aiArr(m){m.rs=1;const tx=`${U(m.to).name}: la conquista ya no está disponible; la flota vuelve.`+cuBack(m);histAdd('r',m.to,tx,0,'rai');toast(tx,null,'r');dirty=true}
function aiDone(m){if(!m.rs)aiArr(m);const o=mOr(m),fl=mFl(m);rdTy().forEach(x=>{o.fl[x]=(o.fl[x]||0)+(fl[x]||0)});toast(`La flota vuelve de ${U(m.to).name}`,null,'r')}
