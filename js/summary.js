/* summary.js — Resumen de victoria: duración de la partida, gráfica de producción de toda la partida y grandes hitos. Textos a aprobar.
 * Lee: S.fw, S.t0, S.phl, S.cr. Escribe solo en sumEnd (al ganar): S.fw y la última muestra de S.phl. Estado de sesión: SUMG.
 * NO debe: tocar colas, recursos, reglas ni localStorage. */
let SUMG='';
function sumEnd(v){const n=Date.now(),x=v==='i'||S.ai.dv>0?'i':'a';S.fw={x,t:(x==='i'?S.ai.dv:S.gx.e)||n};phAdd(phSnap(n),1);SUMG=GAME}
function sumDur(ms){const m=Math.floor(ms/6e4),h=Math.floor(m/60),d=Math.floor(h/24);return d?d+' d '+h%24+' h':h?h+' h '+m%60+' min':m+' min'}
function sumView(){return S.fw?`<div class=card style="cursor:pointer;margin-top:8px" onclick="sumOpen()"><div class=row><b>${gly('trophy',18)} Resumen de la victoria</b><span class=st>Ver</span></div></div>`:''}
function sumOpen(){if(!S||!S.fw)return;const w=S.fw,t0=S.t0,m=$('#md'),
hs=(S.cr||[]).slice().sort((a,b)=>a.t-b.t).map(e=>{const d=crD(e.k);if(!d)return'';const n=e.p!=null?crN(e.p):'';return`<div class=ivt style="margin-top:8px;padding-top:8px;border-top:1px solid #26344f"><b>${d[1]}</b><div class=st>${crDt(e.t)}${n?' · '+n:''}</div></div>`}).join('');
m.style.display='flex';m.innerHTML=`<div class=card style="width:100%;max-width:420px"><div style="text-align:center">${gly('trophy',44)}<div style="margin-top:6px"><b>Victoria</b></div><div class=st>${w.x==='i'?'El Dominio Vorn ha caído':'El Arca llegó a la nueva galaxia'}</div><div style="font-size:30px;font-weight:700;margin-top:12px">${t0&&w.t>t0?sumDur(w.t-t0):'Duración desconocida'}</div><div class=st>${t0?'Del '+crDt(t0)+' al '+crDt(w.t):'Esta partida empezó antes de que se anotara su inicio. Terminó: '+crDt(w.t)}</div></div>${statsChart(S.phl.a)}<div class=card><b>Grandes hitos</b>${hs||'<p class=st>El Libro de crónicas está en blanco.</p>'}</div><button class="go mbt mcl" style="margin-top:8px" onclick="closeM()">Cerrar</button></div>`}
setInterval(()=>{if(!SUMG)return;if(!S||GAME!==SUMG){SUMG='';return}if(LOG||EVQ.length||$('#md').style.display!=='none')return;SUMG='';sumOpen()},1000);
