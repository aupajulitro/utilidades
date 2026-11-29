/* tree.js — Árbol de tecnologías a pantalla completa (trOpen): las 18 tecnologías agrupadas por tema (Expansión, Economía, Saqueo), con líneas hacia las que exigen otras tecnologías (Convoyes ← Colonización y Propulsión; Ingeniería naval ← Bodegas, Armamento, Blindaje y Rutas). Se abre con el botón «Árbol de tecnologías» al principio de Laboratorio. Tocar una tecnología abre su ⓘ (infoT).
 * Lee: S.tech, S.cs (rq), T, trq, tic, INV. Escribe: nada de S ni de localStorage. Crea y borra su propio `#tro` (no usa `#md`, para que la ⓘ se abra encima y al cerrarla el árbol siga ahí). Estado propio (no se guarda): TRL, TRQ.
 * NO debe: mutar S, tocar colas, guardado ni fórmulas. Los grupos y las líneas (TRG, TRD) son una tabla propia: si cambia un requisito entre tecnologías en rules.js (`trN`, `trC`), hay que cambiarla aquí.
 */
const TRG=[['Expansión',['p','c','m','n','s'],'i'],['Economía',['e','x','q','l','d','h']],['Saqueo',['y','b','a','f','r'],'v']],TRD={i:['c','p'],v:['b','a','f','r']},TRX=[10,200],TRW=150,TRH=52;let TRL=0,TRQ='';
/* Posición [x,y] de cada tecnología: las básicas en la columna izquierda por grupos; las derivadas (i, v) a la derecha, a media altura de sus requisitos */
function trLay(){const pos={},hd=[];let y=6;
TRG.forEach(g=>{hd.push([g[0],y]);y+=24;g[1].forEach(k=>{pos[k]=[TRX[0],y];y+=TRH+8});if(g[2]){const ys=TRD[g[2]].map(k=>pos[k][1]);pos[g[2]]=[TRX[1],(Math.min(...ys)+Math.max(...ys))/2]}y+=10});
return{pos,hd,h:y}}
/* Una tecnología: imagen, nombre, nivel N/máx; verde al máximo, 🔒 si su requisito especial (saqueos, otras tecnologías, edificios) no se cumple, 🧪 si se investiga en alguna colonia */
function trNode(k,q){const L=S.tech[k]||0,m=T[k].max,mx=L>=m,lk=!mx&&trq(k,L),rs=S.cs.some(c=>c.rq&&c.rq.k===k);
return`<div class="tn${mx?' mx':L?' on':''}" style="left:${q[0]}px;top:${q[1]}px;width:${TRW}px;height:${TRH}px" onclick="infoT('${k}')">${tic(k)}<div><b>${T[k].n}</b><span>${L}/${m}${lk?' 🔒':''}${rs?' 🧪':''}</span></div></div>`}
function trHtml(){const{pos,hd,h}=trLay(),y=TRH/2;
const ed=Object.entries(TRD).flatMap(([c,ps])=>ps.map(k=>{const a=pos[k],b=pos[c],x1=a[0]+TRW,x2=b[0];return`<path d="M${x1} ${a[1]+y}C${x1+25} ${a[1]+y} ${x2-25} ${b[1]+y} ${x2} ${b[1]+y}" fill="none" stroke="#3b4f7d" stroke-width="2"/>`})).join('');
return`<div id=trs><div id=trc style="height:${h}px"><svg>${ed}</svg>${hd.map(([g,t])=>`<div class=th style="top:${t}px">${g}</div>`).join('')}${Object.keys(pos).map(k=>trNode(k,pos[k])).join('')}</div></div><div class=tri><b>Árbol de tecnologías</b></div><button class=trx type=button aria-label=Cerrar onclick="trClose()">✕</button>`}
const trSg=()=>JSON.stringify([S.tech,S.cs.map(c=>c.rq&&c.rq.k),Object.keys(T).map(k=>trq(k,S.tech[k]||0)),INV.size]);
/* Repinta conservando el scroll */
function trRef(){const o=$('#tro');if(!o||!S)return;const s=$('#trs'),t=s?s.scrollTop:0;TRQ=trSg();o.innerHTML=trHtml();$('#trs').scrollTop=t}
function trOpen(){if(!S)return;let o=$('#tro');if(!o){o=document.createElement('div');o.id='tro';document.body.appendChild(o)}trRef();if(!TRL)TRL=setInterval(trLive,1000)}
function trClose(){const o=$('#tro');if(o)o.remove()}
/* Cada segundo repinta solo si cambia algo (nivel, investigación en curso, requisito cumplido, imágenes cargadas); se para sola al cerrar. */
function trLive(){if(!$('#tro')){clearInterval(TRL);TRL=0;return}if(!S){trClose();return}if(trSg()!==TRQ)trRef()}
