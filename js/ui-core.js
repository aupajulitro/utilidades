/* ui-core.js — Componentes UI y navegación: card, chips, toast, showAway, modal de cantidad (qtyOpen, qtyStep, qtySl, qtyUpd), colas (qBlock, bqList…), tabVis/tabAct, go/tabGo/selPlanet/goTo, subTabs/subGo (sub-pestañas de Puerto e Imperio).
 * localStorage: escribe je_v (go) y je_sp (selPlanet, goTo, toast).
 * NO debe: definir fórmulas; las acciones reales están en actions.
 * Movido tal cual de juego-espacial.html original; ver ARCHITECTURE.md. */
const tabVis=k=>S.tu&&!tuTab(k)?false:({m:()=>S.tech.p>=1,r:()=>S.tech.y>=1,k:()=>S.tech.x>=1,q:()=>S.tech.l>=1}[k]||(()=>true))();
const tabAct=(k,p)=>k==='i'?p.b.l>=1:k==='f'?p.b.s>=1:k==='p'?S.cs.some(c=>c.b.s>=1):true;
const warn=p=>p.rb>=40||(p.dm&&p.dm.length>0);
const chips=c=>Object.entries(c).map(([k,v])=>`<i class="ch ${k}" data-k="${k}" data-n="${v}">${fmt(v)} ${RN[k]}</i>`).join('');
const chipsS=c=>Object.entries(c).map(([k,v])=>`<i class="ch ${k}">${fmt(v)} ${RN[k]}</i>`).join('');
/* Ficha con «Nivel x/y» a la derecha: clase `lvc` y fracción en `--p` (la barra bajo el nivel en el tema Acero) */
const lvP=lv=>{const m=/^Nivel (\d+)\/(\d+)/.exec(lv);return m?Math.round(100*m[1]/m[2]):null};
const card=(t,lv,d,c,lab,fn,off,ic,tm,hid=!/^<svg/.test(d),grey,extra,inf,nb,rv,xc)=>`<div class="card${lvP(lv)===null?'':' lvc'}"><div class=row><div class=pl>${ic||''}<b>${t}</b>${hid?`<span class=info onclick="${inf||"this.closest('.card').querySelector('.tip').classList.toggle('show')"}">ⓘ</span>`:''}</div><span class=lv${lvP(lv)===null?'':` style="--p:${lvP(lv)}%"`}>${lv}</span></div><p class="${hid?'tip':''}">${d}</p>${c||tm?`<div class=chs${grey?' style="opacity:.45"':''}>${c?(grey?chipsS(c):chips(c)):''}${xc||''}${tm?`<i class=ch>${gly('clock')} ${fmtT(tm)}</i>`:''}</div>`:rv?'<div class=chs style="min-height:23px"></div>':''}${nb?'':`<button class=nw ${c&&!grey?`data-cost='${JSON.stringify(c)}'`:''} ${off?'disabled data-off=1':''} ${/^Cancelar/.test(lab)?'style="background:#ff8a8a"':''} onclick="${fn}">${off||lab}</button>`}${extra||''}</div>`;

function showAway(ms,t0,ev,hn=[]){const t1=tot(),g=['m','c','g'].map(k=>[k,Math.floor(t1[k]-t0[k])]).filter(([k,v])=>v>0),u=[...new Set(ev)],h=hn.filter(e=>!u.includes(e.x)).slice(-10),a=stripL().sort((x,y)=>x[1]-y[1]),now=Date.now(),H=t=>`<div class=st style="margin-top:10px"><b>${t}</b></div>`,L=x=>`<p style="margin:4px 0">• ${x}</p>`;const m=$('#md');m.style.display='flex';
m.innerHTML=`<div class=card style="width:100%;max-width:420px;max-height:80vh;overflow:auto"><b>Mientras no estabas</b><p class=st>Has estado fuera ${fmtT(Math.round(ms/1000))}.</p>${g.length?`<div class=chs>${g.map(([k,v])=>`<i class="ch ${k}">+${fmt(v)} ${RN[k]}</i>`).join('')}</div>`:''}${u.length?H('Novedades')+u.slice(0,20).map(L).join('')+(u.length>20?`<p class=st>…y ${u.length-20} más</p>`:''):''}${h.length?H('Sucesos')+h.map(e=>L(`${HLBL[e.k]||''}${e.pid!=null&&U(e.pid)?' · '+U(e.pid).name:''}: ${e.x}`)).join(''):''}${u.length||h.length?'':'<p class=st>No ha terminado nada.</p>'}${a.length?H('Sigue en marcha')+a.slice(0,6).map(([t,e])=>L(`${t} · en ${fmtT(Math.max(0,Math.round((e-now)/1000)))}`)).join(''):''}${S.rf?`<p>${gly('refugee')} Hay refugiados esperando tu respuesta.</p>`:''}<button class=go style="margin-top:8px" onclick="closeM()">Cerrar</button></div>`}
function toast(t,pid,v){if(LOG){LOG.push(t);return}const e=$('#toast');e.innerHTML='<span style="flex:1"></span><b style="font-size:22px;padding:2px 8px">✕</b>';e.firstChild.textContent=t;e.style.display='flex';
e.onclick=ev=>{e.style.display='none';if(ev.target.tagName==='B')return;if(pid!=null&&P(pid)){SP=pid;localStorage.setItem('je_sp',pid)}if(v)go(v);else render()};
clearTimeout(toast.t);toast.t=setTimeout(()=>e.style.display='none',6000)}
/* Modal de cantidad común (raids, dismantle, convoy, supply, expedition). qtyOpen(c): c.t título · c.i texto de contexto · c.pre/c.post HTML antes/después de las filas · c.rows filas (nombre y N a la derecha, y debajo −, range y + en una línea) · c.gt/c.go texto y onclick de la acción (c.gid id, c.gm margen, c.sc con scroll) · c.u() refresca las líneas propias del módulo.
 * Fila: {mn mínimo del range, mx() máximo, get(), set(v) (clampa y aplica), st paso de −/+ (1), fm(n) texto del número, mt si es 1 añade « / máximo» a N (solo filas de naves), h HTML antes, x HTML entre la línea del nombre y N y la del range}. El estado vive en el módulo que abre la modal, nunca en S. */
let QTY=null;
function qtyOpen(c){QTY=c;const m=$('#md');m.style.display='flex';
m.innerHTML=`<div class=card data-q style="width:100%;max-width:420px${c.sc?';max-height:85vh;overflow:auto':''}"><b>${c.t}</b><p class=st>${c.i}</p>${c.pre||''}${c.rows.map((r,i)=>`<div class=row style="${r.h?'align-items:baseline':'justify-content:center;margin-top:10px'}">${r.h?`<div style="min-width:0">${r.h}</div>`:''}<b style="font-size:22px"><span id=qn${i}></span><span id=qm${i} style="font-size:13px;font-weight:400;color:var(--mu)"></span></b></div>${r.x||''}<div class=row style="gap:8px;margin:2px 0 6px"><button class=tab style="min-width:40px;justify-content:center" onclick="qtyStep(${i},-1)">−</button><input type=range id=qs${i} min=${r.mn} max=${r.mx()} step=1 style="flex:1;min-width:0;width:auto;margin:0;padding:0;border:0;background:none;height:28px" oninput="qtySl(${i},this.value)"><button class=tab style="min-width:40px;justify-content:center" onclick="qtyStep(${i},1)">+</button></div>`).join('')}${c.post||''}
<div class=row style="gap:8px;margin-top:${c.gm||6}px"><button class=go style="background:#26344f;color:var(--tx)" onclick="closeM()">Cancelar</button><button class=go${c.gid?` id=${c.gid}`:''} style="background:#e8a86a" onclick="${c.go}">${c.gt}</button></div></div>`;qtyUpd()}
function qtyUpd(){QTY.rows.forEach((r,i)=>{const v=r.get(),e=$('#qs'+i);$('#qn'+i).textContent=r.fm?r.fm(v):v;$('#qm'+i).textContent=r.mt?' / '+(r.fm?r.fm(r.mx()):r.mx()):'';e.max=r.mx();e.value=v});QTY.u&&QTY.u()}
function qtyStep(i,d){const r=QTY.rows[i];r.set(r.get()+(r.st||1)*d);qtyUpd()}
function qtySl(i,v){QTY.rows[i].set(+v);qtyUpd()}
let QO=false;
const qBlock=(h,nm,end,inner)=>{if(!inner){QO=false;return`<div class=card><div class="row qh"><b>${h}</b><span class="lv qs"><span class=qn>${nm}</span></span></div></div>`}return`<div class=card style="cursor:pointer" onclick="qToggle()"><div class="row qh"><b>${h}</b><span class="lv qs"><span class=qn>${nm}</span>${end?`<span>· <span data-end="${end}"></span></span>`:''}<span id=qa>${QO?'▴':'▾'}</span></span></div></div><div id=qb style="display:${QO?'block':'none'}">${inner}</div>`};
function qToggle(){QO=!QO;const b=$('#qb'),a=$('#qa');if(b)b.style.display=QO?'block':'none';if(a)a.textContent=QO?'▴':'▾'}
const bqList=p=>(p.bq||[]).map((it,i)=>`<div class=card><div class=row><b>En cola: ${it.rep?'Reparar '+B[it.k].n:B[it.k].n+' → nivel '+(it.L+1)}</b><span class=lv>${i+1}º</span></div><button class=go style="background:#ff8a8a" onclick="cancelQ(${i})">Quitar de la cola</button></div>`).join('');
const sqList=p=>(p.sqq||[]).map((it,i)=>`<div class=card><div class=row><b>En cola: ${SH[it.t].n}${it.n>1?' ×'+it.n:''}</b><span class=lv>${i+1}º</span></div><button class=go style="background:#ff8a8a" onclick="cancelSQ(${i})">Quitar de la cola</button></div>`).join('');
const rqList=p=>(p.rqq||[]).map((it,i)=>`<div class=card><div class=row><b>En cola: ${T[it.k].n} → nivel ${it.L+1}</b><span class=lv>${i+1}º</span></div><button class=go style="background:#ff8a8a" onclick="cancelRQ(${i})">Quitar de la cola</button></div>`).join('');
const rpAcc=p=>{const r=p.q,c=repC(p,r.k);return r.acc?`<button class=go data-off=1 style="background:#1a2336;color:#7d8fb5" onclick="toast('Ya acelerada: solo se puede una vez por reparación')">Acelerar</button>`:`<button class=go data-cost='${JSON.stringify(c)}' onclick="accel()">Acelerar</button>`};
const qc=(t,e,f)=>`<div class=card><div class=row><b>${t}</b><span class=lv data-end="${e}"></span></div><button class=go style="background:#ff8a8a" onclick="${f}">Cancelar</button>${S.acc>0?`<button class=go style="margin-top:8px;background:#e8a86a" onclick="useAcc('${{'cancelB()':'q','cancelR()':'rq','cancelS()':'sq'}[f]}')">Usar acelerador (${S.acc})</button>`:''}</div>`;
function stripL(){const a=[];S.mis.forEach(m=>a.push([{x:'Explorando',c:'Colonizando',r:'Saqueando',t:'Trasladando a',q:'Comerciando con',b:'Volviendo de'}[m.k]+' '+U(m.to).name,m.end]));
S.cs.forEach(p=>{const n=U(p.id).name;p.q&&a.push([`${p.q.rep?'Reparando ':''}${B[p.q.k].n} (${n})`,p.q.end]);p.rq&&a.push([`Investigando ${T[p.rq.k].n} (${n})`,p.rq.end]);p.sq&&a.push([`Construyendo ${SH[p.sq.t].n}${p.sq.n>1?' ×'+p.sq.n:''} (${n})`,p.sq.end])});
if(gxFly())a.push(['El Arca viaja a la nueva galaxia',S.gx.e]);
return a}
function strip(){const a=stripL();return a.length?`<div class=ms>${a.map(([t,e])=>`<span class=ch>${t} · <span data-end="${e}"></span></span>`).join('')}</div>`:''}
function goTo(pid,v){if(pid!=null&&P(pid)){SP=pid;localStorage.setItem('je_sp',pid)}go(v)}
function go(v){QO=false;const x=TABMAP[v];if(x){v=x[0];if(v==='p')SUBP=x[1];else SUBE=x[1]}V=v;localStorage.setItem('je_v',v);render();$('#app').scrollTop=0}
function tabGo(v){if(v==='p')SUBP=tabAct('f',P(SP))?'f':tabVis('m')||tabVis('r')?'c':'m';else if(v==='e')SUBE='s';else if(v==='k')SUBK='c';go(v)}
function selPlanet(id){QO=false;SP=id;localStorage.setItem('je_sp',id);render()}
const subTabs=(g,l,c)=>`<div class=tabs style="margin-bottom:8px">${l.map(([k,n])=>`<button class="tab ${k===c?'on':''}" onclick="subGo('${g}','${k}')">${n}</button>`).join('')}</div>`;
function subGo(g,k){QO=false;if(g==='p')SUBP=k;else SUBE=k;render()}
/* v310: tocar un aviso amarillo «✗ X (tienes N)» lleva a la tarjeta de X. kind `b` edificio (Colonia, con el acordeón Planeta, Luna o Maravillas abierto) o `t` tecnología (Laboratorio con su bloque abierto; con el árbol abierto, selecciona su nodo). La tarjeta se centra y se resalta 1,6 s (`hlCard`). Sin estado ni reglas */
function hlCard(e){if(!e)return;e.scrollIntoView({block:'center'});e.classList.remove('hl');void e.offsetWidth;e.classList.add('hl');setTimeout(()=>e.classList.remove('hl'),1600)}
function goReq(kind,k){const p=P(SP),tr=!!$('#tro');
if(kind==='t'&&tr){const g=tgOf(k),i=TGR.findIndex(x=>g?x===g:x.k===k);if(i<0)return;if(i!==TRB)trBl(i);if(g){TRS=k;trRef()}return}
if(tr)trClose();QO=false;
if(kind==='b'){V='b';localStorage.setItem('je_v','b');if(B[k]&&B[k].wd)CMA.w=true;else if(p.mn)CMA[B[k]&&B[k].lu?'l':'p']=true;render();hlCard((document.querySelector(`#app [onclick="infoB('${k}')"]`)||{closest:()=>null}).closest('.card'));return}
if(!tabAct('i',p)){toast('Necesitas un Laboratorio en esta colonia');return}
const g=tgOf(k)||TGR.find(x=>x.k===k);V='i';localStorage.setItem('je_v','i');if(g)LBA[g.k]=true;render();
const c=document.querySelector(`#app [onclick="infoT('${k}')"]`);hlCard(c?c.closest('.card'):g&&$('#lbb'+g.k)&&$('#lbb'+g.k).querySelector('.card'))}
