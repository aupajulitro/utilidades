/* auth.js — Autenticación real (Firebase Authentication, email y contraseña, por REST): registro, acceso, correo de verificación, recuperar contraseña, cambiar contraseña y token en cada petición a la base.
 * Lee: DB (storage.js), code, S, GAME, LGM, LGC, err. Escribe: localStorage je_auth (refresh token); Identity Toolkit (identitytoolkit.googleapis.com) y securetoken.googleapis.com. Variables de módulo: AUT (sesión: token, caducidad, uid, correo), AUB (arrancando con sesión guardada), AUR (ms del último correo de verificación), AUP (refresco en curso); nada en S.
 * NO debe: guardar la contraseña ni el token de acceso en ningún sitio, escribir el correo en Firebase, tocar S ni reglas de juego. Tras entrar, `code` vale el uid: así key(), gaU() y session.js no cambian. */
const AUTH_KEY='AIzaSyAimTsBnUKZuX8oy6kNjZYDk-UKKSCy60w';/* Web API Key del proyecto Firebase dominion-aebe6 (pública por diseño: la protegen las reglas de la base y la restricción de la clave) */
const AUT={rt:'',id:'',ex:0,uid:'',em:'',tm:0},AUBAD='Correo o contraseña incorrectos.',AUSES='Tu sesión ha caducado. Vuelve a entrar.',AUNET='No se pudo conectar. Comprueba la conexión.',AUCF='Falta configurar la clave de Firebase (AUTH_KEY en auth.js).';
const AUE={EMAIL_EXISTS:'Ese correo ya tiene una cuenta. Si es tuya, elige «Entrar».',INVALID_EMAIL:'El correo no es válido.',WEAK_PASSWORD:'La contraseña es demasiado débil: usa 8 caracteres o más.',MISSING_PASSWORD:'Escribe la contraseña.',MISSING_EMAIL:'Escribe el correo.',EMAIL_NOT_FOUND:AUBAD,INVALID_PASSWORD:AUBAD,INVALID_LOGIN_CREDENTIALS:AUBAD,USER_DISABLED:'Esta cuenta está deshabilitada.',TOO_MANY_ATTEMPTS_TRY_LATER:'Demasiados intentos. Espera unos minutos e inténtalo de nuevo.',OPERATION_NOT_ALLOWED:'El acceso con correo no está activado en Firebase.',TOKEN_EXPIRED:AUSES,INVALID_REFRESH_TOKEN:AUSES,USER_NOT_FOUND:AUSES,INVALID_ID_TOKEN:AUSES,MISSING_REFRESH_TOKEN:AUSES,CREDENTIAL_TOO_OLD_LOGIN_AGAIN:'Vuelve a entrar para hacer este cambio.'};
/* Errores que significan que la sesión guardada ya no sirve (no son un fallo de red) */
const AUFT=['TOKEN_EXPIRED','INVALID_REFRESH_TOKEN','USER_NOT_FOUND','USER_DISABLED','MISSING_REFRESH_TOKEN','INVALID_GRANT_TYPE','CREDENTIAL_MISMATCH'];
let AUB=!!localStorage.getItem('je_auth'),AUR=0,AUP=null,AUI=0;
const auCfg=()=>/^AIza[\w-]{35}$/.test(AUTH_KEY),auMail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)&&e.length<=100;
/* Código del error de una respuesta de Firebase («WEAK_PASSWORD : …» → WEAK_PASSWORD) y su texto en español */
function auC(d){const m=d&&d.error&&typeof d.error.message==='string'?d.error.message:'';return m.includes('API key')?'API_KEY':m.split(/[\s:]/)[0].replace(/[^A-Z_]/g,'')}
function auM(d){const c=auC(d);return c==='API_KEY'?'La clave de Firebase (AUTH_KEY) no es válida.':AUE[c]||('No se pudo completar la operación'+(c?' ('+c+')':'')+'.')}
/* Datos de un token de acceso (JWT): solo para leer el correo y si está verificado */
function auJ(t){try{return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))))||{}}catch(e){return{}}}
/* Guarda la sesión que devuelve Firebase (i token, r refresh token, e segundos de vida, u uid); 0 si lo recibido no es válido */
function auSet(i,r,e,u){if(typeof i!=='string'||typeof r!=='string'||!/^\S{20,2000}$/.test(r)||!/^[A-Za-z0-9]{10,60}$/.test(u||''))return 0;const j=auJ(i),s=Math.max(60,+e||3600);AUT.id=i;AUT.rt=r;AUT.ex=Date.now()+s*1000;AUT.uid=u;AUT.em=typeof j.email==='string'?j.email:'';localStorage.setItem('je_auth',r);clearTimeout(AUT.tm);AUT.tm=setTimeout(()=>{auRefresh()},Math.max(15e3,(s-300)*1000));return 1}
/* Llamada a Identity Toolkit: {d} si va bien o {e,c} (texto y código del error) */
async function auCall(ep,b,h){if(!auCfg())return{e:AUCF};let r,d={};
try{r=await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:${ep}?key=${AUTH_KEY}`,{method:'POST',headers:{'content-type':'application/json',...h},body:JSON.stringify(b)})}catch(e){return{e:AUNET}}
try{d=await r.json()}catch(e){}return r.ok?{d:d||{}}:{e:auM(d),c:auC(d)}}
/* Refresco del token (uno solo a la vez): {ok:1} o {e,f} (f = la sesión guardada ya no vale) */
function auRefresh(){return AUP||(AUP=auRf().finally(()=>{AUP=null}))}
async function auRf(){if(!AUT.rt)return{e:AUSES,f:1};if(!auCfg())return{e:AUCF};let r,d={};
try{r=await fetch(`https://securetoken.googleapis.com/v1/token?key=${AUTH_KEY}`,{method:'POST',headers:{'content-type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(AUT.rt)})}catch(e){return{e:AUNET}}
try{d=await r.json()}catch(e){}
if(!r.ok){const f=AUFT.includes(auC(d));if(f){auOut();if(code||S)setTimeout(auLost,0)}return{e:auM(d),f}}
return auSet(d.id_token,d.refresh_token,d.expires_in,d.user_id)?{ok:1}:{e:AUNET}}
/* Token de acceso válido (lo refresca si le quedan menos de 2 min); null si no hay sesión o no se pudo */
async function auTok(){if(!AUT.rt)return null;if(!AUT.id||AUT.ex-Date.now()<12e4){const r=await auRefresh();if(!r.ok)return null}return AUT.id}
/* fetch con el token en la URL; ante un 401 refresca y reintenta una vez; sin sesión lanza error (quien llama ya captura los fallos de red) */
async function authFetch(u,o){const t=await auTok();if(!t)throw new Error('auth');const f=k=>fetch(u+(u.includes('?')?'&':'?')+'auth='+encodeURIComponent(k),o);let r=await f(t);if(r.status===401&&(await auRefresh()).ok)r=await f(AUT.id);return r}
/* Cierra la sesión de Firebase en este navegador (la llama logout) */
function auOut(){clearTimeout(AUT.tm);clearInterval(AUI);Object.assign(AUT,{rt:'',id:'',ex:0,uid:'',em:'',tm:0});AUB=0;localStorage.removeItem('je_auth')}
/* La sesión ya no sirve en mitad de una partida: se vuelve al acceso con aviso */
function auLost(){logout();err=AUSES;LGM='e';render()}
async function auSignUp(em,pw){const r=await auCall('signUp',{email:em,password:pw,returnSecureToken:true});if(r.e)return r;const d=r.d;return auSet(d.idToken,d.refreshToken,d.expiresIn,d.localId)?{ok:1}:{e:'No se pudo crear la cuenta.'}}
async function auSignIn(em,pw){const r=await auCall('signInWithPassword',{email:em,password:pw,returnSecureToken:true});if(r.e)return r;const d=r.d;return auSet(d.idToken,d.refreshToken,d.expiresIn,d.localId)?{ok:1}:{e:'No se pudo entrar.'}}
const auLoc={'X-Firebase-Locale':'es'};
/* Correo de verificación y de recuperar contraseña (en español) */
async function auVerMail(){const t=await auTok();if(!t)return{e:AUSES};return auCall('sendOobCode',{requestType:'VERIFY_EMAIL',idToken:t},auLoc)}
/* ¿Está el correo verificado? {v:1|0}; si lo está, refresca el token para que lleve la marca verificada */
async function auCheck(){const t=await auTok();if(!t)return{e:AUSES};const l=await auCall('lookup',{idToken:t});if(l.e)return l;const u=(l.d.users||[])[0];if(!u)return{e:AUSES};if(!u.emailVerified)return{v:0};const r=await auRefresh();return r.ok?{v:1}:{e:r.e}}
/* Tras iniciar sesión o crear la cuenta: crear manda el correo de verificación y abre su modal; entrar comprueba la verificación */
async function auAfter(c){if(c){const r=await auVerMail();AUR=r.e?0:Date.now();auVerifyOpen(r.e||'');return}
const r=await auCheck();if(r.e){err=r.e;render();return}if(!r.v){auVerifyOpen();return}glEnter(AUT.uid)}
/* Modal «Verifica tu correo» (sobre #md): Ya lo he verificado, Reenviar con espera de 60 s y Cerrar sesión */
function auVerifyOpen(msg){const m=$('#md');m.style.display='flex';
m.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>Verifica tu correo</b><p class=st>Te hemos enviado un enlace a <b>${escH(AUT.em)}</b>. Ábrelo y vuelve aquí. Revisa también la carpeta de spam.</p><p class=st id=avm style="color:#ff8a8a;min-height:16px;margin:8px 0 0">${escH(msg||'')}</p><button class=go id=avo onclick="auOk()">Ya lo he verificado</button><button class=go id=avr style="margin-top:8px;background:#26344f;color:var(--tx)" onclick="auResend()">Reenviar correo</button><button class=go style="margin-top:8px;background:none;color:var(--mu);border:1px solid var(--ln)" onclick="auExit()">Cerrar sesión</button></div>`;
clearInterval(AUI);AUI=setInterval(auCd,1000);auCd()}
const auMsg=(t,ok)=>{const e=$('#avm');if(e){e.textContent=t;e.style.color=ok?'#6fcf97':'#ff8a8a'}};
/* Espera entre correos: repinta el botón cada segundo y se para sola al cerrarse la modal */
function auCd(){const b=$('#avr');if(!b){clearInterval(AUI);return}const s=Math.ceil((AUR+6e4-Date.now())/1000);b.disabled=s>0;b.textContent=s>0?`Reenviar correo (${s} s)`:'Reenviar correo'}
async function auResend(){if(Date.now()-AUR<6e4)return;AUR=Date.now();auCd();auMsg('Enviando…',1);const r=await auVerMail();if(r.e){AUR=0;auCd();return auMsg(r.e)}auMsg('Correo enviado. Revisa tu bandeja de entrada.',1)}
async function auOk(){const b=$('#avo');if(b)b.disabled=true;auMsg('Comprobando…',1);const r=await auCheck();if(b)b.disabled=false;if(r.e)return auMsg(r.e);if(!r.v)return auMsg('Todavía no está verificado. Abre el enlace del correo y vuelve a pulsar.');clearInterval(AUI);closeM();glEnter(AUT.uid)}
function auExit(){clearInterval(AUI);closeM();logout()}
/* «¿Has olvidado tu contraseña?»: modal con el correo; el mensaje es el mismo exista o no la cuenta */
function auForgot(){const m=$('#md'),e=$('#cd');m.style.display='flex';
m.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>Recuperar la contraseña</b><p class=st>Escribe el correo de tu cuenta y te enviaremos un enlace para elegir una contraseña nueva.</p><input id=fgm type=email placeholder="Correo electrónico" value="${escH(e?e.value.trim():LGC)}" maxlength=100 autocapitalize=off autocomplete=email onkeydown="if(event.key==='Enter')auReset()"><p class=st id=fgt style="min-height:16px;margin:8px 0 0"></p><div class=btr><button class=mcl style="background:#26344f;color:var(--tx)" onclick="closeM()">Cerrar</button><button class=go style="background:#e8a86a" id=fgb onclick="auReset()">Enviar enlace</button></div></div>`}
async function auReset(){const e=$('#fgm'),t=$('#fgt'),b=$('#fgb');if(!e||!t||!b||b.disabled)return;const em=e.value.trim().toLowerCase();
t.style.color='#ff8a8a';if(!auMail(em)){t.textContent='Escribe un correo válido.';return}
b.disabled=true;t.style.color='';t.textContent='Enviando…';const r=await auCall('sendOobCode',{requestType:'PASSWORD_RESET',email:em},auLoc);
if(r.e&&r.c!=='EMAIL_NOT_FOUND'){t.style.color='#ff8a8a';t.textContent=r.e;b.disabled=false;return}
t.style.color='#6fcf97';t.textContent='Si existe una cuenta con ese correo, te llegará un enlace en unos minutos. Revisa también el spam.'}
/* Cambiar la contraseña (botón de la tarjeta de la cuenta): reautentica con la actual y luego cambia con el token fresco */
function auPwOpen(){const m=$('#md');m.style.display='flex';
m.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>Cambiar la contraseña</b><p class=st>Escribe tu contraseña actual y la nueva (8 caracteres o más).</p><input id=pw0 type=password placeholder="Contraseña actual" maxlength=100 autocomplete=current-password><input id=pw1 type=password placeholder="Contraseña nueva" maxlength=100 autocomplete=new-password style="margin-top:8px"><input id=pw2 type=password placeholder="Repite la contraseña nueva" maxlength=100 autocomplete=new-password style="margin-top:8px" onkeydown="if(event.key==='Enter')auPwSet()"><p class=st id=pwt style="min-height:16px;margin:8px 0 0"></p><div class=btr><button class=mcl style="background:#26344f;color:var(--tx)" onclick="closeM()">Cancelar</button><button class=go style="background:#e8a86a" id=pwb onclick="auPwSet()">Cambiar</button></div></div>`}
async function auPwSet(){const a=$('#pw0'),n=$('#pw1'),r=$('#pw2'),t=$('#pwt'),b=$('#pwb');if(!a||!n||!r||!t||!b||b.disabled)return;
const m=(x,ok)=>{t.textContent=x;t.style.color=ok?'#6fcf97':'#ff8a8a'};
if(!AUT.rt||!AUT.em)return m(AUSES);if(!a.value)return m('Escribe tu contraseña actual.');
if(n.value.length<8)return m('La contraseña nueva debe tener 8 caracteres o más.');if(n.value===a.value)return m('La contraseña nueva debe ser distinta de la actual.');
if(n.value!==r.value)return m('Las contraseñas nuevas no coinciden.');
b.disabled=true;m('Comprobando…',1);
const s=await auCall('signInWithPassword',{email:AUT.em,password:a.value,returnSecureToken:true});
if(s.e){b.disabled=false;return m(['INVALID_PASSWORD','INVALID_LOGIN_CREDENTIALS'].includes(s.c)?'La contraseña actual no es correcta.':s.e)}
if(!auSet(s.d.idToken,s.d.refreshToken,s.d.expiresIn,s.d.localId)){b.disabled=false;return m(AUSES)}
const u=await auCall('update',{idToken:AUT.id,password:n.value,returnSecureToken:true});
b.disabled=false;if(u.e)return m(u.e);
auSet(u.d.idToken,u.d.refreshToken,u.d.expiresIn,u.d.localId);closeM();toast('Contraseña cambiada')}
/* Arranque con sesión guardada (main.js): refresca el token y, si el correo está verificado, entra en la cuenta y abre la última partida */
async function auBoot(){if(!AUB)return;const t=localStorage.getItem('je_auth');
if(!t||!/^\S{20,2000}$/.test(t)){auOut();render();return}
AUT.rt=t;const r=await auRefresh();AUB=0;
if(!r.ok){if(!r.f)err=r.e;else err=AUSES;LGM='e';render();return}
if(auJ(AUT.id).email_verified===true){glEnter(AUT.uid,1);return}
const c=await auCheck();if(c.e){err=c.e;LGM='e';render();return}
if(c.v){glEnter(AUT.uid,1);return}
render();auVerifyOpen()}
