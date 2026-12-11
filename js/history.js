/* history.js — Historial de eventos recientes: histAdd/histRes guardan los últimos 5 de cada tipo (naturales, visitas, ataques rebeldes, contraataques rivales, saqueos, exploración y colonización, suministros, encargos de los vasallos e incursión alienígena); histView pinta la lista (con miniatura por entrada, v208) en la sub-pestaña Eventos de Imperio (histOpen lleva a ella); desde v322 cada tipo es un acordeón cerrado al entrar (HVA, hvTog).
 * Lee/Escribe: S.hist (valor por defecto en prep; el subtipo opcional e, v208, es la clave de imagen de EVT en evcard.js). Lo llaman engine, events y actions; la sub-pestaña la pinta ui-views (empireView). Estado de sesión: HVA (acordeones abiertos; no se guarda).
 * NO debe: tocar colas, recursos, reglas ni S.ev, ni guardar. */
const HLBL={n:'Eventos naturales',v:'Visitas',a:'Ataques rebeldes',c:'Contraataques rivales',e:'Encargos',r:'Saqueos',x:'Exploración y colonización',s:'Suministros',i:'Incursión alienígena'};
const HK={n:'find',v:'vis',a:'reb',c:'cx',r:'rai',x:'exp',s:'sup',i:'inv',e:'er'},hk=e=>EVT.hasOwnProperty(e.e)?e.e:HK[e.k];
let HVA={};
function histAdd(k,pid,x,f,e,r){const o={k,t:Date.now(),pid,x};if(f)o.f=1;if(e)o.e=e;if(r)o.r=r;S.hist.push(o);const a=S.hist.filter(e=>e.k===k);if(a.length>(k==='i'?10:5))S.hist=S.hist.filter(e=>e!==a[0])}
function histRes(x){const e=[...S.hist].reverse().find(e=>e.f);if(e){e.x=x;delete e.f}}
function hvTog(k){HVA[k]=!HVA[k];const b=document.getElementById('hvb'+k),s=document.getElementById('hva'+k);if(b)b.style.display=HVA[k]?'':'none';if(s)s.textContent=HVA[k]?'▴':'▾'}
function hvRep(e){if(!e.r)return'';const k='r'+e.t+'_'+e.pid,o=!!HVA[k];return `<div class=st style="cursor:pointer;margin-top:4px;padding:4px 0;color:#76d6f2" onclick="hvTog('${k}')">Informe de combate <span id=hva${k}>${o?'▴':'▾'}</span></div><div id=hvb${k} style="display:${o?'':'none'}">${bcFicha(e.r)}</div>`}
function histView(){const now=Date.now(),
blk=k=>{const a=S.hist.filter(e=>e.k===k).reverse(),o=!!HVA[k],g=EVT[HK[k]]&&EVT[HK[k]].g,ic=g&&GLY[g]?gly(g,18)+' ':'';return `<div class=card style="cursor:pointer;margin-top:8px" onclick="hvTog('${k}')"><div class=row><b>${ic}${HLBL[k]}</b><span class=st>${a.length} <span id=hva${k}>${o?'▴':'▾'}</span></span></div></div><div id=hvb${k} style="display:${o?'':'none'}">`+(a.length?a.map(e=>`<div class="card hv" style="margin-top:6px">${evIm(hk(e))}<div style="flex:1;min-width:0"><div class=st>${U(e.pid).name} · hace ${fmtT(Math.round((now-e.t)/1000))}</div><div>${e.x}</div>${hvRep(e)}</div></div>`).join(''):'<p class=st>Nada todavía.</p>')+'</div>'};
return `${ivSt()}${blk('i')}${blk('n')}${blk('v')}${blk('a')}${blk('c')}${blk('e')}${blk('r')}${blk('x')}${blk('s')}`}
function histOpen(){SUBE='h';go('e')}
