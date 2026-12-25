/* cosmetics.js — Cosméticos por logros: un título y un marco por cada tema de Logros (`ACHG`; «Otros» no cuenta). Título con la mitad o más de los logros del tema (redondeo hacia arriba); marco con todos. Solo adornan el perfil.
 * Lee/escribe: Firebase cuentas/<id>/cos = {t?,m?} (claves de tema elegidas; ausente = ninguno), lo escribe `csSave`. Lo desbloqueado se calcula al leer con `achCalc` y `achOrd`; si un tema gana logros y lo elegido deja de cumplirse, no se muestra pero la elección no se borra. Sin estado propio.
 * NO debe: tocar S, la partida ni localStorage, cambiar logros, puntos, nivel ni reglas de juego. */
/* [clave, tema (nombre en ACHG), título, color del título y del marco] */
const CSM=[['vic','Victorias','Victorioso','#f5c542'],['com','Combate','Centinela','#ff6b6b'],['exp','Exploración','Trotamundos','#5be3b0'],['eco','Economía','Potentado','#76d6f2'],['dom','Dominio','Soberano','#b57bff'],['des','Desarrollo','Artífice','#ff9f43'],['edi','Edificios','Urbanista','#a3e635'],['lun','Luna y Arca','Visionario','#c9d1dc'],['ret','Retos','Tenaz','#f78fc1'],['cta','Cuenta','Embajador','#5b8cff']];
/* Elección leída de Firebase → solo claves conocidas */
const csCl=d=>{const o={};for(const k of['t','m'])if(d&&CSM.some(c=>c[0]===d[k]))o[k]=d[k];return o};
/* Estado de cada tema con las victorias `vg` de un perfil (propio o ajeno): h logros hechos, qt y qm los que piden título y marco, t y m si están desbloqueados */
function csUn(vg){const o=achOrd(achCalc(vg));return CSM.map(([k,n,ti,c])=>{const l=(o.find(x=>x.g[0]===n)||{l:[]}).l,h=l.filter(e=>e.t).length,qm=l.length,qt=Math.ceil(qm/2);return{k,n,ti,c,h,qt,qm,t:qm>0&&h>=qt,m:qm>0&&h===qm}})}
/* Lo que muestra un perfil `p` {vg,cos}: lo elegido si sigue desbloqueado */
function csSh(p){const e=p&&p.cos;if(!e||!(e.t||e.m))return{};const u=csUn(p.vg);return{t:u.find(x=>x.k===e.t&&x.t),m:u.find(x=>x.k===e.m&&x.m)}}
/* Para pintar: título bajo el nombre, y clase y color del marco de la fila */
const csTt=s=>s&&s.t?`<span class=cst style="color:${s.t.c}">${s.t.ti}</span>`:'',
csFc=s=>s&&s.m?' fm':'',
csFs=s=>s&&s.m?` style="--fm:${s.m.c}"`:'';
async function csSave(e){const o=csCl(e);if(!await acPatch({[`cuentas/${ACC.id}/cos`]:Object.keys(o).length?o:null}))return false;ACC.cos=o;return true}
