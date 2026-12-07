/* zones.js — Rasgos de zona (v171): algunas zonas del mapa tienen un rasgo propio (cinturón de asteroides, nube de gas, nebulosa) que se ve al desvelar la zona y que afecta a los planetas que hay dentro. Insignia en el mapa, línea en Colonia y tarjeta con imagen.
 * Lee: fgGeo, fgRv, FGON (fog.js), rng (util), LVP y LVT (data), GLY y gly (icons), infoOpen e infoBx (info), U. Escribe: nada de S ni de localStorage; solo GLY (sus iconos) y sus cachés ZTI y ZTC.
 * NO debe: mutar S, guardar nada ni tocar colas. El rasgo de cada zona sale de su número con una semilla fija (`rng(9100+i)`): no hay estado. Cambiar `LVP.zt`/`LVP.zr` o el reparto de `ztR` = cambio de regla. */
GLY.ztast='<path d="M4 9l3-4 4 1 1 4-3 3-4-1z"/><path d="M14 4l4 1 2 4-3 2-3-2z"/><path d="M12 15l4-1 3 3-2 3-4-1z"/><circle cx="5" cy="18" r="1.5"/>';
GLY.ztgas='<path d="M7 19a4 4 0 0 1-.6-7.9A5.5 5.5 0 0 1 17 9.5 4.8 4.8 0 0 1 17.5 19z"/><path d="M9 15h6"/>';
GLY.ztneb='<path d="M12 3a9 9 0 1 0 9 9"/><path d="M12 7a5 5 0 1 0 5 5"/><circle cx="12" cy="12" r="1"/>';
/* Rasgos: n nombre, c color, e efecto (texto con las cifras de LVP), l texto de ambientación (a aprobar). */
const ZT={ast:{n:'Cinturón de asteroides',c:'#e8a86a',e:()=>`+${LVT.p(LVP.zt[0])}% de producción de metal en las colonias de esta zona.`,l:'Un anillo de roca y hierro que nunca llegó a ser planeta. Las minas trabajan aquí sobre vetas a cielo abierto, y el metal llega casi sin esfuerzo.'},
gas:{n:'Nube de gas',c:'#5be3b0',e:()=>`+${LVT.p(LVP.zt[1])}% de producción de gas en las colonias de esta zona.`,l:'Nubes tibias de gas ionizado, ricas en elementos ligeros. Los extractores apenas tienen que buscar: el gas viene a ellos.'},
neb:{n:'Nebulosa',c:'#b07cff',e:()=>`Los planetas y puestos rivales de esta zona cuentan como si estuvieran ${LVP.zt[2]} de distancia más lejos para el alcance: exigen más Propulsión para llegar. Los viajes no tardan más.`,l:'Un velo de polvo y luz que confunde los instrumentos. Las rutas se complican y los mapas mienten, pero nadie ha dicho que lo que hay dentro no valga la pena.'}};
/* Imágenes img/zones/<rasgo>.webp (128×128): se prueban al arrancar; si falta una, se usa el icono. */
const ZTI=new Set();Object.keys(ZT).forEach(k=>{const i=new Image();i.onload=()=>ZTI.add(k);i.src='img/zones/'+k+'.webp'});
/* ztR(i): rasgo de la zona de índice i (null si no tiene; la central, la 0, nunca). Con una semilla por zona, cacheado en ZTC. */
const ZTC={};
const ztR=i=>{if(!FGON||!i)return null;if(!(i in ZTC)){const r=rng(9100+i);ZTC[i]=r()<LVP.zr[0]?(x=>x<LVP.zr[1]?'ast':x<LVP.zr[2]?'gas':'neb')(r()):null}return ZTC[i]};
/* ztZ(zid): rasgo de la zona con id 1000+i · ztP(id): rasgo de la zona de un planeta o puesto (aunque esté sin desvelar: lo usan las reglas) · ztS(id): lo mismo, pero solo si la zona está desvelada (lo que se muestra). */
const ztZ=zid=>fgGeo().z[zid-1000]?ztR(zid-1000):null;
const ztP=id=>{const i=fgGeo().of[id];return i==null?null:ztR(i)};
const ztS=id=>{const i=fgGeo().of[id];return i!=null&&fgRv().has(i)?ztR(i):null};
/* Efectos en las reglas: ztB(id,i) multiplicador de producción de la colonia `id` para el recurso i (0 metal, 2 gas); ztD(id) distancia extra de la nebulosa para `need`. */
const ztB=(id,i)=>{const t=ztP(id);return t==='ast'&&i===0?1+LVP.zt[0]:t==='gas'&&i===2?1+LVP.zt[1]:1};
const ztD=id=>ztP(id)==='neb'?LVP.zt[2]:0;
/* Imagen o, si falta, icono en un recuadro de s px. */
const ztIm=(k,s)=>ZTI.has(k)?`<img src="img/zones/${k}.webp" alt="" style="width:100%;height:100%;max-width:${s}px;object-fit:contain;display:block;margin:0 auto">`:`<div style="display:flex;justify-content:center;color:${ZT[k].c}">${gly('zt'+k,Math.round(s*.7),ZT[k].c)}</div>`;
/* Etiqueta tocable « · icono Nombre» para las listas y el panel del mapa (solo con la zona desvelada). */
const ztTg=id=>{const k=ztS(id);if(!k)return'';const t=ZT[k];return` · <span style="color:${t.c};cursor:pointer;white-space:nowrap" onclick="ztInfo('${k}')">${gly('zt'+k,13,t.c)} ${t.n}</span>`};
/* Línea de Colonia: la zona de la colonia tiene rasgo ('' si no). Compacta (v183): icono, nombre y ⓘ en una línea; el efecto sale en la tarjeta de `ztInfo`. */
const ztLn=id=>{const k=ztP(id);if(!k)return'';const t=ZT[k];return`<div class=card style="cursor:pointer" onclick="ztInfo('${k}')"><div class=row><div class=pl style="min-width:0">${gly('zt'+k,20,t.c)}<b style="min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${t.n}</b></div><span style="color:var(--mu)">ⓘ</span></div></div>`};
/* Mapa: insignia tocable en el centro de una zona desvelada con rasgo (como los planetas: la escala y la posición las pone `mpApply`) y panel inferior de esa zona. */
const ztBd=(z,i)=>{const k=ztR(i);if(!k||dmHas(i))return'';const t=ZT[k],q=z.c;return`<g data-pid="${z.id}" data-t="1" data-x="${q[0].toFixed(1)}" data-y="${q[1].toFixed(1)}" transform="translate(${q[0].toFixed(1)} ${q[1].toFixed(1)})"><circle r="22" fill="transparent"/>${MPS===z.id?'<circle r="17" fill="none" stroke="#fff" stroke-width="1.5"/>':''}<circle r="12" fill="#0d1523" fill-opacity=".85" stroke="${t.c}" stroke-width="1.5"/><svg x="-8" y="-8" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${t.c}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${GLY['zt'+k]}</svg><text y="24" text-anchor="middle" font-size="10" fill="${t.c}">${t.n}</text></g>`};
const ztPn=zid=>{const k=ztZ(zid);if(!k)return'';const t=ZT[k];return`<div class=card><div class=pl>${gly('zt'+k,34,t.c)}<div><b>${U(zid).name} · ${t.n}</b><div class=st>${t.e()}</div></div></div><div style="margin-top:8px"><button class=go type=button onclick="ztInfo('${k}')">Ver rasgo</button></div></div>`};
/* Tarjeta del rasgo (sobre infoOpen de info.js): imagen, texto, efecto y en qué zonas ya desveladas lo has visto. */
function ztInfo(k){const t=ZT[k];if(!t)return;const g=fgGeo(),v=fgRv(),ls=g.z.filter((z,i)=>v.has(i)&&ztR(i)===k).map(z=>z.name);
infoOpen(ztIm(k,128),t.n,'Rasgo de zona',t.l,'Los rasgos de zona se descubren al explorar la zona.',infoBx('Efecto',[t.e()])+infoBx('Zonas descubiertas con este rasgo',[ls.length?ls.join(', '):'Aún no has descubierto ninguna.']))}
