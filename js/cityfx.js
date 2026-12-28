/* cityfx.js — «Colonia viva»: adornos animados de la vista de colonia (chispas, brillos, balizas, ventanas, puertas y estrella fugaz; en la Luna, piloto, ojos de buey y cristales). Solo devuelve HTML; coordenadas en píxeles del lienzo de city.js (1344×756) y animaciones en style.css (`.cie`).
 * Lee: nada de S (city.js decide qué edificios los llevan). Escribe: nada.
 * NO debe: mutar S, recibir toques, tocar colas, guardado ni fórmulas. */
/* Por edificio (`ark` = Arca en obra): s chispas [x,y,tamaño] · g brillos [x,y,ancho,alto,color] · b balizas [x,y] · w ventanas que se apagan ('x,y' de sus 4 esquinas) · o ojos de buey que suben y bajan de luz [x,y,ancho,alto,giro] · n piloto que parpadea [x,y,diámetro] */
const CFX={
ark:{s:[[107,241,30],[210,238,26],[171,201,22]],b:[[71,101],[33,156]]},
s:{s:[[960,655,34],[915,641,20]]},
z:{b:[[739,33],[691,165],[789,156]]},
v:{b:[[261,287]],w:['231.6,332.5 238.9,332.9 239.2,338.8 232.4,338.5','249.4,332.8 256,332.3 255.4,338.2 249.2,338.7']},
p:{b:[[1111,519]]},
o:{g:[[752,396,46,46,'#ffe9a8']],w:['780.2,407.4 801,406 801.2,410.8 780.4,412','802,406 820,404.9 820.3,409.7 802.2,410.8','781.5,418.8 801.5,417.8 801.6,429.4 781.8,430.2','708.8,397.5 724.8,401.9 724.6,408 708.6,403.2']},
u:{g:[[553,420,52,46,'#7fe9ff']],w:['450.3,405.9 453.5,405.9 453.5,412.3 450.3,412.3','458.0,405.2 461.2,405.2 461.2,411.6 458.0,411.6','465.4,403.4 468.6,403.4 468.6,409.8 465.4,409.8','443.4,421.6 446.6,421.6 446.6,428.0 443.4,428.0','450.3,421.2 453.5,421.2 453.5,427.6 450.3,427.6','458.2,419.8 461.4,419.8 461.4,426.2 458.2,426.2','465.7,418.8 468.9,418.8 468.9,425.2 465.7,425.2']},
c:{g:[[88,551,56,62,'#6ff0ff'],[215,553,40,40,'#6ff0ff'],[108,594,30,30,'#6ff0ff']]},
mu:{w:['596.4,486.5 599.8,486.5 599.8,493.5 596.4,493.5','606.7,484.8 610.1,484.8 610.1,491.8 606.7,491.8','596.4,501.2 599.8,501.2 599.8,510.8 596.4,510.8','695.9,484.4 698.9,484.4 698.9,492.4 695.9,492.4']},
a:{w:['484.8,637.9 501.2,645.2 501,649.6 484.8,642.5','510.2,648.5 526.5,655.6 526.2,660.2 510.2,653.1','536.5,660.4 553.2,667.2 553,671.9 536.5,664.8','562.8,671.5 580.8,678.8 580.5,683.8 562.8,676.2']},
h:{w:['1300.3,557 1314,552.4 1314.7,557 1301,561.4','1323.5,548.8 1336.7,544.3 1337.3,548.8 1324.2,553.3']},
/* Vista Luna: i radar, j laboratorio, b búnker (ojo, franja y antena), n mina */
i:{b:[[276,393]]},
j:{b:[[1041,196]],o:[[956.7,258.7,8,14,25],[979.2,262.8,15,16,20],[1016.3,263.7,17,15,0],[1056.7,262.5,16,14,-20],[1080.8,259.7,9,14,-30],[952.7,300.8,9,9,0]]},
b:{b:[[403.8,247]],o:[[426.9,341.9,20,21,0],[373.8,377.8,19,5,0]]},
n:{n:[[1134.8,348,31]]}};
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
/* Cuadrilátero `q` (4 esquinas del lienzo) recortado sobre su caja */
const cfQ=(c,q,st,inner)=>{const xs=q.map(a=>a[0]),ys=q.map(a=>a[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
return cfB(c,x+w/2,y+h/2,w,h,`clip-path:polygon(${q.map(([a,b])=>`${((a-x)*100/w).toFixed(1)}% ${((b-y)*100/h).toFixed(1)}%`).join(',')});${st}`,inner)};
/* Lamas de la persiana: líneas entre los lados de las esquinas a,b (arriba) y c,e (abajo) */
const cfSl=(a,b,c,e)=>{const[A,B,C,E]=[a,b,c,e].map(v=>v.split(',').map(Number)),m=(u,v,t)=>`${(u[0]+(v[0]-u[0])*t).toFixed(1)},${(u[1]+(v[1]-u[1])*t).toFixed(1)}`;return[1,2,3,4,5,6].map(i=>`M${m(A,E,i/7)}L${m(B,C,i/7)}`).join('')};
function cfDoor(k){const{t,l,d}=CFD[k];let s='';
for(const{q,n}of d){const xs=q.map(a=>a[0]),ys=q.map(a=>a[1]),x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y,
cp=q.map(([a,b])=>`${((a-x)*100/w).toFixed(1)}% ${((b-y)*100/h).toFixed(1)}%`).join(',');
s+=cfB('cfd',x+w/2,y+h/2,w,h,`clip-path:polygon(${cp})`,`<svg viewBox="${x} ${y} ${w} ${h}" preserveAspectRatio="none"><rect class=cfdk x="${x}" y="${y}" width="${w}" height="${h}" style="${cfT(60,t)}"/>${n.map(([pts,dx,dy])=>{const[a,b,c,e]=pts.split(' ');return`<g class=cfl style="--x:${dx}px;--y:${dy}px;${cfT(60,t)}"><polygon points="${pts}"/><path d="${dx?`M${a}L${c}M${b}L${e}`:cfSl(a,b,c,e)}"/></g>`}).join('')}</svg>`)}
return s+l.map(([x,y])=>cfB('cfo',x,y,11,9,cfT(60,t))).join('')}
/* Adornos de un edificio construido, sano y sin obra (o del Arca en obra, `ark`); van justo encima de su capa, así los de delante los tapan */
function cfHtml(k){const f=CFX[k];let s=CFD[k]?cfDoor(k):'';if(!f)return s;
(f.w||[]).forEach((p,i)=>{const[x,y]=p.split(/[ ,]/).map(Number),d=23+(x*7+y)%31;s+=cfQ('cfw',p.split(' ').map(c=>c.split(',').map(Number)),cfT(d,x%d+i*5))});
(f.g||[]).forEach(([x,y,w,h,c],i)=>{s+=cfB('cfg',x,y,w,h,`--c:${c};${cfT(5.5+i,x%5)}`)});
(f.b||[]).forEach(([x,y],i)=>{s+=cfB('cfr',x,y,3.5,3.5,cfT(2.6,i*.9+x%2))});
(f.s||[]).forEach(([x,y,z],i)=>{s+=cfB('cfs',x,y,z,z,cfT(4.7+i*1.3,x%4),cfSp)});
(f.o||[]).forEach(([x,y,w,h,r],i)=>{s+=cfB('cfp',x,y,w,h,`rotate:${r}deg;${cfT(5+(i*1.7)%4,x%5+i*1.3)}`)});
(f.n||[]).forEach(([x,y,d])=>{s+=cfB('cfnd',x,y,d,d,cfT(2.4,0))+cfB('cfnl',x,y,d*2.6,d*2.6,cfT(2.4,0))});
return s}
/* Cristales de la señal lunar: copia de su capa (`src`, en la caja x,y,ancho,alto) que late, halos y destellos en las puntas */
const cfSt='<svg viewBox="-10 -10 20 20"><path d="M0-10 1.4-1.4 10 0 1.4 1.4 0 10-1.4 1.4-10 0-1.4-1.4Z"/></svg>';
function cfCrystal(src,x,y,w,h){let s=cfB('cfa',x+w/2,y+h/2,w,h,cfT(3.6,0),`<img src="${src}" alt="">`);
[[739,226,150,80,0],[736,178,70,100,1.8]].forEach(([a,b,c,d,o])=>{s+=cfB('cfg',a,b,c,d,`--c:#5ff0dc;${cfT(3.6,o)}`)});
[[736,146,17],[685,199,13],[784,193,14],[711,149,9],[765,175,10]].forEach(([a,b,z],i)=>{s+=cfB('cft',a,b,z,z,cfT(3.1+i*.7,i*1.9),cfSt)});
return s}
/* Estrella fugaz sobre el cielo de la ilustración, detrás de los edificios */
const cfStar=()=>`<i class="cie cfc" style="left:34%;top:5%;${cfT(29,0)}"></i><i class="cie cfc" style="left:64%;top:3%;${cfT(47,21)}"></i>`;
