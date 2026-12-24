/* tutorial.js — Tutorial: lecciones (TUT), lista del menú de la cuenta (tuOpen), partida de una lección (tuStart, tuSet), objetivos (tuBar, tuChk) y límites de la lección (envuelve lvWhy y build).
 * Lee: S, GIDX, ACC. Escribe: S.tu, S.fin (con glFin) y, al crear, los recursos iniciales; la entrada `tu` del índice.
 * NO debe: tocar partidas normales ni definir cifras de reglas (van en LVP.tu). Textos a aprobar. */
/* n nombre, g icono, d texto, m marcador de `pg`, max nivel tope de cada edificio permitido, t tecnologías permitidas, o objetivos [texto, valor, meta]. Sin `o` = aún no disponible */
const TUT={a:{n:'Primeros pasos',g:'build',d:'Haz crecer tu primera colonia: minas, requisitos, laboratorio e investigación. La mina de metal de nivel 3 pide antes un Almacén mayor, y este exige Logística (rama Economía): míralo en su ficha.',m:'tua',max:{z:1,a:2,m:3,c:2,l:1},t:['o','l'],
o:[['Mina de metal al nivel 3',()=>S.cs[0].b.m,3],['Mina de cristal al nivel 2',()=>S.cs[0].b.c,2],['Construye el Laboratorio',()=>S.cs[0].b.l,1],['Investiga Gestión económica',()=>S.tech.o||0,1],['Investiga Logística',()=>S.tech.l||0,1]]},
b:{n:'Expansión',g:'scout',d:'Explorar y colonizar.'},c:{n:'Combate',g:'raid',d:'Naves, defensas y saqueos.'},d:{n:'Imperio',g:'outpost',d:'Red, comercio y vasallos.'}};
const tuOk=k=>!!(TUT[k]&&TUT[k].o),
tuG=k=>Object.entries(GIDX.g).find(([,x])=>x.tu===k),
tuDone=k=>{const x=tuG(k);if(x&&x[1].f)return true;return!!(ACC&&ACD===key()&&Object.values(ACC.pg||{}).some(o=>o[TUT[k].m]))},
tuMd=h=>{const m=$('#md');m.style.display='flex';m.innerHTML=`<div class=card style="width:100%;max-width:420px">${h}</div>`},
tuB=(t,f,sec)=>`<button class=go style="flex:1${sec?';background:#26344f;color:var(--tx)':''}" onclick="${f}">${t}</button>`;
function tuOpen(){tuMd(`<b>Tutorial</b><p class=st>Lecciones cortas para aprender a jugar. No cambian tus partidas.</p>${Object.entries(TUT).map(([k,x])=>`<button type=button class=scl${x.o?` onclick="tuPick('${k}')"`:' style="opacity:.5"'}>${gly(x.g,26,'#76d6f2')}<span><b>${x.n}</b> <span class="glf ${x.o&&tuDone(k)?'en':'fi'}">${!x.o?'Próximamente':tuDone(k)?'Hecha':'Pendiente'}</span><span class=st>${x.d}</span></span></button>`).join('')}<div style="display:flex;margin-top:12px">${tuB('Cerrar','closeM()',1)}</div>`)}
function tuPick(k){if(!tuOk(k))return;const x=TUT[k],g=tuG(k),go=g&&!g[1].f;
tuMd(`<b>${gly(x.g,18,'#76d6f2')} ${x.n}</b><p class=st>${x.d}</p>${x.o.map(o=>`<p class=st>${tuDone(k)?'✓':'•'} ${o[0]}</p>`).join('')}<div style="display:flex;gap:8px;margin-top:12px">${tuB('Volver','tuOpen()',1)}${go?tuB('Repetir',`tuStart('${k}')`,1)+tuB('Continuar',`closeM();glGo('${g[0]}')`):tuB(tuDone(k)?'Repetir':'Empezar',`tuStart('${k}')`)}</div>`)}
/* Crea la partida de la lección; si ya había una, la sustituye */
async function tuStart(k){if(!tuOk(k)||GLB)return;GLB=1;
try{if(!await glIdx()){toast('No se pudo conectar con Firebase');return}
const old=tuG(k),id=glId();if(old)delete GIDX.g[old[0]];GIDX.g[id]={n:'Tutorial · '+TUT[k].n,t:Date.now(),tu:k};GIDX.u=id;
if(!await glSave()){await glIdx();toast('No se pudo crear la lección');return}
if(old)try{await authFetch(`${DB}/colonias/${key()}/p/${old[0]}.json`,{method:'DELETE'})}catch(e){}
closeM();GAME=id;err='';load(code)}finally{GLB=0}}
/* Partida recién creada por load: la deja lista para la lección */
function tuSet(k){if(!tuOk(k))return;S.tu=k;Object.assign(S.cs[0].r,LVP.tu.r);V='b'}
function tuBar(){const x=S.tu&&TUT[S.tu];if(!x||!x.o)return'';return`<div class=card><b>${gly(x.g,16,'#76d6f2')} Tutorial · ${x.n}</b>${x.o.map(([t,f,n])=>{const v=Math.min(n,S.fin?n:f());return`<div class=row><span class=st>${v>=n?'✓ ':''}${t}</span><span class=st style="flex:none;color:${v>=n?'#6fcf97':'var(--tx)'}">${v}/${n}</span></div>`}).join('')}</div>`}
/* La llama tick: al cumplir los objetivos, finaliza la partida y anota la lección en la cuenta */
function tuChk(){const x=S&&S.tu&&TUT[S.tu];if(!x||!x.o||S.fin||$('#md').style.display==='flex'||!x.o.every(([,f,n])=>f()>=n))return;
glFin().then(()=>achPg(1));render();tuMd(`<b>${gly('reward',18,'#e8a86a')} Lección completada</b><p class=st>Has terminado «${x.n}».</p><div style="display:flex;gap:8px;margin-top:12px">${tuB('Ver la colonia','closeM()',1)}${tuB('Ir al tutorial','tuBack()')}</div>`)}
async function tuBack(){closeM();await toMenu();if(!S)tuOpen()}
/* Límites de la lección: cada edificio hasta su tope (contando obras en cola), solo sus tecnologías, sin desmantelar ni renombrar */
const TUNO='No hace falta en esta lección',tuL=()=>S&&S.tu?TUT[S.tu]:0,
tuNoB=(p,k)=>{const x=tuL();return!!x&&(vb(p)[k]||0)>=(x.max[k]||0)},
tuNoT=k=>{const x=tuL();return!!x&&!x.t.includes(k)};
{const tuW=(n,no,msg)=>{const f=window[n];if(typeof f!=='function')return;window[n]=function(){return no.apply(this,arguments)?msg():f.apply(this,arguments)}},warn=()=>{toast(TUNO)};
tuW('lvWhy',tuNoB,()=>TUNO);tuW('rsWhy',(p,k)=>tuNoT(k),()=>TUNO);
tuW('build',k=>tuNoB(P(SP),k),warn);tuW('research',tuNoT,warn);
['demolish','rnSave'].forEach(n=>tuW(n,()=>!!tuL(),warn))}
