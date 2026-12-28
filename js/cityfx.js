/* cityfx.js — «Colonia viva»: adornos animados de la vista de colonia (chispas, brillos, balizas, ventanas, puertas y estrella fugaz). Solo devuelve HTML; coordenadas en píxeles del lienzo de city.js (1344×756) y animaciones en style.css (`.cie`).
 * Lee: nada de S (city.js decide qué edificios los llevan). Escribe: nada.
 * NO debe: mutar S, recibir toques, tocar colas, guardado ni fórmulas. */
/* Por edificio (`ark` = Arca en obra): s chispas [x,y,tamaño] · g brillos [x,y,ancho,alto,color] · b balizas [x,y] · w ventanas que se apagan [x,y,ancho,alto] */
const CFX={
ark:{s:[[107,241,30],[210,238,26],[171,201,22]],b:[[71,101],[33,156]]},
s:{s:[[960,655,34],[915,641,20]]},
z:{b:[[739,33],[691,165],[789,156]],w:[[771,99,9,5]]},
v:{b:[[261,287]],w:[[237,336,8,6],[251,336,8,6]]},
p:{b:[[1090,522]]},
o:{g:[[752,396,46,46,'#ffe9a8']],w:[[790,409,11,5],[808,408,11,5],[793,422,11,6],[720,420,10,6]]},
u:{g:[[553,420,52,46,'#7fe9ff']],w:[[447,409,4,8],[467,407,4,8],[445,422,4,8],[467,421,4,8],[423,428,4,8],[530,397,4,7]]},
c:{g:[[88,551,56,62,'#6ff0ff'],[215,553,40,40,'#6ff0ff'],[108,594,30,30,'#6ff0ff']]},
mu:{w:[[598,490,4,9],[618,486,4,9],[618,503,4,9],[697,475,4,9]]},
a:{w:[[492,644,16,6],[518,655,16,6],[545,666,16,6],[571,677,16,6]]},
h:{w:[[1307,557,13,6],[1330,549,13,6]]}};
/* Puertas: `t` desfase (s) dentro del ciclo de 60 s, para que hangar y almacén no se cierren a la vez; `l` luces que se apagan [x,y]; por hueco, `q` = sus 4 esquinas y `n` = hojas [puntos cerrada, x, y que la sacan del hueco] */
const CFD={
h:{t:0,l:[[1152,536],[1186,533],[1216,536],[1245,544],[1280,561]],d:[{q:[[1174.5,537.5],[1257.5,554.5],[1257.5,599],[1174.5,581]],
n:[['1174.5,537.5 1216,546 1216,590 1174.5,581',-42,-9],['1216,546 1257.5,554.5 1257.5,599 1216,590',42,9]]}]},
a:{t:30,l:[[616,667],[666,653]],d:[
{q:[[600.5,681],[632,674],[632,706],[600.5,718.5]],n:[['600.5,681 632,674 632,706 600.5,718.5',0,-46]]},
{q:[[650,667],[679.5,659.5],[679.5,692],[650,701.5]],n:[['650,667 679.5,659.5 679.5,692 650,701.5',0,-44]]}]}};
/* Retardo según el reloj, para que un repintado no reinicie la animación */
const cfT=(d,o)=>`animation-duration:${d}s;animation-delay:-${((Date.now()/1000+o)%d).toFixed(2)}s`;
/* Caja centrada en (x,y) del lienzo */
const cfB=(c,x,y,w,h,st,inner='')=>`<i class="cie ${c}" style="left:${((x-w/2)*100/1344).toFixed(3)}%;top:${((y-h/2)*100/756).toFixed(3)}%;width:${(w*100/1344).toFixed(3)}%;height:${(h*100/756).toFixed(3)}%;${st}">${inner}</i>`;
const cfSp='<svg viewBox="-10 -10 20 20"><path d="M1 0 9-2M.5 1 6 7M-1 .5-8 5M-.5-1-5-7M1-1 4-8M0 1-1 9"/><circle r="2.4"/></svg>';
/* Lamas de la persiana: líneas entre los lados de las esquinas a,b (arriba) y c,e (abajo) */
const cfSl=(a,b,c,e)=>{const[A,B,C,E]=[a,b,c,e].map(v=>v.split(',').map(Number)),m=(u,v,t)=>`${(u[0]+(v[0]-u[0])*t).toFixed(1)},${(u[1]+(v[1]-u[1])*t).toFixed(1)}`;return[1,2,3,4,5,6].map(i=>`M${m(A,E,i/7)}L${m(B,C,i/7)}`).join('')};
function cfDoor(k){const{t,l,d}=CFD[k];let s='';
for(const{q,n}of d){const xs=q.map(a=>a[0]),ys=q.map(a=>a[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y,
cp=q.map(([a,b])=>`${((a-x)*100/w).toFixed(1)}% ${((b-y)*100/h).toFixed(1)}%`).join(',');
s+=cfB('cfd',x+w/2,y+h/2,w,h,`clip-path:polygon(${cp})`,`<svg viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="none"><rect class=cfdk x="${x}" y="${y}" width="${w}" height="${h}" style="${cfT(60,t)}"/>${n.map(([pts,dx,dy])=>{const[a,b,c,e]=pts.split(' ');return`<g class=cfl style="--x:${dx}px;--y:${dy}px;${cfT(60,t)}"><polygon points="${pts}"/><path d="${dx?`M${a}L${c}M${b}L${e}`:cfSl(a,b,c,e)}"/></g>`}).join('')}</svg>`)}
return s+l.map(([x,y])=>cfB('cfo',x,y,11,9,cfT(60,t))).join('')}
/* Adornos de un edificio construido, sano y sin obra (o del Arca en obra, `ark`); van justo encima de su capa, así los de delante los tapan */
function cfHtml(k){const f=CFX[k];let s=CFD[k]?cfDoor(k):'';if(!f)return s;
(f.w||[]).forEach(([x,y,w,h],i)=>{const d=23+(x*7+y)%31;s+=cfB('cfw',x,y,w,h,cfT(d,x%d+i*5))});
(f.g||[]).forEach(([x,y,w,h,c],i)=>{s+=cfB('cfg',x,y,w,h,`--c:${c};${cfT(5.5+i,x%5)}`)});
(f.b||[]).forEach(([x,y],i)=>{s+=cfB('cfr',x,y,6,6,cfT(2.6,i*.9+x%2))});
(f.s||[]).forEach(([x,y,z],i)=>{s+=cfB('cfs',x,y,z,z,cfT(4.7+i*1.3,x%4),cfSp)});
return s}
/* Estrella fugaz sobre el cielo de la ilustración, detrás de los edificios */
const cfStar=()=>`<i class="cie cfc" style="left:34%;top:5%;${cfT(29,0)}"></i><i class="cie cfc" style="left:64%;top:3%;${cfT(47,21)}"></i>`;
