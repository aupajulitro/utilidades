/* tree.js — Árbol de tecnologías a pantalla completa (trOpen): una ficha por tecnología y nivel (imagen y «Propulsión 1»), en una cuadrícula (una columna por tecnología, un nivel por fila hacia abajo; cada tecnología empieza en la fila que dejan libre sus requisitos) y unidas con líneas a lo que exigen: el nivel anterior de la misma tecnología y las dependencias de TDEP (vía `trDe`); verdes si se cumplen. Imagen normal = investigado; oscurecida = no. Borde verde = se puede investigar (tocarla investiga o encola, con `rsTap` de levels.js, igual que las casillas de Laboratorio); borde amarillo = en curso o en cola (tocarla pide confirmación y cancela con `rsAsk`); borde discontinuo = siguiente nivel bloqueado (tocarla dice por qué). En amarillo, lo que falta en cada ficha no investigada (tecnologías con «tienes», Laboratorio, saqueos o niveles de edificios, otra colonia, «Hueco en la cola»), como en la lista de Laboratorio. Scroll en los dos ejes (un dedo arrastra) y zoom con dos dedos o con ＋/－. La ⓘ de cada ficha abre `infoT`. Se abre con el botón «Árbol de tecnologías» al principio de Laboratorio.
 * Lee: S.tech, S.cs (rq, rqq), SP, T, trDe, trS, rqL, rqLab, rqOt, rqUsed, RQN, rsWhy, cost, R, prodN, capN, lv, tic, INV, RN, IDX. Escribe: nada de S ni de localStorage; investiga y cancela solo vía `rsTap`/`rsAsk` (levels.js → `research`, `cancelR`, `cancelRQ`). Crea y borra su propio `#tro` (no usa `#md`, para que la ⓘ y la confirmación se abran encima y al cerrarlas el árbol siga ahí). Estado propio (no se guarda): TRL, TRQ, TRZ (zoom), TRW, TRH, TRM, TRP (punteros).
 * NO debe: mutar S directamente, tocar colas, guardado ni fórmulas.
 */
/* Orden de las columnas (propio; hay que añadir aquí una tecnología nueva) y medidas de la ficha */
const TRC=['n','l','q','x','e','d','h','c','i','p','s','m','r','v','f','a','b','y'],TCW=116,TCH=212,TGX=56,TGY=24,TPD=12,TRK={m:'#e8a86a',c:'#76d6f2',g:'#b9a2ff'};let TRL=0,TRQ='',TRZ=.85,TRW=0,TRH=0,TRM=0;const TRP=new Map();
const trWhy=(k,p)=>rsWhy(p,k);
/* Posiciones: cada tecnología empieza en la fila que dejan libre sus requisitos (el nivel n de k va por debajo de lo que exige) */
function trLay(){const st={},f=k=>{if(k in st)return st[k];let s=0;for(let n=1;n<=T[k].max;n++)trDe(k,n-1).forEach(([j,x])=>{if(T[j]&&x<=T[j].max)s=Math.max(s,f(j)+x-n+1)});return st[k]=s};let rows=0;TRC.forEach(k=>{rows=Math.max(rows,f(k)+T[k].max)});
return{X:k=>TPD+TRC.indexOf(k)*(TCW+TGX),Y:(k,n)=>TPD+(st[k]+n-1)*(TCH+TGY),W:TPD*2+TRC.length*(TCW+TGX)-TGX,H:TPD*2+rows*(TCH+TGY)-TGY}}
/* Líneas en SVG: recta entre niveles de una tecnología y, de la ficha exigida a la que la pide, una curva que sale del lado de la ficha exigida y entra por el lado de la que la pide (con flecha); si una ficha tiene varias entradas o salidas, se reparten en vertical para no solaparse; verdes si se cumplen */
function trLines(g){const a=[],b=[],E=[],o={},inc={},so={},ti={};
TRC.forEach(k=>{for(let n=1;n<=T[k].max;n++){if(n>1){const ok=(S.tech[k]||0)>=n-1;(ok?b:a).push(`<path d="M${g.X(k)+TCW/2} ${g.Y(k,n-1)+TCH}V${g.Y(k,n)}" stroke="${ok?'#6fcf97':'#33466f'}" stroke-width="2" fill="none"/>`)}
trDe(k,n-1).forEach(([j,x])=>{if(T[j]&&x<=T[j].max)E.push([j,x,k,n])})}});
E.forEach(([j,x,k,n])=>{o[j+x]=(o[j+x]||0)+1;inc[k+'|'+n]=(inc[k+'|'+n]||0)+1});
E.forEach(([j,x,k,n])=>{const s=j+x,t=k+'|'+n,si=so[s]=(so[s]||0)+1,ii=ti[t]=(ti[t]||0)+1,ok=(S.tech[j]||0)>=x,rt=g.X(k)>g.X(j),
sx=g.X(j)+(rt?TCW:0),sy=g.Y(j,x)+TCH/2+(si-1-(o[s]-1)/2)*10,tx=g.X(k)+(rt?0:TCW),ty=g.Y(k,n)+TCH/2+(ii-1-(inc[t]-1)/2)*10,dx=Math.max(TGX,Math.abs(tx-sx)*.35)*(rt?1:-1);
(ok?b:a).push(`<path d="M${sx} ${sy}C${sx+dx} ${sy} ${tx-dx} ${ty} ${tx} ${ty}" stroke="${ok?'#6fcf97':'#5f7bb5'}" stroke-width="2" fill="none" marker-end="url(#${ok?'trmo':'trmx'})"/>`)});
return`<defs><marker id="trmo" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L8 4L0 8z" fill="#6fcf97"/></marker><marker id="trmx" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0 0L8 4L0 8z" fill="#5f7bb5"/></marker></defs>${a.join('')}${b.join('')}`}
/* Lo que falta para el nivel L+1 de k en la colonia p (textos para ponerlos en amarillo): mismas condiciones que `rsReq`; `q` = es el siguiente nivel a investigar (solo entonces cuentan otra colonia y la cola llena) */
function trRq(p,k,L,q){const lb=p?lv(p,'l'):0,n=rqLab(k,L),c=[];trDe(k,L).forEach(([j,x])=>{const h=S.tech[j]||0;if(h<x)c.push(`${T[j].n} ${x} (tienes ${h})`)});if(lb<n)c.push(`Laboratorio ${n} (tienes ${lb})`);trS(k,L).forEach(x=>c.push(x));if(q&&p&&rqOt(p,k))c.push('Ya se investiga en otro planeta');if(q&&p&&rqUsed(p)>=RQN)c.push(`Hueco en la cola (${rqUsed(p)}/${RQN})`);return c}
/* Coste de un recurso en texto; si no se paga con `R(p)`: «en (tiempo)», «sin producción» o «mejora el almacén» */
function trCl(k,L,r,p){const v=cost(T[k].b,T[k].f,L)[r]||0,h=R(p)[r]||0;let t=`${fmt(v)} ${RN[r]}`;if(h<v){const q=prodN(p,IDX[r]);t+=v>capN(p,r)?' · mejora el almacén':q<=0?' · sin producción':' · en '+fmtT(Math.ceil((v-h)/q))}return t}
/* Una ficha: tecnología k, nivel n */
function trCd(k,n,g,p){const t=T[k],L=S.tech[k]||0,Lv=p?rqL(p,k):L,
cur=p&&p.rq&&p.rq.k===k&&n===L+1,qd=p&&(p.rqq||[]).some(it=>it.k===k&&it.L+1===n),
ot=!cur&&!qd&&n===L+1&&S.cs.some(c=>c!==p&&c.rq&&c.rq.k===k),
dn=n<=L,nx=!dn&&!cur&&!qd&&!ot&&n===Lv+1,act=cur||qd||ot,w=nx?rsWhy(p,k):'',rq=!dn&&!act?trRq(p,k,n-1,nx):[],go=nx&&!w;
let bd='1px solid #1d2b49',bg='#0b1222',dim=1,body='',tap=0,cl='#7d8fb5';
if(dn){bd='2px solid #2f7d5c';bg='#17233f';dim=0;cl='#e8eefb';body='<div style="color:#6fcf97">✓ investigada</div>'}
else if(cur){bd='2px solid #f2c94c';bg='#3a3114';tap=1;cl='#e8eefb';body=`${gly('research',12)} <span data-end="${p.rq.end}"></span>`}
else if(qd){bd='2px solid #f2c94c';bg='#2a2410';tap=1;cl='#e8eefb';body='En cola'}
else if(ot){bd='2px dashed #f2c94c';bg='#2a2410';tap=1;cl='#e8eefb';body='Ya se investiga en otro planeta'}
else if(go){bd='2px solid #6fcf97';bg='#0f2a1f';tap=1;cl='#e8eefb'}
else if(nx){bd='2px dashed #3b4f7d';bg='#101a30';tap=1;cl='#9db4e6'}
if(!dn&&!act)body=(rq.length?rq:w?[w]:[]).map(x=>`<div>✗ ${x}</div>`).join('')+`<div style="margin-top:3px">${Object.keys(cost(t.b,t.f,n-1)).map(r=>`<div data-tc="${k}|${n-1}|${r}|${nx?1:0}"></div>`).join('')}</div>`
return`<div${tap?` onclick="trTap('${k}',${n})"`:''} style="position:absolute;left:${g.X(k)}px;top:${g.Y(k,n)}px;width:${TCW}px;height:${TCH}px;box-sizing:border-box;padding:5px 4px;border:${bd};border-radius:12px;background:${bg};overflow:hidden;text-align:center;${tap?'cursor:pointer;':''}${go?'box-shadow:0 0 8px #6fcf9788;':''}"><span onclick="event.stopPropagation();infoT('${k}')" style="position:absolute;top:0;right:0;padding:4px 7px;font-size:12px;color:#9db4e6;cursor:pointer">ⓘ</span><div style="${dim?'filter:brightness(.4) saturate(.5);':''}display:flex;justify-content:center">${tic(k)}</div><div style="margin-top:4px;height:38px;overflow:hidden;font:700 11px/1.15 'Chakra Petch',system-ui,sans-serif;color:${cl}">${t.n} ${n}</div><div style="margin-top:3px;font-size:10px;line-height:1.15;color:#f2c94c">${body}</div></div>`}
function trHtml(){const p=P(SP),labs=S.cs.filter(c=>lv(c,'l')>0),g=trLay(),z=TRZ,
top=`<div id=trb style="position:sticky;top:calc(var(--sat) + 56px);left:0;z-index:3;width:100%;background:#070c16;padding:6px 10px 8px"><div class=st>${p?lv(p,'l')>0?`Investigas en <b>${U(p.id).name}</b> · Laboratorio ${lv(p,'l')} · cola ${rqUsed(p)}/${RQN}.`:`<b>${U(p.id).name}</b> no tiene Laboratorio.`:''}</div>${labs.length>1?`<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:6px">${labs.map(c=>`<button type=button onclick="selPlanet(${c.id})" style="padding:5px 10px;border-radius:8px;border:1px solid ${c.id===SP?'#6fcf97':'var(--ln)'};background:#1d2b49;color:var(--tx)">${U(c.id).name}</button>`).join('')}</div>`:''}</div>`,
TRW=g.W;TRH=g.H;
zb='width:40px;height:40px;border-radius:50%;background:#16213ae6;color:var(--tx);border:1px solid var(--ln);font-size:18px;padding:0';
return`<style>#tro .ic{width:48px!important;height:48px!important;min-width:48px}#tro .ic img,#tro .ic svg{width:100%;height:100%;object-fit:cover}</style><div id=trs style="touch-action:none;user-select:none;-webkit-user-select:none;overflow:auto">${top}<div id=trst style="position:relative;width:${Math.ceil(g.W*z)}px;height:${Math.ceil(g.H*z)}px"><div id=trsc style="position:absolute;left:0;top:0;width:${g.W}px;height:${g.H}px;transform:scale(${z});transform-origin:0 0"><svg width="${g.W}" height="${g.H}" style="position:absolute;left:0;top:0;pointer-events:none">${trLines(g)}</svg>${TRC.map(k=>Array.from({length:T[k].max},(_,i)=>trCd(k,i+1,g,p)).join('')).join('')}</div></div></div><div class=tri><b>Árbol de tecnologías</b></div><button class=trx type=button aria-label=Cerrar onclick="trClose()">✕</button><div style="position:absolute;right:10px;bottom:calc(24px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:8px;z-index:2"><button type=button aria-label="Acercar" onclick="trZ(1)" style="${zb}">＋</button><button type=button aria-label="Alejar" onclick="trZ(-1)" style="${zb}">－</button></div>`}
/* Tocar una ficha activa: investigar, encolar, cancelar (pide confirmación) o decir por qué no; todo lo hace levels.js */
function trTap(k,n){rsTap(k,n);trRef()}
/* Zoom sin repintar: cambia la escala y conserva el punto (cx,cy) de la pantalla bajo los dedos */
function trSetZ(z,cx,cy){z=Math.max(.3,Math.min(1.6,z));const s=$('#trs'),st=$('#trst'),sc=$('#trsc');if(!s||!st||!sc)return;const r=s.getBoundingClientRect(),px=cx-r.left,py=cy-r.top,wx=(s.scrollLeft+px)/TRZ,wy=(s.scrollTop+py-st.offsetTop)/TRZ;TRZ=z;st.style.width=Math.ceil(TRW*z)+'px';st.style.height=Math.ceil(TRH*z)+'px';sc.style.transform=`scale(${z})`;s.scrollLeft=wx*z-px;s.scrollTop=wy*z+st.offsetTop-py}
/* Botones ＋/－: zoom sobre el centro de la vista */
function trZ(d){const s=$('#trs');if(!s)return;const r=s.getBoundingClientRect();trSetZ(TRZ*(d>0?1.25:.8),r.left+r.width/2,r.top+r.height/2)}
/* Gestos (punteros, como el mapa): un dedo arrastra, dos dedos hacen zoom; tras arrastrar no se «toca» la ficha de debajo */
function trDn(e){if(!e.target.closest('#trs')||e.target.closest('#trb'))return;TRP.set(e.pointerId,[e.clientX,e.clientY]);TRM=TRP.size>1?99:0}
function trMv(e){const o=TRP.get(e.pointerId),s=$('#trs');if(!o||!s)return;const n=[e.clientX,e.clientY];
if(TRP.size===1){TRM+=Math.abs(n[0]-o[0])+Math.abs(n[1]-o[1]);s.scrollLeft-=n[0]-o[0];s.scrollTop-=n[1]-o[1]}
else if(TRP.size===2){TRM=99;const b=[...TRP].find(x=>x[0]!==e.pointerId)[1],dp=Math.hypot(o[0]-b[0],o[1]-b[1])||1,dn=Math.hypot(n[0]-b[0],n[1]-b[1]),cp=[(o[0]+b[0])/2,(o[1]+b[1])/2],cn=[(n[0]+b[0])/2,(n[1]+b[1])/2];trSetZ(TRZ*dn/dp,cp[0],cp[1]);s.scrollLeft-=cn[0]-cp[0];s.scrollTop-=cn[1]-cp[1]}
TRP.set(e.pointerId,n)}
function trUp(e){TRP.delete(e.pointerId)}
function trCk(e){if(TRM>8){e.stopPropagation();e.preventDefault();TRM=0}}
/* Cada segundo, sin repintar: costes (con `lack` en rojo) y cuentas atrás */
function trTick(){const p=P(SP);if(!p)return;document.querySelectorAll('#tro [data-tc]').forEach(e=>{const[k,L,r,f]=e.dataset.tc.split('|'),v=cost(T[k].b,T[k].f,+L)[r]||0,lk=f==='1'&&(R(p)[r]||0)<v;e.textContent=f==='1'?trCl(k,+L,r,p):`${fmt(v)} ${RN[r]}`;e.className=lk?'lack':'';e.style.color=lk?'#ff8a8a':TRK[r]});document.querySelectorAll('#tro [data-end]').forEach(e=>{e.textContent=fmtT(Math.max(0,Math.ceil((e.dataset.end-Date.now())/1000)))})}
const trSg=()=>{const p=P(SP);return JSON.stringify([SP,S.tech,S.cs.map(c=>[c.id,lv(c,'l'),c.rq&&c.rq.k,c.rq&&c.rq.end,(c.rqq||[]).map(i=>i.k+i.L).join()]),p?TRC.map(k=>[Array.from({length:T[k].max},(_,i)=>trRq(p,k,i,i===rqL(p,k)).join('|')).join('~'),rsWhy(p,k)]):0,INV.size])};
/* Repinta conservando el scroll */
function trRef(){const o=$('#tro');if(!o||!S)return;const s=$('#trs'),t=s?s.scrollTop:0,l=s?s.scrollLeft:0;TRQ=trSg();o.innerHTML=trHtml();const n=$('#trs');n.scrollTop=t;n.scrollLeft=l;trTick()}
function trOpen(){if(!S)return;let o=$('#tro');if(!o){o=document.createElement('div');o.id='tro';document.body.appendChild(o);o.addEventListener('pointerdown',trDn);o.addEventListener('pointermove',trMv);o.addEventListener('pointerup',trUp);o.addEventListener('pointercancel',trUp);o.addEventListener('click',trCk,true)}trRef();if(!TRL)TRL=setInterval(trLive,1000)}
function trClose(){const o=$('#tro');if(o)o.remove();TRP.clear()}
/* Cada segundo repinta solo si cambia algo (nivel, investigación en curso o en cola, colonia, requisito cumplido, imágenes cargadas); si no, solo `trTick`. Se para sola al cerrar. */
function trLive(){if(!$('#tro')){clearInterval(TRL);TRL=0;return}if(!S){trClose();return}if(trSg()!==TRQ)trRef();else trTick()}
