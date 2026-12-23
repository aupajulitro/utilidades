/* terraform.js — Terraformación: pagar muy caro para subir en 1 el nivel máximo de una mina pobre de una colonia (botón en la tarjeta de la mina y modal de confirmación).
 * Lee: p.b, p.tf, p.oc, p.dm, R(p), S.u. Escribe: p.tf y los recursos de la colonia (terraform).
 * NO debe: tocar S.u, colas ni otras colonias; definir fórmulas (tfCan y tfC viven en rules.js); actuar para la IA. */
let TFT=0;
function tfWhy(p,k){return p.oc?'colonia ocupada':lv(p,k)<maxL(p,k)?'requiere la mina al máximo':''}
function tfBtn(p,k){if(!tfCan(p,k))return'';const w=tfWhy(p,k),r=maxL(p,k);
return`<button class="go nw" style="margin-top:8px${w?';background:#26344f;color:var(--tx)':''}"${w?' disabled':''} onclick="tfOpen('${k}')">Terraformar · ${w||`máximo ${r} → ${r+1}`}</button>`}
/* coste recurso a recurso; lo que no se puede pagar, en rojo con lo que falta para tenerlo */
function tfCs(p,c){return Object.entries(c).map(([k,v])=>{const t=avT(p,{[k]:v});return`<b class="${t?'lack':k}">${fmt(v)} de ${RN[k].toLowerCase()}${t>0?' · en '+fmtT(t):t===-2?' · sin producción':t===-1?' · mejora el almacén':''}</b>`}).join('<br>')}
function tfOpen(k){const p=P(SP),w=tfCan(p,k)?tfWhy(p,k):'riqueza suficiente';if(w){toast('No se puede terraformar: '+w);return}
const r=maxL(p,k),c=tfC(p,k);
cfOpen({t:'Terraformar '+B[k].n.toLowerCase(),i:`El nivel máximo de esta mina en la colonia pasa de <b>${r}</b> a <b>${r+1}</b>. El nivel nuevo se construye después. No se puede deshacer y se pierde si abandonas la colonia.<div id=tfc style="margin-top:8px">${tfCs(p,c)}</div>`,g:'Terraformar',f:()=>terraform(k)});
clearInterval(TFT);TFT=setInterval(()=>{const e=$('#tfc');if(!e||$('#md').style.display==='none'){clearInterval(TFT);return}e.innerHTML=tfCs(P(SP),c)},1000)}
function terraform(k){const p=P(SP);if(!tfCan(p,k)||tfWhy(p,k))return;const c=tfC(p,k),r=R(p);
if(!afford(r,c)){toast('Faltan recursos para terraformar.');return}
for(const x in c)r[x]-=c[x];p.tf={...p.tf,[k]:((p.tf||{})[k]||0)+1};dirty=true;
toast(`${B[k].n} terraformada: ya puede llegar al nivel ${maxL(p,k)}.`);const y=$('#app').scrollTop;change();$('#app').scrollTop=y}
