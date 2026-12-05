/* places.js — Puerto → Lugares en acordeones (v230): cinco grupos plegables, cerrados al entrar como los de Laboratorio, en este orden: lugares de interés, planetas sin explorar, saqueos (puestos rivales), planetas colonizados y planetas sin colonizar (explorados). Cada cabecera lleva icono, nombre y nº de elementos; un grupo vacío no sale. Cada grupo conserva su orden (por distancia; los lugares de interés, por antigüedad) y la visibilidad de siempre (`tabVis('m')` para planetas y lugares de interés, `tabVis('r')` para saqueos). Las fichas son las de siempre (`cbCard(u,1)`, `rbCard(u,1)`, `poView`).
 * Lee: S.u, S.ru, S.po, S.known, S.cs, S.mis, S.tech, S.fleet (vía tabVis, fgVis, fgNote, rdTy, P, cbCard, rbCard, poView, gly, SH). Escribe: PGA (grupos abiertos; no se guarda, ni en S ni en localStorage). `view` (ui-views.js) lo vacía al pintar cualquier pestaña o sub-pestaña que no sea Puerto → Lugares, así se entra siempre con todo cerrado.
 * NO debe: mutar S, tocar colas, guardado ni fórmulas. `mapView` y `raidView` (ui-views.js) quedan sin uso desde v230 (no se borran). */
let PGA={};
/* Un grupo: cabecera tocable (icono, nombre y nº) y debajo, plegable y cerrado al entrar, su contenido `inner`; `w` = [singular, plural] del nombre de los elementos */
function pgAcc(k,t,ic,c,n,w,inner){const o=!!PGA[k];
return`<div class=card onclick="pgTog('${k}')" style="display:flex;align-items:center;gap:12px;cursor:pointer"><span style="display:flex;color:${c}">${gly(ic,28,c)}</span><div style="flex:1"><b>${t}</b><div class=st>${n} ${n===1?w[0]:w[1]}</div></div><span id=pgc${k} style="color:var(--mu);font-size:14px">${o?'▴':'▾'}</span></div><div id=pgb${k} style="display:${o?'block':'none'}">${inner}</div>`}
function pgTog(k){PGA[k]=!PGA[k];const b=$('#pgb'+k),c=$('#pgc'+k);if(b)b.style.display=PGA[k]?'block':'none';if(c)c.textContent=PGA[k]?'▴':'▾'}
/* Contenido de Puerto → Lugares: las dos líneas de siempre (alcance y flota, con «Sin descubrir: N») y los cinco grupos */
function pgView(){const m=tabVis('m'),r=tabVis('r');let h='';
if(m)h+=`<p class=st>Alcance actual: distancia ${2+2*S.tech.p}. Misiones: ${S.mis.length}/${1+S.tech.m}. Colonias: ${S.cs.length}/${1+S.tech.c}.${fgNote(0,' ')}</p>`;
if(r)h+=`<p class=st>${rdTy().filter(t=>t==='r'||S.fleet[t]>0).map(t=>SH[t].n+'s: '+S.fleet[t]).join(' · ')}${fgNote(1,' · ')}</p>`;
const pl=m?S.u.filter(u=>u.id&&fgVis(u.id)).sort((a,b)=>a.dist-b.dist):[],
ow=pl.filter(u=>P(u.id)),kn=pl.filter(u=>!P(u.id)&&S.known.includes(u.id)),un=pl.filter(u=>!P(u.id)&&!S.known.includes(u.id)),
ru=r?S.ru.filter(u=>fgVis(u.id)).sort((a,b)=>a.dist-b.dist):[],np=m?(S.po||[]).length:0,
g=(k,t,ic,c,a,w,f)=>a.length?pgAcc(k,t,ic,c,a.length,w,a.map(f).join('')):'',
pc=u=>cbCard(u,1);
return h+(np?pgAcc('i','Lugares de interés','pin','#b9a2ff',np,['lugar','lugares'],poView()):'')
+g('u','Planetas sin explorar','scout','#8fa3c8',un,['planeta','planetas'],pc)
+g('s','Saqueos','raid','#e8a86a',ru,['puesto rival','puestos rivales'],u=>rbCard(u,1))
+g('c','Planetas colonizados','city','#5be3b0',ow,['planeta','planetas'],pc)
+g('k','Planetas sin colonizar','planet','#76d6f2',kn,['planeta explorado','planetas explorados'],pc)}
