/* state.js — Globales de sesión: S (partida), SP (planeta elegido), V (pestaña: b Colonia, i Laboratorio, p Puerto, k Mercado, e Imperio), SUBP/SUBE (sub-pestaña de Puerto: f Astillero (por defecto al arrancar, v328), c Lugares, m Misiones; de Imperio; no se guardan), TABMAP (ids antiguos f,m,r,x,q → [pestaña, sub-pestaña]), code, dirty, st, err; accesores P/U/R; helpers de flota mOr/flSum/selFl (v238); LOG.
 * Lee al arrancar localStorage: je_v. `code` es el uid de Firebase Auth (lo fija auth.js al entrar; arranca vacío). Escribe: nada más (S lo escriben engine/actions/storage).
 * NO debe: contener lógica de reglas ni HTML.
 * Movido tal cual de juego-espacial.html original; ver ARCHITECTURE.md. */
const TABMAP={f:['p','f'],m:['p','c'],r:['p','c'],x:['k'],q:['e','q']},TABLS=localStorage.getItem('je_v'),TABX=TABMAP[TABLS];
let S=null,SP=0,SUBP=TABX&&TABX[0]==='p'?TABX[1]:'f',SUBE=TABX&&TABX[0]==='e'?TABX[1]:'s',V=['b','i','p','k','e'].includes(TABLS)?TABLS:TABX?TABX[0]:'b',code='',dirty=false,st='',err='';
const P=id=>S.cs.find(c=>c.id===id),UB=id=>S.u.find(p=>p.id===id)||S.ru.find(p=>p.id===id)||(id>=6000?mcU(id):id>=5000?gxU(id):id>=3000?poU(id):id>=2000?ivU(id):id>=1000?fgZ(id):undefined);
/* U(id): como UB, pero una colonia con nombre propio (p.nm) devuelve una copia con ese nombre; UB da el original */
const U=id=>{const u=UB(id),p=id<100&&S.cs&&P(id);return p&&p.nm?{...u,name:p.nm}:u};
const R=p=>p.nj?S.net:p.r,mem=()=>S.cs.filter(p=>p.nj);
/* Flotas por planeta (v238): cada colonia lleva su flota en p.fl; mOr(m) = colonia de origen de una misión (sin `o` o si ya no existe, el Hogar); flSum(t) = total en casa de un modelo sumando todas las colonias; selFl() = flota de la colonia seleccionada. */
const mOr=m=>P(m.o)||S.cs[0],flSum=t=>S.cs.reduce((a,p)=>a+((p.fl||{})[t]||0),0),selFl=()=>P(SP).fl;
let LOG=null;
