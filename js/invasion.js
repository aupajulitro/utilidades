/* invasion.js — Incursión alienígena (v210): evento raro; en varias zonas descubiertas aparecen puntos de incursión (id 2000 + nº de zona) que bajan la producción de las colonias de su zona hasta destruirlos con una misión de la flota de saqueo (misión `k:'r'` normal hacia ese id); la incursión acaba al destruir el último. Con ella activa, `render` tiñe el fondo (clase `inv` en <html>) y pinta el icono en la cabecera; el mapa resalta las zonas y pinta los puntos.
 * Lee/Escribe: S.iv `{pts:[nº de zona],ne:ms}` (valor por defecto en prep), p.fl de las colonias y S.hist (vía ivDone/ivRun); cifras en LVP.iv = [segundos entre comprobaciones, probabilidad, zonas por punto, [mín,máx] de puntos, penalización de producción, defensa extra]. Los llaman advance y done (engine), prod y need (rules), U (state), render, stats, history, map y raids.
 * NO debe: tocar colas, guardado ni localStorage. Los textos son nuevos, a aprobar. */
const ivOn=()=>!!(S&&S.iv&&S.iv.pts.length),ivHas=id=>!!(S&&S.iv&&S.iv.pts.includes(id-2000));
const ivNm=z=>{const q=fgZ(1000+z);return q?q.name:'Zona '+z};
const ivU=id=>{const z=fgZ(id-1000);return z?{...z,id,name:'Incursión · '+z.name,zn:0,iv:1}:undefined};
/* Multiplicador de producción de la colonia `id`: 1−LVP.iv[4] si su zona tiene un punto activo (lo usa prod de rules) */
const ivB=(id,i)=>{if(!FGON||!ivOn())return 1;const z=fgGeo().of[id];return S.iv.pts.includes(z)?1-LVP.iv[4]:1};
const ivIc=p=>ivB(p.id,0)<1?gly('alien',14,'#ff8a8a'):'';
const ivTop=()=>ivOn()?`<span onclick="histOpen()" style="cursor:pointer;color:#ff8a8a;margin-right:6px" aria-label="Incursión alienígena">${gly('alien',20,'#ff8a8a')} ${S.iv.pts.length}</span>`:'';
/* Lanzamiento: cada LVP.iv[0] s, con probabilidad LVP.iv[1], si no hay otra activa y hay al menos LVP.iv[3][0] zonas descubiertas aparte de la central; no durante una ausencia larga (dt>120) */
function ivRun(now,dt,f){const v=S.iv;if(!FGON||!v||v.pts.length||!f&&(v.ne>now||dt>120))return false;
if(!f){v.ne=now+scV('ivt',LVP.iv[0])*1000*sdV('et',1);dirty=true;if(Math.random()>=scV('ivp',sdV('iv',LVP.iv[1])))return false}
const zs=Array.from(fgRv()).filter(i=>i>0);if(zs.length<LVP.iv[3][0])return false;
const n=Math.min(zs.length,Math.max(LVP.iv[3][0],Math.min(LVP.iv[3][1],Math.floor(zs.length/LVP.iv[2])))),pts=[];
while(pts.length<n)pts.push(zs.splice(Math.floor(Math.random()*zs.length),1)[0]);pts.sort((a,b)=>a-b);v.pts=pts;pts.forEach(z=>swAdd(2000+z,'#ff8a8a',()=>ivHas(2000+z)));
const x=`Hay ${n} puntos de incursión en ${pts.map(ivNm).join(', ')}. Mientras sigan activos, las colonias de esas zonas producen un ${Math.round(100*LVP.iv[4])} % menos. Destrúyelos con tu flota de saqueo desde el mapa.`;
S.ev=x;histAdd('i',2000+pts[0],x,0,'inv');evShow('inv',2000+pts[0],x);return true}
/* Fin de la incursión (v219): anota el historial (subtipo ivw) y abre la modal de victoria; la llaman ivDone al caer el último punto y gmEv (modo dios) */
function ivEnd(x,pid){S.ev=x;histAdd('i',pid,x,0,'ivw');evShow('ivw',pid,x)}
/* Llegada de una misión de ataque a un punto: éxito con rdPct (sin botín ni contraataque); si falla, se pierden naves como en un saqueo */
function ivDone(m){const u=U(m.to),fl=mFl(m),z=m.to-2000,back=()=>{const f=mOr(m).fl;rdTy().forEach(x=>{f[x]=(f[x]||0)+(fl[x]||0)})};
if(m.rs){back();return}
if(!ivHas(m.to)){back();toast('El punto de incursión de '+ivNm(z)+' ya no existe: tu flota vuelve',null,'r');return}
if(Math.random()<rdPct(fl,u)){back();S.iv.pts=S.iv.pts.filter(x=>x!==z);S.cnt.ipt=(S.cnt.ipt||0)+1;atkAdd(m.to);const q=S.iv.pts.length,tx=`Punto de incursión destruido en ${ivNm(z)}: esa zona recupera su producción. `+(q?`Quedan ${q}.`:'Era el último: la incursión alienígena ha terminado.');
if(!q){S.cnt.iaz=(S.cnt.iaz||0)+1;S.iv.ne=m.end+scV('ivt',LVP.iv[0])*1000*sdV('et',1);ivEnd(tx,m.to);return}histAdd('i',m.to,tx,0,'ivp');S.ev=tx;toast(tx,null,'r');return}
const lo={};rdTy().forEach(x=>{const n=fl[x]||0,e=rdLost(n,x),i=Math.floor(e);lo[x]=Math.min(n,x==='r'?Math.ceil(e):i+(Math.random()<e-i?1:0));{const f=mOr(m).fl;f[x]=(f[x]||0)+n-lo[x]}});
const lt=rdTy().filter(x=>lo[x]>0).map(x=>`${lo[x]} ${SH[x].n.toLowerCase()}${lo[x]>1?'s':''}`),tx=`Ataque fallido al punto de incursión de ${ivNm(z)}: `+(lt.length?`pierdes ${lt.join(', ')}.`:'no pierdes ninguna nave.');
histAdd('i',m.to,tx,0,'ivp');S.ev=tx;toast(tx,null,'r')}
/* Llegada de la flota a un punto de incursión (v222; la llama advance al pasar la mitad del viaje): el resultado se tira ya y `ivDone` solo devuelve la flota al volver; `m.rs` marca la misión como resuelta y nunca va vacío (Firebase descartaría `{}`) */
function ivArr(m){const u=U(m.to),fl=mFl(m),z=m.to-2000;m.rs={m:0,c:0,g:0};
if(!ivHas(m.to)){toast('El punto de incursión de '+ivNm(z)+' ya no existe: tu flota vuelve',null,'r');return}
if(Math.random()<rdPct(fl,u)){S.iv.pts=S.iv.pts.filter(x=>x!==z);S.cnt.ipt=(S.cnt.ipt||0)+1;atkAdd(m.to);const q=S.iv.pts.length,tx=`Punto de incursión destruido en ${ivNm(z)}: esa zona recupera su producción. La flota vuelve a casa. `+(q?`Quedan ${q}.`:'Era el último: la incursión alienígena ha terminado.');
if(!q){S.cnt.iaz=(S.cnt.iaz||0)+1;S.iv.ne=m.end+scV('ivt',LVP.iv[0])*1000*sdV('et',1);ivEnd(tx,m.to);return}histAdd('i',m.to,tx,0,'ivp');S.ev=tx;toast(tx,null,'r');return}
const lo={},nf={};rdTy().forEach(x=>{const n=fl[x]||0,e=rdLost(n,x),i=Math.floor(e);lo[x]=Math.min(n,x==='r'?Math.ceil(e):i+(Math.random()<e-i?1:0));nf[x]=n-lo[x]});m.f=nf;m.n=rdN(nf);
const lt=rdTy().filter(x=>lo[x]>0).map(x=>`${lo[x]} ${SH[x].n.toLowerCase()}${lo[x]>1?'s':''}`),tx=`Ataque fallido al punto de incursión de ${ivNm(z)}: `+(lt.length?`pierdes ${lt.join(', ')}.`:'no pierdes ninguna nave.');
histAdd('i',m.to,tx,0,'ivp');S.ev=tx;toast(tx,null,'r')}
/* Sección especial de Imperio → Eventos mientras la incursión está activa (la pone histView) */
function ivSt(){if(!ivOn())return'';const n=S.iv.pts.length;return `<div class="card cbd" style="margin-top:12px;border-color:#ff8a8a"><b>${gly('alien',18,'#ff8a8a')} Incursión alienígena en curso</b><p class=st>Quedan ${n} punto${n>1?'s':''} de incursión: ${S.iv.pts.map(ivNm).join(', ')}. Las colonias de esas zonas producen un ${Math.round(100*LVP.iv[4])} % menos. Para destruirlos, ataca cada punto desde el mapa con tu flota de saqueo.</p></div>`}
/* Mapa: `ivBd` resalta en rojo la zona (trazado `d`) e `ivPt` pinta el punto tocable (data-pid = 2000 + zona; lo selecciona mpSel y lo muestra ivPn), que mpSvg dibuja por encima de planetas e insignias y, si la zona tiene insignia en el centro (rasgo o puesto de avanzada), a su derecha */
function ivBd(i,d){return ivOn()&&S.iv.pts.includes(i)?`<path d="${d}" fill="#ff5a5a" fill-opacity=".13" stroke="#ff8a8a" stroke-opacity=".85" stroke-width="2" vector-effect="non-scaling-stroke" pointer-events="none"/>`:''}
function ivPt(z,i){if(!ivOn()||!S.iv.pts.includes(i))return'';const id=2000+i,dx=ztZ(z.id)||dmHas(i)||aiAvO(i)?32:0;
return `<g data-pid="${id}" data-t="1" data-x="${z.c[0].toFixed(1)}" data-y="${z.c[1].toFixed(1)}"><g transform="translate(${dx} 0)"><circle r="22" fill="transparent"/>${MPS===id?'<circle r="19" fill="none" stroke="#fff" stroke-width="1.5"/>':''}${S.mis.some(m=>m.to===id&&mpSm(m))?'<circle r="16" class="mpb"/>':''}<circle r="13" fill="#3a1520" stroke="#ff8a8a" stroke-width="1.5"/><svg x="-9" y="-9" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff8a8a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${GLY.alien}</svg></g></g>`}
/* Panel inferior del mapa del punto tocado: defensa, penalización y botón Atacar (o la misión en curso con su cancelar) */
function ivPn(u){const bm=S.mis.find(m=>m.to===u.id),n=need(u,SP),off=bm?'':S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':S.tech.p<n?`Fuera de alcance: Propulsión ${n}`:rdN(selFl())<1?'Necesitas corsarios':'';
return`<div class=card><div class=pl>${gly('alien',34,'#ff8a8a')}<div><b>Punto de incursión · ${ivNm(u.id-2000)}</b><div class=st>Distancia ${u.dist} · Defensa ${rdDef(u)} · Producción de la zona −${Math.round(100*LVP.iv[4])} %</div></div></div><div style="margin-top:8px">${bm?`<button class=go disabled>Atacando (<span data-end="${bm.end}"></span>)</button>`+rcEx(bm):`<button class=go style="background:#ff8a8a" ${off?'disabled':''} onclick="openRaid(${u.id})">Atacar</button>`+mpWy(off)}</div></div>`}
