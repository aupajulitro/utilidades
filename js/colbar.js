/* colbar.js — Fichas de planeta de Colonización por casillas cuadradas (`cbCard`, lo pintan `pgView` de places.js y `mpPanel` del mapa): altura fija: cabecera con los máximos de minas a la derecha, rasgo de zona (o «Sin rasgo de zona»), descripción literaria de alto fijo (`cbDs`, sale del id) y solo iconos (explorar o colonizar, ir a la colonia, enviar flota (transfer.js), abandonar colonia, ver informe de una ocupada, cancelar misión) con una línea de estado con cuenta atrás; mismo lenguaje que raidbar.js. Casilla verde abre la modal de siempre, gris dice el motivo con `toast`.
 * Lee: S.u, S.known, S.cs, S.mis, p.fl, S.tech (vía need, rcOff, mpDur). Escribe: nada; las acciones las hacen `exOpen`, `cvOpen`, `selPlanet`/`go`, `rcOpen`. Sin estado propio.
 * NO debe: mutar S, tocar colas, guardado ni fórmulas. Usa `RBS` y `rbM` de raidbar.js (que se carga antes). `mpPanel` (mapa, v224) pinta `cbCard(u,1)`: sin descripción y con «Dificultad D/5» (o «Colonizado» en verde si es colonia) junto a la distancia y el punto verde y las insignias de red y Arca sobre el planeta (`cbBd`); `rcEx` sigue en el panel de nave y en el de zona. */
/* Estado de la casilla k del planeta id: [ok|off|run|red, motivo]; k: r = explorar o colonizar, g = ir a la colonia, s = cambiar a esta colonia sin salir del mapa (v272; solo en el panel del mapa, `mp`, y en colonias que no son la actual), a = abandonar colonia (solo colonias que no son el Hogar; roja, abre `abOpen(id)`), p = ver el sondeo de un planeta de la IA o el informe de una colonia tuya ocupada (`prOpen`), c = cancelar misión. En una colonia ocupada la ficha solo lleva enviar flota, el ojo y cancelar (g, s y a no se pintan) */
function cbAct(id,k){const u=U(id),kn=S.known.includes(id),bm=rbM(id);
if(k==='g'||k==='s')return P(id)&&P(id).oc?['off','Colonia ocupada: se gestiona sola']:['ok',''];
if(k==='p'&&P(id)&&P(id).oc)return['ok',''];
if(k==='p')return aiOn()&&aiFo(id).length?['ok','']:['off','Sin sondear'];
if(kn&&dmOv(id)&&'rni'.includes(k))return['off','Pueblo civilizado por el '+LVP.ai.n];
if(k==='f'){const w=xfWhy(id);return w?['off',w]:['ok','']}
if(k==='n'){if(bm)return[bm.nt?'run':'off','Misión en curso'];const w=dmCivWhy(id);return w?['off',w]:['ok','']}
if(k==='i'){const w=dmIvWhy(id);return w?['off',w]:['ok','']}
if(k==='a'&&P(id)&&P(id).oc)return['off','No puedes abandonar una colonia ocupada'];
if(k==='a')return S.mis.some(m=>m.to===id&&!(m.k==='b'&&(m.w==='s'||m.w==='t')))?['off','No puedes abandonarla con misiones en curso hacia ella']:['red',''];
if(k==='q'){if(bm)return[bm.cq?'run':'off','Misión en curso'];const w=aiCqWhy(id);return w?['off',w]:['ok','']}
if(k==='r'&&aiSn(id)){if(bm)return['run','Misión en curso'];const n=need(u,SP),o=S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<n?`Fuera de alcance: Propulsión ${n}`:selFl().e<1?'Necesitas un explorador':'';return o?['off',o]:['ok','']}
if(k==='r'){if(bm)return['run','Misión en curso'];const n=need(u,SP),slot=!kn||ocN()+S.mis.filter(m=>m.k==='c'&&!m.nt).length<colMax(),o=kn&&!dmPw(id)?DMNP:S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<n?`Fuera de alcance: Propulsión ${n}`:(kn?selFl().c:selFl().e)<1?`Necesitas un ${kn?'colonizador':'explorador'}`:!slot?scV('col',0)?'Escenario de colonia única: no puedes colonizar':'Sin capacidad: investiga Colonización':'';return o?['off',o]:['ok','']}
return bm&&'xcr'.includes(bm.k)&&!rcOff(bm)?['red','']:['off',bm?'Ya está de vuelta':'No hay misión en curso']}
function cbSq(ic,s,k,id,lb,rv){return`<div role=button aria-label="${lb}" onclick="cbTap('${k}',${id})" style="width:44px;height:44px;box-sizing:border-box;border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;${rv&&s==='ok'?RBS.rv:RBS[s]}">${gly(ic,22,'currentColor')}</div>`}
/* Casilla tocada: verde/roja → su acción o modal; amarilla o gris → motivo */
function cbTap(k,id){const[s,w]=cbAct(id,k),bm=rbM(id);
if(k==='p'){if(s==='ok')prOpen(id);else toast(w);return}
if((k==='g'||k==='s')&&s==='off'){toast(w);return}
if(k==='g'){if($('#mpo'))mpClose();selPlanet(id);go('b');return}
if(k==='s'){if(!$('#mpo'))mpGo(id);else if(id!==SP){selPlanet(id);mpRef()}return}
if(k==='f'){if(s==='ok')xfOpen(id);else toast(w);return}
if(k==='a'){if(s==='red')abOpen(id);else toast(w);return}
if(k==='q'){if(s==='ok')openRaid(id,2);else toast(w);return}
if(k==='n'){if(s==='ok')dmCivOpen(id);else toast(w);return}
if(k==='i'){if(s==='ok')dmIvOpen(id);else toast(w);return}
if(s==='ok'&&dmSm(id)){cfOpen({t:'Asimilar a los nativos',i:`Envías un colonizador para convertir <b>${U(id).name}</b> en una colonia que empieza de cero. Si sale bien, <b>pierdes lo invertido</b> en el pueblo (minas y edificios) y su tributo. Si falla, el pueblo sigue como está. Hace falta un hueco de colonización.`,g:'Elegir colonizador',f:()=>cvOpen(id)});return}
if(s==='ok'&&aiSn(id)){exOpen(id);return}
if(s==='ok'){S.known.includes(id)?cvOpen(id):exOpen(id);return}
if(s==='red'&&bm){rcOpen(bm.to,bm.end);return}toast(w)}
/* Línea de estado de altura fija: misión en curso o «Colonizado» (cuenta atrás con `data-end`, la repinta `tick`) */
function cbLn(id){if(P(id))return P(id).oc?'Ocupada':'Colonizado';const bm=rbM(id);if(dmSm(id)&&!bm)return rbLn(id);return bm?`${{x:bm.ia?'Sondeando':'Explorando',c:bm.nt?'Civilizando':dmSm(id)?'Asimilando':'Colonizando',b:'Volviendo',r:'Conquistando'}[bm.k]||'En misión'} · <span data-end="${bm.end}"></span>`:''}
/* Descripción literaria: tres frases (cielo, rareza, cierre) elegidas por hash del id; sin estado, nada se guarda */
const CBD=[["Un cielo de ceniza cubre llanuras que nadie ha pisado.","Dos lunas pálidas vigilan un horizonte de roca desnuda.","Vientos secos peinan dunas que cambian de forma cada noche.","Un océano helado refleja un sol pequeño y lejano.","Selvas de bruma azul trepan por montañas sin nombre.","Su atmósfera fina tiñe los amaneceres de un rojo antiguo.","Valles de sal brillan bajo un cielo que nunca se apaga.","Grandes cráteres salpican su piel, viejos como la galaxia."],
["Los exploradores hablan de ecos que nadie sabe explicar.","En las noches sin luna, el suelo parece susurrar.","Las tormentas llegan sin aviso y se van igual de rápido.","Algo en su silencio invita a quedarse y a olvidar el regreso.","Cicatrices en la roca sugieren que alguien estuvo aquí antes.","Sus mareas, tironeadas por tres lunas, nunca se calman.","La luz de las estrellas llega aquí algo más cálida.","Dicen que sus auroras se ven desde la órbita como cintas vivas."],
["Un buen lugar para empezar de cero.","Quien llegue aquí tendrá que ganarse cada palmo.","Pocos mundos prometen tanto con tan poco.","Esperan allí sus primeros colonos, sin prisa.","Un hogar posible, si se le trata con respeto.","Lo bastante lejos del resto para sentirse libre.","Cada amanecer allí parece el primero.","Es un mundo que se deja descubrir despacio."]];
function cbH(id,k){let x=(id*374761393+k*668265263)>>>0;x=Math.imul(x^(x>>>13),1274126177)>>>0;return(x^(x>>>16))>>>0}
function cbDs(id){return CBD.map((a,k)=>a[cbH(id,k)%a.length]).join(' ')}
/* Punto verde de colonia (abajo a la derecha) e insignias sobre el planeta, como en el mapa: red (cian, arriba a la derecha) y Arca (ámbar, arriba a la izquierda) */
function cbBd(p){const b=(k,c,x)=>`<span style="position:absolute;top:0;${x}:0;width:22px;height:22px;border-radius:50%;background:#0d1523d9;border:1px solid #2a3b5e;display:flex;align-items:center;justify-content:center">${gly(k,13,c)}</span>`;return`<svg viewBox="-13 -13 26 26" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">${mkSh('col')}</svg>`+(p.nj?b('net','#76d6f2','right'):'')+(arkBn(p)&&!(gxOn()&&!gxFly())?b('ark','#e8a86a','left'):'')}
function cbCard(u,mp){const id=u.id,own=!!P(id),kn=S.known.includes(id),bm=own?null:rbM(id),sh=kn||own||aiSeen(id),im=planet(id,60,!sh),nt=dmNt(id),ai=aiSn(id),ov=kn&&dmOv(id),
dt=i=>`<div class=st style="white-space:nowrap;font-size:11px">Máx. ${RN['mcg'[i]].toLowerCase()} <b class=${'mcg'[i]} style="font-size:12px">${own?maxL(P(id),'mcg'[i]):sh?u.rich[i]:'—'}</b></div>`,sq=(k,ic,lb)=>cbSq(ic,cbAct(id,k)[0],k,id,lb,ai||ov),
zt=ztTg(id).replace(/(^|>)(\s|&nbsp;)*·(\s|&nbsp;)*/,'$1'),
tl=nt?dmLv(u,S.sm['p'+id].t,Date.now()):0,
dn=(l,v)=>`<div class=st style="white-space:nowrap;font-size:11px">${l} <b style="font-size:12px">${v}</b></div>`,
inf=nt?['m','c','g'].map((k,i)=>dn(RN[k],`<span class=${k}>${tl[i]}/${u.rich[i]}</span>`)).join(''):'';
const bc=own||nt?MKC.col:ai||ov?LVP.ai.c:'';
return`<div class=card${bc?` style="border-color:${bc}"`:''}><div class=pl><span class=rbp style="display:flex;position:relative">${bm&&'xc'.includes(bm.k)?prg(im,bm.end,mpDur(bm)):im}${mp&&own?cbBd(P(id)):mp&&nt?`<svg viewBox="-13 -13 26 26" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">${mkSh('nat')}</svg>`:''}</span><div style="flex:1;min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${sh?U(id).name:'Planeta sin explorar'}</b><div class=st>Distancia ${dsH(u)}${mp?own?` · <b style="color:${MKC.col}">${id===SP?'Colonia actual':P(id).oc?'Ocupada':'Colonizado'}</b>`:nt?` · <b style="color:${MKC.nat}">Civilizado</b>`:` · Dificultad ${exDf(id)}/5`:''}${ov?` · <b style="color:${LVP.ai.c}">Civilizado por el ${LVP.ai.n}</b>`:''}</div></div><div style="flex:none;text-align:right">${nt?inf:dt(0)+dt(1)+dt(2)}</div></div>
<div style="margin-top:8px;height:22px;overflow:hidden;white-space:nowrap;display:flex;align-items:center">${zt||'<span class=st>Sin rasgo de zona</span>'}</div>
${nt?rbBl(id):''}
${ai?aiBx(id):own?aiOw(id):mp?'':`<div class=st style="margin-top:6px;height:68px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;font-style:italic">${cbDs(id)}</div>`}
<div style="display:flex;gap:8px;margin-top:10px">${own?P(id).oc?(id!==SP?sq('f','ship','Enviar flota'):'')+sq('p','eye','Ver informe'):(mp&&id!==SP?sq('s','pin',$('#mpo')?'Cambiar a esta colonia':'Ver en el mapa'):'')+sq('g','city','Ir a la colonia')+(id!==SP?sq('f','ship','Enviar flota'):'')+(id?sq('a','abandon','Abandonar colonia'):''):(nt?sq('i','build','Invertir')+sq('r','planet','Asimilar'):ai?sq('r','scout','Sondear')+sq('p','eye','Ver sondeo')+sq('q','raid','Conquistar'):sq('r',kn?'planet':'scout',kn?'Colonizar':'Explorar')+(kn&&dmCivZ(id)?sq('n','native','Civilizar'):'')+(ov?sq('q','raid','Conquistar'):''))+sq('c','recall','Cancelar misión')}</div>
<div class=st style="margin-top:6px;height:17px;overflow:hidden;white-space:nowrap">${mp&&own?'':cbLn(id)}</div></div>`}
