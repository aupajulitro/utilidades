/* evcard.js — Modal de evento (v207): cada evento que llega (natural, visita, refugiados, ataque rebelde, contraataque, hallazgo de exploración) se ve en una modal sobre #md con imagen, título, texto de ambientación y el texto real del suceso; salta sola al llegar o, si había otra modal abierta, en cuanto se cierre.
 * Lee: S.rf (refugiados pendientes), P, U. Estado propio (cola EVQ, imágenes EVI): nada se guarda. Los refugiados los resuelve refugee (actions) y se reabren solos al entrar si siguen pendientes.
 * NO debe: tocar S, colas, reglas, guardado ni localStorage. Los textos de EVT (t y l) son nuevos, a aprobar. Desde v208 evIm(k) pinta la miniatura de un tipo (la usa history.js) y EVK anota el último tipo que pasó por evRet (lo lee done de engine para el historial). */
const EVT={
storm:{g:'storm',t:'Tormenta solar',l:'Una marea de partículas barre el cielo y los sensores aúllan. Hasta que amaine, las minas trabajarán a ritmo lento.'},
met:{g:'warn',t:'Meteorito',l:'Una roca errante cruza la órbita sin avisar. Los centinelas apenas tienen tiempo de mirar hacia arriba.'},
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
aba:{g:'pin',t:'Puesto abandonado',l:'Una instalación sin luces ni respuesta por radio. Sus antiguos habitantes se fueron con prisa, y quizá no se lo llevaron todo.'},
/* Solo para las miniaturas del historial (v208); nunca se abren en modal */
exp:{g:'scout',t:'Exploración',l:''},col:{g:'planet',t:'Colonización',l:''},rai:{g:'raid',t:'Saqueo',l:''},sup:{g:'cargo',t:'Suministros',l:''},ivp:{g:'alien',t:'Punto de incursión',l:''}};
const EVQ=[],EVI=new Set();let EVK='';
Object.keys(EVT).forEach(k=>{const i=new Image();i.onload=()=>EVI.add(k);i.src='img/events/'+k+'.webp'});
function evRet(k,pid,x){EVK=k;evShow(k,pid,x);return x}
function evInn(k){const e=EVT[k];return EVI.has(k)?`<div class="ic im"><img src="img/events/${k}.webp" alt=""></div>`:`<div class=ic>${gly(e.g)}</div>`}
function evIm(k){const e=EVT[k];return `<div class=qi>${EVI.has(k)?`<div class="ic im"><img src="img/events/${k}.webp" alt=""></div>`:`<div class=ic>${gly(e.g)}</div>`}</div>`}
/* Informe de combate: ficha de un combate de defensa a partir del `r` de btRun (modal e historial) */
function bcFicha(r){const n=v=>String(v).replace('.',','),res=o=>o.m+o.c+o.g>0?`${fmt(o.m)} de metal, ${fmt(o.c)} de cristal, ${fmt(o.g)} de gas`:'nada',
ls=Object.entries(r.ls||{}).map(([k,v])=>`${v} ${(v>1&&SH[k].pl?SH[k].pl:SH[k].n).toLowerCase()}`).join(', '),
f=(a,b)=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:3px 0;border-top:1px solid var(--ln)"><span class=st>${a}</span><b style="text-align:right">${b}</b></div>`;
return `<div style="margin:8px 0;font-size:13px;color:var(--tx)">${f('Fuerza atacante',n(r.a))}${f('Tu defensa',n(r.d))}${f('Golpe recibido',`<span style="color:${semC(r.q,40,50)}">${r.q} %</span>`)}${f('Te roban',res(r.st))}${f('Edificio dañado',r.dm?B[r.dm].n:'ninguno')}${f('Tus bajas',ls||'ninguna')}${f('Bajas del atacante (en corsarios)',n(r.la))}${f('Escombros',res(r.g))}${r.mn?f('Luna','formada con los restos'):''}<div class=st style="margin-top:4px">Cuanto más supere tu defensa a la fuerza atacante, menor es el golpe, y con él el robo, el riesgo de daño y tus bajas. Por debajo del 50 % queda repelido en su mayoría.</div></div>`}
function evShow(k,pid,x,r){if(LOG){LOG.push(x);return}if(k!=='rf'&&EVQ.length<8)EVQ.push({k,pid,x,r});evNext()}
const evLeft=()=>fmtT(Math.max(0,Math.round((S.rf.exp-Date.now())/1000)));
function evNext(){if(!S||LOG)return;const md=$('#md'),open=md.style.display==='flex',c=open&&$('#evc');
if(c){if(c.dataset.k==='rf'){const t=$('#evt');if(!S.rf)closeM();else if(t)t.textContent=evLeft()}return}
if(open)return;
const f=S.rf;if(f&&f.exp>Date.now()&&P(f.pid)){const r=P(f.pid);evOpen('rf',f.pid,`Aceptarlos cuesta ${f.c.m} de metal, ${f.c.c} de cristal y ${f.c.g} de gas, pero reduce la rebelión del planeta (−${LVP.rg[0]}% ahora${r.rb0>0?' y −'+LVP.rg[1]+'% de forma permanente en su base':''}). Si no respondes, se marchan: <span id=evt>${evLeft()}</span>.`);return}
const e=EVQ.shift();if(e)evOpen(e.k,e.pid,e.x,e.r)}
function evOpen(k,pid,x,r){const e=EVT[k],rf=k==='rf',m=$('#md');m.style.display='flex';
m.innerHTML=`<div class="card${rf?' evx':''}" id=evc data-k=${k} style="width:100%;max-width:420px;max-height:85vh;overflow:auto"><div class=big>${EVI.has(k)?`<div class="ic im"><img src="img/events/${k}.webp" alt=""></div>`:`<div class=ic>${gly(e.g)}</div>`}</div><b style="font-size:18px">${e.t}</b>${pid!=null&&U(pid)?`<div class=st>${U(pid).name}</div>`:''}<p style="font-style:italic">${e.l}</p><p style="color:var(--tx)">${x}</p>${r?bcFicha(r):''}${rf?`<div class=row><button class=go onclick="evRf(1)">Aceptar</button><button class=go style="background:#ff8a8a" onclick="evRf(0)">Rechazar</button></div>`:`<button class=go onclick="evOk()">Entendido</button>`}</div>`}
function evOk(){closeM();evNext()}
function evRf(a){closeM();refugee(a)}
setInterval(evNext,1000);
