/* transfer.js — Traslado de flota entre colonias propias (v245) con carga e ida y vuelta (v246): la casilla «Enviar flota» de las fichas de colonia (`cbCard`, en Lugares y en el mapa) abre un modal para elegir cuántas naves de cada modelo salen de la colonia seleccionada, qué recursos llevan (hasta la capacidad de carga de esas naves, `xfCg` de rules) y si es ida y vuelta; tardan lo que marca `travT`, exigen la Propulsión de `need` y ocupan un hueco de misión; al llegar entregan la carga y se quedan en la colonia destino o, con «ida y vuelta», vuelven solas al origen. Se pueden cancelar la ida (recall.js) y vuelven al origen con la carga.
 * Lee/Escribe: S.mis (misión `{k:'t',to,o,end,n,f,res?,rr?}`), `p.fl` del origen (descuenta al salir) y del destino (suma en `xfDone`), recursos de origen (descuenta `res` al salir) y destino (suma en `xfDone`). Estado de sesión, no se guarda: XFM (modal abierto).
 * NO debe: tocar colas, Firebase ni fórmulas de rules (solo usa need, travT y xfCg). Acoplamientos (solo en ejecución): qtyOpen, closeM, toast, change, fmt, fmtT, R, capN; engine→xfDone y SVB (la vuelta); colbar→xfWhy, xfOpen; recall, ui-views, map→xfTx, xfTop; stats, map→xfN. */
let XFM=null;
const xfN=f=>Object.keys(SH).reduce((a,t)=>a+((f||{})[t]||0),0);
const xfNm=(t,n)=>n>1?(SH[t].pl||SH[t].n+'s').toLowerCase():SH[t].n.toLowerCase();
const xfTx=m=>Object.keys(SH).filter(t=>((m.f||{})[t]||0)>0).map(t=>`${m.f[t]} ${xfNm(t,m.f[t])}`).join(', ');
const xfTop=m=>Object.keys(SH).reduce((b,t)=>((m.f||{})[t]||0)>((m.f||{})[b]||0)?t:b,'e');
const xfRt=r=>['m','c','g'].filter(k=>(r||{})[k]>0).map(k=>`${fmt(r[k])} de ${RN[k].toLowerCase()}`).join(', ');
const xfNet=(o,d)=>!!(o&&d&&o.nj&&d.nj);
/* Motivo por el que no se puede enviar flota a la colonia `to` desde la seleccionada ('' si se puede) */
function xfWhy(to){const o=P(SP),d=P(to);if(!o||!d||to===SP)return'No disponible';const n=need(U(to),SP);return S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<n?`Fuera de alcance: Propulsión ${n}`:xfN(o.fl)<1?'No hay naves en esta colonia':''}
/* Máximo de un recurso en el modal: lo que hay en el origen, lo que queda de capacidad (descontados los otros recursos) y el hueco libre del almacén del destino */
function xfLim(k){const x=XFM,o=P(x.o),d=P(x.to);if(!o||!d||xfNet(o,d))return 0;const ot=['m','c','g'].reduce((a,j)=>a+(j===k?0:x.r[j]),0);return Math.max(0,Math.min(Math.floor(R(o)[k]),xfCg(x.f)-ot,capN(d,k)-Math.floor(R(d)[k])))}
/* Recorta la carga elegida a lo que cabe (al cambiar las naves) */
function xfFix(){['g','c','m'].forEach(k=>{XFM.r[k]=Math.min(XFM.r[k],xfLim(k))})}
function xfUpd(){const e=$('#xft');if(!e||!XFM)return;const n=xfN(XFM.f),o=P(XFM.o),d=P(XFM.to),u=['m','c','g'].reduce((a,k)=>a+XFM.r[k],0);
e.innerHTML=`Se envía${n>1?'n':''} <b>${n}</b> nave${n>1?'s':''}`;$('#xfv').innerHTML=XFM.rr?` · vuelta <b>${fmtT(travT(XFM.to,XFM.o))}</b>`:'';
$('#xfc').innerHTML=xfNet(o,d)?'Origen y destino comparten red: no se envía carga.':`Carga <b>${fmt(u)} / ${fmt(xfCg(XFM.f))}</b>`}
function xfRr(v){if(XFM){XFM.rr=v?1:0;xfUpd()}}
function xfOpen(to){const w=xfWhy(to);if(w)return toast(w);const o=P(SP),d=P(to),ty=Object.keys(SH).filter(t=>(o.fl[t]||0)>0),f={},rs=!xfNet(o,d);ty.forEach(t=>f[t]=o.fl[t]);XFM={to,o:SP,f,r:{m:0,c:0,g:0},rr:0};
qtyOpen({t:'Enviar flota a '+U(to).name,i:`Salen de ${U(SP).name} hacia ${U(to).name}. Sin «ida y vuelta», las naves se quedan allí. Puedes cancelar la ida y vuelven con su carga.`,
pre:`<div class=st style="margin:6px 0">Viaje de ida: <b>${fmtT(travT(to,SP))}</b><span id=xfv></span> · <span id=xft></span></div><div class=st id=xfc style="margin-bottom:6px"></div>`,
rows:[...ty.map(t=>({mn:0,mt:1,mx:()=>o.fl[t],get:()=>f[t],set:v=>{f[t]=Math.max(0,Math.min(o.fl[t],v|0));if(xfN(f)<1)f[t]=1;xfFix()},h:`<b>${SH[t].n}</b>`})),
...(rs?['m','c','g'].map(k=>({h:`<div class=st style="margin-top:8px">${RN[k]} · disponibles ${fmt(Math.floor(R(o)[k]))}</div>`,mn:0,st:10,mx:()=>xfLim(k),get:()=>XFM.r[k],set:v=>{XFM.r[k]=Math.max(0,Math.min(xfLim(k),Math.floor(+v||0)))}})):[])],
post:`<label style="display:flex;align-items:center;gap:8px;margin-top:10px;cursor:pointer"><input type=checkbox id=xfr onchange="xfRr(this.checked)" style="width:20px;height:20px;flex:none;margin:0;padding:0"><span>Ida y vuelta: dejan la carga y regresan</span></label>`,
gm:10,gt:'Enviar',go:'xfSend()',u:xfUpd})}
function xfSend(){const x=XFM;XFM=null;closeM();if(x)xfGo(x.to,x.o,x.f,x.r,x.rr)}
/* Acción real: descuenta las naves y la carga del origen y lanza la misión; no pregunta */
function xfGo(to,o,f,res,rr){const s=P(o),d=P(to),r={};if(!s||!d||to===o||S.tech.p<need(U(to),o)||S.mis.length>=1+S.tech.m)return;
Object.keys(SH).forEach(t=>{const c=Math.max(0,Math.min(s.fl[t]||0,f[t]|0));if(c)r[t]=c});const n=xfN(r);if(n<1)return;
const g={};let cp=xfCg(r),h=0;if(!xfNet(s,d))['m','c','g'].forEach(k=>{const v=Math.max(0,Math.min(Math.floor(+(res||{})[k]||0),Math.floor(R(s)[k]),cp,capN(d,k)-Math.floor(R(d)[k])));if(v>0){g[k]=v;cp-=v;h+=v}});
for(const t in r)s.fl[t]-=r[t];for(const k in g)R(s)[k]-=g[k];
const T=travT(to,o),m={k:'t',to,end:Date.now()+T*1000,n,f:r,o};if(h)m.res=g;if(rr)m.rr=1;S.mis.push(m);
toast(`Flota en camino a ${U(to).name} (${xfTx({f:r})}${h?' con '+xfRt(g):''}${rr?', ida y vuelta':''}): llega en ${fmtT(T)}`);change()}
/* Llegada: entrega la carga hasta el hueco del almacén. Sin `rr`, las naves se quedan en la colonia destino (Hogar si ya no existiera) y lo que no cabe se pierde; con `rr`, vuelven solas al origen (misión `b`/`w:'t'` en `SVB`, que `advance` añade tras el `filter`) con el sobrante */
function xfDone(m){const d=P(m.to)||S.cs[0],g={},sb={};let tx=`Llega la flota a ${U(d.id).name}: ${xfTx(m)}`;
for(const k of['m','c','g']){const v=(m.res||{})[k]||0;if(v<=0)continue;const e=Math.max(0,Math.min(v,capN(d,k)-Math.floor(R(d)[k])));if(e>0){g[k]=e;R(d)[k]+=e}if(v>e)sb[k]=v-e}
if(m.res)tx+=`. Entrega ${xfRt(g)||'nada (almacén lleno)'}`;
if(m.rr){const r={k:'b',w:'t',to:m.to,o:m.o,n:m.n,f:m.f,st:m.end,end:m.end+travT(m.to,mOr(m).id)*1000};if(Object.keys(sb).length)r.res=sb;SVB.push(r);tx+=`. Las naves vuelven a ${U(mOr(m).id).name} en ${fmtT(travT(m.to,mOr(m).id))}${r.res?' con '+xfRt(sb)+' que no cabían':''}`}
else{const f=d.fl;for(const t in m.f||{})f[t]=(f[t]||0)+m.f[t];if(Object.keys(sb).length)tx+=`; se pierde lo que no cabía: ${xfRt(sb)}`}
toast(tx,d.id,'f')}
