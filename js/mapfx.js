/* mapfx.js — Adornos animados del mapa: rocas, gas y nebulosa en las zonas desveladas con rasgo, luna en órbita de tus colonias con luna y estela de las naves.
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
/* Estela del motor: la nave mira a la derecha, así que sale hacia la izquierda */
const fxTrail=c=>`<g class=fxe pointer-events="none"><path d="M-6 -3.5L-27 0L-6 3.5Z" fill="${c}" fill-opacity=".45"/><path d="M-6 -1.6L-17 0L-6 1.6Z" fill="#fff" fill-opacity=".75"/></g>`;
/* Durante un gesto se paran las animaciones para que el arrastre vaya fluido */
function fxHold(e,on){e.classList.toggle('fxh',!!on);on?e.pauseAnimations():e.unpauseAnimations()}
