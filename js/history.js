/* history.js — Historial de eventos recientes: histAdd/histRes guardan los últimos 5 de cada tipo (naturales, visitas, ataques rebeldes, contraataques rivales, saqueos, exploración y colonización, suministros e incursión alienígena); histView pinta la lista (con miniatura por entrada, v208) en la sub-pestaña Eventos de Imperio (histOpen lleva a ella).
 * Lee/Escribe: S.hist (valor por defecto en prep; el subtipo opcional e, v208, es la clave de imagen de EVT en evcard.js). Lo llaman engine, events y actions; la sub-pestaña la pinta ui-views (empireView).
 * NO debe: tocar colas, recursos, reglas ni S.ev, ni guardar. */
const HLBL={n:'Eventos naturales',v:'Visitas',a:'Ataques rebeldes',c:'Contraataques rivales',r:'Saqueos',x:'Exploración y colonización',s:'Suministros',i:'Incursión alienígena'};
const HK={n:'find',v:'vis',a:'reb',c:'cx',r:'rai',x:'exp',s:'sup',i:'inv'},hk=e=>EVT.hasOwnProperty(e.e)?e.e:HK[e.k];
function histAdd(k,pid,x,f,e){const o={k,t:Date.now(),pid,x};if(f)o.f=1;if(e)o.e=e;S.hist.push(o);const a=S.hist.filter(e=>e.k===k);if(a.length>(k==='i'?10:5))S.hist=S.hist.filter(e=>e!==a[0])}
function histRes(x){const e=[...S.hist].reverse().find(e=>e.f);if(e){e.x=x;delete e.f}}
function histView(){const now=Date.now(),
blk=k=>{const a=S.hist.filter(e=>e.k===k).reverse();return `<div class=st style="margin-top:12px"><b>${HLBL[k]}</b></div>`+(a.length?a.map(e=>`<div class="card hv" style="margin-top:6px">${evIm(hk(e))}<div><div class=st>${U(e.pid).name} · hace ${fmtT(Math.round((now-e.t)/1000))}</div><div>${e.x}</div></div></div>`).join(''):'<p class=st>Nada todavía.</p>')};
return `<p class=st>Los últimos 5 de cada tipo (10 en la incursión alienígena), con dónde ocurrieron y qué resultado tuvieron.</p>${ivSt()}${blk('i')}${blk('n')}${blk('v')}${blk('a')}${blk('c')}${blk('r')}${blk('x')}${blk('s')}`}
function histOpen(){SUBE='h';go('e')}
