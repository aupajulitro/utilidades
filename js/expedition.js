/* expedition.js — Explorar con varios exploradores (o sondear un objetivo de la IA, `aiSn`): modal para elegir cuántos envías y ver el % de éxito (exOpen, exUpd, exSend, sobre qtyOpen de ui-core) y exLn, la línea de % y gasto que también usa convoy.js.
 * Lee: p.fl y S.tech (vía rules). Escribe: nada (la orden real es send, en actions). Estado propio: EXM.
 * NO debe: tocar colas ni guardado, ni definir fórmulas (exPc/exDf están en rules).
 */
let EXM=null;
const exLn=(k,to,n)=>{const u=k==='x'?'exploradores':'colonizadores',ia=k==='x'&&aiSn(to),pc=Math.round(100*(ia?aiPr(n,S.tech.s||0,S.ai.tech.s||0):exPc(k,to,n)));return`Éxito: <b style="color:${semC(pc,70,40)}">${pc} %</b>${ia?' · según el Espionaje de los dos':` · dificultad ${to>=3000?'del lugar':to>=1000?'de la zona':'del planeta'} <b>${exDf(to)}/5</b>`}<br>Se gastan los ${u} al llegar.${ia?'<br>Si sale bien, ves sus naves y su fuerza; cuanto mejor salga la tirada, más ves: tecnologías y edificios. Se guarda como último sondeo.':k==='x'&&to<3000?`<br>Si sale bien, <b>${Math.round(100*exEvP())} %</b> de hallazgo (${to>=1000?'anomalía o ruinas':'anomalía, ruinas o piratas'}).`:''}`};
function exUpd(){$('#exl').innerHTML=exLn('x',EXM.to,EXM.n)}
function exOpen(to){const mx=selFl().e,u=U(to),tv=fmtT(travT(to,SP));if(mx<1)return;const w=to>=1000&&to<2000?fgAdjWhy(to):'';if(w)return toast(w);EXM={to,n:1};
qtyOpen({t:aiSn(to)?`Sondear el ${LVP.ai.n}`:`Explorar ${to>=3000?'un lugar de interés':to>=1000?'una zona':to>=100?'un puesto rival':'un planeta'}`,i:`Envía varias naves para aumentar la probabilidad de éxito. Tiempo de viaje ${tv}.${to>=1000&&to<2000&&!aiSn(to)?' Al explorarla, aparecen los planetas y puestos rivales que haya dentro.':''}`,
pre:'<div class=st id=exl style="margin-bottom:8px"></div>',rows:[{h:'<div class=st>Exploradores</div>',mt:1,mn:1,mx:()=>selFl().e,get:()=>EXM.n,set:v=>{EXM.n=Math.max(1,Math.min(selFl().e,Math.floor(+v||1)))}}],gt:aiSn(to)?'Sondear':'Explorar',go:'exSend()',gm:10,u:exUpd})}
function exSend(){const t=EXM.to,n=EXM.n;EXM=null;closeM();send('x',t,null,n)}
