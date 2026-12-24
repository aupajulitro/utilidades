/* trade.js — Contrabando (comercio instantáneo con mercaderes): TF/TT/TA, tf, tt, tmax, tin, tSl, tSt, tUp, tMx, tcView, bmInfo, trade, comm/rate.
 * Escribe: recursos del planeta activo (vía trade) y S.cnt. Estado propio de sesión: TF/TT/TA, W, RS, BMI (¿existe img/market/blackmarket.webp?).
 * NO debe: tocar colas ni guardado. v341: sliders enlazados (das / recibes) en la propia tarjeta, tasa en grande, aviso de almacén y ⓘ con el detalle (bmInfo). */
let TF='m',TT='c',TA=100,BMI=0;
{const im=new Image();im.onload=()=>BMI=1;im.src='img/market/blackmarket.webp'}
const W={m:1,c:1.7,g:3.4},RS=['m','c','g'];
const comm=()=>LVP.cm[0]-LVP.cm[1]*S.tech.x,tq=()=>W[TF]/W[TT]*(1-comm()),tR=a=>Math.floor(a*W[TF]/W[TT]*(1-comm())),rate=()=>tR(TA);
/* Límites: h lo que tienes, fr hueco del almacén de lo que recibes, g máximo que puedes dar (lo que tienes y lo que cabe), t lo que recibirías con g, w aviso ('' si no hay) */
function tMx(){const p=P(SP),q=tq(),h=Math.max(0,Math.floor(R(p)[TF])),fr=Math.max(0,Math.floor(capN(p,TT)-R(p)[TT])),c=Math.max(0,Math.floor(fr/q+1e-9)),g=Math.min(h,c);
return{h,fr,g,t:tR(g),w:h<1?`No tienes ${RN[TF]}`:fr<1?`El almacén de ${RN[TT]} está lleno`:c<h?`El almacén de ${RN[TT]} está casi lleno: solo caben ${fmt(fr)} más`:''}}
function tf(k){TF=k;if(TT===k)TT=RS.find(x=>x!==k);render()}
function tt(k){TT=k;if(TF===k)TF=RS.find(x=>x!==k);render()}
function tin(v){TA=Math.max(0,Math.floor(+v||0));tUp()}
function tmax(){TA=tMx().g;tUp()}
/* Sliders enlazados: w='d' lo que das, w='r' lo que recibes (mover uno recalcula el otro) */
function tSl(w,v){const m=tMx();v=Math.max(0,Math.floor(+v||0));TA=Math.min(m.g,w==='d'?v:Math.ceil(v/tq()-1e-9));tUp()}
function tSt(w,d){const m=tMx(),st=(w==='d'?m.g:m.t)>=500?10:1;tSl(w,(w==='d'?TA:tR(TA))+d*st)}
const tWarn=m=>m.w?`<div style="display:flex;gap:8px;align-items:center;padding:10px;border-radius:10px;background:#f2c94c22;border:1px solid #f2c94c;color:#f2c94c;font-weight:700">${gly('warn',20,'#f2c94c')}<span>${m.w}</span></div>`:'';
function tUp(){const m=tMx();TA=Math.min(TA,m.g);const e=(i,v,mx)=>{const n=$('#'+i+'n'),s=$('#'+i+'s');if(n)n.textContent=fmt(v);if(s){s.max=mx;s.value=v}};e('tcd',TA,m.g);e('tcr',tR(TA),m.t);
const w=$('#tcw');if(w)w.innerHTML=tWarn(m);const b=$('#tcb');if(b)b.style.opacity=TA<1||tR(TA)<1?.5:1}
/* Fila de slider: nombre a la izquierda, N a la derecha (22 px) y debajo −, range y + (como Intercambios) */
const tRow=(id,w,h,v,mx,x)=>`<div class=row style="margin-top:10px"><span>${h}</span><b id=${id}n style="font-size:22px">${fmt(v)}</b></div><div style="display:flex;gap:8px;align-items:center"><button class=tab type=button onclick="tSt('${w}',-1)">−</button><input id=${id}s type=range min=0 max=${mx} step=1 value=${v} style="flex:1" oninput="tSl('${w}',this.value)"><button class=tab type=button onclick="tSt('${w}',1)">+</button>${x||''}</div>`;
function tcView(p){const m=tMx();TA=Math.min(TA,m.g);const ch=(f,cur)=>RS.map(k=>`<button class="tab ${k===cur?'on':''}" onclick="${f}('${k}')"><span class="${k}">${RN[k]}</span></button>`).join('');
return`<div class=card><div class=row><b>Contrabando en ${U(p.id).name}</b><span onclick="bmInfo()" style="cursor:pointer;color:#8fa3c8;font-size:18px;padding:0 4px" role=button aria-label="Información">ⓘ</span></div>
<div class=st style="margin-top:8px">Dar</div><div class=tabs>${ch('tf',TF)}</div><div class=st>Recibir</div><div class=tabs>${ch('tt',TT)}</div>
<div style="margin-top:12px;font-size:20px;font-weight:700">1 ${RN[TF]} → ${String(Math.round(tq()*100)/100).replace('.',',')} ${RN[TT]}</div>
${tRow('tcd','d',`<b>Das</b> <span class="${TF}">${RN[TF]}</span>`,TA,m.g,'<button class=tab type=button onclick="tmax()">Todo</button>')}
${tRow('tcr','r',`<b>Recibes</b> <span class="${TT}">${RN[TT]}</span>`,tR(TA),m.t)}
<div id=tcw style="margin-top:10px">${tWarn(m)}</div><button id=tcb class=go style="margin-top:10px;opacity:${TA<1||tR(TA)<1?.5:1}" onclick="trade()">Cambiar</button></div>${scV('cbm',0)?tcuCard():''}`}
/* ⓘ del Contrabando: imagen (img/market/blackmarket.webp), ambientación y datos con las cifras de LVP/W (nada escrito a mano) */
function bmInfo(){const c=Math.round(comm()*100),f=x=>String(x).replace('.',','),im=BMI?`<img src="img/market/blackmarket.webp" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:12px">`:gly('cargo',48,'#e8a86a');
infoOpen(`<div style="width:96px;height:96px;display:flex;align-items:center;justify-content:center">${im}</div>`,'Contrabando',`Los bajos fondos de ${U(SP).name}`,
'Donde acaban los muelles y los focos dejan de apuntar, hay almacenes sin nombre y puertas que se abren con una palabra. Allí los contrabandistas no preguntan de dónde viene la carga ni a dónde va: pesan, regatean y cierran el trato antes de que se enfríe el café. Nadie firma nada, nadie recuerda nada, y a la mañana siguiente la mercancía ya ha cambiado de manos.','',
infoBx('Cómo funciona',['Es instantáneo y no necesita Cargueros: se hace en los bajos fondos del planeta.','Eliges qué das y qué recibes, y mueves cualquiera de las dos cantidades: la otra se recalcula sola.','No puedes recibir más de lo que cabe en el almacén.'])
+infoBx('Tasas',[`Valor relativo de cada recurso: ${RS.map(k=>`${f(W[k])} ${RN[k]}`).join(', ')}.`,`Comisión de los mercaderes: ${c}%.`,`Cada nivel de Tácticas comerciales la baja ${f(+(LVP.cm[1]*100).toFixed(2))} puntos.`,'Con un Carguero y alguien con quien comerciar, Intercambios suele pagar más.']))}
/* Mercado de cultura: escenario «Todo tiene un precio» o casilla de Crear partida (S.cb) (`cbm` de LVP.sc = [precio de compra, precio de venta] de 1 de cultura en valor de metal, pasado a cada recurso con W). TCB 1 comprar / 0 vender, TCK recurso, TCQ cultura. No cuenta como intercambio (S.cnt). Se cambia con trade(1), así readonly.js la cubre */
let TCB=1,TCK='m',TCQ=1;
const tcuR=()=>scV('cbm',0)[TCB?0:1]/W[TCK],tcuV=q=>TCB?Math.ceil(q*tcuR()-1e-9):Math.floor(q*tcuR()+1e-9),
tcuMx=()=>{const p=P(SP),r=tcuR(),h=S.cu||0;return Math.max(0,Math.floor(TCB?Math.min(Math.floor(R(p)[TCK])/r,cuCap()-h):Math.min(h,(capN(p,TCK)-R(p)[TCK])/r)))},
tcuTx=()=>`${TCB?'Pagas':'Recibes'} <b><span class="${TCK}">${fmt(tcuV(TCQ))} ${RN[TCK]}</span></b>`;
function tcuSet(b,k){TCB=b;TCK=k;TCQ=1;const y=$('#app').scrollTop;render();$('#app').scrollTop=y}
function tcuSl(v){TCQ=Math.max(0,Math.min(tcuMx(),Math.floor(+v||0)));const n=$('#tcun'),s=$('#tcus'),t=$('#tcut');if(n)n.textContent=fmt(TCQ);if(s){s.max=tcuMx();s.value=TCQ}if(t)t.innerHTML=tcuTx()}
function tcuCard(){const mx=tcuMx();TCQ=Math.min(TCQ,mx);const b=(on,f,t)=>`<button class="tab ${on?'on':''}" onclick="${f}">${t}</button>`;
return`<div class=card><b>Cultura en el mercado negro</b><div class=st style="margin-top:4px">Tienes ${fmt(Math.floor(S.cu||0))} de ${fmt(Math.floor(cuCap()))}</div><div class=tabs>${b(TCB,`tcuSet(1,'${TCK}')`,'Comprar')}${b(!TCB,`tcuSet(0,'${TCK}')`,'Vender')}</div><div class=st>${TCB?'Pagar con':'Cobrar en'}</div><div class=tabs>${RS.map(k=>b(k===TCK,`tcuSet(${TCB},'${k}')`,`<span class="${k}">${RN[k]}</span>`)).join('')}</div>
<div style="margin-top:12px;font-size:20px;font-weight:700">1 cultura = ${String(Math.round(tcuR()*10)/10).replace('.',',')} ${RN[TCK]}</div>
<div class=row style="margin-top:10px"><span><b>Cultura</b></span><b id=tcun style="font-size:22px">${fmt(TCQ)}</b></div><div style="display:flex;gap:8px;align-items:center"><button class=tab type=button onclick="tcuSl(TCQ-1)">−</button><input id=tcus type=range min=0 max=${mx} step=1 value=${TCQ} style="flex:1" oninput="tcuSl(this.value)"><button class=tab type=button onclick="tcuSl(TCQ+1)">+</button></div>
<div class=st id=tcut style="margin-top:8px">${tcuTx()}</div><button class=go style="margin-top:10px" onclick="trade(1)">${TCB?'Comprar':'Vender'}</button></div>`}
function tcuGo(){const p=P(SP),q=Math.min(TCQ,tcuMx()),v=tcuV(q);if(q<1){toast(TCB?((S.cu||0)+1>cuCap()?'La cultura está al máximo':`No tienes suficiente ${RN[TCK]}`):(S.cu||0)<1?'No tienes cultura que vender':`El almacén de ${RN[TCK]} no tiene sitio`);return}
R(p)[TCK]+=TCB?-v:v;S.cu=(S.cu||0)+(TCB?q:-q);toast(`${TCB?'Compras':'Vendes'} ${fmt(q)} de cultura por ${fmt(v)} de ${RN[TCK]}`);const y=$('#app').scrollTop;change();$('#app').scrollTop=y}
function trade(cu){if(cu){tcuGo();return}const p=P(SP),g=rate();if(TA<1){toast('Indica una cantidad');return}
if(R(p)[TF]<TA){toast(`No tienes suficiente ${RN[TF]} (tienes ${fmt(Math.floor(R(p)[TF]))})`);return}
if(g<1){toast(`Con esa cantidad no recibes ni 1 de ${RN[TT]}`);return}
if(TA>tMx().g){toast(`El almacén de ${RN[TT]} no tiene sitio para tanto`);return}
R(p)[TF]-=TA;R(p)[TT]+=g;S.cnt.trd++;S.cnt.bmu=(S.cnt.bmu||0)+g;toast(`Cambiados ${TA} de ${RN[TF]} por ${g} de ${RN[TT]}`);const y=$('#app').scrollTop;change();$('#app').scrollTop=y}
