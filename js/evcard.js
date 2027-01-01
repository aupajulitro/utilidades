/* evcard.js — Modal de evento (v207): cada evento que llega (natural, visita, refugiados, ataque rebelde, contraataque, hallazgo de exploración) se ve en una modal sobre #md con imagen, título, texto de ambientación y el texto real del suceso; salta sola al llegar o, si había otra modal abierta, en cuanto se cierre.
 * Lee: S.rf (refugiados pendientes), P, U. Estado propio (cola EVQ): nada se guarda. Los refugiados los resuelve refugee (actions) y se reabren solos al entrar si siguen pendientes.
 * NO debe: tocar S, colas, reglas, guardado ni localStorage. Los textos de EVT (t y l) son nuevos, a aprobar. Desde v208 evIm(k) pinta la miniatura de un tipo (la usa history.js) y EVK anota el último tipo que pasó por evRet (lo lee done de engine para el historial). */
const EVT={
cul:{g:'culture',t:'Hallazgo cultural',l:'En una cámara sellada aparecen cantos, mapas y relatos de quienes vivieron aquí antes. La colonia entera quiere oírlos.'},
oro:{g:'culture',t:'Edad de oro',l:'Las plazas se llenan, los talleres no apagan las luces y cada colonia presume de sus artistas. Una época así no se olvida.'},
storm:{g:'storm',t:'Tormenta solar',l:'Una marea de partículas barre el cielo y los sensores aúllan. Hasta que amaine, las minas trabajarán a ritmo lento.'},
met:{g:'warn',t:'Meteorito',l:'Una roca errante cruza la órbita sin avisar. Los centinelas apenas tienen tiempo de mirar hacia arriba.'},
imp:{g:'moon',t:'Gran impacto',l:'El cielo se parte en dos. Cuando el polvo se asienta, la colonia está en ruinas y un nuevo astro gira sobre ella.'},
find:{g:'reward',t:'Hallazgo',l:'Entre los escombros de un viejo convoy, tus prospectores dan con un alijo olvidado.'},
tech:{g:'research',t:'Hallazgo de tecnología',l:'Bajo el polvo de unos restos antiguos, tus ingenieros descubren planos que nadie había leído en siglos.'},
vis:{g:'cargo',t:'Visita',l:'Una luz aparece en la órbita y pide permiso para aterrizar. Vienen de lejos y no llegan con las manos vacías.'},
rf:{g:'refugee',t:'Llegan refugiados',l:'Una nave maltrecha pide asilo. Sus pasajeros lo han perdido todo y esperan tu palabra. Tienes que decidir.'},
reb:{g:'shield',t:'Ataque separatista',l:'Se oyen gritos en las calles de la colonia. Los separatistas han pasado a la acción.'},
cx:{g:'raid',t:'Contraataque rival',l:'Un puesto rival ha decidido que el saqueo no quedará sin respuesta. Sus naves llegan con las luces apagadas.'},
pir:{g:'ship',t:'Piratas',l:'Siluetas sin bandera acechan en la ruta de exploración. Los piratas no preguntan antes de abordar.'},
ano:{g:'anomaly',t:'Anomalía detectada',l:'Los instrumentos enloquecen: algo extraño late en el espacio profundo y tus colonias lo notan.'},
rui:{g:'scout',t:'Ruinas antiguas',l:'Entre columnas rotas y metal olvidado, tus exploradores dan con los restos de una civilización desaparecida.'},
inv:{g:'alien',t:'Incursión alienígena',l:'De la oscuridad entre galaxias llegan formas que ningún mapa conoce. No piden ni negocian: se instalan en las zonas que ya conoces y apagan todo lo que encuentran a su paso.'},
ivw:{g:'shield',t:'Incursión aplastada',l:'El último foco se apaga y el silencio vuelve a las zonas que dabas por perdidas. Los invasores se repliegan a la oscuridad de la que salieron y tu flota regresa con los cascos chamuscados y la cabeza alta. Hoy el espacio vuelve a ser vuestro.'},
res:{g:'warn',t:'Restos de batalla',l:'Cascos partidos y chatarra a la deriva: lo que quedó de una batalla que nadie recuerda. Aún se puede rapiñar algo.'},
er:{g:'puppet',t:'Encargo de un vasallo',l:'Un enviado de tus vasallos aguarda en el muelle con la gorra en la mano. Su pueblo no pide limosna: pide un gesto que le recuerde por qué te sigue.'},
aba:{g:'pin',t:'Puesto abandonado',l:'Una instalación sin luces ni respuesta por radio. Sus antiguos habitantes se fueron con prisa, y quizá no se lo llevaron todo.'},
aia:{g:'alien',t:'Ataque del Dominio Vorn',l:'Las sirenas de alarma cruzan la colonia: una flota ajena, con el emblema rojo del Dominio Vorn, avanza hacia tus muelles. Esta vez no vienen a comerciar.'},
aiw:{g:'alien',t:'El Dominio Vorn ha caído',l:'Las últimas luces del Dominio Vorn se apagan una a una. No queda colonia ni puesto que ondee su emblema rojo, y sus naves, sin puerto al que volver, se pierden en la oscuridad.'},
ail:{g:'alien',t:'Tu último mundo ha caído',l:'Las sirenas callan al fin. Sin otra colonia a la que huir, solo queda mirar cómo el emblema rojo del Dominio Vorn se alza sobre el Hogar. Tu historia queda escrita; ya solo se puede releer.'},
/* Solo para las miniaturas del historial (v208); nunca se abren en modal */
exp:{g:'scout',t:'Exploración',l:''},col:{g:'planet',t:'Colonización',l:''},rai:{g:'raid',t:'Saqueo',l:''},sup:{g:'cargo',t:'Suministros',l:''},ivp:{g:'alien',t:'Punto de incursión',l:''},spy:{g:'scout',t:'Sondeo',l:''}};
const EVQ=[];let EVK='';
function evRet(k,pid,x,w){EVK=k;evShow(k,pid,x,0,w);return x}
function evInn(k){const e=EVT[k];return stpOk('events',k)?`<div class="ic im">${stp('events',k)}</div>`:`<div class=ic>${gly(e.g)}</div>`}
function evIm(k){const e=EVT[k];return `<div class=qi>${stpOk('events',k)?`<div class="ic im">${stp('events',k)}</div>`:`<div class=ic>${gly(e.g)}</div>`}</div>`}
/* Bloque «Recibes» / «Pierdes» aparte del texto: `w` = {t título, s '+' o '−', r {m,c,g} (cada material en su color, con cantidad), l {m,c,g} opcional (aviso del recurso que falta: la caja sale en rojo), ch [[icono de GLY, texto, color]] (chips de artefactos, tecnologías, bonus y tiempos)} o un array de bloques; '' si no hay nada que mostrar */
const evRw=w=>w?[].concat(w).map(b=>{const r=b.r||{},mt=['m','c','g'].filter(k=>r[k]>0).map(k=>`<div class="rwm ${k}${b.l&&b.l[k]?' lack':''}"><span>${{m:'Metal',c:'Cristal',g:'Gas'}[k]}</span><b style="font-size:min(22px,${Math.floor(160/(b.s+fmt(r[k])).length)}cqi)">${b.s}${fmt(r[k])}</b>${b.l&&b.l[k]?`<small>${b.l[k]}</small>`:''}</div>`).join(''),ch=(b.ch||[]).map(c=>`<span class=rwc style="color:${c[2]}">${gly(c[0],16,c[2])} ${c[1]}</span>`).join('');return mt||ch?`<div class="rw${b.s==='−'?' rwl':''}"><div class=rwt>${b.t}</div>${mt?`<div class=rwg>${mt}</div>`:''}${ch?`<div class=rwh>${ch}</div>`:''}</div>`:''}).join(''):'';
/* Las mismas cajas como botones (verde la de «Recibes», roja la de «Pierdes»); `f` = onclick. '' si no hay ninguna */
const evBx=(w,f)=>[].concat(w||[]).map(b=>{const h=evRw(b);return h?`<button type=button class="chb${b.s==='−'?' chn':''}" onclick="${f}">${h}</button>`:''}).join('');
/* Caja «Aceptar» de los refugiados: coste (en rojo lo que falta, con su aviso) y efecto en la rebelión */
function rfBox(f){const p=P(f.pid),h=R(p),l={};['m','c','g'].forEach((k,i)=>{const v=f.c[k];if(v>h[k]){const s=prodN(p,i);l[k]=v>capN(p,k)?'mejora el almacén':s>0?'en '+fmtT(Math.ceil((v-h[k])/s)):'sin producción'}});
return evRw({t:'Aceptar',s:'−',r:f.c,l,ch:[['shield',`Rebelión −${LVP.rg[0]} %`,'#6fcf97']].concat(p.rb0>0?[['shield',`−${LVP.rg[1]} % en su base`,'#6fcf97']]:[])})}
/* Informe de combate: % repelido, edificio, naves perdidas y balance por material, a partir del `r` de btRun (modal e historial) */
function bcFicha(r){const sg=v=>(v>0?'+':v<0?'−':'')+fmt(Math.abs(v)),K=['m','c','g'],
ls=Object.entries(r.ls||{}),
td=(x,s='')=>`<td style="text-align:right;padding:4px 0 4px 6px;${s}">${x}</td>`,
tb=h=>`<table style="width:100%;border-collapse:collapse;margin-top:10px">${h}</table>`,
ln='border-top:1px solid var(--ln)',
tr=(t,c,big)=>`<tr style="${ln}"><td style="padding:4px 0;${big?'font-size:16px;font-weight:700':''}">${t}</td>${K.map(k=>{const v=c(k);return td(sg(v),(v?`color:${semC(v,1,0)};`:'')+(big?'font-size:16px;font-weight:700':''))}).join('')}</tr>`;
return `<div style="margin:8px 0;font-size:13px;color:var(--tx)">${r.rp!=null?`<div><b>Ataque repelido en un ${r.rp} %</b></div>`:''}<div>${r.dm?'Edificio dañado: '+B[r.dm].n:'Ningún edificio dañado'}</div>${r.mn?'<div>Los restos han formado una luna</div>':''}${ls.length?tb(`<tr class=st><td>Nave</td>${td('Perdidas')}</tr>`+ls.map(([k,v])=>`<tr style="${ln}"><td style="padding:4px 0">${SH[k].n}</td>${td(v,'color:'+semC(-v,1,0))}</tr>`).join('')):'<div>Ninguna nave perdida</div>'}${tb(`<tr><td></td>${K.map((k,i)=>td(`<span class=${k}><b>${['Metal','Cristal','Gas'][i]}</b></span>`)).join('')}</tr>${tr('Te roban',k=>-r.st[k])}${tr('Coste de naves',k=>-r.n[k])}${tr('Escombros',k=>r.g[k])}${tr('Balance',k=>r.g[k]-r.st[k]-r.n[k],1)}`)}</div>`}
function evShow(k,pid,x,r,w){if(LOG){LOG.push(x);return}if(k!=='rf'&&EVQ.length<8)EVQ.push({k,pid,x,r,w});evNext()}
const evLeft=()=>fmtT(Math.max(0,Math.round((S.rf.exp-Date.now())/1000)));
function evNext(){if(!S||LOG)return;const md=$('#md'),open=md.style.display==='flex',c=open&&$('#evc');
if(c){const d=c.dataset.k;if(d==='rf'){const t=$('#evt');if(!S.rf)closeM();else{if(t)t.textContent=evLeft();const b=$('#eva');if(b&&P(S.rf.pid)){const h=rfBox(S.rf);if(b.dataset.h!==h){b.innerHTML=h;b.dataset.h=h}}}}else if(d==='ch'){if(chStale(c))closeM()}else if(d==='er'){if(!S.er||!S.er.p||S.er.x<=Date.now())closeM();else erUpd()}return}
if(open)return;
const f=S.rf;if(f&&f.exp>Date.now()&&P(f.pid)){evOpen('rf',f.pid,`Si no respondes, se marchan: <span id=evt>${evLeft()}</span>.`);return}
if(chNext()){chOpen();return}
{const q=S.er;if(q&&q.p&&q.x>Date.now()&&dmSm(q.p)&&ERP!==q.x){erOpen();return}}
const e=EVQ.shift();if(e)evOpen(e.k,e.pid,e.x,e.r,e.w)}
function evOpen(k,pid,x,r,w){const e=EVT[k],rf=k==='rf',er=k==='er',ia=k==='aia',lo=k==='ail',m=$('#md'),bx=rf||er||ia?'':evBx(w,'evOk()');m.style.display='flex';
m.innerHTML=`<div class="card${rf||er?' evx':''}${ia||lo?' cbd':''}" id=evc data-k=${k} style="width:100%;max-width:420px;max-height:85vh;overflow:auto${ia||lo?';border:1px solid #ff8a8a':''}"><div class=big>${stpOk('events',k)?`<div class="ic im">${stp('events',k)}</div>`:`<div class=ic>${gly(e.g)}</div>`}</div><b style="font-size:18px${ia||lo?';color:#ff8a8a':''}">${e.t}</b>${pid!=null&&U(pid)?`<div class=st>${U(pid).name}</div>`:''}<p style="font-style:italic">${e.l}</p>${r?bcFicha(r):`<div style="color:var(--tx);font-size:13px;margin:4px 0 8px">${x}</div>`}${bx||evRw(w)}${rf?`<button type=button class=chb id=eva onclick="evRf(1)">${rfBox(S.rf)}</button><button type=button class="chb chn" onclick="evRf(0)">${evRw({t:'Rechazar',s:'+',ch:[['refugee','Se marchan · no pagas nada','#8fa3c8']]})}</button>`:er?`<div class=erb><button class=go id=erg onclick="erGo()"${erCan()?'':' disabled'}>Cumplir</button><div class=erl><button class=go style="background:#26344f;color:var(--tx)" onclick="erLater()">Decidir luego</button><button class=go style="background:#ff8a8a" onclick="erNo()">Rechazar</button></div></div>`:ia?`<div class="row mbr"><button class="go mbt" style="background:#ff8a8a" onclick="evMap(${pid})">Ver en el mapa</button><button class="go mbt" style="background:#26344f;color:var(--tx)" onclick="evOk()">Entendido</button></div>`:`<button class="go mbt" onclick="evOk()">Entendido</button>`}</div>`}
function evOk(){closeM();evNext()}
function evRf(a){closeM();refugee(a)}
function evMap(id){closeM();mpGo(id)}
setInterval(evNext,1000);
