/* idle.js — Panel «¿Qué está parado?» (arriba en Imperio → Colas): acordeón (cerrado al entrar) con las colonias sin obra, investigación o nave en marcha que podrían empezar una, con un botón para ir a cada una.
 * Lee: S (p.q, p.rq, p.sq, p.dm, p.oc) y los motivos lvWhy, rsWhy y sqWhy. Estado de sesión: IDA (abierto).
 * NO debe: mutar S, dar órdenes ni definir reglas. */
let IDA=0;/* acordeón abierto (solo sesión; view lo cierra al salir) */
function idleTog(){IDA=IDA?0:1;$('#idb').style.display=IDA?'block':'none';$('#idc').textContent=IDA?'▴':'▾'}
function idleList(p){const a=[];
if(!p.q&&(p.dm.length||Object.keys(B).some(k=>!lvWhy(p,k))))a.push(['b','build','Obra']);
if(!p.rq&&tabAct('i',p)&&Object.keys(T).some(k=>!rsWhy(p,k)))a.push(['i','research','Investigar']);
if(!p.sq&&tabAct('f',p)&&Object.keys(SH).some(t=>t!=='s'&&!sqWhy(p,t)))a.push(['f','ship','Nave']);
return a}
function idleView(){let n=0;const h=S.cs.filter(p=>!p.oc).map(p=>{const a=idleList(p);if(a.length)n++;return a.length?`<div class=card><b>${U(p.id).name}</b><div style="display:flex;gap:8px;margin-top:8px">${a.map(([v,i,t])=>`<button class="go nw" style="flex:1;min-width:0;background:#1d2b49;color:var(--tx);border:1px solid var(--ln)" onclick="goTo(${p.id},'${v}')">${gly(i)} ${t}</button>`).join('')}</div></div>`:''}).join('');
return`<div class=card data-tog onclick="idleTog()" style="display:flex;align-items:center;gap:12px;cursor:pointer"><div style="flex:1;min-width:0"><b>¿Qué está parado?</b><div class=st>${n?n+(n===1?' colonia':' colonias'):'Nada parado'}</div></div><span id=idc style="color:var(--mu);font-size:14px">${IDA?'▴':'▾'}</span></div><div id=idb style="display:${IDA?'block':'none'}">${h||'<p class=st>Nada parado: todo lo que puede estar en marcha lo está.</p>'}</div>`}
