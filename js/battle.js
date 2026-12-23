/* battle.js — Combate de defensa (ataque rebelde o contraataque rival): robo, edificio dañado, bajas de la flota, escombros y luna.
 * Lee/Escribe: p.fl, R(p) (robo y escombros, hasta capN), p.dm, p.dc, p.mn, p.mr (mina lunar al formarse la luna). Lo llaman attack (engine) y cxHit (counter), una vez por combate.
 * NO debe: construir HTML, guardar, tocar otras colonias ni decidir cuándo hay ataque ni su fuerza (rules: dfA, dfC, dfD). */
/* Mina lunar (v260): `moonMine(r)` sortea con la función de azar `r` el bonus de producción (% enteros, 0 a `LVP.lm[0]`) de metal, cristal y gas de una luna; al menos uno es mayor que 0. Lo llaman `btRun`, `norm` (storage.js, con un azar fijo por colonia para las lunas antiguas) y el modo dios. */
function moonMine(r){const m={};let s=0;for(const k of'mcg'){m[k]=Math.floor(r()*(LVP.lm[0]+1));s+=m[k]}if(!s)m['mcg'[Math.floor(r()*3)]]=1;return m}
function btTx(s){return s.m+s.c+s.g>0?`roban ${s.m} de metal, ${s.c} de cristal y ${s.g} de gas.`:'no logran robar nada.'}
function btRun(p,a,q,c){const D=dfD(p),v={m:0,c:0,g:0},ls=[],st={},pool=R(p),nn=p.nj?mem().length:1;let t='',dm='',mn=0;const lo={};
for(const k of['m','c','g']){st[k]=Math.floor(pool[k]/nn*LVP.rr*q*(1-(lv(p,'b')?LVP.lu[2]:0)));pool[k]-=st[k]}
const ok=Object.keys(p.b).filter(k=>p.b[k]>0&&!p.dm.includes(k)&&!B[k].lu&&!B[k].wd);if(ok.length&&Math.random()<q){const k=ok[Math.floor(Math.random()*ok.length)];p.dm.push(k);dm=k;(p.dc=p.dc||{})[k]=c;t+=` ${B[k].n} dañado.`}
Object.keys(p.fl).forEach(y=>{const n=p.fl[y]||0,s=SH[y];if(!n||!s)return;const x=n*(s.ls==null?LVP.de[2]:s.ls)/100*Math.max(0,1-LVP.bf*(S.tech.f||0))*q;const l=Math.min(n,Math.floor(x)+(Math.random()<x%1?1:0));if(l>0){p.fl[y]-=l;lo[y]=l;ls.push(`${l} ${(l>1&&s.pl?s.pl:s.n).toLowerCase()}`);for(const k in s.b)v[k]+=s.b[k]*l}});
const n={...v};
const la=a*D/(a+D)*SH.r.ls/100;for(const k in SH.r.b)v[k]+=SH.r.b[k]*la;
if(ls.length)t+=` Pierdes ${ls.join(', ')}.`;
const g={},e={};let any=0;for(const k of['m','c','g']){g[k]=Math.floor(v[k]*LVP.de[p.mn?3:0]);e[k]=0;if(g[k]>0){any=1;const o=pool[k];pool[k]=Math.max(pool[k],Math.min(capN(p,k),pool[k]+g[k]));e[k]=Math.round(pool[k]-o)}}
if(any){t+=` Los escombros dan ${g.m} de metal, ${g.c} de cristal y ${g.g} de gas.`;if(!p.mn&&Math.random()<LVP.de[1]){p.mn=1;mn=1;p.mr=moonMine(Math.random);t+=' Los restos forman una luna.'}}
const r={rp:Math.round((1-q)*100),st,g:e,n};if(dm)r.dm=dm;if(ls.length)r.ls=lo;if(mn)r.mn=1;
return{st,t,q,r}}
