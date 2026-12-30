/* wonders.js — Maravillas: edificios de `B` con `wd:1`, una de cada en todo el imperio (colonias de `S.cs`, así que la IA tiene las suyas dentro de aiCtx).
 * Lee: S.cs (p.b, p.q, p.bq), p.mn. Escribe: p.b de las maravillas, solo al cambiar la colonia de manos (wdDrop).
 * NO debe: definir cifras ni fórmulas (LVP.wd y rules.js), tocar colas, recursos ni guardado. */
const wdAt=(k,p)=>S.cs.find(c=>c!==p&&(c.b[k]>0||(c.q&&!c.q.rep&&c.q.k===k)||(c.bq||[]).some(i=>!i.rep&&i.k===k)));
function wdDrop(c){const l=WDK.filter(k=>c.b[k]>0);WDK.forEach(k=>c.b[k]=0);return l.map(k=>B[k].n)}
/* Grupo «Maravillas» de la pestaña Colonia; las que solo caben en una luna (`mo`) salen solo en colonias con luna */
function wdAcc(p,bl){const ks=WDK.filter(k=>!B[k].mo||p.mn);return cmAcc('w','Maravillas','star','#e8a86a',ks.length,`Aquí: ${ks.filter(k=>p.b[k]>0).length}/${ks.length}`,bl(ks))}
