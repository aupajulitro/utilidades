/* swipe.js — Deslizar el dedo a los lados para cambiar de sub-pestaña en Puerto, Mercado e Imperio (solo pantallas táctiles: usa eventos touch).
 * Lee: V y los botones `subGo` (Puerto e Imperio, de `subTabs`) y `bzTab` (Mercado, de `bzTabs`) que ya hay en #app (no duplica la lista de sub-pestañas); no lee ni escribe S ni localStorage. Cambia de sub-pestaña pulsando el botón vecino.
 * NO debe: tocar S, guardado ni reglas; actuar con una modal (#md) o capa a pantalla completa (#mpo, #cio, #tro) abierta, ni sobre inputs, ranges o zonas con scroll horizontal propio. */
let SWT=null;
const swOn=()=>V==='p'||V==='k'||V==='e';
function swBusy(){const m=$('#md');return(m&&m.style.display!=='none')||!!document.querySelector('#mpo,#cio,#tro')}
function swHScroll(el){const a=$('#app');for(;el&&el!==a;el=el.parentElement){if(/(auto|scroll)/.test(getComputedStyle(el).overflowX)&&el.scrollWidth>el.clientWidth+1)return true}return false}
function swDn(e){SWT=null;if(!swOn()||e.touches.length!==1||swBusy())return;const t=e.touches[0],el=e.target;
if(!el.closest||!el.closest('#app')||el.closest('input,textarea,select')||t.clientX<24||t.clientX>innerWidth-24||swHScroll(el))return;
SWT={x:t.clientX,y:t.clientY,t:Date.now()}}
function swUp(e){const s=SWT;SWT=null;if(!s||!swOn()||swBusy())return;const t=e.changedTouches[0],dx=t.clientX-s.x,dy=t.clientY-s.y;
if(Math.abs(dx)<60||Math.abs(dx)<2*Math.abs(dy)||Date.now()-s.t>700)return;
const bs=[...document.querySelectorAll('#app button[onclick^="subGo("],#app button[onclick^="bzTab("]')],i=bs.findIndex(b=>b.classList.contains('on')),n=i<0?null:bs[i+(dx<0?1:-1)];n&&n.click()}
document.addEventListener('touchstart',swDn,{passive:true});document.addEventListener('touchend',swUp,{passive:true});document.addEventListener('touchcancel',()=>{SWT=null},{passive:true});
