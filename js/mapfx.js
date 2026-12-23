/* mapfx.js — Adornos animados del mapa: rocas, gas y nebulosa en las zonas desveladas con rasgo, luna en órbita de tus colonias con luna y naves (sprites de la tira `mapships` o, sin ella, dibujo SVG) con su estela y su línea de ruta.
 * Lee: el rasgo de zona (`ztR`), `MPF.zt`, `MPS`, la tira `mapships` (`stpOk`, `STRIP_ITEMS`, `BUILD`); la zona, las desveladas y la colonia las recibe de map.js. Escribe: nada; solo devuelve SVG y pausa las animaciones del mapa.
 * NO debe: mutar S, guardar, tocar reglas ni recibir toques (todo va con pointer-events:none).
 */
const fxStill=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Retardo negativo según el reloj: al repintar el mapa la animación sigue donde iba */
const fxAt=(d,o)=>-((Date.now()/1000+o)%d).toFixed(2);
const fxAn=(d,o)=>`style="animation-duration:${d.toFixed(1)}s;animation-delay:${fxAt(d,o)}s"`;
const fxIn=(po,x,y)=>{let c=false;for(let i=0,j=po.length-1;i<po.length;j=i++){const a=po[i],b=po[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
/* Distancia de un punto al borde de la zona */
const fxEd=(po,x,y)=>Math.min(...po.map((a,i)=>{const b=po[(i+1)%po.length],dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1)));return Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy)}));
/* Hasta n puntos fijos [x,y,d] de la zona, a `m` o más del borde (d) y a `h` o más del centro (nombre e insignia): así cada adorno cabe entero y no hace falta recortar */
const fxPts=(z,r,n,m,h)=>{const xs=z.po.map(p=>p[0]),ys=z.po.map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,hh=Math.max(...ys)-y0,a=[];for(let k=0;k<n*30&&a.length<n;k++){const x=x0+r()*w,y=y0+r()*hh;if(!fxIn(z.po,x,y)||Math.hypot(x-z.c[0],y-z.c[1])<h)continue;const d=fxEd(z.po,x,y);if(d>=m)a.push([x,y,d])}return a};
const fxTo=(p,s)=>`<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})">${s}</g>`;
const fxBlob=(p,r,c,q,d)=>fxTo(p,`<g transform="rotate(${(r()*180)|0})"><ellipse${d?` class=fxb ${fxAn(9+r()*6,r()*9)}`:''} rx="${q.toFixed(0)}" ry="${(q*(.45+r()*.3)).toFixed(0)}" fill="url(#fx${c})"/></g>`);
const FXZ={
ast:(z,r)=>fxPts(z,r,22,5,20).map((p,k)=>{const q=Math.min(k<4?5+r()*4:1.5+r()*3,(p[2]-1)/1.25),n=7;let d='';for(let i=0;i<n;i++){const a=i/n*6.2832,m=q*(.65+r()*.6);d+=(i?'L':'M')+(Math.cos(a)*m).toFixed(1)+' '+(Math.sin(a)*m).toFixed(1)}
return fxTo(p,`<path${k%3?'':` class=fxr ${fxAn(18+r()*30,r()*40)}`} d="${d}Z" fill="${k%2?'#7d7466':'#9a8f7c'}" stroke="#2b261f" stroke-width="1" opacity=".85"/>`)}).join(''),
gas:(z,r)=>fxPts(z,r,8,18,0).map((p,k)=>fxBlob(p,r,k%3?'g':'t',Math.min(26+r()*26,p[2]),k<4)).join(''),
neb:(z,r)=>fxPts(z,r,7,20,0).map((p,k)=>fxBlob(p,r,k%2?'p':'v',Math.min(28+r()*30,p[2]),k<3)).join('')+fxPts(z,r,9,4,20).map(p=>`<circle class=fxs ${fxAn(2+r()*3,r()*5)} cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(.9+r()*1.1).toFixed(1)}" fill="#fbe9ff"/>`).join('')};
function fxZones(g,rv){if(!g||!MPF.zt)return'';let s='';g.z.forEach((z,i)=>{const k=rv.has(i)&&ztR(i);if(!k)return;
s+=FXZ[k](z,rng(7300+i))});
if(!s)return'';const gr=Object.entries({g:'#7ee36b',t:'#2fd0b0',v:'#9a63ff',p:'#e65bb5'}).map(([k,c])=>`<radialGradient id="fx${k}"><stop offset="0" stop-color="${c}" stop-opacity=".34"/><stop offset=".6" stop-color="${c}" stop-opacity=".13"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('');
return`<g pointer-events="none"><defs>${gr}</defs>${s}</g>`}
/* Luna en órbita: dos copias, una detrás del planeta y otra delante, visibles media vuelta cada una */
function fxMoon(id,front){const st=fxStill();if(st&&!front)return'';const d=9,b=fxAt(d,id*1.7),an=st?'':`<animateMotion dur="${d}s" begin="${b}s" repeatCount="indefinite" path="M20 0A20 7 0 1 1 -20 0A20 7 0 1 1 20 0"/><animate attributeName="opacity" values="${front?'1;0':'0;1'}" keyTimes="0;0.5" calcMode="discrete" dur="${d}s" begin="${b}s" repeatCount="indefinite"/>`;
return`<g transform="rotate(-20)" pointer-events="none"><g${st?' transform="translate(14 5)"':''}>${an}<radialGradient id="fxlu" cx=".32" cy=".3" r=".75"><stop offset="0" stop-color="#b4afa6"/><stop offset=".55" stop-color="#7c7872"/><stop offset="1" stop-color="#2e2d31"/></radialGradient><circle r="3.8" fill="url(#fxlu)"/><g fill="#4f4c49" fill-opacity=".75"><circle cx="-1.3" cy="-.7" r=".95"/><circle cx="1.2" cy=".9" r=".7"/><circle cx=".7" cy="-1.9" r=".45"/><circle cx="-.9" cy="1.9" r=".5"/></g></g></g>`}
/* Estela del motor: la nave mira a la derecha, así que sale por la popa hacia la izquierda */
const fxTrail=c=>`<g class=fxe pointer-events="none"><path d="M-11 -3.5L-32 0L-11 3.5Z" fill="${c}" fill-opacity=".5"/><path d="M-11 -1.8L-22 0L-11 1.8Z" fill="#fff" fill-opacity=".85"/></g>`;
/* Naves vistas desde arriba (morro a la derecha), de respaldo si falta la tira: casco con volumen (#fxm), motores oscuros, cabina cian y detalles en el color de la misión */
const FXD='<linearGradient id="fxm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f7c99"/><stop offset=".5" stop-color="#eef2fb"/><stop offset="1" stop-color="#6f7c99"/></linearGradient>';
const fxP=(d,f)=>`<path d="${d}" fill="${f||'url(#fxm)'}"/>`,fxL=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c||'#4a566f'}" stroke-width="${w||.6}"/>`,fxG=(cx,cy,rx,ry)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#76d6f2"/><ellipse cx="${cx+rx*.3}" cy="${cy-ry*.35}" rx="${rx*.35}" ry="${ry*.3}" fill="#fff" stroke="none"/>`;
const FXS={
x:c=>fxP('M-4 -2L-10 -9L-6 -9L2 -2ZM-4 2L-10 9L-6 9L2 2Z')+fxP('M-8.6 -7.5L-6.8 -9H-5.2L-3.8 -7.5ZM-8.6 7.5L-6.8 9H-5.2L-3.8 7.5Z',c)+fxP('M-12 -2.2H-8V2.2H-12Z','#56627d')+fxP('M-8 -3.2L0 -3.6C6 -3 11 -1.4 14 0C11 1.4 6 3 0 3.6L-8 3.2Z')+fxL('M-8 0H1M-3 -3.4V3.4')+fxG(5,0,3.2,1.7)+fxL('M-7 -8.6V-12M-7 8.6V12','#aab6cf',.8),
c:c=>fxP('M-13 -5.5H-9V-1H-13ZM-13 1H-9V5.5H-13Z','#56627d')+fxP('M-9 -6.5H5C11 -6 14 -3 14 0C14 3 11 6 5 6.5H-9Z')+fxP('M-7 -10.5H1L3 -6.5H-7ZM-7 10.5H1L3 6.5H-7Z')+fxP('M-6 -10.5H-3V-6.5H-6ZM-6 10.5H-3V6.5H-6Z',c)+fxP('M-4 -6.5H-1V6.5H-4ZM2 -6.5H4V6.5H2Z',c)+fxL('M-7 -3H7M-7 3H7M-7 -6.5V6.5')+fxG(9.5,0,2.2,3),
r:c=>fxP('M0 -2.5L-8 -11.5L-11.5 -11L-8 -3ZM0 2.5L-8 11.5L-11.5 11L-8 3Z')+fxP('M-3.5 -6.4L-8 -11.5L-11.5 -11L-9.6 -6.4ZM-3.5 6.4L-8 11.5L-11.5 11L-9.6 6.4Z',c)+fxL('M-11 -11.3H-2M-11 11.3H-2','#d5ddee',1.3)+fxP('M-13 -3.4H-9V-.6H-13ZM-13 .6H-9V3.4H-13Z','#56627d')+fxP('M-10 -4L-4 -5L2 -2.8L15 0L2 2.8L-4 5L-10 4L-8 0Z')+fxL('M-7 -2.5L5 -1M-7 2.5L5 1M-4 -4.6V4.6')+fxG(3,0,3.6,1.5),
t:c=>fxP('M-13 -4H-10V-1H-13ZM-13 1H-10V4H-13Z','#56627d')+fxP('M-10 -2.5H7V2.5H-10Z')+fxP('M-9.5 -8.5H-4V-1.5H-9.5ZM-3 -8.5H2.5V-1.5H-3ZM-9.5 1.5H-4V8.5H-9.5ZM-3 1.5H2.5V8.5H-3Z',c)+fxL('M-7.7 -8.5V-1.5M-5.8 -8.5V-1.5M-1.2 -8.5V-1.5M.7 -8.5V-1.5M-7.7 1.5V8.5M-5.8 1.5V8.5M-1.2 1.5V8.5M.7 1.5V8.5','#0d1523')+fxP('M4 -5H9L14 -2.2V2.2L9 5H4Z')+fxG(10.5,0,1.7,2.4)};
const FXK={x:'x',c:'c',nt:'c',av:'c',r:'r',sm:'r',t:'t',q:'t'};
/* Con la tira `mapships`, la casilla se recorta con un <svg> anidado y un halo conserva el color de la misión */
function fxShip(k,c){const n=FXK[k]||'r';if(!stpOk('mapships',n))return`<g stroke="#0d1523" stroke-width=".8" stroke-linejoin="round"><defs>${FXD}</defs>${FXS[n](c)}</g>`;
const l=STRIP_ITEMS.mapships;return`<ellipse rx="15" ry="11" fill="${c}" fill-opacity=".2"/><svg x="-16" y="-16" width="32" height="32" viewBox="${l.indexOf(n)*100} 0 100 100"><image href="img/strips/mapships.webp?v=${BUILD}" width="${l.length*100}" height="100" preserveAspectRatio="none"/></svg>`}
/* Ruta de una misión: con nave, la línea se abre tras ella para que se vea el fuego */
function fxRoute(e){const l=document.getElementById('l'+e.id);if(!l)return;const[ax,ay,bx,by]=l.dataset.r.split(' ').map(Number),dx=bx-ax,dy=by-ay,n=dx*dx+dy*dy;if(!n)return;
const x=+e.dataset.x,y=+e.dataset.y,a=e.dataset.a*Math.PI/180,go=Math.cos(a)*dx+Math.sin(a)*dy>0,t=((x-ax)*dx+(y-ay)*dy)/n,u=MPGS/Math.sqrt(n),lo=t-(go?34:12)*u,hi=t+(go?12:34)*u,pt=f=>(ax+dx*f).toFixed(1)+' '+(ay+dy*f).toFixed(1);
l.setAttribute('d',(lo>0?`M${pt(0)}L${pt(Math.min(1,lo))}`:'')+(hi<1?`M${pt(Math.max(0,hi))}L${pt(1)}`:''))}
/* Trazo de la ruta, con los extremos guardados para fxRoute */
const fxLine=(id,a,b,c,op,dash)=>{const r=[a[0],a[1],b[0],b[1]].map(v=>v.toFixed(1));return`<path id="${id}" data-r="${r.join(' ')}" d="M${r[0]} ${r[1]}L${r[2]} ${r[3]}" fill="none" stroke="${c}" stroke-opacity="${op}" stroke-dasharray="${dash}" vector-effect="non-scaling-stroke" pointer-events="none"/>`};
/* Durante un gesto se paran las animaciones para que el arrastre vaya fluido */
function fxHold(e,on){e.classList.toggle('fxh',!!on);on?e.pauseAnimations():e.unpauseAnimations()}
