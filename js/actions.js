/* actions.js — Órdenes del jugador: construir, investigar, naves, reparar, cancelar colas, refugiados, enviar, abandonar, aceleradores.
 * Escribe: S; casi todas terminan en change() (dirty + render). Pueden llamar a toast.
 * NO debe: guardar en Firebase directamente ni definir fórmulas (están en rules).
 * Movido tal cual de juego-espacial.html original; ver ARCHITECTURE.md. */
function change(){dirty=true;render()}
function reval(p){const b={...p.b};if(p.q&&!p.q.rep)b[p.q.k]++;const keep=[];let n=0;(p.bq||[]).forEach(it=>{if(it.rep?p.dm.includes(it.k):it.L===b[it.k]&&it.L<maxL(p,it.k)&&!RQ(p,it.k,it.L+1,b).length){if(!it.rep)b[it.k]++;keep.push(it)}else{for(const x in it.c)R(p)[x]+=it.c[x];n++}});p.bq=keep;if(n)toast(`Se cancelaron ${n} obra(s) en cola de ${U(p.id).name} que ya no se podían hacer (materiales devueltos)`,p.id,'b')}
function startNext(p,t){reval(p);if(!p.q&&p.bq.length){const it=p.bq.shift();p.q=it.rep?{k:it.k,end:t+repT(p,it.k)*1000,c:it.c,rep:1}:{k:it.k,end:t+tB(it.k,it.L,p)*1000,c:it.c}}}
const nextShip=(p,t)=>{if(!p.sq&&p.sqq&&p.sqq.length){const it=p.sqq.shift(),n=it.n||1;p.sq={t:it.t,end:t+tSn(it.t,p,n)*1000,c:it.c};if(n>1)p.sq.n=n;if(it.cu)p.sq.cu=it.cu}};
function build(k){const p=P(SP),b=vb(p),L=b[k];if(p.oc||used(p)>=slots()||p.dm.includes(k)||L>=maxL(p,k)||RQ(p,k,L+1,b).length)return;const c=cost(B[k].b,B[k].f,L);if(!afford(R(p),c))return;for(const x in c)R(p)[x]-=c[x];
if(!p.q)p.q={k,end:Date.now()+tB(k,L,p)*1000,c};else p.bq.push({k,L,c});change()}
function cancelQ(i){const p=P(SP),it=p.bq[i];if(!it)return;for(const x in it.c)R(p)[x]+=it.c[x];p.bq.splice(i,1);reval(p);change()}
function cancelSQ(i){const p=P(SP),it=p.sqq[i];if(!it)return;for(const x in it.c)R(p)[x]+=it.c[x];if(it.cu)cuAdd(it.cu,p);p.sqq.splice(i,1);change()}
function research(k){const p=P(SP),L=rqL(p,k);if(p.oc||rqUsed(p)>=rqN(p)||rqOt(p,k)||L>=T[k].max||lv(p,'l')<rqLab(k,L)||trq(k,L))return;const c=cost(T[k].b,T[k].f,L);if(!afford(R(p),c))return;for(const x in c)R(p)[x]-=c[x];if(!p.rq)p.rq={k,end:Date.now()+tT(k,L,p)*1000,c};else p.rqq.push({k,L,c});change()}
function revalR(p){const v={};if(p.rq)v[p.rq.k]=1;const keep=[];let n=0;(p.rqq||[]).forEach(it=>{const L=(S.tech[it.k]||0)+(v[it.k]||0);if(it.L===L&&L<T[it.k].max&&lv(p,'l')>=rqLab(it.k,L)&&!trq(it.k,L)){v[it.k]=(v[it.k]||0)+1;keep.push(it)}else{for(const x in it.c)R(p)[x]+=it.c[x];n++}});p.rqq=keep;if(n)toast(`Se cancelaron ${n} investigación(es) en cola de ${U(p.id).name} que ya no se podían hacer (materiales devueltos)`,p.id,'i')}
function startNextR(p,t){revalR(p);if(!p.rq&&p.rqq.length){const it=p.rqq.shift();p.rq={k:it.k,end:t+tT(it.k,it.L,p)*1000,c:it.c}}}
function cancelRQ(i){const p=P(SP),it=(p.rqq||[])[i];if(!it)return;for(const x in it.c)R(p)[x]+=it.c[x];p.rqq.splice(i,1);revalR(p);change()}
function ship(t,n){const p=P(SP),d=SH[t];n=n||1;if(!sbN().includes(n))return;const c=n>1?sbC(d.b,n):d.b,cu=(d.cu||0)*n,all=cu&&cuM()?cuPlus(c,cu):c;if(p.oc||!cuHas(cu,p)||!shUn(t)||sUsed(p)>=slots()||lv(p,'s')<d.s||!afford(R(p),all))return;for(const x in c)R(p)[x]-=c[x];const it={t,c};if(n>1)it.n=n;if(cu){cuTake(cu,p);it.cu=cu}if(!p.sq)p.sq={...it,end:Date.now()+tSn(t,p,n)*1000};else p.sqq.push(it);change()}
function repair(k){const p=P(SP);if(p.oc||!p.dm.includes(k)||used(p)>=slots()||(p.q&&p.q.rep&&p.q.k===k)||(p.bq||[]).some(it=>it.rep&&it.k===k))return;const c=repC(p,k);if(!afford(R(p),c))return;for(const x in c)R(p)[x]-=c[x];if(!p.q)p.q={k,end:Date.now()+repT(p,k)*1000,c,rep:1};else p.bq.push({k,L:p.b[k],c,rep:1});change()}
function accel(){const p=P(SP),r=p.q;if(!r||!r.rep||r.acc)return;const c=repC(p,r.k);if(!afford(R(p),c))return;for(const x in c){R(p)[x]-=c[x];r.c[x]=(r.c[x]||0)+c[x]}r.acc=1;r.end=Date.now()+Math.max(0,r.end-Date.now())/2;change()}
function cancelRR(k){const p=P(SP);if(p.q&&p.q.rep&&p.q.k===k){cancelB();return}const i=(p.bq||[]).findIndex(it=>it.rep&&it.k===k);if(i>=0)cancelQ(i)}
function refugee(a){const f=S.rf;if(!f)return;const p=P(f.pid);delete S.rf;
if(a&&p){const pool=R(p);for(const k in f.c)pool[k]=Math.max(0,pool[k]-f.c[k]);p.rb=Math.max(0,p.rb-LVP.rg[0]);p.rb0=Math.max(0,p.rb0-LVP.rg[1]);S.cnt.ref++;S.ev=`Has acogido a los refugiados en ${U(p.id).name}: baja la rebelión.`}else S.ev='Has rechazado a los refugiados.';histRes(S.ev);toast(S.ev);change()}
function cancelB(){const p=P(SP);if(!p.q)return;for(const x in p.q.c)R(p)[x]+=p.q.c[x];delete p.q;startNext(p,Date.now());change()}
function cancelR(){const h=P(SP);if(!h.rq)return;for(const x in h.rq.c)R(h)[x]+=h.rq.c[x];delete h.rq;startNextR(h,Date.now());change()}
function cancelS(){const p=P(SP);if(!p.sq)return;for(const x in p.sq.c)R(p)[x]+=p.sq.c[x];if(p.sq.cu)cuAdd(p.sq.cu,p);delete p.sq;nextShip(p,Date.now());change()}
function send(k,to,res,n){const u=U(to),f=selFl();let rs=null;if(k==='c'&&aiPl(to)){toast('Territorio de la IA: no se puede colonizar');return}if(k==='c'&&!AIX&&!dmPw(to)){toast(DMNP);return}if(S.tech.p<need(u,SP)||S.mis.length>=1+S.tech.m||(k==='x'&&to>=1000&&to<2000&&fgAdjWhy(to)))return;n=Math.max(1,n|0);
if(k==='x'){if(f.e<n)return;f.e-=n}
else{if(f.c<n||ocN()+S.mis.filter(m=>m.k==='c').length>=colMax())return;rs=cvTake(res);f.c-=n}
const ia=k==='x'&&aiSn(to),ms={k,to,end:Date.now()+travT(to,SP)*1000,n,pr:ia?aiPr(n,S.tech.s||0,S.ai.tech.s||0):exPc(k,to,n),o:SP};if(rs)ms.res=rs;if(ia)ms.ia=1;S.mis.push(ms);change()}

function refundOf(p){const r={m:0,c:0,g:0};for(const k in B)for(let l=0;l<p.b[k];l++){const c=cost(B[k].b,B[k].f,l);for(const x in c)r[x]+=Math.floor(c[x]/2)}for(const x in r)r[x]+=Math.floor(R(p)[x]);for(const q of[p.q,p.rq,p.sq,p.rr,...(p.rqq||[]),...(p.bq||[]),...(p.sqq||[])])if(q)for(const x in q.c)r[x]+=q.c[x];return r}
function abOpen(id){const p=id==null?P(SP):P(id);if(p&&p.oc)return toast('No puedes abandonar una colonia ocupada');if(!p||!p.id||S.mis.some(m=>m.to===p.id&&!(m.k==='b'&&m.w==='t')))return toast('No puedes abandonarla con misiones en curso hacia ella');const r=refundOf(p);
const ns=Object.values(p.fl).reduce((a,v)=>a+v,0);
cfOpen({t:`Abandonar ${U(p.id).name}`,i:`Recibirás en ${U(S.cs[0].id).name}: <b>${fmt(r.m)}</b> de metal, <b>${fmt(r.c)}</b> de cristal y <b>${fmt(r.g)}</b> de gas (la mitad de lo invertido en edificios más lo almacenado).${WDK.some(k=>p.b[k]>0)?` Pierdes la maravilla: <b>${WDK.filter(k=>p.b[k]>0).map(k=>B[k].n).join(', ')}</b>.`:''}${ns?` Sus <b>${ns}</b> naves pasan también a ${U(S.cs[0].id).name}.`:''} <b>No se puede deshacer.</b>`,g:'Abandonar',c:'#ff8a8a',f:()=>abandon(p.id)})}
function abandon(id){const p=id==null?P(SP):P(id);if(!p||p.oc||!p.id||S.mis.some(m=>m.to===p.id&&!(m.k==='b'&&m.w==='t')))return toast('No puedes abandonarla con misiones en curso hacia ella');const r=refundOf(p);
for(const x in r)R(S.cs[0])[x]+=r[x];for(const t in p.fl)S.cs[0].fl[t]=(S.cs[0].fl[t]||0)+p.fl[t];S.cs=S.cs.filter(c=>c.id!==p.id);dirty=true;selPlanet(S.cs[0].id)}
/* Guardado en Firebase */
function useAcc(kind){const p=P(SP),q=p[kind];if(!q||S.acc<1)return;S.acc--;q.end=Date.now()+Math.max(0,q.end-Date.now())/2;change()}
