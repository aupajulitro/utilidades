/* diplomacy.js — Diplomacia con puestos rivales: botón en Saqueos y modal para pagar un tributo que «hace olvidar» saqueos al puesto y baja el riesgo de contraataque (cxPct en rules.js); además, «Exigir tributo»: cobra un tributo a un puesto con la flota de saqueo que hay en casa (tbEx, tbOpen, tbDo; fórmulas en rules.js).
 * Lee: S.rd, S.tr, S.tb, S.tech, S.fleet y los recursos de la colonia seleccionada (R(P(SP))). Escribe: S.tr, S.rv y esos recursos (en dpPay), S.tb, S.rv y esos recursos (en tbDo). Estado propio: DPM.
 * NO debe: tocar S.rd, S.cx ni colas; guardado; fórmulas (las de rules.js).
 */
let DPM=null,DPT=0;
function dpLack(k,v,p){const r=R(p),m=v-r[k],t=RN[k].toLowerCase();if(m<=0)return `<span class=${k}>${fmt(v)} ${t}</span>`;const q=prodN(p,IDX[k]);
return `<span class=lack style="color:#ff8a8a">${fmt(v)} ${t} · ${v>capN(p,k)?'mejora el almacén':q>0?`en ${fmtT(Math.ceil(m/q))}`:'sin producción'}</span>`}
function dpUpd(){if(!DPM||!$('#dpc')){clearInterval(DPT);DPT=0;return}
const id=DPM.id,n=cxN(id),a=Math.round(100*cxPct(n+1)),b=Math.round(100*cxPct(n-DPM.n+1)),c=dpCost(U(id),DPM.n),p=P(SP);
$('#dpa').textContent=a+'%';$('#dpa').style.color=semC(a,20,40);$('#dpb').textContent=b+'%';$('#dpb').style.color=semC(b,20,40);
$('#dpc').innerHTML=Object.keys(c).filter(k=>c[k]>0).map(k=>dpLack(k,c[k],p)).join(' · ')||'sin coste'}
function dpOpen(id){const u=U(id),m=cxN(id);if(m<1)return;DPM={id,n:1};
qtyOpen({t:`Pagar tributo a ${u.name}`,i:`El puesto recuerda ${m} ${m>1?'saqueos':'saqueo'}. Cada saqueo que le pagues por olvidar baja el riesgo de contraataque; si sigues saqueando, vuelve a subir. El pago es definitivo.`,
rows:[{mn:1,mx:()=>cxN(DPM.id),get:()=>DPM.n,set:v=>{DPM.n=Math.max(1,Math.min(cxN(DPM.id),Math.floor(+v||1)))},fm:n=>n+(n>1?' saqueos olvidados':' saqueo olvidado')}],
post:`<div class=st style="margin-top:8px">Riesgo de contraataque ahora: <b id=dpa></b></div><div class=st>Con este tributo: <b id=dpb></b></div><div class=st style="margin-top:8px">Coste: <span id=dpc></span></div>`,gt:'Pagar tributo',go:'dpSend()',u:dpUpd});
clearInterval(DPT);DPT=setInterval(dpUpd,1000)}
function dpSend(){const id=DPM.id,n=DPM.n;if(!afford(R(P(SP)),dpCost(U(id),n))){toast('Te faltan recursos para este tributo');return}DPM=null;closeM();dpPay(id,n)}
function dpPay(id,n){const r=R(P(SP)),c=dpCost(U(id),n);if(n<1||n>cxN(id)||!afford(r,c))return;const a=Math.round(100*cxPct(cxN(id)+1));
for(const k in c)r[k]-=c[k];S.tr['p'+id]=(S.tr['p'+id]||0)+n;S.rv['p'+id]=Date.now();
toast(`Tributo pagado a ${U(id).name}: ${n} ${n>1?'saqueos olvidados':'saqueo olvidado'}. Riesgo de contraataque ${a}% → ${Math.round(100*cxPct(cxN(id)+1))}%`);
const y=$('#app').scrollTop;change();$('#app').scrollTop=y}
function dpEx(id){const off=cxPct(cxN(id)+1)>0?'':'Sin riesgo de contraataque';return `<button class=go style="margin-top:8px;${off?'background:#26344f;color:var(--tx)':'background:#6fcf97'}" ${off?'disabled':''} onclick="dpOpen(${id})">${off?`Diplomacia · ${off}`:'Diplomacia'}</button>`+tbEx(id)}
const tbTx=g=>Object.keys(g).filter(k=>g[k]>0).map(k=>fmt(g[k])+' '+RN[k].toLowerCase()).join(', ');
function tbWhy(id){return rdN(tbFl())<1?'Sin naves de saqueo en casa':tbW(id)>0?'Disponible en '+fmtT(Math.ceil(tbW(id)/1000)):''}
function tbEx(id){const w=tbWhy(id);return `<button class=go style="margin-top:8px;${w?'background:#26344f;color:var(--tx)':'background:#e8a86a'}" onclick="tbOpen(${id})">${w?`Exigir tributo · ${w}`:'Exigir tributo'}</button>`}
function tbOpen(id){const w=tbWhy(id);if(w){toast(w);return}const u=U(id),pc=Math.round(100*tbPct(id)),[a,b]=tbRk(id).map(x=>Math.round(100*x));
cfOpen({t:`Exigir tributo a ${u.name}`,i:`Tu flota de saqueo en casa presiona al puesto. Éxito <b style="color:${semC(pc,70,40)}">${pc}%</b>. Si sale bien recibes <b>${tbTx(tbG(u))}</b> en la colonia seleccionada (sin pasar de su almacén); si falla, no ganas nada. No se gasta ni se pierde ninguna nave. Cada dos tributos cobrados cuentan como un saqueo para el contraataque: riesgo <b>${a===b?a+'%, sin cambio con este':a+'% → '+b+'%'}</b>. No podrás volver a exigírselo hasta dentro de <b>${fmtT(TBK[1]/1000)}</b>.`,g:'Exigir tributo',f:()=>tbDo(id)})}
function tbDo(id){if(tbWhy(id))return;const u=U(id),p=P(SP),r=R(p),g=tbG(u),ok=Math.random()<tbPct(id),a=Math.round(100*tbRk(id)[0]);
S.tb['p'+id]={t:Date.now(),n:tbN(id)+(ok?1:0)};if(ok)S.rv['p'+id]=Date.now();
if(ok){for(const k in g)r[k]=Math.max(r[k],Math.min(capN(p,k),r[k]+g[k]));toast(`${u.name} paga tributo: ${tbTx(g)}. Riesgo de contraataque ${a}% → ${Math.round(100*cxPct(cxN(id)+1))}%`)}
else toast(`${u.name} rechaza tu exigencia de tributo. Podrás intentarlo de nuevo en ${fmtT(TBK[1]/1000)}`);
const y=$('#app').scrollTop;change();$('#app').scrollTop=y}
