/* merchant.js — Mercader errante: cada cierto tiempo aparece unas horas (o hasta que cobras tu compra) en una zona desvelada (id 6000, `mcU` lo presenta como destino para `U`) y vende un artefacto o aceleradores. Se paga enviando Cargueros (misión `k:'q'` con `mc:1`). Cifras en LVP.mc. Textos a aprobar.
 * Lee/Escribe: S.mc, S.mis, p.fl.k y R(origen) al enviar; al volver, p.fl.k, S.acc, S.af (vía afDrop) y S.hist.
 * NO debe: tocar colas ni guardado, ni contar como intercambio (S.cnt.trd, S.cnt.itc). */
const MCID=6000;
const mcOn=()=>!!S&&!!S.mc&&S.mc.e>Date.now(),mcXY=()=>S.mc&&S.mc.e?[S.mc.x,S.mc.y]:undefined;
function mcU(id){const m=S.mc||{};return{id,name:'Mercader errante',dist:m.d||1,rich:[0,0,0],mc:1,z:m.z||0}}
const mcSg=()=>mcOn()?S.mc.e+'_'+S.mc.u:'';
const mcK=()=>S.mc.k==='af'&&(S.af||[]).length<12?'af':'acc';
const mcOf=()=>mcK()==='af'?'un artefacto que te falta':`${LVP.mc.acc} aceleradores`;
function mcPr(){const af=mcK()==='af',f=af?1+LVP.mc.up*(S.af||[]).length:1,o={};(af?LVP.mc.af:LVP.mc.ac).forEach((v,i)=>o['mcg'[i]]=Math.round(v*f));return o}
const mcN=()=>Math.ceil(Object.values(mcPr()).reduce((a,v)=>a+v,0)/bzCap(1));
/* La llama advance. Con `f` (modo dios) aparece ya, sin mirar la hora ni los requisitos; false si no aparece */
function mcTick(now,f){const m=S.mc,nx=()=>now+(LVP.mc.pn[0]+Math.random()*LVP.mc.pn[1])*1000;if(!m||!scV('com',1))return false;
if(!f){if(!m.n){m.n=nx();return false}if(now<m.n||!shUn('k')||!S.cs.some(p=>p.b.s>=1))return false}
const g=fgGeo(),zs=Array.from(fgRv()).filter(i=>g.z[i]);if(!zs.length)return false;
const i=zs[Math.floor(Math.random()*zs.length)],z=g.z[i],v=z.po[Math.floor(Math.random()*z.po.length)],t=.15+.4*Math.random(),x=z.c[0]+t*(v[0]-z.c[0]),y=z.c[1]+t*(v[1]-z.c[1]);
S.mc={n:nx(),e:now+LVP.mc.d*1000,z:i,k:Math.random()<LVP.mc.p?'af':'acc',u:0,x:+x.toFixed(1),y:+y.toFixed(1),d:Math.max(1,Math.round(Math.hypot(x-(S.hm?S.hm.x:0),y-(S.hm?S.hm.y:0))/MPR))};
toast('Un mercader errante ha llegado a '+z.name,null,'m');return true}
function mcBd(sel){if(!mcOn())return'';const[x,y]=mcXY();return`<g data-pid="${MCID}" data-t="1" data-x="${x}" data-y="${y}" transform="translate(${x} ${y})"><circle r="20" fill="transparent"/>${sel?'<circle r="17" fill="none" stroke="#fff" stroke-width="1.5"/>':''}<circle r="12" fill="#0d1523" stroke="#e8a86a" stroke-width="2"/><svg x="-8" y="-8" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#e8a86a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${GLY.merchant}</svg></g>`}
function mcPn(){if(!mcOn())return'';const u=mcU(MCID);return`<div class="card cbd" style="border-color:#e8a86a"><div class=pl>${gly('merchant',34)}<div><b>${u.name}</b><div class=st>Distancia ${u.dist} · se marcha en <span data-end="${S.mc.e}"></span></div></div></div><p class=st>${S.mc.u?'Ya has cerrado tu trato en esta visita.':'Ofrece '+mcOf()+'.'}</p><button class=go ${S.mc.u?'disabled':''} onclick="mcOpen()">Ver oferta</button></div>`}
/* Motivo por el que no se puede enviar ('' si se puede) */
function mcWhy(){if(!mcOn())return'El mercader se ha marchado';if(S.mc.u)return'Ya has cerrado tu trato en esta visita';const p=P(SP),n=need(mcU(MCID),SP),c=mcN();
if(S.tech.p<n)return`Requiere Propulsión ${n} (tienes ${S.tech.p})`;if(S.mis.length>=1+S.tech.m)return`Sin hueco de misión (${S.mis.length}/${1+S.tech.m})`;if(selFl().k<c)return`Faltan Cargueros en esta colonia (${selFl().k} de ${c})`;if(!afford(R(p),mcPr()))return'Faltan recursos';return''}
const mcCs=(p,c)=>Object.entries(c).map(([k,v])=>{const i=IDX[k],h=R(p)[k],q=p.nj?prodN(p,i):prod(p,i),no=h<v;return`<i class="ch ${k}${no?' lack':''}">${fmt(v)} ${RN[k]}${no?' · '+(capN(p,k)<v?'mejora el almacén':q>0?'en '+fmtT(Math.ceil((v-h)/q)):'sin producción'):''}</i>`}).join('');
let MCT=null;
function mcDraw(){const e=$('#mcb');if(!e||!mcOn()){clearInterval(MCT);MCT=null;if(e)closeM();return}const p=P(SP),w=mcWhy();
e.innerHTML=`<b>Trato con el Mercader errante</b><p class=st>Ofrece <b>${mcOf()}</b>. Tus Cargueros salen de ${U(SP).name} con el pago y vuelven con la mercancía.</p><div class=chs>${mcCs(p,mcPr())}</div><p class=st>Cargueros: <b>${mcN()}</b> · ida y vuelta: <b>${fmtT(2*travT(MCID,SP))}</b></p>${w?`<p class=st style="color:#f2c94c">${w}</p>`:''}<div class=row style="gap:8px;margin-top:6px"><button class="go mcl" style="background:#26344f;color:var(--tx)" onclick="closeM()">Cancelar</button><button class=go style="background:#e8a86a;opacity:${w?.5:1}" onclick="mcSend()">Enviar Cargueros</button></div>`}
function mcOpen(){if(!mcOn())return toast('El mercader se ha marchado');const md=$('#md');md.style.display='flex';md.innerHTML='<div class=card style="width:100%;max-width:420px"><div id=mcb></div></div>';mcDraw();if(!MCT)MCT=setInterval(mcDraw,1000)}
function mcSend(){const w=mcWhy();if(w)return toast(w);closeM();mcGo()}
/* Acción real: paga, saca los Cargueros y lanza la misión; lo comprado queda fijado al salir */
function mcGo(){if(mcWhy())return;const p=P(SP),res=mcPr(),n=mcN(),T=travT(MCID,SP);for(const k in res)R(p)[k]-=res[k];selFl().k-=n;
S.mis.push({k:'q',to:MCID,end:Date.now()+2*T*1000,n,f:{k:n},o:SP,res,mc:1,mk:mcK(),mv:S.mc.e});S.mc.u=1;
toast(`Cargueros en camino al mercader (vuelven en ${fmtT(2*T)})`);const y=$('#app').scrollTop;change();$('#app').scrollTop=y;if($('#mpo'))mpRef()}
/* Llegada de la vuelta (la llama done de engine); con los 12 artefactos ya reunidos entrega aceleradores. Al entregar, el mercader se marcha (solo si sigue la misma visita; `e` no va a 0 para que `mcXY` aún sitúe otra vuelta en camino) */
function mcDone(m){const o=mOr(m);o.fl.k=(o.fl.k||0)+m.n;const a=m.mk==='af'&&(S.af||[]).length<12?afDrop(1,'El mercader te entrega un artefacto'):'';
if(!a)S.acc+=LVP.mc.acc;const tx=a||`El mercader te entrega ${LVP.mc.acc} aceleradores.`;
if(S.mc.e===m.mv)S.mc.e=Math.min(S.mc.e,Date.now());
histAdd('v',o.id,tx,0,'vis');evShow('vis',o.id,tx,0,{t:'Recibes',s:'+',ch:a?[...afCh(a)]:[['accel',`${LVP.mc.acc} aceleradores`,'#f2c94c']]});toast(tx,null,'f')}
