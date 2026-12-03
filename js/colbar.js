/* colbar.js — Fichas de planeta de Colonización por casillas cuadradas (`cbCard`, lo pinta `mapView`): altura fija, solo iconos (explorar o colonizar, ir a la colonia, cancelar misión) y una línea de estado con cuenta atrás; mismo lenguaje que raidbar.js. Casilla verde abre la modal de siempre, gris dice el motivo con `toast`.
 * Lee: S.u, S.known, S.cs, S.mis, S.fleet, S.tech (vía need, rcOff, mpDur). Escribe: nada; las acciones las hacen `exOpen`, `cvOpen`, `selPlanet`/`go`, `rcOpen`. Sin estado propio.
 * NO debe: mutar S, tocar colas, guardado ni fórmulas. Usa `RBS` y `rbM` de raidbar.js (que se carga antes). `mpPanel` (mapa) y `rcEx` siguen con sus botones. */
/* Estado de la casilla k del planeta id: [ok|off|run|red, motivo]; k: r = explorar o colonizar, g = ir a la colonia, c = cancelar misión */
function cbAct(id,k){const u=U(id),kn=S.known.includes(id),bm=rbM(id);
if(k==='g')return['ok',''];
if(k==='r'){if(bm)return['run','Misión en curso'];const n=need(u),slot=!kn||S.cs.length+S.mis.filter(m=>m.k==='c').length<1+S.tech.c,o=S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<n?`Fuera de alcance: Propulsión ${n}`:(kn?S.fleet.c:S.fleet.e)<1?`Necesitas un ${kn?'colonizador':'explorador'}`:!slot?'Sin capacidad: investiga Colonización':'';return o?['off',o]:['ok','']}
return bm&&'xcr'.includes(bm.k)&&!rcOff(bm)?['red','']:['off',bm?'Ya está de vuelta':'No hay misión en curso']}
function cbSq(ic,s,k,id,lb){return`<div role=button aria-label="${lb}" onclick="cbTap('${k}',${id})" style="width:44px;height:44px;box-sizing:border-box;border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;${RBS[s]}">${gly(ic,22)}</div>`}
/* Casilla tocada: verde/roja → su acción o modal; amarilla o gris → motivo */
function cbTap(k,id){const[s,w]=cbAct(id,k),bm=rbM(id);
if(k==='g'){selPlanet(id);go('b');return}
if(s==='ok'){S.known.includes(id)?cvOpen(id):exOpen(id);return}
if(s==='red'&&bm){rcOpen(bm.to,bm.end);return}toast(w)}
/* Línea de estado de altura fija: misión en curso o «Colonizado» (cuenta atrás con `data-end`, la repinta `tick`) */
function cbLn(id){if(P(id))return'Colonizado';const bm=rbM(id);return bm?`${{x:'Explorando',c:'Colonizando',b:'Volviendo'}[bm.k]||'En misión'} · <span data-end="${bm.end}"></span>`:''}
function cbCard(u){const id=u.id,own=!!P(id),kn=S.known.includes(id),bm=own?null:rbM(id),sh=kn||own,im=planet(id,60,!sh),
dt=i=>`<div style="flex:1;min-width:0"><div class=st>Máx. ${RN['mcg'[i]].toLowerCase()}</div><b class=${'mcg'[i]} style="font-size:14px;white-space:nowrap">${sh?u.rich[i]:'—'}</b></div>`,sq=(k,ic,lb)=>cbSq(ic,cbAct(id,k)[0],k,id,lb);
return`<div class=card><div class=pl><span class=rbp style="display:flex">${bm&&'xc'.includes(bm.k)?prg(im,bm.end,mpDur(bm)):im}</span><div><b>${sh?u.name:'Planeta sin explorar'}</b><div class=st>Distancia ${u.dist}${ztTg(id)}</div></div></div>
<div style="display:flex;gap:8px;margin-top:8px">${dt(0)}${dt(1)}${dt(2)}</div>
<div style="display:flex;gap:8px;margin-top:10px">${own?sq('g','city','Ir a la colonia'):sq('r',kn?'planet':'scout',kn?'Colonizar':'Explorar')+sq('c','recall','Cancelar misión')}</div>
<div class=st style="margin-top:6px;height:17px;overflow:hidden;white-space:nowrap">${cbLn(id)}</div></div>`}
