/* city.js — Vista de colonia a pantalla completa (ciOpen). Colonia: una ilustración (fondo `img/city/scene/bg.webp`) a la que cada edificio construido o en obra añade su capa recortada (`SC`, en orden de atrás adelante); se toca por su silueta y abre su ⓘ (infoB). Si no cabe a lo ancho, se arrastra a los lados. Con luna, pastillas Colonia / Luna (`moonTabs`, moon.js; `CIV`): la vista Luna pone la luna de fondo (`moonBg`), los edificios lunares (`LUK`) y el Bastión en huecos (`ciPos`, `ciTile`); con la expedición lunar incompleta, el resumen `lxCity`.
 * Lee: S, SP, P(SP) (b, dm, q; q.rep = reparación), bic, stp, stpOk, tB, repT, prg, S.sh, p.st, arkBn, arkN, gxOn, gxFly. Escribe: nada de S ni de localStorage. Crea y borra su propio `#cio` (no usa `#md`, para que la ⓘ se abra encima). Estado propio (no se guarda): CIL, CIQ.
 * NO debe: mutar S, tocar colas, guardado ni fórmulas.
 */
let CIL=0,CIQ='';
/* Capas de la ilustración (lienzo 1344×756), en orden de pintado: [x,y,ancho,alto del recorte, x,y de la etiqueta, silueta tocable]. `via` (calles y viaductos, sale con Universidad, Museo u Ocio) y `road` (carretera junto al Almacén, sale con Fábrica de drones o Astillero) no se tocan */
const SC={
via:[289,418,525,138],
road:[403,582,336,174],
r:[63,112,173,142,152,246,'66,243 85,225 76,190 80,160 92,135 115,120 145,115 180,122 205,140 220,170 222,200 212,222 232,243 215,250 100,250'],
f:[345,145,279,169,480,300,'348,300 350,265 362,252 383,250 385,200 405,200 408,225 420,175 440,157 473,148 478,170 495,168 505,170 510,150 530,148 555,170 570,210 570,245 575,208 586,208 590,255 610,265 620,295 600,305 480,310 400,305'],
z:[669,29,167,225,750,246,'672,240 674,205 684,198 684,160 694,160 694,190 706,185 715,125 704,108 700,100 715,95 732,32 742,32 750,90 772,100 772,108 756,118 764,175 778,180 778,158 798,158 798,182 794,185 794,205 828,203 832,240 790,250 700,250'],
q:[843,122,213,217,948,300,'846,330 848,250 872,240 908,238 913,222 915,203 940,196 884,197 882,182 896,166 925,155 942,150 946,125 953,125 955,150 976,142 1012,148 1018,160 1005,180 975,190 985,205 992,225 996,238 1046,250 1052,300 1042,335 940,330'],
y:[1067,197,217,151,1180,325,'1066,335 1074,300 1072,270 1082,235 1102,212 1135,200 1175,200 1210,213 1228,229 1248,247 1264,270 1275,295 1280,320 1270,340 1180,345 1100,343'],
w:[7,302,1337,140,655,385,'10,345 20,338 62,345 105,362 130,352 150,372 190,372 215,378 290,372 300,362 322,365 340,358 390,354 570,338 583,336 600,336 624,326 650,330 655,345 672,345 690,348 708,305 735,308 755,315 776,300 800,305 805,322 880,328 890,312 905,315 915,335 950,325 975,318 990,335 1050,338 1055,318 1072,320 1080,342 1180,345 1240,325 1256,310 1274,315 1278,330 1335,318 1344,325 1344,385 1290,392 1240,398 1180,385 1070,385 1000,388 900,378 812,385 770,375 720,378 705,372 690,372 660,388 610,398 580,405 520,400 390,410 340,410 300,425 290,432 260,425 215,430 190,438 100,425 62,415 18,405'],
t:[11,229,1333,163,96,366,'14,338 18,325 36,328 44,342 30,348'],
v:[211,283,65,168,245,440,'214,440 224,420 232,370 220,352 220,330 228,322 232,305 235,292 252,286 262,292 260,305 252,312 268,325 270,340 256,352 254,400 262,425 272,440 245,447'],
u:[381,317,203,135,470,442,'384,442 386,372 402,368 405,352 418,344 432,348 436,362 450,362 456,345 468,335 476,320 484,320 490,335 505,345 508,360 540,362 556,368 562,385 566,398 578,398 580,438 560,448 470,445'],
mu:[547,415,147,114,620,520,'550,520 550,470 566,450 588,447 592,434 602,424 620,418 640,424 650,440 652,450 676,460 690,466 690,515 660,525 600,525'],
o:[699,351,162,131,790,462,'702,478 712,440 706,432 712,392 725,372 748,362 758,354 782,354 796,362 830,375 850,392 854,430 862,445 862,462 800,475 740,478'],
l:[1043,343,255,136,1170,462,'1046,430 1052,418 1053,388 1080,378 1108,385 1110,380 1105,360 1118,355 1128,370 1145,385 1150,366 1178,361 1200,372 1215,385 1218,360 1226,346 1244,355 1246,370 1232,380 1240,388 1258,378 1272,386 1282,400 1294,412 1294,465 1250,470 1180,475 1100,472 1060,462'],
k:[821,397,268,127,952,510,'824,506 834,478 846,470 850,450 866,425 896,408 940,400 985,402 1025,420 1055,450 1068,478 1085,500 1070,510 1040,515 900,520 850,515'],
g:[330,444,202,172,440,605,'330,590 345,570 352,545 362,515 380,505 395,515 410,505 425,500 436,505 440,485 438,465 455,450 478,447 470,470 484,468 488,480 510,470 515,450 508,465 490,500 496,535 515,545 528,560 524,585 490,598 440,612 390,600'],
c:[9,487,240,120,120,590,'12,580 15,530 40,505 80,492 130,490 175,505 200,515 225,525 245,560 240,575 220,582 180,578 150,590 130,602 70,605 25,600'],
m:[0,552,406,204,190,725,'0,640 30,610 90,598 140,590 200,572 260,583 300,575 330,560 355,555 345,565 320,580 350,595 385,615 402,640 398,665 370,690 330,710 290,730 240,756 0,756'],
d:[669,519,173,135,752,632,'672,620 672,590 700,570 700,550 745,545 752,525 758,522 766,545 778,522 786,525 788,560 815,568 835,580 838,605 825,625 760,650 720,648'],
a:[403,582,336,174,570,735,'406,690 412,660 470,632 472,602 535,595 562,585 600,592 640,603 672,625 682,640 685,662 735,680 735,710 690,740 650,756 560,756 500,735 440,712'],
s:[822,537,227,219,930,700,'825,665 838,645 850,640 845,565 852,555 870,545 920,540 935,545 960,540 992,555 1004,565 1004,625 1000,635 1022,650 1022,668 1005,675 1035,690 1045,700 1025,712 995,708 955,735 955,752 915,756 870,735 875,715 840,705 862,690'],
p:[1007,512,222,204,1100,685,'1010,668 1020,650 1062,630 1062,570 1090,550 1100,515 1118,515 1112,540 1090,560 1098,590 1112,600 1140,605 1165,595 1190,600 1215,620 1225,645 1215,658 1150,668 1142,690 1145,700 1110,712 1075,700 1040,695'],
h:[1127,492,217,131,1270,610,'1130,570 1140,520 1180,510 1205,500 1250,495 1300,505 1340,525 1344,530 1344,620 1310,615 1270,605 1225,600 1140,595']};
/* Capas de calles: con qué edificios sale cada una */
const CIR={via:['u','mu','o'],road:['d','s']};
const ciImg=k=>`img/city/scene/${k}.webp?v=${BUILD}`;
/* Vista Luna: Bastión en el centro y los lunares alrededor (lienzo de 400×400 centrado en 0); sin Bastión se juntan */
const ciOn=(p,k)=>p.b[k]>0||!!(p.q&&!p.q.rep&&p.q.k===k);
function ciPos(bx){const o={x:[0,0]};LUK.forEach((k,i)=>{const t=(i*360/LUK.length-90)*Math.PI/180,r=bx?110:70;o[k]=[r*Math.cos(t),r*Math.sin(t)]});return o}
const ciBic=(k,L,dm)=>stpOk('city',k)?`<div class="ic sp im bs${L?'':' off'}${dm?' dmg':''}">${stp('city',k)}</div>`:bic(k,L,dm);
/* Cielo común a Colonia y Luna, solo de adorno: estrellas fijas (algunas titilan) y dos estrellas fugaces de ciclo largo; los retardos salen del reloj para que un repintado no las reinicie */
function ciSky(){const r=rng(31),t=Date.now()/1000,dl=(d,o)=>`--d:${d}s;animation-delay:-${((t+o)%d).toFixed(2)}s`;let s='';
for(let i=0;i<90;i++){const z=i%11?1+(r()<.3):2.5;s+=`<i${i%3?'':' class=tw'} style="left:${(r()*100).toFixed(1)}%;top:${(r()*100).toFixed(1)}%;width:${z}px;height:${z}px;opacity:${(.25+r()*.45).toFixed(2)};${i%3?'':dl((2.5+r()*3).toFixed(1),r()*9)}"></i>`}
return`<div class=cisky aria-hidden="true">${s}<b style="left:8%;top:14%;${dl(19,0)}"></b><b style="left:52%;top:74%;${dl(31,13)}"></b></div>`}
/* Ambiente de la colonia (solo adorno, sin toques): tormenta solar, escudo y Arca. `ciAm` dice qué toca: s tormenta, h escudo, a Arca (0 nada, 1-5 en obra en el Hogar según su avance, 'b' completa, 'f' viajando) */
const ciAm=p=>({s:+(p.st>Date.now()),h:+(S.sh>0),a:gxOn()?(gxFly()&&!p.id?'f':0):arkBn(p)?'b':!p.id&&arkN()?Math.ceil(arkN()/6):0});
function ciFx(p){const{s,h,a}=ciAm(p);if(!s&&!h&&!a)return'';let o='';
const pt=(r,g)=>`cx="${(r*Math.cos(g*Math.PI/180)).toFixed(1)}" cy="${(r*Math.sin(g*Math.PI/180)).toFixed(1)}"`;
if(s){o+='<circle class="cfsun" r="196" fill="#ff9f43"/>';for(let i=0;i<7;i++)o+=`<path class="cfray" style="animation-delay:-${(i*.37).toFixed(2)}s" d="M${-150+i*45} ${-175+(i*53)%90}l-22 40" stroke="#f2c94c" stroke-width="3" stroke-linecap="round"/>`}
if(h)o+='<circle class="cfsh" r="195" fill="url(#cfg)" stroke="#76d6f2" stroke-width="3"/><circle class="cfspin" r="195" fill="none" stroke="#c8f3ff" stroke-width="4" stroke-linecap="round" stroke-dasharray="60 342"/>';
if(a==='b')o+='<circle class="cfark" r="176" fill="none" stroke="#e8a86a" stroke-width="10"/>';
else if(a==='f')o+='<g class="cffly"><path d="M-26 10L0 0" stroke="#e8a86a" stroke-width="3" stroke-linecap="round"/><circle r="4" fill="#fff"/></g>';
else if(a){o+='<g class="cforb">';for(let i=0;i<a;i++)o+=`<circle ${pt(176,i*360/a)} r="4" fill="#e8a86a"/>`;o+='</g>'}
return`<svg class="cfx" viewBox="-200 -200 400 400" aria-hidden="true"><defs><radialGradient id="cfg"><stop offset=".6" stop-color="#76d6f2" stop-opacity="0"/><stop offset="1" stop-color="#76d6f2" stop-opacity=".22"/></radialGradient></defs>${o}</svg>`}
/* Ilustración: capas, siluetas tocables (la de delante gana) y etiquetas (nivel, aviso de daño, % de obra o reparación). En obra o reparando la capa se oscurece; dañada se tiñe */
function ciScene(p){let im='',hit='',lb='';const pc=(v,t)=>(v*100/t).toFixed(3)+'%';
for(const k in SC){const[x,y,w,h,lx,ly,pts]=SC[k],rd=CIR[k];if(!(rd?rd.some(j=>ciOn(p,j)):ciOn(p,k)))continue;
const L=p.b[k]||0,dm=p.dm.includes(k),q=p.q&&p.q.k===k?p.q:null;
im+=`<img class="csl${q?' ob':dm?' dm':''}" src="${ciImg(k)}" alt="" style="left:${pc(x,1344)};top:${pc(y,756)};width:${pc(w,1344)};height:${pc(h,756)}">`;
if(rd)continue;
hit+=`<polygon points="${pts}" onclick="infoB('${k}')"><title>${B[k].n}</title></polygon>`;
lb+=`<div class=csb style="left:${pc(lx,1344)};top:${pc(ly,756)}">${q?prg('<span class=csd></span>',q.end,q.rep?repT(p,k):tB(k,L,p)):''}${dm&&!(q&&q.rep)?gly('warn',15,'#f2c94c'):''}${L?`<i>${L}</i>`:''}</div>`}
return`<div class=cisc><div class=csw><img class=csbg src="${ciImg('bg')}" alt="">${im}<svg viewBox="0 0 1344 756">${hit}</svg>${lb}</div></div>${ciFx(p)}`}
/* Vista Luna: un edificio en su hueco (sin construir, apagado; con obra o reparación, `prg`); el Bastión usa su recorte de la ilustración */
function ciTile(p,k,o){const q=o[k],L=p.b[k]||0,dm=p.dm.includes(k),x=k==='x',ob=p.q&&!p.q.rep&&p.q.k===k,rp=p.q&&p.q.rep&&p.q.k===k,ic=(l,d)=>x?`<img class="csx${d?' dm':''}" src="${ciImg('x')}" alt="">`:ciBic(k,l,d),im=rp?prg(ic(L,false),p.q.end,repT(p,k)):ob?prg(ic(Math.max(L,1),false),p.q.end,tB(k,L,p)):ic(L,dm);
return`<div class="ct${L||ob?'':' z0'}" style="left:${(50+q[0]/4).toFixed(2)}%;top:${(50+q[1]/4).toFixed(2)}%;width:${x?30:14}%;transform:translate(-50%,-50%)" onclick="infoB('${k}')">${im}${L?`<i class=cl>${L}</i>`:''}${dm&&!rp?`<i class=cb>${gly('warn',15,'#f2c94c')}</i>`:''}</div>`}
function ciHtml(p){const lu=p.mn&&CIV,lx=lu&&!lxDone(p),bx=ciOn(p,'x'),o=ciPos(bx),ks=lx?[]:[...LUK,...(bx?['x']:[])];
return`${ciSky()}${lu?`<div id=cit>${moonBg(p)}${ks.map(k=>ciTile(p,k,o)).join('')}${lx?lxCity(p):''}${moonBd(p)}${!lx&&p.lp.k?lpBd(p):''}</div>`:ciScene(p)}<div class=cii><b>${lu?'Luna de ':''}${U(p.id).name}</b></div><button class=cix type=button aria-label=Cerrar onclick="ciClose()">✕</button>${moonTabs(p)}`}
const ciSg=p=>JSON.stringify([p.id,p.b,p.dm,p.q&&p.q.k,p.q&&p.q.end,p.q&&p.q.rep,!!STP.city,!!STP.buildings,ciAm(p),p.mn,p.mr,MNI,MNB,p.mn&&CIV,p.lx,p.lp]);
/* Al repintar conserva el arrastre; al abrir (o volver de la Luna) sale centrada en el Centro de mando */
function ciRef(){const o=$('#cio'),p=P(SP);if(!o||!p)return;const c=o.querySelector('.cisc'),x=c?c.scrollLeft:null;CIQ=ciSg(p);o.innerHTML=ciHtml(p);const n=o.querySelector('.cisc');if(n)n.scrollLeft=x===null?(n.scrollWidth-n.clientWidth)/2:x;prgUpd()}
function ciOpen(){if(!S||!P(SP))return;CIV=0;let o=$('#cio');if(!o){o=document.createElement('div');o.id='cio';document.body.appendChild(o)}ciRef();if(!CIL)CIL=setInterval(ciLive,1000)}
function ciClose(){const o=$('#cio');if(o)o.remove()}
/* Cada segundo repinta solo si cambia algo de la colonia (obra terminada, daño, otra colonia seleccionada…); se para sola al cerrar. */
function ciLive(){if(!$('#cio')){clearInterval(CIL);CIL=0;return}if(!S){ciClose();return}const p=P(SP);if(p&&ciSg(p)!==CIQ)ciRef()}
