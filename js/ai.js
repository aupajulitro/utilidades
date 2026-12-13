/* ai.js — Rival IA: facción propia (S.ai) que, con S.ia=1, crece por pasos fijos (LVP.ai): expande a zonas libres contiguas, coloniza o civiliza planetas y suma naves y tecnología.
 * Lee: S.ia, S.ai, S.u, S.cs, S.sm, S.mis, S.iv, zonas de fog.js y dominion.js (dmAdj, dmFree, dmHas, dmPu, dmSm). Escribe: S.ai y dirty.
 * NO debe: tocar S.ru, S.sm, S.av, S.ct, S.rd, S.wr, S.cx, colas ni recursos del jugador; atacar (fases 3 y 4); hacer nada si S.ia es 0. */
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
