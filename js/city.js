/* city.js — Vista de colonia a pantalla completa (ciOpen): una ciudad sobre un terreno con los edificios de la colonia seleccionada, cada uno en su hueco; las murallas son un anillo y las torretas torrecillas sobre él (dibujados en código). Se abre con el botón «Ver colonia» al principio de Colonia. Tocar un edificio (incluidas las tarjetas de Murallas y Torretas) abre su ⓘ (infoB); el anillo y las torrecillas son solo adorno. Con luna (v263) arriba salen dos pastillas, Colonia y Luna (`moonTabs`, moon.js; `CIV`): la vista Luna pone la luna de fondo (`moonBg`) y los edificios lunares (`LUK`, huecos `ciPos`) con el mismo `ciTile`; su ⓘ (`moonBd`) abre la tarjeta de la luna. Mientras la expedición lunar no está completa (`lxDone`, v331) la vista Luna pone en el centro el resumen `lxCity` (abre `lxOpen`) en vez de los edificios.
 * Lee: S, SP, P(SP) (b, dm, q; q.rep = reparación), bic, stp, stpOk, tB, repT, prg, S.sh, p.st, arkBn, arkN, gxOn, gxFly. Escribe: nada de S ni de localStorage. Crea y borra su propio `#cio` (no usa `#md`, para que la ⓘ se abra encima y al cerrarla la ciudad siga ahí). Estado propio (no se guarda): CIL, CIQ, TUI. Imágenes: casilla de la tira city (strips.js, una por edificio; si falta, se usa bic: casilla de buildings o SVG de BI) e `img/city/turret.webp` para las torrecillas (si falta, se dibujan).
 * NO debe: mutar S, tocar colas, guardado ni fórmulas.
 */
const CI1=['a','s','l','u','d','h'],CI2=['m','c','g','f','o','k','mu','p','q','v','w','t','y','r'];let CIL=0,CIQ='';
/* Huecos en unidades de un lienzo de 400×400 centrado en 0: Centro de mando en medio, anillo interior de 6 y exterior repartido por igual entre los que salen. Las maravillas y el Portal al Arca (`CIW`) solo ocupan hueco construidos o en obra (`ciOn`), igual que el Bastión (`x`), en el centro de la vista Luna; sin él, los lunares se juntan. El exterior va algo girado y con casillas menores para que no se pisen. */
const CIW=['f','q','y','r'],ciOn=(p,k)=>p.b[k]>0||!!(p.q&&!p.q.rep&&p.q.k===k);
function ciPos(out,bx){const o={z:[0,0],x:[0,0]},f=(a,r,g=0)=>a.forEach((k,i)=>{const t=(i*360/a.length+g-90)*Math.PI/180;o[k]=[r*Math.cos(t),r*Math.sin(t)]});f(CI1,84);f(out,148,7);f(LUK,bx?100:70);return o}
const ciBic=(k,L,dm)=>stpOk('city',k)?`<div class="ic sp im bs${L?'':' off'}${dm?' dmg':''}">${stp('city',k)}</div>`:bic(k,L,dm);
/* Imagen de la torreta (vista desde arriba, cañón a la derecha, fondo transparente); `TUI` = 1 si ha cargado. Sin ella, torrecilla dibujada */
let TUI=0;const TUS='img/city/turret.webp?v='+BUILD;
if(typeof Image!=='undefined'){const i=new Image();i.onload=()=>{TUI=1};i.src=TUS}
/* Cielo común a Colonia y Luna, solo de adorno: estrellas fijas (algunas titilan) y dos estrellas fugaces de ciclo largo; los retardos salen del reloj para que un repintado no las reinicie */
function ciSky(){const r=rng(31),t=Date.now()/1000,dl=(d,o)=>`--d:${d}s;animation-delay:-${((t+o)%d).toFixed(2)}s`;let s='';
for(let i=0;i<90;i++){const z=i%11?1+(r()<.3):2.5;s+=`<i${i%3?'':' class=tw'} style="left:${(r()*100).toFixed(1)}%;top:${(r()*100).toFixed(1)}%;width:${z}px;height:${z}px;opacity:${(.25+r()*.45).toFixed(2)};${i%3?'':dl((2.5+r()*3).toFixed(1),r()*9)}"></i>`}
return`<div class=cisky aria-hidden="true">${s}<b style="left:8%;top:14%;${dl(19,0)}"></b><b style="left:52%;top:74%;${dl(31,13)}"></b></div>`}
const ciPt=(r,g)=>[(r*Math.cos(g*Math.PI/180)).toFixed(1),(r*Math.sin(g*Math.PI/180)).toFixed(1)];
/* Terreno (color según el planeta) con rejilla, luz central, calzadas y balizas, y muro blindado por segmentos (grosor según nivel), solo de adorno */
function ciSvg(p){const w=Math.min(p.b.w||0,10),wd=p.dm.includes('w'),h=(p.id*47+20)%360,R=184,W=8+w*.8;
const c=(r,col,sw,x='')=>`<circle r="${r}" fill="none" stroke="${col}" stroke-width="${sw}" ${x}/>`;
let s=`<svg viewBox="-200 -200 400 400" style="position:absolute;inset:0;width:100%;height:100%"><defs><radialGradient id=cig><stop offset="0" stop-color="hsl(${h} 30% 28%)"/><stop offset=".65" stop-color="hsl(${h} 32% 18%)"/><stop offset="1" stop-color="hsl(${h} 35% 10%)"/></radialGradient><pattern id=cigr width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#fff" stroke-opacity=".055"/></pattern><linearGradient id=cimw gradientUnits="userSpaceOnUse" x1="-140" y1="-170" x2="140" y2="170"><stop offset="0" stop-color="#aab7cf"/><stop offset=".5" stop-color="#5b6882"/><stop offset="1" stop-color="#333e57"/></linearGradient></defs><circle r="196" fill="url(#cig)" stroke="#2a3b5e" stroke-width="2"/><circle r="180" fill="url(#cigr)"/>`;
s+=c(148,'#000',9,'opacity=".14"')+c(84,'#000',9,'opacity=".14"')+c(117,'#76d6f2',1,'opacity=".16" stroke-dasharray="2 9"');
for(let i=0;i<6;i++){const[x,y]=ciPt(117,i*60-60);s+=`<g class="cibk" style="animation-delay:-${(i*.7).toFixed(1)}s"><circle cx="${x}" cy="${y}" r="7" fill="${i%2?'#76d6f2':'#e8a86a'}" opacity=".18"/><circle cx="${x}" cy="${y}" r="2" fill="${i%2?'#c8f3ff':'#ffd9a8'}"/></g>`}
if(!w)return s+c(R,'#8d97ab',3,'opacity=".35" stroke-dasharray="6 8"')+'</svg>';
s+=c(R-W/2-4,'#000',8,'opacity=".32"')+c(R,'#0d1422',W+3)+c(R,'url(#cimw)',W)+c(R+W/2-1.6,'#dfe8fa',1.2,'opacity=".45"')+c(R-W/2+1.8,'#000',2,'opacity=".45"')+c(R,'#1a2338',W*.34,'opacity=".55"');
for(let i=0;i<24;i++)s+=`<g transform="rotate(${i*15})"><path d="M${R-W/2} 0h${W}" stroke="#0d1422" stroke-width="2.4"/><path d="M${R-W/2+1} 1.8h${W-2}" stroke="#fff" stroke-opacity=".22"/><circle cx="${ciPt(R,7.5)[0]}" cy="${ciPt(R,7.5)[1]}" r="1.4" fill="${wd?'#f2c94c':'#76d6f2'}"/></g>`;
if(wd)s+=c(R,'#f2c94c',2.5,'stroke-dasharray="10 9"');
return s+'</svg>'}
/* Torretas (una por nivel) sobre su peana en el muro, en su propia capa: por encima del ambiente y por debajo de los edificios */
function ciTur(p){const t=p.b.t||0,td=p.dm.includes('t');let s='';
for(let i=0;i<t;i++){const g=i*360/t-90+180/t,[x,y]=ciPt(183,g);s+=`<g transform="translate(${x} ${y})"><circle r="12" fill="#1b2439" stroke="#8494b4" stroke-width="1.5"/>${TUI?`${td?'<circle r="16" fill="#f2c94c" fill-opacity=".25" stroke="#f2c94c" stroke-width="1.5"/>':''}<image href="${TUS}" x="-17" y="-17" width="34" height="34" transform="rotate(${g.toFixed(1)})"/>`:`<g transform="scale(1.2)"><rect x="-6" y="-8" width="12" height="15" rx="2" fill="#3b4f7d" stroke="#9fb4e0" stroke-width="1.5"/><circle cy="-11" r="5" fill="${td?'#f2c94c':'#76d6f2'}" stroke="#0d1523" stroke-width="1"/></g>`}</g>`}
return s&&`<svg viewBox="-200 -200 400 400" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none">${s}</svg>`}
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
/* Un edificio en su hueco: mismo tamaño siempre (sin construir, apagado; con obra o reparación en curso, su imagen se aclara como un reloj con su % (`prg`), a color), nivel abajo a la derecha, icono de aviso solo si está dañado y sin reparar (con obra o reparación en curso no lleva icono: lo dice el progreso de la imagen) */
function ciTile(p,k,o){const q=o[k],L=p.b[k]||0,dm=p.dm.includes(k),z=k==='z',ob=p.q&&!p.q.rep&&p.q.k===k,rp=p.q&&p.q.rep&&p.q.k===k,im=rp?prg(ciBic(k,L,false),p.q.end,repT(p,k)):ob?prg(ciBic(k,Math.max(L,1),false),p.q.end,tB(k,L,p)):ciBic(k,L,dm);
return`<div class="ct${L||ob?'':' z0'}" style="left:${(50+q[0]/4).toFixed(2)}%;top:${(50+q[1]/4).toFixed(2)}%;width:${z?19:CI2.includes(k)?13:14}%;transform:translate(-50%,-50%)" onclick="infoB('${k}')">${im}${L?`<i class=cl>${L}</i>`:''}${dm&&!rp?`<i class=cb>${gly('warn',15,'#f2c94c')}</i>`:''}</div>`}
function ciHtml(p){const lu=p.mn&&CIV,lx=lu&&!lxDone(p),bx=ciOn(p,'x'),out=CI2.filter(k=>!CIW.includes(k)||ciOn(p,k)),o=ciPos(out,bx),ks=lx?[]:lu?[...LUK,...(bx?['x']:[])]:['z',...CI1,...out];
return`${ciSky()}<div id=cit>${lu?moonBg(p):ciSvg(p)+ciFx(p)+ciTur(p)}${ks.map(k=>ciTile(p,k,o)).join('')}${lx?lxCity(p):''}${lu?moonBd(p):''}${lu&&!lx&&p.lp.k?lpBd(p):''}</div><div class=cii><b>${lu?'Luna de ':''}${U(p.id).name}</b></div><button class=cix type=button aria-label=Cerrar onclick="ciClose()">✕</button>${moonTabs(p)}`}
const ciSg=p=>JSON.stringify([p.id,p.b,p.dm,p.q&&p.q.k,p.q&&p.q.end,p.q&&p.q.rep,!!STP.city,!!STP.buildings,TUI,ciAm(p),p.mn,p.mr,MNI,MNB,p.mn&&CIV,p.lx,p.lp]);
function ciRef(){const o=$('#cio'),p=P(SP);if(!o||!p)return;CIQ=ciSg(p);o.innerHTML=ciHtml(p);prgUpd()}
function ciOpen(){if(!S||!P(SP))return;CIV=0;let o=$('#cio');if(!o){o=document.createElement('div');o.id='cio';document.body.appendChild(o)}ciRef();if(!CIL)CIL=setInterval(ciLive,1000)}
function ciClose(){const o=$('#cio');if(o)o.remove()}
/* Cada segundo repinta solo si cambia algo de la colonia (obra terminada, daño, otra colonia seleccionada…); se para sola al cerrar. */
function ciLive(){if(!$('#cio')){clearInterval(CIL);CIL=0;return}if(!S){ciClose();return}const p=P(SP);if(p&&ciSg(p)!==CIQ)ciRef()}
