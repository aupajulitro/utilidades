/* games.js — Menú de partidas de la cuenta (la cuenta es el código `code`): lista, crear con nombre único, entrar, borrar y volver al menú.
 * Lee/escribe: Firebase colonias/<key>/i (índice {u,g:{id:{n,t}}}); al borrar, quita colonias/<key>/p/<id> (partida, copias y sesión). Variables de módulo: GAME (id de la partida abierta), GIDX (índice), GLB (ocupado); nada en S ni localStorage.
 * NO debe: tocar S salvo dejarla en null al salir, definir reglas de juego ni guardar la partida (lo hace storage.js). */
let GAME='',GIDX=null,GLB=0;
const glOk=k=>/^g[a-z0-9]{6,20}$/.test(k),glUrl=()=>`${DB}/colonias/${key()}/i.json`,
glId=()=>'g'+Array.from(crypto.getRandomValues(new Uint8Array(9)),b=>'abcdefghijklmnopqrstuvwxyz0123456789'[b%36]).join('');
/* Índice de la cuenta: se lee siempre antes de cambiarlo (otro dispositivo pudo tocarlo) */
async function glIdx(){try{const r=await fetch(glUrl());if(!r.ok)return false;let d=san(await r.json());d=d&&typeof d==='object'?d:{};const g={};
if(d.g&&typeof d.g==='object')for(const k in d.g){const x=d.g[k];if(glOk(k)&&x&&typeof x.n==='string'&&x.n.trim())g[k]={n:x.n.slice(0,30),t:Math.max(0,+x.t||0)}}
GIDX={u:typeof d.u==='string'&&g[d.u]?d.u:'',g};return true}catch(e){return false}}
async function glSave(){try{return(await fetch(glUrl(),{method:'PUT',body:JSON.stringify({u:GIDX.u||'',g:GIDX.g})})).ok}catch(e){return false}}
/* Pantalla inicial (la pinta render cuando hay cuenta y no hay partida abierta) */
function glView(){const h=`<div style="text-align:center">${planet(0,130)}</div><h1>Colonias Estelares</h1>`;
if(GAME&&!err)return h+`<p class=st>${escH(st||'Cargando…')}</p>`;
const l=Object.entries(GIDX.g).sort((a,b)=>b[1].t-a[1].t);
return h+'<p class=st>Tus partidas</p>'+(l.length?l.map(([id,x])=>`<div class=card><div class=row><b>${escH(x.n)}</b><span class=st>${x.t?new Date(x.t).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'}):''}</span></div><div style="display:flex;gap:8px;margin-top:8px"><button class=go style="flex:1" onclick="glGo('${id}')">Entrar</button><button class=go style="flex:1;background:#26344f;color:#ff8a8a" onclick="glDelAsk('${id}')">Borrar</button></div></div>`).join(''):'<p class=st>Aún no tienes partidas. Crea la primera.</p>')+`<button class=go style="margin-top:8px" onclick="glNew()">Crear partida</button><button class=go style="margin-top:8px;background:#26344f;color:var(--tx)" onclick="logout()">Salir de la cuenta</button><p class=st>${escH(err)}</p>`}
/* Entrar con el código de cuenta (login y arranque): abre la última partida jugada o, si no hay, el menú */
async function glEnter(c){c=(c||'').trim();if(!c||GLB)return;GLB=1;
try{code=c;localStorage.setItem('je_code',code);GAME='';GIDX=null;S=null;ET=null;dirty=false;err='';st='Cargando…';render();
if(!await glIdx()){err='No se pudo conectar con Firebase. Comprueba las reglas de la base de datos.';render();return}
if(GIDX.u){GAME=GIDX.u;load(code)}else{st='';render()}}finally{GLB=0}}
async function glGo(id){if(GLB)return;GLB=1;
try{if(!await glIdx()){toast('No se pudo conectar con Firebase');return}
if(!GIDX.g[id]){toast('Esa partida ya no existe');render();return}
GIDX.u=id;GIDX.g[id].t=Date.now();await glSave();GAME=id;err='';load(code)}finally{GLB=0}}
/* Crear partida */
function glNew(){const m=$('#md');m.style.display='flex';m.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>Crear partida</b><p class=st>Elige un nombre. Debe ser distinto del de tus otras partidas.</p><input id=gnn maxlength=30 placeholder="Nombre de la partida" autocapitalize=off><div style="display:flex;gap:8px;margin-top:12px"><button class=go style="flex:1;background:#26344f;color:var(--tx)" onclick="closeM()">Cancelar</button><button class=go style="flex:1" onclick="glMake()">Crear</button></div></div>`;setTimeout(()=>{const e=$('#gnn');if(e)e.focus()},50)}
async function glMake(){const n=($('#gnn').value||'').replace(/[<>"'`]/g,'').replace(/\s+/g,' ').trim();if(!n){toast('Escribe un nombre');return}
if(GLB)return;GLB=1;
try{if(!await glIdx()){toast('No se pudo conectar con Firebase');return}
if(Object.values(GIDX.g).some(x=>x.n.toLowerCase()===n.toLowerCase())){toast('Ya tienes una partida con ese nombre');return}
const id=glId();GIDX.g[id]={n,t:Date.now()};GIDX.u=id;
if(!await glSave()){delete GIDX.g[id];toast('No se pudo crear la partida');return}
closeM();GAME=id;err='';load(code)}finally{GLB=0}}
/* Borrar partida: el botón abre la confirmación y glDel hace el borrado */
function glDelAsk(id){const x=GIDX&&GIDX.g[id];if(!x)return;cfOpen({t:'Borrar partida',i:`Se borrará <b>${escH(x.n)}</b> con sus copias de seguridad. No se puede deshacer.`,g:'Borrar',c:'#ff8a8a',f:()=>glDel(id)})}
async function glDel(id){if(GLB)return;GLB=1;
try{if(!await glIdx()){toast('No se pudo conectar con Firebase');return}
const x=GIDX.g[id];if(!x){render();return}
delete GIDX.g[id];if(GIDX.u===id)GIDX.u='';
if(!await glSave()){await glIdx();render();toast('No se pudo borrar la partida');return}
try{await fetch(`${DB}/colonias/${key()}/p/${id}.json`,{method:'DELETE'})}catch(e){}
toast('Partida borrada: '+x.n);render()}finally{GLB=0}}
/* Volver al menú: el botón de la cabecera abre la confirmación; toMenu guarda lo pendiente, suelta la sesión y muestra el menú */
function glBack(){cfOpen({t:'Volver al menú',i:'¿Seguro que quieres volver al menú principal? Se guardará la partida antes de salir.',g:'Volver al menú',f:toMenu})}
const glWait=async()=>{while(SV)await new Promise(r=>setTimeout(r,200))};
async function toMenu(){if(GLB)return;GLB=1;
try{await glWait();if(S&&dirty){await save();await glWait();if(S&&dirty){toast('No se pudo guardar: sigues en la partida');return}}
if(S&&SES.ok&&!SES.out)try{await fetch(seUrl(),{method:'DELETE'})}catch(e){}
S=null;dirty=false;ET=null;if(typeof EVQ!=='undefined')EVQ.length=0;GAME='';err='';st='';render();
if(!await glIdx())err='No se pudo leer tu lista de partidas. Comprueba la conexión.';render()}finally{GLB=0}}
