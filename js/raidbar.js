/* raidbar.js — Fichas de puesto rival de Saqueos por casillas cuadradas (`rbCard`, lo pinta `raidView`): altura fija, solo iconos (explorar/saquear, diplomacia, tributo, cancelar misión) y una línea de estado con cuenta atrás; tocar una casilla verde abre la modal de siempre, una gris dice el motivo con `toast`.
 * Lee: S.ru, S.rk, S.mis, S.fleet, S.tech (vía need, rdN, cxPct, cxN, rdDef, rdGr, wrP, tbW, tbWhy, rcOff). Escribe: nada; las acciones las hacen `openRaid`, `exOpen`, `dpOpen`, `tbOpen`, `rcOpen`. Sin estado propio.
 * NO debe: mutar S, tocar colas, guardado ni fórmulas. `dpEx`, `tbEx` y `rcEx` siguen existiendo (los usan `mpPanel` y Misiones en curso). */
const RBS={ok:'background:#0f2a1f;color:#6fcf97;border:2px solid #6fcf97;box-shadow:0 0 6px #6fcf9788',off:'background:#1a2336;color:#7d8fb5;border:1px solid #2c3a58',run:'background:#f2c94c;color:#0b1220;border:2px solid #f2c94c',red:'background:#2a1418;color:#ff8a8a;border:2px solid #ff8a8a'};
const rbM=id=>S.mis.find(m=>m.to===id);
/* Estado de la casilla k del puesto id: [ok|off|run|red, motivo]; k: r = explorar o saquear, d = diplomacia, t = tributo, c = cancelar misión */
function rbAct(id,k){const u=U(id),kn=S.rk.includes(id),bm=rbM(id);
if(k==='r'){if(bm)return['run','Misión en curso'];const o=S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<need(u)?`Fuera de alcance: Propulsión ${need(u)}`:kn?(rdN(S.fleet)<1?'Necesitas corsarios':''):(S.fleet.e<1?'Necesitas un explorador':'');return o?['off',o]:['ok','']}
if(k==='d'){return cxPct(cxN(id)+1)>0?['ok','']:['off','Sin riesgo de contraataque']}
if(k==='t'){const w=tbWhy(id);return w?['off',w]:['ok','']}
return bm&&'xcr'.includes(bm.k)&&!rcOff(bm)?['red','']:['off',bm?'Ya está de vuelta':'No hay misión en curso']}
function rbSq(ic,s,k,id,lb){return`<div role=button aria-label="${lb}" onclick="rbTap('${k}',${id})" style="width:44px;height:44px;box-sizing:border-box;border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;${RBS[s]}">${gly(ic,22)}</div>`}
/* Casilla tocada: verde/roja → abre su modal; amarilla o gris → motivo */
function rbTap(k,id){const[s,w]=rbAct(id,k),bm=rbM(id);
if(s==='ok'){k==='r'?(S.rk.includes(id)?openRaid(id):exOpen(id)):k==='d'?dpOpen(id):tbOpen(id);return}
if(s==='red'&&bm){rcOpen(bm.to,bm.end);return}toast(w)}
/* Línea de estado de altura fija: misión en curso o enfriamiento del tributo (cuenta atrás con `data-end`, la repinta `tick`) */
function rbLn(id){const bm=rbM(id);if(bm)return`${{x:'Explorando',r:'Saqueando',b:'Volviendo'}[bm.k]||'En misión'} · <span data-end="${bm.end}"></span>`;const w=S.rk.includes(id)?tbW(id):0;return w>0?`Tributo disponible en <span data-end="${Date.now()+w}"></span>`:''}
function rbCard(u){const id=u.id,kn=S.rk.includes(id),bm=rbM(id),im=planet(id,60,!kn),gr=kn?rdGr(id):0,wp=kn?wrP(id):0,cp=Math.round(100*cxPct(cxN(id)+1)),
dt=(l,v)=>`<div style="flex:1;min-width:0"><div class=st>${l}</div><b style="font-size:14px;white-space:nowrap">${v}</b></div>`,sq=(k,ic,lb)=>rbSq(ic,rbAct(id,k)[0],k,id,lb);
return`<div class=card><div class=pl><span class=rbp style="display:flex">${bm&&'xr'.includes(bm.k)?prg(im,bm.end,mpDur(bm)):im}</span><div><b>${kn?u.name:'Puesto sin explorar'}</b><div class=st>Distancia ${u.dist}${ztTg(id)}</div></div></div>
<div style="display:flex;gap:8px;margin-top:8px">${dt('Defensa',kn?rdDef(u)+(gr?` <span style="color:${semC(gr,1,2)}">(+${gr})</span>`:''):'—')}${dt('Desgaste',kn?`<span style="color:${semC(wp,10,30)}">${wp}%</span>`:'—')}${dt('Contraataque',kn?`<span style="color:${semC(cp,20,40)}">${cp}%</span>`:'—')}</div>
<div style="display:flex;gap:8px;margin-top:10px">${kn?sq('r','raid','Saquear')+sq('d','dipl','Diplomacia')+sq('t','tribute','Exigir tributo'):sq('r','scout','Explorar')}${sq('c','recall','Cancelar misión')}</div>
<div class=st style="margin-top:6px;height:17px;overflow:hidden;white-space:nowrap">${rbLn(id)}</div></div>`}
