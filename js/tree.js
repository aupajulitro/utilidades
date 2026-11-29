/* tree.js — Árbol de tecnologías a pantalla completa (trOpen): las 18 tecnologías agrupadas por tema (Expansión, Economía, Saqueo), en columnas según su profundidad (las que no exigen nada a la izquierda; cada tecnología queda una columna a la derecha de la más profunda que exige). Las líneas salen de la tabla única TDEP de rules.js: verdes si el requisito se cumple, apagadas si no; cada línea acaba en un bolito sobre el borde izquierdo de la tarjeta con el nivel exigido. Tarjetas: al máximo brillan en verde, sin empezar y bloqueadas se oscurecen. Se abre con el botón «Árbol de tecnologías» al principio de Laboratorio. Tocar una tecnología abre su ⓘ (infoT).
 * Lee: S.tech, S.cs (rq), T, TDEP, trq, tic, INV. Escribe: nada de S ni de localStorage. Crea y borra su propio `#tro` (no usa `#md`, para que la ⓘ se abra encima y al cerrarla el árbol siga ahí). Estado propio (no se guarda): TRL, TRQ.
 * NO debe: mutar S, tocar colas, guardado ni fórmulas. Solo el agrupado por temas (TRG) es propio; las dependencias viven en rules.js (TDEP).
 */
const TRG=[['Expansión',['p','c','m','s','n','i']],['Economía',['l','e','d','x','q','h']],['Saqueo',['y','b','a','r','f','v']]],TRX=10,TRS=180,TRW=150,TRH=52,TRB='position:absolute;width:14px;height:14px;box-sizing:border-box;border:1px solid;border-radius:50%;font:700 9px/12px system-ui,sans-serif;text-align:center;z-index:5;pointer-events:none;';let TRL=0,TRQ='';
/* Profundidad de una tecnología: 0 si no exige otras; si no, 1 + la mayor de las que exige */
const trDp=k=>TDEP[k]?1+Math.max(...TDEP[k].map(([j])=>trDp(j))):0;
/* Posición [x,y] de cada tecnología: columna según su profundidad; dentro de cada grupo, filas por orden de TRG; w = ancho total */
function trLay(){const pos={},hd=[];let y=6,dm=0;
TRG.forEach(g=>{hd.push([g[0],y]);y+=24;const cn={};g[1].forEach(k=>{const d=trDp(k),i=cn[d]||0;cn[d]=i+1;dm=Math.max(dm,d);pos[k]=[TRX+d*TRS,y+i*(TRH+8)]});y+=Math.max(...Object.values(cn))*(TRH+8)+10});
return{pos,hd,h:y,w:TRX+dm*TRS+TRW+10}}
/* Una tecnología: imagen, nombre, nivel N/máx. Al máximo: verde con brillo; empezada: normal; sin empezar y bloqueada por `trq`: oscura; sin empezar y libre: algo atenuada. 🔒 si su requisito especial no se cumple, 🧪 si se investiga en alguna colonia */
function trNode(k,q){const L=S.tech[k]||0,m=T[k].max,mx=L>=m,lk=!mx&&trq(k,L),rs=S.cs.some(c=>c.rq&&c.rq.k===k),st=mx?'box-shadow:0 0 10px #6fcf9777;':L?'':lk?'filter:grayscale(.7) brightness(.55);':'opacity:.8;';
return`<div class="tn${mx?' mx':L?' on':''}" style="left:${q[0]}px;top:${q[1]}px;width:${TRW}px;height:${TRH}px;${st}" onclick="infoT('${k}')">${tic(k)}<div><b>${T[k].n}</b><span>${L}/${m}${lk?' 🔒':''}${rs?' 🧪':''}</span></div></div>`}
function trHtml(){const{pos,hd,h,w}=trLay(),y=TRH/2,on=[],off=[],bd=[];
Object.entries(TDEP).forEach(([c,ps])=>ps.forEach(([k,n],i)=>{const a=pos[k],b=pos[c],x1=a[0]+TRW,x2=b[0],y1=a[1]+y,y2=b[1]+(ps.length>1?8+i*(TRH-16)/(ps.length-1):y),ok=(S.tech[k]||0)>=n,d=(x2-x1)/2;
(ok?on:off).push(`<path d="M${x1} ${y1}C${x1+d} ${y1} ${x2-d} ${y2} ${x2} ${y2}" fill="none" stroke="${ok?'#6fcf97':'#3b4f7d'}" stroke-width="2"/>`);
bd.push(`<div style="${TRB}left:${x2-7}px;top:${y2-7}px;${ok?'background:#6fcf97;color:#0b1220;border-color:#6fcf97':'background:#1d2b49;color:#f2c94c;border-color:#f2c94c'}" title="${T[k].n} ${n} (tienes ${S.tech[k]||0})">${n}</div>`)}));
return`<div id=trs style="overflow:auto"><div id=trc style="position:relative;height:${h}px;width:${w}px;min-width:${w}px;max-width:none"><svg width="${w}" height="${h}" style="position:absolute;left:0;top:0;overflow:visible;pointer-events:none">${off.join('')}${on.join('')}</svg>${hd.map(([g,t])=>`<div class=th style="top:${t}px">${g}</div>`).join('')}${Object.keys(pos).map(k=>trNode(k,pos[k])).join('')}${bd.join('')}</div></div><div class=tri><b>Árbol de tecnologías</b></div><button class=trx type=button aria-label=Cerrar onclick="trClose()">✕</button>`}
const trSg=()=>JSON.stringify([S.tech,S.cs.map(c=>c.rq&&c.rq.k),Object.keys(T).map(k=>trq(k,S.tech[k]||0)),INV.size]);
/* Repinta conservando el scroll (vertical y horizontal) */
function trRef(){const o=$('#tro');if(!o||!S)return;const s=$('#trs'),t=s?s.scrollTop:0,l=s?s.scrollLeft:0;TRQ=trSg();o.innerHTML=trHtml();const n=$('#trs');n.scrollTop=t;n.scrollLeft=l}
function trOpen(){if(!S)return;let o=$('#tro');if(!o){o=document.createElement('div');o.id='tro';document.body.appendChild(o)}trRef();if(!TRL)TRL=setInterval(trLive,1000)}
function trClose(){const o=$('#tro');if(o)o.remove()}
/* Cada segundo repinta solo si cambia algo (nivel, investigación en curso, requisito cumplido, imágenes cargadas); se para sola al cerrar. */
function trLive(){if(!$('#tro')){clearInterval(TRL);TRL=0;return}if(!S){trClose();return}if(trSg()!==TRQ)trRef()}
