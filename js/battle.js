/* battle.js — Bajas de una defensa (ataque rebelde o contraataque rival): pérdidas de la flota de la colonia atacada, escombros y luna.
 * Lee/Escribe: p.fl, R(p) (escombros, hasta capN), p.mn (luna). Lo llaman attack (engine) y cxHit (counter), una vez por combate.
 * NO debe: construir HTML, guardar, tocar otras colonias ni cambiar la probabilidad de ganar (eso es defRed de rules). */
function btRun(p,a){const D=dfD(p),q=a/(a+D),v={m:0,c:0,g:0},ls=[];
Object.keys(p.fl).forEach(t=>{const n=p.fl[t]||0,s=SH[t];if(!n||!s)return;const x=n*(s.ls==null?LVP.de[2]:s.ls)/100*Math.max(0,1-LVP.bf*(S.tech.f||0))*q;const l=Math.min(n,Math.floor(x)+(Math.random()<x%1?1:0));if(l>0){p.fl[t]-=l;ls.push(`${l} ${s.n.toLowerCase()}`);for(const k in s.b)v[k]+=s.b[k]*l}});
const la=a*D/(a+D)*SH.r.ls/100;for(const k in SH.r.b)v[k]+=SH.r.b[k]*la;
const r=R(p),g={};let any=0;for(const k of['m','c','g']){g[k]=Math.floor(v[k]*LVP.de[0]);if(g[k]>0){any=1;r[k]=Math.max(r[k],Math.min(capN(p,k),r[k]+g[k]))}}
if(!any)return ls.length?` Pierdes ${ls.join(', ')}.`:'';
let x=(ls.length?` Pierdes ${ls.join(', ')}.`:'')+` Los escombros dan ${g.m} de metal, ${g.c} de cristal y ${g.g} de gas.`;
if(!p.mn&&Math.random()<LVP.de[1]){p.mn=1;x+=' Los restos forman una luna.'}return x}
