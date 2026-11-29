/* city.js — Vista de colonia a pantalla completa (ciOpen): una ciudad sobre un terreno con los edificios de la colonia seleccionada, cada uno en su hueco fijo; las murallas son un anillo y las torretas torrecillas sobre él (dibujados en código). Se abre con el botón «Ver colonia» al principio de Colonia. Tocar un edificio abre su ⓘ (infoB).
 * Lee: S, SP, P(SP) (b, dm, q, rr), maxL, arkDone, bic, BI. Escribe: nada de S ni de localStorage. Crea y borra su propio `#cio` (no usa `#md`, para que la ⓘ se abra encima y al cerrarla la ciudad siga ahí). Estado propio (no se guarda): CIT, CITN, CIL, CIQ. Imágenes: img/city/<id>.webp (misma tira de variantes que img/buildings; si falta, se usa bic: tira de buildings, sprite o SVG).
 * NO debe: mutar S, tocar colas, guardado ni fórmulas.
 */
const CI1=['a','s','l','u','d','h'],CI2=['m','c','g','o','k','p','v','r'],CIT={};let CITN=0,CIL=0,CIQ='';
if(typeof Image!=='undefined'){const ks=Object.keys(BI),fin=()=>{if(++CITN===ks.length&&$('#cio'))ciRef()};ks.forEach(k=>{const im=new Image();im.onload=()=>{CIT[k]=Math.max(1,Math.round(im.naturalWidth/im.naturalHeight));fin()};im.onerror=fin;im.src='img/city/'+k+'.webp'})}
/* Huecos en unidades de un lienzo de 400×400 centrado en 0: Centro de mando en medio, anillo interior de 6 y exterior de 8 (el último, el Portal al Arca, solo se ve con el Arca completa). */
const ciPos=(()=>{const o={z:[0,0]},f=(a,r,b)=>a.forEach((k,i)=>{const t=(i*b-90)*Math.PI/180;o[k]=[r*Math.cos(t),r*Math.sin(t)]});f(CI1,82,60);f(CI2,144,45);return o})();
const ciBic=(k,L,dm)=>k in CIT?`<div class="ic sp bs${L?'':' off'}${dm?' dmg':''}" style="background-image:url(img/city/${k}.webp);background-size:${CIT[k]*100}% 100%;background-position:${CIT[k]>1?Math.min(L>7?2:L>4?1:0,CIT[k]-1)*100/(CIT[k]-1):0}% 0"></div>`:bic(k,L,dm);
/* Terreno (color según el planeta), anillo de murallas (grosor según nivel) y torretas (una por nivel) */
function ciSvg(p){const w=p.b.w||0,t=p.b.t||0,wd=p.dm.includes('w'),td=p.dm.includes('t'),h=(p.id*47+20)%360;
let s=`<svg viewBox="-200 -200 400 400" style="position:absolute;inset:0;width:100%;height:100%"><defs><radialGradient id=cig><stop offset="0" stop-color="hsl(${h} 30% 26%)"/><stop offset="1" stop-color="hsl(${h} 35% 12%)"/></radialGradient></defs><circle r="196" fill="url(#cig)" stroke="#2a3b5e" stroke-width="2"/><circle r="118" fill="#fff" fill-opacity=".04"/>`;
s+=`<circle r="182" fill="none" stroke="${wd?'#f2c94c':'#8d97ab'}" stroke-width="${w?3+w*1.1:2}"${w&&!wd?'':' stroke-dasharray="6 6"'} opacity="${w?1:.4}"/>${w?`<circle r="182" fill="none" stroke="#4d576d" stroke-width="1.5" opacity=".8"/>`:''}<circle r="182" fill="none" stroke="transparent" stroke-width="24" style="pointer-events:stroke;cursor:pointer" onclick="infoB('w')"/>`;
for(let i=0;i<t;i++){const a=(i*360/t-90+180/t)*Math.PI/180;s+=`<g transform="translate(${(182*Math.cos(a)).toFixed(1)} ${(182*Math.sin(a)).toFixed(1)})" style="cursor:pointer" onclick="infoB('t')"><circle r="13" fill="transparent"/><rect x="-6" y="-8" width="12" height="15" rx="2" fill="#3b4f7d" stroke="#9fb4e0" stroke-width="1.5"/><circle cy="-11" r="5" fill="${td?'#f2c94c':'#76d6f2'}" stroke="#0d1523" stroke-width="1"/></g>`}
return s+'</svg>'}
/* Un edificio en su hueco: tamaño según nivel (sin construir, apagado), nivel abajo a la derecha, ⚠️ si está dañado, 🔧 en obra y 🛠️ en reparación */
function ciTile(p,k){const q=ciPos[k],L=p.b[k]||0,mx=Math.max(1,maxL(p,k)),dm=p.dm.includes(k),sc=L?.8+.2*Math.min(1,L/mx):.75,z=k==='z';
return`<div class="ct${L?'':' z0'}" style="left:${(50+q[0]/4).toFixed(2)}%;top:${(50+q[1]/4).toFixed(2)}%;width:${z?19:14}%;transform:translate(-50%,-50%) scale(${sc.toFixed(2)})" onclick="infoB('${k}')">${ciBic(k,L,dm)}${L?`<i class=cl>${L}</i>`:''}${dm?'<i class=cb>⚠️</i>':p.rr&&p.rr.k===k?'<i class=cb>🛠️</i>':p.q&&p.q.k===k?'<i class=cb>🔧</i>':''}</div>`}
function ciHtml(p){const ks=['z',...CI1,...CI2].filter(k=>k!=='r'||(p.id&&arkDone()));
return`<div id=cit>${ciSvg(p)}${ks.map(k=>ciTile(p,k)).join('')}</div><div class=cii><b>${U(p.id).name}</b><span class=st> · Murallas ${p.b.w||0} · Torretas ${p.b.t||0}</span></div><button class=cix type=button aria-label=Cerrar onclick="ciClose()">✕</button>`}
const ciSg=p=>JSON.stringify([p.id,p.b,p.dm,p.q&&p.q.k,p.rr&&p.rr.k,!!(p.id&&arkDone()),Object.keys(CIT).length]);
function ciRef(){const o=$('#cio'),p=P(SP);if(!o||!p)return;CIQ=ciSg(p);o.innerHTML=ciHtml(p)}
function ciOpen(){if(!S||!P(SP))return;let o=$('#cio');if(!o){o=document.createElement('div');o.id='cio';document.body.appendChild(o)}ciRef();if(!CIL)CIL=setInterval(ciLive,1000)}
function ciClose(){const o=$('#cio');if(o)o.remove()}
/* Cada segundo repinta solo si cambia algo de la colonia (obra terminada, daño, otra colonia seleccionada…); se para sola al cerrar. */
function ciLive(){if(!$('#cio')){clearInterval(CIL);CIL=0;return}if(!S){ciClose();return}const p=P(SP);if(p&&ciSg(p)!==CIQ)ciRef()}
