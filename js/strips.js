/* strips.js — Imágenes en tiras: una tira horizontal por carpeta (img/strips/<carpeta>.webp) con una casilla de 128×128 por imagen y sin variantes; `STRIP_ITEMS` da las claves (se ordenan al cargar en orden alfabético natural, el mismo de tools/strips.html) y `stp` pinta una casilla recortando la tira con CSS.
 * Lee: BUILD (index.html), S y render (al acabar las pruebas), afDraw (relics.js). Escribe: STP (1 = la tira de esa carpeta cargó y mide N × alto; solo de sesión). Una sola prueba de carga por tira; si falla, todo cae a los iconos de siempre. Nada se guarda.
 * NO debe: tocar S, guardado, reglas ni localStorage. Una imagen nueva = su clave en STRIP_ITEMS (en cualquier sitio de la lista) y regenerar la tira; nunca índices a mano. */
const STRIP_ITEMS={
ark:['s','m','c','h','w','a'],
dominion:['outpost'],
events:['storm','met','find','tech','vis','rf','reb','cx','pir','ano','rui','inv','ivw','res','er','aba','aia','aiw','ail','exp','col','rai','sup','ivp','spy'],
relics:['core','prism','lattice','codex','lens','crystal','aegis','plate','beacon','compass','chest','coin'],
research:['q','y','d','l','p','c','x','n','m','e','b','a','f','r','v','i','h','s','w','o','j','z'],
ships:['e','m','c','r','f','k','a','s'],
zones:['ast','gas','neb']};
Object.keys(STRIP_ITEMS).forEach(c=>STRIP_ITEMS[c].sort((a,b)=>a.localeCompare(b,'en',{numeric:true})));
const STP={},stpOk=(c,k)=>!!STP[c]&&STRIP_ITEMS[c].indexOf(k)>=0;
/* HTML de la casilla `k` de la carpeta `c`; `st` = estilo extra (tamaño, borde redondeado…). Se usa solo si `stpOk(c,k)` */
const stp=(c,k,st)=>{const l=STRIP_ITEMS[c],n=l.length,i=Math.max(0,l.indexOf(k));return`<span style="display:block;width:100%;height:100%;background:url(img/strips/${c}.webp?v=${BUILD}) no-repeat;background-size:${n*100}% 100%;background-position:${n>1?i*100/(n-1):0}% 0${st?';'+st:''}"></span>`};
if(typeof Image!=='undefined'){const cs=Object.keys(STRIP_ITEMS);let n=cs.length;cs.forEach(c=>{const im=new Image(),f=ok=>{if(ok)STP[c]=1;if(c==='relics'&&ok&&document.getElementById('afb'))afDraw();if(!--n&&S)render()};
im.onload=()=>{const l=STRIP_ITEMS[c].length;if(im.naturalHeight&&im.naturalWidth===l*im.naturalHeight)f(1);else{console.warn('strips: img/strips/'+c+'.webp mide '+im.naturalWidth+'×'+im.naturalHeight+' y se esperaban '+l+' casillas');f(0)}};
im.onerror=()=>f(0);im.src='img/strips/'+c+'.webp?v='+BUILD})}
