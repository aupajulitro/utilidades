/* ai.js — Rival IA: facción propia (S.ai) que, con S.ia=1, crece por pasos fijos (LVP.ai): expande a zonas libres contiguas, coloniza o civiliza planetas y suma naves y tecnología. Sondeo: los exploradores guardan en S.ai.sd la foto de un objetivo suyo ya desvelado (aiSnd; aiBx y aiZp pintan lo sondeado y la frontera, aiFr).
 * Lee: S.ia, S.ai, S.u, S.cs, S.sm, S.mis, S.iv, zonas de fog.js y dominion.js (dmAdj, dmFree, dmHas, dmPu, dmSm, dmCan), fgIs, fgVis. Escribe: S.ai y dirty.
 * NO debe: tocar S.ru, S.sm, S.av, S.ct, S.rd, S.wr, S.cx, colas ni recursos del jugador; conquistar ni atacar (fases 3b y 4); hacer nada si S.ia es 0. */
const aiOn=()=>S.ia===1&&!!S.ai,aiZ=i=>aiOn()&&S.ai.zs.includes(i),aiPl=id=>aiOn()&&(S.ai.pl.includes(id)||S.ai.vs.includes(id)),aiSg=()=>aiOn()?[S.ai.zs,S.ai.pl,S.ai.vs].map(a=>a.join()).join('|'):'';
/* zona libre para expandirse: ni central, ni suya, ni con puesto de avanzada, puestos rivales, colonias, vasallos o misiones del jugador */
const aiFz=i=>{const g=fgGeo();return i>0&&!S.ai.zs.includes(i)&&!dmHas(i)&&dmFree(i)&&!S.cs.some(c=>g.of[c.id]===i)&&!dmPu().some(u=>g.of[u.id]===i)&&!S.mis.some(m=>m.to===1000+i)};
/* planeta libre: no es del jugador (colonia, vasallo, misión en camino) ni de la IA */
const aiFp=id=>id>0&&!P(id)&&!dmSm(id)&&!aiPl(id)&&!S.mis.some(m=>m.to===id);
const aiFl=i=>{const g=fgGeo();return S.u.filter(u=>g.of[u.id]===i&&aiFp(u.id))};
/* origen: la zona libre más lejana del Hogar (mejor si tiene planetas); coloniza allí su primer planeta */
function aiInit(now){const g=fgGeo(),a=S.ai;let b=-1,bs=-1;g.z.forEach((z,i)=>{if(!aiFz(i))return;const s=z.dist*10+(aiFl(i).length?5:0);if(s>bs){bs=s;b=i}});if(b<0)return false;
a.z=b;a.zs=[b];a.f={r:5};a.th={a:0,f:0};a.t=now;a.n=0;const l=aiFl(b);if(l.length)a.pl.push(l[0].id);return true}
/* un paso de crecimiento (determinista por nº de paso): naves, tecnología y, cada LVP.ai.p[1] pasos, una expansión */
function aiStep(){const a=S.ai,n=a.n,Q=LVP.ai.p,r=rng(8100+n*131+a.z),g=fgGeo(),M=['r',...(n>=Q[3]?['f']:[]),...(n>=Q[4]?['a']:[])];
for(let j=0;j<Q[2];j++){const t=M[(n*Q[2]+j)%M.length];a.f[t]=(a.f[t]||0)+1}
if(n%Q[5]===Q[5]-1){const k=a.th.a<T.a.max?'a':'f';if(a.th[k]<T[k].max)a.th[k]++}
if((n+1)%Q[1])return;
const L=S.u.filter(u=>a.zs.includes(g.of[u.id])&&aiFp(u.id));
if(L.length){const u=L[Math.floor(r()*L.length)];(a.pl.length<=a.vs.length?a.pl:a.vs).push(u.id);return}
const ad=dmAdj();let b=-1,bs=-1;g.z.forEach((z,i)=>{if(!aiFz(i)||![...ad[i]].some(j=>a.zs.includes(j)))return;const s=aiFl(i).length*3+r();if(s>bs){bs=s;b=i}});if(b>=0)a.zs.push(b)}
/* la llama advance: inicia la IA y recupera los pasos que tocan (hasta LVP.ai.p[6] de golpe); true si cambia algo */
function aiRun(now){if(!aiOn())return false;const a=S.ai,Q=LVP.ai.p,ms=Q[0]*1000;if(!a.z){if(now<a.t)return false;if(!aiInit(now)){a.t=now+6e4;return false}dirty=true;return true}
if(a.t>now+ms)a.t=now;const q=Math.floor((now-a.t)/ms),k=Math.min(Q[6],q);if(k<1)return false;for(let i=0;i<k;i++){aiStep();a.n++}a.t=q>k?now:a.t+k*ms;dirty=true;return true}

/* Sondeo: objetivo de la IA (planeta o zona ya desvelados, id de misión `to`), clave `p<id>`/`z<n>` en S.ai.sd, frontera con tus zonas ancla (misma regla de contigüidad que el puesto de avanzada, `dmCan`) y foto del último sondeo */
const aiKy=to=>to>=1000?'z'+(to-1000):'p'+to,aiSn=to=>aiOn()&&(to>=1000?to<2000&&aiZ(to-1000)&&fgIs(to):aiPl(to)&&fgVis(to)),aiFr=i=>dmCan(i)==='',aiFt=to=>{const i=to>=1000?to-1000:fgGeo().of[to];return i!=null&&aiFr(i)},aiNv=f=>(f.r||0)+(f.f||0)+(f.a||0),aiAg=t=>{const s=Math.round((Date.now()-t)/1000);return s<60?'un momento':fmtT(s)};
/* la llama done (engine) al llegar una misión x con ia: tirada con m.pr; los exploradores se gastan siempre; con éxito guarda la foto (naves, tecnología, fuerza y defensa de ahora) con la hora de llegada, hasta 60 objetivos */
function aiSnd(m){const u=U(m.to),a=S.ai;let tx;
if(Math.random()>=m.pr)tx=`Sondeo fallido en ${u.name}: se pierde ${m.n>1?m.n+' exploradores':'el explorador'}`;
else if(!aiSn(m.to))tx=`Sondeo de ${u.name}: ya no hay nada que sondear`;
else{const k=aiKy(m.to),ks=Object.keys(a.sd);if(!a.sd[k]&&ks.length>=60){ks.sort((x,y)=>a.sd[x].t-a.sd[y].t);delete a.sd[ks[0]]}
const pw=Math.round(aiPw()),df=aiDf();a.sd[k]={t:m.end,f:{r:a.f.r||0,f:a.f.f||0,a:a.f.a||0},a:a.th.a||0,b:a.th.f||0,pw,df};dirty=true;tx=`Sondeo de ${u.name} completado: ${fmt(aiNv(a.f))} naves, fuerza ${fmt(pw)}, defensa ${fmt(df)}`}
histAdd('x',m.to,tx,0,'exp');toast(tx,null,'m')}
/* bloque de altura fija (5 líneas) de una ficha o panel: último sondeo (o «sin sondear»), naves por modelo, fuerza y defensa, tecnologías y frontera */
function aiBx(to){const e=aiOn()&&S.ai.sd[aiKy(to)],fr=aiFt(to),l=(s,c)=>`<div style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis${c?';color:'+c:''}">${s||'&nbsp;'}</div>`;
return`<div class=st style="margin-top:6px;height:80px;overflow:hidden;font-size:11px;line-height:15px">${l(`<b style="color:${LVP.ai.c}">${LVP.ai.n}</b> · ${e?'sondeo hace '+aiAg(e.t):'sin sondear'}`)}${l(e?['r','f','a'].filter(t=>e.f[t]).map(t=>`${SH[t].n}s ${fmt(e.f[t])}`).join(' · ')||'Sin naves':'')}${l(e?`Fuerza <b>${fmt(e.pw)}</b> · Defensa <b>${fmt(e.df)}</b>`:'')}${l(e?`Armamento <b>${e.a}</b> · Blindaje <b>${e.b}</b>`:'')}${l(`Frontera: <b>${fr?'sí':'no'}</b>`,fr?'#6fcf97':'')}</div>`}
/* panel del mapa de una zona de la IA desvelada: bloque de sondeo y botón «Sondear» (misma modal que explorar) */
function aiZp(zid){const u=U(zid),bm=S.mis.find(m=>m.to===zid),n=need(u,SP),off=bm?`En camino (<span data-end="${bm.end}"></span>)`:S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<n?`Fuera de alcance: Propulsión ${n}`:selFl().e<1?'Necesitas un explorador':'';
return`<div class=card><div class=pl>${gly('alien',34,LVP.ai.c)}<div><b>${u.name} · ${LVP.ai.n}</b><div class=st>Distancia ${u.dist} · Dificultad ${exDf(zid)}/5</div></div></div>${aiBx(zid)}<div style="margin-top:8px"><button class=go ${off?'disabled':''} onclick="exOpen(${zid})">Sondear (${fmtT(travT(zid,SP))})</button>${mpWy(off)}${bm?rcEx(bm):''}</div></div>`}
