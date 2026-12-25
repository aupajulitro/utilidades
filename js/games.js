/* games.js — Acceso (crear cuenta / entrar) y menú de partidas de la cuenta (la cuenta es el uid de Firebase Auth, `code`): lista con iconos (entrar, copias, borrar), crear con nombre único y volver al menú.
 * Lee/escribe: Firebase colonias/<uid>/i (índice {u,g:{id:{n,t,s?,f?,w?}}}, f = partida finalizada, w = ms de una victoria aún sin registrar en la cuenta; sin nodo, la cuenta no tiene partidas); al borrar, quita colonias/<key>/p/<id> (partida, copias y sesión). Variables de módulo: GAME (id de la partida abierta), GIDX (índice), GLB (ocupado), LGM (acceso: '' sin elegir, 'e' entrar, 'c' crear), LGC (correo escrito), GSC (sección del menú de cuenta: p Partidas, a Amigos, m Mensajes, l Logros), GFQ/GFE/GFT (búsqueda por nombre, pestaña de estado y filtros de Partidas, definidos en GFL); nada en S ni localStorage.
 * NO debe: tocar S salvo dejarla en null al salir, definir reglas de juego ni guardar la partida (lo hace storage.js). */
let GAME='',GIDX=null,GLB=0,LGM='',LGC='',GSC='p';
const glOk=k=>/^g[a-z0-9]{6,20}$/.test(k),glUrl=c=>`${DB}/colonias/${key(c)}/i.json`,
glId=()=>'g'+Array.from(crypto.getRandomValues(new Uint8Array(9)),b=>'abcdefghijklmnopqrstuvwxyz0123456789'[b%36]).join('');
/* Índice de la cuenta: se lee siempre antes de cambiarlo (otro dispositivo pudo tocarlo) */
async function glIdx(){try{const r=await authFetch(glUrl());if(!r.ok)return false;let d=san(await r.json());d=d&&typeof d==='object'?d:{};const g={};
if(d.g&&typeof d.g==='object')for(const k in d.g){const x=d.g[k];if(glOk(k)&&x&&typeof x.n==='string'&&x.n.trim())g[k]={n:x.n.slice(0,30),t:Math.max(0,+x.t||0)};if(SDK.includes(x.s))g[k].s=x.s;if(g[k]&&x.f===1)g[k].f=1;if(g[k]&&x.a===1)g[k].a=1;if(g[k]&&x.cb===1)g[k].cb=1;if(g[k]&&x.nw===1)g[k].nw=1;if(g[k]&&scOk(x.e))g[k].e=x.e;if(g[k]&&tuOk(x.tu))g[k].tu=x.tu;if(g[k]&&+x.w>0)g[k].w=Math.floor(+x.w);if(g[k]&&(x.v==='i'||x.v==='a'))g[k].v=x.v}
GIDX={u:typeof d.u==='string'&&g[d.u]?d.u:'',g};return true}catch(e){return false}}
async function glSave(){try{return(await authFetch(glUrl(),{method:'PUT',body:JSON.stringify({u:GIDX.u||'',g:GIDX.g})})).ok}catch(e){return false}}
/* Acceso: dos caminos explícitos, Entrar y Crear cuenta (pestañas bajo el título, con huecos de altura fija); la cuenta debe existir para entrar y no existir para crearla */
const glPl=()=>`<div class=lgp>${planet(0,150)}</div>`,
glHd=()=>`<div class=lg><img class=lgi src="img/login/hero.webp" alt="" onerror="this.outerHTML=glPl()"><h1>Colonias Estelares</h1></div>`,
/* Cabecera del menú de la cuenta: imagen y título a la izquierda, Salir a la derecha; sin imagen, no se pinta */
glMh=()=>`<div class=gmh><img class="lgi lgm" src="img/login/hero.webp" alt="" onerror="this.remove()"><h1>Colonias Estelares</h1><button type=button class=gso onclick="logout()" title="Salir de la cuenta">${gly('logout',18)}Salir</button></div>`,
/* Campo de búsqueda con ✕ para vaciarlo (CSS la oculta sin texto): `i` id, `p` placeholder, `v` valor, `f` función de oninput, `x` atributos extra */
glIn=(i,p,v,f,x)=>`<div class=inw><input id=${i} placeholder="${p}" value="${escH(v)}" oninput="${f}(this.value)" autocapitalize=off autocomplete=off ${x||''}><button type=button class=inx aria-label="Vaciar" title="Vaciar" onpointerdown="event.preventDefault()" onclick="glClr('${i}')">${gly('close',14)}</button></div>`,
glCg=()=>`<p class=st style="text-align:center;margin:40vh 0 0">${escH(st||'Cargando…')}</p>`,
glEr=()=>err?`<p class=st style="color:#ff8a8a;text-align:center">${escH(err)}</p>`:'';
/* Vacía un campo de glIn, repinta lo que filtra (dispara su oninput) y le devuelve el foco */
function glClr(i){const e=$('#'+i);if(!e)return;e.value='';e.dispatchEvent(new Event('input'));e.focus()}
function glLogView(){if((code||AUB)&&!err)return glCg();
const m=LGM,c=m==='c',hd=m?'':'visibility:hidden',dis=m?'':' disabled',tx=!m?'Elige arriba qué quieres hacer: entrar en tu cuenta o crear una nueva.':c?'Crea tu cuenta con tu correo y una contraseña. Te enviaremos un enlace para verificar el correo.':'Entra con tu correo y tu contraseña.',kd='onkeydown="if(event.key===\'Enter\')glLogin()"';
return`<div class=lgw>${glHd()}<div class=lgt><button type=button class="${m==='e'?'on':''}" onclick="glMode('e')">${gly('enter',18,'#5be3b0')}Entrar</button><button type=button class="${c?'on':''}" onclick="glMode('c')">${gly('user',18,'#e8a86a')}Crear cuenta</button></div><p class="st lgs">${tx}</p><input id=cd type=email placeholder="Correo electrónico" value="${escH(LGC)}" maxlength=100 style="${hd}"${dis} autocapitalize=off autocomplete=email><input id=cp1 type=password placeholder="Contraseña" maxlength=100 style="${hd}"${dis} autocomplete="${c?'new-password':'current-password'}" ${c?'':kd}><input id=cp2 type=password placeholder="Repite la contraseña" maxlength=100 style="${c?'':'visibility:hidden'}"${c?'':' disabled tabindex=-1'} autocomplete=new-password ${c?kd:''}><button type=button class=lgd style="${m==='e'?'':'visibility:hidden'}"${m==='e'?'':' disabled tabindex=-1'} onclick="auForgot()">${gly('lock',22,'#8fa3c8')}¿Has olvidado tu contraseña?</button><p class="st lgs" style="color:#8fa3c8">${c?'Mínimo 8 caracteres.':''}</p><button class=go style="${hd}"${dis} onclick="glLogin()">${c?'Crear cuenta':'Entrar'}</button><div class=lge>${glEr()}</div></div>`}
function glMode(m){const e=$('#cd');if(e)LGC=e.value;LGM=m;err='';render()}
async function glLogin(){const e=$('#cd'),a=$('#cp1'),b=$('#cp2'),em=(e?e.value:'').trim().toLowerCase(),pw=a?a.value:'',c=LGM==='c';
if(!em||!pw){toast('Escribe el correo y la contraseña');return}
if(!auMail(em)){toast('Escribe un correo válido');return}
if(c){if(pw.length<8){toast('La contraseña debe tener 8 caracteres o más');return}if(pw!==(b?b.value:'')){toast('Las contraseñas no coinciden');return}}
if(GLB)return;GLB=1;LGC=em;err='';let ok=0;
try{const r=await(c?auSignUp(em,pw):auSignIn(em,pw));if(r.e)err=r.e;else ok=1}finally{GLB=0}
if(ok)auAfter(c);else render()}
/* Menú de la cuenta (lo pinta render cuando hay cuenta y no hay partida abierta): cabecera con Salir y tarjeta con su nombre público (sin nombre, solo se ve la pantalla «Elige tu nombre»), secciones siempre visibles (GSS, estado GSC) y el contenido de la elegida; Partidas, Amigos (friends.js), Mensajes (messages.js) y Logros (achievements.js) */
const GSS=[['p','Partidas','planet','#8fa3c8'],['a','Amigos','friends'],['m','Mensajes','msg'],['l','Logros','trophy']],
GST={p:'Tus partidas',a:'Tus amigos',l:'Tus logros',m:'Tus mensajes'};
function glSec(k){if(GSS.some(s=>s[0]===k)){GSC=k;if(k!=='a')FRC={};render();if(k==='a'||k==='m'||k==='l')frInit()}}
/* Partidas del menú: las del tutorial no salen (se entra desde tutorial.js) */
const glG=()=>Object.entries(GIDX.g).filter(([,x])=>!x.tu),glV=()=>glG().map(e=>e[1]);
function glList(){const all=glV(),es=glEs(),l=glG().filter(([,x])=>glSt(x,es)&&glFl(x)).sort((a,b)=>b[1].t-a[1].t),b=(c,ic,lb,f)=>`<button type=button class="gib ${c}" aria-label="${lb}" title="${lb}" onclick="${f}">${gly(ic,18)}</button>`;
return l.length?l.map(([id,x])=>{const q=scOk(x.e)?SCN[x.e]:SDK.includes(x.s)?LVP.sd[x.s]:0;return`<div class="card glr"><div class=row><div class=gln><div class=gnl><b>${escH(x.n)}</b><span class="glf ${x.f?'fi':'en'}">${x.f?'Finalizada':'En curso'}</span>${x.a?`<span class=glf style="color:#ff8a8a">${gly('alien',12)} Rival IA</span>`:''}${x.nw?`<span class=glf style="color:#e8a86a">${gly('ark',12)} Solo el Arca da la victoria</span>`:''}${x.cb?`<span class=glf style="color:#b9a2ff">${gly('culture',12)} Mercado de cultura</span>`:''}</div><span class="st glt">${x.t?`<span>${new Date(x.t).toLocaleString('es-ES',{dateStyle:'short',timeStyle:'short'})}</span>`:''}${q?`<span style="color:${q.c}">${gly(q.g,12)} ${q.n}</span>`:''}</span></div><div class=gla>${b('ok','enter','Entrar',`glGo('${id}')`)}${b('','backup','Copias de seguridad',`openBk('${id}')`)}${b('rd','trash','Borrar',`glDelAsk('${id}')`)}</div></div></div>`}).join(''):`<p class=st>${!all.length?'Aún no tienes partidas. Crea la primera.':GFQ.trim()||glNf()?'Ninguna partida coincide con la búsqueda o los filtros.':es==='fi'?'Aún no tienes partidas finalizadas.':'No tienes partidas en curso.'}</p>`}
/* Buscador, estado y filtros de Partidas (solo de sesión): GFQ texto; GFE pestaña de estado ('en', 'fi', 'all'; '' = automática: En curso si hay alguna y, si no, Todas); GFT opciones marcadas {grupo:{opción:true}}. Dentro de un grupo vale cualquiera (o) y entre grupos hace falta cumplir todos (y). Un filtro nuevo es una entrada más en GFL: k grupo, n nombre, g icono, v valor de una partida, o() opciones [valor,nombre,icono,color]. Todo se actualiza en sitio, sin render, para no perder el foco */
let GFQ='',GFE='',GFT={};
const GFL=[{k:'s',n:'Semilla',g:'dice',v:x=>SDK.includes(x.s)?x.s:'std',o:()=>[['std','Estándar','planet','#8fa3c8'],...SDK.map(k=>[k,LVP.sd[k].n,LVP.sd[k].g,LVP.sd[k].c])]},
{k:'r',n:'Rival',g:'raid',v:x=>x.a?'c':'s',o:()=>[['c','Rival IA','alien','#ff8a8a'],['s','Sin rival','user','#8fa3c8']]},
{k:'n',n:'Victoria contra la IA',g:'ark',v:x=>!x.a?'':x.nw?'n':'s',o:()=>[['s','Derrotarla gana','alien','#ff8a8a'],['n','Solo el Arca','ark','#e8a86a']]},
{k:'c',n:'Mercado de cultura',g:'culture',v:x=>x.cb?'c':'s',o:()=>[['c','Con mercado','culture','#b9a2ff'],['s','Sin mercado','user','#8fa3c8']]}],
glOn=k=>Object.keys(GFT[k]||{}).filter(v=>GFT[k][v]),
glNf=()=>GFL.reduce((n,f)=>n+glOn(f.k).length,0),
/* ¿Pasa la búsqueda y los filtros? `sin` = grupo que no se mira (para contar sus opciones) */
glFl=(x,sin)=>{const q=GFQ.trim().toLowerCase();return(!q||x.n.toLowerCase().includes(q))&&GFL.every(f=>{const s=f.k===sin?[]:glOn(f.k);return!s.length||s.includes(f.v(x))})},
glSt=(x,e)=>e==='all'||(e==='fi')===!!x.f,
glEd=()=>glV().some(x=>!x.f)?'en':'all',
glEs=()=>GFE||glEd(),
/* ¿Hay algo distinto de como se entra? (filtros, texto o pestaña de estado) */
glCh=()=>!!(glNf()||GFQ||glEs()!==glEd());
/* Pestañas de estado, con las partidas que pasan la búsqueda y los filtros */
function glTabs(){const l=glV().filter(x=>glFl(x)),es=glEs();return[['en','En curso'],['fi','Finalizadas'],['all','Todas']].map(([k,n])=>`<button type=button class="${k===es?'on':''}" aria-pressed=${k===es} onclick="glEst('${k}')">${n} <span>${l.filter(x=>glSt(x,k)).length}</span></button>`).join('')}
function glBt(){const n=glNf();return`${gly('filter',20)}${n?`<i class=gfn>${n}</i>`:''}`}
function glChips(){return GFL.map(f=>f.o().filter(o=>glOn(f.k).includes(o[0])).map(o=>`<button type=button class="gfc on" style="--sc:${o[3]}" title="Quitar filtro" onclick="glFt('${f.k}','${o[0]}')">${gly(o[2],14,o[3])}${o[1]}${gly('close',12)}</button>`).join('')).join('')}
function glFb(){return`<div class=gfb><div class=gfe id=gfe>${glTabs()}</div><div class=gfs>${glIn('glq','Buscar por nombre',GFQ,'glFil','maxlength=30')}<button type=button id=gfbt class="gfbt${glNf()?' on':''}" aria-label="Filtrar" title="Filtrar" onclick="glFmOpen()">${glBt()}</button><button type=button id=gfbx class="gfbt rd" aria-label="Quitar todos los filtros" title="Quitar todos los filtros"${glCh()?'':' disabled'} onclick="glRst()">${gly('filteroff',20)}</button></div><div class=gfr id=gfa>${glChips()}</div></div>`}
function glFr(){const l=$('#gll'),e=$('#gfe'),a=$('#gfa'),b=$('#gfbt'),x=$('#gfbx'),m=$('#gfm');if(l)l.innerHTML=glList();if(e)e.innerHTML=glTabs();if(a)a.innerHTML=glChips();if(b){b.innerHTML=glBt();b.classList.toggle('on',!!glNf())}if(x)x.disabled=!glCh();if(m)m.innerHTML=glFmH()}
function glFil(v){GFQ=v;glFr()}
function glEst(k){GFE=k;glFr();const l=$('#gll');if(l)l.scrollTop=0}
function glFt(g,k){const o=GFT[g]||(GFT[g]={});o[k]=!o[k];glFr()}
function glFclr(){GFT={};glFr()}
/* Botón rojo de fuera de la modal: filtros, texto y pestaña de estado como al entrar */
function glRst(){const q=$('#glq'),l=$('#gll');GFQ='';GFE='';if(q)q.value='';glFclr();if(l)l.scrollTop=0}
/* Modal de filtros: solo las opciones que tiene alguna partida (o ya marcadas), cada una con cuántas habría en la pestaña actual */
function glFmH(){const all=glV(),es=glEs(),n=all.filter(x=>glSt(x,es)&&glFl(x)).length;
return`<b>${gly('filter',18)} Filtrar partidas</b>${GFL.map(f=>{const s=glOn(f.k),op=f.o().filter(o=>s.includes(o[0])||all.some(x=>f.v(x)===o[0]));return op.length?`<p class=st style="margin:12px 0 6px">${gly(f.g,14)} ${f.n}</p><div class=gfo>${op.map(o=>`<button type=button class="gfc${s.includes(o[0])?' on':''}" style="--sc:${o[3]}" aria-pressed=${s.includes(o[0])} onclick="glFt('${f.k}','${o[0]}')">${gly(o[2],14,o[3])}${o[1]} <span>${all.filter(x=>glSt(x,es)&&glFl(x,f.k)&&f.v(x)===o[0]).length}</span></button>`).join('')}</div>`:''}).join('')}<div style="display:flex;gap:8px;margin-top:14px"><button class=go style="flex:1;background:#26344f;color:var(--tx)" onclick="glFclr()">${gly('filteroff',18)}Quitar filtros</button><button class=go style="flex:1" onclick="closeM()">${gly('eye',18)}Ver ${n} ${n===1?'partida':'partidas'}</button></div>`}
function glFmOpen(){const m=$('#md');m.style.display='flex';m.innerHTML=`<div class=card style="width:100%;max-width:420px"><div id=gfm>${glFmH()}</div></div>`}
/* Tarjeta de la cuenta: con nombre público, este va grande y salen el título y el marco elegidos (cosmetics.js) y el lápiz para editar la cuenta (`frEdit`, friends.js); sin nombre, solo «Cuenta» (ni el correo ni el uid se muestran) (Salir está en la cabecera, `glMh`) */
function glAc(n){const own=n&&ACC&&ACD===key(),c=own?csSh(ACC):{};return`<div class="card gca${csFc(c)}" style="margin:0;padding:8px 10px${c.m?';--fm:'+c.m.c:''}"><div class=row style="justify-content:flex-start;gap:10px">${(own&&achSt(achOf(ACC.vg),34))||gly('user',22,'#8fa3c8')}<div style="min-width:0;flex:1">${n?`<b class=gnm>${escH(n)}</b>${csTt(c)}`:`<b>Cuenta</b>`}</div>${own?`<button type=button class=gib aria-label="Avisos de mensajes" title="Avisos de mensajes" onclick="psOpen()">${gly('bell',18)}</button>`:''}<button type=button class=gib aria-label="Cambiar contraseña" title="Cambiar contraseña" onclick="auPwOpen()">${gly('lock',18)}</button>${n?`<button type=button class=gib aria-label="Editar cuenta" title="Editar cuenta" onclick="frEdit()">${gly('edit',18)}</button>`:''}</div></div>`}
function glView(){const h=glMh();
if(GAME&&!err)return glCg();
const ld=ACC&&ACD===key(),nm=ld?ACC.n:'';
if(!nm&&!FRE){if(!ld)frInit();return`<div class=gmw>${h}${glAc('')}<div class=gml>${ld?`<div class=gwp>${gly('friends',44)}<b>Elige tu nombre público</b><p class=st>Es el nombre con el que te encontrarán tus amigos. No es tu correo, que no se muestra a nadie. Necesitas uno para entrar en el menú y podrás cambiarlo cuando quieras.</p><button class=go style="width:auto;padding:10px 18px" onclick="frAsk()">Elegir nombre</button></div>`:'<p class=st style="text-align:center">Cargando…</p>'}</div></div>`}
const p=GSC==='p',rs=p?glG().sort((a,b)=>b[1].t-a[1].t)[0]:0;
return`<div class=gmw>${h}${glAc(nm)}<div class=gsn>${GSS.map(s=>`<button type=button${s[0]==='l'?' id=gsl':''} class="${s[0]===GSC?'on':''}" onclick="glSec('${s[0]}')">${gly(s[2],20,s[3])}${s[1]}${(s[0]==='a'?frDotA():s[0]==='m'?msN():s[0]==='l'?achNew().length:0)?'<i class=fdt></i>':''}</button>`).join('')}</div><p class="st gtt" style="margin:0">${GST[GSC]}${GSC==='l'?achCt():''}</p>${p&&glG().length?glFb():''}<div class=gml${p?' id=gll':''}>${p?glList():GSC==='a'?frView():GSC==='m'?msView():achView()}</div>${glEr()}${p?`<div class=gmb>${rs?`<button class=go onclick="glGo('${rs[0]}')">${gly('enter',18)}Reanudar</button>`:''}<button class=go${rs?' style="background:#26344f;color:var(--tx)"':''} onclick="glNew()">${gly('plus',18)}Crear</button><button class=go style="background:#26344f;color:var(--tx)" onclick="scOpen()">${gly('map',18,'#e8a86a')}Escenarios</button><button class=go style="background:#26344f;color:var(--tx)" onclick="tuOpen()">${gly('guide',18,'#76d6f2')}Tutorial</button></div>`:''}</div>`}
/* Entrar en la cuenta con el uid de Firebase Auth (tras iniciar sesión y verificar el correo; `main.js` llama a `auBoot`, que pasa `auto` = 1 al recargar): muestra el menú de la cuenta y, con `auto` (recarga de la página) y última partida, la abre directamente; al iniciar sesión te quedas en la cuenta (ahí está «Reanudar partida») */
async function glEnter(c,auto,nm){c=(c||'').trim();if(!c||GLB)return;GLB=1;let go='';
try{code=c;GAME='';GSC='p';GFQ='';GFE='';GFT={};GIDX=null;S=null;ET=null;dirty=false;err='';st='Cargando…';render();
if(!await glIdx()){err='No se pudo conectar con Firebase. Comprueba las reglas de la base de datos.';LGM='e';render();return}
st='';if(auto&&GIDX.u){go=GIDX.u;GAME=go}render();frInit();achSync();if(!nm&&!go&&!Object.keys(GIDX.g).length)mgOpen()}finally{GLB=0}
if(go)glGo(go)}
/* Partida finalizada: S.fin es lo que manda y el índice solo lo copia para la etiqueta del menú; glFin la marca (la llaman ai.js al caer tu último mundo, sin argumento, o al caer la IA, y galaxy.js con «Un nuevo comienzo»; esas dos son victorias y llaman a `glFin(1)`, que las registra en la cuenta con `achReg` de achievements.js) y glSync corrige el índice al abrir la partida si no coincide */
async function glSync(w,v){const f=S&&S.fin===1?1:0,g=GAME;if(!g||!GIDX||!GIDX.g[g]||((GIDX.g[g].f===1?1:0)===f&&!w))return;if(!await glIdx()||!GIDX.g[g])return;if(f)GIDX.g[g].f=1;else delete GIDX.g[g].f;if(w){GIDX.g[g].w=w;if(v)GIDX.g[g].v=v}await glSave()}
/* Con `win`, la victoria se registra en la cuenta; si no se puede, el índice guarda `w` y `achSync` la reintenta al entrar en la cuenta */
async function glFin(win){const v=win==='i'?'i':'a';if(!S||S.fin===1)return;S.fin=1;dirty=true;if(win)sumEnd(v);const g=GAME,x=GIDX&&GIDX.g[g],t=win?Date.now():0,ok=t&&g?await achReg(g,x&&x.s,x&&x.a,t,v):0;await glSync(t&&!ok?t:0,v);if(win&&S&&(scOk(S.sc)||S.cb===1||S.nw===1))await achPg(1)}
async function glGo(id){if(GLB)return;GLB=1;
try{if(!await glIdx()){GAME='';toast('No se pudo conectar con Firebase');render();return}
if(!GIDX.g[id]){GAME='';toast('Esa partida ya no existe');render();return}
GIDX.u=id;GIDX.g[id].t=Date.now();await glSave();GAME=id;err='';load(code)}finally{GLB=0}}
/* Crear partida */
let GSD='';
function glSdH(){const o=[['','Estándar','planet','#8fa3c8','Las reglas de siempre.'],...SDK.map(k=>{const q=LVP.sd[k];return[k,q.n,q.g,q.c,q.d]})],x=o.find(e=>e[0]===GSD);
return`<div class=sdg>${o.map(e=>`<button type=button class="sdb${e[0]===GSD?' on':''}" style="--sc:${e[3]}" onclick="glSd('${e[0]}')">${gly(e[2],26,e[3])}<span>${e[1]}</span></button>`).join('')}</div><p class="st sdd">${x[4]}</p>`}
function glSd(k){GSD=SDK.includes(k)?k:'';$('#gsd').innerHTML=glSdH()}
/* Rival IA: casilla del modal de Crear partida (GIA 0/1; se guarda en el índice como a:1 y en S.ia) */
let GIA=0;
function glIaH(){return`<button type=button onclick="glIa()" style="display:flex;align-items:center;gap:10px;width:100%;margin-top:10px;padding:8px 10px;border-radius:10px;text-align:left;color:var(--tx);cursor:pointer;background:${GIA?'#ff8a8a22':'transparent'};border:1px solid ${GIA?'#ff8a8a':'#26344f'}">${gly('alien',26,'#ff8a8a')}<span><b>Rival IA: ${GIA?'sí':'no'}</b><span class=st style="display:block">Una facción rival crecerá a la vez que tú y tendrás que someterla. No se puede cambiar después.</span></span></button>`}
function glIa(){GIA=GIA?0:1;$('#gia').innerHTML=glIaH();$('#gnw').innerHTML=glNwH()}
/* Victoria al derrotar a la IA: solo con rival (GNW 1 = gana, por defecto; con 0 se guarda nw:1 y S.nw, y solo gana el Arca) */
let GNW=1;
function glNwH(){return GIA?`<button type=button onclick="glNw()" style="display:flex;align-items:center;gap:10px;width:100%;margin-top:10px;padding:8px 10px;border-radius:10px;text-align:left;color:var(--tx);cursor:pointer;background:${GNW?'#e8a86a22':'transparent'};border:1px solid ${GNW?'#e8a86a':'#26344f'}">${gly('trophy',26,'#e8a86a')}<span><b>Derrotar a la IA da la victoria: ${GNW?'sí':'no'}</b><span class=st style="display:block">${GNW?'Al derrotarla ganas y la partida termina.':'Al derrotarla la partida sigue y solo ganas con el Arca.'} No se puede cambiar después.</span></span></button>`:''}
function glNw(){GNW=GNW?0:1;$('#gnw').innerHTML=glNwH()}
/* Mercado de cultura: casilla del mismo modal (GCB 0/1; se guarda en el índice como cb:1 y en S.cb) */
let GCB=0;
function glCbH(){return`<button type=button onclick="glCb()" style="display:flex;align-items:center;gap:10px;width:100%;margin-top:10px;padding:8px 10px;border-radius:10px;text-align:left;color:var(--tx);cursor:pointer;background:${GCB?'#b9a2ff22':'transparent'};border:1px solid ${GCB?'#b9a2ff':'#26344f'}">${gly('culture',26,'#b9a2ff')}<span><b>Mercado de cultura: ${GCB?'sí':'no'}</b><span class=st style="display:block">Podrás comprar y vender cultura en el Contrabando. No se puede cambiar después.</span></span></button>`}
function glCb(){GCB=GCB?0:1;$('#gcb').innerHTML=glCbH()}
function glNew(){GSD='';GIA=0;GNW=1;GCB=0;const m=$('#md');m.style.display='flex';m.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>Crear partida</b><p class=st>Elige un nombre. Debe ser distinto del de tus otras partidas.</p><input id=gnn maxlength=30 placeholder="Nombre de la partida" autocapitalize=off><p class=st style="margin:10px 0 4px">Semilla (no se puede cambiar después)</p><div id=gsd>${glSdH()}</div><div id=gia>${glIaH()}</div><div id=gnw></div><div id=gcb>${glCbH()}</div><div style="display:flex;gap:8px;margin-top:12px"><button class=go style="flex:1;background:#26344f;color:var(--tx)" onclick="closeM()">Cancelar</button><button class=go style="flex:1" onclick="glMake()">Crear</button></div></div>`;setTimeout(()=>{const e=$('#gnn');if(e)e.focus()},50)}
async function glMake(sc){const e=scOk(sc)?sc:'';const n=($('#gnn').value||'').replace(/[<>"'`]/g,'').replace(/\s+/g,' ').trim();if(!n){toast('Escribe un nombre');return}
if(GLB)return;GLB=1;
try{if(!await glIdx()){toast('No se pudo conectar con Firebase');return}
if(Object.values(GIDX.g).some(x=>x.n.toLowerCase()===n.toLowerCase())){toast('Ya tienes una partida con ese nombre');return}
const pc=Math.max(ACC&&ACD===key()&&ACC.pc||0,glG().length)+1,id=glId();GIDX.g[id]={n,t:Date.now()};const sd=e?SCN[e].sd:GSD,ia=e?SCN[e].ia:GIA,cb=e?0:GCB,nw=!e&&ia&&!GNW;if(sd)GIDX.g[id].s=sd;if(ia)GIDX.g[id].a=1;if(cb)GIDX.g[id].cb=1;if(nw)GIDX.g[id].nw=1;if(e)GIDX.g[id].e=e;GIDX.u=id;
if(!await glSave()){delete GIDX.g[id];toast('No se pudo crear la partida');return}
closeM();GAME=id;err='';achPc(pc);load(code)}finally{GLB=0}}
/* Borrar partida: el botón abre la confirmación y glDel hace el borrado */
function glDelAsk(id){const x=GIDX&&GIDX.g[id];if(!x)return;cfOpen({t:'Borrar partida',i:`Se borrará <b>${escH(x.n)}</b> con sus copias de seguridad. No se puede deshacer.`,g:'Borrar',c:'#ff8a8a',f:()=>glDel(id)})}
async function glDel(id){if(GLB)return;GLB=1;
try{if(!await glIdx()){toast('No se pudo conectar con Firebase');return}
const x=GIDX.g[id];if(!x){render();return}
delete GIDX.g[id];if(GIDX.u===id)GIDX.u='';
if(!await glSave()){await glIdx();render();toast('No se pudo borrar la partida');return}
try{await authFetch(`${DB}/colonias/${key()}/p/${id}.json`,{method:'DELETE'})}catch(e){}
toast('Partida borrada: '+x.n);render()}finally{GLB=0}}
/* Volver al menú: el icono de perfil de la cabecera abre la confirmación; toMenu guarda lo pendiente, suelta la sesión y muestra el menú */
function glBack(){cfOpen({t:'Salir de la partida',i:'Sales de la partida y vas al <b>menú principal de la cuenta</b>. Se guardará antes de salir.',g:'Ir al menú',f:toMenu})}
const glWait=async()=>{while(SV)await new Promise(r=>setTimeout(r,200))};
async function toMenu(){if(GLB)return;GLB=1;
try{await glWait();if(S&&dirty){await save();await glWait();if(S&&dirty){toast('No se pudo guardar: sigues en la partida');return}}
if(S)await achPg(1);
if(S&&SES.ok&&!SES.out)try{await authFetch(seUrl(),{method:'DELETE'})}catch(e){}
S=null;dirty=false;ET=null;if(typeof EVQ!=='undefined')EVQ.length=0;GAME='';GSC='p';err='';st='';render();
if(!await glIdx())err='No se pudo leer tu lista de partidas. Comprueba la conexión.';else if(GIDX.u){GIDX.u='';render();await glSave();return}render()}finally{GLB=0}}
