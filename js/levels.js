/* levels.js — Casillas de nivel en las tarjetas de edificios de Colonia (lvBar) y de investigaciones de Laboratorio (rsBar, y `rsWhy` para el árbol): una casilla por nivel; verde lleno = hecho; amarillo lleno = en obra; borde amarillo = en cola; borde verde = se puede subir (tocarla llama a `build`); gris = no se puede (tocar la siguiente dice por qué). Tocar una casilla amarilla pide confirmación (`cfOpen`) y cancela como los botones de cancelar de las colas. Debajo, en un hueco de altura fija (v179; en el panel del árbol, sin hueco), solo los requisitos de edificios y tecnologías que NO se cumplen o, si no falta ninguno, una etiqueta verde «✓ Cumple todos los requisitos»; en amarillo con «(tienes N)» (la cola llena ya no sale aquí: la dice el motivo de la casilla, y así no cambia el alto de todas las fichas a la vez). Con el edificio dañado (v205) las casillas salen todas grises y sin onclick, la línea de estado dice «Reparándose · tiempo» o «En cola de reparación» y el hueco lleva la causa del daño (`dmTx`).
 * Lee: P(SP), p.b, p.q, p.bq, p.dm, dmTx, B, T, S.tech, RQ, vb, maxL, used, slots, cost, afford, R. Escribe: nada directo; construye con `build(k)` y cancela con `cancelB()` / `cancelQ(i)`; investiga con `research(k)` y cancela con `cancelR()` / `cancelRQ(i)` (actions.js) tras confirmar.
 * NO debe: mutar S, tocar colas por su cuenta, guardado ni fórmulas. Sin estado propio.
 */
/* v306: atributos de una casilla o botón «verde» que depende de los materiales: coste en `data-rc` (y cultura en `data-rcu`), estilo verde en `data-rg` y gris en `data-rn`; sale verde solo si se paga con `R(p)` (y hay cultura) y `tick` (render.js) lo cambia cada segundo sin repintar la vista */
function rcSt(p,c,g,n,cu){if(cu&&cuM()){c=cuPlus(c,cu);cu=0}const ok=afford(R(p),c)&&(!cu||(S.cu||0)>=cu);return` data-rc='${JSON.stringify(c)}'${cu?` data-rcu=${cu}`:''} data-rg='${g}' data-rn='${n}' style="${ok?g:n}"`}
/* Por qué no se puede subir el siguiente nivel de k ('' si se puede): mismas condiciones que `build`, menos los recursos */
function lvWhy(p,k){const b=vb(p),L=b[k];if(L>=maxL(p,k))return'Nivel máximo';if(p.oc)return'Colonia ocupada';const q=RQ(p,k,L+1,b);if(q.length)return'Requiere '+q.join(', ');if(used(p)>=slots())return`Cola llena (${used(p)}/${slots()})`;return''}
/* v312: ¿se cumple todo (nivel, requisitos) y solo falta hueco en la cola? (las casillas lo pintan en verde con borde discontinuo; mismas condiciones y orden que `lvWhy`) */
function lvQf(p,k){const b=vb(p),L=b[k];return !p.oc&&L<maxL(p,k)&&!RQ(p,k,L+1,b).length&&used(p)>=slots()}
/* v310: `g` = [tipo,clave] opcional (`b` edificio, `t` tecnología): el aviso se puede tocar y `goReq` (ui-core.js) lleva a su tarjeta */
const lvCp=(t,h,g)=>`<span${g?` onclick="goReq('${g[0]}','${g[1]}')"`:''} style="display:inline-block;margin:2px 4px 2px 0;padding:2px 8px;border:1px solid #f2c94c;border-radius:10px;font-size:12px;color:#f2c94c${g?';cursor:pointer':''}">✗ ${t}${h==null?'':` (tienes ${h})`}</span>`;
/* Hueco del bloque «Nivel N exige:» (v179): con `rs` se reserva siempre una altura fija (título + una línea de chips) para que la ficha no crezca al cambiar los requisitos; sin `rs`, solo se pinta si hay algo. `LVMX` = etiqueta verde «✓ Nivel máximo alcanzado» de la altura de las dos filas del hueco (44 px) en nivel máximo; `LVOK(n)` = mismo título y una etiqueta verde con ✓ (como `lvCp`, pero en verde) cuando no falta nada */
const lvSl=(h,rs)=>rs?`<div style="margin-top:8px;min-height:44px">${h}</div>`:h?`<div style="margin-top:8px">${h}</div>`:'';
const LVMX='<span style="display:flex;align-items:center;width:fit-content;box-sizing:border-box;height:44px;padding:0 12px;border:1px solid #6fcf97;border-radius:10px;font-size:12px;color:#6fcf97">✓ Nivel máximo alcanzado</span>';
const LVOK=n=>`<div class=st>Nivel ${n} exige:</div><span style="display:inline-block;margin:2px 4px 2px 0;padding:2px 8px;border:1px solid #6fcf97;border-radius:10px;font-size:12px;color:#6fcf97">✓ Cumple todos los requisitos</span>`;
/* Requisitos que faltan para el siguiente nivel; `RQ` da «Almacén 5», y el «(tienes N)» se saca de los niveles (edificios, con lo encolado) o de las tecnologías */
function lvReq(p,k,rs){if(p.dm.includes(k))return lvSl(`<span style="display:inline-block;margin:2px 4px 2px 0;padding:2px 8px;border:1px solid #f2c94c;border-radius:10px;font-size:12px;color:#f2c94c">${gly('warn')} ${dmTx(p,k)}</span>`,rs);const b=vb(p),L=b[k];if(L>=maxL(p,k))return lvSl(rs?LVMX:'',rs);const q=RQ(p,k,L+1,b);if(!q.length)return lvSl(rs?LVOK(L+1):'',rs);
return lvSl(`<div class=st>Nivel ${L+1} exige:</div>${q.map(x=>{const m=/^(?:Rama [^:]+: )?(.*) (\d+)$/.exec(x);let h=null,g=null;if(m){const e=Object.keys(B).find(j=>B[j].n===m[1]);if(e){h=b[e]||0;g=['b',e]}else{const j=Object.keys(T).find(j=>T[j].n===m[1]);if(j){h=S.tech[j]||0;g=['t',j]}}}return lvCp(x,h,g)}).join('')}`,rs)}
/* Casillas, tiempo de la obra en curso y requisitos que faltan (HTML para el parámetro `extra` de `card`) */
function lvBar(p,k){const L=p.b[k],Lq=vb(p)[k],mx=maxL(p,k),w=lvWhy(p,k),cur=p.q&&p.q.k===k,dm=p.dm.includes(k),qi={},
bs='width:30px;height:30px;box-sizing:border-box;border-radius:6px;display:flex;align-items:center;justify-content:center;font:700 12px system-ui,sans-serif;',
oc=n=>` onclick="lvTap('${k}',${n})"`;(p.bq||[]).forEach(it=>{if(it.k===k)qi[it.L+1]=1});let s='';
for(let n=1;n<=mx;n++){
if(dm)s+=`<div style="${bs}background:#1a2336;color:#7d8fb5;border:1px solid #2c3a58">${n}</div>`;
else if(n<=L)s+=`<div style="${bs}background:#6fcf97;color:#0b1220;border:2px solid #6fcf97">${n}</div>`;
else if(cur&&n===L+1)s+=`<div${oc(n)} style="${bs}background:#f2c94c;color:#0b1220;border:2px solid #f2c94c;cursor:pointer">${n}</div>`;
else if(qi[n])s+=`<div${oc(n)} style="${bs}background:#2a2410;color:#f2c94c;border:2px solid #f2c94c;cursor:pointer">${n}</div>`;
else if(n===Lq+1&&!w)s+=`<div${oc(n)}${rcSt(p,cost(B[k].b,B[k].f,Lq),bs+'background:#0f2a1f;color:#6fcf97;border:2px solid #6fcf97;box-shadow:0 0 6px #6fcf9788;cursor:pointer',bs+'background:#1a2336;color:#7d8fb5;border:1px solid #2c3a58;cursor:pointer')}>${n}</div>`;
else if(n===Lq+1&&lvQf(p,k))s+=`<div${oc(n)} style="${bs}background:#0f2a1f;color:#6fcf97;border:2px dashed #6fcf97;cursor:pointer">${n}</div>`;
else s+=`<div${n===Lq+1?oc(n):''} style="${bs}background:#1a2336;color:#7d8fb5;border:1px solid #2c3a58${n===Lq+1?';cursor:pointer':''}">${n}</div>`}
return`<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:4px">${s}</div><div class=st style="margin-top:6px;height:17px;overflow:hidden;white-space:nowrap">${dm?(p.q&&p.q.rep&&p.q.k===k?`Reparándose · <span data-end="${p.q.end}"></span>`:(p.bq||[]).some(it=>it.rep&&it.k===k)?'En cola de reparación':''):cur?`Construyendo nivel ${L+1} · <span data-end="${p.q.end}"></span>`:''}</div>${lvReq(p,k,1)}`}
/* Tocar una casilla: amarilla → confirmar cancelación; la siguiente → construir (o motivo / falta de recursos) */
function lvTap(k,n){const p=P(SP),b=vb(p),cur=p.q&&p.q.k===k&&n===p.b[k]+1;
if(cur||(p.bq||[]).some(it=>it.k===k&&it.L+1===n)){lvAsk(k,n);return}
if(n!==b[k]+1)return;const w=lvWhy(p,k);if(w){toast(w);return}
if(!afford(R(p),cost(B[k].b,B[k].f,b[k]))){toast(`Faltan recursos para ${B[k].n} nivel ${n} (mira el coste en rojo)`);return}build(k)}
function lvAsk(k,n){const p=P(SP),later=(p.bq||[]).filter(it=>it.k===k&&it.L+1>n).map(it=>it.L+1);
const cu=p.q&&p.q.k===k&&n===p.b[k]+1;
cfOpen({t:cu?`Detener la obra: ${B[k].n} nivel ${n}`:`Quitar de la cola: ${B[k].n} nivel ${n}`,i:`Recuperas <b>todos los materiales</b> de este nivel.${later.length?` Se cancelan también los niveles <b>${later.join(', ')}</b> en cola.`:''} Las obras en cola que dependan de esta también se cancelan, con sus materiales devueltos.`,g:cu?'Detener obra':'Quitar de la cola',c:'#ff8a8a',f:()=>lvCancel(k,n)})}
/* Acción real, sin preguntar: la misma que los botones de cancelar de las colas (`cancelB` / `cancelQ`) */
function lvCancel(k,n){const p=P(SP);if(p.q&&p.q.k===k&&n===p.b[k]+1){cancelB();return}const i=(p.bq||[]).findIndex(it=>it.k===k&&it.L+1===n);if(i>=0)cancelQ(i)}

/* ===== Investigaciones (Laboratorio y árbol): mismo patrón, cola de `rqN(p)` (RQN = 3: 1 en curso + 2 en cola; +1 con el Laboratorio lunar) por colonia ===== */
/* Por qué no se puede investigar el siguiente nivel de k en la colonia p ('' si se puede; sin los recursos): mismas condiciones y orden que `research` y el árbol */
function rsWhy(p,k){const L=p?rqL(p,k):S.tech[k]||0;if(L>=T[k].max)return'Nivel máximo';if(p&&p.oc)return'Colonia ocupada';if(!p||lv(p,'l')<1)return'Esta colonia no tiene Laboratorio';const q=trq(k,L);if(q)return q;const n=rqLab(k,L);if(lv(p,'l')<n)return`Requiere Laboratorio nivel ${n} (tienes ${lv(p,'l')})`;if(rqOt(p,k))return'Ya se investiga en otro planeta';if(rqUsed(p)>=rqN(p))return`Cola llena (${rqUsed(p)}/${rqN(p)})`;return''}
/* v312: como `lvQf` pero para investigar: todo cumplido y solo falta hueco en la cola (mismas condiciones y orden que `rsWhy`) */
function rsQf(p,k){const L=rqL(p,k);return !p.oc&&L<T[k].max&&lv(p,'l')>=1&&!trq(k,L)&&lv(p,'l')>=rqLab(k,L)&&!rqOt(p,k)&&rqUsed(p)>=rqN(p)}
/* Requisitos que faltan para el siguiente nivel, en amarillo: tecnologías (con «tienes»), Laboratorio, requisitos propios (saqueos, niveles de edificios), otra colonia y cola llena */
function rsReq(p,k,rs){const L=rqL(p,k);if(L>=T[k].max)return lvSl(rs?LVMX:'',rs);const lb=lv(p,'l'),n=rqLab(k,L),c=[];
const gk=tgOf(k);if(!(gk&&!tgOn(gk)))trDe(k,L).forEach(([j,x])=>{const h=S.tech[j]||0;if(h<x)c.push(lvCp(`${T[j].n} ${x}`,h,['t',j]))});
if(lb<n)c.push(lvCp(`Laboratorio ${n}`,lb,['b','l']));
trS(k,L).forEach(x=>c.push(lvCp(x)));
if(rqOt(p,k))c.push(lvCp('Ya se investiga en otro planeta'));
return c.length?lvSl(`<div class=st>Nivel ${L+1} exige:</div>${c.join('')}`,rs):lvSl(rs?LVOK(L+1):'',rs)}
/* Casillas, tiempo de la investigación en curso y requisitos que faltan (parámetro `extra` de `card`); con `rs` verdadero (solo Laboratorio) la línea del tiempo se reserva siempre, con altura fija; el panel del árbol no lo pasa */
function rsBar(p,k,rs){const L=S.tech[k]||0,Lr=rqL(p,k),mx=T[k].max,w=rsWhy(p,k),cur=p.rq&&p.rq.k===k,qi={},
bs='width:30px;height:30px;box-sizing:border-box;border-radius:6px;display:flex;align-items:center;justify-content:center;font:700 12px system-ui,sans-serif;',
oc=n=>` onclick="rsTap('${k}',${n})"`;(p.rqq||[]).forEach(it=>{if(it.k===k)qi[it.L+1]=1});let s='';
for(let n=1;n<=mx;n++){
if(n<=L)s+=`<div style="${bs}background:#6fcf97;color:#0b1220;border:2px solid #6fcf97">${n}</div>`;
else if(cur&&n===L+1)s+=`<div${oc(n)} style="${bs}background:#f2c94c;color:#0b1220;border:2px solid #f2c94c;cursor:pointer">${n}</div>`;
else if(qi[n])s+=`<div${oc(n)} style="${bs}background:#2a2410;color:#f2c94c;border:2px solid #f2c94c;cursor:pointer">${n}</div>`;
else if(n===Lr+1&&!w)s+=`<div${oc(n)}${rcSt(p,cost(T[k].b,T[k].f,Lr),bs+'background:#0f2a1f;color:#6fcf97;border:2px solid #6fcf97;box-shadow:0 0 6px #6fcf9788;cursor:pointer',bs+'background:#1a2336;color:#7d8fb5;border:1px solid #2c3a58;cursor:pointer')}>${n}</div>`;
else if(n===Lr+1&&rsQf(p,k))s+=`<div${oc(n)} style="${bs}background:#0f2a1f;color:#6fcf97;border:2px dashed #6fcf97;cursor:pointer">${n}</div>`;
else s+=`<div${n===Lr+1?oc(n):''} style="${bs}background:#1a2336;color:#7d8fb5;border:1px solid #2c3a58${n===Lr+1?';cursor:pointer':''}">${n}</div>`}
return`<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:4px">${s}</div>${cur||rs?`<div class=st style="margin-top:6px${rs?';height:17px;overflow:hidden;white-space:nowrap':''}">${cur?`Investigando nivel ${L+1} · <span data-end="${p.rq.end}"></span>`:''}</div>`:''}${rsReq(p,k,rs)}`}
/* Tocar una casilla: amarilla → confirmar cancelación; la siguiente → investigar o encolar (o motivo / falta de recursos) */
function rsTap(k,n){const p=P(SP),cur=p.rq&&p.rq.k===k&&n===(S.tech[k]||0)+1;
if(cur||(p.rqq||[]).some(it=>it.k===k&&it.L+1===n)){rsAsk(k,n);return}
const L=rqL(p,k);if(n!==L+1)return;const w=rsWhy(p,k);if(w){toast(w);return}
if(!afford(R(p),cost(T[k].b,T[k].f,L))){toast(`Faltan recursos para ${T[k].n} nivel ${n} (mira el coste en rojo)`);return}research(k)}
function rsAsk(k,n){const p=P(SP),cu=p.rq&&p.rq.k===k&&n===(S.tech[k]||0)+1,later=(p.rqq||[]).filter(it=>it.k===k&&it.L+1>n).map(it=>it.L+1);
cfOpen({t:cu?`Detener la investigación: ${T[k].n} nivel ${n}`:`Quitar de la cola: ${T[k].n} nivel ${n}`,i:`Recuperas <b>todos los materiales</b> de este nivel.${later.length?` Se cancelan también los niveles <b>${later.join(', ')}</b> en cola.`:''}`,g:cu?'Detener investigación':'Quitar de la cola',c:'#ff8a8a',f:()=>rsCancel(k,n)})}
/* Acción real, sin preguntar: `cancelR` (en curso) o `cancelRQ` (en cola); `revalR` cancela solo lo que deja de ser posible */
function rsCancel(k,n){const p=P(SP);if(p.rq&&p.rq.k===k&&n===(S.tech[k]||0)+1){cancelR();return}const i=(p.rqq||[]).findIndex(it=>it.k===k&&it.L+1===n);if(i>=0)cancelRQ(i)}
