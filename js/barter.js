/* barter.js — Comercio por misión (v337): destinos (puestos rivales explorados, títeres y pueblos civilizados al alcance), fichas con la tasa, modal con sliders enlazados y lanzamiento de la misión k:'q' (ida y vuelta con Cargueros); el Mercado negro (trade.js) no cambia.
 * Lee: S.ru, S.rk, S.u, S.sm, S.mis, S.tech, p.fl (Cargueros `k`), R(p). Escribe: al lanzar, R(origen), p.fl.k y S.mis; al llegar (bzDone), R(origen), p.fl.k y S.cnt.trd. Estado propio de sesión, no se guarda: BZM y SUBK (sub-pestaña de Mercado).
 * NO debe: definir fórmulas (están en rules: bzE, bzP, bzRel, bzR, bzBm, bzCap), tocar colas ni guardado. Acoplamientos: toast, change, closeM, qtyOpen. */
let BZM=null,SUBK='c';
const bzK=['m','c','g'],bzF=x=>String(Math.round(x*100)/100).replace('.',','),
bzTx=m=>{const n=(m.f||{}).k||m.n||1,g=Object.keys(m.res||{})[0],r=Object.keys(m.gt||{})[0];return`${n} carguero${n>1?'s':''}`+(g&&r?` · ${fmt(m.res[g])} de ${RN[g]} por ${fmt(m.gt[r])} de ${RN[r]}`:g?` · ${fmt(m.res[g])} de ${RN[g]} que vuelven`:'')},
bzDs=()=>[...S.ru.filter(u=>S.rk.includes(u.id)&&fgVis(u.id)),...S.u.filter(u=>u.id&&!P(u.id)&&((S.sm||{})['p'+u.id]||{}).nt)].filter(u=>need(u,SP)<=S.tech.p).sort((a,b)=>a.dist-b.dist),
bzBest=u=>{let b=null;for(let i=0;i<3;i++)for(let j=0;j<3;j++){if(i===j)continue;const r=bzR(u,i,j),q=r/bzBm(i,j);if(!b||q>b.q)b={i,j,r,q}}return b},
bzCh=(f,c)=>bzK.map((k,i)=>`<button class="tab ${i===c?'on':''}" onclick="${f}(${i})"><span class="${k}">${RN[k]}</span></button>`).join('');
/* Sub-pestañas de Mercado (v338): Contrabando (c, trade.js) e Intercambios (i, este módulo); `SUBK` solo de sesión, `tabGo` la pone en c al entrar desde el menú */
const bzTabs=()=>`<div class=tabs style="margin-bottom:8px">${[['c','Contrabando'],['i','Intercambios']].map(([k,n])=>`<button class="tab ${k===SUBK?'on':''}" onclick="bzTab('${k}')">${n}</button>`).join('')}</div>`;
function bzTab(k){SUBK=k;render()}
/* Ficha de un destino: relación, mejor cambio en grande con el del Mercado negro al lado y el margen; sin relación, gris y sin clic */
function bzCard(u){const rl=bzRel(u),ch=bzK.map((k,i)=>[bzE(u,i),i]).sort((a,b)=>b[0]-a[0])[0],
hd=`<div class=row><div class=pl><span style="flex:none;display:flex">${planet(u.id,34)}</span><div><b>${u.name}</b><div class=st>Distancia ${u.dist} · ${rl.tx}${ch[0]>.03?' · barato: '+RN[bzK[ch[1]]]:''}</div></div></div></div>`;
if(!rl.ok)return`<div class=card style="opacity:.5">${hd}<div class=st style="margin-top:8px;min-height:2.6em;color:#f2c94c">No quiere comerciar contigo.</div></div>`;
const b=bzBest(u);return`<div class=card style="cursor:pointer" onclick="bzOpen(${u.id})">${hd}<div style="margin-top:8px;font-size:20px;font-weight:700;color:${semC(b.q,1.1,1)}">1 ${RN[bzK[b.i]]} → ${bzF(b.r)} ${RN[bzK[b.j]]}</div><div class=st style="min-height:2.6em">Mejor cambio · Contrabando: 1 ${RN[bzK[b.i]]} → ${bzF(bzBm(b.i,b.j))} ${RN[bzK[b.j]]} · Margen <b style="color:${semC(rl.mg*100,10,20)}">${Math.round(rl.mg*100)} %</b></div></div>`}
function bzView(p){const ds=bzDs(),k=(p.fl||{}).k||0;return`<div class=card><b>Intercambios</b><p>Envías Cargueros a un puesto rival, un títere o un pueblo civilizado y vuelven con lo cambiado: ida y vuelta, ocupa una misión. La tasa depende de su relación contigo y de lo que produce su planeta. Cargueros en ${U(p.id).name}: <b>${k}</b>.${k?'':' Los Cargueros se consiguen como recompensa al saquear; hasta entonces, el contrabando.'}</p></div>`+(ds.length?ds.map(bzCard).join(''):'<p class=st>No hay nadie explorado a tu alcance con quien comerciar.</p>')}
/* Motivo por el que no se puede lanzar ('' si se puede) */
function bzWhy(id,a,b,n,g){const p=P(SP),u=U(id),f=selFl();if(a===b||!bzRel(u).ok)return'Esta gente no comercia contigo';if(S.tech.p<need(u,SP))return`Requiere Propulsión ${need(u,SP)} (tienes ${S.tech.p})`;if(S.mis.length>=1+S.tech.m)return`Sin hueco de misión (${S.mis.length}/${1+S.tech.m})`;if(!(f.k>=n&&n>=1))return'Faltan Cargueros en esta colonia';g=Math.floor(g);const t=Math.floor(g*bzR(u,a,b)+1e-9),cap=bzCap(n);if(g<1)return'Indica una cantidad';if(t<1)return`Con esa cantidad no recibes ni 1 de ${RN[bzK[b]]}`;if(g>Math.floor(R(p)[bzK[a]]))return`No tienes suficiente ${RN[bzK[a]]}`;if(g>cap||t>cap)return'Supera la carga de los Cargueros';return''}
function bzMx(){const p=P(SP),u=U(BZM.id),r=bzR(u,BZM.a,BZM.b),cap=bzCap(BZM.n),B=bzK[BZM.b],rm=Math.max(0,Math.min(cap,Math.floor(capN(p,B)-R(p)[B]))),g=Math.max(0,Math.min(Math.floor(R(p)[bzK[BZM.a]]),cap,Math.floor(rm/r+1e-9)));return{r,cap,g,t:Math.min(rm,Math.floor(g*r+1e-9))}}
function bzOpen(id){const u=U(id);if(!bzRel(u).ok)return toast('Esta gente no comercia contigo');if(!(selFl().k>0))return toast('Necesitas Cargueros en esta colonia (mientras, el contrabando)');BZM={id,a:0,b:1,n:1,g:0};BZM.g=bzMx().g;bzDraw()}
function bzDraw(){const A=bzK[BZM.a],B=bzK[BZM.b],u=U(BZM.id);
qtyOpen({t:`Comerciar con ${u.name}`,i:`Los Cargueros salen de ${U(SP).name}, dejan lo que das y vuelven con lo que recibes. Si la cancelas antes de la mitad del viaje, no pierdes nada.`,pre:`<div class=st>Das</div><div class=tabs>${bzCh('bzA',BZM.a)}</div><div class=st>Recibes</div><div class=tabs>${bzCh('bzB',BZM.b)}</div>`,
rows:[{h:'<b>Cargueros</b>',mn:1,mx:()=>selFl().k,mt:1,get:()=>BZM.n,set:v=>{BZM.n=Math.max(1,Math.min(selFl().k,v|0));BZM.g=Math.min(BZM.g,bzMx().g)}},
{h:`<b>Das</b> <span class="${A}">${RN[A]}</span>`,mn:0,mx:()=>bzMx().g,mt:1,st:10,fm:fmt,get:()=>BZM.g,set:v=>{BZM.g=Math.max(0,Math.min(bzMx().g,v|0))}},
{h:`<b>Recibes</b> <span class="${B}">${RN[B]}</span>`,mn:0,mx:()=>bzMx().t,mt:1,st:10,fm:fmt,get:()=>Math.floor(BZM.g*bzMx().r+1e-9),set:v=>{const m=bzMx();BZM.g=Math.min(m.g,Math.max(0,Math.ceil(v/m.r-1e-9)))}}],
post:'<div id=bzx style="margin-top:6px"></div>',gt:'Enviar Cargueros',go:'bzSend()',gid:'bzs',
u:()=>{const m=bzMx(),rl=bzRel(u),g=BZM.g,t=Math.floor(g*m.r+1e-9),bm=bzBm(BZM.a,BZM.b),q=m.r/bm,w=bzWhy(BZM.id,BZM.a,BZM.b,BZM.n,g),e=$('#bzx');
if(e)e.innerHTML=`<div style="font-size:20px;font-weight:700;color:${semC(q,1.1,1)}">1 ${RN[A]} → ${bzF(m.r)} ${RN[B]}</div><div class=st>Contrabando: 1 ${RN[A]} → ${bzF(bm)} ${RN[B]} (<b style="color:${semC(q,1.1,1)}">${q>=1?'+':'−'}${Math.abs(Math.round((q-1)*100))} %</b>) · Margen <b style="color:${semC(rl.mg*100,10,20)}">${Math.round(rl.mg*100)} %</b> · ${rl.tx}</div><div class=st>Carga ${fmt(Math.max(g,t))} / ${fmt(m.cap)} · Ida y vuelta ${fmtT(2*travT(BZM.id,SP))}</div>${w&&g>0?`<div class=st style="color:#f2c94c">${w}</div>`:''}`;
const s=$('#bzs');if(s)s.style.opacity=w?.5:1}})}
function bzA(i){if(BZM.b===i)BZM.b=[0,1,2].find(x=>x!==i);BZM.a=i;BZM.g=Math.min(BZM.g,bzMx().g);bzDraw()}
function bzB(i){if(BZM.a===i)BZM.a=[0,1,2].find(x=>x!==i);BZM.b=i;BZM.g=Math.min(BZM.g,bzMx().g);bzDraw()}
function bzSend(){const b=BZM,w=bzWhy(b.id,b.a,b.b,b.n,b.g);if(w)return toast(w);closeM();bzGo(b.id,b.a,b.b,b.n,b.g)}
/* Acción real: paga lo que das y saca los Cargueros; lo recibido se cobra al volver (bzDone). La tasa queda fijada al salir */
function bzGo(to,a,b,n,g){if(bzWhy(to,a,b,n,g))return;const p=P(SP),u=U(to),f=selFl(),A=bzK[a],B=bzK[b];g=Math.floor(g);const t=Math.floor(g*bzR(u,a,b)+1e-9),T=travT(to,SP);
R(p)[A]-=g;f.k-=n;S.mis.push({k:'q',to,end:Date.now()+2*T*1000,n,f:{k:n},o:SP,res:{[A]:g},gt:{[B]:t}});
toast(`Cargueros en camino a ${u.name}: das ${fmt(g)} de ${RN[A]} y recibes ${fmt(t)} de ${RN[B]} (vuelven en ${fmtT(2*T)})`);const y=$('#app').scrollTop;change();$('#app').scrollTop=y}
/* Llegada de la vuelta (la llama done de engine): cobra lo recibido sin pasar de capN, devuelve los Cargueros y suma un intercambio */
function bzDone(m){const o=mOr(m),f=o.fl,n=(m.f||{}).k||m.n||1;f.k=(f.k||0)+n;const pool=R(o),tx=[];let lost=0;
for(const k in m.gt||{}){const x=Math.max(0,Math.min(m.gt[k],Math.floor(capN(o,k)-pool[k])));pool[k]+=x;lost+=m.gt[k]-x;tx.push(`${fmt(x)} de ${RN[k]}`)}
S.cnt.trd=(S.cnt.trd||0)+1;toast(`Comercio con ${U(m.to).name} terminado: recibes ${tx.join(', ')}${lost>0?` (${fmt(lost)} no caben en el almacén)`:''}; vuelven ${n>1?n+' Cargueros':'el Carguero'} a ${U(o.id).name}`,null,'k')}
