/* staff.js — Gobernadores (v325, fase 2 de «Políticas y gobernadores»): cada colonia tiene un cupo de gobernadores según su Centro de mando (`gvCap` de rules.js) y el jugador asigna cada uno a una tarea (producción, obras o defensa); modal de asignar (se abre desde «Políticas y gobernadores», policy.js) y acciones.
 * Lee: P(id), p.gv = {a,t}, GV y LVP.gv (data.js), gvCap/gvM (rules.js). Escribe: solo p.gv de la colonia elegida (gvSet).
 * NO debe: definir fórmulas (viven en rules.js), tocar colas, engine, otras colonias, recursos ni localStorage. Sin estado de sesión. */
const gvA=p=>p.gv.a.slice(0,gvCap(p)),
gvW=p=>Math.max(0,p.gv.t+LVP.gv.cd*1000-Date.now()),
gvTx=k=>{const f=LVP.gv.f[k],g=Math.round(Math.abs(f-1)*100),s=f<1?'−':'+';return k==='b'?`tiempo de obras ${s}${g}%`:k==='d'?`defensa ${s}${g}%`:`producción ${s}${g}%`},
gvNo=w=>toast(`Podrás cambiar un gobernador en ${fmtT(Math.ceil(w/1000))}`);
function gvOpen(id){const p=P(id),c=gvCap(p);if(!c){toast(`Requiere Centro de mando ${LVP.gv.c[0]} (tienes ${p.b.z||0})`);return}
const a=gvA(p),w=gvW(p),e0=Date.now()+w,m=$('#md'),oc=$('#gvm'),sy=oc?oc.scrollTop:0;plKeep();m.style.display='flex';
const row=i=>{const cur=a[i],lk=w>0&&cur;return`<div class=st style="margin-top:12px"><b>Gobernador ${i+1}</b>${cur?'':' · vacante'}${lk?` · <span style="color:#ff8a8a" data-cd=${e0}>No cambiable · <span data-end=${e0}></span></span>`:''}</div>`+Object.keys(GV).map(k=>{const on=cur===k,us=!on&&a.includes(k),dis=us||(lk&&!on);return`<button class=go ${dis?'disabled':''} style="margin-top:6px;text-align:left;background:#1d2b49;color:var(--tx);border:1px solid ${on?'#e8a86a':'var(--ln)'}${dis?';opacity:.5':''}" onclick="gvAsk(${id},${i},'${k}')">${gly(GV[k].g,18)} <b>${GV[k].n}</b>${on?' · actual':us?' · en uso':''}<div class=st>${GV[k].d}</div><div class=st>${gvTx(k)}</div></button>`}).join('')+(cur?`<button class=go ${lk?'disabled':''} style="margin-top:6px;background:#26344f;color:var(--tx)${lk?';opacity:.5':''}" onclick="gvAsk(${id},${i},'')">Quitar gobernador</button>`:'')};
m.innerHTML=`<div class=card id=gvm data-pid=${id} style="width:100%;max-width:420px"><b>Gobernadores de ${U(p.id).name}</b><p class=st>Cupo: ${c} (lo marca el Centro de mando). Ocupar un puesto vacante es gratis; cambiar o quitar una asignación tiene un enfriamiento de ${fmtT(LVP.gv.cd)}.</p>${Array.from({length:c},(_,i)=>row(i)).join('')}<button class=go style="margin-top:12px;background:#26344f;color:var(--tx)" onclick="plHub()">Volver</button></div>`;const nc=document.querySelector('#md>.card');if(nc)nc.scrollTop=sy}
function gvAsk(id,i,k){const p=P(id),a=gvA(p),cur=a[i];if(cur===k||(k&&!GV[k]))return;
if(!cur){gvSet(id,i,k);return}
const w=gvW(p);if(w>0){gvNo(w);return}
cfOpen({t:k?`Cambiar a ${GV[k].n}`:'Quitar gobernador',i:`${k?`Pasarás de <b>${GV[cur].n}</b> a <b>${GV[k].n}</b> (${gvTx(k)})`:`Dejarás de tener a <b>${GV[cur].n}</b> (${gvTx(cur)})`}. <b>No podrás volver a cambiar un gobernador durante ${fmtT(LVP.gv.cd)}</b>; ocupar un puesto vacante sigue siendo gratis.`,g:k?'Cambiar':'Quitar',f:()=>gvSet(id,i,k),x:`gvOpen(${id})`})}
function gvSet(id,i,k){const p=P(id),a=gvA(p),cur=a[i];if(i>=gvCap(p)||cur===k||(k&&(!GV[k]||a.includes(k)))||(!cur&&!k))return;
const ch=!!cur;if(ch&&gvW(p)>0){gvNo(gvW(p));return}
const n=a.slice();if(cur){if(k)n[i]=k;else n.splice(i,1)}else n.push(k);
p.gv={a:n,t:ch?Date.now():p.gv.t};
toast(`${U(p.id).name}: ${k?`gobernador a ${GV[k].n.toLowerCase()}`:'gobernador retirado'}`);const y=$('#app').scrollTop;change();$('#app').scrollTop=y;gvOpen(id)}
