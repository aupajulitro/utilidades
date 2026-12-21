/* places.js — Puerto → Lugares en acordeones (v230; v274: sexto grupo, Puestos sometidos, entre Saqueos y colonizados): cinco grupos plegables (más «Dominio Vorn», con los planetas de la IA, en partidas con rival), cerrados al entrar como los de Laboratorio, en este orden: lugares de interés, planetas sin explorar, saqueos (puestos rivales), planetas colonizados y planetas sin colonizar (explorados). Cada cabecera lleva icono, nombre y nº de elementos y, a la derecha, dos filas con el alcance actual y las misiones (lugares de interés, planetas sin explorar y saqueos) o tres, con las colonias (planetas colonizados y sin colonizar; v231); un grupo vacío no sale. Ya no hay líneas de información encima de los grupos. Cada grupo conserva su orden (por distancia; los lugares de interés, por antigüedad) y la visibilidad de siempre (`tabVis('m')` para planetas y lugares de interés, `tabVis('r')` para saqueos). Las fichas son las de siempre (`cbCard(u,1)`, `rbCard(u,1)`, `poView`; las señales lunares de todas las colonias, `lpPc`, van en el grupo de lugares de interés).
 * Lee: S.u, S.ru, S.po, S.known, S.cs, S.mis, S.tech, S.fleet (vía tabVis, fgVis, P, cbCard, rbCard, poView, gly). Escribe: PGA (grupos abiertos; no se guarda, ni en S ni en localStorage). `view` (ui-views.js) lo vacía al pintar cualquier pestaña o sub-pestaña que no sea Puerto → Lugares, así se entra siempre con todo cerrado.
 * NO debe: mutar S, tocar colas, guardado ni fórmulas. */
let PGA={};
/* Un grupo: cabecera tocable (icono, nombre y nº) y debajo, plegable y cerrado al entrar, su contenido `inner`; `w` = [singular, plural] del nombre de los elementos, `x` = filas de texto de la derecha (opcional) */
function pgAcc(k,t,ic,c,n,w,inner,x){const o=!!PGA[k];
return`<div class=card onclick="pgTog('${k}')" style="display:flex;align-items:center;gap:12px;cursor:pointer"><span style="display:flex;color:${c}">${gly(ic,28,c)}</span><div style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t}</b><div class=st>${n} ${n===1?w[0]:w[1]}</div></div>${x?`<div style="flex:none;text-align:right">${x.map(s=>`<div class=st style="white-space:nowrap;font-size:11px">${s}</div>`).join('')}</div>`:''}<span id=pgc${k} style="color:var(--mu);font-size:14px">${o?'▴':'▾'}</span></div><div id=pgb${k} style="display:${o?'block':'none'}">${inner}</div>`}
function pgTog(k){PGA[k]=!PGA[k];const b=$('#pgb'+k),c=$('#pgc'+k);if(b)b.style.display=PGA[k]?'block':'none';if(c)c.textContent=PGA[k]?'▴':'▾'}
/* Contenido de Puerto → Lugares: los cinco grupos; la derecha de cada cabecera lleva «Alcance actual: N» y «Misiones: x/y» y, en colonizados y sin colonizar, también «Colonias: x/y» */
function pgView(){const m=tabVis('m'),r=tabVis('r'),
a=[`Alcance actual: ${2+2*S.tech.p+lmB(SP)}`,`Misiones: ${S.mis.length}/${1+S.tech.m}`],a3=a.concat(`Colonias: ${ocN()}/${1+S.tech.c}`),
pl=m?S.u.filter(u=>(!u.id||fgVis(u.id))).sort((x,y)=>x.dist-y.dist):[],
ow=pl.filter(u=>P(u.id)&&!P(u.id).oc),oo=pl.filter(u=>P(u.id)&&P(u.id).oc),kn=pl.filter(u=>!P(u.id)&&S.known.includes(u.id)&&!dmSm(u.id)&&!aiPl(u.id)&&!dmOv(u.id)),ia=pl.filter(u=>u.id&&(aiPl(u.id)||S.known.includes(u.id)&&dmOv(u.id))),nv=pl.filter(u=>u.id&&dmSm(u.id)),un=pl.filter(u=>!P(u.id)&&!S.known.includes(u.id)&&!aiPl(u.id)),
ru=r?S.ru.filter(u=>fgVis(u.id)&&!dmSm(u.id)&&!(S.rk.includes(u.id)&&dmOv(u.id))).sort((x,y)=>x.dist-y.dist):[],sm=r?S.ru.filter(u=>fgVis(u.id)&&dmSm(u.id)).sort((x,y)=>x.dist-y.dist):[],ap=r?S.ru.filter(u=>fgVis(u.id)&&S.rk.includes(u.id)&&dmOv(u.id)).sort((x,y)=>x.dist-y.dist):[],np=m?(S.po||[]).length:0,ls=lpAll(),ni=np+ls.length,
g=(k,t,ic,c,l,w,f,x)=>l.length?pgAcc(k,t,ic,c,l.length,w,l.map(f).join(''),x):'',
pc=u=>cbCard(u,1);
return(ni?pgAcc('i','Lugares de interés','pin','#b9a2ff',ni,['lugar','lugares'],ls.map(lpPc).join('')+(np?poView():''),a):'')
+g('a',LVP.ai.n,'alien',LVP.ai.c,ia.concat(ap),['lugar','lugares'],u=>u.id>=100?rbCard(u,1):cbCard(u,1),a)
+g('u','Planetas sin explorar','scout','#8fa3c8',un,['planeta','planetas'],pc,a)
+g('s','Saqueos','raid','#e8a86a',ru,['puesto rival','puestos rivales'],u=>rbCard(u,1),a)+g('m','Puestos sometidos','puppet','#5be3b0',sm,['puesto títere','puestos títere'],u=>rbCard(u,1),a)
+g('n','Pueblos civilizados','native',MKC.nat,nv,['pueblo civilizado','pueblos civilizados'],pc,a3)
+g('c','Planetas colonizados','city','#5be3b0',ow,['planeta','planetas'],pc,a3)
+g('o','Planetas ocupados','shield','#e8a86a',oo,['planeta','planetas'],pc,a)
+g('k','Planetas sin colonizar','planet','#76d6f2',kn,['planeta explorado','planetas explorados'],pc,a3)}
