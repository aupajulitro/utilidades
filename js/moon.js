/* moon.js — Luna de una colonia (v261): su icono tocable en la vista de colonia (`moonBd`, lo pinta city.js dentro de `#cit`, fuera del círculo del terreno) y la tarjeta con su foto y sus mejoras (`moonOpen`, modal sobre `#md`). Por ahora la tarjeta solo habla de las mejoras de la luna (escombros, defensa, mina lunar, viajes); más adelante tendrá más.
 * Lee: P(SP) (mn, mr), U, LVP, lmP, gly, closeM. Escribe: nada de S ni de localStorage; estado propio (no se guarda): MNI (¿existe img/moon/moon.webp?). Imagen: img/moon/moon.webp (128×128; si falta, el icono `moon` de GLY).
 * NO debe: mutar S, tocar colas, guardado ni fórmulas; las cifras salen de LVP, no se escriben aquí. */
let MNI=0;
if(typeof Image!=='undefined'){const im=new Image();im.onload=()=>{MNI=1;if($('#cio'))ciRef()};im.src='img/moon/moon.webp'}
const mnPc=x=>Math.round(x*100)+' %';
/* Icono de la luna en la ciudad: esquina superior derecha del lienzo de `#cit` (fuera del círculo); solo si la colonia tiene luna */
function moonBd(p){if(!p||!p.mn)return'';return`<div onclick="moonOpen()" aria-label="Luna" style="position:absolute;left:90%;top:8%;width:14%;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;overflow:hidden;background:#1a2336;border:2px solid #8fa3c8;cursor:pointer;display:flex;align-items:center;justify-content:center;color:#8fa3c8">${MNI?'<div style="width:100%;height:100%;background:url(img/moon/moon.webp) center/cover"></div>':gly('moon',30)}</div>`}
/* Tarjeta de la luna de la colonia seleccionada */
function moonOpen(){const p=P(SP),m=$('#md');if(!S||!p||!p.mn||m.style.display==='flex')return;
const mi=['metal','cristal','gas'].map((n,i)=>[n,Math.round((lmP(p,i)-1)*100)]).filter(x=>x[1]>0).map(x=>`+${x[1]} % de ${x[0]}`).join(', ')||'sin bonus',
ln=(t,d)=>`<div style="margin-top:10px"><b>${t}</b><div class=st>${d}</div></div>`;
m.style.display='flex';
m.innerHTML=`<div class=card style="width:100%;max-width:420px;max-height:80vh;overflow:auto">${MNI?'<div style="width:100%;max-width:280px;aspect-ratio:1;margin:0 auto 10px;border-radius:12px;background:url(img/moon/moon.webp) center/cover;border:1px solid #2a3b5e"></div>':`<div style="width:100%;max-width:280px;aspect-ratio:1;margin:0 auto 10px;border-radius:12px;background:#111c31;border:1px solid #2a3b5e;display:flex;align-items:center;justify-content:center;color:#8fa3c8">${gly('moon',96)}</div>`}<b style="display:block;text-align:center;font-size:18px">Luna de ${U(p.id).name}</b><p class=st style="text-align:center">Un satélite natural en órbita de la colonia, con una pequeña explotación minera y una base de apoyo.</p>
<div style="margin-top:12px"><b>Mejoras de la luna</b></div>
${ln('Escombros','Tras un ataque, los escombros devuelven el '+mnPc(LVP.de[3])+' del coste de lo perdido (una colonia sin luna recupera el '+mnPc(LVP.de[0])+').')}
${ln('Defensa','La defensa de la colonia aumenta un '+mnPc(LVP.de[4])+'.')}
${ln('Mina lunar','Aumenta la producción de esta colonia: '+mi+'.')}
${ln('Viajes','Las misiones que salen de esta colonia recorren '+LVP.lm[1]+' anillos menos de distancia: viajes más cortos, menos Propulsión necesaria y más alcance.')}
<button class=go style="margin-top:14px;background:#26344f;color:var(--tx)" onclick="closeM()">Cerrar</button></div>`}
