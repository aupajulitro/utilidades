/* cosmetics.js — Cosméticos por logros: un título y un marco por cada tema de Logros (`ACHG`; «Otros» no cuenta). Título con la mitad o más de los logros del tema (redondeo hacia arriba); marco con todos. Solo adornan el perfil.
 * Lee/escribe: Firebase cuentas/<id>/cos = {t?,m?} (claves de tema elegidas; ausente = ninguno), lo escribe `csSave`. Lo desbloqueado se calcula al leer con `achCalc` y `achOrd`; si un tema gana logros y lo elegido deja de cumplirse, no se muestra pero la elección no se borra. Sin estado propio.
 * NO debe: tocar S, la partida ni localStorage, cambiar logros, puntos, nivel ni reglas de juego. */
/* [clave, tema (nombre en ACHG), título, color del título y del marco] */
const CSM=[['vic','Victorias','Victorioso','#f5c542'],['com','Combate','Centinela','#ff6b6b'],['exp','Exploración','Trotamundos','#5be3b0'],['eco','Economía','Potentado','#76d6f2'],['dom','Dominio','Soberano','#b57bff'],['des','Desarrollo','Artífice','#ff9f43'],['edi','Edificios','Urbanista','#a3e635'],['lun','Luna y Arca','Visionario','#c9d1dc'],['ret','Retos','Tenaz','#f78fc1'],['cta','Cuenta','Embajador','#5b8cff']];
/* Adornos del marco por tema: [esquina superior izquierda (22×22, las otras tres son su reflejo), remate centrado arriba (44×10)], en SVG de un color. La esquina se ciñe a los bordes y el remate no pasa de 9 px de alto para no tapar el texto */
const CSA={
vic:['<path d="M2 21C2 10 10 2 21 2" fill="none"/><path d="M3 15q6-1 6-6q-6 0-6 6zM6 9q6 1 8-4q-6-2-8 4zM3 21q5-1 5-5q-5 0-5 5zM13 5q5 2 8-2q-5-3-8 2z"/>','<path d="M22 0l1.6 3h3.4l-2.6 2.2 1 3.4-3.4-2-3.4 2 1-3.4L17 3h3.4z"/><path d="M15 3q-6-3-10 0q5 3 10 0zM29 3q6-3 10 0q-5 3-10 0z"/>'],
com:['<path d="M0 0h18l-4 4H7L4 7v7l-4 4z"/><circle cx="3" cy="3" r="1.3" fill="#111c31" stroke="none"/><path d="M19 3h3M3 19v3" fill="none"/>','<path d="M13 1l18 7M31 1L13 8" fill="none"/><path d="M16 9l3-5M28 9l-3-5" fill="none"/><path d="M11 0l5 1-3 2zM33 0l-5 1 3 2z"/>'],
exp:['<path d="M0 0l10 4-3 3-3 3z"/><path d="M11 2h11M2 11v11" fill="none"/><circle cx="14" cy="2" r="1.6"/><circle cx="2" cy="14" r="1.6"/>','<path d="M22 0l2.500 3.500L34 5l-9.500 1.500L22 10l-2.500-3.500L10 5l9.500-1.500z"/><circle cx="22" cy="5" r="1.4" fill="#111c31" stroke="none"/><path d="M3 5h4M37 5h4" fill="none"/>'],
eco:['<path d="M6 1l5 3v5l-5 3-5-3V4z" fill="none"/><path d="M6 4l2.500 2.500L6 9 3.500 6.500z"/><path d="M13 2h9M2 14v8" fill="none"/>','<ellipse cx="13" cy="5" rx="4" ry="4" fill="none"/><ellipse cx="31" cy="5" rx="4" ry="4" fill="none"/><path d="M22 0l5 4-5 6-5-6z"/>'],
dom:['<path d="M2 0v22" fill="none"/><path d="M3 1h15l-4 3.500 4 3.500H7l-4 5z"/>','<path d="M13 9l-2-8 6 4 5-5 5 5 6-4-2 8z"/><path d="M3 2h4M37 2h4" fill="none"/>'],
des:['<path d="M0 0h13l-1 3 3 2-3 3-2-1-2 2 1 2-3 3-2-3-3 1z"/><circle cx="3.500" cy="3.500" r="2.200" fill="#111c31" stroke="none"/><path d="M17 2h5M2 17v5" fill="none"/>','<path d="M2 2h9l4 4h3M42 2h-9l-4 4h-3" fill="none"/><circle cx="2" cy="2" r="1.6"/><circle cx="42" cy="2" r="1.6"/><path d="M18 2h8v7h-8z" fill="none"/><path d="M20.500 4h3v3h-3z"/>'],
edi:['<path d="M0 0h9v4H0zM10 0h10v4H10zM0 5h4v8H0zM0 14h4v8H0zM5 5h4v3H5z"/>','<path d="M9 0h4v4h5V0h8v4h5V0h4v9H9z" stroke="none"/><path d="M20 9V7a2 2 0 0 1 4 0v2z" fill="#111c31" stroke="none"/>'],
lun:['<path d="M11 1A8 8 0 1 0 11 13A6.500 6.500 0 1 1 11 1z"/><circle cx="16" cy="4" r="1.2"/><circle cx="3" cy="18" r="1.2"/>','<ellipse cx="22" cy="5" rx="17" ry="3.500" fill="none"/><circle cx="22" cy="5" r="4"/><path d="M36 0l5 3-6 2z"/>'],
ret:['<rect x="1" y="1" width="11" height="5" rx="2.500" fill="none"/><rect x="1" y="9" width="5" height="9" rx="2.500" fill="none"/><path d="M15 3h3M20 2l2-1M3 21v1" fill="none"/>','<path d="M25 0l-10 6h6l-2 4 10-6h-6z"/><path d="M4 3l7 2M40 3l-7 2" fill="none"/>'],
cta:['<path d="M6 0l1.8 4.200L12 6 7.800 7.800 6 12 4.200 7.800 0 6l4.200-1.800z"/><path d="M11 3q6-2 10 0M3 11q-2 6 0 10" fill="none"/><circle cx="20" cy="3" r="1.6"/><circle cx="3" cy="20" r="1.6"/>','<path d="M10 5h24" fill="none"/><circle cx="10" cy="5" r="2.500"/><circle cx="34" cy="5" r="2.500"/><path d="M22 0l1.500 3.500L27 5l-3.500 1.500L22 10l-1.500-3.500L17 5l3.500-1.500z"/>']};
/* Estilos `.fm-<tema>`: se generan una vez al cargar, como capa sobre la ficha que no recibe toques ni cambia su tamaño */
(()=>{const u=(w,h,c,b,t)=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" fill="${c}" stroke="${c}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${t?`<g transform="${t}">${b}</g>`:b}</svg>`)}")`,s=document.createElement('style');
s.textContent=CSM.map(([k,,,c])=>{const[a,m]=CSA[k];return`.fm-${k}::after{background-image:${u(44,10,c,m)},${[0,'matrix(-1 0 0 1 22 0)','matrix(1 0 0 -1 0 22)','matrix(-1 0 0 -1 22 22)'].map(t=>u(22,22,c,a,t)).join()}}`}).join('');
document.head.appendChild(s)})();
/* Elección leída de Firebase → solo claves conocidas */
const csCl=d=>{const o={};for(const k of['t','m'])if(d&&CSM.some(c=>c[0]===d[k]))o[k]=d[k];return o};
/* Estado de cada tema con las victorias `vg` de un perfil (propio o ajeno): h logros hechos, qt y qm los que piden título y marco, t y m si están desbloqueados */
function csUn(vg){const o=achOrd(achCalc(vg));return CSM.map(([k,n,ti,c])=>{const l=(o.find(x=>x.g[0]===n)||{l:[]}).l,h=l.filter(e=>e.t).length,qm=l.length,qt=Math.ceil(qm/2);return{k,n,ti,c,h,qt,qm,t:qm>0&&h>=qt,m:qm>0&&h===qm}})}
/* Lo que muestra un perfil `p` {vg,cos}: lo elegido si sigue desbloqueado */
function csSh(p){const e=p&&p.cos;if(!e||!(e.t||e.m))return{};const u=csUn(p.vg);return{t:u.find(x=>x.k===e.t&&x.t),m:u.find(x=>x.k===e.m&&x.m)}}
/* Para pintar: título bajo el nombre, y clases (con la forma del tema) y color del marco */
const csTt=s=>s&&s.t?`<span class=cst style="color:${s.t.c}">${s.t.ti}</span>`:'',
csFc=s=>s&&s.m?' fm fm-'+s.m.k:'',
csFs=s=>s&&s.m?` style="--fm:${s.m.c}"`:'';
async function csSave(e){const o=csCl(e);if(!await acPatch({[`cuentas/${ACC.id}/cos`]:Object.keys(o).length?o:null}))return false;ACC.cos=o;return true}
