/* mapfx.js — Adornos animados del mapa: rocas, gas y nebulosa en las zonas desveladas con rasgo, luna en órbita de tus colonias con luna y naves con su estela y su línea de ruta.
 * Lee: el rasgo de zona (`ztR`), `MPF.zt` y `MPS`; la zona, las desveladas y la colonia las recibe de map.js. Escribe: nada; solo devuelve SVG y pausa las animaciones del mapa.
 * NO debe: mutar S, guardar, tocar reglas ni recibir toques (todo va con pointer-events:none).
 */
const fxStill=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* Retardo negativo según el reloj: al repintar el mapa la animación sigue donde iba */
const fxAt=(d,o)=>-((Date.now()/1000+o)%d).toFixed(2);
const fxAn=(d,o)=>`style="animation-duration:${d.toFixed(1)}s;animation-delay:${fxAt(d,o)}s"`;
const fxIn=(po,x,y)=>{let c=false;for(let i=0,j=po.length-1;i<po.length;j=i++){const a=po[i],b=po[j];if(a[1]>y!==b[1]>y&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
/* n puntos fijos dentro de la zona, lejos de su centro (nombre e insignia) */
const fxPts=(z,r,n)=>{const xs=z.po.map(p=>p[0]),ys=z.po.map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0,a=[];for(let k=0;k<n*8&&a.length<n;k++){const x=x0+r()*w,y=y0+r()*h;if(fxIn(z.po,x,y)&&Math.hypot(x-z.c[0],y-z.c[1])>20)a.push([x,y])}return a};
const fxTo=(p,s)=>`<g transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})">${s}</g>`;
const fxBlob=(p,r,c,q,d)=>fxTo(p,`<g transform="rotate(${(r()*180)|0})"><ellipse${d?` class=fxb ${fxAn(9+r()*6,r()*9)}`:''} rx="${q.toFixed(0)}" ry="${(q*(.45+r()*.3)).toFixed(0)}" fill="url(#fx${c})"/></g>`);
const FXZ={
ast:(z,r)=>fxPts(z,r,22).map((p,k)=>{const q=k<4?5+r()*4:1.5+r()*3,n=7;let d='';for(let i=0;i<n;i++){const a=i/n*6.2832,m=q*(.65+r()*.6);d+=(i?'L':'M')+(Math.cos(a)*m).toFixed(1)+' '+(Math.sin(a)*m).toFixed(1)}
return fxTo(p,`<path${k%3?'':` class=fxr ${fxAn(18+r()*30,r()*40)}`} d="${d}Z" fill="${k%2?'#7d7466':'#9a8f7c'}" stroke="#2b261f" stroke-width="1" opacity=".85"/>`)}).join(''),
gas:(z,r)=>fxPts(z,r,7).map((p,k)=>fxBlob(p,r,k%3?'g':'t',26+r()*26,k<4)).join(''),
neb:(z,r)=>fxPts(z,r,6).map((p,k)=>fxBlob(p,r,k%2?'p':'v',28+r()*30,k<3)).join('')+fxPts(z,r,9).map(p=>`<circle class=fxs ${fxAn(2+r()*3,r()*5)} cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(.9+r()*1.1).toFixed(1)}" fill="#fbe9ff"/>`).join('')};
function fxZones(g,rv){if(!g||!MPF.zt)return'';let s='';g.z.forEach((z,i)=>{const k=rv.has(i)&&ztR(i);if(!k)return;
s+=`<clipPath id="fxc${i}"><path d="M${z.po.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')}Z"/></clipPath><g clip-path="url(#fxc${i})">${FXZ[k](z,rng(7300+i))}</g>`});
if(!s)return'';const gr=Object.entries({g:'#7ee36b',t:'#2fd0b0',v:'#9a63ff',p:'#e65bb5'}).map(([k,c])=>`<radialGradient id="fx${k}"><stop offset="0" stop-color="${c}" stop-opacity=".34"/><stop offset=".6" stop-color="${c}" stop-opacity=".13"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('');
return`<g pointer-events="none"><defs>${gr}</defs>${s}</g>`}
/* Luna en órbita: dos copias, una detrás del planeta y otra delante, visibles media vuelta cada una */
function fxMoon(id,front){const st=fxStill();if(st&&!front)return'';const d=9,b=fxAt(d,id*1.7),an=st?'':`<animateMotion dur="${d}s" begin="${b}s" repeatCount="indefinite" path="M20 0A20 7 0 1 1 -20 0A20 7 0 1 1 20 0"/><animate attributeName="opacity" values="${front?'1;0':'0;1'}" keyTimes="0;0.5" calcMode="discrete" dur="${d}s" begin="${b}s" repeatCount="indefinite"/>`;
return`<g transform="rotate(-20)" pointer-events="none"><g${st?' transform="translate(14 5)"':''}>${an}<radialGradient id="fxlu" cx=".32" cy=".3" r=".75"><stop offset="0" stop-color="#b4afa6"/><stop offset=".55" stop-color="#7c7872"/><stop offset="1" stop-color="#2e2d31"/></radialGradient><circle r="3.8" fill="url(#fxlu)"/><g fill="#4f4c49" fill-opacity=".75"><circle cx="-1.3" cy="-.7" r=".95"/><circle cx="1.2" cy=".9" r=".7"/><circle cx=".7" cy="-1.9" r=".45"/><circle cx="-.9" cy="1.9" r=".5"/></g></g></g>`}
/* Estela del motor: la nave mira a la derecha, así que sale por la popa hacia la izquierda */
const fxTrail=c=>`<g class=fxe pointer-events="none"><path d="M-11 -3.5L-32 0L-11 3.5Z" fill="${c}" fill-opacity=".5"/><path d="M-11 -1.8L-22 0L-11 1.8Z" fill="#fff" fill-opacity=".85"/></g>`;
/* Naves vistas desde arriba: casco claro, detalles en el color de la misión */
const FXS={
x:c=>`<path d="M-7 -2L-10 -8L-6 -8L0 -2M-7 2L-10 8L-6 8L0 2" fill="${c}"/><path d="M-11 -2.5H2L13 0L2 2.5H-11Z" fill="#d5ddee"/><circle cx="-1" r="3.4" fill="#aab6cf"/><circle cx="4" r="1.6" fill="#76d6f2"/>`,
c:c=>`<path d="M-11 -5H-7V5H-11Z" fill="#8c98b3"/><path d="M-8 -7H3C10 -7 13 -3 13 0C13 3 10 7 3 7H-8Z" fill="#d5ddee"/><path d="M-5 -10H3V-7H-5ZM-5 7H3V10H-5Z" fill="${c}"/><path d="M-4 -7V7M1 -7V7" fill="none" stroke="${c}" stroke-width="1.6"/><circle cx="7" r="2.4" fill="#76d6f2"/>`,
r:c=>`<path d="M-2 -3L-9 -11L-11 -10L-8 -3ZM-2 3L-9 11L-11 10L-8 3Z" fill="${c}"/><path d="M-11 -4L-3 -4L14 0L-3 4L-11 4L-8 0Z" fill="#d5ddee"/><path d="M-1 -1.8L6 0L-1 1.8Z" fill="#76d6f2"/><path d="M-10 -10.5H-3M-10 10.5H-3" fill="none" stroke="#d5ddee" stroke-width="1.4"/>`,
t:c=>`<path d="M-11 -3H7V3H-11Z" fill="#8c98b3"/><path d="M-9 -8H-4V8H-9ZM-3 -8H2V8H-3Z" fill="${c}"/><path d="M-9 0H2" fill="none" stroke="#0d1523" stroke-width="1"/><path d="M3 -5H8L13 -2V2L8 5H3Z" fill="#d5ddee"/><path d="M8.5 -2.5L11.5 -1V1L8.5 2.5Z" fill="#76d6f2"/>`};
const FXK={x:'x',c:'c',nt:'c',av:'c',r:'r',sm:'r',t:'t',q:'t'};
const fxShip=(k,c)=>`<g stroke="#0d1523" stroke-width=".9" stroke-linejoin="round">${FXS[FXK[k]||'r'](c)}</g>`;
/* Ruta de una misión: con nave, la línea se abre tras ella para que se vea el fuego */
function fxRoute(e){const l=document.getElementById('l'+e.id);if(!l)return;const[ax,ay,bx,by]=l.dataset.r.split(' ').map(Number),dx=bx-ax,dy=by-ay,n=dx*dx+dy*dy;if(!n)return;
const x=+e.dataset.x,y=+e.dataset.y,a=e.dataset.a*Math.PI/180,go=Math.cos(a)*dx+Math.sin(a)*dy>0,t=((x-ax)*dx+(y-ay)*dy)/n,u=MPGS/Math.sqrt(n),lo=t-(go?34:12)*u,hi=t+(go?12:34)*u,pt=f=>(ax+dx*f).toFixed(1)+' '+(ay+dy*f).toFixed(1);
l.setAttribute('d',(lo>0?`M${pt(0)}L${pt(Math.min(1,lo))}`:'')+(hi<1?`M${pt(Math.max(0,hi))}L${pt(1)}`:''))}
/* Trazo de la ruta, con los extremos guardados para fxRoute */
const fxLine=(id,a,b,c,op,dash)=>{const r=[a[0],a[1],b[0],b[1]].map(v=>v.toFixed(1));return`<path id="${id}" data-r="${r.join(' ')}" d="M${r[0]} ${r[1]}L${r[2]} ${r[3]}" fill="none" stroke="${c}" stroke-opacity="${op}" stroke-dasharray="${dash}" vector-effect="non-scaling-stroke" pointer-events="none"/>`};
/* Durante un gesto se paran las animaciones para que el arrastre vaya fluido */
function fxHold(e,on){e.classList.toggle('fxh',!!on);on?e.pauseAnimations():e.unpauseAnimations()}
