/* raids.js — Saqueos y misiones de corsarios: raid, modal de envío (MR, openRaid, mUpd, mAll, sendRaid) sobre el componente qtyOpen de ui-core, pctN.
 * Escribe: p.fl, S.mis (vía raid), S.rl (última flota enviada a cada puesto). Estado propio: MR (flota elegida por modelo).
 * NO debe: tocar colas de obras/investigación ni guardado.
 * Movido tal cual de juego-espacial.html original; ver ARCHITECTURE.md. */
function raid(to,f){const u=U(to),n=rdN(f);if((to>=2000&&to<3000&&!ivHas(to))||S.tech.p<need(u)||n<1||rdTy().some(t=>(f[t]||0)<0||(selFl()[t]||0)<(f[t]||0))||S.mis.length>=1+S.tech.m||S.mis.some(m=>m.to===to))return;
const fl={};rdTy().forEach(t=>{if(f[t]>0){fl[t]=f[t];selFl()[t]-=f[t]}});
S.mis.push({k:'r',to,n,f:fl,end:Date.now()+2*Math.ceil(u.dist*20/(1+LVP.pv*S.tech.p))*1000,o:SP});change()}
let MR=null;
const pctN=(f,u)=>Math.round(100*rdPct(f,u));
const mFix=t=>{if(rdN(MR.f)<1)MR.f[t]=1};
function mUpd(){const u=U(MR.id),pc=pctN(MR.f,u);$('#mp').textContent=pc+'%';$('#mp').style.color=semC(pc,70,40);if(u.iv)return;const r=rdLoot(MR.f,u);$('#mxm').textContent=fmt(r.t);$('#mxc').textContent=fmt(r.cap);$('#mxr').textContent=`${fmt(r.real.m)} metal · ${fmt(r.real.c)} cristal · ${fmt(r.real.g)} gas${r.cap<r.t?' (limitado por la carga)':''}`}
function openRaid(id){const u=U(id),h={};rdTy().forEach(t=>{if(selFl()[t]>0)h[t]=selFl()[t]});const ts=Object.keys(h);if(!ts.length)return;const rl=S.rl['p'+id]||{},lf={};ts.forEach(t=>lf[t]=Math.min(h[t],+rl[t]||0));const rm=rdN(lf)>0;MR={id,f:rm?lf:{...h}};
qtyOpen({t:`${u.iv?'Atacar':'Saquear'} ${u.name}`,i:u.iv?`Envía varias naves para aumentar la probabilidad de destruir el punto de incursión; si fallas, pierdes naves. Ida y vuelta ${fmtT(2*Math.ceil(u.dist*20/(1+LVP.pv*S.tech.p)))}.`:`Envía varias naves para aumentar la probabilidad de éxito. Ida y vuelta ${fmtT(2*Math.ceil(u.dist*20/(1+LVP.pv*S.tech.p)))}.`,
pre:u.iv?`<div class=st style="margin-bottom:8px">Probabilidad de éxito: <b id=mp></b></div>`:`<div class=st style="margin-bottom:8px">Probabilidad de éxito: <b id=mp></b><br>Robo máximo del planeta: <b id=mxm></b><br>Capacidad de carga: <b id=mxc></b><br>Robo real: <b id=mxr></b></div>`,
rows:ts.map(t=>({h:`<div class=st>${SH[t].pl||SH[t].n+'s'} · poder ${SH[t].pw} · carga ${SH[t].cg}</div>`,mt:1,mn:ts.length>1?0:1,mx:()=>selFl()[t],get:()=>MR.f[t],set:v=>{MR.f[t]=Math.max(0,Math.min(selFl()[t],Math.floor(+v||0)));mFix(t)}})),
post:`<button class=go style="margin-top:8px;background:#26344f;color:var(--tx)" onclick="mAll()">Todos los disponibles</button>`,gt:'Enviar',go:'sendRaid()',u:mUpd})}
function mAll(){if(!MR)return;rdTy().forEach(t=>{if(selFl()[t]>0)MR.f[t]=selFl()[t]});qtyUpd()}
function closeM(){$('#md').style.display='none';MR=null}
function sendRaid(){const f={...MR.f},id=MR.id,rl={};rdTy().forEach(t=>{if(f[t]>0)rl[t]=f[t]});S.rl['p'+id]=rl;closeM();raid(id,f)}
