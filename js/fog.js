/* fog.js — Niebla por zonas: el mapa se reparte en zonas irregulares (celdas de Voronoi con semillas fijas); una zona con niebla esconde sus planetas y puestos rivales hasta explorarla (misión `x` con `to` = 1000 + nº de zona). fgVis dice qué planetas se ven; fgZ da la zona como «planeta» (nombre y distancia) para que `U` y las misiones la traten como un destino más.
 * Lee: S.u, S.ru, S.known, S.rk, S.cs, S.mis, S.fg y las posiciones del mapa (mpPos, map.js; solo en ejecución). Escribe: nada de S (el engine añade la zona a S.fg al terminar la exploración); solo sus cachés FGG y FGV.
 * NO debe: mutar S, tocar DOM, colas ni guardado. S.fg guarda ids de zona: si se cambia cómo se generan las zonas hay que migrarlo. FGON=0 apaga la niebla.
 */
const FGON=1;let FGG=null,FGV=null;
/* Zonas: una semilla por zona (la 0, en el Hogar; el resto en espiral con algo de azar fijo) y cada zona es la celda de puntos más cercanos a su semilla, recortada al círculo del mapa. z[i] = {id,name,po (polígono),c (centro),dist (anillos hasta su borde más cercano al Hogar)}; of[id planeta] = zona. */
function fgGeo(){mpPos();const us=[...S.u,...S.ru],hk=S.hm?S.hm.x+','+S.hm.y:'';if(FGG&&FGG.m===MPM&&FGG.k===us.length&&FGG.h===hk)return FGG;
const M=MPM,R=(M+1)*MPR,n=Math.round(M*1.5),r=rng(4242),sd=[S.hm?[S.hm.x,S.hm.y]:[0,0]],ps=mpPos(),hx=S.hm?S.hm.x:0,hy=S.hm?S.hm.y:0;
for(let i=1;i<n;i++){const a=i*2.39996+(r()-.5)*.8,d=(M+.5)*MPR*Math.sqrt(i/n)*(.9+r()*.2);sd.push([d*Math.cos(a),d*Math.sin(a)])}
const sg=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((hx-a[0])*dx+(hy-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(a[0]+dx*t-hx,a[1]+dy*t-hy)};
const z=sd.map((s,i)=>{let po=Array.from({length:64},(_,k)=>[R*Math.cos(k*Math.PI/32),R*Math.sin(k*Math.PI/32)]);
sd.forEach((t,j)=>{if(j===i||po.length<3)return;const nx=t[0]-s[0],ny=t[1]-s[1],c=(t[0]*t[0]+t[1]*t[1]-s[0]*s[0]-s[1]*s[1])/2,o=[];
po.forEach((p,k)=>{const q=po[(k+1)%po.length],dp=nx*p[0]+ny*p[1]-c,dq=nx*q[0]+ny*q[1]-c;if(dp<=0)o.push(p);if(dp*dq<0){const f=dp/(dp-dq);o.push([p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f])}});po=o});
const dm=Math.min(...po.map((p,k)=>sg(p,po[(k+1)%po.length])));
return{id:1000+i,name:i?'Zona '+i:'Zona central',po,c:[po.reduce((a,p)=>a+p[0],0)/po.length,po.reduce((a,p)=>a+p[1],0)/po.length],dist:i?Math.max(1,Math.ceil(dm/MPR-.001)):0}});
const of={};us.forEach(u=>{const q=ps[u.id];if(!q)return;let b=0,bd=1e18;sd.forEach((s,i)=>{const d=(s[0]-q[0])**2+(s[1]-q[1])**2;if(d<bd){bd=d;b=i}});of[u.id]=b});
return FGG={m:MPM,k:us.length,h:hk,z,of}}
/* Anillos desde un punto `h` [x,y] (el Hogar de un jugador) hasta el borde más cercano de la zona `i` (mín. 1); con S.hm es lo que cuesta un puesto de avanzada a quien tiene ahí su Hogar (dmCo) */
const fgRg=(i,h)=>{const po=fgGeo().z[i].po;return Math.max(1,Math.ceil(Math.min(...po.map((p,k)=>{const q=po[(k+1)%po.length],dx=q[0]-p[0],dy=q[1]-p[1],t=Math.max(0,Math.min(1,((h[0]-p[0])*dx+(h[1]-p[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(p[0]+dx*t-h[0],p[1]+dy*t-h[1])}))/MPR-.001))};
/* Zonas desveladas (índices): las de S.fg más las que ya contienen una colonia o un planeta o puesto explorado (así las partidas viejas no necesitan migración). */
function fgRv(){const g=fgGeo(),sg=(S.fg||[]).join()+'|'+S.known.join()+'|'+S.rk.join()+'|'+S.cs.map(c=>c.id).join();if(FGV&&FGV.s===sg&&FGV.g===g)return FGV.v;
const v=new Set((S.fg||[]).map(id=>id-1000));[...S.known,...S.rk,...S.cs.map(c=>c.id)].forEach(id=>{if(g.of[id]!=null)v.add(g.of[id])});FGV={s:sg,g,v};return v}
const fgVis=id=>{if(!FGON||id>=1000)return true;const g=fgGeo();return g.of[id]==null||fgRv().has(g.of[id])||S.mis.some(m=>m.to===id)};
const fgZ=id=>{const z=fgGeo().z[id-1000];return z&&{id,name:z.name,dist:z.dist,rich:[0,0,0],zn:1}};
/* v304: motivo por el que no se puede explorar la zona `id` (1000-1999): solo se explora una zona con niebla contigua a una desvelada ('' si se puede); la contigüidad es dmAdj de dominion.js (solo en ejecución) */
const fgAdjWhy=id=>{const t=tuZn(id);if(t)return t;if(!FGON||id<1000||id>=2000||fgRv().has(id-1000))return'';const a=dmAdj()[id-1000],r=fgRv();return a&&[...a].some(j=>r.has(j))?'':'Requiere una zona contigua a una explorada'};
const fgIs=id=>fgRv().has(id-1000),fgC=id=>(fgGeo().z[id-1000]||{}).c;
const fgN=rv=>FGON?(rv?S.ru:S.u).filter(u=>u.id&&!fgVis(u.id)).length:0;
const fgZN=()=>FGON?fgGeo().z.filter((z,i)=>!fgRv().has(i)).length:0;
const fgNote=(rv,s)=>{const n=fgN(rv);return n?`${s}Sin descubrir: ${n} ${rv?(n>1?'puestos rivales':'puesto rival'):(n>1?'planetas':'planeta')}. Explora sus zonas en el mapa.`:''};
const fgTx=id=>{const g=fgGeo(),i=id-1000,p=S.u.filter(u=>u.id&&g.of[u.id]===i).length,q=S.ru.filter(u=>g.of[u.id]===i).length,a=[];if(p)a.push(p+(p>1?' planetas':' planeta'));if(q)a.push(q+(q>1?' puestos rivales':' puesto rival'));return g.z[i].name+' explorada: '+(a.length?'aparecen '+a.join(' y '):'está vacía')};
