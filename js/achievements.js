/* achievements.js — Logros de la cuenta (sección Logros del menú de la cuenta): ganar partidas de cada tipo y ganar N partidas. Casillas grises que se iluminan al desbloquearse; al tocar una sale cómo se logra y cuándo se desbloqueó. Cada logro puede llevar su imagen `img/achievements/<clave>.webp` (128×128; si falta, un icono de `GLY`). Textos a aprobar.
 * Lee/escribe: Firebase cuentas/<id>/vg/<idPartida> = {t,s?,a?} (una victoria: ms, clave de semilla y 1 si había rival IA; público, como el resto del perfil, para que otros jugadores vean los logros; lo escribe `achReg` con `acPatch`) y, en el índice de la cuenta (games.js), `w` = ms de una victoria que no se pudo registrar y `achSync` reintenta. Los logros no se guardan: se calculan al leer desde `vg`, así que una victoria no cuenta dos veces y un logro nuevo se aplica a las victorias ya registradas. Variables de módulo: ACHS (logro abierto), ACHI (claves con imagen cargada); nada en S ni localStorage.
 * NO debe: tocar S, definir reglas de juego ni escribir fuera de cuentas/<id>/vg. */
let ACHS='';
const ACHI=new Set(),
/* Qué es ganar */
ACHW='Una victoria es derrotar al Dominio Vorn, o llegar con el Arca a la nueva galaxia y confirmar «Un nuevo comienzo».',
/* Lista de logros: k clave (y de la imagen), n nombre, g icono, col color, q victorias que exige (de las que cumplen f), f filtro de victoria {t,s,a}, d cómo se logra */
achList=()=>[...[1,5,10,25].map(q=>({k:'g'+q,n:q>1?q+' victorias':'Primera victoria',g:'trophy',col:'#e8a86a',q,f:()=>1,d:q>1?`Gana ${q} partidas, de cualquier tipo.`:'Gana una partida, de cualquier tipo.'})),
{k:'sd_std',n:'Victoria estándar',g:'planet',col:'#8fa3c8',q:1,f:w=>!SDK.includes(w.s),d:'Gana una partida sin semilla (Estándar).'},
...SDK.map(k=>{const s=LVP.sd[k];return{k:'sd_'+k,n:'Victoria: '+s.n,g:s.g,col:s.c,q:1,f:w=>w.s===k,d:`Gana una partida con la semilla ${s.n}.`}}),
{k:'rival',n:'Victoria sobre el rival',g:'alien',col:'#ff8a8a',q:1,f:w=>w.a===1,d:'Gana una partida con rival IA.'}];
/* Logros de un conjunto de victorias `vg`: cada uno con `v` (cuántas cumplen) y `t` (ms en que se alcanzó el número exigido, 0 si no) */
function achCalc(vg){const ws=Object.values(vg||{}).sort((a,b)=>a.t-b.t);return achList().map(e=>{const l=ws.filter(e.f);return{...e,v:l.length,t:l.length>=e.q?l[e.q-1].t:0}})}
const achIm=(e,s)=>ACHI.has(e.k)?`<img src="img/achievements/${e.k}.webp" alt="">`:gly(e.g,Math.round(s*.8),e.col),
achDet=e=>`<div class=row style="justify-content:flex-start;gap:12px"><div class="ai${e.t?'':' off'}" style="width:52px;height:52px">${achIm(e,52)}</div><div style="min-width:0"><b>${e.n}</b><span class=st style="display:block">${e.d}</span></div></div><p class=st style="color:${e.t?'#6fcf97':'#e8a86a'}">${e.t?'Desbloqueado el '+new Date(e.t).toLocaleDateString('es-ES',{dateStyle:'long'}):'Sin desbloquear'+(e.q>1?` · llevas ${Math.min(e.v,e.q)} de ${e.q}`:'')}</p>`;
/* Contenido de la sección para unas victorias `vg` (propias hoy; otro jugador, mañana) y el logro abierto `sel` */
function achGrid(vg,sel){const l=achCalc(vg),n=l.filter(e=>e.t).length,w=Object.keys(vg||{}).length,x=l.find(e=>e.k===sel);
return`<p class=st style="margin:0 0 8px"><b>${n}/${l.length}</b> logros · ${w} ${w===1?'victoria':'victorias'}</p><div class="card achc">${x?achDet(x):`<p class=st style="margin:0">Toca un logro para ver cómo se consigue y cuándo lo desbloqueaste.</p><p class=st>${ACHW}</p>`}</div><div class=achg>${l.map(e=>`<button type=button class="ach${e.t?' on':''}${e.k===sel?' sel':''}" onclick="achSel('${e.k}')"><span class=ai>${achIm(e,44)}</span>${e.n}</button>`).join('')}</div>`}
function achView(){if(!ACC||ACD!==key())return typeof FRE!=='undefined'&&FRE?`<p class=st>No se pudieron cargar tus logros.</p><button class=go style="width:auto;padding:10px 18px" onclick="frRetry()">Reintentar</button>`:'<p class=st style="text-align:center">Cargando…</p>';
return`<div id=achb>${achGrid(ACC.vg,ACHS)}</div>`}
/* Repinta en sitio (sin render, para no mover el scroll) */
function achRp(){const e=$('#achb');if(e&&ACC)e.innerHTML=achGrid(ACC.vg,ACHS)}
function achSel(k){ACHS=ACHS===k?'':k;achRp()}
/* Registra la victoria de la partida `g` (semilla `s`, rival `a`, ms `t`) en la cuenta, una sola vez por partida; avisa de los logros nuevos. true si queda registrada */
async function achReg(g,s,a,t){try{if(!ACC||ACD!==key())await acLoad();if(!ACC||ACD!==key()||!ACC.id)return false;if(ACC.vg[g])return true;
const v={t:t||Date.now()};if(SDK.includes(s))v.s=s;if(a===1)v.a=1;const b=new Set(achCalc(ACC.vg).filter(e=>e.t).map(e=>e.k));
if(!await acPatch({[`cuentas/${ACC.id}/vg/${g}`]:v}))return false;
ACC.vg[g]=v;const nw=achCalc(ACC.vg).filter(e=>e.t&&!b.has(e.k));if(nw.length)toast((nw.length>1?'Logros desbloqueados: ':'Logro desbloqueado: ')+nw.map(e=>e.n).join(', '));achRp();return true}catch(e){return false}}
/* Al entrar en la cuenta: reintenta las victorias que no se pudieron registrar (`w` en el índice) y quita la marca */
async function achSync(){try{if(!GIDX)return;const p=Object.entries(GIDX.g).filter(([,x])=>x.w>0);if(!p.length)return;
for(const[g,x]of p)if(!await achReg(g,x.s,x.a,x.w))return;
if(!await glIdx())return;let c=0;for(const[g]of p)if(GIDX.g[g]&&GIDX.g[g].w){delete GIDX.g[g].w;c=1}if(c)await glSave()}catch(e){}}
/* (arranque) prueba qué imágenes existen y repinta al cargar cada una */
achList().forEach(e=>{const i=new Image();i.onload=()=>{ACHI.add(e.k);achRp()};i.src=`img/achievements/${e.k}.webp`});
