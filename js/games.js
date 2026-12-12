/* games.js — Acceso (crear cuenta / entrar) y menú de partidas de la cuenta (la cuenta es el código `code`): lista con iconos (entrar, copias, borrar), crear con nombre único y volver al menú.
 * Lee/escribe: Firebase colonias/<key>/i (índice {u,g:{id:{n,t}}}; crear cuenta lo escribe vacío con if-match null_etag); al borrar, quita colonias/<key>/p/<id> (partida, copias y sesión). Variables de módulo: GAME (id de la partida abierta), GIDX (índice), GLB (ocupado), LGM (acceso: '' sin elegir, 'e' entrar, 'c' crear), LGC (código escrito), GLE (código a la vista); nada en S ni localStorage.
 * NO debe: tocar S salvo dejarla en null al salir, definir reglas de juego ni guardar la partida (lo hace storage.js). */
let GAME='',GIDX=null,GLB=0,LGM='',LGC='',GLE=0;
const glOk=k=>/^g[a-z0-9]{6,20}$/.test(k),glUrl=c=>`${DB}/colonias/${key(c)}/i.json`,
glId=()=>'g'+Array.from(crypto.getRandomValues(new Uint8Array(9)),b=>'abcdefghijklmnopqrstuvwxyz0123456789'[b%36]).join('');
/* Índice de la cuenta: se lee siempre antes de cambiarlo (otro dispositivo pudo tocarlo) */
async function glIdx(){try{const r=await fetch(glUrl());if(!r.ok)return false;let d=san(await r.json());d=d&&typeof d==='object'?d:{};const g={};
if(d.g&&typeof d.g==='object')for(const k in d.g){const x=d.g[k];if(glOk(k)&&x&&typeof x.n==='string'&&x.n.trim())g[k]={n:x.n.slice(0,30),t:Math.max(0,+x.t||0)};if(SDK.includes(x.s))g[k].s=x.s}
GIDX={u:typeof d.u==='string'&&g[d.u]?d.u:'',g};return true}catch(e){return false}}
async function glSave(){try{return(await fetch(glUrl(),{method:'PUT',body:JSON.stringify({u:GIDX.u||'',g:GIDX.g})})).ok}catch(e){return false}}
/* Acceso: dos caminos explícitos, Entrar y Crear cuenta; la cuenta debe existir para entrar y no existir para crearla */
const glPl=()=>`<div class=lgp>${planet(0,150)}</div>`,
glHd=()=>`<div class=lg><img class=lgi src="img/login/hero.webp" alt="" onerror="this.outerHTML=glPl()"><h1>Colonias Estelares</h1></div>`,
glEr=()=>err?`<p class=st style="color:#ff8a8a;text-align:center">${escH(err)}</p>`:'';
function glLogView(){if(code&&!err)return glHd()+`<p class=st style="text-align:center">${escH(st||'Cargando…')}</p>`;
const c=LGM==='c',v=escH(LGC||code);
if(!LGM)return glHd()+`<p class=st style="text-align:center">¿Qué quieres hacer?</p><div class=lgc><button type=button onclick="glMode('e')">${gly('enter',28,'#5be3b0')}<div><b>Entrar en mi cuenta</b><span class=st>Ya tengo un código de cuenta</span></div></button><button type=button onclick="glMode('c')">${gly('user',28,'#e8a86a')}<div><b>Crear una cuenta nueva</b><span class=st>Aún no tengo cuenta</span></div></button></div>`+glEr();
return glHd()+`<div class=lgt><button type=button class="${c?'':'on'}" onclick="glMode('e')">Entrar</button><button type=button class="${c?'on':''}" onclick="glMode('c')">Crear cuenta</button></div><p class=st style="text-align:center">${c?'Elige el código de tu cuenta nueva. Es la llave: quien lo conozca podrá entrar, así que usa uno largo.':'Escribe el código de tu cuenta para ver tus partidas.'}</p><input id=cd placeholder="Código de la cuenta" value="${v}" maxlength=40 ${c?'oninput="cdHint()" ':''}onkeydown="if(event.key==='Enter')glLogin()" autocapitalize=off autocomplete=off>${c?`<p class=st id=cdw style="color:#f2c94c">${cdWeak(v)?'Código corto: cualquiera podría adivinarlo y entrar en tu cuenta. Usa uno largo.':''}</p>`:''}<button class=go onclick="glLogin()">${c?'Crear cuenta':'Entrar'}</button>${c?'<button class=go style="margin-top:8px;background:#26344f;color:var(--tx)" onclick="cdGen()">Generar un código largo</button>':''}`+glEr()}
function glMode(m){const e=$('#cd');if(e)LGC=e.value;LGM=m;err='';render()}
/* Existe la cuenta? true / false; null si no se pudo leer */
async function glHas(c){try{const r=await fetch(glUrl(c));return r.ok?(await r.json())!==null:null}catch(e){return null}}
async function glLogin(){const e=$('#cd'),c=(e?e.value:'').trim();if(!c){toast('Escribe el código de la cuenta');return}
if(GLB)return;GLB=1;LGC=c;err='';let ok=0;const ya='Esa cuenta ya existe. Si es tuya, elige «Entrar».';
try{const x=await glHas(c);
if(x===null)err='No se pudo conectar con Firebase. Comprueba las reglas de la base de datos.';
else if(LGM==='c'){if(x)err=ya;else{const r=await fetch(glUrl(c),{method:'PUT',headers:{'if-match':'null_etag'},body:JSON.stringify({u:''})});if(r.ok)ok=1;else err=r.status===412?ya:'No se pudo crear la cuenta.'}}
else if(!x)err='Esa cuenta no existe. Si quieres una nueva, elige «Crear cuenta».';else ok=1}
catch(z){err='No se pudo conectar con Firebase. Comprueba las reglas de la base de datos.'}
finally{GLB=0}
if(ok)glEnter(c);else render()}
/* Menú de partidas (lo pinta render cuando hay cuenta y no hay partida abierta) */
function glEye(){GLE=GLE?0:1;render()}
function glView(){const h=glHd();
if(GAME&&!err)return h+`<p class=st style="text-align:center">${escH(st||'Cargando…')}</p>`;
const l=Object.entries(GIDX.g).sort((a,b)=>b[1].t-a[1].t),m=GLE||code.length<=4?code:code.slice(0,4)+'•'.repeat(Math.min(code.length-4,10)),
b=(c,ic,lb,f)=>`<button type=button class="gib ${c}" aria-label="${lb}" title="${lb}" onclick="${f}">${gly(ic,22)}</button>`;
return h+`<div class=card><div class=row style="justify-content:flex-start;gap:10px">${gly('user',26,'#8fa3c8')}<div style="min-width:0"><div class=st>Cuenta</div><b onclick="glEye()" style="cursor:pointer;word-break:break-all">${escH(m)}</b></div></div><p class=st style="margin:6px 0 0">Toca el código para ${GLE?'ocultarlo':'verlo'}.</p></div><p class=st>Tus partidas</p>`
+(l.length?l.map(([id,x])=>`<div class="card glr"><div class=row><div class=gln><b>${escH(x.n)}</b><span class=st>${x.t?'Última vez: '+new Date(x.t).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'}):''}</span>${SDK.includes(x.s)?`<span class=st style="color:${LVP.sd[x.s].c}">${LVP.sd[x.s].n}</span>`:''}</div><div class=gla>${b('ok','enter','Entrar',`glGo('${id}')`)}${b('','backup','Copias de seguridad',`openBk('${id}')`)}${b('rd','trash','Borrar',`glDelAsk('${id}')`)}</div></div></div>`).join(''):'<p class=st>Aún no tienes partidas. Crea la primera.</p>')
+`<button class=go style="margin-top:8px" onclick="glNew()">${gly('plus',18)}Crear partida</button><button class=go style="margin-top:8px;background:#26344f;color:var(--tx)" onclick="logout()">${gly('logout',18)}Salir de la cuenta</button>${glEr()}`}
/* Entrar con el código de cuenta (login y arranque): abre la última partida jugada o, si no hay, el menú */
async function glEnter(c){c=(c||'').trim();if(!c||GLB)return;GLB=1;
try{code=c;localStorage.setItem('je_code',code);GAME='';GIDX=null;S=null;ET=null;dirty=false;err='';GLE=0;st='Cargando…';render();
if(!await glIdx()){err='No se pudo conectar con Firebase. Comprueba las reglas de la base de datos.';LGM='e';LGC=c;render();return}
if(GIDX.u){GAME=GIDX.u;load(code)}else{st='';render()}}finally{GLB=0}}
async function glGo(id){if(GLB)return;GLB=1;
try{if(!await glIdx()){toast('No se pudo conectar con Firebase');return}
if(!GIDX.g[id]){toast('Esa partida ya no existe');render();return}
GIDX.u=id;GIDX.g[id].t=Date.now();await glSave();GAME=id;err='';load(code)}finally{GLB=0}}
/* Crear partida */
let GSD='';
function glSdH(){const o=[['','Estándar','#8fa3c8','Las reglas de siempre.'],...SDK.map(k=>[k,LVP.sd[k].n,LVP.sd[k].c,LVP.sd[k].d])],x=o.find(e=>e[0]===GSD);
return`<div style="display:flex;flex-wrap:wrap;gap:6px">${o.map(e=>`<button type=button class=go style="flex:1 1 40%;margin:0;background:#26344f;color:${e[2]};border:2px solid ${e[0]===GSD?e[2]:'transparent'}" onclick="glSd('${e[0]}')">${e[1]}</button>`).join('')}</div><p class=st style="margin:6px 0 0">${x[3]}</p>`}
function glSd(k){GSD=SDK.includes(k)?k:'';$('#gsd').innerHTML=glSdH()}
function glNew(){GSD='';const m=$('#md');m.style.display='flex';m.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>Crear partida</b><p class=st>Elige un nombre. Debe ser distinto del de tus otras partidas.</p><input id=gnn maxlength=30 placeholder="Nombre de la partida" autocapitalize=off><p class=st style="margin:10px 0 4px">Semilla (no se puede cambiar después)</p><div id=gsd>${glSdH()}</div><div style="display:flex;gap:8px;margin-top:12px"><button class=go style="flex:1;background:#26344f;color:var(--tx)" onclick="closeM()">Cancelar</button><button class=go style="flex:1" onclick="glMake()">Crear</button></div></div>`;setTimeout(()=>{const e=$('#gnn');if(e)e.focus()},50)}
async function glMake(){const n=($('#gnn').value||'').replace(/[<>"'`]/g,'').replace(/\s+/g,' ').trim();if(!n){toast('Escribe un nombre');return}
if(GLB)return;GLB=1;
try{if(!await glIdx()){toast('No se pudo conectar con Firebase');return}
if(Object.values(GIDX.g).some(x=>x.n.toLowerCase()===n.toLowerCase())){toast('Ya tienes una partida con ese nombre');return}
const id=glId();GIDX.g[id]={n,t:Date.now()};if(GSD)GIDX.g[id].s=GSD;GIDX.u=id;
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
