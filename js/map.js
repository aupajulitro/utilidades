/* map.js — Mapa visual a pantalla completa (mpOpen): planetas (con el mismo dibujo `planet` que las listas) y puestos rivales en SVG alrededor del Hogar, sobre un fondo de estrellas y nebulosas hecho por código, anillos por distancia, zona fuera de alcance oscurecida, misiones en vuelo (sus naves se pueden tocar: panel con la misión, el tiempo restante y cancelar; también las que vuelven tras cancelar), una fila de pastillas que oculta colonias, planetas, puestos rivales, lugares de interés (v219: `poBd`, icono por tipo, tocables con su panel `poPn`) y cada tipo de misión (solo el dibujo) y panel del planeta tocado con los mismos botones de mapView y raidView. Zoom y arrastre con eventos de puntero (los botones ＋/－ solo salen con ratón; en táctiles se omiten y queda el de centrar). Se abre con el botón de Puerto; las listas de Colonización y Saqueos no cambian.
 * Lee: S.u, S.ru, S.fg (zonas, vía fog.js; sus rasgos, vía zones.js), S.known, S.rk, S.cs, S.mis, S.fleet, S.tech (y, vía rules, wrP, cxN, cxPct). Escribe: nada de S ni de localStorage. Crea y borra su propio `#mpo` (no usa `#md`, para que las modales de explorar, colonizar o saquear se abran encima y al cerrarlas el mapa siga ahí). Estado propio (no se guarda): MPV, MPS, MPN, MPF, MPFO, MPT, MPC, MPQ, MPG, MPP, MPB.
 * NO debe: mutar S, tocar colas, guardado ni fórmulas; las órdenes reales son exOpen, cvOpen, openRaid, rcEx, dpEx. La posición de cada planeta sale de su id (no se guarda).
 */
const MPR=34,MPK={x:'#76d6f2',c:'#6fcf97',r:'#e8a86a',s:'#b9a2ff',b:'#93a4c4'};
let MPGS=1,MPH=300,MPM=8,MPV={x:0,y:0,z:1},MPS=null,MPN=null,MPT=0,MPC=null,MPQ='',MPG=null;const MPP=new Map();let MPB=null;
/* Pastillas del mapa (`#mpf`): 1 = se dibuja, 0 = oculto (col colonias, pla planetas no colonizados, riv puestos rivales, poi lugares de interés; x, c, r, s tipos de misión, y las de vuelta `k:'b'` siguen a su tipo original `w`). Solo ocultan el dibujo (y la selección o el panel si tocaban algo oculto); no cambian ninguna misión ni nada de S. No se guardan: duran lo que la página abierta, como el zoom. Se agrupan en dos botones (Lugares y Misiones, `MPFL`) que despliegan sus pastillas debajo (`MPFO` = grupo abierto, null = ninguno); las pastillas saltan de línea si no caben. */
const MPF={col:1,pla:1,riv:1,poi:1,x:1,c:1,r:1,s:1},MPFL=[['v','Lugares',[['col','Colonias','#5be3b0'],['pla','Planetas','#cfd9ee'],['riv','Rivales','#e8a86a'],['poi','Interés','#b9a2ff']]],['m','Misiones',[['x','Explorar',MPK.x],['c','Colonizar',MPK.c],['r','Saquear',MPK.r],['s','Suministros',MPK.s]]]];let MPFO=null;
const mpSm=m=>MPF[m.k==='b'?m.w:m.k]!==0;
const mpPh=id=>id>=3000?!MPF.poi:id>=1000?0:id>=100?!MPF.riv:P(id)?!MPF.col:!MPF.pla;
/* Botones de grupo (con cuántas pastillas hay encendidas, en amarillo si alguna está apagada: `semC(1,0,2)` da el amarillo de atención) y, debajo, las pastillas del grupo abierto. */
const mpPills=()=>{const cur=MPFL.find(x=>x[0]===MPFO),g=MPFL.map(([k,t,l])=>{const h=l.filter(f=>!MPF[f[0]]).length,o=MPFO===k;return`<button type=button class="mpg${o?' on':''}" aria-expanded="${o}" onclick="mpGt('${k}')">${t} <b${h?` style="color:${semC(1,0,2)}"`:''}>${l.length-h}/${l.length}</b> ${o?'▴':'▾'}</button>`}).join('');
return`<div class=mpr>${g}</div>`+(cur?`<div class=mpr>${cur[2].map(f=>`<button type=button data-f="${f[0]}" class="${MPF[f[0]]?'':'off'}" aria-pressed="${MPF[f[0]]?'true':'false'}" onclick="mpFt('${f[0]}')"><i style="background:${f[2]};border-color:${f[2]}"></i>${f[1]}</button>`).join('')}</div>`:'')};
function mpGt(k){MPFO=MPFO===k?null:k;$('#mpf').innerHTML=mpPills()}
function mpFt(k){MPF[k]=MPF[k]?0:1;$('#mpf').innerHTML=mpPills();mpRef()}
/* Posición [x,y] de cada planeta (id → [x,y]): anillo = distancia, ángulo desde el id y un pequeño reparto para que no se pisen. Se calcula una vez por nº de planetas. */
const mpPos=()=>{const us=[...S.u,...S.ru],k=us.length;if(MPC&&MPC.k===k)return MPC.p;const p={},g={};
us.forEach(u=>{if(!u.id){p[u.id]=[0,0];return}(g[u.dist]=g[u.dist]||[]).push([u.id,rng(u.id*104729+17)()*6.2832])});
for(const d in g){const a=g[d].sort((x,y)=>x[1]-y[1]),n=a.length,mg=Math.min(.6,34/(d*MPR));
for(let it=0;it<8&&n>1;it++)for(let i=0;i<n;i++){const j=(i+1)%n,gp=(a[j][1]-a[i][1]+6.2832)%6.2832;if(gp<mg){const s=(mg-gp)/2;a[i][1]-=s;a[j][1]+=s}}
a.forEach(([id,t])=>{p[id]=[d*MPR*Math.cos(t),d*MPR*Math.sin(t)]})}
MPM=Math.max(8,...us.map(u=>u.dist||0));MPH=Math.max(300,(MPM+1)*MPR+16);MPC={k,p};return p};
const mpDur=m=>m.k==='s'?spT(m.to):m.k==='b'?0:Math.ceil(U(m.to).dist*20/(1+LVP.pv*S.tech.p))*(m.k==='r'?2:1);
const mpXY=id=>mpPos()[id]||(id>=3000?poXY(id):fgC(id>=2000?id-1000:id));
/* Nave de una misión de vuelta (`k:'b'`): sale del objetivo y llega a casa en `end`. `st` (cuándo empieza a volver; lo pone `recall`) da la duración de la vuelta; la distancia ya recorrida al cancelar sale de ella y del tiempo de ida (misma fórmula que `rcT`), así que la nave va a la misma velocidad que a la ida. Las antiguas sin `st` no se dibujan. */
const mpBk=(m,a,b,now)=>{const d=(m.end-m.st)/1000,t=Math.ceil(U(m.to).dist*20/(1+LVP.pv*S.tech.p));if(!(d>0)||!(t>0))return null;const f=Math.min(1,d/t)*Math.max(0,Math.min(1,(m.end-now)/(d*1000)));return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI+180]};
const mpDot=(m,now)=>{const a=mpXY(m.o!=null?m.o:0),b=mpXY(m.to),d=mpDur(m);if(!a||!b)return null;if(m.k==='b')return mpBk(m,a,b,now);if(!d)return null;const f0=Math.max(0,Math.min(1,1-(m.end-now)/(d*1000)));let f=f0;if(m.k==='r')f=f<.5?f*2:(1-f)*2;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI+(m.k==='r'&&f0>=.5?180:0)]};
/* Nave de una misión en vuelo: icono `GLY.shipm` (morro a la derecha = ángulo 0) en un grupo que se coloca, gira hacia el destino (en saqueos, a la vuelta, hacia casa) y escala con `mpSh`; trazo oscuro debajo para que se vea sobre cualquier fondo. Lleva una zona táctil transparente (`data-mn` = clave `to_end` de la misión) para seleccionarla (`MPN`). */
const mpSh=(e,d)=>{e.dataset.x=d[0].toFixed(1);e.dataset.y=d[1].toFixed(1);e.dataset.a=d[2].toFixed(1);e.setAttribute('transform',`translate(${e.dataset.x} ${e.dataset.y}) rotate(${e.dataset.a}) scale(${MPGS.toFixed(4)})`)};
/* Fondo por código, sin teselas repetidas: cada estrella es un punto propio (varias capas de tamaño y brillo, algunas de color, dibujadas como trazos redondos de longitud 0 en pocos <path>) y 7 nebulosas de 4 lóbulos con degradados radiales. La semilla sale de los planetas de la partida (S.u), así que cada partida tiene el suyo; no se guarda nada y se cachea por semilla y tamaño. */
const mpBg=()=>{let h=7;S.u.forEach(u=>{h=(h*31+u.id*13+u.dist*7+u.rich[0]*3+u.rich[1]*5+u.rich[2]*11)|0});const k=h+'_'+MPH;if(MPB&&MPB.k===k)return MPB.s;
const r=rng(Math.abs(h)+11),q=MPH/300,H=(r()*360)|0,f=v=>Math.round(v*2)/2;
const dots=(n,E,w,col,op)=>{let d='';for(let i=0;i<n;i++)d+=`M${f((r()*2-1)*E)} ${f((r()*2-1)*E)}h0`;return`<path d="${d}" stroke="${col}" stroke-width="${(w*q).toFixed(2)}" stroke-opacity="${op}" stroke-linecap="round" fill="none"/>`};
let nd='',nb='';
for(let i=0;i<7;i++){const hu=(H+i*47+r()*30)%360,cx=(r()*2-1)*MPH*1.8,cy=(r()*2-1)*MPH*1.8,sp=MPH*(.35+r()*.4);
for(let j=0;j<4;j++){const hh=((hu+r()*50-25+360)%360)|0,x=(cx+(r()*2-1)*sp)|0,y=(cy+(r()*2-1)*sp)|0,rx=(MPH*(.3+r()*.5))|0,ry=(rx*(.4+r()*.45))|0,id='mpn'+i+'_'+j;
nd+=`<radialGradient id="${id}"><stop offset="0" stop-color="hsl(${hh} 70% 45%)" stop-opacity=".3"/><stop offset=".55" stop-color="hsl(${hh} 65% 30%)" stop-opacity=".13"/><stop offset="1" stop-color="hsl(${hh} 60% 20%)" stop-opacity="0"/></radialGradient>`;
nb+=`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${(r()*180)|0} ${x} ${y})" fill="url(#${id})"/>`}}
const s=`<defs>${nd}</defs><g pointer-events="none">${nb}${dots(2600,MPH*2.2,1.1,'#cfd9ee',.35)}${dots(700,MPH*3,1.7,'#e8eefb',.6)}${dots(120,MPH*3,2.6,'#fff',.85)}${dots(70,MPH*3,2.2,`hsl(${H} 70% 80%)`,.8)}${dots(60,MPH*3,2.2,`hsl(${(H+150)%360} 70% 80%)`,.8)}</g>`;MPB={k,s};return s};
/* Insignia redonda con un icono de `GLY` (net = red, ark = Arca) en la esquina de un planeta; vive dentro del grupo escalado, así que crece con el zoom. */
const mpBd=(x,k,c)=>`<circle cx="${x}" cy="-12" r="6.5" fill="#0d1523" fill-opacity=".85" stroke="#2a3b5e"/><svg x="${x-4.5}" y="-16.5" width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${GLY[k]}</svg>`;
/* Icono del botón de centrar: mira en azul acero con punto ámbar. */
const MPIC='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke-linecap="round" style="display:block;margin:auto"><circle cx="12" cy="12" r="7.5" stroke="#8fa3c8" stroke-width="1.8"/><path d="M12 1.5V6M12 18v4.5M1.5 12H6M18 12h4.5" stroke="#8fa3c8" stroke-width="1.8"/><circle cx="12" cy="12" r="2.4" fill="#e8a86a"/></svg>';
function mpSvg(){const ps=mpPos(),now=Date.now(),us=[...S.u,...S.ru],rg=(2+2*S.tech.p)*MPR;
let s=`<svg id=mpsvg viewBox="${-MPH} ${-MPH} ${2*MPH} ${2*MPH}" onpointerdown="mpDn(event)" onpointermove="mpMv(event)" onpointerup="mpUp(event)" onpointercancel="mpUp(event)" onwheel="mpWh(event)" style="width:100%;height:100%;display:block;touch-action:none">`;
s+=mpBg();const g=FGON?fgGeo():null,rv=g?fgRv():null;let zb='';
if(g){s+=`<defs><pattern id="fgp" patternUnits="userSpaceOnUse" width="14" height="14" patternTransform="rotate(45)"><rect width="14" height="14" fill="#070c18"/><rect width="5" height="14" fill="#0d1628"/></pattern></defs>`;
g.z.forEach((z,i)=>{const d='M'+z.po.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z',sl=MPS===z.id;
if(rv.has(i))zb+=ztBd(z,i)+ivBd(z,i,d);
s+=rv.has(i)?`<path d="${d}" fill="#13233f" fill-opacity=".35" stroke="#4a6aa3" stroke-opacity=".6" stroke-width="1.5" vector-effect="non-scaling-stroke" pointer-events="none"/>`:`<path data-pid="${z.id}" d="${d}" fill="url(#fgp)" stroke="${sl?'#fff':'#4a5d85'}" stroke-width="${sl?2.5:1.5}" stroke-dasharray="5 4" vector-effect="non-scaling-stroke"/>`})}
for(let d=1;d<=MPM;d++)s+=`<circle r="${d*MPR}" fill="none" stroke="#2a3b5e" stroke-dasharray="3 5" vector-effect="non-scaling-stroke"/><text data-t="1" data-x="3" data-y="${-d*MPR-3}" font-size="12" fill="#5b6d92">${d}</text>`;
s+=`<path fill-rule="evenodd" fill="#05080f" fill-opacity=".55" pointer-events="none" d="M-2000-2000H2000V2000H-2000Z M${rg} 0A${rg} ${rg} 0 1 0 ${-rg} 0A${rg} ${rg} 0 1 0 ${rg} 0Z"/><circle r="${rg}" fill="none" stroke="#5be3b0" stroke-opacity=".4" stroke-width="1.5" vector-effect="non-scaling-stroke" pointer-events="none"/>`;
S.mis.forEach(m=>{const a=mpXY(m.o!=null?m.o:0),b=mpXY(m.to);if(a&&b&&mpSm(m))s+=`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${MPK[m.k]||MPK.b}" stroke-opacity=".6" stroke-dasharray="${m.k==='b'?'2 4':'5 4'}" vector-effect="non-scaling-stroke" pointer-events="none"/>`});
s+=zb;
if(g)g.z.forEach((z,i)=>{if(!rv.has(i))s+=`<g data-t="1" data-x="${z.c[0].toFixed(1)}" data-y="${z.c[1].toFixed(1)}" pointer-events="none">${S.mis.some(m=>m.to===z.id&&mpSm(m))?'<circle r="16" class="mpb"/>':''}<svg x="-6" y="-26" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#7a8db3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${GLY.fog}</svg><text text-anchor="middle" font-size="14" fill="#7a8db3">${z.name}</text><text y="14" text-anchor="middle" font-size="10" fill="#566a92">sin explorar</text></g>`});
us.forEach(u=>{const q=ps[u.id];if(!q||!fgVis(u.id))return;const rv=u.id>=100,own=!rv&&P(u.id),kn=rv?S.rk.includes(u.id):S.known.includes(u.id),vis=own||kn,far=!vis&&need(u)>S.tech.p;if(mpPh(u.id))return;
s+=`<g data-pid="${u.id}" data-t="1" data-x="${q[0].toFixed(1)}" data-y="${q[1].toFixed(1)}" transform="translate(${q[0].toFixed(1)} ${q[1].toFixed(1)})" opacity="${far?.55:1}"><circle r="22" fill="transparent"/>${MPS===u.id?'<circle r="19" fill="none" stroke="#fff" stroke-width="1.5"/>':''}${S.mis.some(m=>m.to===u.id&&mpSm(m))?'<circle r="16" class="mpb"/>':''}<g transform="translate(-13 -13)">${planet(u.id,26,!vis)}</g>${own?'<circle cx="10" cy="10" r="3.2" fill="#5be3b0" stroke="#0d1523"/>':''}${rv?'<polygon points="10,5.5 14.5,10 10,14.5 5.5,10" fill="#e8a86a" stroke="#0d1523"/>':''}${vis?`<text class="mpt" y="26" text-anchor="middle" font-size="10" fill="${own?'#5be3b0':rv?'#e8a86a':'#cfd9ee'}">${u.name}</text>`:''}${own&&own.nj?mpBd(12,'net','#76d6f2'):''}${own&&arkBn(own)?mpBd(-12,'ark','#e8a86a'):''}</g>`});
if(MPF.poi)(S.po||[]).forEach(p=>{s+=poBd(poU(p.id),MPS===p.id)});
S.mis.forEach(m=>{const d=mpDot(m,now),c=MPK[m.k]||MPK.b;if(d&&mpSm(m))s+=`<g id="mpd${m.to}_${m.end}" data-d="1" data-x="${d[0].toFixed(1)}" data-y="${d[1].toFixed(1)}" data-a="${d[2].toFixed(1)}" transform="translate(${d[0].toFixed(1)} ${d[1].toFixed(1)}) rotate(${d[2].toFixed(1)}) scale(${MPGS.toFixed(4)})" data-mn="${m.to}_${m.end}"><circle r="16" fill="transparent"/>${MPN===m.to+'_'+m.end?'<circle r="15" fill="none" stroke="#fff" stroke-width="1.5"/>':''}<svg x="-10" y="-10" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#0d1523" stroke-width="5.5">${GLY.shipm}</g><g stroke="${c}" stroke-width="2.2" fill="${c}" fill-opacity=".55">${GLY.shipm}</g></svg></g>`});
return s+'</svg>'}
/* Misión de cualquier tipo por su clave `to_end` (también las de vuelta `k:'b'`). */
const mpMis=k=>S.mis.find(m=>m.to+'_'+m.end===k&&mpSm(m));
/* Panel de la nave tocada: tipo de misión, objetivo, unidades, tiempo restante (lo cuenta mpLive con `data-end`) y el botón de cancelar de siempre (rcEx; los suministros y las de vuelta no se cancelan). */
function mpShip(m){const b=m.k==='b',y=b?m.w:m.k,L={x:'Explorando',c:'Colonizando',r:m.to>=2000?'Atacando':'Saqueando',s:'Suministros'},n=m.n||1,tg=m.k==='s'?`${U(m.o!=null?m.o:0).name} → ${U(m.to).name}`:rcNm(m),
tx=y==='r'?mTx(m):y==='x'?`${n} explorador${n>1?'es':''}`:y==='c'?`${n} colonizador${n>1?'es':''}`:`${n} nave${n>1?'s':''} de suministros`,t=Math.max(0,Math.ceil((m.end-Date.now())/1000));
return`<div class=card><div class=pl>${gly('shipm',34,MPK[m.k])}<div><b>${b?'Volviendo de '+tg:(L[m.k]||'En misión')+' · '+tg}</b><div class=st>${tx} · ${b?'Llega a casa':m.k==='r'?'Vuelve':'Llega'} en <span data-end="${m.end}">${fmtT(t)}</span></div></div></div>${m.k==='s'||b?'':`<div style="margin-top:8px">${rcEx(m)}</div>`}</div>`}
/* Panel del planeta tocado: mismos botones y motivos que mapView (planetas) y raidView (puestos rivales); si hay una nave tocada, el de la nave. */
function mpPanel(){if(MPN!==null){const m=mpMis(MPN);if(m)return mpShip(m)}const u=MPS!==null&&U(MPS);if(!u)return'';
if(u.iv)return ivPn(u);
if(u.po)return poPn(u);
if(u.zn&&fgIs(u.id))return ztPn(u.id);
if(u.zn){const bm=S.mis.find(m=>m.to===u.id),n=need(u),secs=Math.ceil(u.dist*20/(1+LVP.pv*S.tech.p)),off=bm?`En camino (<span data-end="${bm.end}"></span>)`:S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<n?`Fuera de alcance: Propulsión ${n}`:S.fleet.e<1?'Necesitas un explorador':'';
return`<div class=card><div class=pl>${gly('fog',34,'#7a8db3')}<div><b>${u.name} · con niebla</b><div class=st>Distancia ${u.dist} · Dificultad ${exDf(u.id)}/5 · Al explorarla aparecen los planetas y puestos rivales que haya dentro.</div></div></div><div style="margin-top:8px"><button class=go ${off?'disabled':''} onclick="exOpen(${u.id})">${off?`Explorar zona · ${off}`:`Explorar zona (${fmtT(secs)})`}</button>${bm?rcEx(bm):''}</div></div>`}
const rv=u.id>=100,bm=S.mis.find(m=>m.to===u.id),n=need(u),secs=Math.ceil(u.dist*20/(1+LVP.pv*S.tech.p)),fr=S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<n?`Fuera de alcance: Propulsión ${n}`:'';let kn,own=null,tit,inf,btn;
if(rv){kn=S.rk.includes(u.id);const wp=wrP(u.id),cp=Math.round(100*cxPct(cxN(u.id)+1));tit=kn?u.name:'Puesto sin explorar';
inf=`Distancia ${u.dist}${ztTg(u.id)}`+(kn?` · Defensa ${rdDef(u)} · Desgaste <b style="color:${semC(wp,10,30)}">${wp}%</b> · Contraataque <b style="color:${semC(cp,20,40)}">${cp}%</b>`:'');
if(bm)btn=`<button class=go disabled>${{x:'Explorando',r:'Saqueando'}[bm.k]||'En misión'} (<span data-end="${bm.end}"></span>)</button>`+rcEx(bm);
else if(!kn){const off=fr||(S.fleet.e<1?'Necesitas un explorador':'');btn=`<button class=go ${off?'disabled':''} onclick="exOpen(${u.id})">${off?`Explorar · ${off}`:`Explorar (${fmtT(secs)})`}</button>`}
else{const off=fr||(rdN(S.fleet)<1?'Necesitas corsarios':'');btn=`<button class=go style="background:#e8a86a" ${off?'disabled':''} onclick="openRaid(${u.id})">${off?`Saquear · ${off}`:'Saquear'}</button>`+dpEx(u.id)}}
else{own=P(u.id);kn=S.known.includes(u.id);tit=kn||own?u.name:'Planeta sin explorar';
inf=`Distancia ${u.dist}${ztTg(u.id)} · `+(kn||own?`Máx. de minas: metal ${u.rich[0]}, cristal ${u.rich[1]}, gas ${u.rich[2]}`:'Recursos desconocidos')+(own?'':` · Dificultad ${exDf(u.id)}/5`);
if(own)btn=`<button class=go onclick="mpClose();selPlanet(${u.id});go('b')">Ir a la colonia</button>`;
else{const k=kn?'c':'x',lab=kn?'Colonizar':'Explorar',have=kn?S.fleet.c:S.fleet.e,slot=!kn||S.cs.length+S.mis.filter(m=>m.k==='c').length<1+S.tech.c;
const off=bm?`En camino (<span data-end="${bm.end}"></span>)`:fr||(have<1?`Necesitas un ${kn?'colonizador':'explorador'}`:!slot?'Sin capacidad: investiga Colonización':'');
btn=`<button class=go ${off?'disabled':''} onclick="${k==='c'?`cvOpen(${u.id})`:`exOpen(${u.id})`}">${off?`${lab} · ${off}`:lab+' ('+fmtT(secs)+')'}</button>`+(bm?rcEx(bm):'')}}
return`<div class=card><div class=pl>${planet(u.id,60,!(own||kn))}<div><b>${tit}</b><div class=st>${inf}</div></div></div>${own?'<div class=tag>Colonizado</div>':''}<div style="margin-top:8px">${btn}</div></div>`}
const mpIn=()=>{const n=fgZN();return`Alcance ${2+2*S.tech.p} · Misiones ${S.mis.length}/${1+S.tech.m} · Colonias ${S.cs.length}/${1+S.tech.c}${n?` · Zonas con niebla ${n}`:''}${ivOn()?` · Incursión ${S.iv.pts.length}`:''}${(S.po||[]).length?` · Lugares de interés ${S.po.length}`:''}`};
const mpSg=()=>JSON.stringify([S.mis.map(m=>m.k+m.to+m.end),S.known.length,S.rk.length,(S.fg||[]).length,S.cs.map(c=>c.id+(c.nj?'n':'')),S.fleet.e,S.fleet.c,rdN(S.fleet),S.tech.p,S.tech.m,S.tech.c,S.iv&&S.iv.pts.join(),(S.po||[]).map(p=>p.id+(p.pir?'p':'')).join()]);
/* Abre el mapa a pantalla completa en su propia capa #mpo (bajo #md, para que las modales de las órdenes se abran encima). */
function mpOpen(){if(!S)return;let o=$('#mpo');if(!o){o=document.createElement('div');o.id='mpo';document.body.appendChild(o)}
o.innerHTML=`<div id=mpmap>${mpSvg()}</div><div class=mph><div class=mpi id=mpin>${mpIn()}</div><div class=mpf id=mpf>${mpPills()}</div></div><button class=mpx type=button aria-label=Cerrar onclick="mpClose()">✕</button><div class=mpz>${matchMedia('(pointer:coarse)').matches?'':'<button type=button onclick="mpZ(1.4)">＋</button><button type=button onclick="mpZ(1/1.4)">－</button>'}<button type=button aria-label="Centrar" onclick="mpCen()">${MPIC}</button></div><div id=mpan>${mpPanel()}</div>`;
MPQ=mpSg();mpApply();if(!MPT)MPT=setInterval(mpLive,1000)}
function mpClose(){const o=$('#mpo');if(o)o.remove();MPP.clear();MPG=null}
/* Repinta mapa, panel y línea de estado sin tocar el zoom. */
function mpRef(){if(MPS!==null&&MPS>=1000&&MPS<2000&&fgIs(MPS)&&!ztZ(MPS))MPS=null;if(MPS!==null&&MPS>=2000&&MPS<3000&&!ivHas(MPS))MPS=null;if(MPS!==null&&MPS>=3000&&!poHas(MPS))MPS=null;if(MPN!==null&&!mpMis(MPN))MPN=null;if(MPS!==null&&mpPh(MPS))MPS=null;const a=$('#mpmap'),b=$('#mpan'),c=$('#mpin');if(!a)return;a.innerHTML=mpSvg();b.innerHTML=mpPanel();c.textContent=mpIn();mpApply()}
/* Cada segundo mueve las naves de las misiones en vuelo, pone los tiempos del panel y repinta si han cambiado misiones, flota o planetas (sin modal encima ni gesto en curso); se para solo cuando el mapa se cierra. */
function mpLive(){if(!$('#mpo')){clearInterval(MPT);MPT=0;return}if(!S){mpClose();return}const n=Date.now();
S.mis.forEach(m=>{const e=$('#mpd'+m.to+'_'+m.end),d=mpDot(m,n);if(e&&d)mpSh(e,d)});
document.querySelectorAll('#mpan [data-end]').forEach(e=>{e.textContent=fmtT(Math.max(0,Math.ceil((+e.dataset.end-n)/1000)))});
const q=mpSg();if(q!==MPQ&&$('#md').style.display==='none'&&!MPP.size){MPQ=q;mpRef()}}
function mpSel(id){MPS=id===MPS?null:id;MPN=null;mpRef()}
function mpSelN(k){MPN=k===MPN?null:k;MPS=null;mpRef()}
function mpApply(){const e=$('#mpsvg');if(!e)return;const w=e.clientWidth||innerWidth,hh=e.clientHeight||innerHeight,u=2*MPH/MPV.z/Math.min(w,hh),pr=7+8*Math.min(1,(MPV.z-1)/4),gs=u*pr/9;MPGS=gs;
e.setAttribute('viewBox',`${(MPV.x-w*u/2).toFixed(1)} ${(MPV.y-hh*u/2).toFixed(1)} ${(w*u).toFixed(1)} ${(hh*u).toFixed(1)}`);
e.querySelectorAll('[data-t]').forEach(g=>g.setAttribute('transform',`translate(${g.dataset.x} ${g.dataset.y}) scale(${gs.toFixed(4)})`));
e.querySelectorAll('.mpt').forEach(t=>{t.style.display=MPV.z<1.8?'none':''});
e.querySelectorAll('[data-d]').forEach(c=>mpSh(c,[+c.dataset.x,+c.dataset.y,+c.dataset.a]))}
const mpCl=()=>{const e=$('#mpsvg'),w=e?e.clientWidth||innerWidth:innerWidth,hh=e?e.clientHeight||innerHeight:innerHeight;MPV.z=Math.max(1,Math.min(5,MPV.z));const u=2*MPH/MPV.z/Math.min(w,hh),f=Math.min(1,MPV.z-1),bx=Math.max(0,MPH-w*u/2),by=Math.max(0,MPH-hh*u/2),lx=bx+(MPH-bx)*f,ly=by+(MPH-by)*f;MPV.x=Math.max(-lx,Math.min(lx,MPV.x));MPV.y=Math.max(-ly,Math.min(ly,MPV.y))};
function mpZ(f){MPV.z*=f;mpCl();mpApply()}
function mpCen(){const q=MPS!==null&&mpXY(MPS);if(q){MPV.z=Math.max(MPV.z,2.5);MPV.x=q[0];MPV.y=q[1]}else MPV={x:0,y:0,z:1};mpCl();mpApply()}
/* Punteros: un dedo arrastra, dos dedos hacen zoom, un toque sin mover selecciona el planeta o la nave de debajo. */
const mpD=()=>{const a=[...MPP.values()];return Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])||1};
function mpDn(e){MPP.set(e.pointerId,[e.clientX,e.clientY]);if(MPP.size===1){const t=e.target.closest('[data-mn],[data-pid]'),n=t&&t.dataset.mn||null;MPG={pid:t&&!n?+t.dataset.pid:null,mn:n,x:e.clientX,y:e.clientY,mv:0}}else MPG={pid:null,mn:null,mv:1,d:mpD()}}
function mpMv(e){const o=MPP.get(e.pointerId);if(!o||!MPG)return;MPP.set(e.pointerId,[e.clientX,e.clientY]);
if(MPP.size>1){const d=mpD();if(MPG.d)mpZ(d/MPG.d);MPG.d=d;return}
if(!MPG.mv){if(Math.hypot(e.clientX-MPG.x,e.clientY-MPG.y)<6)return;MPG.mv=1;try{e.currentTarget.setPointerCapture(e.pointerId)}catch(x){}}
const k=2*MPH/MPV.z/Math.min(e.currentTarget.clientWidth,e.currentTarget.clientHeight);MPV.x-=(e.clientX-o[0])*k;MPV.y-=(e.clientY-o[1])*k;mpCl();mpApply()}
function mpUp(e){const g=MPG;MPP.delete(e.pointerId);if(!MPP.size){MPG=null;if(g&&!g.mv&&e.type==='pointerup'){if(g.mn)mpSelN(g.mn);else mpSel(g.pid)}}}
function mpWh(e){e.preventDefault();mpZ(e.deltaY<0?1.2:1/1.2)}
addEventListener('resize',()=>mpApply());
