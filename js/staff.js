/* staff.js — Gobernadores (v325, fase 2 de «Políticas y gobernadores»): cada colonia tiene un cupo de gobernadores según su Centro de mando (`gvCap` de rules.js) y el jugador asigna cada uno a una tarea (producción, obras o defensa); tarjeta «Gobernadores» de Colonia (toda ella tocable, altura fija), modal de asignar y acciones.
 * Lee: P(SP), p.gv = {a,t}, GV y LVP.gv (data.js), gvCap/gvM (rules.js). Escribe: solo p.gv de la colonia seleccionada (gvSet).
 * NO debe: definir fórmulas (viven en rules.js), tocar colas, engine, otras colonias, recursos ni localStorage. Sin estado de sesión. */
const gvA=p=>p.gv.a.slice(0,gvCap(p)),
gvW=p=>Math.max(0,p.gv.t+LVP.gv.cd*1000-Date.now()),
gvTx=k=>{const f=LVP.gv.f[k],g=Math.round(Math.abs(f-1)*100),s=f<1?'−':'+';return k==='b'?`tiempo de obras ${s}${g}%`:k==='d'?`defensa ${s}${g}%`:`producción ${s}${g}%`},
gvNo=w=>toast(`Podrás cambiar un gobernador en ${fmtT(Math.ceil(w/1000))}`);
function gvBar(p){const c=gvCap(p),a=gvA(p),ln=x=>`<div class=st style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${x}</div>`;
return`<div class=card role=button style="cursor:pointer" onclick="gvOpen()"><div class=row><div class=pl style="min-width:0;flex:1"><span style="display:flex;flex:none;color:${a.length?'#e8a86a':'#8fa3c8'}">${gly('city',22)}</span><div style="min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${c?`Gobernadores: ${a.length}/${c}`:'Gobernadores: sin cupo'}</b>${c?ln(a.length?`<b>Tareas:</b> ${a.map(k=>GV[k].n).join(', ')}`:'Toca para asignar.')+ln(a.length?`<b>Efecto:</b> ${a.map(gvTx).join(', ')}`:'&nbsp;'):ln(`Requiere Centro de mando ${LVP.gv.c[0]} (tienes ${p.b.z||0})`)+ln('&nbsp;')}</div></div><span class=st style="flex:none">▾</span></div></div>`}
function gvOpen(){const p=P(SP),c=gvCap(p);if(!c){toast(`Requiere Centro de mando ${LVP.gv.c[0]} (tienes ${p.b.z||0})`);return}
const a=gvA(p),w=gvW(p),m=$('#md');m.style.display='flex';
const row=i=>{const cur=a[i];return`<div class=st style="margin-top:12px"><b>Gobernador ${i+1}</b>${cur?'':' · vacante'}</div>`+Object.keys(GV).map(k=>{const on=cur===k,us=!on&&a.includes(k);return`<button class=go ${us?'disabled':''} style="margin-top:6px;text-align:left;background:#1d2b49;color:var(--tx);border:1px solid ${on?'#e8a86a':'var(--ln)'}${us?';opacity:.5':''}" onclick="gvAsk(${i},'${k}')">${gly(GV[k].g,18)} <b>${GV[k].n}</b>${on?' · actual':us?' · en uso':''}<div class=st>${GV[k].d}</div><div class=st>${gvTx(k)}</div></button>`}).join('')+(cur?`<button class=go style="margin-top:6px;background:#26344f;color:var(--tx)" onclick="gvAsk(${i},'')">Quitar gobernador</button>`:'')};
m.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>Gobernadores de ${U(p.id).name}</b><p class=st>Cupo: ${c} (lo marca el Centro de mando). Ocupar un puesto vacante es gratis; cambiar o quitar una asignación tiene un enfriamiento de ${fmtT(LVP.gv.cd)}.${w>0?` Podrás cambiar en ${fmtT(Math.ceil(w/1000))}.`:''}</p>${Array.from({length:c},(_,i)=>row(i)).join('')}<button class=go style="margin-top:12px;background:#26344f;color:var(--tx)" onclick="closeM()">Cerrar</button></div>`}
function gvAsk(i,k){const p=P(SP),a=gvA(p),cur=a[i];if(cur===k||(k&&!GV[k]))return;
if(!cur){gvSet(i,k);return}
const w=gvW(p);if(w>0){gvNo(w);return}
cfOpen({t:k?`Cambiar a ${GV[k].n}`:'Quitar gobernador',i:`${k?`Pasarás de <b>${GV[cur].n}</b> a <b>${GV[k].n}</b> (${gvTx(k)})`:`Dejarás de tener a <b>${GV[cur].n}</b> (${gvTx(cur)})`}. <b>No podrás volver a cambiar un gobernador durante ${fmtT(LVP.gv.cd)}</b>; ocupar un puesto vacante sigue siendo gratis.`,g:k?'Cambiar':'Quitar',f:()=>gvSet(i,k),x:'gvOpen()'})}
function gvSet(i,k){const p=P(SP),a=gvA(p),cur=a[i];if(i>=gvCap(p)||cur===k||(k&&(!GV[k]||a.includes(k)))||(!cur&&!k))return;
const ch=!!cur;if(ch&&gvW(p)>0){gvNo(gvW(p));return}
const n=a.slice();if(cur){if(k)n[i]=k;else n.splice(i,1)}else n.push(k);
p.gv={a:n,t:ch?Date.now():p.gv.t};closeM();
toast(`${U(p.id).name}: ${k?`gobernador a ${GV[k].n.toLowerCase()}`:'gobernador retirado'}`);const y=$('#app').scrollTop;change();$('#app').scrollTop=y}
