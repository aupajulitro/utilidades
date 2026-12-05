/* transfer.js — Traslado de flota entre colonias propias (v245): la casilla «Enviar flota» de las fichas de colonia (`cbCard`, en Lugares y en el mapa) abre un modal para elegir cuántas naves de cada modelo salen de la colonia seleccionada; tardan lo que marca `travT`, exigen la Propulsión de `need` y ocupan un hueco de misión; al llegar se quedan en la colonia destino. Se pueden cancelar (recall.js) y vuelven al origen.
 * Lee/Escribe: S.mis (misión `{k:'t',to,o,end,n,f}`), `p.fl` del origen (descuenta al salir) y del destino (suma en `xfDone`). Estado de sesión, no se guarda: XFM (modal abierto).
 * NO debe: tocar colas, Firebase ni fórmulas de rules (solo usa need y travT). Acoplamientos (solo en ejecución): qtyOpen, closeM, toast, change, fmtT; engine→xfDone; colbar→xfWhy, xfOpen; recall, ui-views, map→xfTx, xfTop; stats, map→xfN. */
let XFM=null;
const xfN=f=>Object.keys(SH).reduce((a,t)=>a+((f||{})[t]||0),0);
const xfNm=(t,n)=>n>1?(SH[t].pl||SH[t].n+'s').toLowerCase():SH[t].n.toLowerCase();
const xfTx=m=>Object.keys(SH).filter(t=>((m.f||{})[t]||0)>0).map(t=>`${m.f[t]} ${xfNm(t,m.f[t])}`).join(', ');
const xfTop=m=>Object.keys(SH).reduce((b,t)=>((m.f||{})[t]||0)>((m.f||{})[b]||0)?t:b,'e');
/* Motivo por el que no se puede enviar flota a la colonia `to` desde la seleccionada ('' si se puede) */
function xfWhy(to){const o=P(SP),d=P(to);if(!o||!d||to===SP)return'No disponible';const n=need(U(to),SP);return S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<n?`Fuera de alcance: Propulsión ${n}`:xfN(o.fl)<1?'No hay naves en esta colonia':''}
function xfUpd(){const e=$('#xft');if(!e||!XFM)return;const n=xfN(XFM.f);e.innerHTML=`Se envía${n>1?'n':''} <b>${n}</b> nave${n>1?'s':''}`}
function xfOpen(to){const w=xfWhy(to);if(w)return toast(w);const o=P(SP),ty=Object.keys(SH).filter(t=>(o.fl[t]||0)>0),f={};ty.forEach(t=>f[t]=o.fl[t]);XFM={to,o:SP,f};
qtyOpen({t:'Enviar flota a '+U(to).name,i:`Salen de ${U(SP).name} y se quedan en ${U(to).name} al llegar. Puedes cancelar el viaje y vuelven.`,
pre:`<div class=st style="margin:6px 0">Viaje de ida: <b>${fmtT(travT(to,SP))}</b> · <span id=xft></span></div>`,
rows:ty.map(t=>({mn:0,mt:1,mx:()=>o.fl[t],get:()=>f[t],set:v=>{f[t]=Math.max(0,Math.min(o.fl[t],v|0));if(xfN(f)<1)f[t]=1},h:`<b>${SH[t].n}</b>`})),
gt:'Enviar',go:'xfSend()',u:xfUpd})}
function xfSend(){const x=XFM;XFM=null;closeM();if(x)xfGo(x.to,x.o,x.f)}
/* Acción real: descuenta las naves del origen y lanza la misión; no pregunta */
function xfGo(to,o,f){const s=P(o),d=P(to),r={};if(!s||!d||to===o||S.tech.p<need(U(to),o)||S.mis.length>=1+S.tech.m)return;
Object.keys(SH).forEach(t=>{const c=Math.max(0,Math.min(s.fl[t]||0,f[t]|0));if(c)r[t]=c});const n=xfN(r);if(n<1)return;
for(const t in r)s.fl[t]-=r[t];const T=travT(to,o);S.mis.push({k:'t',to,end:Date.now()+T*1000,n,f:r,o});
toast(`Flota en camino a ${U(to).name} (${xfTx({f:r})}): llega en ${fmtT(T)}`);change()}
/* Llegada: las naves se quedan en la colonia destino (Hogar si ya no existiera) */
function xfDone(m){const d=P(m.to)||S.cs[0],f=d.fl;for(const t in m.f||{})f[t]=(f[t]||0)+m.f[t];toast(`Llega la flota a ${U(d.id).name}: ${xfTx(m)}`,d.id,'f')}
