/* city.js — Vista de colonia a pantalla completa (ciOpen). Colonia: una ilustración (fondo `img/city/scene/bg.webp`) a la que cada edificio construido o en obra añade su capa recortada (`SC`, en orden de atrás adelante); se toca por su silueta y abre su ⓘ (infoB). Con luna (`p.mn`), el cielo lleva la capa `moon`. En el Hogar, con el Arca empezada y sin partir, la capa `arkwip` o, completa, `arkfull` (`ciArk`); al tocarla abre su ventana (`arkOpen`). Fuera del Hogar, una capa del color del planeta (`plHue`) tiñe la escena. Encima, escudo, tormenta solar e incursión (`ciFx`). Si no cabe a lo ancho, se arrastra a los lados. Con luna, pastillas Colonia / Luna (`moonTabs`, moon.js; `CIV`): la vista Luna pone la luna de fondo (`moonBg`), los edificios lunares (`LUK`) y el Bastión en huecos (`ciPos`, `ciTile`); con la expedición lunar incompleta, el resumen `lxCity`.
 * Lee: S, SP, P(SP) (b, dm, q; q.rep = reparación), bic, plHue, stp, stpOk, tB, repT, prg, ivB, S.sh, p.st, S.cs, arkN, arkDone, gxOn. Escribe: nada de S; localStorage je_lv (niveles ocultos). Crea y borra su propio `#cio` (no usa `#md`, para que la ⓘ se abra encima). Estado propio: CIL, CIQ (no se guardan) y CIN (je_lv).
 * NO debe: mutar S, tocar colas, guardado ni fórmulas.
 */
let CIL=0,CIQ='',CIN=1;
try{CIN=localStorage.getItem('je_lv')==='0'?0:1}catch(e){}
/* Capas de la ilustración (lienzo 1344×756), en orden de pintado: [x,y,ancho,alto del recorte, x,y de la etiqueta, silueta tocable]. Las `via_*` (carreteras y viaductos) no se tocan */
const SC={
via_mu:[290,419,546,149],
via_u:[290,419,298,89],
r:[65,115,177,131,152,246,'66,243 85,225 76,190 80,160 92,135 115,120 145,115 180,122 205,140 220,170 222,200 212,222 232,243 215,250 100,250'],
f:[348,151,274,156,480,300,'348,300 350,265 362,252 383,250 385,200 405,200 408,225 420,175 440,157 473,148 478,170 495,168 505,170 510,150 530,148 555,170 570,210 570,245 575,208 586,208 590,255 610,265 620,295 600,305 480,310 400,305'],
z:[669,30,166,223,750,246,'672,240 674,205 684,198 684,160 694,160 694,190 706,185 715,125 704,108 700,100 715,95 732,32 742,32 750,90 772,100 772,108 756,118 764,175 778,180 778,158 798,158 798,182 794,185 794,205 828,203 832,240 790,250 700,250'],
q:[840,128,230,211,948,300,'846,330 848,250 872,240 908,238 913,222 915,203 940,196 884,197 882,182 896,166 925,155 942,150 946,125 953,125 955,150 976,142 1012,148 1018,160 1005,180 975,190 985,205 992,225 996,238 1046,250 1052,300 1042,335 940,330'],
y:[1069,199,222,141,1180,325,'1066,335 1074,300 1072,270 1082,235 1102,212 1135,200 1175,200 1210,213 1228,229 1248,247 1264,270 1275,295 1280,320 1270,340 1180,345 1100,343'],
w:[7,302,1337,140,655,385,'10,345 20,338 62,345 105,362 130,352 150,372 190,372 215,378 290,372 300,362 322,365 340,358 390,354 570,338 583,336 600,336 624,326 650,330 655,345 672,345 690,348 708,305 735,308 755,315 776,300 800,305 805,322 880,328 890,312 905,315 915,335 950,325 975,318 990,335 1050,338 1055,318 1072,320 1080,342 1180,345 1240,325 1256,310 1274,315 1278,330 1335,318 1344,325 1344,385 1290,392 1240,398 1180,385 1070,385 1000,388 900,378 812,385 770,375 720,378 705,372 690,372 660,388 610,398 580,405 520,400 390,410 340,410 300,425 290,432 260,425 215,430 190,438 100,425 62,415 18,405'],
via_o:[614,358,314,63],
t:[14,239,1320,142,96,366,'14,338 18,325 36,328 44,342 30,348'],
v:[216,285,63,164,245,440,'214,440 224,420 232,370 220,352 220,330 228,322 232,305 235,292 252,286 262,292 260,305 252,312 268,325 270,340 256,352 254,400 262,425 272,440 245,447'],
u:[369,319,232,139,470,442,'370,407 382,403 388,408 390,398 403,391 404,382 414,370 422,369 431,373 436,381 446,386 446,377 457,374 458,359 467,345 475,341 476,328 479,320 486,328 487,341 495,346 502,353 505,362 507,373 514,379 525,376 560,375 575,384 575,403 582,391 588,400 599,405 597,416 600,438 585,446 569,448 554,452 538,450 520,456 475,457 429,454 414,451 387,446 370,442'],
mu:[549,415,187,135,620,520,'550,466 568,462 587,458 586,450 599,447 600,437 606,425 616,418 628,415 641,418 651,426 659,438 660,447 672,447 685,444 706,455 705,469 706,493 702,502 690,506 705,512 680,518 650,522 626,524 600,526 575,523 560,522 550,513'],
o:[684,356,181,120,790,462,'756,360 764,357 791,357 798,362 812,365 825,374 833,381 844,385 851,390 855,398 857,413 857,424 864,429 852,435 840,438 839,446 837,460 812,470 795,474 787,476 774,475 741,469 706,462 700,448 695,437 685,429 695,424 702,422 702,405 703,394 706,386 714,381 721,377 733,370 756,362'],
l:[1052,368,245,110,1170,462,'1054,442 1054,433 1056,424 1064,414 1071,408 1082,405 1090,407 1100,408 1110,400 1098,400 1097,388 1104,382 1113,379 1117,387 1112,394 1118,406 1130,399 1138,390 1150,384 1164,383 1180,386 1192,394 1201,405 1209,397 1209,388 1209,380 1208,369 1221,374 1232,388 1218,390 1219,399 1226,408 1232,416 1239,406 1247,402 1256,403 1264,409 1268,418 1276,427 1283,435 1287,446 1288,464 1279,468 1268,471 1258,470 1230,467 1218,468 1210,475 1190,476 1174,473 1154,469 1130,476 1110,475 1088,472 1080,468 1079,458 1070,454 1056,450'],
k:[823,399,265,115,952,510,'824,506 834,478 846,470 850,450 866,425 896,408 940,400 985,402 1025,420 1055,450 1068,478 1085,500 1070,510 1040,515 900,520 850,515'],
g:[331,456,228,170,440,605,'330,590 345,570 352,545 362,515 380,505 395,515 410,505 425,500 436,505 440,485 438,465 455,450 478,447 470,470 484,468 488,480 510,470 515,450 508,465 490,500 496,535 515,545 528,560 524,585 490,598 440,612 390,600'],
c:[45,491,207,120,120,590,'47,561 51,580 63,587 73,608 108,608 133,583 249,568 247,554 219,529 199,529 191,538 180,514 162,503 115,493 69,512'],
m:[8,567,406,189,190,725,'410,652 394,624 302,569 268,592 150,594 79,609 16,647 10,671 21,697 37,712 99,747 127,755 219,755 375,697 405,674'],
d:[464,528,377,165,752,632,'637,569 668,560 702,550 732,544 757,542 759,525 778,531 780,554 815,564 830,573 832,623 798,630 721,640 637,609'],
a:[441,600,442,156,570,735,'443,698 461,663 480,657 478,628 505,611 532,615 558,601 569,603 665,640 692,644 692,668 736,688 797,676 819,690 819,685 832,683 872,703 880,709 880,722 823,746 782,756 578,756 520,732'],
s:[827,540,226,204,930,700,'839,583 843,570 857,558 935,541 996,556 1010,575 1011,637 1028,657 1017,674 1045,684 1052,708 1045,715 984,699 947,708 962,731 932,743 880,720 880,709 872,703 831,683 829,677 841,659 839,590'],
p:[1004,518,340,197,1100,685,'1010,640 1010,575 1064,571 1073,576 1081,564 1075,549 1078,537 1114,519 1124,540 1129,562 1136,569 1174,581 1274,605 1344,598 1344,665 1273,648 1234,640 1200,662 1170,672 1145,700 1110,712 1057,698 1007,667 1020,647'],
h:[1135,493,209,127,1270,588,'1136,548 1145,526 1210,508 1272,494 1320,497 1344,504 1344,600 1308,619 1283,607 1274,605 1158,578 1136,569']};
/* Capas de carreteras: cada una sale solo con todos sus edificios */
const CIR={via_mu:['w','mu'],via_u:['w','u'],via_o:['w','o']};
const ciImg=k=>`img/city/scene/${k}.webp?v=${BUILD}`;
/* Vista Luna: Bastión en el centro y los lunares alrededor (lienzo de 400×400 centrado en 0); sin Bastión se juntan */
const ciOn=(p,k)=>p.b[k]>0||!!(p.q&&!p.q.rep&&p.q.k===k);
function ciPos(bx){const o={x:[0,0]};LUK.forEach((k,i)=>{const t=(i*360/LUK.length-90)*Math.PI/180,r=bx?110:70;o[k]=[r*Math.cos(t),r*Math.sin(t)]});return o}
const ciBic=(k,L,dm)=>stpOk('city',k)?`<div class="ic sp im bs${L?'':' off'}${dm?' dmg':''}">${stp('city',k)}</div>`:bic(k,L,dm);
/* Cielo común a Colonia y Luna, solo de adorno: estrellas fijas (algunas titilan) y dos estrellas fugaces de ciclo largo; los retardos salen del reloj para que un repintado no las reinicie */
function ciSky(){const r=rng(31),t=Date.now()/1000,dl=(d,o)=>`--d:${d}s;animation-delay:-${((t+o)%d).toFixed(2)}s`;let s='';
for(let i=0;i<90;i++){const z=i%11?1+(r()<.3):2.5;s+=`<i${i%3?'':' class=tw'} style="left:${(r()*100).toFixed(1)}%;top:${(r()*100).toFixed(1)}%;width:${z}px;height:${z}px;opacity:${(.25+r()*.45).toFixed(2)};${i%3?'':dl((2.5+r()*3).toFixed(1),r()*9)}"></i>`}
return`<div class=cisky aria-hidden="true">${s}<b style="left:8%;top:14%;${dl(19,0)}"></b><b style="left:52%;top:74%;${dl(31,13)}"></b></div>`}
/* Ambiente de la colonia (solo adorno, sin toques): escudo `h`, tormenta solar `t` e incursión en su zona `i`. Los retardos salen del reloj, como en ciSky */
const ciAm=p=>({h:+(S.sh>0),t:+(p.st>Date.now()),i:+(ivB(p.id,0)<1)});
function ciFx(p){const a=ciAm(p),t=Date.now()/1000,an=(d,o=0)=>`animation-duration:${d}s;animation-delay:-${((t+o)%d).toFixed(2)}s`,r=rng(47);let s='';
if(a.t){let g='';for(let i=0;i<22;i++)g+=`<i style="left:${(r()*105).toFixed(1)}%;top:${(r()*45-8).toFixed(1)}%;${an((1.6+r()*1.8).toFixed(2),r()*9)}"></i>`;
s+=`<div class=cfst><u style="${an(8)}"></u>${g}</div>`}
if(a.i){const sh=`<svg viewBox="0 0 64 30"><ellipse cx="32" cy="17" rx="30" ry="8" fill="#2a1420" stroke="#ff8a8a" stroke-width="1.5"/><path d="M19 14a13 11 0 0126 0z" fill="#ff8a8a" opacity=".75"/><g fill="#ffd0d0"><circle cx="14" cy="18" r="2"/><circle cx="32" cy="21" r="2"/><circle cx="50" cy="18" r="2"/></g></svg>`;
s+=`<div class=cfiv><u style="${an(6)}"></u>${[[20,17,54,11],[57,9,40,13],[79,21,46,9]].map(([x,y,w,d],i)=>`<span style="left:${x}%;top:${y}%;width:${w}px;${an(d,i*3)}">${sh}<i style="${an(4,i*1.3)}"></i></span>`).join('')}</div>`}
if(a.h)s+=`<svg class=cfsh viewBox="0 0 100 100" preserveAspectRatio="none" style="${an(8)}"><defs><radialGradient id="cfg" cx=".5" cy="1" r="1"><stop offset=".65" stop-color="#76d6f2" stop-opacity="0"/><stop offset="1" stop-color="#76d6f2" stop-opacity=".2"/></radialGradient></defs><path d="M0 100C0-28 100-28 100 100Z" fill="url(#cfg)"/><path d="M0 100C0-28 100-28 100 100" fill="none" stroke="#76d6f2" stroke-width="3" vector-effect="non-scaling-stroke"/><path d="M2 100C2-22 98-22 98 100" fill="none" stroke="#c8f3ff" stroke-width="1" stroke-opacity=".5" vector-effect="non-scaling-stroke"/></svg>`;
return s?`<div class=cfx aria-hidden="true">${s}</div>`:''}
/* El Arca (solo en el Hogar y antes de partir): 0 nada, `arkwip` en obra, `arkfull` completa. Si su imagen no ha cargado, no se dibuja ni se puede tocar. CKS = [x,y,ancho,alto, silueta tocable] de cada capa */
const CKS={arkwip:[11,99,271,184,'281,241 267,274 260,279 183,282 46,274 11,252 16,169 38,115 69,100 195,125 263,180'],arkfull:[10,123,260,167,'266,196 268,236 245,276 216,286 105,279 15,259 10,252 10,229 44,124 190,130']};
const CKI={};if(typeof Image!=='undefined')['arkwip','arkfull'].forEach(k=>{const i=new Image();i.onload=()=>{CKI[k]=1};i.src=ciImg(k)});
const ciArk=p=>{if(p.id!==S.cs[0].id||gxOn()||!arkN())return 0;const k=arkDone()?'arkfull':'arkwip';return CKI[k]?k:0};
/* Capa suelta de la ilustración, colocada en píxeles del lienzo */
const ciLy=(k,x,y,w,h,c='')=>`<img class="csl${c}" src="${ciImg(k)}" alt="" style="left:${(x*100/1344).toFixed(3)}%;top:${(y*100/756).toFixed(3)}%;width:${(w*100/1344).toFixed(3)}%;height:${(h*100/756).toFixed(3)}%">`;
/* Ilustración: capas, siluetas tocables (la de delante gana) y etiquetas (nivel, aviso de daño, % de obra o reparación). En obra o reparando la capa se oscurece; dañada se tiñe */
function ciScene(p){let im=p.mn?ciLy('moon',228,56,121,121):'',hit='',lb='';const pc=(v,t)=>(v*100/t).toFixed(3)+'%';
const ak=ciArk(p);if(ak){const[x,y,w,h,pts]=CKS[ak];im+=ciLy(ak,x,y,w,h);hit+=`<polygon points="${pts}" onclick="arkOpen()"><title>El Arca</title></polygon>`}
for(const k in SC){const[x,y,w,h,lx,ly,pts]=SC[k],rd=CIR[k];if(!(rd?rd.every(j=>ciOn(p,j)):ciOn(p,k)))continue;
const L=p.b[k]||0,dm=p.dm.includes(k),q=p.q&&p.q.k===k?p.q:null;
im+=ciLy(k,x,y,w,h,q?' ob':dm?' dm':'');
if(rd)continue;
hit+=`<polygon points="${pts}" onclick="infoB('${k}',1)"><title>${B[k].n}</title></polygon>`;
lb+=`<div class=csb style="left:${pc(lx,1344)};top:${pc(ly,756)}">${q?prg('<span class=csd></span>',q.end,q.rep?repT(p,k):tB(k,L,p)):''}${dm&&!(q&&q.rep)?gly('warn',15,'#f2c94c'):''}${L?`<i class=nv>${L}</i>`:''}</div>`}
const tn=p.id?`<i class=cstn style="background:hsl(${plHue(p.id)} 60% 50%)"></i>`:'';
return`<div class=cisc><div class=csw><img class=csbg src="${ciImg('bg')}" alt="">${im}${tn}<svg viewBox="0 0 1344 756">${hit}</svg>${lb}</div></div>${ciFx(p)}`}
/* Vista Luna: un edificio en su hueco (sin construir, apagado; con obra o reparación, `prg`); el Bastión usa su recorte de la ilustración */
function ciTile(p,k,o){const q=o[k],L=p.b[k]||0,dm=p.dm.includes(k),x=k==='x',ob=p.q&&!p.q.rep&&p.q.k===k,rp=p.q&&p.q.rep&&p.q.k===k,ic=(l,d)=>x?`<img class="csx${d?' dm':''}" src="${ciImg('x')}" alt="">`:ciBic(k,l,d),im=rp?prg(ic(L,false),p.q.end,repT(p,k)):ob?prg(ic(Math.max(L,1),false),p.q.end,tB(k,L,p)):ic(L,dm);
return`<div class="ct${L||ob?'':' z0'}" style="left:${(50+q[0]/4).toFixed(2)}%;top:${(50+q[1]/4).toFixed(2)}%;width:${x?30:14}%;transform:translate(-50%,-50%)" onclick="infoB('${k}',1)">${im}${L?`<i class=cl>${L}</i>`:''}${dm&&!rp?`<i class=cb>${gly('warn',15,'#f2c94c')}</i>`:''}</div>`}
function ciHtml(p){const lu=p.mn&&CIV,lx=lu&&!lxDone(p),bx=ciOn(p,'x'),o=ciPos(bx),ks=lx?[]:[...LUK,...(bx?['x']:[])];
return`${ciSky()}${lu?`<div id=cit>${moonBg(p)}${ks.map(k=>ciTile(p,k,o)).join('')}${lx?lxCity(p):''}${moonBd(p)}${!lx&&p.lp.k?lpBd(p):''}</div>`:ciScene(p)}<div class=cii><b>${lu?'Luna de ':''}${U(p.id).name}</b></div><button class=cix type=button aria-label=Cerrar onclick="ciClose()">✕</button><button class="cix cil${CIN?'':' off'}" type=button aria-label="${CIN?'Ocultar':'Mostrar'} niveles" title="${CIN?'Ocultar':'Mostrar'} niveles" onclick="ciLvl()">Nv</button>${moonTabs(p)}`}
const ciSg=p=>JSON.stringify([p.id,p.b,p.dm,p.q&&p.q.k,p.q&&p.q.end,p.q&&p.q.rep,!!STP.city,!!STP.buildings,ciAm(p),ciArk(p),p.mn,p.mr,MNI,MNB,p.mn&&CIV,p.lx,p.lp]);
/* Al repintar conserva el arrastre; al abrir (o volver de la Luna) sale centrada en el Centro de mando */
function ciRef(){const o=$('#cio'),p=P(SP);if(!o||!p)return;const c=o.querySelector('.cisc'),x=c?c.scrollLeft:null;CIQ=ciSg(p);o.classList.toggle('nolv',!CIN);o.innerHTML=ciHtml(p);const n=o.querySelector('.cisc');if(n)n.scrollLeft=x===null?(n.scrollWidth-n.clientWidth)/2:x;prgUpd()}
function ciOpen(){if(!S||!P(SP))return;CIV=0;let o=$('#cio');if(!o){o=document.createElement('div');o.id='cio';document.body.appendChild(o)}ciRef();if(!CIL)CIL=setInterval(ciLive,1000)}
/* Ocultar o mostrar los niveles (Colonia y Luna); se recuerda en este dispositivo */
function ciLvl(){CIN=CIN?0:1;try{localStorage.setItem('je_lv',CIN)}catch(e){}ciRef()}
function ciClose(){const o=$('#cio');if(o)o.remove()}
/* Cada segundo repinta solo si cambia algo de la colonia (obra terminada, daño, otra colonia seleccionada…); se para sola al cerrar. */
function ciLive(){if(!$('#cio')){clearInterval(CIL);CIL=0;return}if(!S){ciClose();return}const p=P(SP);if(p&&ciSg(p)!==CIQ)ciRef()}
