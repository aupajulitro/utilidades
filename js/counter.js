/* counter.js — Contraataques rivales: tras saquear mucho un puesto, este puede devolver el golpe; se resuelve solo con el escudo y las defensas (defRed).
 * Lee/Escribe: S.cx, S.rd, S.tr, S.sh, S.cs, S.ev y recursos/edificios de la colonia atacada. Lo llama engine (cxPlan en done, cxRun en advance).
 * NO debe: construir HTML, leer localStorage ni guardar. */
function cxPlan(to,n){n=cxE(n,to);if(Math.random()>=cxPct(n))return;S.cx.push({from:to,n,end:Date.now()+(300+Math.random()*300)*1000})}
function cxHit(c,w){const p=S.cs[Math.floor(Math.random()*S.cs.length)],r=U(c.from).name,z=U(p.id).name;let x,f;
if(S.sh>0)x=`Contraataque de ${r} contra ${z}: el escudo lo detiene.`;
else{const a=dfC(c),D=dfD(p),b=btRun(p,a,w===0?.1:w===1?1:a/(a+D),'c');f=b.r;x=`Contraataque de ${r} en ${z}${b.q<.5?' (en su mayoría repelido)':''}: ${btTx(b.st)}${b.t}`}
S.ev=x;histAdd('c',p.id,x,0,'cx',f);evShow('cx',p.id,x,f)}
function cxRun(now,dt){if(!S.cx.length)return false;
if(dt>120){S.cx.forEach(c=>{if(c.end<=now)c.end=now+120000});return false}
let ch=false;S.cx=S.cx.filter(c=>{if(c.end>now)return true;ch=true;cxHit(c);return false});return ch}
