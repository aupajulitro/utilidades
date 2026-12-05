/* supply.js — Naves de suministros: botón en Colonia (spEx, lo pinta view) y modal para elegir origen, naves y carga hacia una colonia sin red (spOpen, spPick, spSet, spUpd, spSend, sobre qtyOpen de ui-core); spTake descuenta la carga del origen (o de la red si está conectado). La casilla «Repetir envío» crea una ruta recurrente (routes.js: rtAdd); spEx añade las rutas de la colonia (rtEx; en colonias en red view llama solo a rtEx).
 * Lee: p.fl.s, las naves de escolta de p.fl (ESM: corsario, fragata, acorazado) y los recursos del origen (vía R). Escribe: esos recursos (solo en spTake). Estado propio, no se guarda: SUM (destino, origen, naves, carga y escolta `es`). La escolta la descuenta y la guarda sendSupply (actions.js).
 * NO debe: tocar colas ni guardado, ni definir fórmulas (SUC, SUR, supPw, supRk y spT están en rules; la llegada se resuelve en engine: supDone).
 */
let SUM=null;
const spOs=()=>S.cs.filter(c=>c.id!==SUM.to&&c.fl.s>0),spLim=k=>{let o=0;for(const x of['m','c','g'])if(x!==k)o+=SUM.r[x];return Math.max(0,Math.min(Math.floor(R(P(SUM.o))[k]),SUC*SUM.n-o))};
function spTake(p,n,res){const cp=SUC*n,r={};let t=0;for(const k of['m','c','g']){r[k]=Math.max(0,Math.min(Math.floor(R(p)[k]),Math.floor(+(res&&res[k])||0),cp-t));t+=r[k]}
if(!t)return null;for(const k in r)R(p)[k]-=r[k];return r}
function spFix(){let t=0;for(const k of['m','c','g']){SUM.r[k]=Math.max(0,Math.min(SUM.r[k],Math.floor(R(P(SUM.o))[k]),SUC*SUM.n-t));t+=SUM.r[k]}}
function spUpd(){const o=P(SUM.o);let t=0;
for(const k of['m','c','g']){t+=SUM.r[k];$('#spa'+k).textContent=fmt(Math.floor(R(o)[k]))}
$('#spt').textContent=fmt(t)+' de '+fmt(SUC*SUM.n);$('#spw').textContent=o.nj?'Los recursos salen de la red compartida.':'Los recursos salen de '+U(o.id).name+'.';$('#spgo').disabled=!t||o.fl.s<1;$('#spfs').textContent=o.fl.s;ESM.forEach(x=>{const e=$('#spf'+x);if(e)e.textContent=o.fl[x]||0});
const rk=supRk(SUM.es),ne=ESM.reduce((a,t)=>a+SUM.es[t],0),pc=x=>String(Math.round(x*1000)/10).replace('.',',');$('#spk').innerHTML=`<b style="color:${semC(rk.tot*100,10,20)}">${pc(rk.tot)} %</b> de perderlo todo · <b style="color:${semC(rk.par*100,20,40)}">${pc(rk.par)} %</b> de saqueo parcial`+(ne?` · escolta de ${ne} ${ne>1?'naves':'nave'} (poder ${String(Math.round(supPw(SUM.es)*100)/100).replace('.',',')})`:'');
spOs().forEach(c=>{const b=$('#spo'+c.id);if(b)b.className='tab'+(c.id===SUM.o?' on':'')})}
function spOpen(to){const d=P(to),o=S.cs.find(c=>c.id!==to&&c.fl.s>0);if(!d||d.nj||!o)return;SUM={to,o:o.id,n:1,r:{m:0,c:0,g:0},es:{r:0,f:0,a:0},rp:false};spDraw()}
function spDraw(){const to=SUM.to,fo=P(SUM.o).fl,et=ESM.filter(t=>(fo[t]||0)>0);
qtyOpen({sc:1,t:`Pedir suministros para ${U(to).name}`,i:`Carga ${fmt(SUC)} por nave · viaje de ${fmtT(spT(to,SUM.o))}. La escolta es opcional.`,
pre:`<div class=st>Enviar desde</div><div class=tabs>${spOs().map(c=>`<button class=tab id=spo${c.id} onclick="spPick(${c.id})">${U(c.id).name}${c.nj?' · red':''} · ${c.fl.s} naves</button>`).join('')}</div><p class=st id=spw></p>`,
rows:[{h:'<div class=st style="margin-top:8px">Naves de suministros · en el origen <span id=spfs></span></div>',mn:1,mx:()=>P(SUM.o).fl.s,get:()=>SUM.n,set:v=>spSet('n',v),mt:1},
...et.map(t=>({h:`<div class=st style="margin-top:8px">Escolta · ${SH[t].n} · en el origen <span id=spf${t}></span></div>`,mn:0,mx:()=>P(SUM.o).fl[t]||0,get:()=>SUM.es[t],set:v=>spEs(t,v),mt:1})),
...['m','c','g'].map(k=>({h:`<div class=st style="margin-top:8px">${RN[k]} · en el origen <span id=spa${k}></span></div>`,mn:0,mx:()=>spLim(k),get:()=>SUM.r[k],set:v=>spSet(k,v),st:10}))],
post:'<div class=st style="margin-top:8px">Carga: <b id=spt></b></div><div class=st style="margin-top:8px">Riesgo en ruta: <span id=spk></span></div><div class=st>Escolta (opcional): corsarios, fragatas o acorazados que tengas en el origen. Bajan el riesgo según su poder y siempre vuelven a tu flota.</div><label class=st style="display:block;margin-top:8px"><input type=checkbox '+(SUM.rp?'checked':'')+' onchange="spRp(this.checked)"> Repetir el envío automáticamente</label><div class=st>Al llegar, se relanza solo con la misma carga si hay naves, recursos y una misión libre; si falta algo, la ruta se pausa y te avisa.'+(rtOf(to)?' Sustituye la ruta actual a este destino.':'')+'</div>',gid:'spgo',gt:'Enviar',go:'spSend()',u:spUpd})}
function spPick(o){SUM.o=o;const f=P(o).fl;SUM.n=Math.max(1,Math.min(SUM.n,f.s));ESM.forEach(t=>{SUM.es[t]=Math.min(SUM.es[t],f[t]||0)});spFix();spDraw()}
function spSet(k,v){v=Math.floor(+v||0);if(k==='n'){SUM.n=Math.max(1,Math.min(P(SUM.o).fl.s,v));spFix()}else SUM.r[k]=Math.max(0,Math.min(spLim(k),v))}
function spEs(t,v){SUM.es[t]=Math.max(0,Math.min(P(SUM.o).fl[t]||0,Math.floor(+v||0)))}
function spRp(v){if(SUM)SUM.rp=v}
function spSend(){const s=SUM,l=S.mis.length;SUM=null;closeM();sendSupply(s.to,s.o,s.n,s.r,s.es);if(s.rp&&S.mis.length>l){const m=S.mis[S.mis.length-1];rtAdd(m.to,m.o,m.n,m.res,m.es)}}
function spEx(t){if(t!=='s')return'';const p=P(SP),off=S.cs.length<2?'Necesitas otra colonia':p.nj?'Esta colonia ya comparte recursos (red)':!S.cs.some(c=>c.id!==p.id&&c.fl.s>0)?'Necesitas una nave de suministros en otra colonia':S.mis.length>=1+S.tech.m?'Sin misiones libres (Flotas coordinadas)':'';
return `<button class=go style="margin-bottom:8px" ${off?'disabled':''} onclick="spOpen(${p.id})">${off?`Pedir suministros · ${off}`:`Pedir suministros (${fmtT(spT(p.id,S.cs.find(c=>c.id!==p.id&&c.fl.s>0).id))})`}</button>`+rtEx(p)}
