/* levels.js — Casillas de nivel en las tarjetas de edificios de Colonia (lvBar): una casilla por nivel; verde lleno = hecho; amarillo lleno = en obra; borde amarillo = en cola; borde verde = se puede subir (tocarla llama a `build`); gris = no se puede (tocar la siguiente dice por qué). Tocar una casilla amarilla pide confirmación (`cfOpen`) y cancela como los botones de cancelar de las colas. Debajo, solo los requisitos de edificios y tecnologías que NO se cumplen, en amarillo con «(tienes N)», y «Hueco en la cola» si la cola está llena.
 * Lee: P(SP), p.b, p.q, p.bq, B, T, S.tech, RQ, vb, maxL, used, slots, cost, afford, R. Escribe: nada directo; construye con `build(k)` y cancela con `cancelB()` / `cancelQ(i)` (actions.js) tras confirmar.
 * NO debe: mutar S, tocar colas por su cuenta, guardado ni fórmulas. Sin estado propio.
 */
/* Por qué no se puede subir el siguiente nivel de k ('' si se puede): mismas condiciones que `build`, menos los recursos */
function lvWhy(p,k){const b=vb(p),L=b[k];if(L>=maxL(p,k))return'Nivel máximo';const q=RQ(p,k,L+1,b);if(q.length)return'Requiere '+q.join(', ');if(used(p)>=slots())return`Cola llena (${used(p)}/${slots()})`;return''}
const lvCp=(t,h)=>`<span style="display:inline-block;margin:2px 4px 2px 0;padding:2px 8px;border:1px solid #f2c94c;border-radius:10px;font-size:12px;color:#f2c94c">✗ ${t}${h==null?'':` (tienes ${h})`}</span>`;
/* Requisitos que faltan para el siguiente nivel; `RQ` da «Almacén 5», y el «(tienes N)» se saca de los niveles (edificios, con lo encolado) o de las tecnologías */
function lvReq(p,k){const b=vb(p),L=b[k];if(L>=maxL(p,k))return'';const q=RQ(p,k,L+1,b),fu=used(p)>=slots();if(!q.length&&!fu)return'';
return`<div style="margin-top:8px"><div class=st>Nivel ${L+1} exige:</div>${fu?lvCp(`Hueco en la cola (${used(p)}/${slots()})`):''}${q.map(x=>{const m=/^(.*) (\d+)$/.exec(x);let h=null;if(m){const e=Object.keys(B).find(j=>B[j].n===m[1]);if(e)h=b[e]||0;else{const j=Object.keys(T).find(j=>T[j].n===m[1]);if(j)h=S.tech[j]||0}}return lvCp(x,h)}).join('')}</div>`}
/* Casillas, tiempo de la obra en curso y requisitos que faltan (HTML para el parámetro `extra` de `card`) */
function lvBar(p,k){const L=p.b[k],Lq=vb(p)[k],mx=maxL(p,k),w=lvWhy(p,k),cur=p.q&&p.q.k===k,qi={},
bs='width:30px;height:30px;box-sizing:border-box;border-radius:6px;display:flex;align-items:center;justify-content:center;font:700 12px system-ui,sans-serif;',
oc=n=>` onclick="lvTap('${k}',${n})"`;(p.bq||[]).forEach(it=>{if(it.k===k)qi[it.L+1]=1});let s='';
for(let n=1;n<=mx;n++){
if(n<=L)s+=`<div style="${bs}background:#6fcf97;color:#0b1220;border:2px solid #6fcf97">${n}</div>`;
else if(cur&&n===L+1)s+=`<div${oc(n)} style="${bs}background:#f2c94c;color:#0b1220;border:2px solid #f2c94c;cursor:pointer">${n}</div>`;
else if(qi[n])s+=`<div${oc(n)} style="${bs}background:#2a2410;color:#f2c94c;border:2px solid #f2c94c;cursor:pointer">${n}</div>`;
else if(n===Lq+1&&!w)s+=`<div${oc(n)} style="${bs}background:#0f2a1f;color:#6fcf97;border:2px solid #6fcf97;box-shadow:0 0 6px #6fcf9788;cursor:pointer">${n}</div>`;
else s+=`<div${n===Lq+1?oc(n):''} style="${bs}background:#1a2336;color:#7d8fb5;border:1px solid #2c3a58${n===Lq+1?';cursor:pointer':''}">${n}</div>`}
return`<div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:4px">${s}</div>${cur?`<div class=st style="margin-top:6px">Construyendo nivel ${L+1} · <span data-end="${p.q.end}"></span></div>`:''}${lvReq(p,k)}`}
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
