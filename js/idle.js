/* idle.js — Panel «¿Qué está parado?» (arriba en Imperio → Colas): colonias sin obra, investigación o nave en marcha que podrían empezar una, con un botón para ir a cada una.
 * Lee: S (p.q, p.rq, p.sq, p.dm, p.oc) y los motivos lvWhy, rsWhy y sqWhy. No escribe nada.
 * NO debe: mutar S, dar órdenes ni definir reglas. */
function idleList(p){const a=[];
if(!p.q&&(p.dm.length||Object.keys(B).some(k=>!lvWhy(p,k))))a.push(['b','build','Obra']);
if(!p.rq&&tabAct('i',p)&&Object.keys(T).some(k=>!rsWhy(p,k)))a.push(['i','research','Investigar']);
if(!p.sq&&tabAct('f',p)&&Object.keys(SH).some(t=>t!=='s'&&!sqWhy(p,t)))a.push(['f','ship','Nave']);
return a}
function idleView(){const h=S.cs.filter(p=>!p.oc).map(p=>{const a=idleList(p);return a.length?`<div class=card><b>${U(p.id).name}</b><div style="display:flex;gap:8px;margin-top:8px">${a.map(([v,i,t])=>`<button class="go nw" style="flex:1;min-width:0;background:#1d2b49;color:var(--tx);border:1px solid var(--ln)" onclick="goTo(${p.id},'${v}')">${gly(i)} ${t}</button>`).join('')}</div></div>`:''}).join('');
return`<p class=st><b>¿Qué está parado?</b></p>${h||'<p class=st>Nada parado: todo lo que puede estar en marcha lo está.</p>'}`}
