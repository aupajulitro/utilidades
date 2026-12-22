/* shockwave.js — Onda de choque del mapa ante sucesos grandes (señal lunar, incursión alienígena): nace en el punto del suceso y corre cuando el mapa está abierto y sin modal encima.
 * Lee: S, GAME, AIX, MPH, mpXY. Escribe: nada en S ni en localStorage; la cola SWV y las claves SWK viven en memoria (se pierden al recargar).
 * NO debe: tocar reglas, guardado ni colas; solo dibuja dentro de #mpsvg. */
const SWD=2600,SWK=new Set();let SWV=[];
/* Encola una onda en el punto `id` con el color `c`; `v()` dice si el suceso sigue pendiente; `k` (opcional) evita repetir la del mismo suceso. Las de la IA no cuentan, y un fallo aquí nunca rompe `advance` */
function swAdd(id,c,v,k){try{if(!S||AIX)return;if(k){k=GAME+'_'+k;if(SWK.has(k))return;SWK.add(k)}const q=mpXY(id);if(!q)return;SWV.push({g:GAME,x:q[0],y:q[1],c,v,r:0,t:0});if(SWV.length>8)SWV.shift()}catch(e){console.warn(e)}}
/* Un anillo fino; el retardo negativo la reanuda donde iba si el mapa se repinta */
const swG=(w,n)=>{const r=Math.round(1.6*MPH),e=n-w.t;return`<g transform="translate(${w.x.toFixed(1)} ${w.y.toFixed(1)})" pointer-events="none"><circle class="swv" r="${r}" fill="none" stroke="${w.c}" stroke-width="1.5" vector-effect="non-scaling-stroke" style="animation-delay:${-e}ms"/></g>`};
/* Ondas ya en marcha, para mpSvg; quita las terminadas */
function swSvg(){const n=Date.now();SWV=SWV.filter(w=>!w.t||n-w.t<SWD);return SWV.filter(w=>w.g===GAME&&w.t).map(w=>swG(w,n)).join('')}
/* La llaman mpOpen y mpLive: descarta las pendientes de sucesos ya atendidos y arranca las pendientes tras dos pasadas seguidas con el mapa a la vista, para que no corran tapadas por la modal del propio suceso */
function swRun(){const e=$('#mpsvg'),ok=e&&!document.hidden&&$('#md').style.display==='none',n=Date.now();SWV=SWV.filter(w=>w.t||w.g!==GAME||w.v());SWV.forEach(w=>{if(w.t||w.g!==GAME)return;if(!ok)w.r=0;else if(!w.r)w.r=1;else{w.t=n;e.insertAdjacentHTML('beforeend',swG(w,n))}})}
