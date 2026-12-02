/* techgroups.js — Bloques de tecnología en Laboratorio: tres acordeones (Militar, Economía y Expansión; `TGR` de data.js), cerrados al entrar, y los iconos propios de cada bloque.
 * Lee: TGR, T, tgOn (rules.js), gly. Escribe: LBA (acordeones abiertos; no se guarda) y, al cargarse, tres iconos en GLY (`tgw`, `tgo`, `tgz`) que usan también tree.js y guide.js con `gly('tg'+k,tamaño,color)`.
 * NO debe: mutar S, tocar colas, guardado ni fórmulas.
 */
if(typeof GLY!=='undefined')Object.assign(GLY,{tgw:'<path d="M5 4l11 11M19 4L8 15"/><path d="M13 17l4-4M11 17l-4-4"/><path d="M15 19l2 2M9 19l-2 2"/>',tgo:'<path d="M4 20h16"/><path d="M6 20v-6M11 20v-9M16 20v-12"/><path d="M5 8l5-3 4 2 5-4"/>',tgz:'<circle cx="8" cy="16" r="4"/><path d="M13 11l7-7M14 4h6v6"/>'});
/* Acordeones abiertos de Laboratorio ({clave del bloque:true}); `view` lo vacía al pintar cualquier otra pestaña, así siempre se entra con todos cerrados */
let LBA={};
/* Un bloque: cabecera tocable (icono, nombre y nº de tecnologías) y debajo sus tarjetas; `tc(k)` pinta la tarjeta de una tecnología. Con el bloque cerrado solo se ve su tecnología de acceso; abierto, las del bloque (la de acceso ya no sale). */
function lbAcc(g,tc){const on=tgOn(g),o=!!LBA[g.k];
return`<div class=card onclick="lbTog('${g.k}')" style="display:flex;align-items:center;gap:12px;cursor:pointer"><span style="display:flex;color:${g.c}">${gly('tg'+g.k,28,g.c)}</span><div style="flex:1"><b>${g.n}</b><div class=st>${g.t.length} tecnologías${on?'':' · bloqueado'}</div></div><span id=lbc${g.k} style="color:var(--mu);font-size:14px">${o?'▴':'▾'}</span></div><div id=lbb${g.k} style="display:${o?'block':'none'}">${(on?g.t:[g.k]).map(tc).join('')}</div>`}
/* Abrir o cerrar un acordeón en sitio, sin repintar la vista */
function lbTog(k){LBA[k]=!LBA[k];const b=$('#lbb'+k),c=$('#lbc'+k);if(b)b.style.display=LBA[k]?'block':'none';if(c)c.textContent=LBA[k]?'▴':'▾'}
