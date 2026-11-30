/* scroll.js — Scroll propio: con SCON=1, #app es el único elemento que se desplaza y el documento queda fijo, para que nada del contenido se vea bajo la hora en Safari de iPhone; `window.scrollY` y `window.scrollTo` se redirigen a #app para que el código que conserva el scroll (trade, diplomacy, dismantle, demolish, recall y `go`) siga igual.
 * Lee: DOM (#app). Escribe: clase `sc` en <html> (el CSS de style.css cuelga de ella), `window.scrollY` y `window.scrollTo`; nunca S ni localStorage. SCON=0 lo apaga y vuelve el scroll del documento.
 * NO debe: tocar S, reglas, colas ni guardado.
 */
const SCON=1;
if(SCON)try{const ap=()=>document.getElementById('app');
Object.defineProperty(window,'scrollY',{get:()=>{const a=ap();return a?a.scrollTop:0},configurable:true});
window.scrollTo=(x,y)=>{const a=ap();if(a)a.scrollTop=x&&typeof x==='object'?(x.top||0):(y||0)};
document.documentElement.classList.add('sc')}catch(e){}
