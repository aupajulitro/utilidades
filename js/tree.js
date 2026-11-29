/* tree.js — Árbol de tecnologías a pantalla completa (trOpen): lista vertical, sin scroll lateral, de las 18 tecnologías por temas (Expansión, Economía, Saqueo). Cada tecnología es una tarjeta con una cadena de casillas, una por nivel (cada nivel depende del anterior): verde lleno = hecho; borde verde = se puede investigar ya (tocarlo pide confirmación y la inicia en la colonia seleccionada); borde discontinuo = siguiente nivel bloqueado (tocarlo dice por qué); oscuro = aún no. Debajo, lo que exige el siguiente nivel (otras tecnologías con ✓/✗, tocables para saltar a ellas; requisitos propios en 🔒) y qué abre cada nivel. Las dependencias salen de TDEP (rules.js); solo el agrupado por temas (TRG) es propio. Tecnologías sin empezar: cabecera oscurecida. Se abre con el botón «Árbol de tecnologías» al principio de Laboratorio. Tocar el nombre abre su ⓘ (infoT).
 * Lee: S.tech, S.cs (rq), SP, T, TDEP, trq, trS, trDe, cost, tT, R, lv, tic, INV. Escribe: nada de S ni de localStorage; para investigar llama a `research(k)` (actions.js) tras `cfOpen`. Crea y borra su propio `#tro` (no usa `#md`, para que la ⓘ y la confirmación se abran encima y al cerrarlas el árbol siga ahí). Estado propio (no se guarda): TRL, TRQ.
 * NO debe: mutar S directamente, tocar colas, guardado ni fórmulas.
 */
const TRG=[['Expansión',['p','c','s','m','n','i']],['Economía',['l','e','d','x','q','h']],['Saqueo',['y','b','a','r','f','v']]];let TRL=0,TRQ='';
const trNl=(k,L)=>k==='h'?Math.max(3,L+1):L+1;
/* Por qué no se puede empezar el siguiente nivel de k en la colonia p ('' si se puede): nivel máximo, sin Laboratorio, requisitos (trq), nivel de Laboratorio, colonia ocupada o tecnología ya en investigación en otro planeta. Mismas condiciones que la tarjeta de Laboratorio y `research` */
function trWhy(k,p){return rsWhy(p,k)}
/* Etiqueta de una dependencia: ✓ verde si se cumple, ✗ amarilla con lo que tienes si no; tocarla salta a esa tecnología */
const trCp=(j,n)=>{const h=S.tech[j]||0,ok=h>=n,c=ok?'#6fcf97':'#f2c94c';return`<span onclick="trJump('${j}')" style="display:inline-block;margin:2px 4px 2px 0;padding:2px 8px;border:1px solid ${c};border-radius:10px;font-size:12px;color:${c}">${ok?'✓':'✗'} ${T[j].n} ${n}${ok?'':` (tienes ${h})`}</span>`};
/* Coste en texto: metal, cristal y gas; los que no se pueden pagar con `R(p)` en rojo (`lack`) con «en (tiempo)», «sin producción» o «mejora el almacén» */
const trCh=(c,p)=>Object.keys(c).map(k=>{const v=c[k],r=R(p)[k]||0,lk=r<v;let t=`${fmt(v)} ${RN[k]}`;if(lk){const q=prodN(p,IDX[k]);t+=v>capN(p,k)?' · mejora el almacén':q<=0?' · sin producción':' · en '+fmtT(Math.ceil((v-r)/q))}return`<span class="${lk?'lack':''}" style="${lk?'color:#ff8a8a;':''}margin-right:10px;white-space:nowrap">${t}</span>`}).join('');
/* Una tecnología: cabecera (imagen, nombre, nivel), cadena de casillas y requisitos del siguiente nivel */
function trCard(k,p){const t=T[k],L=S.tech[k]||0,m=t.max,mx=L>=m,rs=S.cs.some(c=>c.rq&&c.rq.k===k),go=!trWhy(k,p),lb=p?lv(p,'l'):0,Lv=p?rqL(p,k):L,
bs='flex:1 1 0;min-width:0;max-width:30px;height:28px;box-sizing:border-box;border-radius:6px;display:flex;align-items:center;justify-content:center;font:700 12px system-ui,sans-serif;position:relative;z-index:1;',
bx=Array.from({length:m},(_,i)=>{const n=i+1;
if(n<=L)return`<div style="${bs}background:#6fcf97;color:#0b1220;border:2px solid #6fcf97">${n}</div>`;
if(n===L+1&&rs)return`<div style="${bs}background:#2a2410;color:#f2c94c;border:2px solid #f2c94c;font-size:11px">🧪</div>`;
if(p&&(p.rqq||[]).some(it=>it.k===k&&it.L+1===n))return`<div onclick="rsAsk('${k}',${n})" style="${bs}background:#2a2410;color:#f2c94c;border:2px solid #f2c94c;cursor:pointer">${n}</div>`;
if(n===Lv+1){if(go)return`<div onclick="trAsk('${k}')" style="${bs}background:#0f2a1f;color:#6fcf97;border:2px solid #6fcf97;box-shadow:0 0 6px #6fcf9788;cursor:pointer">${n}</div>`;
return`<div onclick="trTip('${k}')" style="${bs}background:#101a30;color:#7d8fb5;border:2px dashed #3b4f7d">${n}</div>`}
return`<div style="${bs}background:#0b1222;color:#3e4d70;border:1px solid #1d2b49">${n}</div>`}).join(''),
de=trDe(k,Lv),sp=trS(k,Lv),ab={};
Object.entries(TDEP).forEach(([j,r])=>r.forEach(([x,n])=>{if(x===k)(ab[n]=ab[n]||[]).push(j)}));
let rq='';if(Lv<m){const lab=lb>0&&lb<trNl(k,Lv)?`<span style="display:inline-block;margin:2px 4px 2px 0;padding:2px 8px;border:1px solid #f2c94c;border-radius:10px;font-size:12px;color:#f2c94c">✗ Laboratorio ${trNl(k,Lv)} (tienes ${lb})</span>`:'';
if(de.length||sp.length||lab)rq=`<div style="margin-top:8px"><div class=st>Nivel ${Lv+1} exige:</div>${de.map(([j,n])=>trCp(j,n)).join('')}${lab}${sp.map(x=>`<div style="color:#f2c94c;font-size:12px;margin-top:2px">🔒 ${x}</div>`).join('')}</div>`}
const op=Object.keys(ab).map(Number).sort((a,b)=>a-b).map(n=>`<div class=st style="margin-top:4px">Con nivel ${n} abre: ${ab[n].map(j=>`<span onclick="trJump('${j}')" style="color:#9db4e6;text-decoration:underline">${T[j].n}</span>`).join(', ')}</div>`).join('');
return`<div id="trk_${k}" style="scroll-margin-top:64px;margin:0 10px 10px;padding:10px;border:1px solid ${mx?'#6fcf97':'var(--ln)'};${L&&!mx?'border-left:4px solid #6fcf97;':''}border-radius:12px;background:${L?'#17233f':'#0e1629'};${mx?'box-shadow:0 0 10px #6fcf9744;':''}">
<div onclick="infoT('${k}')" style="display:flex;align-items:center;gap:10px;margin-bottom:8px;${L?'':'filter:grayscale(.7) brightness(.6);'}"><div style="flex:none">${tic(k)}</div><div style="flex:1;min-width:0"><b style="font-size:15px">${t.n}</b><div class=st>Nivel ${L}/${m}${mx?' · completa ✓':''}${rs?' · 🧪 investigando':''}</div></div><span>ⓘ</span></div>
<div style="position:relative;display:flex;gap:4px;max-width:${m*34}px"><div style="position:absolute;left:0;right:0;top:13px;height:2px;background:#26344f"></div>${L?`<div style="position:absolute;left:0;top:13px;height:2px;width:${(L-.5)/m*100}%;background:#6fcf97"></div>`:''}${bx}</div>${rq}${op}</div>`}
function trHtml(){const p=P(SP),labs=S.cs.filter(c=>lv(c,'l')>0);
const top=`<div style="margin:0 10px 8px"><div class=st>${p?lv(p,'l')>0?`Investigas en <b>${U(p.id).name}</b> (Laboratorio ${lv(p,'l')}).`:`<b>${U(p.id).name}</b> no tiene Laboratorio.`:''}</div>${labs.length>1?`<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:6px">${labs.map(c=>`<button type=button onclick="selPlanet(${c.id})" style="padding:5px 10px;border-radius:8px;border:1px solid ${c.id===SP?'#6fcf97':'var(--ln)'};background:#1d2b49;color:var(--tx)">${U(c.id).name}</button>`).join('')}</div>`:''}</div>
<div class=st style="margin:0 10px 6px;line-height:1.5">Cada casilla es un nivel. <b style="color:#6fcf97">Verde lleno</b>: hecho. <b style="color:#6fcf97">Borde verde</b>: puedes investigarlo (tócalo). <b>Borde discontinuo</b>: bloqueado (tócalo y te digo por qué). <b style="color:#f2c94c">Amarillo</b>: en cola (tócalo para quitarla). Oscuro: aún no. Toca el nombre para ver los detalles.</div>`;
return`<style>#tro .ic{width:46px!important;height:46px!important;min-width:46px}#tro .ic img,#tro .ic svg{width:100%;height:100%;object-fit:cover}</style><div id=trs style="overflow-x:hidden;overflow-y:auto"><div id=trc style="position:relative;width:100%;max-width:none;min-width:0;height:auto;padding-bottom:30px">${top}${TRG.map(g=>`<div style="margin:14px 10px 8px;font:700 13px system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#9db4e6">${g[0]}</div>`+g[1].map(k=>trCard(k,p)).join('')).join('')}</div></div><div class=tri><b>Árbol de tecnologías</b></div><button class=trx type=button aria-label=Cerrar onclick="trClose()">✕</button>`}
/* Tocar una casilla bloqueada: dice por qué; tocar una dependencia: salta a esa tecnología */
function trTip(k){const w=trWhy(k,P(SP));if(w)toast(w)}
function trJump(k){const e=$('#trk_'+k);if(e)e.scrollIntoView({behavior:'smooth',block:'center'})}
/* Tocar una casilla con borde verde: confirmación con coste y tiempo (en rojo lo que falta); la acción real es `research` de actions.js */
function trAsk(k){const p=P(SP),w=trWhy(k,p);if(w){toast(w);return}const L=rqL(p,k),c=cost(T[k].b,T[k].f,L),ok=Object.keys(c).every(r=>(R(p)[r]||0)>=c[r]);
cfOpen({t:`Investigar ${T[k].n} nivel ${L+1}`,i:`<p>Coste: ${trCh(c,p)}</p><p>Tiempo: <b>${fmtT(tT(k,L,p))}</b> en <b>${U(p.id).name}</b>.</p>${ok?'':'<p style="color:#ff8a8a">Ahora no tienes recursos suficientes.</p>'}`,g:ok?(p.rq?'Encolar':'Investigar'):'Entendido',f:ok?()=>trDo(k):()=>0})}
function trDo(k){research(k);trRef()}
const trSg=()=>JSON.stringify([SP,S.tech,S.cs.map(c=>[c.id,lv(c,'l'),c.rq&&c.rq.k,(c.rqq||[]).map(i=>i.k+i.L).join()]),Object.keys(T).map(k=>[trq(k,S.tech[k]||0),trWhy(k,P(SP))]),INV.size]);
/* Repinta conservando el scroll */
function trRef(){const o=$('#tro');if(!o||!S)return;const s=$('#trs'),t=s?s.scrollTop:0;TRQ=trSg();o.innerHTML=trHtml();$('#trs').scrollTop=t}
function trOpen(){if(!S)return;let o=$('#tro');if(!o){o=document.createElement('div');o.id='tro';document.body.appendChild(o)}trRef();if(!TRL)TRL=setInterval(trLive,1000)}
function trClose(){const o=$('#tro');if(o)o.remove()}
/* Cada segundo repinta solo si cambia algo (nivel, investigación en curso, colonia, requisito cumplido, imágenes cargadas); se para sola al cerrar. */
function trLive(){if(!$('#tro')){clearInterval(TRL);TRL=0;return}if(!S){trClose();return}if(trSg()!==TRQ)trRef()}