/* tutorial.js — Tutorial: lecciones (TUT), lista del menú de la cuenta (tuOpen), partida de una lección (tuStart, tuSet), objetivos (tuBar, tuChk) y límites de la lección (envuelve las órdenes; `tuTab` pestañas, `tuZn` zonas).
 * Lee: S, GIDX, ACC. Escribe: S.tu, S.fin (con glFin) y, al crear, los recursos iniciales; la entrada `tu` del índice.
 * NO debe: tocar partidas normales ni definir cifras de reglas (van en LVP.tu). Textos a aprobar. */
/* n nombre, g icono, d texto, m marcador de `pg`, max nivel tope de cada edificio permitido, t tecnologías permitidas, v pestañas visibles (sin `v`, Colonia y Laboratorio), s tope de naves (en casa y en cola), o objetivos [texto, valor, meta]. Sin `o` = aún no disponible */
const TUT={a:{n:'Primeros pasos',g:'build',d:'Haz crecer tu primera colonia: minas, requisitos, laboratorio e investigación. La mina de metal de nivel 3 pide antes un Almacén mayor, y este exige Logística (rama Economía): míralo en su ficha.',m:'tua',max:{z:1,a:2,m:3,c:2,l:1},t:['o','l'],
o:[['Mina de metal al nivel 3',()=>S.cs[0].b.m,3],['Mina de cristal al nivel 2',()=>S.cs[0].b.c,2],['Construye el Laboratorio',()=>S.cs[0].b.l,1],['Investiga Gestión económica',()=>S.tech.o||0,1],['Investiga Logística',()=>S.tech.l||0,1]]},
b:{n:'Expansión',g:'scout',d:'Funda tu segunda colonia: sube el Astillero, abre la rama Expansión, explora la zona de al lado y coloniza su planeta. Las zonas se exploran desde el mapa.',m:'tub',v:['b','i','p','m'],max:{z:1,m:4,c:3,g:3,a:3,l:1,s:2},t:['z','p','c'],s:{e:2,c:1},
o:[['Astillero al nivel 2',()=>S.cs[0].b.s,2],['Investiga Programa de expansión',()=>S.tech.z||0,1],['Investiga Propulsión',()=>S.tech.p||0,1],['Investiga Colonización',()=>S.tech.c||0,1],['Explora una zona',()=>(S.fg||[]).length,1],['Explora un planeta',()=>S.known.filter(i=>i).length,1],['Coloniza el planeta',()=>S.cs.length-1,1]]},
c:{n:'Combate',g:'raid',d:'Prepara tu primer ataque: abre la rama Militar, levanta las Murallas, construye corsarios, explora la zona de al lado y saquea su puesto rival. Las zonas se exploran desde el mapa.',m:'tuc',v:['b','i','p','m','r'],max:{z:1,m:4,c:3,g:3,a:3,l:1,s:2,w:1},t:['w','y','d'],s:{e:2,r:3},
o:[['Investiga Mando militar',()=>S.tech.w||0,1],['Investiga Tácticas de combate',()=>S.tech.y||0,1],['Investiga Ingeniería defensiva',()=>S.tech.d||0,1],['Construye las Murallas',()=>S.cs[0].b.w,1],['Construye 3 corsarios',()=>S.cnt.cor||0,3],['Explora una zona',()=>(S.fg||[]).length,1],['Explora el puesto rival',()=>S.rk.length,1],['Saquea el puesto',()=>S.cnt.sac||0,1]]},
d:{n:'Imperio',g:'outpost',d:'Red, comercio y vasallos.'}};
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
function tuSet(k){if(!tuOk(k))return;S.tu=k;V='b';const x={b:LVP.tu.x,c:LVP.tu.y}[k];if(!x){Object.assign(S.cs[0].r,LVP.tu.r);return}
Object.assign(S.cs[0].b,x.b);Object.assign(S.cs[0].r,x.r);Object.assign(S.tech,x.t);S.fleet={e:x.e||0,c:0};tuMap(k)}
/* Mapa de las lecciones 2 y 3: un solo destino (un planeta en la 2, un puesto rival en la 3) en una zona contigua a la central y sin nebulosa (se busca el id cuya posición lo cumple; se vacían las cachés del mapa) */
function tuMap(k){const r=k==='c',h=S.u[0];S.ark={};S.gx={t:0,e:0,a:0};S.fg=[];for(let d=3;d<=4;d++)for(let id=r?100:1,n=id+99;id<n;id++){const o={id,name:r?'Skarnor-R1':'Vexla-4',dist:d,rich:r?[6,5,4]:[7,6,5]};S.u=r?[h]:[h,o];S.ru=r?[o]:[];MPC=FGG=FGV=null;const i=fgGeo().of[id];if(i&&dmAdj()[0].has(i)&&!ztD(id))return}}
/* Pestañas visibles y motivo para no explorar otra zona (los usan tabVis y fgAdjWhy) */
const tuTab=k=>(((TUT[S.tu]||{}).v)||['b','i']).includes(k),
tuZn=id=>{const u=S&&(S.tu==='b'?S.u[1]:S.tu==='c'?S.ru[0]:0);return u&&id>=1000&&id<2000&&id-1000!==fgGeo().of[u.id]&&!fgIs(id)?TUNO:''};
function tuBar(){const x=S.tu&&TUT[S.tu];if(!x||!x.o)return'';const mp=x.v&&tabAct('p',P(SP))?`<button class=go style="margin-top:8px" onclick="mpOpen()">Abrir el mapa</button>`:'';return`<div class=card><b>${gly(x.g,16,'#76d6f2')} Tutorial · ${x.n}</b>${x.o.map(([t,f,n])=>{const v=Math.min(n,S.fin?n:f());return`<div class=row><span class=st>${v>=n?'✓ ':''}${t}</span><span class=st style="flex:none;color:${v>=n?'#6fcf97':'var(--tx)'}">${v}/${n}</span></div>`}).join('')}${mp}</div>`}
/* La llama tick: al cumplir los objetivos, finaliza la partida y anota la lección en la cuenta */
function tuChk(){const x=S&&S.tu&&TUT[S.tu];if(!x||!x.o||S.fin||$('#md').style.display==='flex'||!x.o.every(([,f,n])=>f()>=n))return;
glFin().then(()=>achPg(1));render();tuMd(`<b>${gly('reward',18,'#e8a86a')} Lección completada</b><p class=st>Has terminado «${x.n}».</p><div style="display:flex;gap:8px;margin-top:12px">${tuB('Ir al tutorial','tuBack()')}</div>`)}
async function tuBack(){closeM();if($('#mpo'))mpClose();await toMenu();if(!S)tuOpen()}
/* Límites de la lección: cada edificio hasta su tope (contando obras en cola), solo sus tecnologías, sin desmantelar ni renombrar */
const TUNO='No hace falta en esta lección',tuL=()=>S&&S.tu?TUT[S.tu]:0,
tuNoB=(p,k)=>{const x=tuL();return!!x&&(vb(p)[k]||0)>=(x.max[k]||0)},
tuNoT=k=>{const x=tuL();return!!x&&(!x.t.includes(k)||!!x.s&&((S.tech[k]||0)>=1||S.cs.some(c=>c.rq&&c.rq.k===k||(c.rqq||[]).some(i=>i.k===k))))},
tuNoS=(p,t)=>{const x=tuL();return!!x&&!!x.s&&(p.fl[t]||0)+[p.sq,...(p.sqq||[])].filter(i=>i&&i.t===t).length>=(x.s[t]||0)};
{const tuW=(n,no,msg)=>{const f=window[n];if(typeof f!=='function')return;window[n]=function(){return no.apply(this,arguments)?msg():f.apply(this,arguments)}},warn=()=>{toast(TUNO)};
tuW('lvWhy',tuNoB,()=>TUNO);tuW('rsWhy',(p,k)=>tuNoT(k),()=>TUNO);
tuW('build',k=>tuNoB(P(SP),k),warn);tuW('research',tuNoT,warn);
tuW('sqWhy',tuNoS,()=>TUNO);tuW('ship',t=>tuNoS(P(SP),t),warn);
['demolish','rnSave','dsOpen','abOpen','abandon','dmAvOpen','dmAvGo','xfOpen'].forEach(n=>tuW(n,()=>!!tuL(),warn))}
