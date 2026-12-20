/* achievements.js — Logros de la cuenta (sección Logros del menú de la cuenta): ganar partidas de cada tipo y ganar N partidas, y logros de partida (saquear, comerciar, espiar, explorar, completar cada tipo de lugar de interés, civilizar nativos y someter puestos N veces entre todas tus partidas; completar el Arca, el Libro de crónicas, llegar a la nueva galaxia y reunir los artefactos). Casillas grises que se iluminan al desbloquearse; al tocar una sale cómo se logra, cuándo se desbloqueó y los puntos que da. Los puntos de los logros desbloqueados suman el nivel de la cuenta (caja con estrella y barra sobre los logros): subir del nivel N al siguiente cuesta `ACHN`×N puntos. Cada logro puede llevar su imagen `img/achievements/<clave>.webp` (128×128; si falta, un icono de `GLY`). Textos a aprobar.
 * Lee/escribe: Firebase cuentas/<id>/vg/<idPartida> = {t,s?,a?} (una victoria: ms, clave de semilla y 1 si había rival IA; público, como el resto del perfil, para que otros jugadores vean los logros; lo escribe `achReg` con `acPatch`) Firebase cuentas/<id>/pg/<idPartida> = {t,sa?,tr?,sn?,ex?,an?,ru?,re?,ab?,ci?,su?,ar?,gx?,af?,cr?} (foto pública de los marcadores de una partida: saqueos, comercios, espionajes, exploraciones, lugares de interés completados por tipo, civilizaciones y sumisiones con éxito, y 1 si tiene el Arca completa, la llegada a la nueva galaxia, los 12 artefactos o el Libro de crónicas completo; la reescribe `achPg`, como mucho cada 5 min por partida, solo si algo cambió y sin bajar nunca un valor) y, en el índice de la cuenta (games.js), `w` = ms de una victoria que no se pudo registrar y `achSync` reintenta. Los logros no se guardan: se calculan al leer desde `vg` y `pg`, así que una victoria o una partida no cuenta dos veces y un logro nuevo se aplica a lo ya registrado. Variables de módulo: ACHS (logro abierto, por defecto el primero), ACHI (claves con imagen cargada); nada en S ni localStorage.
 * NO debe: escribir en S (solo la lee para la foto de partida), definir reglas de juego ni escribir fuera de cuentas/<id>/vg y /pg. */
let ACHS='g1';
const ACHI=new Set(),
/* Qué es ganar (lo dice la ficha de Primera victoria) */
ACHW='Ganar es derrotar al Dominio Vorn o llegar con el Arca a la nueva galaxia y confirmar «Un nuevo comienzo».',
/* Logros de partida [clave, nombre, icono, color, contador de la foto `pg`, lo que exige, puntos, cómo se logra]: sa saqueos, tr comercios, sn espionajes (sondeos a la IA y exploraciones de puestos rivales), ex exploraciones, an/ru/re/ab anomalías, ruinas, restos y puestos abandonados completados, ci civilizar nativos y su someter puestos con éxito (suman entre todas las partidas); ar Arca completa, gx llegada a la nueva galaxia, af los 12 artefactos y cr Libro de crónicas completo (1 en una sola partida) */
ACHP=[['sa10','Saqueador','raid','#ff8a8a','sa',10,10,'Saquea con éxito 10 veces, sumando todas tus partidas.'],
['sa50','Azote de puestos','raid','#ff8a8a','sa',50,20,'Saquea con éxito 50 veces, sumando todas tus partidas.'],
['sa200','Terror de la galaxia','raid','#ff8a8a','sa',200,30,'Saquea con éxito 200 veces, sumando todas tus partidas.'],
['tr10','Mercader','cargo','#76d6f2','tr',10,10,'Completa 10 comercios, sumando todas tus partidas.'],
['tr50','Magnate del comercio','cargo','#76d6f2','tr',50,20,'Completa 50 comercios, sumando todas tus partidas.'],
['tr200','Rey del mercado','cargo','#76d6f2','tr',200,30,'Completa 200 comercios, sumando todas tus partidas.'],
['sn10','Espía','eye','#b9a2ff','sn',10,10,'Espía con éxito 10 veces, sumando todas tus partidas: explorar un puesto rival o sondear al Dominio Vorn.'],
['sn50','Ojo avizor','eye','#b9a2ff','sn',50,20,'Espía con éxito 50 veces, sumando todas tus partidas: explorar un puesto rival o sondear al Dominio Vorn.'],
['sn200','Maestro espía','eye','#b9a2ff','sn',200,30,'Espía con éxito 200 veces, sumando todas tus partidas: explorar un puesto rival o sondear al Dominio Vorn.'],
['ex25','Explorador','scout','#5be3b0','ex',25,10,'Explora con éxito 25 planetas, zonas o puestos, sumando todas tus partidas.'],
['ex100','Cartógrafo estelar','scout','#5be3b0','ex',100,20,'Explora con éxito 100 planetas, zonas o puestos, sumando todas tus partidas.'],
['ex200','Cartógrafo legendario','scout','#5be3b0','ex',200,30,'Explora con éxito 200 planetas, zonas o puestos, sumando todas tus partidas.'],
['an5','Curioso de anomalías','anomaly','#b9a2ff','an',5,10,'Completa 5 anomalías, sumando todas tus partidas.'],
['an20','Cazador de anomalías','anomaly','#b9a2ff','an',20,20,'Completa 20 anomalías, sumando todas tus partidas.'],
['an50','Maestro de anomalías','anomaly','#b9a2ff','an',50,30,'Completa 50 anomalías, sumando todas tus partidas.'],
['ru5','Explorador de ruinas','city','#e8a86a','ru',5,10,'Completa 5 ruinas, sumando todas tus partidas.'],
['ru20','Arqueólogo','city','#e8a86a','ru',20,20,'Completa 20 ruinas, sumando todas tus partidas.'],
['ru50','Gran arqueólogo','city','#e8a86a','ru',50,30,'Completa 50 ruinas, sumando todas tus partidas.'],
['re5','Rescatador','ship','#8fa3c8','re',5,10,'Completa 5 restos de batalla, sumando todas tus partidas.'],
['re20','Recuperador de restos','ship','#8fa3c8','re',20,20,'Completa 20 restos de batalla, sumando todas tus partidas.'],
['re50','Señor de los restos','ship','#8fa3c8','re',50,30,'Completa 50 restos de batalla, sumando todas tus partidas.'],
['ab5','Buscador de puestos','cargo','#76d6f2','ab',5,10,'Completa 5 puestos abandonados, sumando todas tus partidas.'],
['ab20','Rastreador de puestos','cargo','#76d6f2','ab',20,20,'Completa 20 puestos abandonados, sumando todas tus partidas.'],
['ab50','Dueño de lo abandonado','cargo','#76d6f2','ab',50,30,'Completa 50 puestos abandonados, sumando todas tus partidas.'],
['ci5','Primeros contactos','native','#b57bff','ci',5,10,'Civiliza con éxito a los nativos de 5 planetas, sumando todas tus partidas.'],
['ci20','Civilizador','native','#b57bff','ci',20,20,'Civiliza con éxito a los nativos de 20 planetas, sumando todas tus partidas.'],
['ci50','Madre de pueblos','native','#b57bff','ci',50,30,'Civiliza con éxito a los nativos de 50 planetas, sumando todas tus partidas.'],
['su5','Mano de hierro','puppet','#5be3b0','su',5,10,'Somete con éxito 5 puestos rivales, sumando todas tus partidas.'],
['su15','Señor de vasallos','puppet','#5be3b0','su',15,20,'Somete con éxito 15 puestos rivales, sumando todas tus partidas.'],
['su40','Soberano de puestos','puppet','#5be3b0','su',40,30,'Somete con éxito 40 puestos rivales, sumando todas tus partidas.'],
['arca','Arca completa','ark','#e8a86a','ar',1,20,'Completa las seis partes del Arca en una partida.'],
['gal','Hacia el horizonte','planet','#76d6f2','gx',1,20,'Llega con el Arca a la nueva galaxia en una partida.'],
['art','Coleccionista','relic','#76d6f2','af',1,20,'Reúne los doce artefactos en una partida.'],
['cr','Cronista','chron','#e8a86a','cr',1,20,'Completa el Libro de crónicas de una partida. Con rival IA incluye la caída del Dominio Vorn; sin rival, no hace falta esa página.']],
/* Lista de logros: k clave (y de la imagen), n nombre, g icono, col color, q victorias que exige (de las que cumplen f), p puntos que da (10 los de modificadores; 10, 20, 30 y 40 los de ganar N), f filtro de victoria {t,s,a}, d cómo se logra */
achList=()=>[...[1,5,10,25].map((q,i)=>({k:'g'+q,n:q>1?q+' victorias':'Primera victoria',g:'trophy',col:'#e8a86a',q,f:()=>1,p:10*(i+1),d:q>1?`Gana ${q} partidas, de cualquier tipo.`:'Gana una partida, de cualquier tipo. '+ACHW})),
{k:'sd_std',n:'Victoria estándar',g:'planet',col:'#8fa3c8',q:1,p:10,f:w=>!SDK.includes(w.s),d:'Gana una partida sin semilla (Estándar).'},
...SDK.map(k=>{const s=LVP.sd[k];return{k:'sd_'+k,n:'Victoria: '+s.n,g:s.g,col:s.c,q:1,p:10,f:w=>w.s===k,d:`Gana una partida con la semilla ${s.n}.`}}),
{k:'rival',n:'Victoria sobre el rival',g:'alien',col:'#ff8a8a',q:1,p:10,f:w=>w.a===1,d:'Gana una partida con rival IA.'},
...ACHP.map(([k,n,g,col,s,q,p,d])=>({k,n,g,col,s,q,p,d}))];
/* Logros de un conjunto de victorias `vg` y de fotos de partida `pg` (por defecto, las del mismo perfil, `ACPG`): cada uno con `v` (cuántas victorias cumplen, o lo sumado entre las partidas) y `t` (ms en que se alcanzó el número exigido, 0 si no; en los de partida, la hora de la foto que lo completó) */
function achCalc(vg,pg){const ws=Object.values(vg||{}).sort((a,b)=>a.t-b.t),ps=Object.values(pg||ACPG.get(vg)||{}).sort((a,b)=>a.t-b.t);return achList().map(e=>{if(e.s){let v=0,t=0;for(const x of ps){v+=x[e.s]||0;if(!t&&v>=e.q)t=x.t}return{...e,v,t}}const l=ws.filter(e.f);return{...e,v:l.length,t:l.length>=e.q?l[e.q-1].t:0}})}
const achIm=(e,s)=>ACHI.has(e.k)?`<img src="img/achievements/${e.k}.webp" alt="">`:gly(e.g,Math.round(s*.8),e.col),
achDet=e=>`<div class=row style="justify-content:flex-start;gap:12px"><div class="ai${e.t?'':' off'}" style="width:52px;height:52px">${achIm(e,52)}</div><div style="min-width:0"><b>${e.n}</b><span class=glf style="color:#e8a86a;margin-left:8px">${e.p} puntos</span><span class=st style="display:block">${e.d}</span></div></div><p class=st style="color:${e.t?'#6fcf97':'#e8a86a'}">${e.t?'Desbloqueado el '+new Date(e.t).toLocaleDateString('es-ES',{dateStyle:'long'}):'Sin desbloquear'+(e.q>1?` · llevas ${Math.min(e.v,e.q)} de ${e.q}`:'')}</p>`;
/* Nivel de la cuenta: pasar del nivel N al N+1 cuesta ACHN×N puntos (10, 20, 30…), así que el nivel L empieza en ACHN×L×(L−1)/2 puntos (nivel 2: 10, 3: 30, 4: 60, 5: 100, 6: 150…); no tiene tope. `achLv(p)` da el nivel `L`, los puntos hechos del nivel `i` y los que pide `n` */
const ACHN=10,achCum=L=>ACHN*L*(L-1)/2,achPt=l=>l.reduce((a,e)=>a+(e.t?e.p:0),0);
function achLv(p){let L=1;while(p>=achCum(L+1))L++;return{p,L,i:p-achCum(L),n:ACHN*L}}
/* Nivel de la cuenta con esas victorias, y la estrella ámbar con el nivel dentro (como la de la caja de Logros, de `s` px) que se pinta junto al nombre de un jugador; sin nivel (todavía sin cargar) da '' o, con `ph`, un hueco del mismo tamaño para que la fila no se mueva */
const achOf=vg=>achLv(achPt(achCalc(vg))).L,achSt=(L,s,ph)=>{s=s||34;const w=`style="width:${s}px;height:${s}px"`;return L?`<span class=lvs title="Nivel ${L}" ${w}>${gly('star',s,'#e8a86a')}<b style="font-size:${Math.round(s*(L>99?.26:L>9?.32:.38))}px">${L}</b></span>`:ph?`<span class=lvs ${w}></span>`:''};
/* Caja de puntos y nivel: estrella ámbar con el nivel, puntos y barra del nivel actual */
const achBx=l=>{const v=achLv(achPt(l));return`<div class="card achs"><div class=achl>${gly('star',52,'#e8a86a')}<b>${v.L}</b></div><div style="min-width:0;flex:1"><b>${v.p} puntos</b><div class=achp><i style="width:${Math.round(v.i/v.n*100)}%"></i></div><span class=st style="display:block">${v.i} / ${v.n} para el nivel ${v.L+1}</span></div></div>`};
/* Contenido de la sección para unas victorias `vg` (propias hoy; otro jugador, mañana) y el logro abierto `sel` */
function achGrid(vg,sel){const l=achCalc(vg),x=l.find(e=>e.k===sel)||l[0];
return`${achBx(l)}<div class="card achc">${achDet(x)}</div><div class=achg>${l.map(e=>`<button type=button class="ach${e.t?' on':''}${e.k===x.k?' sel':''}" onclick="achSel('${e.k}')"><span class=ai>${achIm(e,44)}</span>${e.n}</button>`).join('')}</div>`}
function achView(){if(!ACC||ACD!==key())return typeof FRE!=='undefined'&&FRE?`<p class=st>No se pudieron cargar tus logros.</p><button class=go style="width:auto;padding:10px 18px" onclick="frRetry()">Reintentar</button>`:'<p class=st style="text-align:center">Cargando…</p>';
return`<div id=achb>${achGrid(ACC.vg,ACHS)}</div>`}
/* Repinta en sitio (sin render, para no mover el scroll; conserva el de la cuadrícula, que es lo único que se desplaza: la caja de nivel y la ficha quedan fijas arriba) */
function achRp(){const e=$('#achb');if(e&&ACC){const g=e.querySelector('.achg'),y=g?g.scrollTop:0;e.innerHTML=achGrid(ACC.vg,ACHS);const n=e.querySelector('.achg');if(n)n.scrollTop=y}}
function achSel(k){ACHS=k;achRp()}
/* Registra la victoria de la partida `g` (semilla `s`, rival `a`, ms `t`) en la cuenta, una sola vez por partida; avisa de los logros nuevos. true si queda registrada */
async function achReg(g,s,a,t){try{if(!ACC||ACD!==key())await acLoad();if(!ACC||ACD!==key()||!ACC.id)return false;if(ACC.vg[g])return true;
const v={t:t||Date.now()};if(SDK.includes(s))v.s=s;if(a===1)v.a=1;const l0=achCalc(ACC.vg),b=new Set(l0.filter(e=>e.t).map(e=>e.k)),n0=achLv(achPt(l0)).L;
if(!await acPatch({[`cuentas/${ACC.id}/vg/${g}`]:v}))return false;
ACC.vg[g]=v;const l1=achCalc(ACC.vg),nw=l1.filter(e=>e.t&&!b.has(e.k)),n1=achLv(achPt(l1)).L;if(nw.length)toast((nw.length>1?'Logros desbloqueados: ':'Logro desbloqueado: ')+nw.map(e=>e.n).join(', ')+(n1>n0?` · Subes al nivel ${n1}`:''));achRp();return true}catch(e){return false}}
/* Foto de la partida abierta: contadores de `S.cnt` y hitos (Arca, nueva galaxia, 12 artefactos); solo los mayores que 0 */
const achSn=()=>{const c=S.cnt||{},o={};[['sa','sac'],['tr','trd'],['sn','snd'],['ex','exp'],['an','pan'],['ru','pru'],['re','pre'],['ab','pab'],['ci','civ'],['su','sub']].forEach(([k,n])=>{const v=Math.min(1e6,Math.floor(+c[n]||0));if(v>0)o[k]=v});if(S.ark&&arkDone())o.ar=1;if(S.gx&&S.gx.a>=1)o.gx=1;if(S.af&&S.af.length>=12)o.af=1;if(typeof crOrd==='function'&&crOrd().length>=crTot())o.cr=1;return o},APT={};
/* Escribe la foto de la partida abierta en `cuentas/<id>/pg/<idPartida>`: la llama `save` (como mucho cada 5 min por partida) y `toMenu` (con `f`, sin espera); solo si algo cambió y sin bajar ningún valor (una copia restaurada no quita logros); avisa de los logros nuevos */
async function achPg(f){try{const g=GAME;if(!S||!g||!ACC||ACD!==key()||!ACC.id)return;const now=Date.now();if(!f&&now-(APT[g]||0)<3e5)return;
if(!ACC.pg){ACC.pg={};ACPG.set(ACC.vg,ACC.pg)}const o=ACC.pg[g]||{},n=achSn();for(const k in o)if(k!=='t')n[k]=Math.max(n[k]||0,o[k]);const ks=Object.keys(n);if(!ks.length||ks.every(k=>n[k]===o[k]))return;
APT[g]=now;n.t=now;const l0=achCalc(ACC.vg),b=new Set(l0.filter(e=>e.t).map(e=>e.k)),n0=achLv(achPt(l0)).L;
if(!await acPatch({[`cuentas/${ACC.id}/pg/${g}`]:n}))return;
ACC.pg[g]=n;const l1=achCalc(ACC.vg),nw=l1.filter(e=>e.t&&!b.has(e.k)),n1=achLv(achPt(l1)).L;if(nw.length)toast((nw.length>1?'Logros desbloqueados: ':'Logro desbloqueado: ')+nw.map(e=>e.n).join(', ')+(n1>n0?` · Subes al nivel ${n1}`:''));achRp()}catch(e){}}
/* Al entrar en la cuenta: reintenta las victorias que no se pudieron registrar (`w` en el índice) y quita la marca */
async function achSync(){try{if(!GIDX)return;const p=Object.entries(GIDX.g).filter(([,x])=>x.w>0);if(!p.length)return;
for(const[g,x]of p)if(!await achReg(g,x.s,x.a,x.w))return;
if(!await glIdx())return;let c=0;for(const[g]of p)if(GIDX.g[g]&&GIDX.g[g].w){delete GIDX.g[g].w;c=1}if(c)await glSave()}catch(e){}}
/* (arranque) prueba qué imágenes existen y repinta al cargar cada una */
achList().forEach(e=>{const i=new Image();i.onload=()=>{ACHI.add(e.k);achRp()};i.src=`img/achievements/${e.k}.webp`});
