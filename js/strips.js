/* strips.js — Imágenes en tiras: una tira horizontal por carpeta (img/strips/<carpeta>.webp) con una casilla cuadrada por imagen (256×256 en las nuevas; basta con que el ancho sea N × alto) y sin variantes; `STRIP_ITEMS` da las claves (se ordenan al cargar en orden alfabético natural, el mismo de tools/strips.html) y `stp` pinta una casilla recortando la tira con CSS.
 * Lee: BUILD (index.html), S y render (al acabar las pruebas), afDraw (relics.js). Escribe: STP (1 = la tira de esa carpeta cargó y mide N × alto; solo de sesión). Una sola prueba de carga por tira, al arrancar; las de logros y la de crónicas (`STRIP_LAZY`) solo se prueban cuando `stpLoad` las pide. Si falla, todo cae a los iconos de siempre. Nada se guarda.
 * NO debe: tocar S, guardado, reglas ni localStorage. Una imagen nueva = su clave en STRIP_ITEMS (en cualquier sitio de la lista) y regenerar la tira; nunca índices a mano. */
/* Claves de los edificios (las de B de data.js; strips.js se carga antes que ui-art): una casilla por edificio en `buildings` y en `city`. Un edificio nuevo = su clave aquí; las maravillas no van aquí sino en `wonders` (no llamarla `BK`: ese nombre ya existe en storage.js). */
const STRIP_BLD=['z','m','c','g','a','s','l','u','mu','p','o','k','w','t','h','d','v','r','n','e','b','i','j'];
const STRIP_ITEMS={
ark:['s','m','c','h','w','a'],
buildings:STRIP_BLD.slice(),
chronicle:CRH.map(h=>h[0]),
city:STRIP_BLD.slice(),
dominion:['outpost'],
mapships:['x','c','r','t'],
events:['storm','met','find','tech','vis','rf','reb','cx','pir','ano','rui','inv','ivw','res','er','aba','aia','aiw','ail','exp','col','rai','sup','ivp','spy'],
relics:['core','prism','lattice','codex','lens','crystal','aegis','plate','beacon','compass','chest','coin'],
research:['q','y','d','l','p','c','x','n','m','e','b','a','f','r','v','i','h','s','w','o','j','z'],
ships:['e','m','c','r','f','k','a','s'],
zones:['ast','gas','neb'],
wonders:['f','q','x','y']};
Object.keys(STRIP_ITEMS).forEach(c=>STRIP_ITEMS[c].sort((a,b)=>a.localeCompare(b,'en',{numeric:true})));
/* Crónicas: las claves son los hitos de CRH (chronicle.js se carga antes) y la tira se pide al abrir el libro. Logros: las claves salen de achList() (achievements.js se carga antes), en orden natural y en tiras de STRIP_MAX casillas (WebP no pasa de 16.383 px de ancho: 63 casillas de 256). `STRIP_AT` = tira de cada clave; `STRIP_LAZY` = tiras que no se prueban al arrancar */
const STRIP_MAX=60,STRIP_LAZY={chronicle:1},STRIP_AT={};
try{const k=achList().map(e=>e.k).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));for(let i=0;i*STRIP_MAX<k.length;i++){const c='achievements'+(i+1);STRIP_ITEMS[c]=k.slice(i*STRIP_MAX,(i+1)*STRIP_MAX);STRIP_LAZY[c]=1;STRIP_ITEMS[c].forEach(x=>STRIP_AT[x]=c)}}catch(e){console.warn('strips: no se pudieron leer las claves de los logros',e)}
const STP={},stpOk=(c,k)=>!!STP[c]&&STRIP_ITEMS[c].indexOf(k)>=0;
/* HTML de la casilla `k` de la carpeta `c`; `st` = estilo extra (tamaño, borde redondeado…). Se usa solo si `stpOk(c,k)` */
const stp=(c,k,st)=>{const l=STRIP_ITEMS[c],n=l.length,i=Math.max(0,l.indexOf(k));return`<span style="display:block;width:100%;height:100%;background:url(img/strips/${c}.webp?v=${BUILD}) no-repeat;background-size:${n*100}% 100%;background-position:${n>1?i*100/(n-1):0}% 0${st?';'+st:''}"></span>`};
/* Prueba de carga de una tira: anota STP si existe y mide N × alto; `e(ok)` se llama al acabar */
const stpLd=(c,e)=>{const im=new Image(),f=ok=>{if(ok)STP[c]=1;if(c==='relics'&&ok&&document.getElementById('afb'))afDraw();e(ok)};
im.onload=()=>{const l=STRIP_ITEMS[c].length;if(im.naturalHeight&&im.naturalWidth===l*im.naturalHeight)f(1);else{console.warn('strips: img/strips/'+c+'.webp mide '+im.naturalWidth+'×'+im.naturalHeight+' y se esperaban '+l+' casillas');f(0)}};
im.onerror=()=>f(0);im.src='img/strips/'+c+'.webp?v='+BUILD};
/* Carga perezosa, una sola vez, de las tiras perezosas cuyo nombre empieza por `g` (p. ej. 'achievements'); `cb` se llama al cargar cada una */
const STL={},stpLoad=(g,cb)=>{if(typeof Image==='undefined')return;Object.keys(STRIP_LAZY).forEach(c=>{if(c.indexOf(g)===0&&!STL[c]){STL[c]=1;stpLd(c,ok=>{if(ok&&cb)cb()})}})};
if(typeof Image!=='undefined'){const cs=Object.keys(STRIP_ITEMS).filter(c=>!STRIP_LAZY[c]);let n=cs.length;cs.forEach(c=>stpLd(c,()=>{if(!--n&&S)render()}))}
