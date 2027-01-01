/* push.js — Avisos de mensajes con el juego cerrado: activar y desactivar la suscripción push de este dispositivo (sw.js la recibe; tools/avisos.mjs, lanzado por GitHub Actions, envía los avisos).
 * Lee/escribe: Firebase avisos/<idCuenta>/<clave> {e,t} y lee avisos_pub (clave pública de envío); la suscripción la guarda el navegador. Variables de módulo: PSK (clave de esta suscripción), PSP (clave pública), PSR (registro de sw.js), PSB (operación en curso). Nada en S ni localStorage.
 * NO debe: tocar S, la partida ni localStorage, pedir permiso sin que se pulse Activar, ni enviar avisos. */
let PSK='',PSP='',PSR=null,PSB=0;
const psSup=()=>'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window,
psUrl=(a,k)=>`${DB}/avisos/${a}/${k}.json`,
psHash=async e=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(e))),b=>b.toString(16).padStart(2,'0')).join('').slice(0,32),
psBin=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
/* Al cargar, si este dispositivo ya estaba suscrito, anota su clave (psOff la necesita sin esperas) */
async function psInit(){try{if(!psSup())return;const r=await navigator.serviceWorker.getRegistration(),s=r&&await r.pushManager.getSubscription();if(s){PSR=r;PSK=await psHash(s.endpoint)}}catch(e){}}
psInit();
function psOpen(){const m=$('#md');m.style.display='flex';m.innerHTML=`<div class=card style="width:100%;max-width:420px"><b>Avisos de mensajes</b><p class=st>Recibe un aviso en este dispositivo cuando un amigo te escriba y el juego esté cerrado. Puede tardar media hora o más.</p><div id=psm><p class=st>Cargando…</p></div><button class="go mcl" style="margin-top:8px;background:#26344f;color:var(--tx)" onclick="closeM()">Cerrar</button></div>`;psDraw()}
/* Estado del dispositivo; la clave pública y sw.js se preparan aquí para que Activar pida el permiso sin esperas */
async function psDraw(){const p=t=>{const b=$('#psm');if(b)b.innerHTML=t},st=t=>p(`<p class=st>${t}</p>`);
if(!psSup()){st('Este navegador no admite avisos. En iPhone o iPad, añade el juego a la pantalla de inicio y ábrelo desde ahí.');return}
if(Notification.permission==='denied'){st('Los avisos están bloqueados. Permítelos en los ajustes del navegador o del dispositivo y vuelve a abrir esta ventana.');return}
try{PSR=await navigator.serviceWorker.register('sw.js');
const r=await authFetch(`${DB}/avisos_pub.json`);if(!r.ok)throw 0;PSP=await r.json()||'';
if(!/^[A-Za-z0-9_-]{87}$/.test(PSP)){PSP='';st('Los avisos todavía no están disponibles.');return}
const s=await PSR.pushManager.getSubscription();let on=false;PSK='';
if(s){PSK=await psHash(s.endpoint);const q=await authFetch(psUrl(ACC.id,PSK));if(!q.ok)throw 0;on=!!await q.json()}
p(on?`<p class=st style="color:#6fcf97">Activados en este dispositivo.</p><button class=go style="background:#26344f;color:#ff8a8a" onclick="psDel()">Desactivar</button>`:`<p class=st>Desactivados en este dispositivo.</p><button class=go onclick="psOn()">Activar</button>`)}
catch(e){st('No se pudo comprobar. Revisa la conexión.')}}
async function psOn(){if(PSB||!PSR||!PSP||!ACC||!ACC.id)return;PSB=1;
try{if(await Notification.requestPermission()!=='granted'){psDraw();return}
await navigator.serviceWorker.ready;const o=await PSR.pushManager.getSubscription();if(o)await o.unsubscribe();
const s=await PSR.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:psBin(PSP)}),k=await psHash(s.endpoint);
const r=await authFetch(psUrl(ACC.id,k),{method:'PUT',body:JSON.stringify({e:s.endpoint,t:Date.now()})});
if(!r.ok){await s.unsubscribe();toast('No se pudieron activar los avisos');return}
PSK=k;toast('Avisos activados');psDraw()}
catch(e){toast('No se pudieron activar los avisos')}finally{PSB=0}}
async function psDel(){if(PSB||!PSR||!ACC)return;PSB=1;
try{const s=await PSR.pushManager.getSubscription();if(s){const r=await authFetch(psUrl(ACC.id,await psHash(s.endpoint)),{method:'DELETE'});if(!r.ok)throw 0;await s.unsubscribe()}
PSK='';toast('Avisos desactivados');psDraw()}
catch(e){toast('No se pudieron desactivar. Inténtalo de nuevo')}finally{PSB=0}}
/* Al cerrar sesión (logout, antes de auOut): borra el registro mientras aún hay sesión y anula la suscripción del navegador */
function psOff(){if(!psSup())return;if(PSK&&ACC&&ACC.id&&AUT.id)authFetch(psUrl(ACC.id,PSK),{method:'DELETE'}).catch(()=>{});PSK='';
navigator.serviceWorker.getRegistration().then(r=>r&&r.pushManager.getSubscription()).then(s=>s&&s.unsubscribe()).catch(()=>{})}
