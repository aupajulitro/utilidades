/* shipq.js — Astillero por casillas: una fila por modelo de nave (`sqBar`) con una casilla por unidad (o por lote) en obra o en cola, una casilla de lote «×N» y un «+» a la derecha; tocar una casilla amarilla o en cola pide confirmar (`cfOpen`) y cancela; tocar el «+» encola (o dice por qué no). Producción en serie (v258): con la tecnología `j`, la casilla «×N» rota entre los lotes desbloqueados (`sqBn`) y el «+» encola un lote de N naves en un solo hueco.
 * Lee: P(SP), p.sq, p.sqq (con `n` opcional = naves del lote), SH, S.tech (vía `slots`, `lv`, `shUn`, `sbN`), R, afford. Escribe: nada directo; encola con `ship(t,n)` y cancela con `cancelS()` / `cancelSQ(i)` (actions.js). Estado propio solo de sesión: `SQB` (lote elegido por modelo), nunca en S.
 * NO debe: mutar S, tocar colas por su cuenta, guardado ni fórmulas. La cola de naves es una sola por astillero, compartida por todos los modelos: `cancelSQ` usa el índice global de `p.sqq`. */
let SQB={};
/* Lote elegido para el modelo t (1 si no hay tecnología o el elegido ya no está disponible) */
const sqN=t=>{const n=SQB[t];return n&&sbN().includes(n)?n:1};
/* Por qué no se puede encolar la nave t ('' si se puede; sin los recursos): mismas condiciones y orden que `ship` */
function sqWhy(p,t){const d=SH[t];if(p.oc)return'Colonia ocupada';if(!shUn(t))return shUnT(t);if(sUsed(p)>=slots())return`Cola llena (${sUsed(p)}/${slots()})`;if(lv(p,'s')<d.s)return`Requiere astillero nivel ${d.s}`;return''}
/* v312: ¿se cumple todo y solo falta hueco en la cola? (el «+» sale en verde con borde discontinuo; mismas condiciones y orden que `sqWhy`) */
function sqQf(p,t){return !p.oc&&shUn(t)&&lv(p,'s')>=SH[t].s&&sUsed(p)>=slots()}
/* Requisitos que faltan para construir la nave t (v299), en amarillo como en Colonia y Laboratorio: el modelo bloqueado (`shUnT`, ya lleva su «(tienes N)») y el astillero con «(tienes N)»; si no falta ninguno, etiqueta verde. Hueco de altura fija (`lvSl`); la cola llena no sale aquí: la dice el motivo del «+» */
function sqReq(p,t){const d=SH[t],c=[];if(!shUn(t))c.push(lvCp(shUnT(t)));if(lv(p,'s')<d.s)c.push(lvCp(`Astillero ${d.s}`,lv(p,'s'),['b','s']));
return lvSl(`<div class=st>Construirla exige:</div>${c.length?c.join(''):'<span style="display:inline-block;margin:2px 4px 2px 0;padding:2px 8px;border:1px solid #6fcf97;border-radius:10px;font-size:12px;color:#6fcf97">✓ Cumple todos los requisitos</span>'}`,1)}
/* Casilla «×N»: pasa al siguiente lote desbloqueado (solo repinta; no se guarda) */
function sqBn(t){const l=sbN(),i=l.indexOf(sqN(t));SQB[t]=l[(i+1)%l.length];render()}
/* Fila de casillas (amarilla llena = en obra, borde amarillo = en cola, «×N» = lote elegido, «+» verde = se puede encolar, gris = no) y línea de tiempo de altura fija (HTML para el parámetro `extra` de `card`; v299: termina con `sqReq`, los requisitos que faltan) */
function sqBar(p,t){const cur=p.sq&&p.sq.t===t,w=sqWhy(p,t),ic=gly('ship',16),n=sqN(t),
bs='min-width:30px;height:30px;padding:0 3px;box-sizing:border-box;border-radius:6px;display:flex;align-items:center;justify-content:center;font:700 18px system-ui,sans-serif;cursor:pointer;',
fs=x=>`font:700 ${String(x).length>3?10:12}px system-ui,sans-serif;`,cl=x=>x>1?`×${x}`:ic,cf=x=>x>1?fs(x):'';let s='';const gs=bs+'background:#0f2a1f;color:#6fcf97;border:2px solid #6fcf97;box-shadow:0 0 6px #6fcf9788',ns=bs+'background:#1a2336;color:#7d8fb5;border:1px solid #2c3a58',ds=bs+'background:#0f2a1f;color:#6fcf97;border:2px dashed #6fcf97',cu=(SH[t].cu||0)*n;
if(cur)s+=`<div onclick="sqTap('${t}',-1)" style="${bs}${cf(p.sq.n||1)}background:#f2c94c;color:#0b1220;border:2px solid #f2c94c">${cl(p.sq.n||1)}</div>`;
(p.sqq||[]).forEach((it,i)=>{if(it.t===t)s+=`<div onclick="sqTap('${t}',${i})" style="${bs}${cf(it.n||1)}background:#2a2410;color:#f2c94c;border:2px solid #f2c94c">${cl(it.n||1)}</div>`});
if(sbN().length>1)s+=`<div onclick="sqBn('${t}')" style="${bs}${fs(n)}background:#1d2b49;color:#8fa3c8;border:1px solid #2c3a58">×${n}</div>`;
s+=w?`<div onclick="sqAdd('${t}')" style="${sqQf(p,t)?ds:ns}">+</div>`:`<div onclick="sqAdd('${t}')"${rcSt(p,n>1?sbC(SH[t].b,n):SH[t].b,gs,ns,cu)}>+</div>`;
return`<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:4px">${s}</div><div class=st style="margin-top:6px;height:17px;overflow:hidden;white-space:nowrap">${cur?`Construyendo · <span data-end="${p.sq.end}"></span>`:''}</div>${sqReq(p,t)}`}
/* «+»: motivo si no se puede, aviso si faltan recursos, o `ship(t,n)` (empieza o encola el lote elegido) */
function sqAdd(t){const p=P(SP),w=sqWhy(p,t),n=sqN(t);if(w){toast(w);return}
const cu=(SH[t].cu||0)*n;if(cu&&!cuM()&&(S.cu||0)<cu){toast(cu>cuCap()?`${n>1?`El lote ×${n}`:'La nave'} pide ${fmt(cu)} de cultura y tu tope es ${fmt(Math.floor(cuCap()))}`:`Cultura insuficiente (llevas ${fmt(Math.floor(S.cu||0))}/${fmt(cu)})`);return}
const c=n>1?sbC(SH[t].b,n):SH[t].b;if(!afford(R(p),cu&&cuM()?cuPlus(c,cu):c)){toast(`Faltan recursos para ${n>1?`el lote ×${n} de `:''}${SH[t].n.toLowerCase()} (mira el coste en rojo)`);return}ship(t,n)}
/* Casilla tocada: i = -1 la que se construye, i ≥ 0 el índice en `p.sqq`; si ya no es de ese modelo (la cola avanzó), no hace nada */
function sqTap(t,i){const p=P(SP);if(i<0?!(p.sq&&p.sq.t===t):!((p.sqq||[])[i]&&p.sqq[i].t===t))return;sqAsk(t,i)}
function sqAsk(t,i){const p=P(SP),cu=i<0,it=cu?p.sq:(p.sqq||[])[i],n=it&&it.n||1;
cfOpen({t:cu?`Detener la construcción: ${SH[t].n}${n>1?` ×${n}`:''}`:`Quitar de la cola: ${SH[t].n}${n>1?` ×${n}`:''}`,i:`Recuperas <b>todos los materiales</b> de ${n>1?`este lote de ${n} naves`:'esta nave'}${it&&it.cu?cuM()?' (también lo pagado en lugar de cultura)':` y la <b>cultura</b> (${fmt(it.cu)}, sin pasar del tope)`:''}.${cu&&(p.sqq||[]).length?' La siguiente de la cola empieza al momento.':''}`,g:cu?'Detener construcción':'Quitar de la cola',c:'#ff8a8a',f:()=>sqCancel(t,i)})}
/* Acción real, sin preguntar: `cancelS` (en obra) o `cancelSQ` (en cola) */
function sqCancel(t,i){const p=P(SP);if(i<0){if(p.sq&&p.sq.t===t)cancelS();return}const it=(p.sqq||[])[i];if(it&&it.t===t)cancelSQ(i)}
